const $ = id => document.getElementById(id);
const names = { course: 'Bài học', grammar: 'Ngữ pháp', words: 'Từ vựng', exams: 'Thi vào 10' };
const headings = {
  course: ['Global Success · Lớp 9', 'Học tiếng Anh lớp 9', '12 Unit và 4 bài ôn tập. Nghe, đọc, luyện nói rồi kiểm tra kiến thức.'],
  grammar: ['Ngữ pháp · Lớp 9', 'Hiểu cách dùng', '16 chuyên đề với ví dụ, lỗi dễ mắc và câu hỏi vận dụng.'],
  words: ['Từ vựng · 12 Unit', 'Học từ theo chủ đề', '266 mục từ có phiên âm, nghĩa tiếng Việt và bài luyện theo Unit.'],
  exams: ['Tiếng Anh · Hà Nội', 'Ôn thi vào lớp 10', '10 đề theo tài liệu Hà Nội và 1 đề tự luyện. Làm bài rồi xem lời giải từng câu.'],
};
const attempts = new Map();
let item, state;
function attempt(activity) {
  if (!attempts.has(activity.id)) {
    let data;
    try { data = JSON.parse(localStorage.getItem(activity.storageKey)); }
    catch { $('storage').hidden = false; }
    attempts.set(activity.id, restoreAttempt(activity, data));
  }
  return attempts.get(activity.id);
}
function save() {
  attempts.set(item.id, state);
  try { localStorage.setItem(item.storageKey, JSON.stringify(state)); }
  catch { $('storage').hidden = false; }
}
function done(activity, data) {
  return activity.questions.filter((q, i) => answered(q, data.answers[i])).length;
}
function num(i) { return String(i).padStart(2, '0'); }
function escapeText(s) {
  return s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}
function mark(s) {
  return escapeText(s).replace(/\[([^\]]+)\]/g, '<u>$1</u>');
}
function duration(activity) { return activity.id === '2021-119' ? 45 : 60; }
function badge(activity) {
  const data = attempt(activity);
  if (data.graded) return `<span class="pill finished">✓ ${score(activity, data.answers).correct}/${activity.count} đúng</span>`;
  const amount = done(activity, data);
  return amount ? `<span class="pill">${amount}/${activity.questions.length} đã làm</span>` : '';
}
function card(activity) {
  const {id, label, title, questions, lesson, track} = activity;
  const description = lesson?.focus || (id.startsWith('review') ? 'Đọc hiểu và vận dụng kiến thức 3 Unit' :
    track === 'words' ? `${questions.length} mục từ · Nghe và luyện nghĩa` :
    `${questions.length} câu · ${duration(activity)} phút${activity.written ? ' · Có phần viết' : ''}`);
  return `<a class="card ${id.startsWith('review') ? 'review' : ''}" href="#/${id}">
    <div class="row"><small>${label}</small>${badge(activity)}</div>
    <h3>${title}</h3><p>${description}</p><span class="arrow" aria-hidden="true">↗</span></a>`;
}
function block(title, list) {
  return `<section class="block"><h2>${title}</h2><div class="cards">${list.map(card).join('')}</div></section>`;
}
function catalog(track, selectedUnit) {
  const list = tracks[track];
  const [label, heading, description] = headings[track];
  const completed = list.filter(a => attempt(a).graded).length;
  const next = list.find(a => !attempt(a).graded && done(a, attempt(a))) || list.find(a => !attempt(a).graded);
  document.title = `${names[track]} · Tiếng Anh 9`;
  $('welcome').innerHTML = `<small>${label}</small><h1 tabindex="-1">${heading}</h1><p>${description}</p>
    <div class="row"><span id="resume">${next ? resumeLink(next) : ''}</span>
    <strong>Đã xong ${completed}/${list.length}</strong></div>`;
  if (track === 'course') {
    $('listing').innerHTML = ['Cộng đồng của chúng ta', 'Di sản của chúng ta', 'Thế giới của chúng ta', 'Tầm nhìn tương lai']
      .map((name, i) => block(`${num(i+1)} · ${name}`, list.slice(i*4, i*4+4))).join('');
  } else if (track === 'grammar') {
    $('listing').innerHTML = block('Nền tảng câu', list.slice(0, 8)) + block('So sánh và biến đổi câu', list.slice(8));
  } else if (track === 'words') {
    vocabulary(selectedUnit);
  } else {
    $('listing').innerHTML = block('Đề tự luyện và hai năm gần nhất', list.slice(0, 3)) +
      block('Minh họa và tham khảo 2025', list.slice(3, 7)) + block('Luyện thêm theo năm học', list.slice(7)) +
      '<p class="note">Bản luyện tập biên tập từ các đề và bảng đáp án do Loigiaihay.com tổng hợp. Số năm theo năm học trên đề. Biển báo được chuyển thành chữ. Câu có dữ liệu mâu thuẫn được ghi rõ và không tính điểm. Điểm chỉ để tự luyện.</p>';
  }
}

