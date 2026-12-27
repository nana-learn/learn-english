const signTraps = {
  role: ['Nhầm người thực hiện', 'Xác định ai gửi, ai nhận và ai phải làm việc được nhắc đến.'],
  action: ['Nhầm việc cần làm', 'Tách lí do viết tin khỏi lời yêu cầu. Chú ý việc nào đã làm xong.'],
  rule: ['Nhầm cấm, bắt buộc và cho phép', 'Phân biệt must, must not và do not have to. Với hình vẽ, xem dấu gạch chéo nằm trên vật nào.'],
  scope: ['Mở rộng hoặc thu hẹp phạm vi', 'Kiểm tra only, all, each, nhóm tuổi và phần nào của dịch vụ được nhắc đến.'],
  condition: ['Bỏ sót điều kiện', 'Đọc cả vế có if, unless hoặc only when. Điều gì phải xảy ra trước?'],
  time: ['Nhầm thời điểm', 'Tách giờ hẹn, giờ bắt đầu, giờ kết thúc và hạn cuối.'],
  change: ['Đảo thông tin cũ và mới', 'Đọc lại from … to, instead of và still. Phần nào thay đổi, phần nào giữ nguyên?'],
  cost: ['Nhầm giá hoặc ưu đãi', 'Xác định thứ được miễn phí. Phân biệt giảm 25% với chỉ phải trả 25%.'],
  added: ['Thêm ý ngoài văn bản', 'Tìm đúng từ hoặc hình làm căn cứ. Nếu không thấy, đừng tự thêm chi tiết.'],
};
function signQuestion({text,ask,evidence,options}, index) {
  const key = options.findIndex(([,tag]) => tag === 'ok');
  const detail = {skill:'Đối chiếu từng phương án', kind:index ? 'message' : 'notice', highlights:evidence, other:{}, signTraps:{}};
  options.forEach(([,tag,why],i) => {
    if (i === key) return;
    detail.other[letters[i]] = why;
    detail.signTraps[letters[i]] = tag;
  });
  return [`${text}\n\n${ask}`, options.map(([option]) => option), letters[key], options[key][2], detail];
}
for (const [i,set] of signSets.entries()) {
  const activity = addActivity('signs', `bien-${i+1}`, set.title, `Unit ${i+1} · ${units[i].title}`, [
    {type:'signs',questions:set.items.map(signQuestion)},
  ]);
  activity.focus = signPictures.has(set.items[0].text) ? 'Đọc biểu tượng · Hiểu tin nhắn' : 'Đọc thông báo · Hiểu tin nhắn';
}

// One-based question numbers in the two local editions and practice paper 03. Keep the original
// question text, answers, scores and storage keys. Evidence is for review only.
const signReviews = [
  ['hanoi-03',35,['main entrance','until noon','side door'],{
    A:'All day không đúng với until noon. Biển nói về cửa chính, không đóng cả nhà thi đấu.',
    C:'Không có giới hạn chỉ dành cho nhân viên.',
    D:'Noon là lúc kết thúc việc đóng cửa chính, không phải giờ phải rời đi.'}],
  ['hanoi-03',36,['still on Friday at four','music sheets instead of the speakers'],{
    A:'Still cho biết không đổi lịch.',
    B:'As well as là mang cả hai, trái với instead of.',
    D:'Nam đã biết hội trường có hệ thống âm thanh.'}],
  ['2025-011',29,['Plastic bags – $0.20','your own bag – FREE'],{
    A:'FREE chỉ áp dụng cho túi mang theo, không phải túi nhựa của cửa hàng.',
    C:'Your own bag là túi khách tự mang, không phải loại túi thứ hai được bán.',
    D:'Giá $0.20 cho thấy khách có thể mua túi nhựa.'}],
  ['2025-011',30,['can’t come to basketball practice','tell the coach for me'],{
    B:'Lịch khám giải thích vì sao Emma vắng mặt, không phải lịch cần đổi.',
    C:'Không có lời hẹn gặp sau buổi tập.',
    D:'Emma không mời bạn cùng đi khám.'}],
  ['2026-019',35,['report any unattended bags','to security staff immediately'],{
    A:'Report là báo tin, không phải tự di chuyển túi.',
    C:'Immediately là ngay lập tức, không phải mang túi về kiểm tra sau.',
    D:'Hành động được yêu cầu là báo cho nhân viên an ninh, không phải mở túi.'}],
  ['2026-019',36,['NOT a public playground','not responsible for injuries or accidents'],{
    A:'Biển không ghi giờ mở cửa.',
    B:'Không có hướng dẫn xin phép để vào.',
    C:'NOT a public playground không đồng nghĩa với việc ai tuân thủ nội quy cũng có thể vào chơi.'}],
];
for (const [id,n,highlights,other] of signReviews) {
  activities.get(id).questions[n-1].detail = {skill:'Đọc đúng thông tin trên biển và tin nhắn',highlights,other};
}

