const orderKinds = {
  open: ['Chọn câu mở đoạn', 'Which topic sentence best opens the paragraph?', 'Tìm câu giới thiệu chủ đề cho cả đoạn, không chỉ một chi tiết.'],
  middle: ['Nối tiếp phần đầu', 'Which sentence best completes the first part of the text?', 'Đọc câu ngay trước ô trống. Cần ví dụ, lời giải thích hay một bước chuyển ý?'],
  end: ['Chọn câu kết', 'Which sentence best ends the paragraph?', 'Kiểm tra câu cuối có khép lại ý chính hoặc sự việc vừa diễn ra không.'],
};
const cardIds = 'abcd';
function displayOrder(code) { return [...code].join(' → '); }
for (const [i,set] of orderSets.entries()) {
  const codes = set.options.split(' ');
  const options = codes.map(code => [...code].join(' – '));
  const prompt = ['Put the sentences in the correct order.', ...set.tiles.map((text,j) => `${cardIds[j]}. ${text}`)].join('\n');
  const order = [prompt,options,letters[codes.indexOf(set.answer)],`Mạch câu: ${displayOrder(set.answer)}. ${set.links.map(link => link[2]).join(' ')}`];
  const single = [orderKinds[set.kind][1], ...set.single];
  const activity = addActivity('ordering', `xep-${i+1}`, set.title, `Unit ${i+1} · ${units[i].title}`, [{
    type:'order', passage:set.passage, questions:set.kind === 'end' ? [order,single] : [single,order],
    clues:{kind:set.kind, hint:set.hint, links:set.links},
  }]);
  activity.focus = `${orderKinds[set.kind][0]} · Xếp 3 câu`;
}

// The question order and the position of the gaps differ between Hanoi papers.
// These anchors point to the existing sentences, not to an answer letter.
activities.get('2025-011').groups.find(g => g.type === 'order').clues = {
  kind:'open', hint:'These non-verbal signals chỉ những dấu hiệu nào? Câu nào chuyển sang một lợi ích khác?',
  links:[['avoid confusion','also builds','Sau khi giải thích lợi ích về hiểu đúng thông điệp, also chuyển sang lợi ích khác.'],
    ['stronger relationships','feel closer','Cảm giác gần gũi hơn giải thích mối quan hệ được củng cố như thế nào.']],
};
activities.get('2026-019').groups.find(g => g.type === 'order').clues = {
  kind:'middle', hint:'Phân biệt hành động cuối trong danh sách với câu tổng kết lợi ích của cả danh sách.',
  links:[['Next','Finally','Next nối với To begin with; Finally nêu việc cuối trong chuỗi.'],
    ['build good habits','these simple actions','These simple actions gom các việc đã nêu để kết luận về lợi ích.']],
};

// Adapt the printed A–D options without changing their order or the saved keys.
// Older papers put the lead-in after the instruction in question one. Newer
// papers have a shared passage with two explicitly numbered insertion points.
function orderLayout(group) {
  if (group.type !== 'order' || group.questions.length !== 2) return null;
  const slot = group.questions.findIndex(q => q.choices?.every(c => /^[a-d](?:\s*[-–]\s*[a-d]){2,3}$/.test(c)));
  if (slot < 0) return null;
  const question = group.questions[slot];
  const lines = question.prompt.split('\n').slice(1);
  const codes = question.choices.map(c => c.replace(/[\s–-]/g,''));
  const ids = cardIds.slice(0,lines.length);
  if (lines.length < 3 || lines.length > 4 || lines.some((line,i) => !line.startsWith(`${ids[i]}. `)) ||
      codes.some(code => [...code].sort().join('') !== ids) || new Set(codes).size !== codes.length) return null;
  const tiles = lines.map(line => line.slice(3).trim());
  let frame;
  if (group.passage && /\(\d+\)\s*___/.test(group.passage)) {
    const parts = gapSegments(group);
    if (parts.length !== 5 || parts[1] !== group.start || parts[3] !== group.start+1) return null;
    // The inserted sentences already include their punctuation.
    frame = [parts[0],parts[2],parts[4]].map(text => text.trim().replace(/^\.\s*/,''));
  } else {
    const header = group.questions[0].prompt.split('\n')[0];
    const lead = group.passage || header.match(/(?:logical text|following text)\. (.+)$/)?.[1];
    if (!lead) return null;
    frame = [lead.replace(/\s*___\.?\s*$/,'').trim(),'',''];
  }
  return {sequence:group.start+slot, ids, tiles, codes, frame,
    kind:slot === 0 ? 'end' : frame[0] ? 'middle' : 'open'};
}

