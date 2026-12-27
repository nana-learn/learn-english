// The mock and correction screens share the site's question and explanation renderer.
const trainer = (() => {
  const root = document.getElementById('trainer');
  const records = new Map();
  const prefix = 'learn-english:hanoi:timed:v1:';
  let interval, generation = 0;

  function saveRun(paper, run) {
    records.set(paper.id, run);
    try { localStorage.setItem(prefix + paper.id, JSON.stringify(run)); }
    catch { $('storage').hidden = false; }
  }
  function getRun(paper) {
    if (!records.has(paper.id)) {
      let run = null;
      try { run = restoreMock(JSON.parse(localStorage.getItem(prefix + paper.id))); }
      catch { $('storage').hidden = false; }
      records.set(paper.id, run);
    }
    const run = records.get(paper.id);
    if (run && closeMock(run, Date.now())) saveRun(paper, run);
    return run;
  }
  function activePaper() {
    return mockPapers.find(p => getRun(p)?.ended === null);
  }
  function stop() {
    generation++;
    clearInterval(interval);
    root.hidden = true;
    root.replaceChildren();
    root.onclick = root.oninput = null;
  }
  function shortcut() {
    const active = activePaper();
    return `<a class="mock-link" href="#/thi-thu">${active ? 'Tiếp tục thi · Đồng hồ vẫn chạy' : 'Thi thử Hà Nội · 60 phút'} →</a>`;
  }
  function sourceLinks() {
    return `<details class="exam-source"><summary>Căn cứ luyện tập và cách ôn</summary>
      <p>Đề tiếng Anh không chuyên Hà Nội năm 2025 và 2026 có 40 câu trắc nghiệm trong 60 phút. Thứ tự các dạng thay đổi. Đây là mô phỏng để luyện, không phải cấu trúc đã công bố cho năm tới.</p>
      <p>Đối chiếu: <a href="https://hanoi.edu.vn/phong-quan-ly-thi-va-kdcl/ha-noi-cong-bo-de-thi-va-dap-an-cac-mon-toan-ngu-van-ngoai-ngu-khong-chuyen-ky/ctfull/552/16984">Sở GD&amp;ĐT Hà Nội</a> · <a href="https://vtv.vn/thi-lop-10-ha-noi-de-tieng-anh-vua-suc-khong-danh-do-thi-sinh-100260530162842216.htm">Phân tích đề 2026 trên VTV</a>.</p>
      <p>Hãy dành vài phút cuối kiểm tra câu bỏ trống và câu đánh dấu. Khi chữa, tự trả lời lại trước khi mở lời giải, rồi ôn lại sau vài ngày. <a href="https://ies.ed.gov/ncee/wwc/PracticeGuide/1">Hướng dẫn học tập của IES</a>.</p></details>`;
  }
  function hub() {
    document.title = 'Thi thử Hà Nội · Tiếng Anh 9';
    const completed = mockPapers.filter(p => getRun(p)).sort((a,b) => getRun(b).ended - getRun(a).ended);
    const mistakes = tracks.exams.filter(p => attempt(p).graded).map(p => ({p, errors:missedQuestions(p, attempt(p).answers)})).filter(x => x.errors.length);
    const options = mockPapers.map(p => `<option value="${p.id}">${p.title}${getRun(p) ? ' · đã thi' : ''}</option>`).join('');
    root.innerHTML = `<section class="mock-start"><div><small>Hà Nội · Tiếng Anh không chuyên</small>
      <h1>Thi thử vào lớp 10</h1><p>40 câu trắc nghiệm · 60 phút · 0,25 điểm mỗi câu đúng</p>
      <p>Không có gợi ý. Có thể bỏ qua và đánh dấu câu để xem lại. Đồng hồ vẫn chạy khi rời trang. Hết giờ, bài tự chấm và câu trống nhận 0 điểm.</p></div>
      <div class="mock-picker"><label for="mock-select">Chọn đề thi thử</label><select id="mock-select">${options}</select>
      <button class="primary" id="mock-start">Bắt đầu thi · 60 phút</button>
      <p class="note">Chỉ dùng đề đủ 40 câu A–D, không có câu tranh luận. Điểm thi thử lưu riêng với <a href="#/exams">luyện đề không bấm giờ</a>.</p></div></section>
      ${completed.length ? `<section class="block"><h2>Kết quả thi thử gần nhất theo đề</h2>${completed.map(p => {
        const run = getRun(p);
        return `<a class="result-row" href="#/thi-thu/${p.id}"><span>${p.title}<br><small>${new Date(run.ended).toLocaleDateString('vi-VN')}</small></span><b>${score(p, run.answers).grade}/10 · Xem lại →</b></a>`;
      }).join('')}</section>` : ''}
      <a class="result-row" href="#/drills"><span>Luyện 11 dạng bài với ngữ liệu mới</span><b>Xem gợi ý ôn tập →</b></a>
      <section class="block"><h2>Ôn lại lỗi trong kho đề</h2>${mistakes.length ? mistakes.map(({p,errors}) =>
        `<a class="result-row" href="#/sua-loi/${p.id}">${p.title}<b>Luyện lại ${errors.length} câu →</b></a>`).join('') :
        '<p class="note">Khi nộp một bài trong <a href="#/exams">Thi vào 10</a>, em có thể luyện riêng các câu sai tại đây. Điểm gốc được giữ nguyên.</p>'}</section>
      ${sourceLinks()}`;
    const pick = $('mock-select');
    pick.value = (!getRun(activities.get('hanoi-02')) ? 'hanoi-02' : mockPapers.find(p => !getRun(p))?.id) || 'hanoi-02';
    $('mock-start').onclick = async () => {
      const paper = activities.get(pick.value);
      if (getRun(paper) && !confirm('Thi lại sẽ thay kết quả thi thử trước của đề này. Tiếp tục?')) return;
      if (!await ready(paper)) return;
      if (!activePaper()) saveRun(paper, startMock(paper, Date.now()));
      const hash = `#/thi-thu/${paper.id}`;
      if (location.hash === hash) route();
      else location.hash = hash;
    };
  }
  async function ready(paper) {
    if (!paper.paper || paper.loaded) return true;
    const token = generation;
    root.innerHTML = '<p role="status">Đang tải đề…</p>';
    try { await loadPaper(paper); }
    catch {
      if (token === generation) {
        root.innerHTML = '<p role="alert">Chưa tải được đề. <button>Quay lại và thử lại</button></p>';
        root.querySelector('button').onclick = route;
      }
      return false;
    }
    return token === generation;
  }
  function question(paper, index, data) {
    const group = paper.groups.findLast(g => g.start <= index);
    const passage = data.graded && isCloze(group) ? completedPassage(group,index) : group.passage;
    // Never show a paired solution in a one-question retry: the other answer
    // might still be in the queue. Live mocks keep the original printed layout.
    const order = data.graded && data.fullReview && orderLayout(group);
    // A second ordering question often refers to sentences printed in the first one.
    const prior = group.type === 'order' && index !== group.start ? group.questions[0] : null;
    const context = prior ? `<details open><summary>Ngữ cảnh câu ${group.start+1}</summary>
      <div class="passage" lang="en">${mark(prior.prompt)}\n${prior.choices.map((x,i) => `${letters[i]}. ${mark(x)}`).join('\n')}</div></details>` : '';
    return `<small>${group.title} · Câu ${group.start+1}–${group.start+group.questions.length}</small><p class="instruction">${group.instruction}</p>
      ${passage ? `<details class="stimulus" open><summary>Ngữ liệu đi kèm</summary><div class="passage" lang="en">${mark(passage)}</div></details>` : ''}${context}
      ${order ? `<details class="order-preview" open><summary>Đọc đoạn đã chữa</summary><div class="passage" lang="en">${orderParagraph(group,order,data,true,true)}</div></details>` : ''}
      ${renderQuestion(paper.questions[index], index, data, {
        sentence:data.graded && isSentenceGroup(group), pronunciation:isPronunciationGroup(group),
      })}`;
  }
  function answerSheet(paper, run) {
    const graded = run.ended !== null;
    return paper.questions.map((q,i) => {
      const answer = run.answers[i];
      const status = !answer ? 'trống' : graded ? (q.key === answer ? 'đúng' : 'sai') : `đã chọn ${answer}`;
      const style = !answer ? '' : graded ? (q.key === answer ? 'hit' : 'miss') : 'filled';
      const label = `Câu ${i+1}: ${status}${run.flags[i] ? ', đã đánh dấu' : ''}`;
      const symbol = graded ? (q.key === answer ? '✓' : '×') : answer;
      return `<button class="${style}${run.flags[i] ? ' flagged' : ''}" data-jump="${i}" aria-label="${label}" title="${label}" aria-current="${run.index === i ? 'step' : 'false'}">${i+1}${answer ? `<span>${symbol}</span>` : ''}</button>`;
    }).join('');
  }
  function results(paper, run) {
    const report = mockReport(paper, run);
    const {correct, wrong, blank, missed, grade} = report;
    const spent = formatClock(mockDuration/1000 - mockSeconds(run, run.ended));
    const weak = report.groups.filter(g => g.errors.length);
    return `<section class="mock-result"><small>${mockSeconds(run, run.ended) ? 'Đã nộp bài' : 'Hết giờ · Tự động nộp'} · ${spent}</small>
      <div class="row"><h2>${grade}/10 điểm</h2><strong>${correct} đúng · ${wrong} sai · ${blank} trống</strong></div>
      ${missed.length ? `<a class="primary" href="#/sua-loi/${paper.id}/thi">Làm lại ${missed.length} câu sai và trống →</a>
      <details open><summary>Nên ôn gì trước?</summary>${weak.map(({group,errors}) => {
        const link = group.tip?.[1];
        return `<div class="weak-skill"><button data-jump="${errors[0]}">${group.title} · ${errors.length} câu cần xem</button>
          <div>${link ? `<a href="#/${link}">Ôn ${activities.get(link).title} →</a>` : ''}${drillLink(group.type)}
            ${isPronunciationGroup(group) ? '<a href="#/pronunciation">Luyện phát âm và trọng âm →</a>' : ''}
            ${group.type === 'order' ? '<a href="#/ordering">Xếp câu theo mạch ý →</a>' : ''}
            ${isCloze(group) ? '<a href="#/cloze">Điền từ theo ngữ cảnh →</a>' : ''}
            ${group.type === 'reading' ? '<a href="#/reading">Đọc tìm dẫn chứng →</a>' : ''}
            ${group.type === 'fill' ? '<a href="#/cohesion">Ghép đoạn có manh mối →</a>' : ''}
            ${isSentenceGroup(group) ? '<a href="#/sentences">Luyện phân biệt câu →</a>' : ''}</div></div>`;
      }).join('')}</details>` : '<p>Em đã trả lời đúng cả 40 câu. Hãy thử một đề khác để kiểm tra lại.</p>'}
      ${phrasePractice.resultLink(paper, run.answers, true)}
      <a href="#/thi-thu">Về danh sách thi thử →</a></section>`;
  }
  function showPaper(paper, run) {
    document.title = `Thi thử · ${paper.title}`;
    const review = () => run.ended !== null;
    const remaining = () => mockSeconds(run, Date.now());
    function end(early) {
      if (!closeMock(run, Date.now(), early)) return;
      clearInterval(interval);
      run.index = missedQuestions(paper, run.answers)[0] ?? 0;
      saveRun(paper, run);
      location.hash = `#/thi-thu/${paper.id}`;
      render();
      window.scrollTo(0,0);
    }
    function tick() {
      if (review()) return;
      const seconds = remaining();
      if (!seconds) return end(false);
      $('mock-clock').textContent = formatClock(seconds);
      $('mock-clock').classList.toggle('urgent', seconds <= 300);
    }
    function refresh() {
      $('mock-count').textContent = `${run.answers.filter(Boolean).length}/40 đã làm`;
      $('answer-sheet').innerHTML = answerSheet(paper, run);
      if (!review()) {
        const pending = run.answers.filter(a => !a).length;
        const marked = run.flags.filter(Boolean).length;
        $('mock-skip').innerHTML = `<button data-find="blank" ${pending ? '' : 'disabled'}>Câu trống (${pending})</button>
          <button data-find="flag" ${marked ? '' : 'disabled'}>★ Đã đánh dấu (${marked})</button>`;
      }
    }
    function render() {
      const index = run.index;
      root.innerHTML = `<div class="mock-bar"><b>${paper.title}</b><span id="mock-count"></span>
        ${review() ? '<a href="#/thi-thu">Danh sách đề</a>' : '<time id="mock-clock" role="timer" aria-label="Thời gian còn lại"></time><button class="primary" data-submit>Nộp bài</button>'}</div>
        <div class="layout"><aside class="mock-side"><details ${innerWidth > 900 ? 'open' : ''}><summary>Phiếu trả lời · 40 câu</summary>
          <div id="answer-sheet"></div><div id="mock-skip"></div><p class="note">${review() ? 'Xanh: đúng · Đỏ: sai · Trắng: bỏ trống' : 'Xanh: đã chọn · Trắng: chưa chọn'} · ★ Đánh dấu</p></details></aside>
          <article>${review() ? results(paper, run) : ''}<div id="mock-question" tabindex="-1">
          ${question(paper, index, {answers:run.answers, graded:review(), fullReview:true})}</div>
          ${review() ? '' : `<button data-flag aria-pressed="${run.flags[index]}">${run.flags[index] ? '★ Bỏ đánh dấu' : '☆ Đánh dấu xem lại'}</button>`}
          <div class="actions"><button data-jump="${index-1}" ${index===0?'disabled':''}>← Câu trước</button>
          ${index < 39 ? `<button class="primary" data-jump="${index+1}">Câu sau →</button>` : review() ? '<a href="#/thi-thu">Kết thúc</a>' : '<button class="primary" data-submit>Nộp bài</button>'}</div></article></div>`;
      refresh();tick();
    }
    root.oninput = ({target}) => {
      if (review()) return;
      if (!remaining()) return end(false);
      run.answers[run.index] = target.value;
      saveRun(paper, run);refresh();
    };
    root.onclick = event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (!review() && !remaining()) return end(false);
      const action = button.dataset;
      if ('jump' in action || action.find) {
        const previous = run.index;
        if (action.find) {
          const candidates = run.answers.map((_, i) => (i + previous + 1) % run.answers.length);
          run.index = candidates.find(i => action.find === 'blank' ? !run.answers[i] : run.flags[i]) ?? previous;
        } else run.index = Number(action.jump);
        const sameText = paper.groups.some(g => g.passage && [run.index, previous].every(i => i >= g.start && i < g.start+g.questions.length));
        const folded = sameText && root.querySelector('.stimulus')?.open === false;
        saveRun(paper, run);render();
        if (folded) root.querySelector('.stimulus').open = false;
        $('mock-question').focus({preventScroll:true});
        if (review()) $('mock-question').scrollIntoView();
        else window.scrollTo(0,0);
      } else if ('flag' in action) {
        const flag = run.flags[run.index] = !run.flags[run.index];
        button.textContent = flag ? '★ Bỏ đánh dấu' : '☆ Đánh dấu xem lại';
        button.setAttribute('aria-pressed', String(flag));
        saveRun(paper, run);refresh();
      } else if ('submit' in action) {
        const blanks = run.answers.filter(a => !a).length;
        const flags = run.flags.filter(Boolean).length;
        if (confirm(`Còn ${blanks} câu trống và ${flags} câu đánh dấu. Câu trống tính 0 điểm. Nộp bài ngay?`)) end(true);
        else tick();
      }
    };
    render();
    if (!review()) interval = setInterval(tick, 500);
  }
  function correction(paper, answers, timed) {
    const queue = missedQuestions(paper, answers);
    const back = timed ? `#/thi-thu/${paper.id}` : `#/${paper.id}`;
    let cursor = 0, correct = 0;
    const data = emptyAttempt(paper);
    document.title = `Sửa lỗi · ${paper.title}`;
    function render() {
      const index = queue[cursor];
      root.innerHTML = `<article class="retry"><div class="row"><b>${paper.title}</b><a href="${back}">Về kết quả gốc</a></div>
        ${index === undefined ? `<h2>Đã sửa xong · Đúng ${correct}/${queue.length}</h2><p>Điểm gốc không thay đổi. Hãy quay lại sau vài ngày và tự giải lần nữa.</p>` :
        `<h2>Làm lại ${cursor+1}/${queue.length}</h2>${question(paper, index, data)}
        <button class="primary" id="retry-step" ${!data.answers[index]?'disabled':''}>${data.graded ? cursor+1 === queue.length ? 'Xem tổng kết' : 'Câu tiếp theo →' : 'Kiểm tra'}</button>`}</article>`;
    }
    root.oninput = ({target}) => {
      data.answers[queue[cursor]] = target.value;
      $('retry-step').disabled = false;
    };
    root.onclick = event => {
      if (event.target.id !== 'retry-step') return;
      if (data.graded) { cursor++;data.graded=false; }
      else {
        const index = queue[cursor];
        if (paper.questions[index].key === data.answers[index]) correct++;
        data.graded=true;
      }
      render();
      if (data.graded) root.querySelector('.feedback').scrollIntoView({block:'center'});
      else window.scrollTo(0,0);
    };
    render();
  }
  async function open() {
    root.hidden = false;
    const [,mode,id,origin] = location.hash.split('/');
    const active = activePaper();
    const paper = active || tracks.exams.find(p => p.id === id);
    if (!paper) return hub();
    const timed = !!active || mode === 'thi-thu' || origin === 'thi';
    const run = timed && fitsHanoiFormat(paper) ? getRun(paper) : null;
    if (!run && (timed || !attempt(paper).graded)) return hub();
    if (!await ready(paper)) return;
    if (active || mode === 'thi-thu') showPaper(paper, run);
    else correction(paper, (run || attempt(paper)).answers, timed);
  }
  window.addEventListener('storage', event => {
    if (event.key !== null && !event.key.startsWith(prefix)) return;
    records.clear();
    if (!root.hidden) route();
  });
  return { open, stop, shortcut, timedAttempt: paper => fitsHanoiFormat(paper) ? getRun(paper) : null };
})();
