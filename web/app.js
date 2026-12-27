const $ = id => document.getElementById(id);
const names = { course: 'Bài học', grammar: 'Ngữ pháp', words: 'Từ vựng', drills: 'Luyện dạng', language: 'Cặp ngữ cảnh', signs: 'Biển và tin nhắn', ordering: 'Xếp câu', cloze: 'Điền từ', cohesion: 'Ghép đoạn', sentences: 'Luyện câu', reading: 'Luyện đọc', pronunciation: 'Ngữ âm', exams: 'Thi vào 10' };
// Use the same destinations in the catalogs, practice results and mock review.
const guides = {
  language: {types:['language','response'], intro:'Thử cùng bốn phương án trong hai ngữ cảnh khác nhau.', report:'Xem kết quả theo cặp', catalog:languageCatalog},
  signs: {types:['signs'], intro:'Đọc biển và tin nhắn, gạch phương án sai rồi tìm chi tiết bị thay đổi.', report:'Xem các chi tiết dễ bỏ sót', catalog:signsCatalog},
  ordering: {types:['order'], intro:'Đổi thứ tự thẻ và đọc lại đoạn văn vừa xếp.', report:'Ôn theo cách hỏi', catalog:orderCatalog},
  cloze: {types:['notice','cloze'], intro:'Đoán trước, thử từng từ trong câu rồi đọc lại cả đoạn.', report:'Xem kết quả theo nhóm lỗi', catalog:clozeCatalog},
  pronunciation: {types:['sound','stress'], intro:'Đánh dấu âm, nghe từng từ và thử lại từ dễ nhầm.', report:'Xem kết quả và ôn từ dễ nhầm', catalog:pronunciationCatalog},
  reading: {types:['reading'], intro:'Đánh dấu dòng làm căn cứ rồi đối chiếu với lời giải.', report:'Xem kết quả theo kĩ năng đọc', catalog:readingCatalog},
  cohesion: {types:['fill'], intro:'Thử ghép trực tiếp và tìm manh mối ở cả hai phía.', report:'Xem kết quả theo manh mối', catalog:cohesionCatalog},
  sentences: {types:['equivalent','cues'], intro:'So sánh từng từ trong hai phương án và xem vì sao một câu sai.', report:'Xem kết quả luyện câu', catalog:sentenceCatalog},
};
const guidedTracks = Object.keys(guides);
function guideLink(group, currentTrack) {
  const track = guidedTracks.find(id => guides[id].types.includes(group.type));
  if (!track) return '';
  const text = track === currentTrack ? guides[track].report : headings[track][1];
  return `<a class="drill-link" href="#/${track}">${text} →</a>`;
}
const headings = {
  course: ['Global Success · Lớp 9', 'Học tiếng Anh lớp 9', '12 Unit và 4 bài ôn tập. Nghe, đọc, luyện nói rồi kiểm tra kiến thức.'],
  grammar: ['Ngữ pháp · Lớp 9', 'Hiểu cách dùng', `${grammar.length} chuyên đề với ví dụ, lỗi dễ mắc và câu hỏi vận dụng.`],
  words: ['Từ vựng · 12 Unit', 'Học từ theo chủ đề', `266 mục từ có phiên âm và nghĩa tiếng Việt. Luyện thêm ${phrases.size} cụm từ trong ngữ cảnh thi vào 10.`],
  drills: ['Hà Nội · 11 dạng bài', 'Luyện theo dạng', 'Mỗi dạng có hai bài ngắn với ngữ cảnh khác nhau. Làm một bài hôm nay, rồi quay lại thử bài còn lại.'],
  language: ['Luyện dạng · Hà Nội', 'Ngôn ngữ và giao tiếp', 'Mỗi bài có hai lượt, mỗi lượt 4 câu. Cùng bốn phương án nhưng dấu hiệu thay đổi. Thử cả hai rồi đối chiếu cách dùng.'],
  signs: ['Luyện dạng · Hà Nội', 'Biển báo và tin nhắn', 'Ai cần làm gì, vào lúc nào? Đọc đề trước, thử gạch các phương án không khớp rồi chọn A–D. Nộp bài để tìm chi tiết em đã bỏ sót.'],
  ordering: ['Luyện dạng · Hà Nội', 'Xếp câu theo mạch ý', 'Chọn câu còn thiếu và xếp các thẻ thành đoạn văn. Tìm mối liên hệ giữa các câu rồi đọc lại cả đoạn trước khi nộp.'],
  cloze: ['Luyện dạng · Hà Nội', 'Điền từ theo ngữ cảnh', 'Đọc cả bài và thử đoán từ trước khi xem A–D. Chọn một phương án để đọc lại câu với từ vừa điền. Bật manh mối khi cần.'],
  cohesion: ['Luyện dạng · Đọc hiểu', 'Ghép đoạn văn', 'Đọc cả đoạn, chọn một ô trống rồi thử ghép A–D. Bật manh mối để tìm từ khóa trước và sau ô đó.'],
  sentences: ['Luyện dạng · Hà Nội', 'Câu tương đương và dựng câu', 'Mỗi bài có 2 câu tương đương và 2 câu dựng từ gợi ý. Bấm hai chữ cái ở hàng So sánh để tìm chỗ khác nhau. Chọn đáp án ở dòng có nút tròn.'],
  reading: ['Luyện dạng · Hà Nội', 'Đọc tìm dẫn chứng', 'Đọc lướt cả bài, rồi thử che A–D. Chọn một hoặc hai dòng làm căn cứ cho từng câu hỏi. Nộp bài để đối chiếu với gợi ý và xem vì sao đáp án đúng.'],
  pronunciation: ['Luyện dạng · Hà Nội', 'Phát âm và trọng âm', 'Đọc thử từng từ, đánh dấu âm hoặc âm tiết nhấn rồi chọn từ khác nhóm. Có thể nghe giọng máy để đối chiếu. Chỉ đáp án A–D tính điểm.'],
  exams: ['Tiếng Anh · Hà Nội', 'Ôn thi vào lớp 10', `${tracks.exams.length} đề luyện tập, gồm ${series2026.length} đề từ bộ tài liệu 2026–2027. Nộp bài để xem lời giải và phân tích từng lựa chọn.`],
};
const sizeKey = learningKeys.size;
function textSize(enabled) {
  document.documentElement.classList.toggle('large-text',enabled);
  $('large-text').setAttribute('aria-pressed',String(enabled));
}
try { textSize(localStorage.getItem(sizeKey) === '1'); }
catch { $('storage').hidden = false; }
$('large-text').onclick = () => {
  const enabled = !document.documentElement.classList.contains('large-text');
  textSize(enabled);
  try { localStorage.setItem(sizeKey,enabled ? '1' : '0'); }
  catch { $('storage').hidden = false; }
};
function skipNavigation(event) {
  event.preventDefault();
  const target = !$('activity').hidden ? $('lesson').querySelector('h2') : $('mock-question') || $('main-content');
  target.focus({preventScroll:true});
  target.scrollIntoView({block:'start'});
}
$('skip-content').onclick = $('jump-lesson').onclick = skipNavigation;
const attempts = new Map();
let item, state;
function attempt(activity) {
  if (!attempts.has(activity.id)) {
    let data;
    try { data = JSON.parse(localStorage.getItem(activity.storageKey)); }
    catch { $('storage').hidden = false; }
    attempts.set(activity.id, restoreAttempt(activity, data));
  }
  return attempts.get(activity.id);
}
function save() {
  attempts.set(item.id, state);
  try { localStorage.setItem(item.storageKey, JSON.stringify(state)); }
  catch { $('storage').hidden = false; }
}
function done(activity, data) {
  return activity.questions.filter((q, i) => answered(q, data.answers[i])).length;
}
function startedActivity(activity) {
  const data = attempt(activity);
  return !data.graded && (done(activity, data) > 0 || data.orderDraft || data.eliminated || hasClozeDraft(data) || hasReadingMarks(data) || hasPronunciationNotes(data));
}
function num(i) { return String(i).padStart(2, '0'); }
function duration(activity) { return activity.paper?.minutes ?? (activity.id === '2021-119' ? 45 : 60); }
function badge(activity) {
  const data = attempt(activity);
  if (data.graded) return `<span class="pill finished">✓ ${score(activity, data.answers).correct}/${activity.count} đúng</span>`;
  const amount = done(activity, data);
  if (amount) return `<span class="pill">${amount}/${activity.questions.length} đã làm</span>`;
  if (data.orderDraft) return '<span class="pill">Đang xếp câu</span>';
  if (data.eliminated) return '<span class="pill">Đã loại phương án</span>';
  if (hasClozeDraft(data)) return '<span class="pill">Đã ghi dự đoán</span>';
  if (hasPronunciationNotes(data)) return '<span class="pill">Đã đánh dấu âm</span>';
  return hasReadingMarks(data) ? '<span class="pill">Đã đánh dấu dẫn chứng</span>' : '';
}
function card(activity) {
  const {id, label, title, questions, lesson, track} = activity;
  const description = activity.focus || lesson?.focus || (id.startsWith('review') ? 'Đọc hiểu và vận dụng kiến thức 3 Unit' :
    track === 'cohesion' ? '4 ô trống · Có manh mối hai phía' :
    track === 'words' ? `${questions.length} mục từ · Nghe và luyện nghĩa` :
    `${questions.length} câu · ${duration(activity)} phút${activity.written ? ' · Có phần viết' : ''}`);
  return `<a class="card ${id.startsWith('review') ? 'review' : ''}" href="#/${id}">
    <div class="row"><small>${label}</small>${badge(activity)}</div>
    <h3>${title}</h3><p>${description}</p><span class="arrow" aria-hidden="true">↗</span></a>`;
}
function block(title, list) {
  return `<section class="block"><h2>${title}</h2><div class="cards">${list.map(card).join('')}</div></section>`;
}
// Keep the announced format separate from the blueprint inferred from past papers.
function admissionsNotice() {
  return `<details class="exam-source admissions"><summary>Hà Nội 2027–2028 · Ngoại ngữ trắc nghiệm 60 phút</summary>
    <p><b>Thông báo ngày 24/12/2026:</b> với lớp 10 THPT công lập không chuyên, Ngoại ngữ là môn thi thứ ba. Tiếng Anh là một trong năm lựa chọn. Đề chủ yếu thuộc chương trình lớp 9; thí sinh làm bài trên phiếu trả lời trắc nghiệm.</p>
    <p><b>Khi luyện trên trang:</b> 40 câu, 11 dạng và cách tính 0,25 điểm/câu là quy ước thi thử dựa trên hai đề tiếng Anh năm 2025 và 2026. Không coi đây là số câu, cơ cấu hay thang điểm được xác nhận cho 2027–2028.</p>
    <p><a href="https://www.hanoi.edu.vn/phong-quan-ly-thi-va-kdcl/thong-bao-mon-thi-thu-ba-ky-thi-tuyen-sinh-vao-lop-10-trung-hoc-pho-thong-cong/ctfull/552/17254">Sở GD&amp;ĐT Hà Nội</a> · <a href="https://thanglong.chinhphu.vn/ngoai-ngu-la-mon-thi-thu-ba-trong-ky-thi-tuyen-sinh-vao-lop-10-tai-ha-noi-103261224180346984.htm">Báo Điện tử Chính phủ</a></p>
    <div class="practice-links"><a class="drill-link" href="#/today">Lập kế hoạch ôn →</a><a class="drill-link" href="#/in-de">Tập làm trên giấy →</a></div></details>`;
}
function catalog(track, selectedUnit) {
  const list = tracks[track];
  const [label, heading, description] = headings[track];
  const completed = list.filter(a => attempt(a).graded).length;
  const next = list.find(startedActivity) || list.find(a => !attempt(a).graded);
  document.title = `${names[track]} · Tiếng Anh 9`;
  $('welcome').innerHTML = `<small>${label}</small><h1 tabindex="-1">${heading}</h1><p>${description}</p>
    <div class="row"><span id="resume">${next && track !== 'drills' ? resumeLink(next) : ''}</span>
    <strong>Đã xong ${completed}/${list.length}</strong></div>
    ${['course','exams','drills'].includes(track) ? '<a class="mock-link" href="#/today">Hôm nay học gì? · Kế hoạch 10–30 phút →</a>' : ''}
    ${track === 'course' || track === 'exams' ? `<div class="practice-links"><a class="mock-link" href="#/drills">Luyện theo dạng →</a><a class="mock-link" href="#/phrases">Ôn cụm từ →</a><a class="mock-link" href="#/so-loi">Sổ lỗi sai →</a>${trainer.shortcut()}</div>` : ''}`;
  if (track === 'course') {
    $('listing').innerHTML = ['Cộng đồng của chúng ta', 'Di sản của chúng ta', 'Thế giới của chúng ta', 'Tầm nhìn tương lai']
      .map((name, i) => block(`${num(i+1)} · ${name}`, list.slice(i*4, i*4+4))).join('');
  } else if (track === 'grammar') {
    $('listing').innerHTML = block('Nền tảng câu', list.slice(0, 8)) + block('So sánh và biến đổi câu', list.slice(8, 16)) +
      block('Ngữ âm và cấu trúc thường gặp', list.slice(16, 24)) + block('Kĩ năng làm bài', list.slice(24));
  } else if (track === 'words') {
    vocabulary(selectedUnit);
  } else if (track === 'drills') {
    drillCatalog();
  } else if (guidedTracks.includes(track)) {
    guides[track].catalog(list);
  } else {
    const recent = list.filter(a => a.paper);
    const authored = list.filter(a => a.authored);
    const original = list.filter(a => !a.paper && !a.authored);
    $('listing').innerHTML = `${admissionsNotice()}<div class="filters exam-filters">
      <input id="exam-search" type="search" placeholder="Tìm trường, mã đề hoặc năm học…" aria-label="Tìm đề">
      <select id="collection" aria-label="Bộ đề"><option value="all">Tất cả đề</option>
      <option value="school">Đề trường và đề mẫu 2026–2027</option><option value="practice">Practice Tests · 60 phút</option>
      <option value="mixed">Practice Tests · 90 phút</option><option value="original">Đề trước đây và đề tự luyện</option></select></div>
      <div class="practice-links"><a class="mock-link" href="#/in-de">In đề và phiếu trả lời →</a><a class="mock-link" href="#/cham-phieu">Chấm phiếu giấy →</a>
        ${guidedTracks.map(id => `<a class="mock-link" href="#/${id}">${headings[id][1]} →</a>`).join('')}</div>
      <div id="exam-list"></div>
      <p class="note">Nguồn: bộ đề luyện thi 2026–2027 của Academic English — Thầy Hà và các đề do Loigiaihay.com tổng hợp. Đây là bản luyện tập đã biên tập, không phải đáp án chính thức. Biển báo dùng chữ hoặc hình vẽ lại kèm mô tả. Câu thảo luận không tính điểm.</p>`;
    function showExams() {
      const query = normalize($('exam-search').value.trim());
      const collection = $('collection').value;
      const groups = [
        ['original', 'Đề tự luyện và hai năm gần nhất', [...authored,...original.slice(0,2)]],
        ['school', '2026–2027 · Đề trường và đề mẫu', recent.slice(0, 20)],
        ['practice', '2026–2027 · Practice Tests 1–15', recent.slice(20, 35)],
        ['mixed', '2026–2027 · Practice Tests 16–18 · Có phần viết', recent.slice(35)],
        ['original', 'Minh họa và tham khảo 2025', original.slice(2,6)],
        ['original', 'Luyện thêm theo năm học', original.slice(6)],
      ];
      $('exam-list').innerHTML = groups.map(([key, title, exams]) => {
        if (collection !== 'all' && key !== collection) return '';
        const found = exams.filter(a => normalize(`${a.title} ${a.label} ${a.id}`).includes(query));
        return found.length ? block(title, found) : '';
      }).join('') || '<p role="status">Không tìm thấy đề. Hãy thử tên trường hoặc mã đề khác.</p>';
    }
    $('exam-search').oninput = $('collection').onchange = showExams;
    showExams();
  }
}

