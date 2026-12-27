// Manual transcription of the four ten-question columns on our practice sheet.
// A blank or a double mark must occupy one position; never shift later answers.
function sheetBlock(text) {
  const value = text.toUpperCase().replace(/\s/g,'').replace(/[–—−]/g,'-');
  return /^[ABCDX-]{0,10}$/.test(value) ? value : null;
}
function blankSheet() { return {blocks:['','','',''],submittedAt:null}; }
function restoreSheet(raw) {
  if (!Array.isArray(raw?.blocks) || raw.blocks.length !== 4 ||
      !raw.blocks.every(b => typeof b === 'string' && sheetBlock(b) === b)) return blankSheet();
  const graded = raw.blocks.every(b => b.length === 10) && Number.isSafeInteger(raw.submittedAt) && raw.submittedAt > 0;
  return {blocks:[...raw.blocks],submittedAt:graded ? raw.submittedAt : null};
}
function sheetResult(paper,sheet) {
  if (!sheet.submittedAt || !fitsHanoiFormat(paper) || sheet.blocks.some(b => b.length !== 10)) return null;
  const marks = sheet.blocks.join('');
  const answers = [...marks].map(c => letters.includes(c) ? c : null);
  const missed = missedQuestions(paper,answers);
  const blank = marks.split('-').length-1, multiple = marks.split('X').length-1;
  return {...score(paper,answers),marks,answers,missed,blank,multiple,wrong:missed.length-blank-multiple,
    submittedAt:sheet.submittedAt};
}
function sheetPath(paper) { return `#/cham-phieu/${practiceCode(paper)}`; }