function resumeLink(a) {
  const action = attempt(a).graded ? 'Xem lại' : done(a, attempt(a)) ? 'Tiếp tục' : 'Bắt đầu';
  return `<a class="primary" href="#/${a.id}">${action} · ${a.track === 'exams' ? a.title : a.label} →</a>`;
}
function speechButton(text, label) {
  return `<button class="audio" type="button" data-say="${encodeURIComponent(text)}">▷ ${label}</button>`;
}
document.addEventListener('click', event => {
  const button = event.target.closest('[data-say]');
  if (!button) return;
  const warning = () => { $('audio-status').textContent = 'Không phát được âm thanh. Hãy bật giọng đọc tiếng Anh trong thiết bị hoặc xem văn bản.'; };
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return warning();
  $('audio-status').textContent = '';
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(decodeURIComponent(button.dataset.say));
  utterance.lang = 'en-GB';
  utterance.rate = 0.86;
  utterance.onerror = e => { if (!['canceled','interrupted'].includes(e.error)) warning(); };
  speechSynthesis.speak(utterance);
});
function vocabulary(unit) {
  $('listing').innerHTML = `<section class="block"><h2>Tra từ</h2>
    <div class="filters"><input id="search" type="search" aria-label="Tra từ" placeholder="Tìm bằng tiếng Anh hoặc tiếng Việt…">
    <select id="filter" aria-label="Chủ đề"><option value="0">Tất cả Unit</option>
      ${units.map((u,i) => `<option value="${i+1}">Unit ${i+1} · ${u.title}</option>`).join('')}</select></div>
    <div id="matches" aria-live="polite"></div><div id="dictionary"></div></section>`;
  $('filter').value = String(unit);
  const defaultResume = $('resume').innerHTML;
  const normalize = s => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ','d');
  function search() {
    const query = normalize($('search').value.trim());
    const selection = Number($('filter').value);
    $('resume').innerHTML = selection ? resumeLink(tracks.words[selection-1]) : defaultResume;
    let count = 0;
    $('dictionary').innerHTML = words.map((list,i) => {
      if (selection && i+1 !== selection) return '';
      const found = list.filter(([term,,vi]) => normalize(term+' '+vi).includes(query));
      if (!found.length) return '';
      count += found.length;
      return `<section class="word-group"><div class="row"><h3><a href="#/unit-${i+1}">Unit ${i+1} · ${units[i].title}</a></h3>
        ${badge(tracks.words[i])}<a class="pill" href="#/vocab-${i+1}">Luyện ${list.length} từ →</a></div>
        ${found.map(([term,ipa,vi]) => `<div class="word"><b lang="en">${term}</b><span>${ipa}</span><span>${vi}</span>
          ${speechButton(term.split(' (')[0], 'Nghe')}</div>`).join('')}</section>`;
    }).join('');
    $('matches').textContent = count ? `${count} mục từ` : 'Không có từ phù hợp. Thử bỏ bộ lọc hoặc tìm từ ngắn hơn.';
  }
  $('search').oninput = search;
  $('filter').onchange = search;
  search();
}

function study() {
  const lesson = item.lesson;
  $('related').innerHTML = '';
  $('study').innerHTML = '';
  if (!lesson) return;
  if (lesson.grammar) {
    const n = Number(item.id.split('-')[1]);
    $('related').innerHTML = `<small>Học cùng bài này</small><a href="#/words/${n}">Tra ${words[n-1].length} từ · Unit ${n}</a>
      <a href="#/vocab-${n}">Luyện từ vựng</a>${lesson.grammar.map(g => `<a href="#/grammar-${g}">${grammar[g-1].title}</a>`).join('')}`;
  }
  $('study').innerHTML = `${lesson.rule ? `<h2>${lesson.focus}</h2><p>${lesson.rule}</p>
    <div class="example"><p lang="en">${lesson.example}</p>${speechButton(lesson.example, 'Nghe ví dụ')}</div>` : ''}
    ${lesson.trap ? `<p><b>Dễ nhầm · </b>${lesson.trap}</p>` : ''}
    ${lesson.sound ? `<p><b>Phát âm · </b>${lesson.sound}</p>` : ''}
    ${lesson.story ? `<section class="reading"><div class="row"><h3>Nghe và đọc</h3>${speechButton(lesson.story, 'Nghe đoạn văn')}</div>
      <details><summary>Xem bài đọc tiếng Anh</summary><p lang="en">${lesson.story}</p></details></section>` : ''}
    ${lesson.speak ? `<p><b>Luyện nói · </b>${lesson.speak}</p><p><b>Luyện viết · </b>${lesson.write}</p>` : ''}`;
}