function cohesionCatalog(list) {
  const rows = [...clueReport(attempt)].filter(([,r]) => r.total);
  $('listing').innerHTML = `<a class="mock-link" href="#/drills">← Luyện theo dạng</a>
    ${rows.length ? `<section class="block"><h2>Kết quả theo loại manh mối</h2><div class="clue-scores">
      ${rows.map(([type,r]) => `<span>${clueNames[type]} <b>${r.correct}/${r.total} đúng</b>
        ${r.correct < r.total && r.next ? `<a class="drill-link" href="#/${r.next.id}">Luyện thêm · ${r.next.title} →</a>` : ''}</span>`).join('')}</div>
      <p class="note">Chỉ tính các đoạn đã nộp trong mục này. Kết quả không ảnh hưởng đến điểm thi thử.</p></section>` : ''}
    ${block('12 đoạn theo chủ đề lớp 9', list)}
    <details class="exam-source"><summary>Cách luyện và nguồn tham khảo</summary>
      <p>Đọc lướt để nắm chủ đề. Thử ghép một cụm, rồi đọc tiếp câu sau: đại từ có đối tượng để thay thế không? Ý tiếp theo có hợp với từ nối không? Cuối cùng đọc lại cả đoạn.</p>
      <p>Đề 011 năm 2025 và 019 năm 2026 có bốn vị trí ghép câu hoặc cụm từ. Các đoạn này được tự biên soạn để luyện, không phải dự báo cấu trúc đề mới.</p>
      <p><a href="https://langgo.edu.vn/de-thi-tieng-anh-vao-10-ha-noi-2026">Phân tích đề Hà Nội 2026</a> · <a href="https://www.cambridgeenglish.org/images/563304-B1-Preliminary-for-Schools-Reading-Part-4.pdf#page=4">Cambridge English · Cách đọc hai phía chỗ trống</a></p></details>`;
}

