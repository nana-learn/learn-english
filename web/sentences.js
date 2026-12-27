// The workshop uses the same answer and score storage as other untimed activities.
const sentenceErrors = {
  meaning: 'Đổi nghĩa hoặc sai chủ thể', tense: 'Thì và thời gian',
  agreement: 'Hòa hợp chủ ngữ – động từ', form: 'Dạng từ và cấu trúc',
  link: 'Từ nối, đại từ và giới từ', order: 'Trật tự từ',
};
const sentenceChecks = {
  meaning: 'Ai làm gì? Kiểm tra lại phủ định và chiều so sánh.',
  tense: 'Khoanh mốc thời gian. Việc này đã kết thúc hay còn kéo dài đến nay?',
  agreement: 'Tạm bỏ phần bổ nghĩa. Danh từ nào quyết định cách chia động từ?',
  form: 'Đọc từ đứng trước chỗ khác nhau. Sau nó cần V, to V, V-ing hay một dạng khác?',
  link: 'Hai ý có quan hệ gì? Sau từ nối là cụm từ hay cả mệnh đề?',
  order: 'Tìm chủ ngữ và động từ chính. Đây là lời kể hay câu hỏi trực tiếp?',
};
function isSentenceGroup(group) {
  return group.type === 'equivalent' || group.type === 'cues';
}
function sentenceQuestion([lesson, prompt, ...options]) {
  const grammarId = `grammar-${lesson}`;
  const detail = { grammarId, skill: activities.get(grammarId).title, other: {}, traps: {} };
  const index = options.findIndex(([,tag]) => tag === 'ok');
  options.forEach(([,tag,why], i) => {
    if (i !== index) {
      detail.other[letters[i]] = why;
      detail.traps[letters[i]] = tag;
    }
  });
  return [prompt, options.map(([text]) => text), letters[index], options[index][2], detail];
}
for (const [i, set] of sentenceSets.entries()) {
  const questions = set.items.map(sentenceQuestion);
  const activity = addActivity('sentences', `cau-${i+1}`, set.title, `Unit ${i+1} · ${units[i].title}`, [
    {type: 'equivalent', questions: questions.slice(0,2)},
    {type: 'cues', questions: questions.slice(2)},
  ]);
  activity.focus = set.focus;
}

// Only diagnose the distractor actually chosen in a submitted workshop. A wrong
// subject or changed time can be more informative than the general question type.
function sentenceReport(getAttempt) {
  const errors = new Map();
  for (const activity of tracks.sentences) {
    const data = getAttempt(activity);
    if (!data.graded) continue;
    activity.questions.forEach((q,i) => {
      const tag = q.detail.traps[data.answers[i]];
      if (!tag) return;
      if (!errors.has(tag)) errors.set(tag, {tag, examples:[]});
      errors.get(tag).examples.push({activity, number:i+1});
    });
  }
  return Array.from(errors.values()).sort((a,b) => b.examples.length-a.examples.length);
}

// Align whole words and punctuation by their longest common subsequence. Work
// from the two texts alone, never the answer key. Preserve spacing and contractions.
function sentenceChanges(left, right) {
  const tokens = text => Array.from(text.matchAll(/[\p{L}\p{M}\d]+(?:[’'][\p{L}\p{M}\d]+)*|[^\s]/gu),
    m => ({ text:m[0], start:m.index, changed:true }));
  const a = tokens(left), b = tokens(right);
  const lengths = Array.from({length:a.length+1}, () => new Uint16Array(b.length+1));
  for (let i=a.length-1; i>=0; i--) {
    for (let j=b.length-1; j>=0; j--) {
      lengths[i][j] = a[i].text === b[j].text ? 1 + lengths[i+1][j+1] :
        Math.max(lengths[i+1][j], lengths[i][j+1]);
    }
  }
  let i=0, j=0;
  while (i<a.length && j<b.length) {
    if (a[i].text === b[j].text) {
      a[i].changed = b[j].changed = false;
      i++; j++;
    } else if (lengths[i+1][j] >= lengths[i][j+1]) i++;
    else j++;
  }
  return [a,b].map(line => line.filter(t => t.changed));
}
function highlightSentence(text, changes) {
  let pos = 0, html = '';
  for (const {start, text:word} of changes) {
    html += escapeText(text.slice(pos,start)) + `<mark class="word-change">${escapeText(word)}</mark>`;
    pos = start + word.length;
  }
  return html + escapeText(text.slice(pos));
}
function compareChoices(choices, pair) {
  const html = choices.map(mark);
  if (pair.length === 2) {
    const [left,right] = pair.map(letter => choices[letters.indexOf(letter)]);
    const changes = sentenceChanges(left, right);
    pair.forEach((letter,i) => {
      const index = letters.indexOf(letter);
      html[index] = highlightSentence(choices[index], changes[i]);
    });
  }
  return html;
}

// Only preselect a pair for graded, scorable mistakes, never for a draft or a
// disputed answer. A learner can still compare any two options after submission.
function reviewPair(q, selected, graded) {
  return graded && selected && scored(q) && selected !== q.key ? [selected, q.key] : [];
}
function comparisonStatus(pair) {
  if (pair.length === 2) return `Đang so ${pair.join(' và ')}. Màu vàng đánh dấu chỗ khác nhau, không gợi ý đúng sai.`;
  return pair.length ? 'Chọn thêm một chữ cái để tô phần khác nhau.' : '';
}
function comparisonBar(pair) {
  return `<div class="compare-bar" data-pair="${pair.join('')}"><span>So sánh hai câu</span>${Array.from(letters, letter =>
    `<button type="button" aria-label="So sánh câu ${letter}" aria-pressed="${pair.includes(letter)}">${letter}</button>`).join('')}
    <p role="status" class="note">${comparisonStatus(pair)}</p></div>`;
}
function toggleComparison(button) {
  const bar = button.closest('.compare-bar');
  const letter = button.textContent;
  const previous = bar.dataset.pair;
  const pair = Array.from(previous.includes(letter) ? previous.replace(letter,'') : (previous + letter).slice(-2));
  bar.dataset.pair = pair.join('');
  bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed',String(pair.includes(b.textContent))));
  bar.querySelector('p').textContent = comparisonStatus(pair);
  // Only the option text changes, never the radio buttons or saved answers.
  const spans = Array.from(bar.closest('fieldset').querySelectorAll('label span'));
  const html = compareChoices(spans.map(span => span.textContent), pair);
  spans.forEach((span,i) => {
    span.closest('label').classList.toggle('comparing', pair.includes(letters[i]));
    span.innerHTML = html[i];
  });
}
