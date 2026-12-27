// Local practice identifiers, not official codes. Stable across changes to the
// mock catalog so a printed answer sheet can always be paired with its booklet.
function practiceCode(paper) {
  const codes = {practice:'901','hanoi-02':'902','2025-011':'011','2025-minh-hoa':'903','hanoi-03':'904'};
  return codes[paper.id] || `1${paper.id.slice(-2)}`;
}
function printPath(paper,part = '') {
  return `#/in-de/${paper.id}${part ? '/'+part : ''}`;
}
function paperOptions(choices) {
  const longest = Math.max(...choices.map(text => text.length));
  const layout = longest <= 15 ? 'four' : longest <= 37 ? 'two' : 'one';
  return `<div lang="en" class="paper-options ${layout}">${choices.map((text,i) =>
    `<span><b>${letters[i]}.</b> ${mark(text)}</span>`).join('')}</div>`;
}
function paperQuestion(q,index,group) {
  const sign = group.type === 'signs' && signParts(q);
  const compact = isCloze(group) || isPronunciationGroup(group);
  return `<div class="paper-question${compact ? ' compact' : ''}" data-number="${index+1}">
    <b>${index+1}.</b>${compact ? '' : `<span lang="en">${mark(sign ? sign.ask : q.prompt)}</span>`}
    ${sign ? signStimulus(sign) : ''}${paperOptions(q.choices)}</div>`;
}
function paperSection(group) {
  const {start,questions,type,passage} = group;
  const heading = `<h2>Câu ${start+1}–${start+questions.length} · ${group.title}</h2><p class="paper-task">${group.instruction}</p>`;
  // Four final gaps share one bank. Print that bank once rather than four times.
  if (type === 'fill') {
    const text = mark(passage).replace(/\((\d+)\)\s*___/g,(_,n) => `<b data-number="${n}">(${n}) ___</b>`);
    return `<section class="paper-section keep">${heading}<p class="paper-text" lang="en">${text}</p>${paperOptions(questions[0].choices)}</section>`;
  }
  const stimulus = passage ? `<p class="paper-text" lang="en">${mark(passage)}</p>` : '';
  const keep = ['order','notice','cloze','sound','stress'].includes(type);
  return `<section class="paper-section${keep ? ' keep' : ''}">${heading}${stimulus}
    ${questions.map((q,i) => paperQuestion(q,start+i,group)).join('')}</section>`;
}
function questionBooklet(paper) {
  return `<section class="paper-page booklet"><div class="paper-heading"><b>Tiếng Anh 9 · Ôn vào 10 Hà Nội</b><b>Mã luyện ${practiceCode(paper)}</b></div>
    <h1>${escapeText(paper.title)}</h1>
    <p class="paper-intro">Bản luyện tập · 40 câu · 60 phút · Chọn một phương án A, B, C hoặc D cho mỗi câu trên phiếu riêng.</p>
    ${paper.groups.map(paperSection).join('')}
    <div class="paper-end">— Hết · Mã luyện ${practiceCode(paper)} —<br>${paper.paper ? 'Nguồn: Academic English — Thầy Hà · Bản luyện tập đã biên tập.' : paper.id.startsWith('2025-') ? 'Nguồn: Loigiaihay.com · Bản luyện tập đã biên tập.' : 'Đề tự soạn để luyện tập.'}</div></section>`;
}
function digitGrid(title,count) {
  return `<div class="digit-grid"><b>${title}</b><div class="digit-columns">${Array.from({length:count},() =>
    `<div><span class="digit-box"></span>${[...'0123456789'].map(n => `<span class="bubble">${n}</span>`).join('')}</div>`).join('')}</div></div>`;
}
function answerPage(paper) {
  return `<section class="paper-page bubble-sheet"><div class="paper-heading"><b>Tiếng Anh 9 · Hà Nội</b><b>Phiếu tập tô · Không dùng để chấm máy</b></div>
    <h1>Phiếu trả lời trắc nghiệm</h1><p class="paper-intro">${escapeText(paper.title)} · 40 câu · 60 phút</p>
    <div class="sheet-top"><div class="sheet-notes"><p>Họ tên: ..........................................................</p><p>Ngày luyện: ................................................</p>
      <p>1. Tự đặt số báo danh để luyện. Chép mã luyện từ đề. Viết mỗi chữ số vào một ô rồi tô số tương ứng trong cột bên dưới.</p>
      <p>2. Mỗi câu chỉ tô kín một ô A–D. Nếu đổi đáp án, tẩy sạch ô cũ. Kiểm tra số câu để tránh tô lệch hàng.</p></div>
      ${digitGrid('Số báo danh tự đặt',6)}${digitGrid('Mã luyện',3)}</div>
    <div class="bubble-grid">${Array.from({length:4},(_,col) => `<div>${Array.from({length:10},(_,i) => {
      const n = col*10+i+1;
      return `<div class="bubble-row" data-answer="${n}"><b>${n}</b>${[...letters].map(letter => `<span class="bubble">${letter}</span>`).join('')}</div>`;
    }).join('')}</div>`).join('')}</div>
    <div class="sheet-score">Đã kiểm tra: □ Số báo danh　□ Mã luyện　□ Câu trống　□ Câu tô hai ô<br>
      Số câu đúng: ........ / 40　 × 0,25 = ........ / 10　 ·　 Thời gian còn lại: ........ phút</div>
    <p class="sheet-foot">Tự chấm: nana-learn.github.io/learn-english/#/cham-phieu<br>Phiếu tự soạn, không phải mẫu của Sở. Khi đi thi, làm theo hướng dẫn của cán bộ coi thi.</p></section>`;
}
function showPrint(root,paper,part) {
  document.title = `Mã luyện ${practiceCode(paper)} · ${paper.title}`;
  document.body.classList.add('paper-mode');
  const modes = [['','Đề và phiếu'],['de','Chỉ đề'],['phieu','Chỉ phiếu']];
  root.innerHTML = `<section class="print-controls exam-source"><a href="#/thi-thu">← Thi thử</a><h1>In đề luyện trên giấy</h1>
    <label for="print-select">Chọn đề · Mã luyện do trang quy ước</label>
    <select id="print-select">${mockPapers.map(p => `<option value="${p.id}" ${p===paper?'selected':''}>${practiceCode(p)} · ${escapeText(p.title)}</option>`).join('')}</select>
    <div class="print-links">${modes.map(([value,title]) => `<a href="${printPath(paper,value)}" aria-current="${value===part?'page':'false'}">${title}</a>`).join('')}
      <button type="button" class="primary" id="print-now">In / Lưu PDF</button></div>
    <a class="drill-link" href="${sheetPath(paper)}">Nhập đáp án sau khi làm trên giấy · Mã ${practiceCode(paper)} →</a>
    <p class="note">Chọn khổ A4 dọc. Nếu có, tắt đầu trang và chân trang của trình duyệt. Không in đáp án, lời giải hay bài làm đã lưu. Không khởi động đồng hồ thi thử.</p></section>
    ${part === 'phieu' ? '' : questionBooklet(paper)}${part === 'de' ? '' : answerPage(paper)}`;
  $('print-now').onclick = () => window.print();
  $('print-select').onchange = event => {
    location.hash = printPath(mockPapers.find(p => p.id === event.target.value),part);
  };
}
