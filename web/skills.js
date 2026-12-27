// Keep drills outside the exam bank. Their scores never affect an exam result.
const drillTips = {
  language: ['Đọc từ ở cả hai phía chỗ trống. Ghép động từ, giới từ và danh từ thành cả cụm rồi thử lại với tình huống.', 'grammar-7'],
  order: ['Tìm ý bao quát, rồi ghép các từ như these, this hoặc the comparison với câu giới thiệu chúng.', 'grammar-18'],
  fill: ['Xem chỗ trống thiếu cả câu hay chỉ một cụm từ. Sau đó đọc câu kế tiếp để kiểm tra mạch ý.', 'grammar-18'],
  signs: ['Tách thông tin cũ và mới. Đọc kĩ only if, instead of, still và tên người phải thực hiện hành động.', 'grammar-27'],
};
const drillPairs = new Map();
for (const [type, sets] of Object.entries(drillSets)) {
  const pair = sets.map((part, index) => {
    const round = index === 0 ? 'A' : 'B';
    const id = `drill-${type}-${round.toLowerCase()}`;
    const group = { ...part, title: types[type][0], type, tip: drillTips[type] };
    addActivity('drills', id, part.title, `${types[type][0]} · Bài ${round}`, [group]);
    return activities.get(id);
  });
  drillPairs.set(type, pair);
}

// Printed numbers are absolute in a full paper. In a one-question retry never
// disclose any of the other answers, even when the current one is graded.
function completedPassage(group, onlyIndex) {
  if (!isCloze(group) && group.type !== 'fill') return '';
  return group.passage.replace(/\((\d+)\)\s*___/g, (gap,n) => {
    const index = Number(n)-1;
    if (onlyIndex !== undefined && onlyIndex !== index) return gap;
    const q = group.questions[index-group.start];
    return scored(q) ? `[${clozeWord(q,q.key)}]` : '[?]';
  });
}

// The outline has the type and keys even for papers that haven't been downloaded.
// Prefer a finished timed run over the practice copy so we count each paper once.
function skillReport(papers, studyAttempt, timedAttempt) {
  const stats = new Map();
  for (const type of drillPairs.keys()) stats.set(type, { correct: 0, total: 0, blank: 0 });
  let paperCount = 0;
  for (const paper of papers) {
    if (!hasHanoiLayout(paper)) continue;
    const run = timedAttempt(paper);
    const timed = run?.ended != null;
    const data = timed ? run : studyAttempt(paper);
    if (!timed && !data?.graded) continue;
    paperCount++;
    for (const group of paper.groups) {
      const row = stats.get(group.type);
      group.questions.forEach((q, i) => {
        if (!scored(q)) return;
        const answer = data.answers[group.start + i];
        row.total++;
        if (!answer) row.blank++;
        else if (answer === q.key) row.correct++;
      });
    }
  }
  return { paperCount, stats };
}

function drillPlan(type, getAttempt, now) {
  const pair = drillPairs.get(type);
  const pending = pair.filter(a => !getAttempt(a).graded);
  const started = pending.find(a => {
    const data = getAttempt(a);
    return data.answers.some(Boolean) || data.orderDraft || data.eliminated || hasReadingMarks(data) || hasClozeDraft(data);
  });
  const finished = pair.find(a => getAttempt(a).graded);
  const last = finished && getAttempt(finished).submittedAt;
  // A suggested gap, not a lock: both sets are always accessible.
  const dueAt = pending.length === 1 && last && !started ? last + 86400000 : null;
  return { next: started || pending[0], started: !!started, dueAt, due: !!dueAt && dueAt <= now };
}

function skillPlan(report, getAttempt, now) {
  const rows = Array.from(report.stats, ([type, row]) => {
    const weight = hanoiFormat[type];
    const priority = row.total ? (row.total - row.correct) / row.total * weight : 0;
    return { type, ...row, weight, priority, ...drillPlan(type, getAttempt, now) };
  });
  // Resume interrupted work first, then due reviews, then new skills. Break ties by
  // the observed error rate weighted by the number of questions in the Hanoi format.
  const rank = r => !r.next ? 4 : r.started ? 0 : r.due ? 1 : r.dueAt ? 3 : 2;
  return rows.sort((a, b) => rank(a) - rank(b) || b.priority - a.priority);
}
