// Reuse the exam renderer, including passage context and post-check feedback.
// This view owns only short review sessions and dates, never an exam answer.
function createNotebook(root, ready, question) {
  const storageKey = 'learn-english:hanoi:notebook:v1';
  let book, entries, refreshTimer;
  function save() {
    try { localStorage.setItem(storageKey,JSON.stringify(book)); }
    catch { $('storage').hidden = false; }
  }
  function stop() { clearTimeout(refreshTimer); }
  function sync() {
    entries = mistakeIndex(tracks.exams,attempt,trainer.timedAttempt,trainer.sheetAttempt);
    if (!book) {
      try { book = JSON.parse(localStorage.getItem(storageKey)); }
      catch { $('storage').hidden = false; }
    }
    book = restoreNotebook(book,entries);
  }
  function status(now) {
    sync();
    const {due,fresh} = planMistakes(entries,book.records,now);
    return {due:due.length,fresh:fresh.length,active:!!book.session && book.session.index < book.session.items.length};
  }
  function open(session) {
    sync();
    document.title = 'Sổ lỗi sai · Thi vào 10 Hà Nội';
    root.onclick = root.oninput = null;
    if (session && book.session) return showStep();
    showHub();
  }
  function showHub() {
    const active = book.session && book.session.index < book.session.items.length;
    const groups = new Map();
    for (const {group} of entries.values()) groups.set(group.type,group.title);
    const papers = new Set([...entries.values()].map(e => e.paper.id));
    root.innerHTML = `<section class="mock-start"><div><small>Ôn từ đề đã nộp · Hà Nội</small><h1>Sổ lỗi sai</h1>
        <p>Trả lời lại trước khi xem lời giải. Mỗi lượt tối đa ${mistakeBatchSize} câu, không đổi điểm đề gốc.</p>
        <p id="mistake-total">${entries.size} câu sai và trống · ${papers.size} đề</p></div>
      <div class="mock-picker">${!entries.size ? `<p>Chưa có câu cần sửa. Làm một đề rồi quay lại đây.</p>
        <p><a href="#/exams">Chọn đề luyện →</a></p><p><a href="#/thi-thu">Thi thử 60 phút →</a></p>` : active ?
        `<b>Đang ôn câu ${book.session.index+1}/${book.session.items.length}</b>
         <a class="primary" href="#/so-loi/luot">Tiếp tục lượt ôn →</a>
         <button id="mistake-end">Kết thúc lượt này</button><p class="note">Các câu đã kiểm tra vẫn giữ lịch ôn.</p>` :
        `<label for="mistake-filter">Chọn dạng cần ôn</label>
         <select id="mistake-filter"><option value="">Trộn các dạng</option>${[...groups].map(([type,title]) => `<option value="${type}">${title}</option>`).join('')}</select>
         <p id="mistake-plan" class="note" role="status"></p><button class="primary" id="mistake-start"></button>`}</div></section>
      ${entries.size ? '<section class="block"><h2>Lịch ôn theo dạng</h2><div id="mistake-groups"></div></section>' : ''}
      <details class="exam-source"><summary>Câu nào được đưa vào sổ?</summary>
        <p>Sổ lấy câu trắc nghiệm sai hoặc bỏ trống từ các đề đã nộp trong kho ${tracks.exams.length} đề. Không tính câu thảo luận, bài viết hay bài đang làm. Mỗi đề chỉ tính một lần: ưu tiên lần thi thử đã nộp, nếu không có thì lấy bài luyện hoặc phiếu giấy nộp gần nhất. Phiếu tô nhiều ô được tính là sai.</p>
        <p>Ưu tiên câu đến hạn, rồi câu sai chưa ôn và cuối cùng là câu trống. Trộn nhiều dạng và đề nếu có. Sau khi bấm Kiểm tra trong sổ, sai thì gặp lại sau 10 phút; đúng thì ôn sau 1, 3, 7 rồi 14 ngày. Ôn đúng trước hạn không lùi lịch.</p>
        <p>Chỉ kết quả kiểm tra trong sổ mới cập nhật lịch này. Làm lại đề tạo một kết quả mới. Lịch là gợi ý luyện tập, không phải quy định thi. <a href="https://ies.ed.gov/ncee/wwc/PracticeGuide/1">IES · Tự kiểm tra và ôn cách quãng</a></p></details>`;
    if (!entries.size) return;
    if (active) {
      $('mistake-end').onclick = () => {
        if (!confirm('Kết thúc lượt đang ôn? Chỉ lựa chọn chưa kiểm tra sẽ bị bỏ.')) return;
        book.session = null;
        save(); showHub();
      };
    } else {
      $('mistake-filter').onchange = refresh;
      $('mistake-start').onclick = () => {
        const plan = planMistakes(entries,book.records,Date.now(),$('mistake-filter').value);
        book.session = startMistakes(plan.next);
        save();
        if (location.hash === '#/so-loi/luot') route();
        else location.hash = '#/so-loi/luot';
      };
    }
    function refresh() {
      stop();
      const now = Date.now();
      const all = planMistakes(entries,book.records,now);
      if (!active) {
        const type = $('mistake-filter').value;
        const plan = type ? planMistakes(entries,book.records,now,type) : all;
        const early = !plan.due.length && !plan.fresh.length;
        $('mistake-plan').textContent = early ? `Lượt tới: ${reviewTime(book.records[plan.waiting[0].id].due)}` :
          `${plan.due.length} đến hạn · ${plan.fresh.length} chưa ôn · ${plan.waiting.length} đang chờ`;
        $('mistake-start').textContent = `${early ? 'Ôn sớm' : 'Ôn ngay'} · ${plan.next.length} câu →`;
      }
      $('mistake-groups').innerHTML = [...groups].map(([type,title]) => {
        const count = list => list.filter(entry => entry.group.type === type).length;
        const due = count(all.due), fresh = count(all.fresh), waiting = count(all.waiting);
        return `<div class="result-row"><span><b>${title}</b><br>${due} đến hạn · ${fresh} chưa ôn · ${waiting} đang chờ</span>
          ${active ? '' : `<button data-skill="${type}">Chọn dạng này</button>`}</div>`;
      }).join('');
      if (all.waiting.length) refreshTimer = setTimeout(refresh,Math.min(2147483647,book.records[all.waiting[0].id].due-now+100));
    }
    $('mistake-groups').onclick = event => {
      const button = event.target.closest('[data-skill]');
      if (!button) return;
      $('mistake-filter').value = button.dataset.skill;
      refresh();
      $('mistake-start').focus();
      $('mistake-start').scrollIntoView({block:'center'});
    };
    refresh();
  }
  function summary(items) {
    const results = items.map(({id,answer}) => {
      const entry = entries.get(id);
      return {...entry,correct:entry.paper.questions[entry.index].key === answer};
    });
    root.innerHTML = `<article class="retry"><small>Sổ lỗi sai</small><h2>Đúng ${results.filter(r => r.correct).length}/${items.length} câu</h2>
      <p>Điểm đề gốc không thay đổi. Lần sau, thử tự giải thích vì sao phương án cũ không phù hợp.</p>
      ${results.map(({id,paper,group,index,correct}) => `<div class="result-row"><span><b>${correct ? 'Đúng' : 'Chưa đúng'} · ${group.title}</b><br>${paper.title} · Câu ${index+1}</span>
        <span>Ôn lại ${reviewTime(book.records[id].due)}${guideLink(group)}</span></div>`).join('')}
      ${today.backLink('so-loi')}<a class="mock-link" href="#/so-loi">Về sổ lỗi sai →</a></article>`;
  }
  async function showStep() {
    root.onclick = root.oninput = null;
    const {index,items,checked} = book.session;
    if (index === items.length) return summary(items);
    const item = items[index];
    const entry = entries.get(item.id);
    const {paper,group,answer,mode,multiple} = entry;
    const source = mode === 'sheet' ? `Phiếu giấy · Mã ${practiceCode(paper)}` : mode === 'timed' ? 'Thi thử' : 'Luyện đề';
    if (!await ready(paper,'#/so-loi')) return;
    const answers = [];
    answers[entry.index] = item.answer;
    const last = index+1 === items.length;
    root.innerHTML = `<article class="retry"><div class="row"><b>Sổ lỗi sai · ${index+1}/${items.length}</b><a href="#/so-loi">Tạm dừng</a></div>
      <h2>${paper.title} · Câu ${entry.index+1}</h2><p class="note">${source} · Tự trả lời trước khi xem lựa chọn cũ.</p>
      ${question(paper,entry.index,{answers,graded:checked})}
      ${checked ? `<div class="mistake-feedback">Lần làm đề: ${multiple ? 'tô nhiều ô' : answer ? `chọn ${answer}` : 'bỏ trống'} · Ôn lại ${reviewTime(book.records[item.id].due)}
        <div class="practice-links">${guideLink(group)}${drillLink(group.type)}</div></div>` : ''}
      <button class="primary" id="mistake-step" ${item.answer ? '' : 'disabled'}>${!checked ? 'Kiểm tra' : last ? 'Xem tổng kết' : 'Câu tiếp theo →'}</button></article>`;
    root.oninput = ({target}) => {
      if (checked || target.type !== 'radio') return;
      item.answer = target.value;
      $('mistake-step').disabled = false;
      save();
    };
    $('mistake-step').onclick = async () => {
      if (checked) {
        book.session.index++;
        book.session.checked = false;
        if (book.session.index === items.length) today.finish('so-loi');
      } else if (!checkMistake(book,entries,Date.now())) return;
      save();
      await showStep();
      if (root.hidden) return;
      if (checked) window.scrollTo(0,0);
      else root.querySelector('.feedback')?.scrollIntoView({block:'center'});
    };
  }
  window.addEventListener('storage',event => {
    if (event.key !== storageKey && event.key !== null) return;
    book = null;
    if (!root.hidden && location.hash.startsWith('#/so-loi')) route();
  });
  return {open,stop,status};
}
