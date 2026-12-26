const $ = id => document.getElementById(id);
const storageKey = 'learn-english:hanoi:01:v1';
const questions = sections.flatMap(s => s.questions);
const letters = 'ABCD';
const starts = sections.map((_, i) => sections.slice(0, i).reduce((n, s) => n + s.questions.length, 0));
const valid = a => typeof a === 'string' && /^[A-D]$/.test(a);

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(data?.answers) && data.answers.length === questions.length &&
        data.answers.every(a => a === null || valid(a)) && Number.isInteger(data.part) && sections[data.part]) {
      return { part: data.part, answers: data.answers, graded: data.graded === true && data.answers.every(valid) };
    }
  } catch { $('storage').hidden = false; }
  return { part: 0, answers: questions.map(() => null), graded: false };
}
const state = load();

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); }
  catch { $('storage').hidden = false; }
}

function updateProgress() {
  const done = state.answers.filter(valid).length;
  $('count').textContent = `${done}/${questions.length} câu đã làm`;
  document.querySelector('progress').value = done;
  sections.forEach((section, i) => {
    const total = section.questions.length;
    const count = section.questions.filter((q, j) => {
      const choice = state.answers[starts[i] + j];
      return state.graded ? choice === q[2] : valid(choice);
    }).length;
    const button = $('sections').children[i];
    button.querySelector('span').textContent = `${count}/${total}`;
    button.classList.toggle('complete', count === total);
    button.setAttribute('aria-current', i === state.part ? 'step' : 'false');
  });
  $('status').textContent = state.graded ? 'Số câu đúng theo từng dạng. Chọn một phần để xem lời giải.' :
    done === questions.length ? 'Đã làm đủ 40 câu. Nộp bài để xem lời giải.' : 'Làm đủ 40 câu để xem điểm và lời giải.';
}

function questionHTML(section, question, id) {
  const [prompt, options, key, explanation] = question;
  const choice = state.answers[id];
  const correct = choice === key;
  const choices = options ? options.split('|') : section.choices;
  return `<fieldset id="q${id}" ${state.graded ? 'disabled' : ''}>
    <legend><b>Câu ${id + 1}</b><span lang="en">${prompt}</span></legend>
    ${choices.map((option, i) => {
      const letter = letters[i];
      const mark = !state.graded ? '' : letter === key ? 'right' : letter === choice ? 'wrong' : '';
      return `<label class="${mark}"><input type="radio" name="${id}" value="${letter}" ${choice === letter ? 'checked' : ''}>
        <strong>${letter}</strong><span lang="en">${option.replace(/\[(.+?)\]/g, '<u>$1</u>')}</span></label>`;
    }).join('')}
    ${state.graded ? `<p class="feedback ${correct ? 'right' : 'wrong'}"><strong>${correct ? `Đúng · ${key}` : `Bạn chọn ${choice} · Đáp án ${key}`}</strong><br>${explanation}</p>` : ''}
  </fieldset>`;
}

function render() {
  const i = state.part;
  const s = sections[i];
  $('lesson').innerHTML = `<small>PHẦN ${i + 1} / ${sections.length} &nbsp; · &nbsp; CÂU ${starts[i]+1}–${starts[i]+s.questions.length}</small>
    <h2 tabindex="-1">${s.title}</h2><p class="instruction">${s.instruction}</p>
    ${state.graded ? `<p class="unit">Ôn lại: ${s.unit}</p>` : ''}
    ${s.passage ? `<div lang="en" class="passage">${s.passage}</div>` : ''}
    ${s.questions.map((q, j) => questionHTML(s, q, starts[i]+j)).join('')}`;
  $('previous').disabled = i === 0;
  $('next').textContent = i < sections.length - 1 ? 'Phần sau →' : state.graded ? 'Về phần đầu' : 'Nộp bài';
  $('grade').textContent = state.graded ? 'Làm lại từ đầu' : 'Nộp bài';
  if (state.graded) {
    const score = questions.filter((q, j) => q[2] === state.answers[j]).length;
    $('result').textContent = `Kết quả: ${score}/${questions.length} câu đúng · ${score / 4}/10 điểm luyện tập`;
  } else $('result').textContent = '';
  updateProgress();
}

function go(part) {
  state.part = part;
  save();
  render();
  document.querySelector('h2').focus({ preventScroll: true });
  document.querySelector('article').scrollIntoView();
}

function submit() {
  const missing = state.answers.indexOf(null);
  if (missing !== -1) {
    go(starts.findLastIndex(start => start <= missing));
    $('status').textContent = `Chưa nộp bài. Hãy làm câu ${missing + 1} trước.`;
    const field = $('q' + missing);
    field.insertAdjacentHTML('beforeend', '<p role="alert">Câu này còn trống. Hãy chọn một đáp án.</p>');
    field.querySelector('input').focus();
    field.scrollIntoView({ block: 'center' });
    return;
  }
  state.graded = true;
  const incorrect = questions.findIndex((q, i) => state.answers[i] !== q[2]);
  go(incorrect < 0 ? 0 : starts.findLastIndex(start => start <= incorrect));
}

sections.forEach((s, i) => {
  const button = document.createElement('button');
  button.innerHTML = `${i + 1}. ${s.title} <span></span>`;
  button.onclick = () => go(i);
  $('sections').append(button);
});
$('lesson').onchange = ({target}) => {
  if (state.graded) return;
  state.answers[Number(target.name)] = target.value;
  target.closest('fieldset').querySelector('[role=alert]')?.remove();
  save();
  updateProgress();
};
$('previous').onclick = () => go(state.part - 1);
$('next').onclick = () => {
  if (state.part < sections.length - 1) go(state.part + 1);
  else if (state.graded) go(0);
  else submit();
};
$('grade').onclick = () => {
  if (!state.graded) return submit();
  if (!confirm('Xóa kết quả đề này và bắt đầu lại?')) return;
  state.graded = false;
  state.answers.fill(null);
  go(0);
};
render();
