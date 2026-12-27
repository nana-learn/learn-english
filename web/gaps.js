// An untimed workspace for the shared A–D bank. Timed mocks and single-error
// retries still render individual questions without guides or automatic swaps.
const clueNames = {
  reference: 'Từ quy chiếu', sequence: 'Trình tự', contrast: 'Tương phản',
  cause: 'Nguyên nhân – kết quả', purpose: 'Mục đích', structure: 'Cấu trúc câu',
};
for (const [i, set] of cohesionSets.entries()) {
  const part = {
    type: 'fill', passage: set.passage, choices: set.choices, clues: set.clues,
    questions: set.clues.map(([key,,,,,why], j) => [`(${j+1})`, null, key, why]),
  };
  addActivity('cohesion', `ghep-${i+1}`, set.title, `Unit ${i+1} · ${units[i].title}`, [part]);
}

// Question numbers are absolute within the source paper (not always 37–40).
function gapSegments(group) {
  const parts = group.passage.split(/\((\d+)\)\s*___/);
  return parts.map((value,i) => i % 2 ? Number(value)-1 : value);
}
function placeChoice(group, answers, index, choice) {
  const end = group.start + group.questions.length;
  if (!Number.isInteger(index) || index < group.start || index >= end || (choice !== null && !/^[A-D]$/.test(choice))) return;
  const previous = answers[index];
  // Swap only inside this four-option bank, not across the whole answer sheet.
  for (let i=group.start; choice && i<end; i++) {
    if (i !== index && answers[i] === choice) answers[i] = previous;
  }
  answers[index] = choice;
}
function gapWords(q, selected, following) {
  const option = q.choices[letters.indexOf(selected)];
  if (!option) return '';
  // Some source papers include the full stop both in the option and after the gap.
  if (/^[.,;!?]/.test(following)) return option.replace(/\.$/, '');
  if (!/[.!?]$/.test(option) && (!following.trim() || /^\s+[A-Z]/.test(following))) return option + '.';
  return option;
}
function clueReport(getAttempt) {
  const rows = new Map(Object.keys(clueNames).map(key => [key, {total:0, correct:0}]));
  for (const activity of tracks.cohesion) {
    const data = getAttempt(activity);
    const group = activity.groups[0];
    group.questions.forEach((q,i) => {
      const row = rows.get(group.clues[i][1]);
      if (!data.graded) {
        if (!row.next) row.next = activity;
        return;
      }
      row.total++;
      if (data.answers[i] === q.key) row.correct++;
    });
  }
  return rows;
}

