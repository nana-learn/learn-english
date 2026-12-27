// A portable copy, not a localStorage dump. Never enumerate the origin: other
// GitHub Pages projects can share it. A file cannot supply a new storage key.
const backupFormat = 'tieng-anh-9-ha-noi';
const backupLimit = 2 * 1024 * 1024;
function backupKeys() {
  const k = learningKeys;
  return [...Array.from(activities.values(),a => a.storageKey),
    ...mockPapers.flatMap(p => [k.timed+p.id,k.sheet+p.id]),
    k.progress,k.phrases,k.recall,k.notebook,k.today,k.size];
}
function readBackupSource(storage) {
  return new Map(backupKeys().map(key => [key,storage.getItem(key)]));
}
function backupEntries(data) {
  const k = learningKeys;
  return mistakeIndex(tracks.exams,p => data[p.storageKey] || {graded:false},
    p => data[k.timed+p.id],p => sheetResult(p,data[k.sheet+p.id] || blankSheet()));
}
function checkedBackup(data,now) {
  const k = learningKeys, clean = {};
  function requireValid(valid) { if (!valid) throw new Error('Invalid learning data'); }
  const allowed = new Set(backupKeys());
  requireValid(data && typeof data === 'object' && !Array.isArray(data) && Object.keys(data).every(key => allowed.has(key)));
  for (const activity of activities.values()) {
    const key = activity.storageKey;
    if (!Object.hasOwn(data,key)) continue;
    const raw = data[key], saved = restoreAttempt(activity,raw);
    // restoreAttempt returns a fresh, empty attempt on invalid answers.
    requireValid(saved.answers === raw?.answers && saved.graded === raw.graded);
    clean[key] = saved;
  }
  for (const paper of mockPapers) {
    const timed = k.timed+paper.id, sheet = k.sheet+paper.id;
    if (Object.hasOwn(data,timed)) {
      const run = restoreMock(data[timed]);
      requireValid(run && run.ended !== null && run.ended <= 8640000000000000);
      const {started,ended,index,answers,flags,pace} = run;
      clean[timed] = {started,ended,index,answers,flags};
      if (pace) {
        const {minutes,dismissed,spent,first,filledAt} = pace;
        clean[timed].pace = {minutes,dismissed,spent,first,filledAt};
      }
    }
    if (Object.hasOwn(data,sheet)) {
      const saved = restoreSheet(data[sheet]);
      requireValid(JSON.stringify(saved.blocks) === JSON.stringify(data[sheet]?.blocks) && saved.submittedAt === data[sheet].submittedAt);
      clean[sheet] = saved;
    }
  }
  if (Object.hasOwn(data,k.progress)) {
    const raw = data[k.progress];
    requireValid(Array.isArray(raw?.rows) && raw.rows.length <= progressLimit && progressGoals.includes(raw.goal));
    clean[k.progress] = restoreProgress(raw);
    requireValid(clean[k.progress].rows.length === raw.rows.length);
  }
  for (const key of [k.phrases,k.recall,k.notebook]) {
    if (!Object.hasOwn(data,key)) continue;
    const raw = data[key];
    requireValid(raw?.records && typeof raw.records === 'object' && !Array.isArray(raw.records));
    clean[key] = backupBook(key,raw,clean);
  }
  const day = restoreDay(data[k.today],now);
  if (day) clean[k.today] = day;
  if (Object.hasOwn(data,k.size)) {
    requireValid([0,1].includes(data[k.size]));
    clean[k.size] = data[k.size];
  }
  return clean;
}
function backupBook(key,book,data) {
  if (key === learningKeys.phrases) return restorePhraseBook(book);
  if (key === learningKeys.recall) return restoreRecall(book);
  return restoreNotebook(book,backupEntries(data));
}
function savedBackup(source,now) {
  const data = {};
  for (const [key,value] of source) if (value !== null) data[key] = JSON.parse(value);
  return {format:backupFormat,version:1,savedAt:now,data:checkedBackup(data,now)};
}
function previewBackup(storage,file,now) {
  if (file?.format !== backupFormat || file.version !== 1 || !Number.isSafeInteger(file.savedAt) ||
      file.savedAt <= 0 || file.savedAt > 8640000000000000) throw new Error('Unknown backup');
  const k = learningKeys;
  const incoming = checkedBackup(file.data,now);
  const before = readBackupSource(storage);
  const local = savedBackup(before,now).data;
  // Answers, flags, drafts and preferences already on the destination win.
  // Schedules can be combined one card at a time; keep the local session.
  const merged = {...incoming,...local};
  for (const key of [k.phrases,k.recall,k.notebook]) {
    if (!incoming[key]) continue;
    const book = {records:{...incoming[key].records,...local[key]?.records},
      session:local[key]?.session ?? incoming[key].session};
    // The chosen paper may differ on the new device. Never apply an old
    // review date or an in-progress retry to another submission.
    merged[key] = backupBook(key,book,merged);
  }
  if (local[k.progress] && incoming[k.progress]) {
    const history = restoreProgress(local[k.progress]);
    for (const row of incoming[k.progress].rows) addSnapshot(history,row);
    merged[k.progress] = history;
  }
  const changes = new Map();
  for (const key of Object.keys(incoming)) {
    const value = JSON.stringify(merged[key]);
    if (value !== JSON.stringify(local[key])) changes.set(key,value);
  }
  return {before,changes,incoming};
}
function applyBackup(storage,{before,changes}) {
  // Recheck all dependencies, not just writes: a different tab could have
  // started a timed test or changed the source of a notebook entry.
  for (const [key,old] of before) if (storage.getItem(key) !== old) throw new Error('Progress changed');
  const written = [];
  try {
    for (const [key,value] of changes) {
      storage.setItem(key,value);
      written.push(key);
    }
  } catch (error) {
    for (const key of written.reverse()) {
      if (storage.getItem(key) !== changes.get(key)) continue;
      const old = before.get(key);
      if (old === null) storage.removeItem(key);
      else storage.setItem(key,old);
    }
    throw error;
  }
}
function backupSummary(data) {
  const k = learningKeys;
  const lessons = [...activities.values()].filter(a => data[a.storageKey]).length;
  const tests = mockPapers.filter(p => data[k.timed+p.id]).length;
  const sheets = mockPapers.filter(p => data[k.sheet+p.id]).length;
  const reviews = [k.recall,k.phrases,k.notebook].reduce((n,key) => n+Object.keys(data[key]?.records || {}).length,0);
  return `${lessons} bài luyện · ${tests} đề thi thử · ${sheets} phiếu giấy · ${data[k.progress]?.rows.length || 0} lượt trong lịch sử · ${reviews} mục có lịch ôn`;
}
function showBackup(root) {
  document.title = 'Sao lưu tiến độ · Tiếng Anh 9';
  root.innerHTML = `<article class="retry backup"><small>Tiếng Anh 9 · Dữ liệu cá nhân</small>
    <h1>Sao lưu và chuyển máy</h1><p>Trang không đồng bộ giữa các máy. Hãy lưu một bản trước khi đổi máy hoặc xoá dữ liệu trình duyệt.</p>
    <p id="backup-status" role="status"></p>
    <h2>1. Trên máy đang học</h2><p id="backup-counts"></p>
    <button class="primary" id="backup-save" disabled>Tải bản sao JSON</button>
    <p class="note">Tệp có cả câu trả lời, bài viết và điểm. Chỉ giữ ở nơi riêng tư. Trang không gửi tệp lên máy chủ.</p><hr>
    <h2>2. Trên máy mới</h2><p>Chuyển tệp sang máy mới rồi mở lại trang này. Đóng các tab học khác trước khi khôi phục.</p>
    <label for="backup-file">Chọn bản sao để xem trước</label><input id="backup-file" type="file" accept=".json,application/json">
    <p class="note">Giữ bài làm, tuỳ chọn và lịch ôn đã có trên máy. Bổ sung mục còn thiếu, gộp tối đa ${progressLimit} lượt thi gần nhất. Không chuyển bài thi đang chạy.</p>
    <p role="status" id="backup-preview"></p><button id="backup-apply" class="primary" hidden>Khôi phục và tải lại trang</button>
    <a class="mock-link" href="#/today">Hôm nay học gì? →</a></article>`;
  const save = $('backup-save'), input = $('backup-file'), apply = $('backup-apply');
  const status = $('backup-status'), preview = $('backup-preview');
  if (history.state?.restored) {
    status.textContent = 'Đã khôi phục tiến độ. Em có thể tiếp tục học.';
    history.replaceState(null,'');
  }
  const current = () => savedBackup(readBackupSource(localStorage),Date.now());
  try {
    const {data} = current();
    $('backup-counts').textContent = Object.keys(data).length ? backupSummary(data) : 'Chưa có tiến độ trên máy này.';
    save.disabled = !Object.keys(data).length;
  } catch {
    status.textContent = 'Không đọc được tiến độ đã lưu. Kiểm tra quyền lưu dữ liệu rồi tải lại trang.';
    input.disabled = true;
    return;
  }
  save.onclick = () => {
    try {
      const file = new Blob([JSON.stringify(current())],{type:'application/json'});
      if (file.size > backupLimit) throw new Error('File too large');
      const link = document.createElement('a');
      link.href = URL.createObjectURL(file);
      link.download = `tieng-anh-9-${dayKey(Date.now())}.json`;
      root.append(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href),30000);
      status.textContent = 'Kiểm tra tệp JSON trong thư mục tải về trước khi chuyển máy.';
    } catch { status.textContent = 'Không tạo được bản sao. Hãy tải lại trang rồi thử lại.'; }
  };
  input.onchange = async () => {
    apply.hidden = true;
    apply.onclick = null;
    const file = input.files[0];
    if (!file) { preview.textContent = ''; return; }
    if (file.size > backupLimit) { preview.textContent = 'Tệp quá lớn. Chọn bản sao JSON tối đa 2 MB.'; return; }
    preview.textContent = 'Đang kiểm tra…';
    try {
      const value = JSON.parse(await file.text());
      if (!input.isConnected || file !== input.files[0]) return;
      const plan = previewBackup(localStorage,value,Date.now());
      const n = plan.changes.size;
      preview.textContent = `Bản sao ngày ${new Date(value.savedAt).toLocaleString('vi-VN')}: ${backupSummary(plan.incoming)}. ` +
        (n ? `Sẽ cập nhật ${n} mục lưu. Chưa ghi vào máy.` : 'Không có gì cần bổ sung.');
      apply.hidden = !n;
      apply.onclick = () => {
        if (!input.isConnected || file !== input.files[0]) return;
        apply.hidden = true;
        try { applyBackup(localStorage,plan); }
        catch {
          preview.textContent = 'Không thể khôi phục. Kiểm tra dung lượng hoặc thay đổi ở tab khác, rồi chọn lại tệp.';
          input.value = '';
          return;
        }
        // Refresh all cached attempts and session views from the committed copy.
        history.replaceState({restored:true},'');
        location.reload();
      };
    } catch {
      if (file === input.files[0]) preview.textContent = 'Tệp không hợp lệ. Hãy chọn bản sao JSON của Tiếng Anh 9. Chưa ghi vào máy.';
    }
  };
}
