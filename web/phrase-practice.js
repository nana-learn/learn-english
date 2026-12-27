// Two passes: produce the whole phrase from memory, then choose in another context.
const phrasePractice = (() => {
  const key = 'learn-english:hanoi:phrases:v1';
  const root = document.getElementById('phrase-page');
  let book, refreshTimer;
  function readBook() {
    let raw;
    try { raw = JSON.parse(localStorage.getItem(key)); }
    catch { $('storage').hidden = false; }
    return restorePhraseBook(raw);
  }
  function saveBook() {
    try { localStorage.setItem(key, JSON.stringify(book)); }
    catch { $('storage').hidden = false; }
  }
  function inProgress() {
    const s = book.session;
    return s && s.index < s.answers.length;
  }
  function status(now) {
    book ??= readBook();
    const {due,fresh} = planPhrases(book.records,new Set(),now);
    return {due:due.length,fresh:fresh.length,active:!!inProgress()};
  }
  function begin(ids) {
    const session = newPhraseSession(ids);
    if (!session) return;
    if (inProgress() && !confirm('Lượt ôn đang làm sẽ được thay bằng lượt mới. Tiếp tục?')) return;
    clearTimeout(refreshTimer);
    book.session = session;
    saveBook();
    if (location.hash === '#/phrases/session') renderStep();
    else location.hash = '#/phrases/session';
  }
  function resultLink(activity, answers, mode = 'study') {
    const count = missedPhrases(activity, answers).length;
    return count ? `<a class="drill-link" href="#/phrases/${mode}/${activity.id}">Ôn ${count} cụm liên quan đến câu sai →</a>` : '';
  }
  function focusFromResult(mode, id) {
    const a = activities.get(id);
    if (!a || !phraseTargets[id]) return null;
    const timed = mode === 'timed', sheet = mode === 'sheet';
    const result = sheet ? trainer.sheetAttempt(a) : timed ? trainer.timedAttempt(a) : attempt(a);
    if (sheet ? !result?.submittedAt : timed ? result?.ended == null : !result.graded) return null;
    const ids = missedPhrases(a, result.answers);
    const back = sheet ? sheetPath(a) : timed ? `#/thi-thu/${a.id}` : `#/${a.id}`;
    return ids.length ? {ids,title:a.title,back} : null;
  }
  function hub(unit, focus) {
    clearTimeout(refreshTimer);
    const now = Date.now();
    const priority = phrasePriorities(attempt, trainer.timedAttempt, trainer.sheetAttempt);
    const plan = planPhrases(book.records, priority, now);
    const byUnit = focus ? focus.ids.map(id => phrases.get(id)) : Array.from(phrases.values()).filter(p => !unit || unit === p.unit);
    const ids = focus ? focus.ids : unit ? byUnit.map(p => p.id) : plan.next;
    const targeted = unit || focus;
    const reviews = byUnit.map(p => book.records[p.id]?.due).filter(Number.isFinite);
    const due = reviews.filter(time => time <= now).length;
    const fresh = byUnit.length - reviews.length;
    const nextDue = Math.min(...reviews.filter(time => time > now));
    const fromErrors = ids.filter(id => priority.has(id)).length;
    const title = focus ? `Ôn lỗi · ${focus.title}` : unit ? `Unit ${unit} · ${units[unit-1].title}` : 'Cụm từ vào 10';
    const back = focus?.back || (unit ? '#/phrases' : '#/words');
    let hint = `Ưu tiên cụm đến hạn rồi đến cụm mới.${fromErrors ? ` Có ${fromErrors} cụm liên quan đến câu em đã sai trong bài đã nộp.` : ''}`;
    if (targeted) hint = 'Có thể luyện trước hạn. Luyện đúng sớm không làm lùi lịch ôn. Điểm gốc không thay đổi.';
    else if (inProgress()) hint = 'Câu trả lời và vị trí đang làm được lưu riêng trên trình duyệt này.';
    else if (!ids.length) hint = `Đã ôn hết. Lần ôn tới: ${reviewTime(nextDue)}. Em vẫn có thể luyện theo Unit.`;
    document.title = `${title} · Tiếng Anh 9`;
    root.innerHTML = `<a class="mock-link" href="${back}">← ${focus ? 'Kết quả gốc' : unit ? 'Tất cả cụm từ' : 'Từ vựng'}</a>
      <section class="mock-start"><div><small>Hà Nội · Từ vựng trong ngữ cảnh</small>
        <h1>${title}</h1><p>Gõ cả cụm từ theo nghĩa và chữ cái đầu, sau đó chọn A–D trong câu khác. Đúng cả hai lượt thì lần ôn tiếp theo sẽ cách xa hơn.</p>
        <div class="phrase-counts"><span>${byUnit.length-fresh}/${byUnit.length} đã ôn</span><span>${due} đến hạn</span><span>${fresh} chưa học</span></div></div>
        <div class="mock-picker"><h3>${inProgress() ? 'Lượt ôn đang làm' : focus ? 'Luyện từ lỗi đã gặp' : unit ? 'Luyện theo Unit' : 'Ôn hôm nay'}</h3>
        ${inProgress() ? `<a class="primary" href="#/phrases/session">Tiếp tục · Câu ${book.session.index+1}/${book.session.answers.length} →</a>` : ''}
        ${ids.length && (!inProgress() || targeted) ? `<button id="start-phrases" class="${inProgress() ? '' : 'primary'}">Luyện ${ids.length} cụm · ${2*ids.length} câu →</button>` : ''}
        <p class="note">${hint}</p></div>
      </section>
      <section class="block"><h2>${targeted ? 'Tra cứu sau khi luyện' : 'Luyện theo 12 chủ đề'}</h2>
      ${targeted ? `<details class="word-group"><summary>Xem ${byUnit.length} cụm từ và ví dụ</summary>${byUnit.map(p => {
        const record = book.records[p.id];
        const sentence = p.recall.replace('___',p.term);
        return `<div class="phrase-entry"><div class="row"><b lang="en">${p.term}</b>${speechButton(sentence, 'Nghe câu')}</div>
          <p>${p.meaning}</p><p lang="en">${sentence}</p>
          <p class="note">${!record ? 'Chưa học' : record.due <= now ? 'Đã đến hạn ôn' : `Lần ôn tới: ${reviewTime(record.due)}`}</p></div>`;
      }).join('')}</details><a class="mock-link" href="${unit ? '#/words/'+unit : '#/phrases'}">${unit ? 'Tra từ vựng Unit '+unit : 'Tất cả cụm từ'} →</a>` :
      `<div class="cards">${units.map((u,i) => {
        const group = byUnit.filter(p => p.unit === i+1);
        const count = group.filter(p => book.records[p.id]).length;
        const ready = group.filter(p => book.records[p.id]?.due <= now).length;
        return `<a class="card" href="#/phrases/${i+1}"><div class="row"><small>Unit ${i+1}</small>
          ${ready ? `<span class="pill due">${ready} đến hạn</span>` : ''}</div>
          <h3>${u.title}</h3><p>${count}/${group.length} cụm đã ôn</p><span class="arrow" aria-hidden="true">↗</span></a>`;
      }).join('')}</div>`}</section>
      <details class="exam-source"><summary>Vì sao luyện cả cụm?</summary>
      <p>Đề Hà Nội 2026 có câu hỏi về cụm động từ và từ thường đi cùng nhau. Hãy nghĩ đến cả cụm thay vì dịch riêng từng từ. Đây là bài tự soạn để rèn kĩ năng, không phải dự báo đề thi.</p>
      <p>Sai hoặc chọn “Chưa nhớ” ở một trong hai câu: ôn sau 10 phút. Đúng cả hai khi đến hạn: ôn sau 1, 3, 7 rồi 14 ngày. Đây là lịch gợi ý của trang, không phải quy định thi.</p>
      <p><a href="https://vtv.vn/de-thi-va-dap-an-mon-tieng-anh-vao-lop-10-ha-noi-nam-2026-100260530162032529.htm">Phân tích đề trên VTV</a> · <a href="https://learnenglishteens.britishcouncil.org/exams/grammar-vocabulary-exams/words-go-together">British Council · Words that go together</a></p></details>`;
    if ($('start-phrases')) $('start-phrases').onclick = () => begin(ids);
    // Keep an open daily queue current when an interval expires.
    if (!targeted && !inProgress() && Number.isFinite(nextDue)) {
      refreshTimer = setTimeout(() => hub(0, null), Math.min(nextDue - now, 2147483647));
    }
  }
  function summary(session) {
    const results = phraseResults(session);
    const missed = results.filter(r => !r.recall || !r.exam).map(r => r.id);
    root.innerHTML = `<article class="retry"><small>Kết quả · Cụm từ vào 10</small>
      <h2 tabindex="-1">${results.length-missed.length}/${results.length} cụm đúng cả hai lượt</h2>
      <p>Điểm các đề thi không thay đổi.</p>${today.backLink('phrases')}
      ${results.map(({id,recall,exam}) => {
        const p = phrases.get(id);
        return `<div class="phrase-entry"><div class="row"><b lang="en">${p.term}</b>${speechButton(p.term,'Nghe')}</div>
          <p>${p.meaning} · <a href="#/phrases/${p.unit}">Unit ${p.unit}</a></p>
          <p>Tự nhớ: ${recall ? 'đúng' : 'cần ôn'} · Trắc nghiệm: ${exam ? 'đúng' : 'cần ôn'}</p>
          <p class="note">Lần ôn tới: ${reviewTime(book.records[id].due)}</p></div>`;
      }).join('')}
      <div class="row"><a href="#/phrases">← Về sổ cụm từ</a>
      ${missed.length ? `<button class="primary" id="redo-phrases">Luyện lại ${missed.length} cụm →</button>` : '<a class="primary" href="#/drill-language-b">Luyện theo dạng →</a>'}</div></article>`;
    if (missed.length) $('redo-phrases').onclick = () => begin(missed);
    root.querySelector('h2').focus({preventScroll:true});
  }
  function recallHint(p, answer) {
    if (!answer) return 'Đọc to cụm được gạch chân, rồi thử nhắc lại mà không nhìn.';
    const typed = normalizePhrase(answer).split(' ');
    const expected = p.term.split(' ');
    const index = expected.findIndex((word, i) => typed[i] !== word);
    if (index >= 0) return `So lại từ thứ ${index+1} trong cụm cần nhớ: “${expected[index]}”.`;
    if (typed.length > expected.length) return `Chỉ điền ${expected.length} từ trong cụm được gạch chân.`;
    return 'Đúng cả cụm. Hãy thử dùng cụm này trong một câu của em.';
  }
  function renderStep() {
    const session = book.session;
    const {index, ids, answers} = session;
    window.scrollTo(0,0);
    if (index === answers.length) return summary(session);
    const p = phrases.get(ids[index % ids.length]);
    const recall = index < ids.length;
    const answer = answers[index];
    const checked = answer !== null;
    const correct = phraseCorrect(session,index);
    const cue = p.term.split(' ').map(word => `${word[0]}…`).join(' ');
    const sentence = recall ? p.recall : p.prompt;
    const target = recall ? p.term : p.choices[letters.indexOf(p.key)];
    const completed = sentence.replace('___',target);
    const selected = checked ? answer : session.draft;
    const number = index % ids.length + 1;
    const title = recall ? 'Tự nhớ cụm từ' : 'Vận dụng trong câu mới';
    document.title = `${title} · ${number}/${ids.length}`;
    root.innerHTML = `<article class="retry phrase-step">
      <div class="row"><small>Lượt ${recall ? 1 : 2}/2 · Câu ${number}/${ids.length}</small><a href="#/phrases">Lưu &amp; quay lại</a></div>
      <progress aria-label="Số câu đã kiểm tra" value="${index+Number(checked)}" max="${answers.length}"></progress>
      <h2 tabindex="-1">${title}</h2><p class="passage" lang="en">${mark(sentence)}</p>
      <form id="phrase-form" autocomplete="off">
        ${recall ? `<label for="phrase-entry">${p.meaning} · ${cue}</label>
          <input type="text" id="phrase-entry" name="answer" maxlength="96" placeholder="Gõ cả cụm tiếng Anh" lang="en" spellcheck="false" autocapitalize="off" ${checked ? 'disabled' : ''}>` :
          `<fieldset ${checked ? 'disabled' : ''}><legend>Chọn đáp án phù hợp nhất.</legend>
          ${p.choices.map((choice,i) => {
            const letter = letters[i];
            const style = !checked ? '' : p.key === letter ? 'right' : selected === letter ? 'wrong' : '';
            return `<label class="${style}"><input type="radio" name="answer" value="${letter}" ${selected===letter?'checked':''}><strong>${letter}</strong><span lang="en">${escapeText(choice)}</span></label>`;
          }).join('')}</fieldset>`}
        ${checked ? `<div class="feedback ${correct?'right':'wrong'}" role="status">
          <strong>${correct ? 'Đúng' : recall ? 'Cụm cần nhớ' : `Đáp án ${p.key}`} · ${p.term}</strong>
          <p lang="en">${mark(sentence.replace('___',`[${target}]`))}</p>
          <p>${recall ? recallHint(p, answer) : p.why}</p>${speechButton(completed, 'Nghe cả câu')}</div>` : ''}
        <div class="actions">${!checked && recall ? '<button id="skip-phrase" type="button">Chưa nhớ</button>' : ''}
          <button type="submit" id="check-phrase" class="primary" ${!checked && !normalizePhrase(session.draft) ? 'disabled' : ''}>
          ${!checked ? 'Kiểm tra' : index === answers.length-1 ? 'Xem kết quả' : index+1 === ids.length ? 'Sang trắc nghiệm →' : 'Câu tiếp →'}</button></div>
      </form></article>`;
    if (recall) $('phrase-entry').value = selected;
    const form = $('phrase-form');
    form.oninput = ({target}) => {
      session.draft = target.value;
      $('check-phrase').disabled = !normalizePhrase(session.draft);
      saveBook();
    };
    function step(skip) {
      if (checked) {
        session.index++;
        if (session.index === session.answers.length) today.finish('phrases');
      } else if (!checkPhrase(book, skip, Date.now())) return;
      saveBook();
      renderStep();
    }
    form.onsubmit = event => { event.preventDefault(); step(false); };
    if ($('skip-phrase')) $('skip-phrase').onclick = () => step(true);
    const focus = checked ? $('check-phrase') : recall ? $('phrase-entry') : root.querySelector('h2');
    focus.focus({preventScroll:true});
    if (checked) focus.scrollIntoView({block:'nearest'});
  }
  function open(part, source) {
    if (!book) book = readBook();
    root.hidden = false;
    if (part === 'session' && book.session) return renderStep();
    const focus = ['timed','study','sheet'].includes(part) ? focusFromResult(part, source) : null;
    hub(Number.isInteger(+part) && units[part-1] ? +part : 0, focus);
  }
  function stop() {
    clearTimeout(refreshTimer);
    root.hidden = true;
    root.replaceChildren();
  }
  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    book = undefined;
    if (!root.hidden) route();
  });
  return {open, stop, resultLink, status};
})();
