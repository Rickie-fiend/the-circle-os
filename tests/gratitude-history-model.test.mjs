import {test} from 'node:test';
import assert from 'node:assert/strict';
import {periodDays,movePeriod,momentClock,historyMarks,nearestMarkIndex,scrubIndex,trailContours} from '../app/os/gratitude-history-model.js';
import {gratitudeMoment} from '../app/os/gratitude-model.js';
test('Gratitude periods respect leap months, weeks and year rollover',()=>{
 assert.equal(periodDays('Month','2024-02-19').length,29);
 assert.equal(periodDays('Month','2026-02-19').length,28);
 assert.deepEqual(periodDays('Week','2026-12-31'),['2026-12-28','2026-12-29','2026-12-30','2026-12-31','2027-01-01','2027-01-02','2027-01-03']);
 assert.equal(movePeriod('Month','2026-12-31',1),'2027-01-01');
});
test('Gratitude history uses original Circle day and timezone at 06:00 and travel',()=>{
 const before=gratitudeMoment('a','2026-12-21T05:59:00.000Z','UTC'),after=gratitudeMoment('b','2026-12-21T06:00:00.000Z','UTC');
 assert.equal(before.day,'2026-12-20');assert.ok(momentClock(before).fraction>.99);assert.equal(momentClock(after).fraction,0);
 assert.equal(historyMarks({a:before},'Day','2026-12-21',268).length,0);
 assert.equal(historyMarks({a:before},'Day','2026-12-20',268)[0].label,'5:59 AM');
 const travel=gratitudeMoment('c','2026-12-21T01:15:00.000Z','Asia/Bangkok');assert.equal(momentClock(travel).label,'8:15 AM');
});
test('Month projects one equal mark per recorded day without changing evidence',()=>{
 const a=gratitudeMoment('a','2026-12-21T12:00:00.000Z','UTC'),b=gratitudeMoment('b','2026-12-21T12:01:00.000Z','UTC'),moments={a,b},before=JSON.stringify(moments);
 assert.equal(historyMarks(moments,'Month',a.day,268).length,1);assert.equal(historyMarks(moments,'Day',a.day,268).length,2);assert.equal(JSON.stringify(moments),before);
 assert.deepEqual(trailContours(268),trailContours(268));assert.equal(trailContours(268).length,5);
});
test('Dense selection finds the closest mark and slides through tiny gaps in order',()=>{
 const marks=[{id:'a',x:30,y:30},{id:'b',x:30.1,y:30},{id:'c',x:30.2,y:30}];
 assert.equal(nearestMarkIndex(marks,30,30),0);assert.equal(nearestMarkIndex(marks,30.2,30),2);assert.equal(nearestMarkIndex([],0,0),-1);
 assert.equal(scrubIndex(0,11,3),0);assert.equal(scrubIndex(0,12,3),1);assert.equal(scrubIndex(0,24,3),2);assert.equal(scrubIndex(2,-12,3),1);
 assert.equal(scrubIndex(0,-500,3),0);assert.equal(scrubIndex(0,500,3),2);assert.equal(scrubIndex(0,1,0),-1);
});
test('Visual minute grouping keeps all records intact and separates days and AM/PM',()=>{
 const times=['2026-12-21T12:00:00.000Z','2026-12-21T12:00:30.000Z','2026-12-21T12:01:00.000Z','2026-12-22T00:00:00.000Z','2026-12-22T12:00:00.000Z'];
 const moments=Object.fromEntries(times.map((at,i)=>[String(i),gratitudeMoment(String(i),at,'UTC')])),before=JSON.stringify(moments);
 const day=historyMarks(moments,'Day','2026-12-21',268);assert.deepEqual(day.map(m=>m.label),['12:00 PM','12:01 PM','12:00 AM']);
 assert.equal(historyMarks(moments,'Week','2026-12-21',268).length,4);assert.equal(JSON.stringify(moments),before);assert.equal(Object.keys(moments).length,5);
});
