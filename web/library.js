// One activity model for course practice, vocabulary and full papers.
const types = {
  sound: ['Phát âm', 'Chọn từ có phần gạch chân phát âm khác ba từ còn lại.'],
  stress: ['Trọng âm', 'Chọn từ có vị trí trọng âm chính khác ba từ còn lại.'],
  language: ['Ngôn ngữ và giao tiếp', 'Chọn phương án phù hợp nhất với ngữ cảnh.'],
  response: ['Giao tiếp', 'Chọn lời đáp phù hợp với người nói.'],
  synonym: ['Đồng nghĩa', 'Chọn từ hoặc cụm từ gần nghĩa nhất với phần gạch chân.'],
  antonym: ['Trái nghĩa', 'Chọn từ hoặc cụm từ trái nghĩa với phần gạch chân.'],
  error: ['Tìm lỗi sai', 'Phần gạch chân nào cần sửa?'],
  cloze: ['Điền đoạn văn', 'Đọc cả đoạn rồi chọn phương án phù hợp cho từng chỗ trống.'],
  reading: ['Đọc hiểu', 'Dựa vào bài đọc để chọn đáp án. Chú ý NOT, CLOSEST và OPPOSITE.'],
  notice: ['Điền thông báo', 'Chọn phương án phù hợp với mỗi chỗ trống trong thông báo.'],
  order: ['Liên kết câu', 'Hoàn chỉnh đoạn văn theo trình tự và mạch ý.'],
  equivalent: ['Câu tương đương', 'Chọn câu gần nghĩa nhất với câu đã cho.'],
  cues: ['Dựng câu', 'Chọn câu đúng nhất dựa vào từ gợi ý.'],
  signs: ['Biển báo và tin nhắn', 'Đọc nội dung biển báo hoặc tin nhắn rồi chọn cách hiểu phù hợp.'],
  fill: ['Ghép câu vào đoạn', 'Chọn cụm từ hoặc câu thích hợp cho mỗi vị trí. Dùng mỗi lựa chọn một lần.'],
  forms: ['Dạng từ', 'Viết dạng đúng của từ trong ngoặc. Đối chiếu câu mẫu sau khi nộp.'],
  dictionary: ['Tra từ điển', 'Dựa vào mục từ và ví dụ, điền cụm từ phù hợp vào từng câu.'],
  rewrite: ['Viết lại câu', 'Viết cả câu bắt đầu bằng từ gợi ý. Tự đối chiếu câu mẫu sau khi nộp.'],
  combine: ['Viết với từ gợi ý', 'Dùng nguyên từ trong ngoặc, giữ nghĩa của câu gốc. Tự đối chiếu sau khi nộp.'],
};
// Exam positions change by year; attach study links to the skill, not the number.
const studyTips = {
  sound: ['Đọc âm cuối của từ gốc trước khi xét -s hoặc -ed. So sánh âm, không so sánh mặt chữ.', 'grammar-17'],
  stress: ['Tách từng từ thành âm tiết, đọc to và đánh dấu âm mạnh nhất. So sánh vị trí tính từ trái sang.', 'grammar-17'],
  language: ['Tìm chủ ngữ, mốc thời gian và loại từ cần điền. Đọc lại cả câu sau khi thay đáp án.', 'grammar-4'],
  response: ['Xác định người nói đang mời, cảm ơn, đề nghị hay xin lỗi rồi chọn lời đáp đúng mục đích.', 'grammar-27'],
  synonym: ['Thay từng từ vào câu. Câu đúng phải giữ cả nghĩa lẫn chức năng của từ gốc.', 'grammar-26'],
  antonym: ['Diễn đạt lại ý gốc rồi tìm ý ngược lại. Cẩn thận với đáp án đồng nghĩa.', 'grammar-26'],
  error: ['Thử sửa từng phần được gạch chân. Kiểm tra sự hòa hợp giữa chủ ngữ và động từ trước.', 'grammar-25'],
  cloze: ['Đọc tới cuối câu trước khi chọn. Chú ý từ đứng ngay sau chỗ trống và mối liên hệ giữa hai câu.', 'grammar-4'],
  reading: ['Gạch dưới từ khóa trong câu hỏi, tìm câu làm bằng chứng. Với câu hỏi ý chính, đọc lại câu đầu và câu cuối.', 'grammar-28'],
  notice: ['Xác định thời gian, địa điểm, yêu cầu của thông báo rồi đọc lại các cụm từ quanh chỗ trống.', 'grammar-3'],
  order: ['Tìm ý khái quát trước. Từ như this, these hay they cần có thông tin đứng trước để quy chiếu.', 'grammar-18'],
  equivalent: ['Kiểm tra lần lượt chủ thể, thì và ý khẳng định hoặc phủ định. Tránh lựa chọn làm thay đổi một chi tiết.', 'grammar-29'],
  cues: ['Tách chủ ngữ và động từ chính. Kiểm tra số ít, số nhiều rồi mới xét mệnh đề phụ.', 'grammar-30'],
  signs: ['Xác định hành động được yêu cầu hoặc bị cấm. Đừng thêm điều kiện không có trên biển.', 'unit-8'],
  fill: ['Đọc cả hai phía chỗ trống. Kiểm tra ngữ pháp, từ nối và đại từ, rồi đọc lại đoạn hoàn chỉnh.', 'grammar-18'],
  forms: ['Xét vị trí chỗ trống, chọn từ loại rồi kiểm tra số nhiều, tiền tố và hậu tố.', 'grammar-4'],
  dictionary: ['So sánh từ trước và sau chỗ trống với các cụm từ trong ví dụ của từ điển.', 'unit-9'],
  rewrite: ['Giữ nguyên ý và mốc thời gian khi đổi cấu trúc. Đọc lại câu từ phần mở đầu cho sẵn.', 'grammar-29'],
  combine: ['Giữ nguyên từ trong ngoặc và kiểm tra quan hệ giữa hai ý.', 'unit-12'],
};
// Screen, print and review render the same editorial underline notation.
function escapeText(s) {
  return s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}