function createSheetChecker(root,ready,question,correction) {
  const prefix = 'learn-english:hanoi:sheet:v1:';
  const sheets = new Map();
  function read(paper) {
    if (!sheets.has(paper.id)) {
      let raw;
      try { raw = JSON.parse(localStorage.getItem(prefix+paper.id)); }
      catch { $('storage').hidden = false; }
      sheets.set(paper.id,restoreSheet(raw));
    }
    return sheets.get(paper.id);
  }
  function save(paper,sheet) {
    sheets.set(paper.id,sheet);
    try { localStorage.setItem(prefix+paper.id,JSON.stringify(sheet)); }
    catch { $('storage').hidden = false; }
  }
  function hub() {
    document.title = 'Chấm phiếu giấy · Ôn vào 10';
    root.innerHTML = `<section class="block"><a href="#/thi-thu">← Thi thử</a><h1>Chấm phiếu giấy</h1>
      <p>Đối chiếu mã luyện ở đầu đề. Đây là mã riêng của trang, không phải mã tra cứu điểm thi. Chỉ nhập câu trả lời, không cần tên hay số báo danh.</p>
      ${mockPapers.map(paper => {
        const sheet = read(paper);
        const n = sheet.blocks.join('').length;
        const result = sheetResult(paper,sheet);
        return `<a class="result-row" href="${sheetPath(paper)}"><span><b>Mã ${practiceCode(paper)}</b> · ${escapeText(paper.title)}</span>
          <b>${result ? `${result.grade}/10 · Xem lại` : n ? `${n}/40 · Nhập tiếp` : 'Nhập phiếu'} →</b></a>`;
      }).join('')}</section>`;
  }
  function heading(paper) {
    return `<div class="row"><a href="#/cham-phieu">← Đổi mã luyện</a><a href="${printPath(paper)}">Xem bản in →</a></div>
      <h2>Mã ${practiceCode(paper)} · ${escapeText(paper.title)}</h2>`;
  }
  function editor(paper,sheet) {
    root.innerHTML = `<article class="retry sheet-editor">${heading(paper)}
      <p>Nhập từng cột từ trên xuống. Mỗi câu một kí tự: <b>A B C D</b>, dấu <b>–</b> (gõ <b>-</b>) nếu trống, <b>X</b> nếu tô nhiều ô. Không dùng khoảng trắng thay cho câu trống.</p>
      <p class="note">Bấm số câu để sửa đúng vị trí trong cột. Mỗi cột cần đủ 10 kí tự.</p>
      ${sheet.blocks.map((_,i) => `<section class="sheet-block"><label for="column-${i}">Câu ${i*10+1}–${i*10+10}</label>
        <input id="column-${i}" autocapitalize="characters" spellcheck="false" autocomplete="off" placeholder="10 kí tự" aria-describedby="error-${i}">
        <div class="sheet-strip"></div><p class="note" id="error-${i}" role="status"></p></section>`).join('')}
      <p class="sheet-count" role="status"></p><button class="primary" id="grade-sheet">Chấm phiếu</button>
      <p class="note">Phiếu giấy được lưu riêng trên trình duyệt này. Không thay điểm luyện đề hoặc thi thử.</p></article>`;
    const blocks = Array.from(root.querySelectorAll('.sheet-block'));
    const inputs = blocks.map(block => block.querySelector('input'));
    const submit = $('grade-sheet');
    function update() {
      const valid = inputs.every(input => sheetBlock(input.value) !== null);
      const marks = sheet.blocks.join('');
      root.querySelector('.sheet-count').textContent = valid ?
        `Đã nhập ${marks.length}/40 · ${marks.split('-').length-1} trống · ${marks.split('X').length-1} tô nhiều ô` :
        'Cột không hợp lệ chưa được lưu. Kiểm tra lại trước khi chấm.';
      submit.disabled = !valid || marks.length !== 40;
    }
    blocks.forEach((block,i) => {
      const input = inputs[i];
      input.value = sheet.blocks[i];
      const strip = block.querySelector('.sheet-strip');
      function paint() {
        const value = sheetBlock(input.value);
        input.setAttribute('aria-invalid',String(value === null));
        block.querySelector('p').textContent = value === null ? 'Chỉ dùng A–D, - hoặc X. Không quá 10 kí tự mỗi cột.' : '';
        strip.hidden = value === null;
        if (value === null) return;
        sheet.blocks[i] = value;
        strip.innerHTML = Array.from({length:10},(_,j) => {
          const n = i*10+j+1, mark = value[j];
          const label = mark === '-' ? 'trống' : mark === 'X' ? 'tô nhiều ô' : mark || 'chưa nhập';
          return `<button type="button" data-cell="${j}" aria-label="Câu ${n}: ${label}" ${j > value.length ? 'disabled' : ''}>${n}<b>${mark || '·'}</b></button>`;
        }).join('');
      }
      strip.onclick = event => {
        const cell = event.target.closest('button');
        if (!cell) return;
        const pos = Number(cell.dataset.cell);
        input.value = sheet.blocks[i];
        input.focus(); input.setSelectionRange(pos,pos+1);
      };
      input.oninput = () => {
        paint(); update();
        if (sheetBlock(input.value) !== null) save(paper,sheet);
      };
      input.onkeydown = event => {
        if (event.key === 'Enter' && !event.isComposing && sheetBlock(input.value)?.length === 10) {
          event.preventDefault();
          (inputs[i+1] || submit).focus();
        }
      };
      paint();
    });
    update();
    submit.onclick = () => {
      if (submit.disabled || !confirm(`Chấm mã ${practiceCode(paper)}? Câu trống và câu tô nhiều ô đều được 0 điểm.`)) return;
      sheet.submittedAt = Date.now();
      save(paper,sheet);
      route();
    };
  }
  function resultFor(paper) {
    return fitsHanoiFormat(paper) ? sheetResult(paper,read(paper)) : null;
  }
  function results(paper,result,focus) {
    const {correct,grade,wrong,blank,multiple,answers,marks,missed} = result;
    const weak = errorsByGroup(paper,missed).filter(row => row.errors.length);
    const source = revisionSource(paper,attempt,trainer.timedAttempt,resultFor);
    const first = Number.isInteger(focus) && focus >= 0 && focus < 40 ? focus : missed[0] ?? 0;
    root.innerHTML = `<article class="retry">${heading(paper)}
      <div class="mock-result"><b>Phiếu giấy · ${grade}/10 điểm</b><p>${correct} đúng · ${wrong} sai · ${blank} trống · ${multiple} tô nhiều ô</p>
        ${missed.length ? `<a class="primary" href="${sheetPath(paper)}/sua">Làm lại ${missed.length} câu chưa đúng →</a>
          <details class="sheet-weak"><summary>Nhóm lỗi trên phiếu</summary>${weak.map(({group,errors}) =>
            `<div class="weak-skill"><button data-error="${errors[0]}">${group.title} · ${errors.length} câu</button>
              <div>${drillLink(group.type)}${guideLink(group)}</div></div>`).join('')}</details>
          ${phrasePractice.resultLink(paper,answers,'sheet')}
          ${source?.mode === 'sheet' ? '<a class="drill-link" href="#/so-loi">Ôn cách quãng trong sổ lỗi sai →</a>' :
            '<p class="note">Sổ lỗi sai đang ưu tiên kết quả thi thử hoặc bài luyện mới hơn của cùng đề. Em vẫn có thể làm lại các câu trên phiếu này.</p>'}` : ''}
        <p>Chọn số câu để đọc lời giải. Dấu – là câu trống, X là câu tô nhiều ô.</p></div>
      <div class="sheet-results">${paper.questions.map((q,i) => `<button type="button" data-detail="${i}" class="${q.key===answers[i]?'right':'wrong'}">${i+1} · ${marks[i]} ${q.key===answers[i]?'✓':'×'}</button>`).join('')}</div>
      <div id="sheet-question" tabindex="-1"></div>
      <div class="sheet-actions"><button id="edit-sheet">Sửa dữ liệu đã nhập</button><button id="clear-sheet">Nhập phiếu mới</button></div></article>`;
    function show(i) {
      const target = $('sheet-question');
      root.querySelectorAll('[data-detail]').forEach(b=>b.setAttribute('aria-current',Number(b.dataset.detail) === i ? 'step' : 'false'));
      const group = paper.groups.findLast(g=>g.start <= i);
      target.innerHTML = `${marks[i] === 'X' ? '<p class="sheet-multiple">Phiếu tô nhiều ô: không tính điểm cho câu này.</p>' : ''}
        ${question(paper,i,{answers,graded:true,fullReview:true,multiple:marks[i] === 'X'})}${guideLink(group)}
        <button type="button" class="back-to-sheet">↑ Về phiếu</button>`;
      target.querySelector('.back-to-sheet').onclick = () => {
        const button = root.querySelector(`[data-detail="${i}"]`);
        button.focus({preventScroll:true}); button.scrollIntoView({block:'center'});
      };
    }
    root.onclick = event => {
      const button = event.target.closest('[data-detail],[data-error]');
      if (!button) return;
      show(Number(button.dataset.detail ?? button.dataset.error));
      $('sheet-question').focus({preventScroll:true}); $('sheet-question').scrollIntoView();
    };
    show(first);
    function edit(clear) {
      if (!confirm(clear ? 'Xoá kết quả phiếu giấy của mã này để nhập phiếu mới?' : 'Mở lại phiếu giấy để sửa? Em sẽ cần chấm lại.')) return;
      const sheet = clear ? blankSheet() : read(paper);
      sheet.submittedAt = null;
      save(paper,sheet);
      route();
    }
    $('edit-sheet').onclick = () => edit(false);
    $('clear-sheet').onclick = () => edit(true);
  }
  async function open(code,mode) {
    const paper = mockPapers.find(p=>practiceCode(p)===code);
    if (!paper) return hub();
    document.title = `Chấm phiếu ${code} · Tiếng Anh 9`;
    const sheet = read(paper), result = sheetResult(paper,sheet);
    if (!result) return editor(paper,sheet);
    if (!await ready(paper,'#/cham-phieu')) return;
    if (mode === 'sua' && result.missed.length) return correction(paper,result.answers,sheetPath(paper));
    results(paper,result,Number(mode)-1);
  }
  window.addEventListener('storage',event => {
    if (event.key !== null && !event.key.startsWith(prefix)) return;
    sheets.clear();
    if (['cham-phieu','so-loi','drills'].includes(location.hash.split('/')[1])) route();
  });
  return {open,resultFor};
}
