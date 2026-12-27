// Pair 1 with 6, 2 with 8, 3 with 5 and 4 with 7. Both rounds use the same
// alternatives, but a different clue changes which expression is appropriate.
const contrastOrder = [2,0,3,1];
function contrastQuestion(row,second,seed) {
  const [topic,bank,first,key,other,otherKey,why] = row;
  const text = second ? other : first;
  const choices = bank.split('|');
  const right = choices[letters.indexOf(second ? otherKey : key)];
  // Stable shuffle: reloading or adding another Unit cannot move saved choices.
  for (let i=choices.length-1;i>0;i--) {
    seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
    const j = Math.floor(seed*(i+1)/4294967296);
    [choices[i],choices[j]] = [choices[j],choices[i]];
  }
  const cue = text.match(/\[([^\]]+)\]/)[1];
  return {topic,cue,prompt:text.replace(`[${cue}]`,cue),choices,key:letters[choices.indexOf(right)],why};
}
for (const [unit,set] of contrastSets.entries()) {
  const markers = [];
  const parts = [[0,1,2,3],contrastOrder].map((pairIds,round) => ({
    type:'language',title:round ? 'Lượt 2 · Đổi ngữ cảnh' : 'Lượt 1 · Đọc tình huống',
    instruction:'Chọn từ, cụm từ hoặc lời đáp phù hợp nhất. Nộp sau cả hai lượt để đối chiếu từng cặp.',
    questions:pairIds.map((pair,i) => {
      const model = contrastQuestion(set.pairs[pair],round, (unit+1)*997+(round*4+i)*139);
      markers.push({topic:model.topic,cue:model.cue,unit:unit+1,peer:round ? pair : 4+contrastOrder.indexOf(pair)});
      return [model.prompt,model.choices,model.key,model.why];
    }),
  }));
  const activity = addActivity('language',`cap-${unit+1}`,set.title,`Unit ${unit+1} · ${units[unit].title}`,parts);
  activity.focus = '8 câu · 4 cặp đối chiếu';
  activity.questions.forEach((q,i) => q.contrast = markers[i]);
}

// Only link questions for which the new pair tests the same distinction.
// Local question numbers are one-based; no link or clue appears in a live mock.
const languageTransfer = {
  '2025-011': {3:[6,2],4:[9,1],5:[9,2],6:[12,4],7:[4,1],8:[8,2],9:[1,1],10:[2,3]},
  '2026-019': {18:[1,4],19:[12,1],20:[1,1],22:[2,1]},
  'hanoi-03': {16:[9,2],19:[9,1],20:[5,1],21:[11,1],22:[2,1]},
};
for (const [id,refs] of Object.entries(languageTransfer)) {
  for (const [number,[unit,pair]] of Object.entries(refs)) {
    activities.get(id).questions[number-1].transfer = `cap-${unit}/${pair}`;
  }
}
function contrastReview(q) {
  if (q.transfer) return `<a class="drill-link" href="#/${q.transfer}">Thử hai ngữ cảnh cùng dạng →</a>`;
  if (!q.contrast) return '';
  const {topic,unit,peer} = q.contrast;
  const other = activities.get(`cap-${unit}`).questions[peer];
  return `<div class="contrast-peer"><b>Đổi ngữ cảnh · Câu ${peer+1}</b>
    <p lang="en">${completedSentence(other,other.key,true)}</p>
    <a class="drill-link" href="#/grammar-${topic}">Ôn ${grammar[topic-1].title} →</a></div>`;
}
function contrastReport(getAttempt) {
  const report = {both:0,one:0,neither:0,review:[]};
  for (const activity of tracks.language) {
    const data = getAttempt(activity);
    if (!data.graded) continue;
    const correct = i => data.answers[i] === activity.questions[i].key;
    for (let i=0;i<4;i++) {
      const {peer,topic} = activity.questions[i].contrast;
      if (correct(i) && correct(peer)) { report.both++; continue; }
      const partial = correct(i) || correct(peer);
      if (partial) report.one++;
      else report.neither++;
      report.review.push({activity,topic,partial,number:(correct(i) ? peer : i)+1});
    }
  }
  return report;
}
function languageCatalog(list) {
  const {both,one,neither,review} = contrastReport(attempt);
  $('listing').innerHTML = `<div class="practice-links"><a class="mock-link" href="#/drills">← Luyện theo dạng</a><a class="mock-link" href="#/phrases">Ôn cụm từ →</a></div>
    ${both+one+neither ? `<section class="block"><h2>Em đã phân biệt được chưa?</h2>
      <div class="clue-scores"><span>Đúng cả cặp <b>${both}</b></span><span>Đúng một câu <b>${one}</b></span><span>Sai cả hai <b>${neither}</b></span></div>
      ${[true,false].map(partial => {
        const rows = review.filter(row => row.partial === partial);
        if (!rows.length) return '';
        return `<details class="exam-source reading-score" ${partial ? 'open' : ''}><summary>${partial ? 'Đã nhầm một ngữ cảnh' : 'Ôn lại từ đầu'} · ${rows.length} cặp</summary>
          ${rows.map(({activity,topic,number}) => `<a class="drill-link" href="#/${activity.id}/${number}">Unit ${activity.id.slice(4)} · ${grammar[topic-1].title} · Câu ${number} →</a>`).join('')}</details>`;
      }).join('')}</section>` : ''}
    ${block('12 bài · Mỗi bài 8 câu',list)}
    <details class="exam-source"><summary>Vì sao luyện theo cặp?</summary>
      <p>Đừng chọn theo từ quen mắt. Ví dụ, <i lang="en">stop doing</i> nghĩa là thôi làm, còn <i lang="en">stop to do</i> là dừng một việc khác để làm việc này. Sau khi nộp, so sánh dấu hiệu gạch chân và tự giải thích điều gì làm đáp án thay đổi.</p>
      <p>Mã 011 năm 2025 và 019 năm 2026 đều có 8 câu ngôn ngữ và giao tiếp. Các cặp do trang tự soạn để luyện, không phải dự báo về cách ra đề. <a href="https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/verbs-followed-ing-or-infinitive-change-meaning">British Council · Khi dạng động từ thay đổi nghĩa</a></p></details>`;
}
