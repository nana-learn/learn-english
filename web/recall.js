// A separate productive-vocabulary exercise. The target is the form used in
// this sentence, not every possible English translation of the Vietnamese clue.
const recallSize = 5;
const recallCards = new Map();
const recallVariants = {
  speciality:['specialty'], liveable:['livable'], counsellor:['counselor'], minimise:['minimize'],
  recognise:['recognize'], snorkelling:['snorkeling'], memorise:['memorize'], fertiliser:['fertilizer'],
  aluminium:['aluminum'], inquiring:['enquiring'], 'eco-tour':['ecotour'], 'e-reader':['ereader'],
  smartwatch:['smart watch'], touchscreen:['touch screen'], '3D printer':['3-D printer'],
  'online app':['online application'], 'agricultural engineering':['agriculture engineering'],
};
wordExamples.forEach((list,i) => list.forEach((example,j) => {
  // Include the Unit: observe is used in different senses in Units 4 and 10.
  const id = `${i+1}:${example.term}`;
  recallCards.set(id,{...example,id,unit:i+1,index:j,prompt:example.line.replace(`[${example.answer}]`,'___')});
}));
function recallForm(text) {
  return text.normalize('NFKC').toLowerCase().trim().replace(/[.!?]+$/,'').trim().replace(/[‐‑–—-]/g,' ').replace(/\s+/g,' ');
}
function recalled(card,answer) {
  const value = recallForm(answer);
  return [card.answer,...(recallVariants[card.answer] || [])].some(word=>recallForm(word) === value);
}
function recallPlan(records,attemptFor,now,unit = 0) {
  const due = [], fresh = [], waiting = [], missed = [];
  const list = [...recallCards.values()].filter(card => !unit || card.unit === unit).sort((a,b) => a.index-b.index);
  for (const card of list) {
    const quiz = tracks.words[card.unit-1];
    const data = attemptFor(quiz);
    if (data.graded && data.answers[card.index] !== quiz.questions[card.index].key) missed.push(card.id);
    const record = records[card.id];
    if (!record) fresh.push(card.id);
    else if (record.due <= now) due.push(card.id);
    else waiting.push(card.id);
  }
  const priorities = new Set(missed);
  const weakFirst = (a,b) => Number(priorities.has(b))-Number(priorities.has(a));
  const earliest = (a,b) => records[a].due-records[b].due || weakFirst(a,b);
  due.sort(earliest);
  fresh.sort(weakFirst);
  waiting.sort(earliest);
  const order = [...due,...fresh,...waiting];
  return {due,fresh,waiting,missed:order.filter(id => priorities.has(id)),
    next:(due.length || fresh.length ? [...due,...fresh] : waiting).slice(0,recallSize)};
}
function newRecall(ids) {
  if (!Array.isArray(ids) || !ids.length || ids.length > recallSize || new Set(ids).size !== ids.length ||
      !ids.every(id=>recallCards.has(id))) return null;
  return {ids:[...ids],index:0,answers:ids.map(()=>null),draft:''};
}
function restoreRecall(raw) {
  const book = {records:{},session:null};
  for (const id of recallCards.keys()) {
    const record = raw?.records?.[id];
    if (validReview(record)) book.records[id] = {level:record.level,due:record.due};
  }
  const saved = raw?.session;
  const session = newRecall(saved?.ids);
  if (!session) return book;
  const {index,answers,draft} = saved;
  const valid = value => typeof value === 'string' && value.length <= 80;
  if (!Number.isInteger(index) || index < 0 || index > session.ids.length || !valid(draft) ||
      !Array.isArray(answers) || answers.length !== session.ids.length ||
      !answers.every((a,i)=>a === null ? i >= index : i <= index && valid(a) && book.records[session.ids[i]]) ||
      (draft && answers[index] !== null)) return book;
  book.session = {...session,index,answers:[...answers],draft};
  return book;
}
function checkRecall(book,skip,now) {
  const {index,ids,answers,draft} = book.session;
  if (answers[index] !== null || (!skip && !recallForm(draft))) return false;
  const id = ids[index];
  answers[index] = skip ? '' : draft;
  book.records[id] = scheduleReview(book.records[id],recalled(recallCards.get(id),answers[index]),now);
  book.session.draft = '';
  return true;
}