function mountGapBoard(host, group, data, onChange) {
  const {start, questions, clues} = group;
  const {answers, graded} = data;
  const segments = gapSegments(group);
  const first = questions.findIndex((q,i) => scored(q) && (graded ? answers[start+i] !== q.key : !answers[start+i]));
  let active = start + Math.max(0, first);
  let solved = graded;
  let hints = graded;
  const panels = questions.map((q,i) => renderQuestion(q, start+i, data));
  host.innerHTML = `<p class="note">${graded ? 'Chọn từng ô để xem lời giải bên dưới.' :
    'Chọn một ô trong đoạn rồi chọn A–D. Nếu đáp án đã dùng, hai ô sẽ đổi chỗ.'}</p>
    <div class="gap-passage passage" lang="en"></div>
    <div class="gap-nav" role="group" aria-label="Chọn ô cần xem">${questions.map((_,i) =>
      `<button type="button" data-slot="${start+i}"></button>`).join('')}</div>
    <div class="gap-tools">${clues ? '<button type="button" data-action="hint">Manh mối hai phía</button>' : ''}
      ${graded ? '<button type="button" data-action="compare"></button>' : '<button type="button" data-action="clear">Bỏ lựa chọn</button><button type="button" data-action="next">Ô trống tiếp →</button>'}</div>
    <p class="gap-hint"></p><p class="gap-window" lang="en"></p>
    <p class="gap-message note" role="status"></p>
    <div class="gap-panels">${panels.join('')}</div>`;
  const passage = host.querySelector('.gap-passage');
  const tabs = host.querySelectorAll('.gap-nav button');
  const fields = host.querySelectorAll('fieldset');
  const message = host.querySelector('.gap-message');
  const hint = host.querySelector('.gap-hint');
  const excerpt = host.querySelector('.gap-window');
  const tool = action => host.querySelector(`[data-action="${action}"]`);

  function refresh() {
    const clue = hints && clues?.[active-start];
    hint.hidden = !clue;
    hint.textContent = clue ? `${clueNames[clue[1]]} · ${clue[4]}` : '';
    if (clues) tool('hint').setAttribute('aria-pressed', String(hints));
    if (graded) tool('compare').textContent = solved ? 'Xem bài em ghép' : 'Xem đoạn đã chữa';
    else {
      tool('clear').disabled = !answers[active];
      tool('next').disabled = questions.every((_,j) => answers[start+j]);
    }
    function highlight(segment, j) {
      const anchor = clue && (segments[j+1] === active ? clue[2] : segments[j-1] === active ? clue[3] : null);
      const text = mark(segment);
      if (!anchor) return text;
      const escaped = escapeText(anchor);
      return text.replace(escaped, `<mark>${escaped}</mark>`);
    }
    passage.innerHTML = segments.map((segment,j) => {
      if (typeof segment === 'string') return highlight(segment, j);
      const q = questions[segment-start];
      // Discussion items never supply a definitive answer in the corrected passage.
      const letter = solved ? (scored(q) ? q.key : null) : answers[segment];
      const words = gapWords(q, letter, segments[j+1]);
      const label = letter || (solved ? '?' : '___');
      if (active === segment) {
        // On small screens the full passage can be several screens above the choices.
        const before = segments[j-1], after = segments[j+1];
        const left = before.length <= 110 ? before : '… ' + before.slice(-110).replace(/^\S*\s+/, '');
        const right = after.length <= 110 ? after : after.slice(0,110).replace(/\s+\S*$/, '') + ' …';
        excerpt.innerHTML = `${highlight(left,j-1)}<b>${mark(words || label)}</b>${highlight(right,j+1)}`;
      }
      return `<button type="button" class="gap-slot" data-slot="${segment}" aria-pressed="${segment===active}"><b>${segment+1} · ${label}</b>${words ? ' '+mark(words) : ''}</button>`;
    }).join('');
    questions.forEach((q,i) => {
      const index = start + i;
      const selected = answers[index];
      const status = !graded ? '' : !scored(q) ? ' · ?' : selected === q.key ? ' ✓' : ' ×';
      tabs[i].textContent = `${index+1} · ${selected || '–'}${status}`;
      tabs[i].setAttribute('aria-pressed', String(active === index));
      fields[i].hidden = active !== index;
      if (graded) return;
      for (const input of fields[i].querySelectorAll('input')) {
        input.checked = input.value === selected;
        const label = input.closest('label');
        label.querySelector('.used-at')?.remove();
        const used = questions.findIndex((_,j) => i !== j && answers[start+j] === input.value);
        if (used !== -1) label.insertAdjacentHTML('beforeend', `<small class="used-at">Ở ô ${start+used+1}</small>`);
      }
    });
    if (graded) {
      const note = questions.some(q => !scored(q)) ? ' Dấu ? là câu thảo luận, không tính điểm.' : '';
      message.textContent = solved ? `Đang xem đoạn đã chữa.${note}` : 'Đang xem các lựa chọn đã nộp.';
    }
  }
  function update(index, choice) {
    if (graded) return;
    const used = choice && questions.findIndex((_,i) => start+i !== index && answers[start+i] === choice);
    const previous = answers[index];
    active = index;
    placeChoice(group, answers, index, choice);
    host.querySelector('[role=alert]')?.remove();
    message.textContent = !choice ? `Đã bỏ lựa chọn ở ô ${index+1}.` : used >= 0 ?
      `Ô ${index+1} nhận ${choice}. Ô ${start+used+1} ${previous ? 'nhận '+previous : 'đang trống'}.` : `Đã ghép ${choice} vào ô ${index+1}.`;
    refresh();
    onChange();
  }
  host.oninput = event => {
    event.stopPropagation();
    update(Number(event.target.name),event.target.value);
  };
  host.onclick = event => {
    const button = event.target.closest('button');
    if (!button) return;
    const {slot, action} = button.dataset;
    if (action === 'clear') return update(active,null);
    if (action === 'compare') solved = !solved;
    if (action === 'hint') hints = !hints;
    if (slot !== undefined || action === 'next') message.textContent = '';
    if (slot !== undefined) active = Number(slot);
    if (action === 'next') {
      const offsets = questions.map((_,i) => start+(active-start+i+1)%questions.length);
      active = offsets.find(i => !answers[i]) ?? active;
    }
    refresh();
    if (slot !== undefined || action === 'next') {
      tabs[active-start].focus({preventScroll:true});
      tabs[active-start].scrollIntoView({block: innerWidth <= 900 ? 'start' : 'nearest'});
    }
  };
  refresh();
}