function mark(s) {
  return escapeText(s).replace(/\[([^\]]+)\]/g, '<u>$1</u>');
}
const letters = 'ABCD';
// The backup allowlist and each screen use the same local-only keys. Activity
// keys (including the original practice test) live on the catalog items below.
const learningKeys = {
  timed:'learn-english:hanoi:timed:v1:', sheet:'learn-english:hanoi:sheet:v1:',
  progress:'learn-english:hanoi:progress:v1', notebook:'learn-english:hanoi:notebook:v1',
  phrases:'learn-english:hanoi:phrases:v1', recall:'learn-english:hanoi:recall:v1',
  today:'learn-english:hanoi:today:v1', size:'learn-english:large-text:v1',
};
const activities = new Map();
const tracks = { course: [], grammar: [], words: [], drills: [], language: [], signs: [], ordering: [], cloze: [], cohesion: [], sentences: [], reading: [], pronunciation: [], exams: [] };

function addActivity(track, id, title, label, parts, lesson = null, paper = null) {
  let start = 0;
  const groups = parts.map(part => {
    const [heading, instruction] = types[part.type] || [];
    // A paper's outline is enough to restore progress and scores in the catalog.
    const questions = part.keys
      ? Array.from(part.keys, key => ({ key: key === 'W' ? null : key }))
      : part.questions.map(([prompt, options, key, why, detail], index) => ({
          prompt, key, why, detail, evidence: part.evidence?.[index], models: part.models?.[index],
          choices: typeof options === 'string' ? options.split('|') : options || part.choices,
        }));
    const group = { type: part.type, title: part.title || heading, instruction: part.instruction || instruction,
      start, questions, passage: part.passage, unit: part.unit, clues: part.clues, tip: part.tip || studyTips[part.type] };
    start += questions.length;
    return group;
  });
  const questions = groups.flatMap(g => g.questions);
  const item = { track, id, title, label, groups, questions, lesson, paper,
    // Preserve the original test attempt across the upgrade.
    storageKey: id === 'practice' ? 'learn-english:hanoi:01:v1' : `learn-english:v1:${id}`,
    count: questions.filter(q => scored(q)).length,
    written: questions.filter(q => q.key === null).length,
    disputed: questions.filter(q => q.key === '?').length,
  };
  activities.set(id, item);
  tracks[track].push(item);
  return item;
}

function scored(q) { return q.key !== null && q.key !== '?'; }
function choiceLetters(q) { return q.key === 'T' || q.key === 'F' ? 'TF' : letters; }
function answered(q, answer) {
  if (typeof answer !== 'string') return false;
  return q.key === null ? answer.trim().length > 0 : answer.length === 1 && choiceLetters(q).includes(answer);
}
function missingIndex(item, answers) {
  return item.questions.findIndex((q, i) => q.key !== '?' && !answered(q, answers[i]));
}
function score(item, answers) {
  let correct = 0, points = 0;
  item.questions.forEach((q, i) => {
    if (!scored(q) || answers[i] !== q.key) return;
    correct++;
    // 2021: first 20 questions worth 0.3, last 10 worth 0.4. Written work is self-assessed.
    points += item.id === '2021-119' ? (i < 20 ? 0.3 : 0.4) : 10 / item.count;
  });
  return { correct, grade: item.written ? null : Math.round(points * 100) / 100 };
}
function emptyAttempt(item) {
  const data = { part: 0, answers: item.questions.map(() => null), graded: false };
  if (item.groups.some(isCloze)) data.cloze = clozeDraft(item);
  if (item.reader) data.reader = readerProgress(item.reader);
  if (item.track === 'pronunciation') data.notes = pronunciationNotes(item);
  return data;
}
function restoreAttempt(item, data) {
  if (!Array.isArray(data?.answers) || data.answers.length !== item.questions.length ||
      !Number.isInteger(data.part) || !item.groups[data.part] ||
      !item.questions.every((q, i) => data.answers[i] === null || (q.key !== null ? answered(q, data.answers[i]) :
        typeof data.answers[i] === 'string' && data.answers[i].length <= 1200))) return emptyAttempt(item);
  const graded = data.graded === true && missingIndex(item, data.answers) < 0;
  const saved = { part: data.part, answers: data.answers, graded };
  if (data.orderDraft) restoreOrderDraft(item, saved, data.orderDraft);
  if (data.eliminated) restoreEliminations(item, saved, data.eliminated);
  if (item.groups.some(isCloze)) saved.cloze = clozeDraft(item, data.cloze);
  if (item.reader) saved.reader = readerProgress(item.reader, data.reader);
  if (item.track === 'pronunciation') saved.notes = pronunciationNotes(item, data.notes);
  if (['drills','exams'].includes(item.track) && graded && Number.isSafeInteger(data.submittedAt) && data.submittedAt > 0) {
    saved.submittedAt = data.submittedAt;
  }
  return saved;
}

