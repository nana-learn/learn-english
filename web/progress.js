// A short history of completed mocks. Keep only group counts and times,
// never a second copy of the student's answers or the source passages.
const progressLimit = 30;
const progressGoals = [0,6,6.5,7,7.5,8,8.5,9,9.5,10];
function mockSnapshot(paper,run) {
  if (!fitsHanoiFormat(paper) || !run || run.ended === null) return null;
  const skills = {};
  for (const group of paper.groups) {
    let correct = 0, blank = 0;
    group.questions.forEach((q,i) => {
      const answer = run.answers[group.start+i];
      if (!answer) blank++;
      else if (answer === q.key) correct++;
    });
    skills[group.type] = {correct,blank};
  }
  return {id:paper.id,started:run.started,ended:run.ended,skills};
}
function addSnapshot(history,row) {
  if (!row || history.rows.some(r=>r.id===row.id && r.started===row.started)) return false;
  history.rows.push(row);
  history.rows.sort((a,b)=>b.ended-a.ended || b.started-a.started);
  if (history.rows.length > progressLimit) return history.rows.pop() !== row;
  return true;
}
function restoreProgress(raw) {
  const history = {goal:progressGoals.includes(raw?.goal) ? raw.goal : 0,rows:[]};
  if (!Array.isArray(raw?.rows)) return history;
  for (const row of raw.rows) {
    if (!mockPapers.some(p=>p.id === row?.id) || !Number.isSafeInteger(row.started) || row.started < 0 ||
        !Number.isSafeInteger(row.ended) || row.ended < row.started || row.ended > row.started+mockDuration || row.ended > 8640000000000000) continue;
    const skills = {};
    for (const [type,size] of Object.entries(hanoiFormat)) {
      const item = row.skills?.[type];
      if (!Number.isInteger(item?.correct) || !Number.isInteger(item.blank) ||
          item.correct < 0 || item.blank < 0 || item.correct+item.blank > size) break;
      skills[type] = {correct:item.correct,blank:item.blank};
    }
    if (Object.keys(skills).length === Object.keys(hanoiFormat).length) {
      addSnapshot(history,{id:row.id,started:row.started,ended:row.ended,skills});
    }
  }
  return history;
}
function snapshotTotals(row) {
  const values = Object.values(row.skills);
  const correct = values.reduce((n,r)=>n+r.correct,0);
  const blank = values.reduce((n,r)=>n+r.blank,0);
  return {correct,blank,wrong:40-correct-blank,grade:correct/4};
}
function compareSnapshot(history,row) {
  // Only compare two attempts at the same paper. Different tests can differ in
  // difficulty, and familiarity can still influence a score on a retake.
  const previous = history.rows.find(r=>r.id===row.id && r.started < row.started);
  const totals = snapshotTotals(row);
  const groups = Object.entries(hanoiFormat).map(([type,size])=>({
    type,size,...row.skills[type],delta:previous ? row.skills[type].correct-previous.skills[type].correct : null,
  })).sort((a,b)=>(b.size-b.correct)-(a.size-a.correct));
  return {...totals,groups,previous,delta:previous ? totals.grade-snapshotTotals(previous).grade : null,
    need:history.goal ? Math.max(0,history.goal*4-totals.correct) : null};
}

