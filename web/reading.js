const readingSkills = {
  main: ['Ý chính', 'Thử tóm tắt mỗi đoạn bằng vài từ. Phương án nào bao quát cả bài, không chỉ một ví dụ?'],
  detail: ['Chi tiết', 'Tìm đúng người, thời điểm hoặc mục đích mà câu hỏi yêu cầu. Đề có thể diễn đạt lại bằng từ khác.'],
  reference: ['Từ quy chiếu', 'Đọc cả câu trước. Thay từ được hỏi bằng từng cụm danh từ rồi kiểm tra số ít, số nhiều và nghĩa.'],
  closest: ['Nghĩa gần nhất', 'Thử thay từ trong câu. Ý của cả câu và quan hệ với câu bên cạnh có còn hợp lí không?'],
  opposite: ['Nghĩa trái ngược', 'Tìm nghĩa trong ngữ cảnh trước, rồi đảo nghĩa một lần. Đừng chọn từ đồng nghĩa với từ được hỏi.'],
  check: ['Đúng, sai theo bài', 'Kiểm tra đề hỏi TRUE hay NOT. Đối chiếu từng ý, nhất là các từ như all, only và never.'],
  infer: ['Suy luận', 'Nối hai chi tiết. Chọn điều suy ra được từ bài, không thêm nguyên nhân hay kết luận quá rộng.'],
};

// Only use manually reviewed passages. Each number refers to one whole sentence,
// not a screen line. A suggested pair is an example, not a second answer key.
function attachReader(activity, references) {
  const group = activity.groups.find(g => g.type === 'reading');
  activity.reader = group;
  group.lines = group.passage.split('\n\n').flatMap((paragraph, i) =>
    paragraph.split(/(?<=[.!?])\s+/).map(text => ({paragraph:i+1, text})));
  group.questions.forEach((q,i) => {
    const [skill, lines] = references[i];
    q.reading = {skill, lines};
    // Also give the standard post-submission mock/retry view a direct quote.
    q.evidence ??= lines.map(n => group.lines[n-1].text.replace(/[\[\]]/g, '')).join(' … ');
  });
}
for (const [i, {title,text,questions}] of readingTexts.entries()) {
  const activity = addActivity('reading', `doc-${i+1}`, title, `Unit ${i+1} · ${units[i].title}`, [{
    type:'reading', passage:text, questions:questions.map(question => question.slice(2)),
  }]);
  activity.focus = `${text.split(/\s+/).length} từ · 6 câu · ${questions.some(([type]) => type === 'infer') ? 'Có suy luận' : 'Đọc và đối chiếu'}`;
  attachReader(activity, questions);
}
const readingReferences = {
  '2025-011': [['closest',[14,15]],['main',[2,4]],['opposite',[1,3]],['check',[5]],['detail',[9,10]],['detail',[12]]],
  '2026-019': [['opposite',[6,7]],['reference',[8,9]],['closest',[11]],['check',[6,9]],['detail',[12]],['main',[2,16]]],
  'practice': [['detail',[2,3]],['detail',[4]],['closest',[6,7]],['opposite',[6]],['reference',[8,9]],['main',[1,9]]],
  'hanoi-02': [['opposite',[12]],['reference',[6,7]],['closest',[9,10]],['check',[12]],['detail',[3]],['main',[3,14]]],
  'hanoi-03': [['detail',[2,3]],['reference',[4,5]],['detail',[6,7]],['closest',[10,11]],['opposite',[12,14]],['infer',[12,14]]],
  'drill-reading-a': [['detail',[2,4]],['reference',[6,7]],['opposite',[9]],['detail',[5,6]],['check',[9]],['main',[11]]],
  'drill-reading-b': [['detail',[3,4]],['reference',[6,7]],['closest',[10]],['infer',[2,9]],['check',[4,5]],['infer',[10,11]]],
};
for (const [id, refs] of Object.entries(readingReferences)) attachReader(activities.get(id), refs);

