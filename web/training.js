// Practice blueprint observed in Hanoi papers 011 (2025) and 019 (2026),
// not a prediction of the next exam. Keep mock scores separate from study attempts.
const hanoiFormat = {
  sound: 2, stress: 2, language: 8, notice: 4, order: 2, cloze: 6,
  equivalent: 2, cues: 2, signs: 2, reading: 6, fill: 4,
};
const mockDuration = 60 * 60 * 1000;
// A disputed item excludes a paper from timed mocks, not its other skills from analysis.
function hasHanoiLayout(a) {
  return a.track === 'exams' && a.questions.length === 40 &&
    (a.paper?.minutes ?? 60) === 60 && a.questions.every(q => /^[ABCD?]$/.test(q.key)) &&
    a.groups.length === Object.keys(hanoiFormat).length &&
    Object.entries(hanoiFormat).every(([type, count]) =>
      a.groups.some(group => group.type === type && group.questions.length === count));
}
function fitsHanoiFormat(a) {
  return hasHanoiLayout(a) && a.count === 40;
}
const mockPapers = tracks.exams.filter(fitsHanoiFormat);

const checkMinutes = [0,3,5,10];
function startMock(paper, now, reminder = 5) {
  if (!fitsHanoiFormat(paper)) throw new Error(`Ineligible mock: ${paper.id}`);
  const pace = {minutes:checkMinutes.includes(reminder) ? reminder : 5, dismissed:false,
    spent:Array(40).fill(0), first:Array(40).fill(null), filledAt:null};
  return {started:now, ended:null, index:0, answers:Array(40).fill(null), flags:Array(40).fill(false), pace};
}
function validPace(run) {
  const p = run.pace;
  return checkMinutes.includes(p?.minutes) && typeof p.dismissed === 'boolean' &&
    Array.isArray(p.spent) && p.spent.length === 40 && p.spent.every(t => Number.isSafeInteger(t) && t >= 0) &&
    p.spent.reduce((sum,t) => sum+t,0) <= (run.ended === null ? mockDuration : run.ended-run.started) &&
    Array.isArray(p.first) && p.first.length === 40 && p.first.every((v,i) =>
      run.answers[i] === null ? v === null : typeof v === 'string' && /^[A-D]$/.test(v)) &&
    (run.answers.includes(null) ? p.filledAt === null : Number.isSafeInteger(p.filledAt) && p.filledAt >= run.started &&
      p.filledAt <= (run.ended ?? run.started+mockDuration));
}
function restoreMock(raw) {
  if (!Number.isSafeInteger(raw?.started) || raw.started < 0 ||
      !(raw.ended === null || (Number.isSafeInteger(raw.ended) && raw.ended >= raw.started && raw.ended <= raw.started + mockDuration)) ||
      !Number.isInteger(raw.index) || raw.index < 0 || raw.index >= 40 ||
      !Array.isArray(raw.answers) || raw.answers.length !== 40 ||
      !raw.answers.every(a => a === null || (typeof a === 'string' && /^[A-D]$/.test(a))) ||
      !Array.isArray(raw.flags) || raw.flags.length !== 40 || !raw.flags.every(f => typeof f === 'boolean')) return null;
  // Timing is optional. Do not lose older saved mocks or a running deadline
  // just because a record predates timing or has damaged timing metadata.
  if (raw.pace !== undefined && !validPace(raw)) {
    const copy = {...raw};
    delete copy.pace;
    return copy;
  }
  return raw;
}
function mockSeconds(run, now) {
  const elapsed = (run.ended ?? now) - run.started;
  return Math.ceil(Math.max(0, mockDuration - Math.max(0, elapsed)) / 1000);
}
// A deadline, not an interval counter: sleeping, background tabs and reloads consume time.
function closeMock(run, now, submitEarly = false) {
  if (run.ended !== null || (!submitEarly && mockSeconds(run, now) > 0)) return false;
  run.ended = Math.max(run.started, Math.min(now, run.started + mockDuration));
  return true;
}
function formatClock(seconds) {
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}
function answerMock(run, choice, now) {
  if (run.ended !== null || !mockSeconds(run,now) || typeof choice !== 'string' || !/^[A-D]$/.test(choice)) return false;
  run.answers[run.index] = choice;
  if (run.pace) {
    run.pace.first[run.index] ??= choice;
    if (!run.answers.includes(null)) run.pace.filledAt ??= Math.max(run.started,now);
  }
  return true;
}
function reviewReminder(run, seconds) {
  return run.ended === null && !!run.pace && !run.pace.dismissed && seconds > 0 && seconds <= run.pace.minutes*60;
}
// Only visible, consecutive heartbeats are attributed to a question. Never
// charge a suspended browser or a system sleep to the last question on screen.
function countVisibleTime(run, from, now) {
  if (!run.pace || run.ended !== null || from === null || now <= from || now-from > 10000) return;
  const until = Math.min(now,run.started+mockDuration);
  const elapsed = until-Math.max(from,run.started);
  const tracked = run.pace.spent.reduce((sum,t) => sum+t,0);
  run.pace.spent[run.index] += Math.max(0,Math.min(elapsed,until-run.started-tracked));
}
function pacingReport(paper,run) {
  if (run.ended === null || !run.pace) return null;
  const {spent,first,filledAt} = run.pace;
  const changes = {improved:[],lost:[],stillWrong:[]};
  first.forEach((value,i) => {
    if (value === run.answers[i]) return;
    const key = paper.questions[i].key;
    const list = key === value ? changes.lost : key === run.answers[i] ? changes.improved : changes.stillWrong;
    list.push(i);
  });
  const rows = paper.groups.map(group => {
    let ms = 0, correct = 0, blank = 0, longest = group.start;
    group.questions.forEach((q,i) => {
      const index = group.start+i;
      ms += spent[index];
      if (spent[index] > spent[longest]) longest = index;
      if (!run.answers[index]) blank++;
      else if (q.key === run.answers[index]) correct++;
    });
    return {group,ms,correct,blank,longest};
  }).sort((a,b) => b.ms-a.ms);
  const untracked = Math.max(0,run.ended-run.started-spent.reduce((sum,t) => sum+t,0));
  const left = filledAt === null ? null : Math.floor((run.started+mockDuration-filledAt)/1000);
  return {rows,changes,untracked,left};
}
function missedQuestions(paper, answers) {
  return paper.questions.flatMap((q, i) => scored(q) && q.key !== answers[i] ? [i] : []);
}
// A flag means “review this”, not “I got this wrong”. Never add a correct
// answer to the mistake book or expose its status during a live run.
function starredReview(paper,run) {
  if (!run || run.ended === null) return null;
  const queue = run.flags.flatMap((flag,i) => flag ? [i] : []);
  if (!queue.length) return null;
  const correct = queue.filter(i => run.answers[i] === paper.questions[i].key).length;
  const blank = queue.filter(i => run.answers[i] === null).length;
  return {queue,correct,blank,wrong:queue.length-correct-blank};
}
function retryReport(paper,queue,original,answers) {
  const missed = queue.filter(i => answers[i] !== paper.questions[i].key);
  const correct = queue.length-missed.length;
  const repeated = queue.filter(i => original[i] === paper.questions[i].key && answers[i] === original[i]).length;
  return {missed,correct,repeated,improved:correct-repeated};
}
function errorsByGroup(paper, missed) {
  return paper.groups.map(group => {
    const errors = missed.filter(i => i >= group.start && i < group.start + group.questions.length);
    return { group, errors };
  }).sort((a, b) => b.errors.length - a.errors.length);
}
function mockReport(paper, run) {
  const missed = missedQuestions(paper, run.answers);
  const blank = run.answers.filter(a => a === null).length;
  const groups = errorsByGroup(paper, missed);
  return { ...score(paper, run.answers), missed, blank, wrong: missed.length - blank, groups };
}