function sentenceCatalog(list) {
  const errors = sentenceReport(attempt);
  $('listing').innerHTML = `<a class="mock-link" href="#/drills">← Luyện theo dạng</a>
    ${errors.length ? `<section class="block"><h2>Lỗi cần xem lại</h2>
      <p class="note">Chỉ tính phương án em đã chọn trong các bài đã nộp ở mục này. Mở từng nhóm để xem lại câu sai.</p>
      ${errors.map(({tag,examples}, i) => `<details class="exam-source sentence-errors" ${i ? '' : 'open'}>
        <summary>${sentenceErrors[tag]} · ${examples.length} câu</summary><p>${sentenceChecks[tag]}</p>
        <div class="practice-links">${examples.map(({activity, number}) => `<a class="drill-link" href="#/${activity.id}/${number}">Unit ${activity.id.split('-')[1]} · Câu ${number} →</a>`).join('')}</div>
      </details>`).join('')}</section>` : ''}
    ${block('12 bài theo chủ đề lớp 9', list)}
    <details class="exam-source"><summary>Cách luyện và nguồn tham khảo</summary>
      <p>Trước khi đọc A–D, thử tự nói lại ý của câu gốc hoặc ghép từ gợi ý. Ví dụ, <i lang="en">An runs faster than Mai</i> có thể đổi thành <i lang="en">Mai doesn’t run as fast as An</i>. Còn <i lang="en">Mai runs as fast as An</i> lại nói hai người chạy nhanh bằng nhau.</p>
      <p>Đề Hà Nội 011 (2025) và 019 (2026) đều có 2 câu tương đương và 2 câu dựng từ gợi ý. Đây là bài tự soạn, không phải dự báo đề năm tới.</p>
      <p><a href="https://learnenglishteens.britishcouncil.org/exams/grammar-vocabulary-exams/sentence-transformation">British Council · Giữ nghĩa khi đổi câu</a> · <a href="https://www.cambridgeenglish.org/images/168044-b2-first-and-b2-first-for-schools-teaching-tips.pdf#page=7">Cambridge English · Dấu hiệu về thì và số ít, số nhiều</a></p></details>`;
}

