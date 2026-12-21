import assert from 'node:assert/strict';
import { test } from 'node:test';
import { emptyLetters,newLetterDraft,writeLetterDraft,sealLetter,openLetter,dismissLetter,letterDue,pendingLetter,futureLetterDate } from '../app/os/letter-model.js';
const now=()=>new Date(2026,11,21,12);
function fixture(words={title:'Title only'}) {
  const draft={...newLetterDraft('letter-one',now(),'Asia/Bangkok'),...words};
  const ledger=writeLetterDraft(emptyLetters(),0,draft,now().toISOString());
  return {draft,ledger};
}
test('Letters accept title-only and body-only, reject empty, preserve exact sealed wording and retry identity',()=>{
  for(const words of [{title:'Title only'},{title:'',body:'Body only'}]){
    const {draft,ledger}=fixture(words),sealed=sealLetter(ledger,draft,now());
    assert.equal(sealed.draft,null);assert.equal(sealed.letters[draft.id].title,draft.title);
    assert.equal(sealLetter(sealed,draft,now()),sealed);
    assert.throws(()=>sealLetter(sealed,{...draft,title:'Changed'},now()),/already sealed/);
    assert.throws(()=>writeLetterDraft(sealed,sealed.revision,{...draft,id:'two'},now().toISOString()),/Open your delivered/);
  }
  const {draft}=fixture({title:'  ',body:'\n'});
  assert.equal(writeLetterDraft(emptyLetters(),0,draft,now().toISOString()).draft,null);
  assert.throws(()=>sealLetter(emptyLetters(),draft,now()));
});
test('Letters clear durably and reject stale tab edits and stale sealing snapshots',()=>{
  const {draft,ledger}=fixture();
  const cleared=writeLetterDraft(ledger,ledger.revision,{...draft,title:'',body:''},now().toISOString());
  assert.equal(cleared.draft,null);assert.ok(cleared.clearedAt);
  assert.throws(()=>writeLetterDraft(cleared,ledger.revision,draft,now().toISOString()),/another tab/);
  assert.throws(()=>sealLetter(cleared,draft,now()),/saved draft changed/);
});
test('Letters deliver at current-local 06:00, retain unread access after dismissal and unlock only on opening',()=>{
  const {draft,ledger}=fixture(),sealed=sealLetter(ledger,draft,now()),id=draft.id;
  assert.equal(letterDue(sealed.letters[id],new Date(2026,11,22,5,59)),false);
  assert.throws(()=>openLetter(sealed,id,new Date(2026,11,22,5,59)),/not ready/);
  const due=new Date(2026,11,22,6),dismissed=dismissLetter(sealed,id,due);
  assert.equal(letterDue(dismissed.letters[id],due),true);assert.ok(pendingLetter(dismissed));
  assert.ok(dismissed.letters[id].dismissedAt);
  assert.equal(dismissLetter(dismissed,id,due),dismissed);
  const opened=openLetter(dismissed,id,due);assert.equal(pendingLetter(opened),null);
  assert.equal(openLetter(opened,id,due),opened);
  assert.equal(openLetter(opened,id,new Date(2026,11,21,12)),opened,'received letters remain readable after clock or timezone moves backwards');
  assert.equal(opened.letters[id].body,draft.body);
  assert.equal(writeLetterDraft(opened,opened.revision,{...draft,id:'next'},due.toISOString()).draft.id,'next');
});
test('Letters use current-local delivery after travel and retain original written Circle day',()=>{
  const previous=process.env.TZ;
  try{
    process.env.TZ='Asia/Bangkok';
    const beforeSix=new Date(2026,11,21,5,59),draft=newLetterDraft('travel',beforeSix,'Asia/Bangkok');
    assert.equal(draft.writtenDay,'2026-12-20');assert.equal(draft.date,'2026-12-22');
    const ledger=writeLetterDraft(emptyLetters(),0,{...draft,title:'Travel'},beforeSix.toISOString());
    const sealed=sealLetter(ledger,ledger.draft,beforeSix).letters.travel;
    const instant=new Date('2026-12-21T23:00:00Z');assert.equal(letterDue(sealed,instant),true);
    process.env.TZ='America/New_York';assert.equal(letterDue(sealed,instant),false);
    assert.equal(sealed.writtenDay,'2026-12-20');assert.equal(sealed.timeZone,'Asia/Bangkok');
  }finally{if(previous===undefined)delete process.env.TZ;else process.env.TZ=previous;}
});
test('Letters clamp date shortcuts at month ends and reject past or invalid dates',()=>{
  assert.equal(futureLetterDate(new Date(2027,0,31,12),1),'2027-02-28');
  assert.equal(futureLetterDate(new Date(2028,1,29,12),12),'2029-02-28');
  for(const date of ['2026-12-21','2020-01-01','2027-02-31','invalid']){
    const {draft,ledger}=fixture({title:'Future',date});assert.throws(()=>sealLetter(ledger,draft,now()),/future date/);
  }
});