function renderQuestion(q, index) {
  const selected = state.answers[index];
  const manual = !scored(q);
  const correct = q.key === selected;
  const note = !q.choices ? 'Tự đối chiếu' : manual ? 'Câu thảo luận · Không tính điểm' : '';
  const inputs = q.choices ? q.choices.map((choice, i) => {
    const letter = letters[i];
    const color = !state.graded || manual ? '' : q.key === letter ? 'right' : letter === selected ? 'wrong' : '';
    return `<label class="${color}"><input type="radio" name="${index}" value="${letter}" ${selected === letter ? 'checked' : ''}>
      <strong>${letter}</strong><span lang="${item.track === 'words' ? 'vi' : 'en'}">${mark(choice)}</span></label>`;
  }).join('') : `<textarea name="${index}" maxlength="1200" aria-label="Bài viết câu ${index+1}" rows="3" placeholder="Viết câu trả lời bằng tiếng Anh…">${escapeText(selected || '')}</textarea>`;
  const verdict = manual ? (q.choices ? 'Cùng phân tích' : 'Câu mẫu') : correct ? `Đúng · ${q.key}` : `Bạn chọn ${selected} · Đáp án ${q.key}`;
  return `<fieldset id="q${index}" ${state.graded ? 'disabled' : ''}>
    <legend><b>Câu ${index+1}${note ? ' · '+note : ''}</b><span lang="en">${mark(q.prompt)}</span></legend>
    ${item.track === 'words' ? speechButton(q.prompt.split(' /')[0].split(' (')[0], 'Nghe từ') : ''}
    ${inputs}${state.graded ? `<p class="feedback ${manual ? 'neutral' : correct ? 'right' : 'wrong'}"><strong>${verdict}</strong><br>${mark(q.why)}</p>` : ''}
  </fieldset>`;
}
function updateProgress() {
  const count = done(item, state);
  const total = item.questions.length;
  $('count').textContent = `${count}/${total} câu đã làm`;
  const progress = document.querySelector('progress');
  progress.max = total;
  progress.value = count;
  item.groups.forEach((group, i) => {
    const button = $('sections').children[i];
    const list = group.questions;
    const attempted = list.filter((q,j) => answered(q, state.answers[group.start+j])).length;
    const correct = list.filter((q,j) => scored(q) && q.key === state.answers[group.start+j]).length;
    const possible = list.filter(scored).length;
    button.querySelector('span').textContent = state.graded ? (possible ? `${correct}/${possible}` : 'Tự xem') : `${attempted}/${list.length}`;
    button.classList.toggle('complete', state.graded ? correct === possible : attempted === list.length);
    button.setAttribute('aria-current', i === state.part ? 'step' : 'false');
  });
  $('status').textContent = state.graded ? 'Xem lời giải dưới từng câu.' : missingIndex(item, state.answers) < 0 ?
    'Đã đủ câu bắt buộc. Nộp bài để xem lời giải.' : 'Làm đủ các câu bắt buộc trước khi nộp.';
}
function renderPart() {
  const i = state.part, group = item.groups[i];
  const multi = item.groups.length > 1;
  const related = group.tip && activities.get(group.tip[1]);
  const help = !related ? '' : state.graded
    ? `<a class="pill" href="#/${related.id}">Ôn lại · ${related.title} →</a>`
    : `<details class="hint"><summary>Gợi ý cách làm</summary><p>${group.tip[0]}</p></details>`;
  $('lesson').innerHTML = `${multi ? `<small>Phần ${i+1}/${item.groups.length} · Câu ${group.start+1}–${group.start+group.questions.length}</small>` : ''}
    <h2 tabindex="-1">${group.title}</h2><p class="instruction">${group.instruction}</p>
    ${state.graded && group.unit ? `<p class="unit">Ôn lại: ${group.unit}</p>` : ''}
    ${help}
    ${group.passage ? `<div class="passage" lang="en">${mark(group.passage)}</div>` : ''}
    ${group.questions.map((q,j) => renderQuestion(q,group.start+j)).join('')}`;
  const active = $('sections').children[i];
  $('sections').scrollLeft = active.offsetLeft - $('sections').offsetLeft;
  $('grade').textContent = state.graded ? 'Làm lại từ đầu' : 'Nộp bài';
  $('previous').hidden = !multi;
  $('previous').disabled = i === 0;
  const last = i === item.groups.length-1;
  $('next').textContent = !last ? 'Phần sau →' : !state.graded ? 'Nộp bài' : 'Học tiếp →';
  $('result').textContent = '';
  if (state.graded) {
    const {correct,grade} = score(item, state.answers);
    $('result').textContent = `Đúng ${correct}/${item.count} câu tính điểm` + (grade === null ? ' · Tự đối chiếu phần viết' : ` · ${grade}/10 điểm luyện tập`);
  }
  updateProgress();
}
function renderActivity(activity) {
  item = activity;
  state = attempt(item);
  document.title = `${item.title} · Tiếng Anh 9`;
  $('back').textContent = '← ' + names[item.track];
  $('back').href = '#/' + item.track + (item.track === 'words' ? '/' + item.id.split('-')[1] : '');
  $('title').textContent = item.title;
  $('category').textContent = item.label;
  $('meta').textContent = item.track === 'exams' ? `${item.questions.length} câu · Gợi ý ${duration(item)} phút` +
    (item.disputed ? ` · ${item.disputed} câu thảo luận không tính điểm` : '') +
    (item.written ? ` · ${item.written} câu viết tự đối chiếu` : '') : '';
  $('sections').hidden = item.groups.length === 1;
  $('sections').innerHTML = item.groups.map((s,i) => `<button data-part="${i}">${i+1}. ${s.title} <span></span></button>`).join('');
  study();
  renderPart();
}
function go(part) {
  state.part = part;
  save();
  renderPart();
  $('lesson').querySelector('h2').focus({preventScroll:true});
  document.querySelector('article').scrollIntoView();
}
function submit() {
  const missing = missingIndex(item, state.answers);
  const target = missing < 0 ? item.questions.findIndex((q,i) => scored(q) && state.answers[i] !== q.key) : missing;
  state.graded = missing < 0;
  go(Math.max(0, item.groups.findLastIndex(g => g.start <= target)));
  if (missing >= 0) {
    const field = $('q'+missing);
    field.insertAdjacentHTML('beforeend', '<p role="alert">Chưa nộp bài. Hãy trả lời câu này trước.</p>');
    field.querySelector('input,textarea').focus();
    field.scrollIntoView({block: 'center'});
  }
}
$('lesson').oninput = ({target}) => {
  if (state.graded) return;
  state.answers[Number(target.name)] = target.value;
  target.closest('fieldset').querySelector('[role=alert]')?.remove();
  save();
  updateProgress();
};
$('sections').onclick = event => {
  const button = event.target.closest('[data-part]');
  if (button) go(Number(button.dataset.part));
};
$('previous').onclick = () => go(state.part - 1);
$('next').onclick = () => {
  if (state.part < item.groups.length - 1) return go(state.part + 1);
  if (!state.graded) return submit();
  const list = tracks[item.track];
  const next = list[list.indexOf(item)+1];
  location.hash = '#/' + (next?.id || item.track);
};
$('grade').onclick = () => {
  if (!state.graded) return submit();
  if (!confirm('Xóa kết quả bài này và làm lại?')) return;
  state = emptyAttempt(item);
  go(0);
};
function route() {
  window.speechSynthesis?.cancel();
  $('audio-status').textContent = '';
  const [id, n] = location.hash.slice(2).split('/');
  const activity = activities.get(id);
  const track = activity?.track || (Object.hasOwn(tracks,id) ? id : 'course');
  document.querySelectorAll('#tabs a').forEach(link => link.setAttribute('aria-current', link.hash === '#/'+track ? 'page' : 'false'));
  $('catalog').hidden = !!activity;
  $('activity').hidden = !activity;
  if (activity) renderActivity(activity);
  else catalog(track, Number.isInteger(+n) && words[n-1] ? +n : 0);
  window.scrollTo(0,0);
}
window.addEventListener('hashchange', route);
route();