function drillLink(type) {
  if (!drillPairs.has(type)) return '';
  const {next, started} = drillPlan(type, attempt, Date.now());
  return next ? `<a class="drill-link" href="#/${next.id}">${started ? 'Tiếp tục' : 'Luyện'} · ${next.label} →</a>` :
    '<a class="drill-link" href="#/drills">Xem các dạng khác →</a>';
}
function reviewTime(timestamp) {
  return new Date(timestamp).toLocaleString('vi-VN', {hour:'2-digit', minute:'2-digit', day:'numeric', month:'numeric'});
}
function drillCatalog() {
  const report = skillReport(tracks.exams, attempt, trainer.timedAttempt, trainer.sheetAttempt);
  const rows = skillPlan(report, attempt, Date.now());
  const first = rows[0];
  if (first.next) $('resume').innerHTML = resumeLink(first.next);
  else $('resume').innerHTML = '<a class="primary" href="#/thi-thu">Thử sức với đề 60 phút →</a>';
  const basis = report.paperCount ? `Dựa trên ${report.paperCount} đề đã nộp đúng bố cục Hà Nội. Câu trống và câu tô nhiều ô tính là sai. Mỗi đề chỉ tính một lần: ưu tiên kết quả thi thử, sau đó chọn bài luyện hoặc phiếu giấy nộp gần nhất.` :
    'Chưa có kết quả đề phù hợp. Em có thể bắt đầu bằng cụm từ trong ngữ cảnh hoặc làm một đề để tìm dạng cần ôn.';
  $('listing').innerHTML = `<div class="guided-links">
    ${guidedTracks.map(id => `<a class="result-row" href="#/${id}"><b>${headings[id][1]} →</b><span>${guides[id].intro}</span></a>`).join('')}
    <a class="result-row" href="#/phrases"><b>Ôn cụm từ →</b><span>Gõ lại từ trí nhớ rồi thử dùng cụm trong ngữ cảnh khác.</span></a></div>
    <section class="block"><h2>${first.next ? 'Gợi ý ôn tập' : 'Kết quả luyện theo dạng'}</h2>
    <p class="note">${basis} Ưu tiên bài đang làm, bài đến hạn ôn rồi đến dạng có tỉ lệ sai cao và nhiều câu trong đề.</p>
    <div class="skill-list">${rows.map(row => {
      const {type, weight, correct, total, blank, multiple, started, dueAt, due, next} = row;
      const status = started ? 'Đang làm' : due ? 'Đến lượt ôn' : dueAt ? `Gợi ý ôn từ ${reviewTime(dueAt)}` : !next ? 'Đã xong cả hai bài' : row === first ? 'Nên bắt đầu' : '';
      return `<section class="skill-tile"><div class="row"><small>${weight}/40 câu · Đề 2025, 2026</small>
        ${status ? `<span class="pill ${due ? 'due' : ''}">${status}</span>` : ''}</div>
        <h3>${types[type][0]}</h3>
        <p class="note">${total ? `Trong các đề: ${correct}/${total} đúng${blank ? ` · ${blank} bỏ trống` : ''}${multiple ? ` · ${multiple} tô nhiều ô` : ''}` : 'Chưa có dữ liệu từ đề'}</p>
        ${drillPairs.get(type).map((a,i) => `<a class="drill-choice" href="#/${a.id}"><span>${i ? 'B' : 'A'}</span>
          <span>${a.title}</span>${badge(a) || '<b aria-hidden="true">→</b>'}</a>`).join('')}</section>`;
    }).join('')}</div></section>
    <details class="exam-source"><summary>Vì sao luyện hai bài khác nhau?</summary>
      <p>Làm lại câu cũ giúp em tìm lỗi. Thử ngữ liệu khác giúp kiểm tra xem em có áp dụng được cách làm hay chỉ nhớ đáp án. Mốc 24 giờ là gợi ý; em có thể chọn bất cứ bài nào.</p>
      <p>Số câu theo dạng dựa trên mã đề 011 (2025) và 019 (2026), không phải dự báo năm tới. <a href="https://vtv.vn/de-thi-va-dap-an-mon-tieng-anh-vao-lop-10-ha-noi-nam-2026-100260530162032529.htm">Phân tích đề 2026 · VTV</a> · <a href="https://pubmed.ncbi.nlm.nih.gov/29733621/">Nghiên cứu về vận dụng kiến thức · Pan &amp; Rickard</a>.</p>
    </details>`;
}

