import {test} from 'node:test';
import assert from 'node:assert/strict';
import {savedSetupFeeling,weekStartKey,shiftDateKey,feelingDayMoments,feelingTimeLabel} from '../app/os/feeling-history-model.js';
import {writingAttribution} from '../app/os/writing-model.js';
test('Feeling preview accepts saved zero, excludes drafts and preserves source',()=>{
 const draft={feeling:0,feelingSaved:true,feelingAttribution:{day:'2026-12-20',at:'2026-12-21T05:59:00Z',timeZone:'UTC'}};
 const before=structuredClone(draft);assert.equal(savedSetupFeeling(draft).value,0);assert.equal(savedSetupFeeling({...draft,feelingSaved:false}),null);assert.equal(savedSetupFeeling({...draft,feeling:11}),null);assert.equal(savedSetupFeeling({...draft,feeling:1.5}),null);assert.deepEqual(draft,before);
});

test('Day journal preserves distinct equal scores, notes and stored days without mutation',()=>{
 const points=[
  {id:'later',value:6,note:'Later words',day:'2026-12-20',at:'2026-12-21T05:59:00Z',timeZone:'UTC'},
  {id:'earlier',value:6,note:'Earlier words',day:'2026-12-20',at:'2026-12-20T09:00:00Z',timeZone:'UTC'},
  {id:'unknown',value:0,note:'',day:null,at:null,timeZone:null}
 ];
 const before=structuredClone(points);
 assert.deepEqual(feelingDayMoments(points,'2026-12-20').map(p=>p.id),['earlier','later']);
 assert.deepEqual(feelingDayMoments(points,'2026-12-21'),[]);
 assert.equal(feelingDayMoments(points,null)[0].value,0);
 assert.equal(feelingTimeLabel(points[0]),'5:59 AM');
 assert.equal(feelingTimeLabel({...points[0],timeZone:'Asia/Bangkok'}),'12:59 PM');
 for(const point of [points[2],{...points[0],at:'invalid'},{...points[0],timeZone:'invalid'}])assert.equal(feelingTimeLabel(point),'Time not recorded');
 assert.deepEqual(points,before);
});
test('Feeling preview retains unknown dates and times without guessing',()=>{
 assert.equal(savedSetupFeeling({feeling:5,feelingSaved:true}).day,null);
 const point=savedSetupFeeling({feeling:5,feelingSaved:true,feelingAttribution:{day:'2026-02-30',at:'invalid'}});assert.equal(point.day,null);assert.equal(point.at,null);
});
test('Feeling weeks use Monday and saved Circle-day attribution around 06:00',()=>{
 for(const [at,day] of [['2026-12-21T05:59:00.000Z','2026-12-20'],['2026-12-21T06:00:00.000Z','2026-12-21']]){
  const attribution=writingAttribution(at,'UTC');assert.equal(attribution.day,day);assert.equal(savedSetupFeeling({feeling:5,feelingSaved:true,feelingAttribution:{...attribution,at}}).day,day);
 }
 assert.equal(weekStartKey('2026-12-20'),'2026-12-14');assert.equal(weekStartKey('2026-12-21'),'2026-12-21');assert.equal(shiftDateKey('2027-01-01',-7),'2026-12-25');
});
