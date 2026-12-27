function isPronunciationGroup(group) {
  return group.type === 'sound' || group.type === 'stress';
}
function spokenWord(choice) {
  return choice.replace(/[\[\]]/g, '');
}

// A model is an editorial transcription, never a guess based on spelling or the
// device's voice. In a sound question all four words share the same button order.
function pronunciationModel(entry, sounds) {
  const [spelling, transcription] = entry.split(' ');
  if (sounds) {
    const sound = transcription.match(/\[([^\]]*)\]/)[1] || '∅';
    const options = sounds.split(' ');
    return {choice:spelling, ipa:transcription.replace(/[\[\]]/g,''), target:options.indexOf(sound),
      buttons:options.map(s => s === '∅' ? 'Âm câm' : `/${s}/`), stress:false};
  }
  return {choice:spelling.replaceAll('-',''), ipa:transcription.replace(/\.([ˌˈ])/g,'$1'),
    target:transcription.split('.').findIndex(s => s.startsWith('ˈ')), buttons:spelling.split('-'), stress:true};
}
function pronunciationPart(type, rows) {
  const sound = type === 'sound';
  const prompt = sound ? 'Which word has a different sound in the underlined part?' : 'Which word has a different primary stress position?';
  const models = rows.map(row => row.slice(-5,-1).map(entry => pronunciationModel(entry, sound ? row[0] : null)));
  const questions = models.map((words,i) => {
    const odd = words.findIndex(w => words.filter(other => other.target === w.target).length === 1);
    return [prompt, words.map(w => w.choice), letters[odd], rows[i].at(-1)];
  });
  return {type, questions, models};
}
for (const [i,set] of pronunciationSets.entries()) {
  const parts = ['sound','stress'].map(type => pronunciationPart(type, set[type]));
  const activity = addActivity('pronunciation', `am-${i+1}`, set.title, `Ngữ âm · Bài ${i+1}`, parts);
  activity.focus = set.focus;
}

// Optional per-word predictions are stored separately from A–D and never scored.
function pronunciationNotes(activity, saved) {
  return activity.questions.map((q,i) => q.models.map((word,j) => {
    const pick = saved?.[i]?.[j];
    return Number.isInteger(pick) && pick >= 0 && pick < word.buttons.length ? pick : null;
  }));
}
function hasPronunciationNotes(data) {
  return data.notes?.some(row => row.some(n => n !== null));
}
function pronunciationReport(getAttempt) {
  const report = {sound:0, stress:0, submitted:0, tried:0, matched:0, retry:[]};
  for (const activity of tracks.pronunciation) {
    const data = getAttempt(activity);
    if (!data.graded) continue;
    report.submitted++;
    activity.questions.forEach((q,i) => {
      const answer = data.answers[i];
      if (answer === q.key) report[q.models[0].stress ? 'stress' : 'sound']++;
      q.models.forEach((word,j) => {
        const guess = data.notes[i][j];
        if (guess !== null) {
          report.tried++;
          if (guess === word.target) report.matched++;
        }
        // Revisit a wrong prediction even if the final A–D choice was lucky.
        const mixedUp = answer !== q.key && (letters[j] === answer || letters[j] === q.key);
        if (mixedUp || (guess !== null && guess !== word.target)) report.retry.push({activity, number:i+1, word});
      });
    });
  }
  return report;
}

