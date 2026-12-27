// Notices and cloze passages have a separate A–D bank at each blank. Unlike
// sentence matching, repeating a letter must never move another answer.
function isCloze(group) {
  return group.type === 'notice' || group.type === 'cloze';
}
const contextSkills = {
  prep: ['Giới từ', 'Xét mốc thời gian, địa điểm hoặc cụm đi với từ đứng trước.', 3],
  article: ['Mạo từ', 'Danh từ có đếm được không? Nếu dùng a hoặc an, hãy nghe âm ngay sau chỗ trống.', 6],
  amount: ['Lượng từ', 'Tìm danh từ trung tâm, kiểm tra số ít, số nhiều và khả năng đếm được.', 5],
  form: ['Từ loại', 'Chỗ trống gọi tên sự vật, bổ nghĩa cho danh từ hay diễn tả cách làm?', 4],
  verb: ['Dạng và thì của động từ', 'Tìm chủ ngữ, mốc thời gian và cấu trúc của động từ đứng trước.', 8, 1],
  phrase: ['Cụm từ', 'Ghép thử cả cụm. Đừng bỏ qua danh từ hoặc giới từ phía sau ô.', 7],
  link: ['Quan hệ giữa các ý', 'Hai ý bổ sung, tương phản, nêu điều kiện hay nguyên nhân và kết quả?', 18],
  structure: ['Cấu trúc câu', 'Đọc cả câu để xem còn thiếu thành phần nào và kiểm tra trật tự từ.', 30],
  meaning: ['Nghĩa trong ngữ cảnh', 'Đọc cả câu liền trước và sau. Từ nào hợp với mục đích của người viết?', 28],
};
function contextPart(type, text, rows, offset) {
  let n = offset;
  return {
    type, passage:text.replaceAll('___', () => `(${++n}) ___`),
    questions:rows.map((row,i) => [`(${offset+i+1})`,row[4],row[3],row[5]]),
    clues:rows.map(([skill,left,right]) => [skill,left,right]),
  };
}
for (const [i,set] of contextSets.entries()) {
  const activity = addActivity('cloze', `dien-${i+1}`, set.title, `Unit ${i+1} · ${units[i].title}`, [
    contextPart('notice',set.notice,set.items.slice(0,4),0),
    contextPart('cloze',set.passage,set.items.slice(4),4),
  ]);
  activity.focus = `Thông báo: ${set.notice.split('\n')[0].toLowerCase()}`;
}
// Anchors refer to the edited text in this repository. Leave the disputed 019
// item unannotated; neither the board nor the completed text supplies a key.
const paperClues = {
  '2025-011': {
    notice: [['prep','will be','July 20'],['amount','Prepare','questions'],['meaning','comment on your','during the interview'],['phrase','For','information']],
    cloze: [['structure','However,','good or bad effects'],['structure','connect','like the same music'],['link','creative and disciplined','negative effects'],['structure','Music','teens’ hearing'],['phrase','Parents','an important role'],['verb','They','talk to teens']],
  },
  '2026-019': {
    notice: [['prep','Sign up','the school website'],['phrase','Remember to','a clear goal'],['article','Bring','reusable water bottle'],['phrase','Try to','down on plastic waste']],
    cloze: [['structure','smaller steps','can also help'],['verb','This','their lessons'],['phrase','help them','better results'],['phrase','has a strong','students’ future success'],null,['form','understand that','is not only']],
  },
};
for (const [id,parts] of Object.entries(paperClues)) {
  for (const group of activities.get(id).groups.filter(isCloze)) group.clues = parts[group.type];
}

