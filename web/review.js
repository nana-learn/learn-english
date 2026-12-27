// Shared practice policy, not an exam rule. Correct early practice cannot skip
// a scheduled recall. A wrong answer brings the item back in ten minutes.
const reviewIntervals = [10*60*1000, ...[1, 3, 7, 14].map(days => days*86400000)];
function scheduleReview(previous, correct, now) {
  if (correct && previous?.due > now) return previous;
  const level = correct ? Math.min((previous?.level || 0)+1, reviewIntervals.length-1) : 0;
  return {level, due:now+reviewIntervals[level]};
}
function validReview(record) {
  return Number.isInteger(record?.level) && record.level >= 0 && record.level < reviewIntervals.length &&
    Number.isSafeInteger(record.due) && record.due > 0 && record.due <= 8640000000000000;
}

// The notebook and the skill plan count a paper once. A submitted timed mock
// takes precedence. Otherwise use the newer of the online and printed attempts.
function revisionSource(paper, studyAttempt, timedAttempt, sheetAttempt) {
  const run = timedAttempt(paper);
  if (run?.ended === null) return null;
  if (run?.ended != null) return {mode:'timed',time:run.started ?? run.ended,result:run};
  const study = studyAttempt(paper);
  const sheet = sheetAttempt?.(paper);
  if (sheet?.submittedAt && (!study?.graded || sheet.submittedAt > (study.submittedAt || 0))) {
    return {mode:'sheet',time:sheet.submittedAt,result:sheet};
  }
  return study?.graded ? {mode:'study',time:study.submittedAt || 0,result:study} : null;
}

// The catalog has keys and group boundaries even for a paper not yet loaded.
// A new submission is a new source, even if the same answer is wrong again.
function mistakeIndex(papers, studyAttempt, timedAttempt, sheetAttempt) {
  const entries = new Map();
  for (const paper of papers) {
    const source = revisionSource(paper,studyAttempt,timedAttempt,sheetAttempt);
    if (!source) continue;
    const {mode,time,result} = source;
    const answers = result.answers;
    for (const group of paper.groups) {
      group.questions.forEach((q,j) => {
        const index = group.start+j, answer = answers[index];
        if (!scored(q) || answer === q.key) return;
        const id = `${paper.id}:${index}`;
        const multiple = result.marks?.[index] === 'X';
        const stamp = `${mode}:${time}:${multiple ? 'X' : answer || '-'}:${q.key}`;
        entries.set(id,{id,stamp,paper,index,group,answer,mode,multiple});
      });
    }
  }
  return entries;
}

const mistakeBatchSize = 5;
function planMistakes(entries, records, now, type = '') {
  const due = [], fresh = [], waiting = [];
  for (const entry of entries.values()) {
    if (type && entry.group.type !== type) continue;
    const record = records[entry.id];
    if (!record) fresh.push(entry);
    else if (record.due <= now) due.push(entry);
    else waiting.push(entry);
  }
  const byTime = (a,b) => records[a.id].due-records[b.id].due;
  due.sort(byTime);
  waiting.sort(byTime);
  // Use different skills and papers when possible, within each priority tier.
  // Avoid filling a short session with blanks from one expired mock.
  const next = [], papers = new Set(), skills = new Set();
  function take(pool) {
    const left = pool.slice();
    while (left.length && next.length < mistakeBatchSize) {
      const rank = e => Number(papers.has(e.paper.id)) + 2*Number(skills.has(e.group.type));
      let best = 0;
      for (let i=1; i<left.length && rank(left[best]); i++) {
        if (rank(left[i]) < rank(left[best])) best = i;
      }
      const [entry] = left.splice(best,1);
      next.push(entry);
      papers.add(entry.paper.id);
      skills.add(entry.group.type);
    }
  }
  take(due);
  take(fresh.filter(e => e.answer));
  take(fresh.filter(e => !e.answer));
  if (!next.length) take(waiting);
  return {due,fresh,waiting,next};
}

function startMistakes(entries) {
  return {index:0,checked:false,items:entries.map(({id,stamp}) => ({id,stamp,answer:null}))};
}
function restoreNotebook(raw,entries) {
  const book = {records:{},session:null};
  for (const {id,stamp} of entries.values()) {
    const record = raw?.records?.[id];
    if (record?.stamp === stamp && validReview(record)) book.records[id] = {stamp,level:record.level,due:record.due};
  }
  const saved = raw?.session;
  if (!saved) return book;
  const {index,items,checked} = saved;
  if (!Array.isArray(items) || !items.length || items.length > mistakeBatchSize ||
      !Number.isInteger(index) || index < 0 || index > items.length || typeof checked !== 'boolean' ||
      (checked && index === items.length) || new Set(items.map(item => item?.id)).size !== items.length) return book;
  const restored = [];
  for (const [i,item] of items.entries()) {
    const entry = entries.get(item?.id);
    if (!entry || entry.stamp !== item.stamp) return book;
    const {id,stamp,answer} = item;
    const done = i < index || (i === index && checked);
    if (answer !== null && !answered(entry.paper.questions[entry.index],answer)) return book;
    if ((done && (!answer || !book.records[id])) || (i > index && answer !== null)) return book;
    restored.push({id,stamp,answer});
  }
  book.session = {index,checked,items:restored};
  return book;
}
function checkMistake(book, entries, now) {
  const session = book.session;
  const item = session?.items[session.index];
  if (!item || session.checked) return false;
  const entry = entries.get(item.id);
  if (!entry || entry.stamp !== item.stamp) return false;
  const q = entry.paper.questions[entry.index];
  if (!answered(q,item.answer)) return false;
  const review = scheduleReview(book.records[item.id],item.answer === q.key,now);
  book.records[item.id] = {...review,stamp:item.stamp};
  session.checked = true;
  return true;
}