function resumeLink(a) {
  const action = attempt(a).graded ? 'Xem lại' : startedActivity(a) ? 'Tiếp tục' : 'Bắt đầu';
  return `<a class="primary" href="#/${a.id}">${action} · ${a.track === 'exams' ? a.title : a.label} →</a>`;
}
function speechButton(text, label) {
  return `<button class="audio" type="button" data-say="${encodeURIComponent(text)}">▷ ${label}</button>`;
}
document.addEventListener('click', event => {
  const pick = event.target.closest('.phone-choice [data-pick]');
  if (pick) {
    togglePrediction(pick, state);
    save();
    return;
  }
  const compare = event.target.closest('.compare-bar[data-pair] button');
  if (compare) return toggleComparison(compare);
  const button = event.target.closest('[data-say]');
  if (!button) return;
  const warning = () => {
    const row = button.closest('.phone-choice,.phone-retry,.phone-guide');
    if (!row) {
      $('audio-status').textContent = 'Không phát được âm thanh. Hãy bật giọng đọc tiếng Anh trong thiết bị hoặc xem văn bản.';
    } else if (!row.querySelector('.voice-note')) {
      row.insertAdjacentHTML('beforeend', '<p class="note voice-note" role="status">Máy chưa phát được tiếng Anh. Em vẫn có thể làm bài và xem lời giải bằng chữ.</p>');
    }
  };
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return warning();
  $('audio-status').textContent = '';
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(decodeURIComponent(button.dataset.say));
  utterance.lang = 'en-GB';
  utterance.rate = 0.86;
  utterance.onerror = e => { if (!['canceled','interrupted'].includes(e.error)) warning(); };
  speechSynthesis.speak(utterance);
});
function normalize(s) {
  return s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ','d');
}
function exampleSentence(card) {
  return `<p lang="en">${mark(card.line)}</p>${card.note ? `<p>${escapeText(card.note)}</p>` : ''}
    ${speechButton(card.sentence,'Nghe cả câu')}`;
}
function vocabulary(unit) {
  $('listing').innerHTML = `<a class="result-row" href="#/recall"><span><b>Nhớ từ trong câu</b><br>Đọc nghĩa và ví dụ, tự gõ từ còn thiếu trước khi xem mẫu.</span><b>Ôn 5 từ →</b></a>
    <a class="result-row" href="#/phrases"><span><b>Ôn cụm từ vào 10</b><br>Gõ từ trí nhớ, rồi làm trắc nghiệm trong ngữ cảnh mới.</span><b>Mở sổ cụm từ →</b></a>
    <section class="block"><h2>Tra từ</h2>
    <div class="filters"><input id="search" type="search" aria-label="Tra từ" placeholder="Tìm bằng tiếng Anh hoặc tiếng Việt…">
    <select id="filter" aria-label="Chủ đề"><option value="0">Tất cả Unit</option>
      ${units.map((u,i) => `<option value="${i+1}">Unit ${i+1} · ${u.title}</option>`).join('')}</select></div>
    <label class="search-examples"><input type="checkbox" id="in-examples">Tìm cả trong câu ví dụ</label>
    <div id="matches" aria-live="polite"></div><div id="dictionary"></div></section>`;
  $('filter').value = String(unit);
  const defaultResume = $('resume').innerHTML;
  function search() {
    const query = normalize($('search').value.trim());
    const selection = Number($('filter').value);
    $('resume').innerHTML = selection ? resumeLink(tracks.words[selection-1]) : defaultResume;
    let count = 0;
    const includeExamples = $('in-examples').checked;
    $('dictionary').innerHTML = wordExamples.map((list,i) => {
      if (selection && i+1 !== selection) return '';
      const found = list.filter(card => normalize(`${card.entry} ${card.meaning} ${includeExamples ? card.sentence : card.answer}`).includes(query));
      if (!found.length) return '';
      count += found.length;
      return `<section class="word-group"><div class="row"><h3><a href="#/unit-${i+1}">Unit ${i+1} · ${units[i].title}</a></h3>
        ${badge(tracks.words[i])}<a class="pill" href="#/vocab-${i+1}">Luyện ${list.length} từ →</a>
        <a class="pill" href="#/recall/${i+1}">Gõ từ trong câu →</a>
        <a class="pill" href="#/phrases/${i+1}">Luyện ${phraseBank[i].length} cụm →</a></div>
        ${found.map((card,j) => {
          const open = !!query && includeExamples;
          const id = `example-${i}-${j}`;
          return `<div class="word"><b lang="en">${escapeText(card.entry)}</b><span>${card.ipa}</span><span>${escapeText(card.meaning)}</span>
            <div class="word-actions">${speechButton(card.term,'Nghe')}<button class="audio" type="button" data-example aria-expanded="${open}" aria-controls="${id}">Ví dụ</button></div>
            <div id="${id}" class="word-example" ${open?'':'hidden'}>${exampleSentence(card)}</div></div>`;
        }).join('')}</section>`;
    }).join('');
    $('matches').textContent = count ? `${count} mục từ` : 'Không có từ phù hợp. Thử bỏ bộ lọc hoặc tìm từ ngắn hơn.';
  }
  $('dictionary').onclick = event => {
    const button = event.target.closest('[data-example]');
    if (!button) return;
    const example = $(button.getAttribute('aria-controls'));
    example.hidden = !example.hidden;
    button.setAttribute('aria-expanded',String(!example.hidden));
  };
  $('search').oninput = search;
  $('filter').onchange = $('in-examples').onchange = search;
  search();
}

function study() {
  const lesson = item.lesson;
  $('related').innerHTML = '';
  $('study').innerHTML = '';
  if (!lesson) return;
  if (item.id === 'grammar-17') $('related').innerHTML = '<a href="#/pronunciation">Luyện phát âm và trọng âm →</a>';
  if (item.id === 'grammar-18') $('related').innerHTML = '<a href="#/ordering">Xếp câu theo mạch ý →</a>';
  if (item.id === 'grammar-28') $('related').innerHTML = '<a href="#/reading">Đọc tìm dẫn chứng →</a>';
  if (item.id === 'grammar-29' || item.id === 'grammar-30') {
    $('related').innerHTML = '<a href="#/sentences">Luyện câu tương đương và dựng câu →</a>';
  }
  if (lesson.grammar) {
    const n = Number(item.id.split('-')[1]);
    $('related').innerHTML = `<small>Học cùng bài này</small><a href="#/words/${n}">Tra ${words[n-1].length} từ · Unit ${n}</a>
      <a href="#/vocab-${n}">Luyện từ vựng</a><a href="#/recall/${n}">Gõ từ · Unit ${n}</a><a href="#/phrases/${n}">Cụm từ · Unit ${n}</a><a href="#/cap-${n}">Cặp ngữ cảnh · Unit ${n}</a><a href="#/bien-${n}">Biển và tin nhắn · Unit ${n}</a><a href="#/xep-${n}">Xếp câu · Unit ${n}</a><a href="#/dien-${n}">Điền từ · Unit ${n}</a><a href="#/doc-${n}">Luyện đọc · Unit ${n}</a><a href="#/ghep-${n}">Ghép đoạn · Unit ${n}</a><a href="#/cau-${n}">Luyện câu · Unit ${n}</a>${lesson.grammar.map(g => `<a href="#/grammar-${g}">${grammar[g-1].title}</a>`).join('')}`;
  }
  $('study').innerHTML = `${lesson.rule ? `<h2>${lesson.focus}</h2><p>${lesson.rule}</p>
    <div class="example"><p lang="en">${lesson.example}</p>${speechButton(lesson.example, 'Nghe ví dụ')}</div>` : ''}
    ${lesson.trap ? `<p><b>Dễ nhầm · </b>${lesson.trap}</p>` : ''}
    ${lesson.sound ? `<p><b>Phát âm · </b>${lesson.sound}</p>` : ''}
    ${lesson.story ? `<section class="reading"><div class="row"><h3>Nghe và đọc</h3>${speechButton(lesson.story, 'Nghe đoạn văn')}</div>
      <details><summary>Xem bài đọc tiếng Anh</summary><p lang="en">${lesson.story}</p></details></section>` : ''}
    ${lesson.speak ? `<p><b>Luyện nói · </b>${lesson.speak}</p><p><b>Luyện viết · </b>${lesson.write}</p>` : ''}`;
}