const recallPractice = (() => {
  const key = 'learn-english:hanoi:recall:v1';
  let book, root, timer;
  function read() {
    if (book) return;
    let raw;
    try { raw = JSON.parse(localStorage.getItem(key)); }
    catch { $('storage').hidden = false; }
    book = restoreRecall(raw);
  }
  function save() {
    try { localStorage.setItem(key,JSON.stringify(book)); }
    catch { $('storage').hidden = false; }
  }
  function active() { return !!book.session && book.session.index < book.session.ids.length; }
  function status(now) {
    read();
    const {due,fresh,missed} = recallPlan(book.records,attempt,now);
    return {active:active(),due:due.length,fresh:fresh.length,weak:missed.some(id=>!book.records[id])};
  }
  function begin(ids) {
    if (active() && !confirm('Thay lượt đang làm? Các từ đã kiểm tra vẫn giữ lịch ôn.')) return;
    book.session = newRecall(ids.slice(0,recallSize));
    save(); clearTimeout(timer);
    if (location.hash === '#/recall/session') render();
    else location.hash = '#/recall/session';
  }
  function hub(unit) {
    const now = Date.now();
    const {due,fresh,waiting,next,missed} = recallPlan(book.records,attempt,now,unit);
    const total = due.length+fresh.length+waiting.length;
    const early = !due.length && !fresh.length;
    root.innerHTML = `<a class="mock-link" href="#/words${unit ? '/'+unit : ''}">← Tra từ</a>
      <section class="mock-start"><div><small>Global Success · Lớp 9</small><h1>Nhớ từ trong câu</h1>
        <p>Nhìn nghĩa và chữ cái đầu, tự điền từ tiếng Anh trước khi nghe câu hoàn chỉnh. Ưu tiên từ đến hạn rồi đến từ em từng chọn sai nghĩa.</p>
        <div class="phrase-counts"><span>${total-fresh.length}/${total} đã ôn</span><span>${due.length} đến hạn</span><span>${fresh.length} chưa ôn</span></div></div>
        <div class="mock-picker"><label for="recall-unit">Chọn chủ đề</label><select id="recall-unit"><option value="0">Trộn 12 Unit</option>
          ${units.map((u,i)=>`<option value="${i+1}">Unit ${i+1} · ${u.title}</option>`).join('')}</select>
          ${active() ? `<a class="primary" href="#/recall/session">Tiếp tục · Từ ${book.session.index+1}/${book.session.ids.length} →</a>` : ''}
          <button type="button" class="${active()?'':'primary'}" id="recall-start">${early ? 'Ôn sớm' : 'Bắt đầu'} · ${next.length} từ</button>
          ${missed.length ? `<button type="button" id="recall-wrong">Luyện ${Math.min(recallSize,missed.length)} từ chọn sai nghĩa</button>` : ''}
          ${early ? `<p class="note">Lượt tới: ${reviewTime(book.records[waiting[0]].due)}</p>` : ''}</div></section>
      <details class="exam-source"><summary>Cách kiểm tra và lịch ôn</summary>
        <p>Mỗi lượt tối đa 5 từ. Hãy điền đúng mục từ trong ngữ cảnh đã cho. Một số cách viết Anh–Mỹ được chấp nhận. Đây không phải công cụ chấm mọi cách dịch đồng nghĩa.</p>
        <p>Sai hoặc chưa nhớ: thử lại sau 10 phút. Đúng khi đến hạn: ôn sau 1, 3, 7 rồi 14 ngày. Ôn đúng trước hạn không lùi lịch. Không thay đổi điểm bài chọn nghĩa hay lịch ôn cụm từ.</p>
        <p><a href="https://learnenglishteens.britishcouncil.org/exams/grammar-vocabulary-exams/word-cards">British Council · Dùng thẻ từ</a></p></details>`;
    $('recall-unit').value = String(unit);
    $('recall-unit').onchange = e => location.hash = e.target.value === '0' ? '#/recall' : `#/recall/${e.target.value}`;
    $('recall-start').onclick = () => begin(next);
    if ($('recall-wrong')) $('recall-wrong').onclick = () => begin(missed);
    if (waiting.length) timer = setTimeout(()=>hub(unit),Math.min(2147483647,book.records[waiting[0]].due-now+100));
  }
  function summary({ids,answers}) {
    const missed = ids.filter((id,i)=>!recalled(recallCards.get(id),answers[i]));
    root.innerHTML = `<article class="retry"><small>Nhớ từ trong câu</small><h2>Khớp ${ids.length-missed.length}/${ids.length} mục từ</h2>${today.backLink('recall')}
      ${ids.map(id => {
        const card = recallCards.get(id);
        return `<div class="phrase-entry"><b>${missed.includes(id)?'Cần ôn':'Đã nhớ'} · <span lang="en">${escapeText(card.answer)}</span></b>
          <p>${escapeText(card.meaning)}</p><p class="note">Ôn lại ${reviewTime(book.records[id].due)} · <a href="#/words/${card.unit}">Unit ${card.unit}</a></p></div>`;
      }).join('')}
      <div class="row"><a href="#/recall">Chọn lượt khác →</a>${missed.length ? '<button id="recall-redo" class="primary">Thử lại từ chưa nhớ</button>' : ''}</div></article>`;
    if (missed.length) $('recall-redo').onclick = () => begin(missed);
  }
  function render() {
    const session = book.session;
    if (!active()) return summary(session);
    const {ids,index,answers} = session;
    const card = recallCards.get(ids[index]);
    const answer = answers[index];
    const checked = answer !== null;
    const initials = card.answer.split(' ').map(word=>word[0]+'…').join(' ');
    const correct = checked && recalled(card,answer);
    root.innerHTML = `<article class="retry phrase-step"><div class="row"><small>Unit ${card.unit} · Từ ${index+1}/${ids.length}</small><a href="#/recall">Tạm dừng</a></div>
      <progress aria-label="Tiến độ lượt ôn từ" max="${ids.length}" value="${index+Number(checked)}"></progress>
      <h2 tabindex="-1">${escapeText(card.meaning)}</h2>
      ${checked ? `<div class="feedback ${correct?'right':'wrong'}"><b>${correct?'Đúng':answer?'Chưa khớp mục từ':'Cùng xem lại'} · <span lang="en">${escapeText(card.answer)}</span></b>
        ${answer && !correct ? `<p>Em gõ: <span lang="en">${escapeText(answer)}</span></p>` : ''}
        <p lang="en">${escapeText(card.entry)} · ${card.ipa}</p><div class="word-example">${exampleSentence(card)}</div>
        <p>Ôn lại ${reviewTime(book.records[card.id].due)}</p></div>` :
        `<p class="passage" lang="en">${escapeText(card.prompt)}</p>`}
      <form id="recall-form">${checked ? '' : `<label for="recall-entry">Điền theo chữ đầu: ${initials}${card.answer === 'leftovers' ? ' · số nhiều' : ''}</label>
        <input id="recall-entry" lang="en" maxlength="80" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="off">`}
        <div class="actions">${checked ? '' : '<button type="button" id="recall-skip">Chưa nhớ</button>'}
          <button class="primary" id="recall-submit">${checked ? index+1 === ids.length ? 'Xem tổng kết' : 'Từ tiếp →' : 'Kiểm tra'}</button></div></form></article>`;
    const submit = $('recall-submit');
    function step(skip) {
      if (checked) {
        session.index++;
        if (!active()) today.finish('recall');
      } else if (!checkRecall(book,skip,Date.now())) return;
      save(); render();
    }
    $('recall-form').onsubmit = event => {event.preventDefault();step(false);};
    if (checked) submit.focus({preventScroll:true});
    else {
      const input = $('recall-entry');
      input.value = session.draft;
      submit.disabled = !recallForm(input.value);
      input.oninput = () => {session.draft=input.value;submit.disabled=!recallForm(input.value);save();};
      $('recall-skip').onclick = () => step(true);
      input.focus({preventScroll:true});
    }
  }
  function open(part) {
    root = $('recall-page'); root.hidden = false;
    read();
    document.title = 'Nhớ từ trong câu · Tiếng Anh 9';
    if (part === 'session' && book.session) render();
    else hub(Number.isInteger(+part) && units[part-1] ? +part : 0);
  }
  function stop() {
    clearTimeout(timer);
    if (root) {root.replaceChildren();root.hidden=true;}
  }
  return {open,stop,status,storageKey:key,refresh:()=>{book=null;}};
})();