// Old attempts have no reader data. Ignore malformed annotations without losing
// answers, a submitted result or an existing drill's review date.
function readerProgress(group, saved) {
  const cursor = saved?.cursor;
  return {
    cursor: Number.isInteger(cursor) && group.questions[cursor] ? cursor : 0,
    marks: group.questions.map((_,i) => {
      const row = saved?.marks?.[i];
      if (!Array.isArray(row)) return [];
      return [...new Set(row.filter(n => Number.isInteger(n) && n > 0 && n <= group.lines.length))].slice(0,2);
    }),
  };
}
function hasReadingMarks(data) {
  return !!data.reader?.marks.some(row => row.length);
}
function toggleLine(numbers, number) {
  return numbers.includes(number) ? numbers.filter(n => n !== number) : [...numbers,number].slice(-2);
}
function readingReport(getAttempt) {
  const rows = new Map();
  for (const activity of tracks.reading) {
    const data = getAttempt(activity);
    if (!data.graded) continue;
    activity.questions.forEach((q,i) => {
      const {skill} = q.reading;
      if (!rows.has(skill)) rows.set(skill, {skill, total:0, errors:[]});
      const row = rows.get(skill);
      row.total++;
      if (data.answers[i] !== q.key) row.errors.push({activity, number:i+1});
    });
  }
  return [...rows.values()].sort((a,b) => b.errors.length/b.total - a.errors.length/a.total);
}

function readingCatalog(list) {
  const rows = readingReport(attempt);
  $('listing').innerHTML = `<a class="mock-link" href="#/drills">← Luyện theo dạng</a>
    ${rows.length ? `<section class="block"><h2>Kĩ năng đọc của em</h2>
      <p class="note">Chỉ tính A–D ở các bài đã nộp trong mục này. Mở từng kĩ năng để xem cách làm và đọc lại câu sai.</p>
      ${rows.map(({skill,total,errors},i) => `<details class="exam-source reading-score" ${!i && errors.length ? 'open' : ''}>
        <summary>${readingSkills[skill][0]} · ${total-errors.length}/${total} đúng</summary>
        <p>${readingSkills[skill][1]}</p><div class="practice-links">${errors.map(({activity,number}) =>
          `<a class="drill-link" href="#/${activity.id}/${number}">Unit ${activity.id.split('-')[1]} · Câu ${number} →</a>`).join('')}</div></details>`).join('')}
    </section>` : ''}
    ${block('12 bài đọc theo chủ đề lớp 9', list)}
    <details class="exam-source"><summary>Cách luyện và nguồn tham khảo</summary>
      <p>Đọc lướt cả bài. Đọc câu hỏi rồi tìm một hoặc hai dòng làm căn cứ trước khi so sánh các lựa chọn. Ví dụ, nếu bài viết <i lang="en">Most students walked</i>, không thể kết luận <i lang="en">All students walked</i>. Với câu ý chính, đối chiếu nhiều đoạn thay vì chỉ đọc dòng trùng từ.</p>
      <p>Mã 011 (2025) và 019 (2026) của Hà Nội đều có 6 câu đọc hiểu. Bài ở đây được tự soạn, không phải dự báo đề thi. Việc đánh dấu dẫn chứng là cách luyện, không phải yêu cầu chấm thi.</p>
      <p><a href="https://www.cambridgeenglish.org/images/563303-B1-Preliminary-for-Schools-Reading-Part-3.pdf#page=1">Cambridge English · Tìm căn cứ và loại phương án sai</a> · <a href="https://learnenglishteens.britishcouncil.org/exams/reading-exams/multiple-choice">British Council · Đọc hiểu trắc nghiệm</a></p></details>`;
}