// Use different words from the test. Show every available sound, not only those
// in the answer, so opening the reference does not identify a distractor.
const soundExamples = {
  '/t/':'ha[t]', '/d/':'re[d]', '/ɪd/':'k[id]', '/s/':'[s]un', '/z/':'[z]oo', '/ɪz/':'h[is]',
  '/e/':'b[e]d', '/iː/':'sh[ee]p', '/eɪ/':'r[ai]n', '/uː/':'m[oo]n', '/ʊ/':'f[oo]t', '/ʌ/':'c[u]t',
  '/h/':'[h]ill', 'Âm câm':'[w]rite', '/æ/':'c[a]t', '/ə/':'[a]bout', '/tʃ/':'[ch]air', '/k/':'[k]ing',
  '/ʃ/':'[sh]op', '/aʊ/':'h[ou]se', '/əʊ/':'r[oa]d', '/θ/':'[th]ree', '/ð/':'[th]is', '/ɪ/':'sh[i]p',
  '/aɪ/':'l[i]ke', '/ɡ/':'[g]ate', '/dʒ/':'[j]am', '/ɒ/':'h[o]t', '/b/':'[b]all', '/juː/':'[u]nit', '/i/':'sunn[y]',
};
function pronunciationGuide(group) {
  const stress = group.type === 'stress';
  const examples = stress ? [['Âm 1','[lem]on'],['Âm 2','to[day]'],['Âm 3','kanga[roo]']] :
    [...new Set(group.questions.flatMap(q => q.models[0].buttons))].map(symbol => [symbol,soundExamples[symbol]]);
  return `<details class="hint phone-guide"><summary>${stress ? 'Nghe mẫu các vị trí nhấn' : 'Nghe từ mẫu cho từng kí hiệu'}</summary>
    <p>${stress ? 'Đếm âm tiết từ trái sang. Phần gạch chân là âm tiết nhấn chính.' : 'Nghe cả từ rồi chú ý phần gạch chân. Âm câm là chữ có viết nhưng không đọc.'}</p>
    <div>${examples.map(([label,word]) => speechButton(spokenWord(word),`${label} · <span lang="en">${mark(word)}</span>`)).join('')}</div></details>`;
}
function pronunciationButtons(word, guess) {
  const label = word.stress ? 'Chọn âm tiết nhấn' : 'Chọn âm của phần gạch chân';
  return `<div class="phone-picks" role="group" aria-label="${label}: ${spokenWord(word.choice)}">${word.buttons.map((text,k) =>
    `<button type="button" data-pick="${k}" aria-pressed="${guess === k}" ${word.stress ? `aria-label="Âm tiết ${k+1}: ${text}"` : ''}>${text}</button>`).join('')}</div>`;
}
function pronunciationAnswer(word, guess) {
  const describe = index => word.stress ? `âm ${index+1}` : word.buttons[index];
  const marked = word.stress ? word.buttons.map((part,k) => k === word.target ? `<mark>${part.toUpperCase()}</mark>` : part).join('·') : '';
  const comparison = guess === null ? '' : guess === word.target ? ' · Em đoán đúng' : ` · Em đoán ${describe(guess)}`;
  return `<div class="phone-answer"><span lang="en">${marked} /${word.ipa}/</span>
    <span><b>${word.stress ? 'Nhấn ' : ''}${describe(word.target)}</b>${comparison}</span></div>`;
}
function pronunciationChoice(label, q, i, j, data) {
  const model = q.models?.[j];
  let extra = '';
  if (model) {
    const guess = data.notes[i][j];
    extra = data.graded ? pronunciationAnswer(model, guess) : pronunciationButtons(model, guess);
  }
  return `<div class="phone-choice" data-question="${i}" data-word="${j}">${label}
    ${speechButton(spokenWord(q.choices[j]), `Nghe ${letters[j]}`)}${extra}</div>`;
}
function togglePrediction(button, data) {
  if (data.graded) return;
  const row = button.closest('.phone-choice');
  const {question,word} = row.dataset;
  const notes = data.notes[question];
  const pick = Number(button.dataset.pick);
  notes[word] = notes[word] === pick ? null : pick;
  row.querySelectorAll('[data-pick]').forEach((b,k) => b.setAttribute('aria-pressed',String(notes[word] === k)));
}

