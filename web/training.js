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

function startMock(paper, now) {
  if (!fitsHanoiFormat(paper)) throw new Error(`Ineligible mock: ${paper.id}`);
  return { started: now, ended: null, index: 0, answers: Array(40).fill(null), flags: Array(40).fill(false) };
}
function restoreMock(raw) {
  if (!Number.isSafeInteger(raw?.started) || raw.started < 0 ||
      !(raw.ended === null || (Number.isSafeInteger(raw.ended) && raw.ended >= raw.started && raw.ended <= raw.started + mockDuration)) ||
      !Number.isInteger(raw.index) || raw.index < 0 || raw.index >= 40 ||
      !Array.isArray(raw.answers) || raw.answers.length !== 40 ||
      !raw.answers.every(a => a === null || (typeof a === 'string' && /^[A-D]$/.test(a))) ||
      !Array.isArray(raw.flags) || raw.flags.length !== 40 || !raw.flags.every(f => typeof f === 'boolean')) return null;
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
function missedQuestions(paper, answers) {
  return paper.questions.flatMap((q, i) => scored(q) && q.key !== answers[i] ? [i] : []);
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
