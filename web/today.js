// A short, fixed plan rather than an ever-growing feed. Durations are estimates,
// never deadlines. Save identifiers, not question text or any answer keys.
const dayBudgets = [10,20,30];
const dayReasons = {
  resume:'Tiếp tục phần em đang làm dở.',
  due:'Đã đến lúc thử nhớ lại sau một khoảng nghỉ.',
  errors:'Làm lại câu sai hoặc trống trước khi xem lời giải.',
  weak:'Dạng cần củng cố theo kết quả đề đã nộp.',
  mix:'Luyện trong tình huống mới, không chỉ nhớ chữ cái.',
  words:'Tự nhớ cụm từ rồi vận dụng trong câu mới.',
  spelling:'Gõ từ tiếng Anh còn thiếu trong câu ví dụ.',
  basics:'Ôn cấu trúc và kiểm tra bằng ba câu ngắn.',
};
function dayKey(now) {
  const date = new Date(now);
  return [date.getFullYear(),date.getMonth()+1,date.getDate()].join('-');
}
function taskMinutes(id) {
  if (id === 'so-loi') return 10;
  if (id === 'phrases') return 6;
  if (id === 'recall') return 5;
  const a = activities.get(id);
  if (!a) return 0;
  if (a.track === 'drills') return Math.max(4,a.count+1);
  return ({language:10,signs:4,ordering:5,cloze:12,reading:10,sentences:6,pronunciation:6,grammar:5,cohesion:8})[a.track] || 0;
}
function restoreDay(raw,now) {
  if (raw?.day !== dayKey(now) || !dayBudgets.includes(raw.minutes) || !Array.isArray(raw.steps) ||
      raw.steps.length > 4 || new Set(raw.steps.map(s => s?.id)).size !== raw.steps.length) return null;
  const steps = [];
  let total = 0;
  for (const step of raw.steps) {
    if (!step || !taskMinutes(step.id) || typeof step.reason !== 'string' || !Object.hasOwn(dayReasons,step.reason)) return null;
    total += taskMinutes(step.id);
    steps.push({id:step.id,reason:step.reason,done:step.done === true});
  }
  return total <= raw.minutes ? {day:raw.day,minutes:raw.minutes,steps} : null;
}
function dailyPlan({now,minutes,rows,phrases,recall = {},errors,guides,getAttempt,started}) {
  const budget = dayBudgets.includes(minutes) ? minutes : 20;
  const steps = [];
  let remaining = budget;
  function add(id,reason) {
    const cost = taskMinutes(id);
    if (!cost || cost > remaining || steps.length === 4 || steps.some(step=>step.id === id)) return;
    steps.push({id,reason,done:false});
    remaining -= cost;
  }
  const tasks = Object.keys(guides).flatMap(track=>tracks[track]);
  if (errors.active) add('so-loi','resume');
  if (phrases.active) add('phrases','resume');
  if (recall.active) add('recall','resume');
  for (const row of rows) if (row.started) add(row.next.id,'resume');
  for (const a of tasks) if (started(a)) add(a.id,'resume');
  if (errors.due) add('so-loi','due');
  if (phrases.due) add('phrases','due');
  if (recall.due) add('recall','due');
  for (const row of rows) if (row.due) add(row.next.id,'due');
  if (errors.fresh) add('so-loi','errors');

  // When A and B have both been used, continue with an unseen guided text
  // for the same skill. Do not send students straight to B before its due date.
  const focus = [...rows].sort((a,b) => b.priority-a.priority || b.weight-a.weight);
  const guided = row => {
    const track = Object.keys(guides).find(id => guides[id].types.includes(row.type));
    return track && tracks[track].find(a => !getAttempt(a).graded && !steps.some(s=>s.id === a.id));
  };
  for (const row of focus) {
    if (!row.priority || row.started || row.due) continue;
    const target = row.next && !row.dueAt ? row.next : guided(row);
    if (target) add(target.id,'weak');
    if (steps.some(s => s.reason === 'weak')) break;
  }
  if (recall.weak) add('recall','spelling');
  if (phrases.fresh) add('phrases','words');
  if (recall.fresh && !phrases.fresh) add('recall','spelling');
  for (const row of focus) {
    if (row.next && !row.dueAt) add(row.next.id,'mix');
    if (remaining < 4 || steps.length === 4) break;
  }
  const seen = new Set();
  for (const row of focus) {
    if (remaining < 4 || steps.length === 4) break;
    const a = guided(row);
    if (a && !seen.has(a.track)) { add(a.id,'mix'); seen.add(a.track); }
  }
  for (const a of tracks.grammar) {
    if (remaining < 5 || steps.length === 4) break;
    if (!getAttempt(a).graded) add(a.id,'basics');
  }
  return {day:dayKey(now),minutes:budget,steps};
}

