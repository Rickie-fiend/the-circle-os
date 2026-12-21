import { weekStartKey, shiftDateKey } from './feeling-history-model.js';
export { weekStartKey, shiftDateKey };
export function periodDays(scale,day) {
  const start=scale==='Week'?weekStartKey(day):scale==='Month'?day.slice(0,7)+'-01':day;
  const count=scale==='Week'?7:scale==='Month'?new Date(Date.UTC(Number(day.slice(0,4)),Number(day.slice(5,7)),0)).getUTCDate():1;
  return Array.from({length:count},(_,i)=>shiftDateKey(start,i));
}
export function movePeriod(scale,day,direction) {
  if(scale!=='Month')return shiftDateKey(day,direction*(scale==='Week'?7:1));
  const date=new Date(day.slice(0,7)+'-01T12:00:00Z');date.setUTCMonth(date.getUTCMonth()+direction);return date.toISOString().slice(0,10);
}
export function momentClock(moment) {
  const parts=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:moment.timeZone,hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(new Date(moment.at)).map(p=>[p.type,p.value]));
  const seconds=Number(parts.hour)*3600+Number(parts.minute)*60+Number(parts.second);
  return {fraction:((seconds-21600+86400)%86400)/86400,label:new Intl.DateTimeFormat('en-US',{timeZone:moment.timeZone,hour:'numeric',minute:'2-digit'}).format(new Date(moment.at))};
}
const heading=t=>1.35*Math.cos(2*Math.PI*(1.12*t+.07))+.1*Math.sin(2*Math.PI*(2*t+.23));
const flow=[{x:0,y:0}];
for(let i=1;i<=1200;i++){const a=heading((i-.5)/1200),p=flow[i-1];flow.push({x:p.x+Math.sin(a)/1200,y:p.y+Math.cos(a)/1200});}
const midX=(Math.min(...flow.map(p=>p.x))+Math.max(...flow.map(p=>p.x)))/2,flowScale=86*3.08/flow[1200].y;
export function trailPoint(t,width) {
  const index=Math.min(1199,Math.floor(t*1200)),u=t*1200-index,a=flow[index],b=flow[index+1];
  return {x:width/2+(a.x+(b.x-a.x)*u-midX)*flowScale,y:308*.07+(a.y+(b.y-a.y)*u)*flowScale};
}
export function trailContours(width) {
  return [-2,2,-1,1,0].map(level=>({level,path:Array.from({length:421},(_,i)=>{
    const t=i/420,p=trailPoint(t,width);let {x,y}=p;
    if(level){const a=trailPoint(Math.max(0,t-.002),width),b=trailPoint(Math.min(1,t+.002),width),dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1;
      const distance=level*3.6+Math.sign(level)*(.65*Math.sin(t*15+level)+.35*Math.sin(t*37+level*1.7)),drift=.45*Math.sin(t*23+level*2.1);
      x+=-dy/len*distance+dx/len*drift;y+=dx/len*distance+dy/len*drift;
    }return `${i?'L':'M'}${x.toFixed(3)},${y.toFixed(3)}`;
  }).join(' ')}));
}
export function historyMarks(moments,scale,anchor,width) {
  const days=periodDays(scale,anchor),visible=Object.values(moments).filter(m=>days.includes(m.day)).sort((a,b)=>a.at.localeCompare(b.at)||a.id.localeCompare(b.id));
  if(scale==='Month')return days.flatMap((day,i)=>visible.some(m=>m.day===day)?[{id:day,day,label:day,...trailPoint(i/(days.length-1),width)}]:[]);
  const minutes=new Set();
  return visible.flatMap(m=>{const clock=momentClock(m),key=m.day+':'+clock.label;
    if(minutes.has(key))return [];minutes.add(key);
    const radius=Math.min(width,308)*.37,angle=clock.fraction*2*Math.PI;
    return [{id:m.id,day:m.day,label:clock.label,...(scale==='Day'?{x:width/2+radius*Math.sin(angle),y:154-radius*Math.cos(angle)}:{x:66+Math.max(0,width-88)*clock.fraction,y:(days.indexOf(m.day)+.5)*44})}];
  });
}
export function nearestMarkIndex(marks,x,y) {
  let index=-1,distance=Infinity;
  marks.forEach((mark,i)=>{const next=Math.hypot(mark.x-x,mark.y-y);if(next<distance){index=i;distance=next;}});
  return index;
}
export function scrubIndex(start,distance,count) {
  return count?Math.max(0,Math.min(count-1,start+Math.trunc(distance/12))):-1;
}