function createProgress(root) {
  const key = learningKeys.progress;
  let book;
  function read() {
    if (!book) {
      let raw;
      try { raw = JSON.parse(localStorage.getItem(key)); }
      catch { $('storage').hidden = false; }
      book = restoreProgress(raw);
    }
    return book;
  }
  function save() {
    try { localStorage.setItem(key,JSON.stringify(book)); }
    catch { $('storage').hidden = false; }
  }
  function record(paper,run) {
    if (addSnapshot(read(),mockSnapshot(paper,run))) save();
  }
  function open(paperId,getRun) {
    document.title = 'Tiến độ thi thử · Tiếng Anh 9';
    const history = read();
    const ids = [...new Set(history.rows.map(r=>r.id))];
    root.innerHTML = `<section class="mock-start"><div><small>Thi thử Hà Nội · 60 phút</small>
      <h1>Tiến độ thi thử</h1><p>Giữ tối đa ${progressLimit} lượt thi đã nộp trên trình duyệt này. Không cộng bài luyện, phiếu giấy hay lần sửa lỗi.</p>
      <a class="mock-link" href="#/thi-thu">← Chọn đề thi thử</a>
      <a class="mock-link" href="#/sao-luu">Sao lưu và chuyển máy →</a></div>
      <div class="mock-picker"><label for="progress-goal">Mục tiêu luyện tập</label>
        <select id="progress-goal">${progressGoals.map(n=>`<option value="${n}">${n ? `${n}/10 · ${n*4} câu đúng` : 'Chưa đặt mục tiêu'}</option>`).join('')}</select>
        <label for="progress-filter">Xem theo đề</label><select id="progress-filter"><option value="">Tất cả đề đã thi</option>
          ${ids.map(id=>`<option value="${id}">${escapeText(activities.get(id).title)}</option>`).join('')}</select></div></section>
      <div id="progress-view"></div>
      <details class="exam-source"><summary>Đọc kết quả thế nào?</summary>
        <p>Chỉ so sánh với lượt trước của cùng đề. Điểm có thể tăng vì em đã quen đề. Để tự kiểm tra, thử một đề khác sau khi ôn. Không dùng bảng này để dự đoán điểm thi hay khả năng trúng tuyển.</p>
        <p>Mỗi đề chỉ giữ bài làm chi tiết mới nhất. Lịch sử cũ chỉ lưu thời gian và số câu đúng, trống theo dạng. Lượt làm lại không được cộng thêm vào thống kê lỗi đang ôn.</p>
      </details>`;
    const filter = $('progress-filter'), goal = $('progress-goal');
    filter.value = ids.includes(paperId) ? paperId : '';
    goal.value = String(history.goal);
    const stamp = time => new Date(time).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit',year:'numeric'});
    const delta = n => n > 0 ? `+${n}` : String(n);
    let index = 0;
    function draw() {
      const rows = history.rows.filter(r=>!filter.value || r.id===filter.value);
      if (!rows.length) {
        $('progress-view').innerHTML = '<p class="block">Chưa có lượt thi đã nộp. <a class="drill-link" href="#/thi-thu">Làm đề đầu tiên →</a></p>';
        return;
      }
      const current = rows[index];
      const paper = activities.get(current.id);
      const report = compareSnapshot(history,current);
      const currentRun = getRun(paper);
      const goalText = report.need === null ? '' : report.need ? `Cần thêm ${report.need} câu đúng để đạt ${history.goal}/10.` : `Đã đạt mục tiêu ${history.goal}/10 ở lượt này.`;
      $('progress-view').innerHTML = `<div class="progress-columns"><section class="progress-log"><h2>${rows.length} lượt đã nộp</h2>
        <p class="note">Chọn một lượt để xem từng dạng.</p>
        <div class="progress-list">${rows.map((row,i) => {
          const {grade} = snapshotTotals(row);
          return `<button type="button" data-run="${i}" aria-pressed="${i===index}"><span class="row"><b>${grade}/10</b><span>${stamp(row.ended)}</span></span>
            <span>${escapeText(activities.get(row.id).title)}</span><progress max="10" value="${grade}" aria-label="Điểm ${grade}/10"></progress></button>`;
        }).join('')}</div></section>
        <article class="progress-detail" tabindex="-1"><small>${stamp(current.ended)} · ${formatClock(Math.floor((current.ended-current.started)/1000))}</small>
          <h2>${escapeText(paper.title)}</h2><p><b>${report.grade}/10 điểm</b> · ${report.correct} đúng · ${report.wrong} sai · ${report.blank} trống</p>
          ${goalText ? `<p class="goal-note">${goalText}</p>` : ''}
          <p>${report.previous ? `So với lượt cùng đề ngày ${stamp(report.previous.ended)}: <b>${delta(report.delta)} điểm</b>. Cột cuối là thay đổi số câu đúng.` : 'Chưa có lượt cũ cùng đề để so sánh.'}</p>
          ${currentRun?.started === current.started ? `<a class="drill-link" href="#/thi-thu/${current.id}">Xem bài làm và lời giải →</a>` : ''}
          <h3>Ôn theo số câu mất điểm</h3>
          ${report.groups.map(g => `<div class="progress-skill"><span>${types[g.type][0]}${g.blank ? ` · ${g.blank} trống` : ''}
            ${g.correct < g.size ? guideLink(g) : ''}</span><b>${g.correct}/${g.size}</b>${g.delta === null ? '' : `<span>${delta(g.delta)}</span>`}</div>`).join('')}
          <a class="mock-link" href="#/today">Chọn việc ôn hôm nay →</a></article></div>`;
      const list = root.querySelector('.progress-list');
      list.onclick = event => {
        const button = event.target.closest('[data-run]');
        if (!button) return;
        index = Number(button.dataset.run);
        const offset = list.scrollTop;
        draw();
        root.querySelector('.progress-list').scrollTop = offset;
        const detail = root.querySelector('.progress-detail');
        detail.focus({preventScroll:true});
        detail.scrollIntoView({block:'start'});
      };
    }
    filter.onchange = () => {index=0;draw();};
    goal.onchange = () => {history.goal=Number(goal.value);save();draw();};
    draw();
  }
  window.addEventListener('storage',event => {
    if (event.key !== key && event.key !== null) return;
    book = null;
    if (!root.hidden && location.hash.startsWith('#/tien-do')) route();
  });
  return {record,open};
}
