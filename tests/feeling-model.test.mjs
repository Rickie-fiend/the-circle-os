import {test} from 'node:test';
import assert from 'node:assert/strict';
import {emptyFeelings,changeFeelingDraft,prepareFeeling,acceptFeeling} from '../app/os/feeling-model.js';
test('Feeling draft recovery stays separate from saved moments; clear note is durable',()=>{
 const empty=emptyFeelings(),one=changeFeelingDraft(empty,0,{id:'a',value:0,note:'Words'}),two=changeFeelingDraft(one,1,{id:'a',value:0,note:''});
 assert.equal(two.draft.value,0);assert.equal(two.draft.note,'');assert.deepEqual(two.moments,{});assert.equal(empty.draft,null);
 assert.throws(()=>changeFeelingDraft(two,1,{id:'a',value:9,note:'Stale'}),/Another tab/);
});
test('Feeling prepare freezes timestamp and exact retry; atomic acceptance clears draft only once',()=>{
 let state=changeFeelingDraft(emptyFeelings(),0,{id:'a',value:0,note:'A quiet moment'});
 state=prepareFeeling(state,1,'2026-12-21T05:59:00.000Z','UTC');const before=structuredClone(state),moment=state.draft.pending;
 assert.equal(moment.day,'2026-12-20');assert.deepEqual(prepareFeeling(state,2,'2026-12-21T06:01:00.000Z','UTC'),before);
 const accepted=acceptFeeling(state,moment);assert.equal(accepted.draft,null);assert.equal(Object.keys(accepted.moments).length,1);assert.equal(acceptFeeling(accepted,moment),accepted);assert.deepEqual(state,before);
 assert.throws(()=>acceptFeeling(accepted,{...moment,note:'Changed retry'}),/different words/);
});
test('Later check-ins accumulate, stale prepared copies cannot publish over a changed draft',()=>{
 let state=changeFeelingDraft(emptyFeelings(),0,{id:'a',value:5,note:''});state=prepareFeeling(state,1,'2026-12-21T06:00:00.000Z','UTC');const stale=state.draft.pending;
 state=changeFeelingDraft(state,2,{id:'b',value:7,note:'New words'});assert.throws(()=>acceptFeeling(state,stale),/changed/);
 state=prepareFeeling(state,3,'2026-12-21T07:00:00.000Z','UTC');state=acceptFeeling(state,state.draft.pending);
 state=changeFeelingDraft(state,state.revision,{id:'c',value:7,note:'Another moment'});state=prepareFeeling(state,state.revision,'2026-12-21T08:00:00.000Z','UTC');state=acceptFeeling(state,state.draft.pending);
 assert.equal(Object.keys(state.moments).length,2);assert.equal(state.moments.b.day,'2026-12-21');
});