const today = (() => {
  const key = learningKeys.today;
  let memory;
  function read(now) {
    let raw = memory;
    try { raw = JSON.parse(localStorage.getItem(key)) || memory; }
    catch { $('storage').hidden = false; }
    return restoreDay(raw,now);
  }
  function save(plan) {
    memory = plan;
    try { localStorage.setItem(key,JSON.stringify(plan)); }
    catch { $('storage').hidden = false; }
  }
  function finish(id) {
    const plan = read(Date.now());
    const step = plan?.steps.find(s=>s.id === id);
    if (!step || step.done) return;
    step.done = true;
    save(plan);
  }
  function backLink(id) {
    return read(Date.now())?.steps.some(s=>s.id === id) ? '<a class="drill-link" href="#/today">← Kế hoạch hôm nay</a>' : '';
  }
  function open(minutes) {
    const now = Date.now();
    document.title = 'Hôm nay học gì? · Tiếng Anh 9';
    if (trainer.activePaper()) {
      $('welcome').innerHTML = `<small>Ôn vào 10 · Hà Nội</small><h1>Em đang thi thử</h1><p>Hãy hoàn thành bài thi trước khi xem kế hoạch.</p>${trainer.shortcut()}`;
      $('listing').replaceChildren();
      return;
    }
    const errors = trainer.notebookStatus(now);
    const phrases = phrasePractice.status(now);
    const recall = recallPractice.status(now);
    const saved = read(now);
    let plan = saved;
    if (!plan || minutes !== undefined) {
      const report = skillReport(tracks.exams,attempt,trainer.timedAttempt,trainer.sheetAttempt);
      plan = dailyPlan({now,minutes,rows:skillPlan(report,attempt,now),phrases,recall,errors,guides,getAttempt:attempt,started:startedActivity});
      save(plan);
    }
    const completed = plan.steps.filter(s=>s.done).length;
    const total = plan.steps.length;
    const left = plan.steps.reduce((n,s) => n+(s.done?0:taskMinutes(s.id)),0);
    const next = plan.steps.find(s => !s.done);
    $('welcome').innerHTML = `<small>${new Date(now).toLocaleDateString('vi-VN')} · Ôn vào 10 Hà Nội</small>
      <h1>Hôm nay học gì?</h1><p>${!total ? 'Em đã luyện hết các bài ngắn hiện có. Hãy thử một đề hoặc quay lại khi đến lịch ôn.' :
      next ? `Đã xong ${completed}/${total} việc · Còn khoảng ${left} phút. Tập trung vào một việc mỗi lần.` : 'Đã xong lượt học. Em có thể giải thích vì sao một phương án sai không?'}</p>
      <div class="row" role="group" aria-label="Thời gian dành cho buổi học">${dayBudgets.map(n => `<button data-budget="${n}" aria-pressed="${plan.minutes===n}">${n} phút</button>`).join('')}</div>`;
    const steps = plan.steps.map((step,i) => {
      const activity = activities.get(step.id);
      const sessions = {
        'so-loi':['Sổ lỗi sai',errors,'so-loi/luot',mistakeBatchSize,'câu'],
        phrases:['Ôn cụm từ',phrases,'phrases/session',dailyPhraseCount,'cụm'],
        recall:['Nhớ từ trong câu',recall,'recall/session',recallSize,'từ'],
      };
      const [name,status,resume,size,noun] = sessions[step.id] || [];
      const title = activity ? (activity.track === 'drills' ? activity.label : activity.title) : name;
      const link = status?.active ? resume : step.id;
      const note = activity ? `${activity.count} câu` : `Tối đa ${size} ${noun}${status.due ? ` · ${status.due} đến hạn` : ''}`;
      return `<a class="result-row today-step ${step === next ? 'today-next' : ''}" href="#/${link}"><span>
        <small>${step.done ? '✓ Đã xong' : `Bước ${i+1} · ${taskMinutes(step.id)} phút`}</small>
        <h3>${title}</h3><span class="note">${step.done ? 'Đã hoàn thành trong buổi này.' : `${dayReasons[step.reason]} · ${note}`}</span></span>
        <b>${step.done ? 'Xem lại' : step===next ? 'Học ngay' : 'Mở'} →</b></a>`;
    }).join('');
    $('listing').innerHTML = `<section class="block">${steps}
      <div class="today-actions"><button id="refresh-plan">${total && !next ? 'Tạo lượt học khác' : 'Cập nhật gợi ý'}</button><a href="#/thi-thu">Có 60 phút? Thi thử →</a></div></section>
      <details class="exam-source"><summary>Kế hoạch được chọn thế nào?</summary>
      <p>Ưu tiên lượt đang làm và bài đến hạn, rồi câu sai chưa ôn, dạng hay mất điểm, cụm từ và bài ngắn. Chỉ đưa vào việc vừa với thời gian còn lại. Không cần thi trước để bắt đầu.</p>
      <p>Mỗi lượt có tối đa 4 việc, lưu đến hết ngày trên thiết bị. Hoàn thành khi nộp bài hoặc đi đến tổng kết lượt ôn, không bắt buộc đúng hết. Thời lượng là ước tính. Đổi kế hoạch không xoá điểm hay lịch ôn.</p>
      <p>Cuối buổi, thử nêu một lỗi và dấu hiệu giúp em tránh lỗi đó lần sau. <a href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/metacognition-and-self-regulation/">EEF · Lập kế hoạch và tự đánh giá</a></p></details>`;
    function replace(n) {
      if (completed && next && !confirm('Lập lại danh sách cho buổi học? Điểm và lịch ôn từng bài vẫn được giữ.')) return;
      open(n);
    }
    $('welcome').querySelectorAll('[data-budget]').forEach(button => {
      button.onclick = () => { if (+button.dataset.budget !== plan.minutes) replace(+button.dataset.budget); };
    });
    $('refresh-plan').onclick = () => replace(plan.minutes);
  }
  return {open,finish,backLink};
})();
