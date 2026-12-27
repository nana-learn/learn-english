import assert from 'node:assert/strict';
import { runInContext } from 'node:vm';

export function checkBackup(context) {
  const {activities,emptyAttempt,learningKeys:k,startMock,answerMock,closeMock,mockSnapshot,
    recallCards,newRecall,phrases,dayKey,backupEntries,startMistakes,readBackupSource,savedBackup,
    previewBackup,applyBackup,backupLimit} = runInContext(`({activities,emptyAttempt,learningKeys,startMock,
      answerMock,closeMock,mockSnapshot,recallCards,newRecall,phrases,dayKey,backupEntries,startMistakes,
      readBackupSource,savedBackup,previewBackup,applyBackup,backupLimit})`,context);
  function device(items = {}) {
    const values = new Map(Object.entries(items).map(([key,data])=>[key,JSON.stringify(data)]));
    return {values,getItem:key=>values.get(key) ?? null,setItem:(key,text)=>values.set(key,text),removeItem:key=>values.delete(key)};
  }
  const now = 1800000000000;
  const paper = activities.get('hn26-03');
  const run = startMock(paper,now-20000);
  const active = structuredClone(run);
  answerMock(run,'A',now-15000);
  run.flags[3] = true;
  closeMock(run,now-10000,true);
  const [word,other] = recallCards.keys();
  const card = {level:1,due:now+86400000};
  const session = newRecall([word]);
  session.draft = 'half written';
  const data = {
    [k.timed+paper.id]:run,
    [k.sheet+paper.id]:{blocks:['ABCXABCD--','CCCCCCCCCC','BBBBBBBBBB','AAAAAAAAAA'],submittedAt:now},
    [k.progress]:{goal:8,rows:[mockSnapshot(paper,run)]},
    [k.recall]:{records:{[word]:card},session},
    [k.phrases]:{records:{[phrases.keys().next().value]:card},session:null},
    [k.today]:{day:dayKey(now),steps:[{id:'recall',done:false,reason:'resume'}],minutes:10},[k.size]:1,
  };
  for (const a of activities.values()) {
    const draft = emptyAttempt(a);
    draft.answers = a.questions.map(q=>q.key === null ? '<my writing> & a quote' : q.key === '?' ? null : q.key);
    draft.graded = true;
    if (a.reader) draft.reader.marks[0] = [1];
    data[a.storageKey] = draft;
  }
  const entry = backupEntries(data).values().next().value;
  data[k.notebook] = {records:{[entry.id]:{stamp:entry.stamp,...card}},session:startMistakes([entry])};
  const source = device({...data,'other-project':'unrelated','learn-english:v1:unknown':'unrelated'});
  const file = JSON.parse(JSON.stringify(savedBackup(readBackupSource(source),now)));
  assert(Buffer.byteLength(JSON.stringify(file)) < backupLimit);
  assert.deepEqual(file.data,JSON.parse(JSON.stringify(data)),'Round trip all catalog keys without loading papers');
  assert.equal(paper.loaded,undefined);
  const dest = device({'unrelated':'untouched'});
  const plan = previewBackup(dest,file,now);
  assert.equal(dest.values.size,1,'Preview wrote progress');
  applyBackup(dest,plan);
  assert.deepEqual(JSON.parse(JSON.stringify(savedBackup(readBackupSource(dest),now))),file);
  assert.equal(previewBackup(dest,file,now).changes.size,0);
  assert.equal(dest.getItem('unrelated'),'"untouched"');
  const later = {level:3,due:now+604800000};
  const localRun = {...run,started:now-8000,ended:now-1000,answers:Array(40).fill('D')};
  delete localRun.pace;
  const prior = device({[paper.storageKey]:emptyAttempt(paper),[k.timed+paper.id]:localRun,
    [k.progress]:{goal:9,rows:[mockSnapshot(paper,localRun)]},[k.size]:0,
    [k.recall]:{records:{[word]:later,[other]:card},session:newRecall([other])}});
  const keep = prior.getItem(paper.storageKey);
  applyBackup(prior,previewBackup(prior,file,now+86400000));
  assert.equal(prior.getItem(paper.storageKey),keep);
  assert.equal(prior.getItem(k.today),null,'Yesterday’s plan transferred');
  assert.equal(prior.getItem(k.size),'0');
  assert.equal(JSON.parse(prior.getItem(k.progress)).rows.length,2);
  assert.equal(JSON.parse(prior.getItem(k.progress)).goal,9);
  assert.equal(JSON.parse(prior.getItem(k.recall)).session.ids[0],other);
  assert.deepEqual(JSON.parse(prior.getItem(k.recall)).records[word],later);
  assert.deepEqual(JSON.parse(prior.getItem(k.notebook)),{records:{},session:null},'Stale mistake source restored');
  assert.equal(previewBackup(prior,file,now+86400000).changes.size,0);
  const untouched = new Map(prior.values);
  for (const invalid of [{...file,version:2},{...file,data:{unknown:1}},{...file,data:{[paper.storageKey]:{}}},
    {...file,data:{[k.timed+paper.id]:active}},{...file,data:{[k.sheet+paper.id]:{blocks:['AB']}}}]) {
    assert.throws(()=>previewBackup(prior,invalid,now));
  }
  assert.deepEqual(prior.values,untouched);
  const racing = device();
  const old = previewBackup(racing,file,now);
  racing.setItem(k.timed+paper.id,JSON.stringify(active));
  assert.throws(()=>applyBackup(racing,old),/changed/);
  assert.throws(()=>previewBackup(racing,file,now));
  assert.equal(racing.values.size,1);
  const full = device({[k.progress]:{goal:9,rows:[]}});
  const before = new Map(full.values);
  const write = full.setItem;
  full.setItem = (key,value) => {if (key === k.recall) throw new Error('Quota');write(key,value);};
  assert.throws(()=>applyBackup(full,previewBackup(full,file,now)),/Quota/);
  assert.deepEqual(full.values,before,'A failed restore left partial changes');
}