function pronunciationCatalog(list) {
  const {submitted, sound, stress, tried, matched, retry} = pronunciationReport(attempt);
  $('listing').innerHTML = `<div class="practice-links"><a class="mock-link" href="#/drills">← Luyện theo dạng</a>
    <a class="mock-link" href="#/grammar-17">Ôn quy tắc phát âm và trọng âm →</a></div>
    ${submitted ? `<section class="block"><h2>Kết quả bài ngữ âm đã nộp</h2>
      <div class="clue-scores"><span>Phát âm <b>${sound}/${submitted*2}</b></span><span>Trọng âm <b>${stress}/${submitted*2}</b></span>
      ${tried ? `<span>Đoán đúng từng từ <b>${matched}/${tried}</b> · Không tính điểm</span>` : ''}</div>
      ${retry.length ? '<div class="exam-source phone-retry"></div>' : ''}</section>` : ''}
    ${block('12 bài · Mỗi bài 2 câu phát âm và 2 câu trọng âm',list)}
    <details class="exam-source"><summary>Cách luyện và nguồn tham khảo</summary>
      <p>Đọc từng từ trước khi bấm Nghe. Với câu phát âm, so sánh âm của phần gạch chân, không so sánh toàn từ. Với câu trọng âm, đếm từ trái sang. Ví dụ: <span lang="en">en·gi·NEER /ˌen.dʒɪˈnɪə/</span> có nhấn chính (ˈ) ở âm ba, nhấn phụ (ˌ) ở âm một.</p>
      <p>Cách tách chữ chỉ giúp đếm nhịp, không phải quy tắc đánh vần. Phiên âm theo cách đọc Anh–Anh dùng trong bài. Giọng máy có thể khác hoặc không có trên thiết bị. Không cần âm thanh để làm bài.</p>
      <p>Mã 011 năm 2025 và 019 năm 2026 ở Hà Nội đều có hai câu mỗi dạng. Đây là bài tự soạn, không phải dự báo. Đề thi không có nút nghe.</p>
      <p><a href="https://dictionary.cambridge.org/help/phonetics.html">Cambridge Dictionary · Kí hiệu IPA</a> · <a href="https://www.teachingenglish.org.uk/professional-development/teachers/knowing-subject/word-stress">British Council · Trọng âm từ</a></p></details>`;
  if (retry.length) mountWordRetry($('listing').querySelector('.phone-retry'), retry);
}

// A fresh one-word check, without the other three options or the old answer.
// This short self-check is local to the page and never overwrites a submitted set.
function mountWordRetry(host, queue) {
  let index = 0, correct = 0;
  function show() {
    if (index === queue.length) {
      host.innerHTML = `<b>Đã ôn · Đúng ${correct}/${queue.length} từ</b><p>Điểm bài đã nộp không thay đổi.</p>
        <button type="button" data-again>Thử lại</button>`;
    } else {
      const {word} = queue[index];
      host.innerHTML = `<small>Ôn từ dễ nhầm · ${index+1}/${queue.length}</small>
        <p>${word.stress ? 'Chọn âm tiết có trọng âm chính.' : 'Chọn cách đọc phần gạch chân.'}</p>
        <div class="row"><b lang="en">${mark(word.choice)}</b>${speechButton(spokenWord(word.choice),'Nghe')}</div>
        ${pronunciationButtons(word,null)}<div role="status"></div>`;
    }
  }
  host.innerHTML = `<b>${queue.length} từ cần ôn</b><p>Gồm từ em đoán chưa đúng và hai từ em nhầm khi chọn A–D. Lượt ôn không thay đổi điểm.</p>
    <button class="primary" type="button" data-again>Thử từng từ →</button>`;
  host.onclick = event => {
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    const {pick,again,next} = button.dataset;
    if (pick !== undefined) {
      const {word,activity,number} = queue[index];
      const hit = Number(pick) === word.target;
      if (hit) correct++;
      host.querySelectorAll('[data-pick]').forEach(b => {
        b.disabled = true;
        b.setAttribute('aria-pressed', String(b === button));
      });
      host.querySelector('[role=status]').innerHTML = `<b>${hit ? 'Đúng' : 'Cùng xem lại'}</b>${pronunciationAnswer(word, null)}
        <div class="row"><a href="#/${activity.id}/${number}">Lời giải câu ${number} · ${activity.label}</a>
        <button class="primary" type="button" data-next>${index+1 === queue.length ? 'Kết quả' : 'Từ tiếp →'}</button></div>`;
      host.querySelector('[data-next]').focus({preventScroll:true});
    } else if (again !== undefined || next !== undefined) {
      if (again !== undefined) { index = 0; correct = 0; }
      else index++;
      show();
      host.querySelector('[data-pick],[data-again]').focus({preventScroll:true});
    }
  };
}
