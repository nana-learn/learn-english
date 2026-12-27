// A separate practice notebook: a phrase is only secure for this round after
// both recalling it and recognising how it fits a different sentence.
function phraseId(term) { return term.replaceAll(' ', '-'); }
const phrases = new Map();
phraseBank.forEach((unit, i) => {
  for (const [slot, [term, meaning, recall, prompt, options, why]] of unit.entries()) {
    const id = phraseId(term);
    const parts = options.split('|');
    const key = letters[parts.findIndex(v => v.startsWith('*'))];
    const choices = parts.map(v => v.replace(/^\*/, ''));
    phrases.set(id, {id, term, unit: i+1, slot, meaning, recall, prompt, choices, key, why});
  }
});

// One-based links to questions about the expression, not incidental mentions.
// IDs and keys are available in the catalog even if no paper has been downloaded.
const phraseTargets = {
  '2026-019': {6:'set-a-goal', 8:'cut-down-on', 16:'maintain-a-healthy-lifestyle', 21:'pursue-a-dream', 30:'allow-users-to', 31:'achieve-good-results'},
  '2025-011': {4:'pick-up', 6:'give-up', 16:'further-information', 23:'play-an-important-role', 25:'remind-me-of', 27:'look-forward-to'},
  '2025-minh-hoa': {5:'tourist-attraction', 16:'be-in-danger', 22:'allow-users-to', 27:'get-on-with'},
  '2023-001': {9:'prevent-flooding', 29:'take-part-in'},
  '2019-001': {23:'depend-on'},
  'hanoi-02': {19:'take-part-in', 21:'turn-down', 24:'look-forward-to', 30:'allow-users-to'},
  'hn26-01': {13:'find-out'},
  'hn26-03': {7:'look-forward-to', 11:'have-access-to', 23:'pay-attention-to', 28:'cut-down-on'},
  'hn26-06': {15:'pay-attention-to'},
  'hn26-07': {8:'turn-off'},
  'hn26-08': {20:'make-progress', 33:'be-famous-for'},
  'hn26-09': {15:'take-action'},
  'hn26-10': {16:'turn-off'},
  'hn26-11': {11:'turn-off', 16:'look-forward-to'},
  'hn26-13': {26:'look-forward-to'},
  'hn26-18': {28:'cut-down-on'},
  'hn26-19': {24:'look-forward-to', 26:'give-up', 27:'cut-down-on', 28:'find-out'},
  'hn26-23': {19:'play-an-important-role', 23:'take-action'},
  'hn26-27': {30:'turn-off'},
  'hn26-29': {25:'depend-on'},
  'hn26-30': {8:'give-up', 9:'give-up'},
  'hn26-32': {7:'back-up'},
  'hn26-33': {19:'play-an-important-role'},
  'hn26-34': {25:'apply-for'},
  'hn26-37': {5:'get-on-with'},
  'drill-language-a': {1:'put-off', 2:'make-a-decision', 4:'run-out-of', 6:'pass-down', 8:'pay-attention-to'},
  'drill-language-b': {1:'apply-for', 4:'allow-users-to'},
  'drill-cloze-a': {3:'look-up', 6:'make-progress'},
  'dien-1': {4:'fill-in', 10:'take-part-in'},
  'dien-2': {5:'depend-on'},
  'dien-3': {2:'cut-down-on', 5:'pay-attention-to'},
  'dien-5': {7:'give-up'},
  'dien-6': {10:'pass-down'},
  'dien-9': {10:'pay-attention-to'},
  'dien-10': {10:'take-action'},
  'drill-notice-a': {3:'fill-in', 4:'further-information'},
  'grammar-3': {2:'depend-on'},
  'grammar-7': {1:'turn-off', 2:'run-out-of', 3:'pass-down'},
  'grammar-8': {1:'look-forward-to'},
};
// Vocabulary questions follow the glossary order. Match whole entries, not substrings
// (e.g. "look up" is not the same expression as "look up to").
words.forEach((unit, i) => {
  const links = {};
  unit.forEach(([term], j) => {
    const id = phraseId(term.split(' (')[0]);
    if (phrases.has(id)) links[j+1] = id;
  });
  if (Object.keys(links).length) phraseTargets[`vocab-${i+1}`] = links;
});
function missedPhrases(activity, answers) {
  const matches = [];
  for (const [number, id] of Object.entries(phraseTargets[activity.id] || {})) {
    const q = activity.questions[number-1];
    if (scored(q) && answers[number-1] !== q.key) matches.push(id);
  }
  return [...new Set(matches)];
}
function phrasePriorities(studyAttempt, timedAttempt) {
  const missed = new Set();
  for (const id of Object.keys(phraseTargets)) {
    const activity = activities.get(id);
    const study = studyAttempt(activity);
    const timed = activity.track === 'exams' && timedAttempt(activity);
    if (study.graded) missedPhrases(activity, study.answers).forEach(key => missed.add(key));
    if (timed?.ended != null) missedPhrases(activity, timed.answers).forEach(key => missed.add(key));
  }
  return missed;
}