// Restoration uses only group offsets, so opening the catalog does not load
// papers. A prediction is a private note, never graded as a free-text answer.
function clozeDraft(activity, saved) {
  const draft = {current:null, guesses:{}};
  for (const group of activity.groups.filter(isCloze)) {
    group.questions.forEach((_,i) => {
      const index = group.start+i;
      if (saved?.current === index) draft.current = index;
      const text = saved?.guesses?.[index];
      if (typeof text === 'string' && text.trim() && text.length <= 80) draft.guesses[index] = text;
    });
  }
  return draft;
}
function hasClozeDraft(data) {
  return data.cloze && Object.keys(data.cloze.guesses).length > 0;
}
function clozeWord(q, letter) {
  const text = q.choices[letters.indexOf(letter)];
  if (!text) return '___';
  // Source papers use several notations for zero article. Never insert the
  // English instruction “no article” as if it were the missing words.
  return /^(?:ø|no articles?|[xø🗶]?\s*\(no article\))$/iu.test(text) ? '∅' : text;
}
// Show the current sentence rather than stopping at the neighbouring gaps.
// A connector at the beginning of a sentence also needs the preceding idea.
function clozeWindow(parts, active, wordAt) {
  const pos = parts.indexOf(active);
  const join = tokens => tokens.map(t => typeof t === 'string' ? t : wordAt(t)).join('');
  const left = join(parts.slice(0,pos));
  const right = join(parts.slice(pos+1));
  // Keep times such as “8 a.m. to 4 p.m.” together.
  const boundary = /(?<=[.!?])\s+(?=[A-Z_“"•–])|\n+/;
  const before = left.trimEnd().split(boundary).at(-1) + left.slice(left.trimEnd().length);
  const after = right.split(boundary)[0];
  return [before.length > 130 ? '… '+before.slice(-130).replace(/^\S*\s+/,'') : before,
    after.length > 130 ? after.slice(0,130).replace(/\s+\S*$/,'')+' …' : after];
}
function clozeReport(getAttempt) {
  const rows = new Map();
  const pending = new Map();
  for (const activity of tracks.cloze) {
    const data = getAttempt(activity);
    for (const group of activity.groups) {
      group.clues.forEach(([skill],i) => {
        if (!data.graded) {
          if (!data.answers[group.start+i] && !pending.has(skill)) pending.set(skill,activity);
          return;
        }
        if (!rows.has(skill)) rows.set(skill,{skill,total:0,errors:[]});
        const row = rows.get(skill);
        const index = group.start+i;
        row.total++;
        if (data.answers[index] !== group.questions[i].key) row.errors.push({activity,number:index+1});
      });
    }
  }
  for (const row of rows.values()) if (row.errors.length) row.next = pending.get(row.skill);
  return [...rows.values()].sort((a,b) => b.errors.length/b.total - a.errors.length/a.total);
}
function clozeCatalog(list) {
  const rows = clozeReport(attempt);
  $('listing').innerHTML = `<a class="mock-link" href="#/drills">← Luyện theo dạng</a>
    ${rows.length ? `<section class="block"><h2>Em hay nhầm ở đâu?</h2>
      <p class="note">Chỉ tính A–D của các bài đã nộp trong mục này. Mở từng nhóm để xem lại ô sai và cách tìm manh mối.</p>
      ${rows.map(({skill,total,errors,next},i) => {
        const [name,tip,...topics] = contextSkills[skill];
        return `<details class="exam-source reading-score" ${!i && errors.length ? 'open' : ''}>
          <summary>${name} · ${total-errors.length}/${total} đúng</summary><p>${tip}</p>
          <div class="practice-links">${errors.map(({activity,number}) => `<a class="drill-link" href="#/${activity.id}/${number}">Unit ${activity.id.slice(5)} · Ô ${number} →</a>`).join('')}
            ${topics.map(topic => `<a class="drill-link" href="#/grammar-${topic}">Ôn ${grammar[topic-1].title} →</a>`).join('')}
            ${next ? `<a class="drill-link" href="#/${next.id}">Luyện thêm · ${next.title} →</a>` : ''}</div></details>`;
      }).join('')}</section>` : ''}
    ${block('12 bài · 4 ô thông báo và 6 ô đoạn văn',list)}
    <details class="exam-source"><summary>Cách luyện và nguồn tham khảo</summary>
      <p>Đọc lướt để biết chủ đề. Trước khi mở A–D, thử gõ một từ, một cụm hoặc tên loại từ còn thiếu. Ví dụ, trong <i lang="en">Please ___ attention to the signs</i>, đọc cả <i lang="en">attention to</i> để nhớ cụm <i lang="en">pay attention to</i>.</p>
      <p>Đọc lại đoạn với từng lựa chọn. Mỗi ô có bốn phương án riêng, nên được chọn cùng chữ cái ở nhiều ô. Dự đoán là ghi chú, không bắt buộc và không chấm máy.</p>
      <p>Hai mã 011 (2025) và 019 (2026) của Hà Nội có 4 câu thông báo và 6 câu điền đoạn văn. Đây là bài tự soạn, không phải dự báo. <a href="https://www.cambridgeenglish.org/images/563305-B1-Preliminary-for-Schools-Reading-Part-5.pdf#page=2">Cambridge English · Đoán từ và đọc lại ngữ cảnh</a></p></details>`;
}

function mountCloze(host, group, data, onChange, guided, showMissing) {
  const {start,questions,clues} = group;
  const {answers,graded,cloze} = data;
  const parts = gapSegments(group);
  const first = questions.findIndex((q,i) => scored(q) && (graded ? answers[start+i] !== q.key : !answers[start+i]));
  let active = cloze.current !== null && questions[cloze.current-start] ? cloze.current : start+Math.max(0,first);
  let solved = graded, hints = graded, predicting = false;
  const zero = questions.some(q => [...letters].some(letter => clozeWord(q,letter) === '∅'));
  host.innerHTML = `<p class="note">Bấm số ô để xem câu hỏi. Mỗi ô có A–D riêng, có thể lặp chữ cái.${zero ? ' ∅ = không thêm mạo từ.' : ''}${graded && questions.some(q => !scored(q)) ? ' Dấu ? là ô thảo luận, không tính điểm.' : ''}</p>
    <div class="passage gap-passage" lang="en"></div>
    <div class="gap-nav" role="group" aria-label="Chọn ô điền từ">${questions.map((_,i) => `<button type="button" data-blank="${start+i}"></button>`).join('')}</div>
    <div class="gap-tools">${graded ? '<button data-action="compare"></button>' :
      '<button data-action="predict"></button><button data-action="clear">Bỏ đáp án</button>'}
      ${clues ? '<button data-action="clue">Manh mối</button>' : ''}<button data-action="next">Ô sau →</button></div>
    <p class="gap-hint" hidden></p>
    <div class="cloze-context" lang="en"></div>
    ${graded ? '' : `<div class="cloze-draft"><label for="guess-word"></label>
      <input id="guess-word" maxlength="80" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ từ, cụm từ hoặc loại từ…">
      <button class="primary" data-action="reveal">Xem A–D →</button></div>`}
    <p class="cloze-note note" role="status"></p>
    <div class="gap-panels">${questions.map((q,i) => renderQuestion(q,start+i,data)).join('')}</div>`;
  const passage = host.querySelector('.gap-passage');
  const preview = host.querySelector('.cloze-context');
  const hint = host.querySelector('.gap-hint');
  const note = host.querySelector('.cloze-note');
  const draft = host.querySelector('.cloze-draft');
  const input = host.querySelector('#guess-word');
  const fields = host.querySelectorAll('fieldset');
  const tabs = host.querySelectorAll('.gap-nav button');
  const control = key => host.querySelector(`[data-action="${key}"]`);

  function wordAt(index) {
    const q = questions[index-start];
    if (solved && !scored(q)) return '?';
    return clozeWord(q, solved ? q.key : answers[index]);
  }
  function highlight(text, i) {
    const clue = hints && clues?.[active-start];
    const left = parts[i+1] === active;
    const phrase = clue && (left ? clue[1] : parts[i-1] === active ? clue[2] : '');
    if (!phrase) return escapeText(text);
    const at = left ? text.lastIndexOf(phrase) : text.indexOf(phrase);
    if (at < 0) return escapeText(text);
    return escapeText(text.slice(0,at)) + `<mark>${escapeText(phrase)}</mark>` + escapeText(text.slice(at+phrase.length));
  }
  function showPreview() {
    const pos = (active-start)*2;
    const [before,after] = clozeWindow(parts,active,wordAt);
    const text = predicting ? input.value.trim() || '___' : wordAt(active);
    preview.innerHTML = `${highlight(before,pos)}<b>${escapeText(text)}</b>${highlight(after,pos+2)}`;
  }
  function refresh() {
    const j = active-start;
    const clue = clues?.[j];
    if (clues) {
      control('clue').hidden = !clue;
      control('clue').setAttribute('aria-pressed',String(hints));
    }
    hint.hidden = !(hints && clue);
    if (!hint.hidden) {
      const [name,tip] = contextSkills[clue[0]];
      hint.textContent = `${name} · ${tip}`;
    }
    if (graded) control('compare').textContent = solved ? 'Xem bài em điền' : 'Xem đáp án';
    else {
      draft.hidden = !predicting;
      draft.querySelector('label').textContent = `Dự đoán ô ${active+1} · Không tính điểm`;
      control('predict').hidden = predicting;
      control('predict').textContent = 'Che A–D và dự đoán';
      control('clear').disabled = !answers[active];
    }
    control('next').disabled = j === questions.length-1;
    const guess = cloze.guesses[active];
    const answer = answers[active];
    const messages = [];
    if (!predicting && guess) messages.push(`Dự đoán: ${guess}`);
    if (graded) messages.push(!scored(questions[j]) ? 'Ô thảo luận, không tính điểm' : solved ? 'Đang xem đáp án' : 'Đang xem bài em điền');
    if (graded && answer) messages.push(`Em chọn ${answer}: ${clozeWord(questions[j],answer)}`);
    note.textContent = messages.join(' · ');
    passage.innerHTML = parts.map((part,i) => typeof part === 'string' ? highlight(part,i) :
      `<button type="button" class="gap-slot" data-blank="${part}" aria-pressed="${active === part}"><b>${part+1}</b> ${escapeText(wordAt(part))}</button>`).join('');
    showPreview();
    tabs.forEach((tab,i) => {
      const index = start+i, q = questions[i];
      const result = !graded ? '' : !scored(q) ? ' ?' : answers[index] === q.key ? ' ✓' : ' ×';
      tab.textContent = `${index+1} · ${answers[index] || '–'}${result}`;
      tab.setAttribute('aria-pressed',String(index === active));
      fields[i].hidden = index !== active || predicting;
    });
  }
  function select(index, showChoices = false) {
    active = index;
    if (!graded) {
      input.value = cloze.guesses[active] || '';
      predicting = !showChoices && !answers[active] && (guided || !!input.value);
    }
    refresh();
  }
  function reveal() {
    predicting = false;
    refresh();
    fields[active-start].querySelector('input').focus({preventScroll:true});
    host.querySelector('.gap-nav').scrollIntoView({block:'start'});
  }
  function record(letter) {
    answers[active] = letter;
    cloze.current = active;
    const field = fields[active-start];
    field.querySelector('[role=alert]')?.remove();
    if (!letter) field.querySelector('input:checked').checked = false;
    predicting = false;
    refresh();
    onChange();
  }
  host.oninput = event => {
    event.stopPropagation();
    if (graded) return;
    if (event.target === input) {
      cloze.current = active;
      if (input.value.trim()) cloze.guesses[active] = input.value;
      else delete cloze.guesses[active];
      showPreview();
      onChange();
    } else {
      active = Number(event.target.name);
      record(event.target.value);
    }
  };
  if (input) input.onkeydown = event => {
    if (event.key === 'Enter' && !event.isComposing) { event.preventDefault(); reveal(); }
  };
  host.onclick = event => {
    const button = event.target.closest('button');
    if (!button) return;
    const {action,blank} = button.dataset;
    if (blank !== undefined || action === 'next') {
      select(blank !== undefined ? Number(blank) : active+1);
      cloze.current = active;
      onChange();
      tabs[active-start].focus({preventScroll:true});
      host.querySelector('.gap-nav').scrollIntoView({block:'start'});
    } else if (action === 'clear') record(null);
    else if (action === 'reveal') reveal();
    else if (action === 'predict') {
      predicting = true;
      refresh();
      input.focus();
    } else if (action === 'compare' || action === 'clue') {
      if (action === 'compare') solved = !solved;
      else hints = !hints;
      refresh();
    }
  };
  select(active, showMissing);
}