function feedback(q, selected, multiple = false) {
  const d = q.detail;
  const correct = q.key === selected;
  const verdict = !q.choices ? 'Câu mẫu' : q.key === '?' ? 'Cùng phân tích · Không tính điểm' :
    correct ? `Đúng · ${q.key}` : `${multiple ? 'Tô nhiều ô' : selected ? 'Bạn chọn ' + selected : 'Bỏ trống'} · Đáp án ${q.key}`;
  const color = !scored(q) ? 'neutral' : correct ? 'right' : 'wrong';
  const line = (label, value) => value ? `<p><b>${label}:</b> ${escapeText(value)}</p>` : '';
  const other = Object.entries(d?.other || {}).filter(([letter]) => letter !== selected)
    .map(([letter, value]) => line(letter, value)).join('');
  return `<div class="feedback ${color}"><strong>${verdict}</strong>
    ${line('Lưu ý về đề', d?.note)}
    ${d?.reference ? line('Đáp án tham khảo', d.reference) : ''}
    <p>${escapeText(q.why)}</p>
    ${q.example ? `<div class="word-example">${exampleSentence(q.example)}</div>` : ''}
    ${q.evidence ? `<p><b>Dẫn chứng:</b> <q lang="en">${escapeText(q.evidence)}</q></p>` : ''}
    ${line('Lỗi', sentenceErrors[d?.traps?.[selected]] || signTraps[d?.signTraps?.[selected]]?.[0])}
    ${line(`Phương án ${selected}`, d?.other?.[selected])}
    ${d?.grammarId ? `<a class="drill-link" href="#/${d.grammarId}">Ôn ${escapeText(d.skill)} →</a>` : ''}
    ${d ? `<details><summary>Phân tích chi tiết · ${d.traps ? 'Các phương án còn lại' : escapeText(d.skill)}</summary>
      ${line('Dịch', d.translation)}${line('Dẫn chứng', d.evidence)}${other}
      ${line('Dễ nhầm', d.trap)}${line('Ghi nhớ', d.remember)}</details>` : ''}</div>`;
}
function renderQuestion(q, index, data, {vocabulary = false, sentence = false, reader = false, pronunciation = false, signs = false, language = false} = {}) {
  const selected = data.answers[index];
  const sign = signs && signParts(q);
  const manual = !scored(q);
  // Only the guided sets offer listening before submission. Never cue a live mock.
  const listen = !!q.models || (pronunciation && data.graded && !manual);
  const note = !q.choices ? 'Tự đối chiếu' : manual ? 'Câu thảo luận · Không tính điểm' : '';
  const pair = sentence ? reviewPair(q, selected, data.graded) : [];
  const choices = sentence ? compareChoices(q.choices, pair) : q.choices?.map(mark);
  const inputs = choices ? choices.map((choice, i) => {
    const letter = choiceLetters(q)[i];
    const color = !data.graded || manual ? '' : q.key === letter ? 'right' : letter === selected ? 'wrong' : '';
    const label = `<label class="${color}${pair.includes(letter) ? ' comparing' : ''}"><input type="radio" name="${index}" value="${letter}" ${selected === letter ? 'checked' : ''} ${data.graded ? 'disabled' : ''}>
      <strong>${letter}</strong><span lang="${vocabulary ? 'vi' : 'en'}">${choice}</span></label>`;
    return listen ? pronunciationChoice(label, q, index, i, data) : label;
  }).join('') : `<textarea name="${index}" maxlength="1200" aria-label="Bài viết câu ${index+1}" rows="3" placeholder="Viết câu trả lời bằng tiếng Anh…">${escapeText(selected || '')}</textarea>`;
  return `<fieldset id="q${index}" ${data.graded && !sentence && !reader && !listen && !vocabulary ? 'disabled' : ''}>
    <legend><b>Câu ${index+1}${note ? ' · '+note : ''}</b><span lang="en">${mark(sign ? sign.ask : q.prompt)}</span></legend>
    ${sign ? signStimulus(sign, data.graded ? q.detail?.highlights : undefined) : ''}
    ${sentence ? comparisonBar(pair) : ''}
    ${vocabulary ? speechButton(q.prompt.split(' /')[0].split(' (')[0], 'Nghe từ') : ''}
    ${inputs}${language && data.graded ? languageReview(q,selected) : ''}${data.graded ? feedback(q, selected, data.multiple) : ''}
  </fieldset>`;
}
function updateProgress() {
  const count = done(item, state);
  const total = item.questions.length;
  $('count').textContent = `${count}/${total} câu đã làm`;
  const progress = document.querySelector('#activity progress');
  progress.max = total;
  progress.value = count;
  item.groups.forEach((group, i) => {
    const button = $('sections').children[i];
    const list = group.questions;
    const attempted = list.filter((q,j) => answered(q, state.answers[group.start+j])).length;
    const correct = list.filter((q,j) => scored(q) && q.key === state.answers[group.start+j]).length;
    const possible = list.filter(scored).length;
    button.querySelector('span').textContent = state.graded ? (possible ? `${correct}/${possible}` : 'Tự xem') : `${attempted}/${list.length}`;
    const option = $('part-picker').options[i];
    option.textContent = `${i+1}. ${group.title} · ${button.querySelector('span').textContent}`;
    option.selected = i === state.part;
    button.classList.toggle('complete', state.graded ? correct === possible : attempted === list.length);
    button.setAttribute('aria-current', i === state.part ? 'step' : 'false');
  });
  $('status').textContent = state.graded ? 'Xem lời giải dưới từng câu.' : missingIndex(item, state.answers) < 0 ?
    'Đã đủ câu bắt buộc. Nộp bài để xem lời giải.' : 'Làm đủ các câu bắt buộc trước khi nộp.';
}
function renderPart(showMissing = false) {
  const i = state.part, group = item.groups[i];
  const multi = item.groups.length > 1;
  const matching = group.type === 'fill';
  const reading = item.reader === group;
  const cloze = isCloze(group);
  const order = orderLayout(group);
  const board = order ? '<div id="order-board"></div>' :
    reading ? '<div id="reader"></div>' :
    matching ? '<div id="gap-board"></div>' :
    cloze ? '<div id="cloze-board"></div>' : '';
  const options = {vocabulary:item.track === 'words', sentence:isSentenceGroup(group),
    pronunciation:isPronunciationGroup(group), signs:group.type === 'signs', language:isLanguageGroup(group)};
  const solution = cloze && state.graded ? completedPassage(group) : '';
  const related = group.tip && activities.get(group.tip[1]);
  const help = !related ? '' : state.graded
    ? `<a class="pill" href="#/${related.id}">Ôn lại · ${related.title} →</a>`
    : `<details class="hint"><summary>Gợi ý cách làm</summary><p>${group.tip[0]}</p></details>`;
  $('lesson').innerHTML = `${multi ? `<small>Phần ${i+1}/${item.groups.length} · Câu ${group.start+1}–${group.start+group.questions.length}</small>` : ''}
    <h2 tabindex="-1">${group.title}</h2><p class="instruction">${group.instruction}</p>
    ${state.graded && group.unit ? `<p class="unit">Ôn lại: ${group.unit}</p>` : ''}
    ${help}
    ${item.track === 'pronunciation' ? `${pronunciationGuide(group)}<p class="note">${state.graded ? 'Dấu ˈ đứng trước âm tiết nhấn chính, ˌ chỉ nhấn phụ. Giọng máy có thể khác mẫu Anh–Anh.' :
      `Với mỗi từ, em có thể bấm ${group.type === 'sound' ? 'kí hiệu âm' : 'âm tiết nhấn chính'} để ghi dự đoán. Bấm lại để bỏ. Chọn nút tròn A–D để trả lời.`}</p>` : ''}
    ${!board && group.passage ? `<div class="passage" lang="en">${mark(group.passage)}</div>` : ''}
    ${solution ? `<details class="solution"><summary>Đọc lại đoạn đã chữa</summary><div lang="en" class="passage">${mark(solution)}</div></details>` : ''}
    ${board || group.questions.map((q,j) => renderQuestion(q,group.start+j,state,options)).join('')}`;
  const changed = () => { save(); updateProgress(); };
  if (order) mountOrdering($('order-board'), group, order, state, changed);
  if (options.signs) mountSignTools($('lesson'), group, state, save);
  if (options.language && !state.graded) mountLanguageChecks($('lesson'),group);
  if (reading) mountReader($('reader'), group, state, save);
  if (matching) mountGapBoard($('gap-board'), group, state, changed);
  if (cloze) mountCloze($('cloze-board'), group, state, changed, item.track === 'cloze', showMissing);
  const active = $('sections').children[i];
  $('sections').scrollLeft = active.offsetLeft - $('sections').offsetLeft;
  $('grade').textContent = state.graded ? 'Làm lại từ đầu' : 'Nộp bài';
  $('previous').hidden = !multi;
  $('previous').disabled = i === 0;
  const last = i === item.groups.length-1;
  $('next').textContent = !last ? 'Phần sau →' : !state.graded ? 'Nộp bài' : item.track === 'drills' ? 'Chọn dạng khác →' : 'Học tiếp →';
  $('result').textContent = '';
  if (state.graded) {
    const {correct,grade} = score(item, state.answers);
    $('result').textContent = `Đúng ${correct}/${item.count} câu tính điểm` + (grade === null ? ' · Tự đối chiếu phần viết' : ` · ${grade}/10 điểm luyện tập`);
    if (item.track === 'exams' && correct < item.count) {
      const weak = errorsByGroup(item, missedQuestions(item, state.answers)).find(g => g.errors.length && drillPairs.has(g.group.type));
      $('result').insertAdjacentHTML('beforeend', `<a class="mock-link" href="#/sua-loi/${item.id}">Tự sửa ${item.count-correct} câu sai →</a>${weak ? drillLink(weak.group.type) : ''}<a class="drill-link" href="#/so-loi">Sổ lỗi sai · Ôn từ nhiều đề →</a>`);
    }
    if (item.track === 'drills') {
      const plan = drillPlan(group.type, attempt, Date.now());
      const when = plan.dueAt ? `<p>${plan.due ? 'Đã đến lượt ôn.' : `Thử ngữ cảnh khác từ ${reviewTime(plan.dueAt)} hoặc luyện ngay.`}</p>` : '';
      $('result').insertAdjacentHTML('beforeend', when + drillLink(group.type));
    }
    $('result').insertAdjacentHTML('beforeend', guideLink(group,item.track));
    $('result').insertAdjacentHTML('beforeend', phrasePractice.resultLink(item, state.answers) + today.backLink(item.id));
    if (item.track === 'words') $('result').insertAdjacentHTML('beforeend',
      `<a class="drill-link" href="#/recall/${item.id.split('-')[1]}">Thử gõ từ trong câu mới →</a>`);
  }
  updateProgress();
}
function renderActivity(activity, reviewNumber) {
  item = activity;
  state = attempt(item);
  const target = Number(reviewNumber) - 1;
  const review = guidedTracks.includes(item.track) && item.track !== 'cohesion' &&
    (state.graded || item.track === 'language') && !!item.questions[target];
  if (review) {
    state.part = item.groups.findLastIndex(g => g.start <= target);
    if (item.reader) state.reader.cursor = target - item.reader.start;
    if (state.cloze) state.cloze.current = target;
  }
  document.title = `${item.title} · Tiếng Anh 9`;
  $('back').textContent = '← ' + names[item.track];
  $('back').href = '#/' + item.track + (item.track === 'words' ? '/' + item.id.split('-')[1] : '');
  $('title').textContent = item.title;
  $('category').textContent = item.label;
  $('meta').textContent = item.track === 'drills' || guidedTracks.includes(item.track) ? `${item.count} câu · Không bấm giờ` :
    item.track === 'exams' ? `${item.questions.length} câu · Gợi ý ${duration(item)} phút` +
    (item.disputed ? ` · ${item.disputed} câu thảo luận không tính điểm` : '') +
    (item.written ? ` · ${item.written} câu viết tự đối chiếu` : '') : '';
  $('sections').hidden = item.groups.length === 1;
  $('part-picker').hidden = item.groups.length <= 2;
  $('part-picker').innerHTML = item.groups.map((_,i) => `<option value="${i}"></option>`).join('');
  $('sections').innerHTML = item.groups.map((s,i) => `<button data-part="${i}">${i+1}. ${s.title} <span></span></button>`).join('');
  study();
  if (item.track === 'pronunciation') $('related').innerHTML = '<a href="#/grammar-17">Quy tắc ngữ âm →</a><a href="#/drills">Luyện dạng khác →</a>';
  else if (guidedTracks.includes(item.track)) $('related').innerHTML = `<a href="#/unit-${item.id.split('-')[1]}">Bài học cùng chủ đề →</a><a href="#/drills">Luyện dạng khác →</a>`;
  if (item.paper) $('related').innerHTML = '<small>Nguồn tài liệu</small><p>Academic English — Thầy Hà</p>';
  renderPart();
  if (review) {
    const field = $('q'+target);
    field.tabIndex = -1;
    field.focus({preventScroll:true});
    (document.querySelector('#cloze-board .gap-nav') || field).scrollIntoView({block:'start'});
  }
}
function go(part, showMissing = false) {
  // A question link is an entry point, not a permanent override of a later
  // section change or the first unanswered question after a partial submission.
  if (guidedTracks.includes(item.track) && location.hash.startsWith(`#/${item.id}/`)) {
    history.replaceState(history.state,'',`#/${item.id}`);
  }
  state.part = part;
  save();
  renderPart(showMissing);
  $('lesson').querySelector('h2').focus({preventScroll:true});
  document.querySelector('article').scrollIntoView();
}
function submit() {
  const missing = missingIndex(item, state.answers);
  const target = missing < 0 ? item.questions.findIndex((q,i) => scored(q) && state.answers[i] !== q.key) : missing;
  state.graded = missing < 0;
  if (state.graded) today.finish(item.id);
  if (item.reader && item.reader.questions[target - item.reader.start]) state.reader.cursor = target - item.reader.start;
  if (state.graded && ['drills','exams'].includes(item.track)) state.submittedAt = Date.now();
  const part = Math.max(0, item.groups.findLastIndex(g => g.start <= target));
  if (isCloze(item.groups[part])) state.cloze.current = Math.max(0,target);
  go(part, missing >= 0);
  if (missing >= 0) {
    const field = $('q'+missing);
    field.insertAdjacentHTML('beforeend', '<p role="alert">Chưa nộp bài. Hãy trả lời câu này trước.</p>');
    field.querySelector('input,textarea').focus();
    field.scrollIntoView({block: 'center'});
  }
}
$('lesson').oninput = ({target}) => {
  if (state.graded) return;
  state.answers[Number(target.name)] = target.value;
  target.closest('fieldset').querySelector('[role=alert]')?.remove();
  save();
  updateProgress();
};
$('sections').onclick = event => {
  const button = event.target.closest('[data-part]');
  if (button) go(Number(button.dataset.part));
};
$('part-picker').onchange = event => go(Number(event.target.value));
$('previous').onclick = () => go(state.part - 1);
$('next').onclick = () => {
  if (state.part < item.groups.length - 1) return go(state.part + 1);
  if (!state.graded) return submit();
  if (item.track === 'drills') { location.hash = '#/drills'; return; }
  const list = tracks[item.track];
  const next = list[list.indexOf(item)+1];
  location.hash = '#/' + (next?.id || item.track);
};
$('grade').onclick = () => {
  if (!state.graded) return submit();
  if (!confirm('Xóa kết quả bài này và làm lại?')) return;
  state = emptyAttempt(item);
  go(0);
};
// Lazy paper scripts inherit the Pages build ID, including on a direct hash link.
const releaseQuery = new URL(document.currentScript.src).search;
const loading = new Map();
function loadPaper(activity) {
  if (loading.has(activity.id)) return loading.get(activity.id);
  const task = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `papers/${activity.id}.js${releaseQuery}`;
    script.onload = () => activity.loaded ? resolve() : reject(new Error(activity.id));
    script.onerror = reject;
    document.head.append(script);
  }).finally(() => loading.delete(activity.id));
  loading.set(activity.id, task);
  return task;
}
async function route() {
  window.speechSynthesis?.cancel();
  $('audio-status').textContent = '';
  const [id, n, source] = location.hash.slice(2).split('/');
  const activity = activities.get(id);
  const training = ['thi-thu','sua-loi','so-loi','in-de','cham-phieu','tien-do','sao-luu'].includes(id);
  const vocabularyMode = id === 'phrases' || id === 'recall';
  const track = vocabularyMode ? 'words' : training ? 'thi-thu' : activity?.track || (Object.hasOwn(tracks,id) ? id : 'course');
  const tab = id === 'today' || guidedTracks.includes(track) ? 'drills' : track;
  document.querySelectorAll('#tabs a').forEach(link => link.setAttribute('aria-current', link.hash === '#/'+tab ? 'page' : 'false'));
  const notice = $('paper-load');
  notice.hidden = true;
  trainer.stop();
  phrasePractice.stop();
  recallPractice.stop();
  $('catalog').hidden = training || vocabularyMode || !!activity;
  $('activity').hidden = true;
  window.scrollTo(0,0);
  if (training || vocabularyMode) {
    $('lesson').replaceChildren();
    if (id === 'recall') return recallPractice.open(n);
    return training ? trainer.open() : phrasePractice.open(n, source);
  }
  if (id === 'today') return today.open();
  if (!activity) return catalog(track, Number.isInteger(+n) && words[n-1] ? +n : 0);
  if (activity.paper && !activity.loaded) {
    const hash = location.hash;
    notice.hidden = false;
    notice.textContent = `Đang tải ${activity.title}…`;
    try { await loadPaper(activity); }
    catch {
      if (hash !== location.hash) return;
      notice.innerHTML = 'Không tải được đề. <button type="button">Thử lại</button> · <a href="#/exams">Về danh sách đề</a>';
      notice.querySelector('button').onclick = route;
      return;
    }
    if (hash !== location.hash) return;
    notice.hidden = true;
  }
  $('activity').hidden = false;
  renderActivity(activity, n);
}
// A paper retaken in another tab must not keep an obsolete notebook session.
window.addEventListener('storage', event => {
  if (event.key === sizeKey || event.key === null) textSize(event.newValue === '1');
  if (event.key === recallPractice.storageKey || event.key === null) {
    recallPractice.refresh();
    if (location.hash.startsWith('#/recall')) route();
  }
  const changed = [...activities.values()].filter(p => event.key === null || p.storageKey === event.key);
  for (const paper of changed) attempts.delete(paper.id);
  if (changed.some(p => p.track === 'exams') && location.hash.startsWith('#/so-loi')) route();
});
window.addEventListener('hashchange', route);
route();
