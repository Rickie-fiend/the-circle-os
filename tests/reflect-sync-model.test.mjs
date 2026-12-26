import {test} from 'node:test';
import assert from 'node:assert/strict';
import {reflectUploads,receiveReflectHeads,prepareReflectChoice,queueReflectChoice,receiveReflectChoice,reflectEvidence} from '../app/os/reflect-sync-model.js';
import {changeGratitudeDraft,saveGratitudeNote} from '../app/os/gratitude-model.js';
const at='2026-12-26T05:59:00.000Z';
const moment={id:'one',at,day:'2026-12-25',timeZone:'UTC',occurrenceAt:null};
const ledger=()=>({moments:{one:moment},pending:{},notes:{one:{text:'Device words',at}},drafts:{one:{text:'Private draft',revision:1}}});
const head=()=>({owner:'A',kind:'gratitude',id:'one',moment,revision:2,notes:[{id:'a',text:'Cloud words',at},{id:'b',text:'Device words',at}],main:'a'});
test('A note draft already being written can finish after another device note arrives',()=>{
 let local={moments:{one:moment},pending:{}};
 local=changeGratitudeDraft(local,'one',0,'Words in progress');
 local=receiveReflectHeads(local,[head()],'A','gratitude');
 local=changeGratitudeDraft(local,'one',1,'Finished words');
 local=saveGratitudeNote(local,'one',2,'Finished words',at);
 assert.equal(local.notes.one.text,'Finished words');assert.equal(local.cloud.one.head.notes.length,2);
 const fresh=receiveReflectHeads({moments:{one:moment},pending:{}},[head()],'A','gratitude');
 assert.throws(()=>changeGratitudeDraft(fresh,'one',0,'New note'),/cannot/);
});
test('Reflect uploads saved sources only with stable note identity',async()=>{
 const local=ledger(),first=await reflectUploads('gratitude',local);
 assert.deepEqual(await reflectUploads('gratitude',local),first);
 assert.equal(first.length,2);assert.ok(!JSON.stringify(first).includes('Private draft'));
 assert.deepEqual(await reflectUploads('gratitude',{moments:{},pending:{one:moment}}),[]);
});
test('Reflect download preserves local drafts and notes, isolates owners and rejects changed moments',()=>{
 const local=ledger(),next=receiveReflectHeads(local,[head()],'A','gratitude');
 assert.deepEqual(next.drafts,local.drafts);assert.deepEqual(next.notes,local.notes);assert.equal(next.cloud.one.head.notes.length,2);
 assert.throws(()=>receiveReflectHeads(local,[head()],'B','gratitude'),/owner/);
 assert.throws(()=>receiveReflectHeads(local,[{...head(),id:'__proto__'}],'A','gratitude'),/identity/);
 assert.throws(()=>receiveReflectHeads(local,[{...head(),moment:{...moment,day:'2026-12-26'}}],'A','gratitude'),/changed/);
 assert.deepEqual(local,ledger());
});
test('Reflect main-note choices capture reviewed copies and preserve both histories',async()=>{
 const local=receiveReflectHeads(ledger(),[head()],'A','gratitude');
 const request=await prepareReflectChoice(local,'one','b',at),queued=queueReflectChoice(local,request);
 assert.deepEqual(await prepareReflectChoice(local,'one','b',at),request);
 assert.throws(()=>queueReflectChoice(receiveReflectHeads(local,[{...head(),revision:3}],'A','gratitude'),request),/changed/);
 const reply={status:'resolved',requestId:request.requestId,head:{...head(),revision:3,main:'b'}};
 const next=receiveReflectChoice(queued,request,reply);
 assert.equal(next.cloud.one.head.main,'b');assert.equal(next.cloud.one.head.notes.length,2);assert.equal(next.cloud.one.choice,undefined);
 assert.deepEqual(next.drafts,local.drafts);
 assert.throws(()=>receiveReflectChoice(queued,request,{...reply,head:{...reply.head,main:'a'}}),/changed/);
});
test('Athena reflection evidence uses the selected saved source and original attribution',()=>{
 const evidence=reflectEvidence([head()],'A');
 assert.equal(evidence[0].note,'Cloud words');assert.equal(evidence[0].day,'2026-12-25');assert.equal(evidence[0].evidenceKind,'self-reported');
 assert.ok(!JSON.stringify(evidence).includes('Device words'));assert.throws(()=>reflectEvidence([head()],'B'),/owner/);
});