// Imported prompts use either “text + blank line + question” or “question? text”.
// Split only those layouts. Keep any questions inside the message intact.
function signParts(q) {
  const parts = q.prompt.split('\n\n');
  let [text,ask] = parts;
  if (parts.length !== 2) {
    const match = q.prompt.match(/^(What [^?]+\?)\s+(.+)$/s);
    if (!match) return null;
    [,ask,text] = match;
  }
  const kind = q.detail?.kind || (/message|Jo want|Pete doing|George wants|Sam want/i.test(ask) || /^“/.test(text) ? 'message' : 'notice');
  return {text,ask,kind};
}
function signStimulus(source, highlights = []) {
  const {text,kind} = source;
  if (signPictures.has(text)) return signGraphic(text);
  const formatted = kind === 'notice' ? text.replaceAll(' · ','\n') : text;
  let body = escapeText(formatted);
  for (const clue of highlights) {
    const escaped = escapeText(clue);
    body = body.replace(escaped,`<mark>${escaped}</mark>`);
  }
  return `<div lang="en" class="sign-text sign-${kind}">${body}</div>`;
}

// Crossed-out options are scratch marks, never answers. Do not fetch a lazy
// paper just to restore them; its outline already identifies the sign questions.
function restoreEliminations(activity, data, saved) {
  if (!saved) return;
  for (const group of activity.groups.filter(g => g.type === 'signs')) {
    group.questions.forEach((_,j) => {
      const index = group.start+j, value = saved[index];
      if (typeof value !== 'string' || !/^[A-D]{1,3}$/.test(value) || new Set(value).size !== value.length) return;
      const kept = value.replace(data.answers[index] || '', '');
      if (kept) (data.eliminated ??= {})[index] = kept;
    });
  }
}
function setEliminated(data,index,letter,crossOut) {
  if (data.graded || !Number.isInteger(index) || index < 0 || index >= data.answers.length || !/^[A-D]$/.test(letter)) return;
  const previous = data.eliminated?.[index] || '';
  if (crossOut && (previous.includes(letter) || previous.length === 3 || data.answers[index] === letter)) return;
  const next = crossOut ? previous+letter : previous.replace(letter,'');
  if (next) (data.eliminated ??= {})[index] = next;
  else if (data.eliminated) {
    delete data.eliminated[index];
    if (!Object.keys(data.eliminated).length) delete data.eliminated;
  }
}
function mountSignTools(host,group,data,saveProgress) {
  host.querySelectorAll('fieldset').forEach((field,j) => {
    const index = group.start+j, q = group.questions[j];
    const labels = field.querySelectorAll('label');
    if (data.graded) {
      const crossed = data.eliminated?.[index];
      if (!crossed) return;
      const note = document.createElement('p');
      note.className = 'sign-summary';
      note.textContent = `Em đã loại: ${[...crossed].join(', ')}.`;
      if (scored(q) && crossed.includes(q.key)) note.textContent += ` Trong đó có đáp án đúng ${q.key}. Hãy đối chiếu lại với đề.`;
      field.querySelector('.feedback').prepend(note);
      return;
    }
    const tools = document.createElement('div');
    tools.className = 'sign-tools';
    tools.innerHTML = '<button type="button" aria-pressed="false">Che A–D</button><span class="note" role="status"></span>';
    labels[0].before(tools);
    const cover = tools.querySelector('button');
    const rows = Array.from(labels,(label,i) => {
      const row = document.createElement('div');
      row.className = 'sign-option';
      const button = document.createElement('button');
      button.type = 'button';
      button.onclick = () => {
        const letter = letters[i];
        setEliminated(data,index,letter,!data.eliminated?.[index]?.includes(letter));
        refresh();
        saveProgress();
      };
      label.before(row);
      row.append(label,button);
      return row;
    });
    cover.onclick = () => {
      const hide = cover.getAttribute('aria-pressed') === 'false';
      cover.setAttribute('aria-pressed',String(hide));
      cover.textContent = hide ? 'Hiện A–D' : 'Che A–D';
      rows.forEach(row => row.hidden = hide);
    };
    function refresh() {
      const crossed = data.eliminated?.[index] || '';
      const selected = field.querySelector('input:checked')?.value;
      rows.forEach((row,i) => {
        const off = crossed.includes(letters[i]);
        const button = row.querySelector('button');
        row.classList.toggle('crossed',off);
        button.textContent = off ? 'Bỏ gạch' : 'Loại';
        button.setAttribute('aria-label',`${button.textContent} phương án ${letters[i]}`);
        button.setAttribute('aria-pressed',String(off));
        button.disabled = selected === letters[i] || (!off && crossed.length === 3);
      });
      tools.querySelector('span').textContent = crossed.length === 3 && !selected ? 'Còn 1 phương án. Hãy chọn đáp án.' :
        crossed ? `Đã loại: ${[...crossed].join(', ')}` : 'Gạch phương án sai bằng nút Loại.';
    }
    // Let the usual lesson handler save the radio choice after clearing its mark.
    field.oninput = event => {
      setEliminated(data,index,event.target.value,false);
      refresh();
    };
    refresh();
  });
}
function signReport(getAttempt) {
  const errors = new Map();
  for (const activity of tracks.signs) {
    const data = getAttempt(activity);
    if (!data.graded) continue;
    activity.questions.forEach((q,i) => {
      const trap = q.detail.signTraps[data.answers[i]];
      if (!trap) return;
      if (!errors.has(trap)) errors.set(trap,[]);
      errors.get(trap).push({activity, number:i+1});
    });
  }
  return [...errors].sort((a,b) => b[1].length-a[1].length);
}
function signsCatalog(list) {
  const rows = signReport(attempt);
  $('listing').innerHTML = `<a class="mock-link" href="#/drills">← Luyện theo dạng</a>
    ${rows.length ? `<section class="block"><h2>Chi tiết em dễ bỏ sót</h2>
      <p class="note">Chỉ tính phương án em chọn ở các bài đã nộp trong mục này. Các dấu gạch loại trừ không tính điểm.</p>
      ${rows.map(([trap,examples],i) => `<details class="exam-source reading-score" ${i ? '' : 'open'}>
        <summary>${signTraps[trap][0]} · ${examples.length} câu</summary><p>${signTraps[trap][1]}</p>
        <div class="practice-links">${examples.map(({activity,number}) => `<a class="drill-link" href="#/${activity.id}/${number}">Unit ${activity.id.slice(5)} · Câu ${number} →</a>`).join('')}</div></details>`).join('')}</section>` : ''}
    ${block('12 bài · Mỗi bài một biển hoặc thông báo và một tin nhắn',list)}
    <details class="exam-source"><summary>Cách luyện và nguồn tham khảo</summary>
      <p>Che A–D và tự hỏi: ai viết cho ai, cần làm gì, vào lúc nào và có điều kiện gì? Ví dụ, <i lang="en">free with a ticket</i> không có nghĩa là miễn phí cho mọi người. Đọc lại để kiểm tra cả ba phương án em loại.</p>
      <p>Đề 011 (2025) và 019 (2026) của Hà Nội có hai câu đọc văn bản ngắn. Các bài này và hình minh hoạ được tự soạn để luyện, không dự báo dạng đề năm sau.</p>
      <p><a href="https://www.cambridgeenglish.org/images/563301-B1-Preliminary-for-Schools-Reading-Part-1.pdf#page=1">Cambridge English · Đọc thông báo và đối chiếu lựa chọn</a> · <a href="https://learnenglishteens.britishcouncil.org/skills/reading/a2-reading/shopping-signs-notices">British Council · Biển báo khi mua sắm</a></p></details>`;
}