function mountReader(host, group, data, saveProgress) {
  const {questions, start, lines} = group;
  const {reader, answers, graded} = data;
  host.innerHTML = `<p class="note">${graded ? 'Đối chiếu dòng em đánh dấu với gợi ý. Có thể có cách chọn dẫn chứng khác.' :
    'Đánh dấu tối đa 2 dòng cho mỗi câu hỏi. Bấm lại để bỏ, chọn dòng thứ ba để thay dòng đầu. Chỉ đáp án A–D tính điểm.'}</p>
    <div class="read-nav" role="group" aria-label="Câu hỏi đọc hiểu">${questions.map((_,i) => `<button type="button" data-read="${i}"></button>`).join('')}</div>
    ${questions.map((q,i) => renderQuestion(q,start+i,data,{reader:true})).join('')}
    <div class="read-steps"><button type="button" data-step="-1">← Câu trước</button><button type="button" data-step="1">Câu sau →</button></div>`;
  const panel = document.createElement('div');
  panel.className = 'read-panel';
  const tag = graded ? 'span' : 'button';
  panel.innerHTML = `<div class="read-tools"><button type="button" data-expand aria-expanded="false">Mở rộng bài đọc</button>
    ${graded ? '' : '<button type="button" data-cover aria-pressed="false">Che A–D</button>'}<details><summary>Cách tìm</summary><p></p></details></div>
    <div class="read-text" tabindex="0" role="region" aria-label="Bài đọc có đánh số dòng">${lines.map(({paragraph,text},i) =>
      `${lines[i-1]?.paragraph === paragraph ? '' : `<small>Đoạn ${paragraph}</small>`}
      <${tag} class="read-line" lang="en" data-line="${i+1}" ${graded ? '' : 'type="button"'}><b>${i+1}</b><span>${mark(text)}</span></${tag}>`).join('')}</div>
    <p class="read-status" role="status"></p>`;
  const fields = host.querySelectorAll('fieldset');
  const tabs = host.querySelectorAll('[data-read]');
  const steps = host.querySelectorAll('[data-step]');
  const passage = panel.querySelector('.read-text');
  const lineNodes = passage.querySelectorAll('[data-line]');
  const status = panel.querySelector('.read-status');
  const cover = panel.querySelector('[data-cover]');
  const expand = panel.querySelector('[data-expand]');
  let covered = false;

  function refreshTabs() {
    tabs.forEach((tab,i) => {
      const answer = answers[start+i];
      const result = graded ? answer === questions[i].key ? ' ✓' : ' ×' : '';
      tab.textContent = `${start+i+1} · ${answer || '–'}${result}`;
      tab.setAttribute('aria-current', reader.cursor === i ? 'step' : 'false');
    });
  }
  function showMarks() {
    const chosen = reader.marks[reader.cursor];
    const sample = graded ? questions[reader.cursor].reading.lines : [];
    lineNodes.forEach((node,i) => {
      node.classList.toggle('chosen', chosen.includes(i+1));
      node.classList.toggle('sample', sample.includes(i+1));
      if (!graded) node.setAttribute('aria-pressed', String(chosen.includes(i+1)));
    });
    if (!graded) {
      status.textContent = chosen.length ? `Em chọn dòng ${chosen.join(', ')}` : 'Chưa đánh dấu dòng nào';
      return;
    }
    const jumps = numbers => numbers.map(n => `<button type="button" data-seek="${n}" aria-label="Đến dòng ${n}">${n}</button>`).join('');
    status.innerHTML = `<span>Em chọn: ${chosen.length ? jumps(chosen) : '–'}</span><span>Gợi ý: ${jumps(sample)}</span>`;
  }
  function showChoices() {
    fields[reader.cursor].querySelectorAll('label').forEach(label => label.hidden = covered);
    if (cover) {
      cover.textContent = covered ? 'Hiện A–D' : 'Che A–D';
      cover.setAttribute('aria-pressed', String(covered));
    }
  }
  function showQuestion() {
    const i = reader.cursor;
    fields.forEach((field,j) => field.hidden = j !== i);
    fields[i].querySelector('legend').after(panel);
    const [name, tip] = readingSkills[questions[i].reading.skill];
    panel.querySelector('details p').textContent = `${name} · ${tip}`;
    steps[0].disabled = i === 0;
    steps[1].disabled = i === questions.length-1;
    refreshTabs(); showMarks(); showChoices();
    // A paragraph explicitly named in the prompt is safe to navigate to before grading.
    const paragraph = Number(questions[i].prompt.match(/paragraph (\d+)/i)?.[1]);
    const focus = passage.querySelector(graded ? '.sample' : '.chosen') || lineNodes[lines.findIndex(l => l.paragraph === paragraph)];
    passage.scrollTop = focus ? focus.offsetTop - 32 : 0;
  }
  host.onchange = refreshTabs;
  host.onclick = event => {
    const button = event.target.closest('button');
    if (!button) return;
    const {line,read,step,seek} = button.dataset;
    if (seek) {
      const target = lineNodes[Number(seek)-1];
      target.tabIndex = -1;
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'center'});
    } else if (button === expand) {
      const full = passage.classList.toggle('full');
      expand.setAttribute('aria-expanded', String(full));
      expand.textContent = full ? 'Thu gọn bài đọc' : 'Mở rộng bài đọc';
    } else if (button === cover) {
      covered = !covered;
      showChoices();
    } else if (line && !graded) {
      const i = reader.cursor;
      reader.marks[i] = toggleLine(reader.marks[i], Number(line));
      showMarks();
      saveProgress();
    } else if (read !== undefined || step) {
      reader.cursor = step ? reader.cursor + Number(step) : Number(read);
      showQuestion();
      saveProgress();
      tabs[reader.cursor].focus({preventScroll:true});
      host.querySelector('.read-nav').scrollIntoView({block:'start'});
    }
  };
  showQuestion();
}