function validOrderDraft(code, ids) {
  return typeof code === 'string' && code.length > 0 && code.length <= ids.length &&
    new Set(code).size === code.length && [...code].every(id => ids.includes(id));
}
function restoreOrderDraft(activity, data, draft) {
  if (data.graded || !draft || !Number.isInteger(draft.index) || data.answers[draft.index] !== null) return;
  const group = activity.groups.find(g => g.type === 'order' && g.questions[draft.index-g.start]);
  if (!group || !validOrderDraft(draft.code, cardIds)) return;
  // The catalog can restore drafts before a deferred paper has been fetched.
  if (group.questions[0].choices) {
    const layout = orderLayout(group);
    if (!layout || layout.sequence !== draft.index || !validOrderDraft(draft.code,layout.ids) || layout.codes.includes(draft.code)) return;
  }
  data.orderDraft = {index:draft.index,code:draft.code};
}
function chosenOrder(layout, data) {
  const letter = data.answers[layout.sequence];
  if (letter) return layout.codes[letters.indexOf(letter)];
  const draft = data.orderDraft;
  return !data.graded && draft?.index === layout.sequence && validOrderDraft(draft.code,layout.ids) ? draft.code : '';
}
function setOrder(layout, data, code) {
  if (data.graded || (code !== '' && !validOrderDraft(code,layout.ids))) return;
  const index = layout.sequence;
  const option = letters[layout.codes.indexOf(code)];
  data.answers[index] = option || null;
  if (code && !option) data.orderDraft = {index,code};
  else delete data.orderDraft;
}

// Keep the fixed text between the two gaps. Only use the answer key for a
// submitted review, and do not resolve a disputed slot even then.
function orderedPieces(group, layout, data, solution) {
  const pieces = [];
  layout.frame.forEach((text,i) => {
    if (text) pieces.push({text});
    if (i === 2) return;
    const index = group.start+i, q = group.questions[i];
    const corrected = solution && data.graded;
    const letter = corrected ? q.key : data.answers[index];
    if (letter === '?') {
      pieces.push({text:`(${index+1}) ?`, gap:true});
    } else if (index === layout.sequence) {
      const code = corrected ? layout.codes[letters.indexOf(letter)] : chosenOrder(layout,data);
      for (const id of code) pieces.push({id,text:layout.tiles[layout.ids.indexOf(id)]});
      if (code.length < layout.ids.length) pieces.push({text:`(${index+1}) ___`,gap:true});
    } else if (letter) pieces.push({id:letter,text:q.choices[letters.indexOf(letter)]});
    else pieces.push({text:`(${index+1}) ___`,gap:true});
  });
  return pieces;
}
function orderText(text, clues) {
  let html = escapeText(text);
  if (clues) for (const [from,to] of clues.links) {
    for (const word of [from,to]) {
      const safe = escapeText(word);
      html = html.replace(safe,`<mark>${safe}</mark>`);
    }
  }
  return html;
}
function orderParagraph(group, layout, data, solution, hints) {
  return orderedPieces(group,layout,data,solution).map(({text,id,gap}) => {
    if (gap) return `<b class="order-gap">${text}</b>`;
    if (!id) return escapeText(text);
    return `<span class="order-insert"><b>${id}</b> ${orderText(text,hints && group.clues)}</span>`;
  }).join(' ');
}
function brokenLinks(group, layout, data) {
  if (!data.graded || !group.clues) return [];
  const code = chosenOrder(layout,data);
  const key = group.questions[layout.sequence-group.start].key;
  if (!code || key === '?') return [];
  const correct = layout.codes[letters.indexOf(key)];
  return group.clues.links.map(([from,to],i) => ({from,to,first:correct[i],second:correct[i+1],
    reversed:code.indexOf(correct[i]) > code.indexOf(correct[i+1])}));
}
function orderReport(getAttempt) {
  const rows = new Map(Object.keys(orderKinds).map(kind => [kind,{kind,count:0,correct:0,errors:[]} ]));
  for (const activity of tracks.ordering) {
    const group = activity.groups[0], data = getAttempt(activity);
    const row = rows.get(group.clues.kind);
    if (!data.graded) { row.next ??= activity; continue; }
    const layout = orderLayout(group);
    row.count += 2;
    activity.questions.forEach((q,i) => {
      if (data.answers[i] === q.key) row.correct++;
      else row.errors.push({activity,number:i+1,sequence:layout.sequence === i});
    });
  }
  return [...rows.values()].filter(row => row.count).sort((a,b) => a.correct/a.count-b.correct/b.count);
}
function orderCatalog(list) {
  const rows = orderReport(attempt);
  $('listing').innerHTML = `<a class="mock-link" href="#/drills">← Luyện theo dạng</a>
    ${rows.length ? `<section class="block"><h2>Ôn theo cách hỏi</h2><p class="note">Chỉ tính hai câu A–D trong mỗi bài đã nộp ở mục này. Mở từng nhóm để xem lại chỗ sai.</p>
      ${rows.map(({kind,count,correct,errors,next}) => `<details class="exam-source reading-score" ${errors.length ? 'open' : ''}>
        <summary>${orderKinds[kind][0]} và xếp câu · ${correct}/${count} đúng</summary><p>${orderKinds[kind][2]}</p>
        <div class="practice-links">${errors.map(({activity,number,sequence}) => `<a class="drill-link" href="#/${activity.id}/${number}">${activity.label.split(' · ')[0]} · ${sequence ? 'Xếp câu' : 'Chọn câu'} →</a>`).join('')}
          ${errors.length && next ? `<a class="drill-link" href="#/${next.id}">Luyện thêm · ${next.title} →</a>` : ''}</div></details>`).join('')}</section>` : ''}
    ${block('12 đoạn theo chủ đề lớp 9',list)}
    <details class="exam-source"><summary>Cách luyện và nguồn tham khảo</summary>
      <p>Mã 011 năm 2025 hỏi câu mở đoạn rồi yêu cầu xếp ba câu. Mã 019 năm 2026 hỏi câu hoàn thành phần đầu rồi xếp phần sau. Một số đề luyện lại yêu cầu xếp trước, chọn câu kết sau. Đây là ví dụ đã gặp, không phải dự báo.</p>
      <p>Tìm từ chỉ thời gian, từ nối và từ quy chiếu. Ví dụ, nếu có <i lang="en">these tickets</i>, tìm câu giới thiệu những chiếc vé. Sau khi xếp, đọc cả câu trước và sau chỗ trống.</p>
      <p><a href="https://learnenglishteens.britishcouncil.org/exams/reading-exams/put-paragraphs-correct-order">British Council · Dấu hiệu liên kết</a> · <a href="https://www.cambridgeenglish.org/images/168044-b2-first-and-b2-first-for-schools-teaching-tips.pdf#page=9">Cambridge English · Từ quy chiếu</a></p></details>`;
}