const phraseIntervals = [10*60*1000, ...[1, 3, 7, 14].map(days => days*86400000)];
const dailyPhraseCount = 5;
// A focused session can contain all missed targets from one paper (up to six).
const maxPhraseCount = Math.max(dailyPhraseCount, ...Object.values(phraseTargets).map(refs => Object.keys(refs).length));
function planPhrases(records, priority, now) {
  const due = [], fresh = [];
  // Mix Units rather than giving the first learner a list of near-identical prompts.
  const mixed = Array.from(phrases.values()).sort((a,b) => a.slot-b.slot);
  for (const {id} of mixed) {
    const record = records[id];
    if (!record) fresh.push(id);
    else if (record.due <= now) due.push(id);
  }
  const weakFirst = (a,b) => Number(priority.has(b))-Number(priority.has(a));
  due.sort((a,b) => records[a].due-records[b].due || weakFirst(a,b));
  fresh.sort(weakFirst);
  return {due, fresh, next: [...due, ...fresh].slice(0, dailyPhraseCount)};
}
function nextPhraseReview(previous, bothCorrect, now) {
  // Early extra practice is welcome, but cannot skip a scheduled recall.
  if (bothCorrect && previous?.due > now) return previous;
  const level = bothCorrect ? Math.min((previous?.level || 0)+1, phraseIntervals.length-1) : 0;
  return {level, due: now + phraseIntervals[level]};
}
function normalizePhrase(text) {
  return text.normalize('NFKC').toLowerCase().trim().replace(/[.!?]+$/, '').trim().replace(/\s+/g,' ');
}
function newPhraseSession(ids) {
  if (!Array.isArray(ids) || !ids.length || ids.length > maxPhraseCount ||
      new Set(ids).size !== ids.length || !ids.every(id => phrases.has(id))) return null;
  return {ids: [...ids], index:0, answers: Array(ids.length*2).fill(null), draft:''};
}
function phraseCorrect(session, index) {
  const n = session.ids.length;
  const phrase = phrases.get(session.ids[index % n]);
  const value = session.answers[index];
  return value !== null && (index < n ? normalizePhrase(value) === phrase.term : value === phrase.key);
}
function phraseResults(session) {
  return session.ids.map((id,i) => ({id, recall:phraseCorrect(session,i), exam:phraseCorrect(session,i+session.ids.length)}));
}
function checkPhrase(book, skip, now) {
  const session = book.session;
  const {index, ids, answers, draft} = session;
  if (answers[index] !== null) return false;
  if (index < ids.length) {
    if (!skip && !normalizePhrase(draft)) return false;
  } else if (skip || !/^[A-D]$/.test(draft)) return false;
  answers[index] = skip ? '' : draft;
  session.draft = '';
  if (index === answers.length-1) {
    for (const {id, recall, exam} of phraseResults(session)) {
      book.records[id] = nextPhraseReview(book.records[id], recall && exam, now);
    }
  }
  return true;
}
function restorePhraseBook(raw) {
  const book = {records:{}, session:null};
  for (const id of phrases.keys()) {
    const entry = raw?.records?.[id];
    if (Number.isInteger(entry?.level) && entry.level >= 0 && entry.level < phraseIntervals.length &&
        Number.isSafeInteger(entry.due) && entry.due > 0 && entry.due <= 8640000000000000) {
      book.records[id] = {level:entry.level, due:entry.due};
    }
  }
  const saved = raw?.session;
  const session = newPhraseSession(saved?.ids);
  if (!session) return book;
  const {index, answers, draft} = saved;
  const valid = (value, i) => typeof value === 'string' && (i < session.ids.length ? value.length <= 96 : /^[A-D]$/.test(value));
  if (Number.isInteger(index) && index >= 0 && index <= session.answers.length &&
      Array.isArray(answers) && answers.length === session.answers.length &&
      answers.every((answer, i) => answer === null ? i >= index : i <= index && valid(answer,i)) &&
      (draft === '' || (answers[index] === null && valid(draft, index))) &&
      (answers.at(-1) === null || session.ids.every(id => book.records[id]))) {
    book.session = {ids:session.ids, index, answers, draft};
  }
  return book;
}
