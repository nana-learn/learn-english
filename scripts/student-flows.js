// Executed only by scripts/check-browser.mjs. Use the site as a student would;
// do not reach into answer keys, mutate saved attempts or stub paper downloads.
const frame = document.createElement('iframe');
frame.width = 350;
frame.height = 820;
let step = 'startup';
const errors = [];
const doc = () => frame.contentDocument;
const find = selector => doc().querySelector(selector);
const count = selector => doc().querySelectorAll(selector).length;
function check(condition,message) {
  if (!condition) throw new Error(`${step}: ${message}`);
}
function click(selector) {
  const button = find(selector);
  check(button && !button.disabled && button.getClientRects().length, `Cannot click ${selector}`);
  button.click();
}
function type(selector,value) {
  const field = find(selector);
  check(field,`Missing ${selector}`);
  field.value = value;
  field.dispatchEvent(new Event('input',{bubbles:true}));
}
async function waitFor(test,description) {
  const limit = performance.now()+5000;
  while (!test()) {
    check(!errors.length,errors.join('; '));
    check(performance.now()<limit,`Timeout: ${description}`);
    await new Promise(resolve=>setTimeout(resolve,20));
  }
}
function layout() {
  check(!errors.length,errors.join('; '));
  check(doc().documentElement.scrollWidth <= frame.contentWindow.innerWidth,'Horizontal overflow');
}
async function load(reload = false) {
  const loaded = new Promise(resolve => frame.addEventListener('load',resolve,{once:true}));
  if (reload) frame.contentWindow.location.reload();
  else {
    frame.src = '/learn-english/#/course';
    document.body.append(frame);
  }
  await loaded;
  const page = frame.contentWindow;
  page.confirm = () => true;
  page.addEventListener('error',event => errors.push(event.message));
  page.addEventListener('unhandledrejection',event => errors.push(String(event.reason)));
}
async function go(path) {
  step = path;
  const page = frame.contentWindow;
  const changed = new Promise(resolve => page.addEventListener('hashchange',resolve,{once:true}));
  page.location.hash = '#/'+path;
  await changed;
  layout();
}
function noFeedback() {
  check(!find('#lesson .feedback,#trainer .feedback,#trainer .mock-result'),'Answers leaked before submission');
}
async function studentFlows() {
  await load();
  check(count('#listing .card') === 16,'Course did not initialise');
  frame.width = 320;
  click('#large-text');
  await go('hanoi-03');
  check(find('#part-picker').options.length === 11,'Mobile question section picker');
  const picker = find('#part-picker');
  picker.value = '3'; picker.dispatchEvent(new Event('change'));
  check(find('#reader') && !find('#reader .feedback'),'Reader section navigation');
  click('#jump-lesson');
  check(doc().activeElement === find('#lesson h2'),'Jump to question lost keyboard focus');
  layout();
  await load(true);
  check(find('#large-text').getAttribute('aria-pressed') === 'true','Lost text size on reload');
  check(find('#part-picker').value === '3','Lost selected section');
  click('#large-text');
  frame.width = 350;
  await go('today');
  click('[data-budget="10"]');
  const first = find('.today-next').hash;
  await load(true);
  check(find('.today-next').hash === first,'Lost the daily plan');
  await go('words');
  check(count('.word-example') === 266,'Missing glossary examples');
  type('#search','shape the clay');
  check(!find('.word-example'),'Example search should be optional');
  click('#in-examples');
  check(find('.word-example:not([hidden]) u').textContent === 'artisan','Wrong example after filtering');
  click('[data-example]');
  check(find('.word-example').hidden,'Example did not collapse');
  await go('recall/1'); click('#recall-start');
  await waitFor(()=>find('#recall-entry'),'word recall session');
  check(!find('#recall-page .audio,#recall-page .feedback'),'Word leaked before recall');
  type('#recall-entry','ARTISAN');
  await load(true);
  check(find('#recall-entry').value === 'ARTISAN','Recall draft lost');
  click('#recall-submit');
  check(find('#recall-page .feedback.right .word-example u').textContent === 'artisan','Wrong recall target');
  click('#recall-submit'); click('#recall-skip');
  check(find('#recall-page .feedback.wrong'),'Skipped word not marked for review');
  layout();
  await go('drills');
  check(count('.skill-tile') === 11,'Missing Hanoi skill');
  for (const id of ['language','ordering','reading','pronunciation','cloze','cohesion','sentences','signs']) {
    await go(id);
    check(count('#listing .card') === 12,'Missing Unit sets');
  }
  await go('cap-3');
  click('#q0 [data-cue]'); click('#q0 [data-try=B]');
  check(find('#q0 u') && !find('#q0 :checked'),'Preview must not answer');
  await go('ghep-1');
  click('fieldset:not([hidden]) input[value=B]'); click('[data-action=next]');
  click('fieldset:not([hidden]) input[value=A]'); click('.gap-slot[data-slot="0"]');
  click('fieldset:not([hidden]) input[value=A]');
  check(find('#q1 input:checked').value === 'B','Matching swap failed');
  await go('doc-1');
  click('[data-line="2"]'); click('[data-line="3"]');
  check(count('.read-line.chosen') === 2 && !find('#lesson :checked'),'Evidence changed an answer');
  await go('am-1');
  click('#q0 [data-pick="0"]');
  check(!find('#lesson :checked') && !find('.phone-answer'),'Prediction was graded');
  await go('cau-1');
  click('#q0 .compare-bar button:first-of-type'); click('#q0 .compare-bar button:nth-of-type(2)');
  check(find('#q0 mark').textContent === 'not' && !find('#q0 :checked'),'Word comparison failed');
  await go('dien-1');
  type('#guess-word','<guess> & note');
  check(find('.cloze-context b').textContent === '<guess> & note','Prediction not treated as text');
  click('#grade'); noFeedback();
  check(doc().activeElement.name === '0','Missing question was not focused');
  await go('bien-4');
  check(find('.sign-graphic svg title').textContent.includes('camera'),'Missing image text');
  click('#q0 .sign-option button');
  check(!find('#q0 :checked'),'Elimination became an answer');
  await go('xep-1');
  click('#q0 input[value=B]'); click('[data-card=b]'); click('[data-card=c]');
  await load(true);
  check(count('[data-card][aria-pressed=true]') === 2,'Card draft was lost');
  click('[data-card=a]'); click('#grade');
  check(find('#result').textContent.includes('2/2') && !find('#lesson input:enabled'),'Ordering grade or lock failed');
  layout();
  await go('exams');
  check(find('.admissions summary').textContent.includes('2027–2028'),'Missing Hanoi admissions reference');
  click('.admissions summary');
  check(find('.admissions').textContent.includes('quy ước thi thử'),'Practice format not distinguished from the announcement');
  layout();
  await go('in-de/hn26-03/phieu');
  check(count('.bubble-row') === 40,'Missing sheet positions');
  check(!doc().querySelector('script[src*="papers/"]'),'A catalog downloaded paper content');
  await go('in-de/hanoi-03');
  check(count('[data-number]') === 40 && count('[data-answer]') === 40,'Practice 03 booklet and sheet');
  await go('cham-phieu/103');
  type('#column-0','XXXXXXXXXX');
  check(find('#grade-sheet').disabled,'Partial sheet can be graded');
  for (let i=1;i<4;i++) type('#column-'+i,'ABCDABCDAB');
  click('#grade-sheet');
  await waitFor(()=>find('#sheet-question .feedback'),'load paper after grading');
  check(count('.sheet-results button') === 40 && find('#sheet-question .feedback').textContent.includes('Tô nhiều ô'),'Multiple marks were not identified');
  await go('so-loi'); click('#mistake-start');
  await waitFor(()=>find('#mistake-step'),'start notebook');
  noFeedback(); click('#trainer input[value=A]'); click('#mistake-step');
  await waitFor(()=>find('#trainer .feedback'),'notebook feedback');
  check(!find('#trainer input:enabled'),'Notebook answer not locked');
  frame.width = 1150;
  await go('thi-thu');
  check(find('#mock-select').options.length === 11,'Wrong mock catalog');
  click('#mock-start');
  await waitFor(()=>find('#mock-clock'),'mock startup');
  click('#trainer input[value=A]'); click('[data-flag]');
  await load(true);
  await waitFor(()=>find('#mock-clock'),'mock resume');
  check(find('#trainer input:checked').value === 'A' && count('.flagged') === 1,'Lost mock state');
  await go('so-loi');
  check(find('#mock-clock') && !find('#mistake-step'),'Notebook interrupted the mock');
  await go('tien-do');
  check(find('#mock-clock') && !find('#progress-view'),'History interrupted a mock');
  await go('sao-luu');
  check(find('#mock-clock') && !find('#backup-file'),'Backup interrupted a mock');
  await go('sua-loi/hanoi-02/sao');
  check(find('#mock-clock') && !find('#retry-step'),'Starred route revealed questions during the mock');
  click('#answer-sheet [data-jump="14"]');
  click('#skip-content');
  check(find('#mock-question').getBoundingClientRect().top >= find('.mock-bar').getBoundingClientRect().bottom-1,'Clock obscured the focused question');
  check(!find('#trainer .language-try,#trainer .hint,#trainer .feedback'),'Hints during a mock');
  const clock = frame.contentWindow.Date.now;
  frame.contentWindow.Date.now = () => clock()+3601000;
  click('#trainer input[value=B]');
  await waitFor(()=>find('.mock-result'),'automatic submission');
  check(find('.mock-result').textContent.includes('39 trống'),'Late answer counted');
  check(count('.pace-row') === 11,'Timing review missing');
  check(find('.starred-review').textContent.includes('1 đúng'),'Starred correct answer missing');
  await go('sua-loi/hanoi-02/sao');
  await waitFor(()=>find('#retry-step'),'starred review');
  check(!find('#trainer .feedback,#trainer :checked'),'Starred answer revealed before retry');
  click('#trainer input[value=A]'); click('#retry-step');
  check(find('.feedback.right'),'Starred retry grading failed');
  click('#retry-step');
  check(find('#trainer').textContent.includes('Đúng cả hai lượt: 1'),'Starred summary missing');
  await go('tien-do');
  check(count('[data-run]') === 1,'Mock recorded twice or paper score included');
  const goal = find('#progress-goal');
  goal.value = '8'; goal.dispatchEvent(new Event('change'));
  check(find('.goal-note').textContent.includes('31 câu'),'Incorrect target gap');
  await go('thi-thu');
  find('#mock-select').value = 'hanoi-02'; click('#mock-start');
  await waitFor(()=>find('#mock-clock'),'retake');
  click('#trainer input[value=A]'); click('#answer-sheet [data-jump="1"]');
  click('#trainer input[value=C]'); click('#trainer [data-submit]');
  await waitFor(()=>find('.mock-result'),'retake submission');
  frame.width = 350;
  await go('tien-do/hanoi-02');
  await load(true);
  check(count('[data-run]') === 2 && count('.progress-skill') === 11,'History lost a retake');
  check(find('#progress-goal').value === '8' && find('.progress-detail').textContent.includes('+0.25 điểm'),'Retake comparison');
  click('[data-run="1"]');
  check(!find('.progress-detail [href*="thi-thu/"]'),'Older summary links to a different attempt');
  frame.width = 320;
  await go('sao-luu');
  check(find('#backup-counts').textContent.includes('2 lượt trong lịch sử'),'Backup history');
  // Read the actual downloadable blob instead of saving test files to Downloads.
  let download;
  doc().addEventListener('click',event => {
    if (!event.target.download) return;
    event.preventDefault();
    download = fetch(event.target.href).then(response => response.json());
  });
  click('#backup-save');
  const file = await download;
  const selectBackup = async data => {
    const transfer = new DataTransfer();
    transfer.items.add(new File([JSON.stringify(data)],'tieng-anh-9.json',{type:'application/json'}));
    const input = find('#backup-file');
    input.files = transfer.files;
    input.dispatchEvent(new Event('change'));
    await waitFor(()=>!find('#backup-preview').textContent.includes('Đang kiểm tra'),'backup preview');
    layout();
  };
  await selectBackup({});
  check(find('#backup-apply').hidden && find('#backup-preview').textContent.includes('không hợp lệ'),'Invalid file accepted');
  await selectBackup(file);
  check(find('#backup-apply').hidden && find('#backup-preview').textContent.includes('Không có gì'),'Duplicate copy');
  // A second device has a partial grammar lesson not yet on this one.
  file.data['learn-english:v1:grammar-1'] = {part:0,answers:['B',null,null],graded:false};
  await selectBackup(file);
  check(find('#backup-preview').textContent.includes('1 mục lưu'),'Backup preview count');
  const restored = new Promise(resolve => frame.addEventListener('load',resolve,{once:true}));
  click('#backup-apply');
  await restored;
  check(find('#backup-status').textContent.includes('Đã khôi phục'),'Missing restore confirmation');
  await go('grammar-1');
  check(find('#q0 input:checked').value === 'B','Lost lesson after restore');
  await go('tien-do');
  check(count('[data-run]') === 2 && find('#progress-goal').value === '8','Restore changed existing mock history');
  layout();
}
studentFlows().then(()=>'ok',error=>`${step}: ${error.stack || error}`).then(body=>fetch('/result',{method:'POST',body}));