function lessonItem(track, id, lesson, label) {
  addActivity(track, id, lesson.title, label, [{ title: 'Luyện tập',
    instruction: 'Chọn một đáp án cho mỗi câu. Nộp bài để xem lời giải.', questions: lesson.questions }], lesson);
}
units.forEach((unit, i) => {
  lessonItem('course', `unit-${i+1}`, unit, `Unit ${i+1}`);
  if (i % 3 === 2) {
    const n = (i+1) / 3;
    lessonItem('course', `review-${n}`, reviews[n-1], `Review ${n} · Unit ${i-1}–${i+1}`);
  }
});
grammar.forEach((topic, i) => lessonItem('grammar', `grammar-${i+1}`, topic, `Chuyên đề ${i+1}`));

// Stable per-term permutations keep saved A–D selections meaningful after a reload.
function vocabularyQuestions(list, unit) {
  return list.map(([term, ipa, meaning], i) => {
    const alternatives = [...new Set(list.map(w => w[2]))].filter(v => v !== meaning);
    let seed = (unit + 17) * 157 + i;
    function pick(max) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return Math.floor(seed / 4294967296 * max);
    }
    const options = Array.from({length: 3}, () => alternatives.splice(pick(alternatives.length), 1)[0]);
    const slot = pick(4);
    options.splice(slot, 0, meaning);
    return [`${term}  ${ipa}`, options, letters[slot], `${term}: ${meaning}.`];
  });
}
words.forEach((list, index) => {
  const questions = vocabularyQuestions(list, index);
  const parts = [];
  for (let i = 0; i < questions.length; i += 6) {
    parts.push({ title: `Nhóm ${parts.length+1}`, instruction: 'Chọn nghĩa tiếng Việt phù hợp.', questions: questions.slice(i, i+6) });
  }
  const quiz = addActivity('words', `vocab-${index+1}`, units[index].title, `Từ vựng · Unit ${index+1}`, parts);
  quiz.questions.forEach((q,j) => q.example = wordExamples[index][j]);
});
for (const [id,title,parts] of [
  ['practice','Đề tự luyện 01',sections],
  ['hanoi-02','Đề tự luyện 02 · Hà Nội',hanoiPaper],
  ['hanoi-03','Đề tự luyện 03 · Hà Nội',diagnosticPaper],
]) {
  addActivity('exams',id,title,'Tự biên soạn',parts).authored = true;
}
for (const paper of examBank) {
  const label = paper.id.includes('tham-khao') ? 'Đề tham khảo' : paper.id.includes('minh-hoa') ? 'Đề minh họa' : 'Đề theo năm học';
  addActivity('exams', paper.id, paper.title, label, paper.groups);
}
for (const paper of series2026) {
  const parts = paper.plan.map(([type, keys]) => ({ type, keys }));
  addActivity('exams', paper.id, paper.title, `2026–2027 · Bộ ${paper.id.slice(-2)}`, parts, null, paper);
}

// Each on-demand script supplies the content, while the catalog owns the answer keys.
function installPaper(id, parts) {
  const activity = activities.get(id);
  if (!activity?.paper || parts.length !== activity.groups.length ||
      parts.some((part, i) => part.items.length !== activity.groups[i].questions.length)) {
    throw new Error(`Unexpected paper structure: ${id}`);
  }
  parts.forEach(({passage, choices, items}, i) => {
    const group = activity.groups[i];
    group.passage = passage;
    items.forEach(([prompt, options, why, detail], j) => {
      Object.assign(group.questions[j], { prompt, choices: options || choices, why, detail });
    });
    if (group.questions.some(q => choiceLetters(q) === 'TF')) {
      group.instruction = 'Chọn True hoặc False cho câu 23–26, rồi chọn A, B, C hoặc D cho câu 27–28.';
    }
  });
  activity.loaded = true;
}
