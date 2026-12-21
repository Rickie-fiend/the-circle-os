import {test} from 'node:test';
import assert from 'node:assert/strict';
import {emptyGratitude,gratitudeMoment,prepareGratitude,acceptGratitude} from '../app/os/gratitude-model.js';
test('Gratitude preserves original day and exact retry across 06:00',()=>{
 const moment=gratitudeMoment('a','2026-12-21T05:59:00Z','UTC');
 assert.equal(moment.day,'2026-12-20');
 const pending=prepareGratitude(emptyGratitude(),moment),copy=structuredClone(pending);
 assert.deepEqual(pending.moments,{});
 const saved=acceptGratitude(copy,moment);
 assert.equal(acceptGratitude(saved,moment),saved);
 assert.deepEqual(saved.pending,{});assert.equal(Object.keys(saved.moments).length,1);
 assert.throws(()=>prepareGratitude(saved,{...moment,at:'2026-12-21T06:01:00Z'}),/different time/);
 assert.equal(gratitudeMoment('b','2026-12-21T06:00:00Z','UTC').day,'2026-12-21');
 assert.deepEqual(pending,copy);
});
test('Concurrent pending moments accumulate and recover independently',()=>{
 const a=gratitudeMoment('a','2026-12-21T06:00:00Z','UTC'),b=gratitudeMoment('b','2026-12-21T07:00:00Z','UTC');
 let state=prepareGratitude(prepareGratitude(emptyGratitude(),a),b);
 state=Object.values(state.pending).reduce(acceptGratitude,state);
 assert.equal(Object.keys(state.moments).length,2);assert.deepEqual(state.pending,{});
 assert.throws(()=>acceptGratitude(emptyGratitude(),a),/not been prepared/);
 assert.throws(()=>gratitudeMoment('bad','invalid','UTC'),/Invalid/);
});
