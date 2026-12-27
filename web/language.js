function isLanguageGroup(group) {
  return group.type === 'language' || group.type === 'response';
}

// Split the option only for a two-gap question: punctuation and hyphenated
// words inside a single answer (especially in a dialogue) are part of the text.
function languagePieces(q,letter) {
  const parts = q.prompt.split('___');
  if (parts.length !== 2 && parts.length !== 3) return null;
  const answer = clozeWord(q,letter);
  const inserts = parts.length === 2 ? [answer] : answer.split(/\s*[–/]\s*|\s+-\s+/);
  if (inserts.length !== parts.length-1) return null;
  const pieces = [parts[0]];
  inserts.forEach((text,i) => {
    const following = /[.?!]$/.test(text) ? parts[i+1].replace(/^\./,'') : parts[i+1];
    pieces.push(text,following);
  });
  return pieces;
}
function completedSentence(q,letter,showCue = false) {
  const pieces = (letter && languagePieces(q,letter)) || [q.prompt];
  const cue = showCue && q.contrast && escapeText(q.contrast.cue);
  return pieces.map((text,i) => {
    const html = escapeText(text);
    if (i%2) return `<mark>${html}</mark>`;
    return cue ? html.replace(cue,`<u>${cue}</u>`) : html;
  }).join('');
}
function languageReview(q,selected) {
  if (!scored(q)) return '';
  const compare = selected && selected !== q.key ? `<details><summary>So với câu em chọn · ${selected}</summary>
    <p lang="en">${completedSentence(q,selected)}</p></details>` : '';
  const zero = [q.key,selected].some(letter => letter && clozeWord(q,letter) === '∅');
  return `<div class="language-review"><b>Đọc lại câu đúng · ${q.key}</b><p lang="en">${completedSentence(q,q.key,true)}</p>${compare}${contrastReview(q)}
    ${zero ? '<span class="note">∅ = không thêm mạo từ.</span>' : ''}</div>`;
}

// Previews are transient. Only a radio selection can change saved progress.
function mountLanguageChecks(host,group) {
  host.querySelectorAll('fieldset').forEach((field,i) => {
    const q = group.questions[i];
    const prompt = field.querySelector('legend span');
    const bar = document.createElement('div');
    bar.className = 'compare-bar language-try';
    bar.innerHTML = `<span>Thử trong câu</span>${[...letters].map(letter =>
      `<button type="button" data-try="${letter}" aria-label="Thử phương án ${letter}" aria-pressed="false">${letter}</button>`).join('')}
      ${q.contrast ? '<button type="button" data-cue aria-pressed="false">Dấu hiệu</button>' : ''}
      <p class="note" role="status"></p>`;
    field.querySelector('legend').after(bar);
    const buttons = bar.querySelectorAll('[data-try]');
    const clue = bar.querySelector('[data-cue]');
    let current, showCue = false;
    const zero = [...letters].some(letter => clozeWord(q,letter) === '∅');
    function display(letter) {
      const selected = field.querySelector('input:checked')?.value;
      for (const button of buttons) button.setAttribute('aria-pressed',String(button.dataset.try === letter));
      current = letter;
      prompt.innerHTML = completedSentence(q,letter,showCue);
      prompt.classList.toggle('trying',!!letter);
      const status = letter ? `Đang thử ${letter}. ` : '';
      bar.querySelector('p').textContent = status + (selected ? `Đã chọn ${selected}.` : 'Chọn nút tròn để ghi đáp án.') + (zero ? ' ∅ = không thêm mạo từ.' : '');
    }
    bar.onclick = event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button === clue) {
        showCue = !showCue;
        clue.setAttribute('aria-pressed',String(showCue));
        display(current);
      } else display(button.getAttribute('aria-pressed') === 'true' ? null : button.dataset.try);
    };
    field.oninput = event => display(event.target.value);
    display(field.querySelector('input:checked')?.value);
  });
}
