// The mock and correction screens share the site's question and explanation renderer.
const trainer = (() => {
  const root = document.getElementById('trainer');
  const records = new Map();
  const prefix = learningKeys.timed;
  let interval, stopTracking, barObserver, generation = 0;
  const notebook = createNotebook(root, ready, question);
  const sheets = createSheetChecker(root, ready, question, correction);
  const progress = createProgress(root);

  function saveRun(paper, run) {
    records.set(paper.id, run);
    try { localStorage.setItem(prefix + paper.id, JSON.stringify(run)); }
    catch { $('storage').hidden = false; }
    if (run.ended !== null) progress.record(paper,run);
  }
  function getRun(paper) {
    if (!records.has(paper.id)) {
      let run = null;
      try { run = restoreMock(JSON.parse(localStorage.getItem(prefix + paper.id))); }
      catch { $('storage').hidden = false; }
      records.set(paper.id, run);
      // Preserve the most recent pre-history result before a retake replaces it.
      if (run?.ended != null) progress.record(paper,run);
    }
    const run = records.get(paper.id);
    if (run && closeMock(run, Date.now())) saveRun(paper, run);
    return run;
  }
  function activePaper() {
    return mockPapers.find(p => getRun(p)?.ended === null);
  }
  function stop() {
    document.body.classList.remove('paper-mode');
    notebook.stop();
    generation++;
    clearInterval(interval);
    stopTracking?.();
    stopTracking = null;
    barObserver?.disconnect();
    root.style.removeProperty('--mock-clearance');
    root.hidden = true;
    root.replaceChildren();
    root.onclick = root.oninput = null;
  }
  // Zoom, wrapping text and the final reminder all change the sticky clock's
  // height. Keep the question and keyboard targets just below its actual edge.
  function measureClockBar() {
    barObserver?.disconnect();
    const bar = root.querySelector('.mock-bar');
    const measure = () => {
      if (bar.isConnected) root.style.setProperty('--mock-clearance', `${bar.offsetHeight+12}px`);
    };
    measure();
    if (window.ResizeObserver) {
      barObserver = new ResizeObserver(measure);
      barObserver.observe(bar);
    }
  }
  function shortcut() {
    const active = activePaper();
    return `<a class="mock-link" href="#/thi-thu">${active ? 'Tiếp tục thi · Đồng hồ vẫn chạy' : 'Thi thử Hà Nội · 60 phút'} →</a>`;
  }
  function sourceLinks() {
    return `<details class="exam-source"><summary>Căn cứ luyện tập và cách ôn</summary>
      <p>Hai mã đề tiếng Anh 011 năm 2025 và 019 năm 2026 có 40 câu trắc nghiệm trong 60 phút. Thứ tự các dạng thay đổi. Website mô phỏng theo số câu của hai mã này.</p>
      <p>Đối chiếu: <a href="https://hanoi.edu.vn/phong-quan-ly-thi-va-kdcl/ha-noi-cong-bo-de-thi-va-dap-an-cac-mon-toan-ngu-van-ngoai-ngu-khong-chuyen-ky/ctfull/552/16984">Sở GD&amp;ĐT Hà Nội</a> · <a href="https://vtv.vn/thi-lop-10-ha-noi-de-tieng-anh-vua-suc-khong-danh-do-thi-sinh-100260530162842216.htm">Phân tích đề 2026 trên VTV</a>.</p>
      <p>Nhắc giờ là tuỳ chọn để luyện phân bổ thời gian, không thay đổi hạn 60 phút. Sau khi nộp, em có thể xem thời gian hiển thị từng dạng và so sánh lựa chọn đầu với đáp án đã nộp. <a href="https://www.cambridgeenglish.org/images/47528-information-for-candidates-document.pdf#page=11">Cambridge English · Phân bổ thời gian</a>.</p>
      <p>Hãy dành vài phút cuối kiểm tra câu bỏ trống và câu đánh dấu. Khi chữa, tự trả lời lại trước khi mở lời giải, rồi ôn lại sau vài ngày. <a href="https://ies.ed.gov/ncee/wwc/PracticeGuide/1">Hướng dẫn học tập của IES</a>.</p></details>`;
  }
  function hub() {
    document.title = 'Thi thử Hà Nội · Tiếng Anh 9';
    const completed = mockPapers.filter(p => getRun(p)).sort((a,b) => getRun(b).ended - getRun(a).ended);
    const mistakes = tracks.exams.filter(p => attempt(p).graded).map(p => ({p, errors:missedQuestions(p, attempt(p).answers)})).filter(x => x.errors.length);
    const options = mockPapers.map(p => `<option value="${p.id}">${p.title}${getRun(p) ? ' · đã thi' : ''}</option>`).join('');
    root.innerHTML = `<section class="mock-start"><div><small>Hà Nội · Tiếng Anh không chuyên</small>
      <h1>Thi thử vào lớp 10</h1><p>Đề mô phỏng: 40 câu trắc nghiệm · 60 phút · 0,25 điểm mỗi câu đúng</p>
      <p>Không có gợi ý. Có thể bỏ qua và đánh dấu câu để xem lại. Đồng hồ vẫn chạy khi rời trang. Hết giờ, bài tự chấm và câu trống nhận 0 điểm.</p></div>
      <div class="mock-picker"><label for="mock-select">Chọn đề thi thử</label><select id="mock-select">${options}</select>
      <label for="mock-reserve">Nhắc soát bài khi còn</label>
      <select id="mock-reserve">${checkMinutes.map(n => `<option value="${n}" ${n === 5 ? 'selected' : ''}>${n ? `${n} phút` : 'Không nhắc'}</option>`).join('')}</select>
      <button class="primary" id="mock-start">Bắt đầu thi · 60 phút</button>
      <a id="mock-print" class="mock-link">In đề này và phiếu trả lời →</a>
      <a href="#/cham-phieu" class="mock-link">Chấm phiếu đã làm trên giấy →</a>
      <p class="note">Chỉ dùng đề đủ 40 câu A–D, không có câu tranh luận. Điểm thi thử lưu riêng với <a href="#/exams">luyện đề không bấm giờ</a>.</p></div></section>
      ${admissionsNotice()}
      <a class="result-row" href="#/tien-do"><span><b>Tiến độ thi thử</b><br>Đặt mục tiêu và so sánh các lần làm cùng đề.</span><b>Xem lịch sử →</b></a>
      ${completed.length ? `<section class="block"><h2>Kết quả thi thử gần nhất theo đề</h2>${completed.map(p => {
        const run = getRun(p);
        return `<a class="result-row" href="#/thi-thu/${p.id}"><span>${p.title}<br><small>${new Date(run.ended).toLocaleDateString('vi-VN')}</small></span><b>${score(p, run.answers).grade}/10 · Xem lại →</b></a>`;
      }).join('')}</section>` : ''}
      <a class="result-row" href="#/drills"><span>Luyện 11 dạng bài với ngữ liệu mới</span><b>Xem gợi ý ôn tập →</b></a>
      <a class="result-row" href="#/so-loi"><span><b>Sổ lỗi sai</b><br>Trộn câu sai và trống từ các đề đã nộp, ôn theo lịch.</span><b>Mở sổ →</b></a>
      <section class="block"><h2>Ôn lại lỗi trong kho đề</h2>${mistakes.length ? mistakes.map(({p,errors}) =>
        `<a class="result-row" href="#/sua-loi/${p.id}">${p.title}<b>Luyện lại ${errors.length} câu →</b></a>`).join('') :
        '<p class="note">Khi nộp một bài trong <a href="#/exams">Thi vào 10</a>, em có thể luyện riêng các câu sai tại đây. Điểm gốc được giữ nguyên.</p>'}</section>
      ${sourceLinks()}`;
    const pick = $('mock-select');
    pick.value = (!getRun(activities.get('hanoi-02')) ? 'hanoi-02' : mockPapers.find(p => !getRun(p))?.id) || 'hanoi-02';
    pick.onchange = () => $('mock-print').href = printPath(activities.get(pick.value));
    pick.onchange();
    $('mock-start').onclick = async () => {
      const paper = activities.get(pick.value);
      const minutes = Number($('mock-reserve').value);
      if (getRun(paper) && !confirm('Thi lại sẽ thay bài làm chi tiết của đề này. Điểm cũ vẫn có trong lịch sử 30 lượt gần nhất. Tiếp tục?')) return;
      if (!await ready(paper)) return;
      if (!activePaper()) saveRun(paper, startMock(paper, Date.now(),minutes));
      const hash = `#/thi-thu/${paper.id}`;
      if (location.hash === hash) route();
      else location.hash = hash;
    };
  }
  async function ready(paper, back) {
    if (!paper.paper || paper.loaded) return true;
    const token = generation;
    root.innerHTML = '<p role="status">Đang tải đề…</p>';
    try { await loadPaper(paper); }
    catch {
      if (token === generation) {
        root.innerHTML = `<p role="alert">Chưa tải được đề. <button>Thử lại</button> ${back ? `<a href="${back}">Quay lại</a>` : ''}</p>`;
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
        signs:group.type === 'signs', language:isLanguageGroup(group),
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
  function timingResults(paper,run) {
    const report = pacingReport(paper,run);
    if (!report) return '';
    const {rows,changes,left,untracked} = report;
    const time = ms => formatClock(Math.floor(ms/1000));
    const changed = Object.values(changes).flat().sort((a,b) => a-b);
    return `<details class="pace-report"><summary>Thời gian theo dạng · ${changed.length} câu đổi đáp án</summary>
      <p>${left === null ? 'Chưa chọn đủ 40 câu khi nộp.' : `Lần đầu chọn đủ 40 câu khi còn ${formatClock(left)}.`}</p>
      ${changed.length ? `<p>So với lựa chọn đầu: ${changes.improved.length} sai → đúng · ${changes.lost.length} đúng → sai · ${changes.stillWrong.length} sai → sai.</p>
        <p class="note">Chỉ đổi khi có căn cứ. Bấm từng câu để xem lại lựa chọn đầu và cuối.</p>
        <div class="pace-changes">${changed.map(i => `<button data-jump="${i}">Câu ${i+1}: ${run.pace.first[i]} → ${run.answers[i]}</button>`).join('')}</div>` : ''}
      <p class="note">Thời gian ước tính khi câu hỏi hiện trên màn hình, gồm cả lúc đọc đoạn văn. Không đo mức tập trung. Chưa phân bổ: ${time(untracked)}.</p>
      <p>Bấm một dạng để xem câu hiển thị lâu nhất trong nhóm.</p>
      ${rows.map(({group,ms,correct,blank,longest}) => `<button class="pace-row" data-jump="${longest}">
        <span>${group.title}<small>${correct}/${group.questions.length} đúng${blank ? ` · ${blank} trống` : ''}</small></span><b>${time(ms)}</b></button>`).join('')}
    </details>`;
  }
  function results(paper, run) {
    const report = mockReport(paper, run);
    const {correct, wrong, blank, missed, grade} = report;
    const spent = formatClock(mockDuration/1000 - mockSeconds(run, run.ended));
    const weak = report.groups.filter(g => g.errors.length);
    const starred = starredReview(paper,run);
    return `<section class="mock-result"><small>${mockSeconds(run, run.ended) ? 'Đã nộp bài' : 'Hết giờ · Tự động nộp'} · ${spent}</small>
      <div class="row"><h2>${grade}/10 điểm</h2><strong>${correct} đúng · ${wrong} sai · ${blank} trống</strong></div>
      ${missed.length ? `<a class="primary" href="#/sua-loi/${paper.id}/thi">Làm lại ${missed.length} câu sai và trống →</a>
      <a class="drill-link" href="#/so-loi">Sổ lỗi sai · Ôn từ nhiều đề →</a>
      <details open><summary>Nên ôn gì trước?</summary>${weak.map(({group,errors}) => {
        const link = group.tip?.[1];
        return `<div class="weak-skill"><button data-jump="${errors[0]}">${group.title} · ${errors.length} câu cần xem</button>
          <div>${link ? `<a href="#/${link}">Ôn ${activities.get(link).title} →</a>` : ''}${drillLink(group.type)}
            ${guideLink(group)}</div></div>`;
      }).join('')}</details>` : '<p>Em đã trả lời đúng cả 40 câu. Hãy thử một đề khác để kiểm tra lại.</p>'}
      ${starred ? `<div class="starred-review"><b>★ Câu em đánh dấu</b>
        <p>${starred.correct} đúng · ${starred.wrong} sai · ${starred.blank} trống</p>
        <a class="drill-link" href="#/sua-loi/${paper.id}/sao">Thử lại ${starred.queue.length} câu đã đánh dấu →</a></div>` : ''}
      <a class="drill-link" href="#/tien-do/${paper.id}">So sánh các lần thi đề này →</a>
      ${timingResults(paper,run)}
      ${phrasePractice.resultLink(paper, run.answers, 'timed')}
      <a href="#/thi-thu">Về danh sách thi thử →</a></section>`;
  }
  function showPaper(paper, run) {
    document.title = `Thi thử · ${paper.title}`;
    const review = () => run.ended !== null;
    const remaining = () => mockSeconds(run, Date.now());
    let visibleAt = null;
    function checkpoint(pause = false) {
      const now = Date.now();
      countVisibleTime(run,visibleAt,now);
      visibleAt = pause || document.hidden || review() ? null : now;
    }
    function pause() {
      checkpoint(true);
      // A newer run may already have arrived from another tab.
      if (!review() && records.get(paper.id) === run) saveRun(paper,run);
    }
    function visibility() {
      if (document.hidden) return pause();
      visibleAt = null;
      tick();
    }
    function reminder(seconds) {
      const banner = $('mock-reminder');
      banner.hidden = !reviewReminder(run,seconds);
      if (banner.hidden) return;
      const blank = run.answers.filter(a => !a).length, flagged = run.flags.filter(Boolean).length;
      for (const [type,label,count] of [['blank','Câu trống',blank],['flag','Đánh dấu',flagged]]) {
        const button = banner.querySelector(`[data-find="${type}"]`);
        button.disabled = !count;
        button.textContent = `${label} (${count})`;
      }
    }
    function end(early) {
      checkpoint(true);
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
      checkpoint();
      const seconds = remaining();
      if (!seconds) return end(false);
      $('mock-clock').textContent = formatClock(seconds);
      $('mock-clock').classList.toggle('urgent', seconds <= 300);
      if ($('mock-reminder').hidden) reminder(seconds);
    }
    function refresh() {
      $('mock-count').textContent = `${run.answers.filter(Boolean).length}/40 đã làm`;
      $('answer-sheet').innerHTML = answerSheet(paper, run);
      if (!review()) {
        reminder(remaining());
        const pending = run.answers.filter(a => !a).length;
        const marked = run.flags.filter(Boolean).length;
        $('mock-skip').innerHTML = `<button data-find="blank" ${pending ? '' : 'disabled'}>Câu trống (${pending})</button>
          <button data-find="flag" ${marked ? '' : 'disabled'}>★ Đã đánh dấu (${marked})</button>`;
      }
    }
    function render() {
      const index = run.index;
      root.innerHTML = `<div class="mock-bar"><b>${paper.title}</b><span id="mock-count"></span>
        ${review() ? '<a href="#/thi-thu">Danh sách đề</a>' : `<time id="mock-clock" role="timer" aria-label="Thời gian còn lại"></time><button class="primary" data-submit>Nộp bài</button>
          <div id="mock-reminder" hidden><span role="status">Đến lúc soát bài</span><button data-find="blank"></button><button data-find="flag"></button><button data-dismiss aria-label="Ẩn lời nhắc">×</button></div>`}</div>
        <div class="layout"><aside class="mock-side"><details ${innerWidth > 900 ? 'open' : ''}><summary>Phiếu trả lời · 40 câu</summary>
          <div id="answer-sheet"></div><div id="mock-skip"></div><p class="note">${review() ? 'Xanh: đúng · Đỏ: sai · Trắng: bỏ trống' : 'Xanh: đã chọn · Trắng: chưa chọn'} · ★ Đánh dấu</p></details></aside>
          <article>${review() ? results(paper, run) : ''}<div id="mock-question" tabindex="-1">
          ${review() && run.pace ? `<p class="note pace-question">Thời gian hiển thị: ${formatClock(Math.floor(run.pace.spent[index]/1000))}${run.pace.first[index] !== run.answers[index] ? ` · Ban đầu: ${run.pace.first[index]} → Đã nộp: ${run.answers[index]}` : ''}</p>` : ''}
          ${question(paper, index, {answers:run.answers, graded:review(), fullReview:true})}</div>
          ${review() ? '' : `<button data-flag aria-pressed="${run.flags[index]}">${run.flags[index] ? '★ Bỏ đánh dấu' : '☆ Đánh dấu xem lại'}</button>`}
          <div class="actions"><button data-jump="${index-1}" ${index===0?'disabled':''}>← Câu trước</button>
          ${index < 39 ? `<button class="primary" data-jump="${index+1}">Câu sau →</button>` : review() ? '<a href="#/thi-thu">Kết thúc</a>' : '<button class="primary" data-submit>Nộp bài</button>'}</div></article></div>`;
      refresh();tick();
      measureClockBar();
    }
    root.oninput = ({target}) => {
      if (review()) return;
      checkpoint();
      if (!answerMock(run,target.value,Date.now())) return tick();
      saveRun(paper, run);refresh();
    };
    root.onclick = event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (!review() && !remaining()) return end(false);
      if (!review()) checkpoint();
      const action = button.dataset;
      if ('dismiss' in action && !review()) {
        run.pace.dismissed = true;
        saveRun(paper,run);
        reminder(remaining());
        $('mock-question').focus({preventScroll:true});
        return;
      }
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
        if (review() || innerWidth <= 720) $('mock-question').scrollIntoView();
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
    if (!review()) {
      interval = setInterval(tick, 500);
      document.addEventListener('visibilitychange',visibility);
      window.addEventListener('pagehide',pause);
      window.addEventListener('pageshow',visibility);
      stopTracking = () => {
        pause();
        document.removeEventListener('visibilitychange',visibility);
        window.removeEventListener('pagehide',pause);
        window.removeEventListener('pageshow',visibility);
      };
    }
  }
  function correction(paper, answers, back, starred = null) {
    const queue = starred ? starred.queue : missedQuestions(paper, answers);
    let cursor = 0;
    const data = emptyAttempt(paper);
    document.title = `${starred ? 'Câu đánh dấu' : 'Sửa lỗi'} · ${paper.title}`;
    function summary() {
      const {correct,missed,repeated,improved} = retryReport(paper,queue,answers,data.answers);
      const weak = errorsByGroup(paper,missed).filter(row => row.errors.length);
      return `<h2>Đã ${starred ? 'ôn câu đánh dấu' : 'sửa xong'} · Đúng ${correct}/${queue.length}</h2>
        ${starred ? `<p>Đúng cả hai lượt: ${repeated} · Mới sửa được: ${improved} · Cần xem lại: ${missed.length}</p>` : ''}
        <p>Điểm gốc không thay đổi. Hãy quay lại sau vài ngày và tự giải lần nữa.</p>
        ${weak.map(({group,errors}) => `<div class="weak-skill"><b>${group.title} · Câu ${errors.map(i=>i+1).join(', ')}</b>
          <div>${drillLink(group.type)}${guideLink(group)}</div></div>`).join('')}`;
    }
    function render() {
      const index = queue[cursor];
      root.innerHTML = `<article class="retry"><div class="row"><b>${paper.title}</b><a href="${back}">Về kết quả gốc</a></div>
        ${index === undefined ? summary() :
        `<h2>${starred ? '★ Câu đánh dấu' : 'Làm lại'} ${cursor+1}/${queue.length}</h2>${question(paper, index, data)}
        ${starred && data.graded ? `<p class="starred-review">Lần thi: ${answers[index] ? `chọn ${answers[index]}` : 'bỏ trống'}. Em dựa vào từ hoặc cấu trúc nào lần này?</p>` : ''}
        <button class="primary" id="retry-step" ${!data.answers[index]?'disabled':''}>${data.graded ? cursor+1 === queue.length ? 'Xem tổng kết' : 'Câu tiếp theo →' : 'Kiểm tra'}</button>`}</article>`;
    }
    root.oninput = ({target}) => {
      data.answers[queue[cursor]] = target.value;
      $('retry-step').disabled = false;
    };
    root.onclick = event => {
      if (event.target.id !== 'retry-step') return;
      if (data.graded) { cursor++;data.graded=false; }
      else data.graded=true;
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
    if (!active && mode === 'so-loi') return notebook.open(id === 'luot');
    if (!active && mode === 'tien-do') return progress.open(id,getRun);
    if (!active && mode === 'sao-luu') return showBackup(root);
    if (!active && mode === 'cham-phieu') return sheets.open(id,origin);
    if (!active && mode === 'in-de') {
      const target = mockPapers.find(p => p.id === (id || 'hanoi-02'));
      if (!target || !['','de','phieu'].includes(origin || '')) return hub();
      if (origin === 'phieu' || await ready(target,'#/thi-thu')) showPrint(root,target,origin || '');
      return;
    }
    const paper = active || tracks.exams.find(p => p.id === id);
    if (!paper) return hub();
    const flagged = !active && mode === 'sua-loi' && origin === 'sao';
    const timed = !!active || mode === 'thi-thu' || origin === 'thi' || flagged;
    const run = timed && fitsHanoiFormat(paper) ? getRun(paper) : null;
    const starred = flagged ? starredReview(paper,run) : null;
    if ((flagged && !starred) || (!run && (timed || !attempt(paper).graded))) return hub();
    if (!await ready(paper)) return;
    if (active || mode === 'thi-thu') showPaper(paper, run);
    else correction(paper, (run || attempt(paper)).answers, timed ? `#/thi-thu/${paper.id}` : `#/${paper.id}`,starred);
  }
  window.addEventListener('storage', event => {
    if (event.key !== null && !event.key.startsWith(prefix)) return;
    records.clear();
    if (!root.hidden) route();
  });
  return {open, stop, shortcut, activePaper, notebookStatus:notebook.status, sheetAttempt:sheets.resultFor,
    timedAttempt:paper => fitsHanoiFormat(paper) ? getRun(paper) : null};
})();