function mountOrdering(host, group, layout, data, changed) {
  const {sequence,tiles,ids} = layout;
  const graded = data.graded;
  let solved = graded, hints = graded;
  const questions = group.questions.map((q,i) => {
    const index = group.start+i;
    const prompt = index === sequence ? `Put the sentences in order for gap (${index+1}).` : orderKinds[layout.kind][1];
    return renderQuestion({...q,prompt},index,data);
  });
  const original = layout.frame.map((text,i) => `${escapeText(text)}${i < 2 ? ` <b>(${group.start+i+1}) ___</b> ` : ''}`).join('');
  host.innerHTML = `${graded ? '' : `<div class="passage" lang="en">${original}</div>`}
    <div class="order-tools">${group.clues ? '<button type="button" data-cues>Manh mối</button>' : ''}
      ${graded ? '<button type="button" data-compare></button>' : ''}</div>
    ${group.clues ? '<p class="gap-hint" hidden></p>' : ''}
    <section class="order-preview" tabindex="-1"><b></b><div class="passage" lang="en"></div>
      <div class="order-tools">${group.questions.map((_,i) => `<button type="button" data-return="${i}">${graded ? 'Lời giải' : 'Sửa'} câu ${group.start+i+1}</button>`).join('')}</div></section>
    ${graded && group.questions.some(q => !scored(q)) ? '<p class="note">Dấu ? là phần thảo luận, không tính điểm.</p>' : ''}
    ${questions.join('')}`;
  const preview = host.querySelector('.order-preview');
  if (!graded) host.append(preview);
  const field = host.querySelectorAll('fieldset')[sequence-group.start];
  field.classList.add('order-question');
  const panel = document.createElement('div');
  panel.className = 'order-panel';
  panel.innerHTML = `${graded ? '' : '<p class="note">Bấm từng thẻ theo thứ tự em muốn. Bấm lại để bỏ thẻ. Thứ tự khớp A–D sẽ tự chọn đáp án; thay đổi thẻ sẽ cập nhật hoặc bỏ đáp án đó.</p>'}
    <div class="order-tiles">${tiles.map((_,i) => `<button type="button" data-card="${ids[i]}"><b>${ids[i]}</b><span lang="en"></span><strong></strong></button>`).join('')}</div>
    <div class="order-tools">${graded ? '' : '<button type="button" data-undo>Bỏ thẻ cuối</button><button type="button" data-clear>Xếp lại</button>'}
      <button type="button" data-preview>Đọc cả đoạn ${graded ? '↑' : '↓'}</button></div><p class="order-status" role="status"></p>`;
  field.querySelector('legend').after(panel);
  const cards = panel.querySelectorAll('[data-card]');
  const inputs = field.querySelectorAll('input');
  const clueButton = host.querySelector('[data-cues]');
  const compare = host.querySelector('[data-compare]');
  const undo = panel.querySelector('[data-undo]');
  const clear = panel.querySelector('[data-clear]');
  if (graded) {
    // Keep the radios locked, but leave the link back to the paragraph usable.
    field.disabled = false;
    for (const card of cards) card.disabled = true;
    const links = brokenLinks(group,layout,data);
    if (links.length) field.querySelector('.feedback').insertAdjacentHTML('beforeend',`<ol class="order-links">${links.map(link =>
      `<li><span lang="en">${escapeText(link.from)} → ${escapeText(link.to)}</span>${link.reversed ? ` · Em đã đặt ${link.second} trước ${link.first}.` : ''}</li>`).join('')}</ol>`);
  }
  function refresh() {
    const code = chosenOrder(layout,data);
    const letter = data.answers[sequence];
    if (compare) compare.textContent = solved ? 'Xem bài em xếp' : 'Xem đoạn đã chữa';
    if (clueButton) {
      clueButton.setAttribute('aria-pressed',String(hints));
      const hint = host.querySelector('.gap-hint');
      hint.hidden = !hints;
      hint.textContent = hints ? group.clues.hint : '';
    }
    cards.forEach((button,i) => {
      const pos = code.indexOf(ids[i]);
      button.setAttribute('aria-pressed',String(pos !== -1));
      button.querySelector('span').innerHTML = orderText(tiles[i],hints && group.clues);
      button.querySelector('strong').textContent = pos < 0 ? '' : `${pos+1}`;
    });
    inputs.forEach(input => input.checked = input.value === letter);
    if (!graded) undo.disabled = clear.disabled = !code;
    const status = letter ? `Phương án ${letter}` : code.length === tiles.length ? 'Không có trong A–D. Hãy thử thứ tự khác.' : 'Chưa chọn A–D';
    panel.querySelector('.order-status').textContent = `Em xếp: ${displayOrder(code) || '—'} · ${status}`;
    preview.querySelector('b').textContent = solved ? 'Đoạn đã chữa' : 'Đoạn em xếp';
    preview.querySelector('.passage').innerHTML = orderParagraph(group,layout,data,solved,hints);
  }
  function update(code) {
    setOrder(layout,data,code);
    if (data.answers[sequence]) field.querySelector('[role=alert]')?.remove();
    refresh();
    changed();
  }
  host.oninput = event => {
    if (graded) return;
    event.stopPropagation();
    const index = Number(event.target.name);
    data.answers[index] = event.target.value;
    if (index === sequence) delete data.orderDraft;
    event.target.closest('fieldset').querySelector('[role=alert]')?.remove();
    refresh();
    changed();
  };
  host.onclick = event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button === compare) solved = !solved;
    else if (button === clueButton) hints = !hints;
    else if (button.hasAttribute('data-preview')) {
      preview.focus({preventScroll:true});
      return preview.scrollIntoView({block:'center'});
    } else if (button.hasAttribute('data-return')) {
      const target = host.querySelectorAll('fieldset')[Number(button.dataset.return)];
      const destination = graded ? target.querySelector('.feedback') : target;
      destination.tabIndex = -1;
      destination.focus({preventScroll:true});
      return destination.scrollIntoView({block:'start'});
    } else if (!graded) {
      const code = chosenOrder(layout,data);
      const {card} = button.dataset;
      if (button === undo) return update(code.slice(0,-1));
      if (button === clear) return update('');
      if (card) return update(code.includes(card) ? code.replace(card,'') : code+card);
    }
    refresh();
  };
  refresh();
}
