import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { after, before, test } from "node:test";
import { createServer } from "vite";
import react from "@vitejs/plugin-react";
import { chromium, expect } from "@playwright/test";
import sharp from "sharp";
import imprintVariants from "../app/os/home/imprint-art-variants.json" with { type: "json" };

// Exercise the exact minified styles served by Next as well as editable CSS.
const useProductionCSS=process.env.CIRCLE_PRODUCTION_CSS==="1";
const productionBuildPath=process.env.CIRCLE_PRODUCTION_BUILD_PATH||".next";
const hostedImprintReview = process.env.CIRCLE_TEST_HOSTED_IMPRINT === "1";
const routineSyncFixture = process.env.CIRCLE_TEST_ROUTINE_SYNC === "1";
const timetableFixture = process.env.CIRCLE_TEST_TIMETABLE === '1';
const imprintAccount = hostedImprintReview ? true : "imprint";
const imprintAssets = new Map(imprintVariants.flatMap(({bone,coordinates}) => [bone,coordinates]).map(asset => [`/${asset.path}`,asset]));
const productionStylePaths = useProductionCSS ? [...new Set(["os", "os/home", "os/history", "os/mirror", "onboarding-preview/gratitude-study"].flatMap(route =>
  [...readFileSync(`${productionBuildPath}/server/app/${route}.html`, "utf8").matchAll(/href="(\/_next\/static\/[^"?]+\.css)(?:\?[^" ]*)?"/g)].map(match => match[1])))]:[];
if(useProductionCSS)assert.ok(productionStylePaths.length,"build Next before production-CSS checks");
const productionStyles=productionStylePaths.map(path=>readFileSync(`${productionBuildPath}${path.slice("/_next".length)}`,"utf8")).join("\n");

async function expectPanelGlassCheckbox(button) {
  await expect(button).toBeVisible();
  const face = button.locator('.os-checkbox-face');
  await expect(face).toHaveCSS('border-color', 'rgba(241, 239, 232, 0.55)');
  await expect(face).toHaveCSS('width', '24px');
  await expect(face).toHaveCSS('border-radius', '7px');
  await expect(face.locator('svg')).toHaveCSS('color', 'rgb(227, 107, 55)');
  const { shadow, width, height } = await button.evaluate(el => {
    const { width, height } = el.getBoundingClientRect();
    return { shadow: getComputedStyle(el.querySelector('.os-checkbox-face')).boxShadow, width, height };
  });
  assert.doesNotMatch(shadow, /227, 107, 55/);
  assert.ok(width >= 43.99 && height >= 43.99, JSON.stringify({width,height}));
}

function primaryActionFinish(button) {
  return button.evaluate(el => {
    const style = getComputedStyle(el);
    return {
      background: style.backgroundImage,
      fill: style.backgroundColor,
      border: style.borderTop,
      radius: style.borderRadius,
      shadow: style.boxShadow,
      color: style.color,
      size: style.fontSize,
      weight: style.fontWeight,
      minHeight: style.minHeight,
      opacity: style.opacity,
    };
  });
}

// Actual product components/CSS/stores with a test-only router and synthetic
// account boundary. This is not a hosted Supabase sign-in certification.
const harness = `
import React,{useState} from "react";
import {createRoot} from "react-dom/client";
import {AppRouterContext} from "next/dist/shared/lib/app-router-context.shared-runtime.js";
import {PathnameContext} from "next/dist/shared/lib/hooks-client-context.shared-runtime.js";
import {CircleStateProvider,OSFrame,TodayExperience,useCircleState} from "/app/os/circle-os-shell.tsx";
import Mirror from "/app/os/mirror/page.tsx";
import {ImprintFeeling} from "/app/os/imprint-setup-store.ts";
function ReflectFixture(){useCircleState();const source=window.feelingSource;return React.createElement(ImprintFeeling.Provider,{value:source && source.owner===scopes.getAccountScope().accountId?source:{status:"ready"}},React.createElement(Mirror));}
import Home from "/app/os/home/page.tsx";
import Explore from "/app/os/explore/page.tsx";
import {FeelingStudy as FeelingStudyComponent} from "/app/onboarding-preview/feeling-study/feeling-study.tsx";
import {GratitudeSurface} from "/app/os/reflect-gratitude.tsx";
function FeelingStudy(){return React.createElement(FeelingStudyComponent,{appearance:window.feelingOrbit?"quiet-orbit":"braid"});}
import {ChapterEditor} from "/app/os/admin/chapter-editor.tsx";
import {ChapterPlayer} from "/app/os/chapters/chapter-player.tsx";
import {Feedback,FeedbackProvider} from "/app/os/feedback-bar.tsx";
function LetterFeedbackProbe(){const [notice,setNotice]=useState(null);window.testLetterNotice=setNotice;return notice?React.createElement(Feedback,notice):null;}
import HistoryPage from "/app/os/history/page.tsx";
import {SupabaseConnection} from "/app/os/auth/supabase-context.tsx";
import {AccountContext} from "/app/os/auth/account-context.tsx";
import * as scopes from "/app/os/account-scope.js";
import * as circle from "/app/os/circle-os-model.js";
import * as logHistory from "/app/os/log-history.js";
import * as circleStore from "/app/os/circle-os-store.ts";
import * as writingStore from "/app/os/writing-store.ts";
import * as writingModel from "/app/os/writing-model.js";
import {readSharedTaskSync} from "/app/os/shared-task-sync-store.ts";
import {openDevelopmentTestSession} from "/app/os/auth/development-test-session.js";
import * as chapterPublications from "/app/os/chapters/chapter-publication-store.ts";
import {useWriting} from "/app/os/writing-provider.tsx";
import {createChapterRun,chapterRunId} from "/app/os/chapters/chapter-model.js";
import {dayOpenRunId,writePinnedChapter,readPinnedDoor} from "/app/os/day-door.js";
import {publishedChapters} from "/app/os/chapters/registry.ts";
import "/app/globals.css";
import "/app/os/os-app.css";
import "/app/os/content-glass.css";
import "/app/onboarding-preview/onboarding-preview.css";
window.backendCalls=[];const nativeFetch=window.fetch.bind(window);window.fetch=(input,...args)=>{const url=new URL(typeof input==="string"?input:input.url,location.origin);if(url.pathname.startsWith("/profiles")){window.backendCalls.push(url.pathname);return Promise.resolve(new Response("Synthetic legacy transport disabled",{status:503}));}return nativeFetch(input,...args);};
function fixture(){let s=circle.ensureDay(circle.createEmptyState(),circle.getDateKey());s.ai.baseUrl=location.origin;s.profile.name="Synthetic writer";s.profile.age=30;
 s.athenaMemory.reading={cover:"Synthetic reading.",days:[],alive:[],shape:[{heading:"A question",paragraphs:["What would you like to notice today?"]}]};s.athenaMemory.updatedAt=new Date().toISOString();
 const at=new Date().toISOString();for(const c of publishedChapters){const id=chapterRunId(c),last=c.pages.at(-1).id;
 s.chapters.runs[id]={...createChapterRun(c),status:"completed",completedAt:at,updatedAt:at,currentPageId:last,furthestPageId:last};
 if(c.id.includes("habit")){const marker="fixture-"+id;s.habits.definitions[marker]={id:marker,text:"",action:"",cue:"",identity:"",status:"archived",setupRunId:id,createdAt:at,updatedAt:at};}
 if(c.id==="day-open"){const key=dayOpenRunId(c,circle.getDateKey());s.chapters.runs[key]={...s.chapters.runs[id],runId:key};}}
 return s;}
function Probe(){const c=useCircleState(),w=useWriting();window.circle=c;window.writing=w;return null;}
function TypeChapterFixture(){const config=window.typeChapter;const original=publishedChapters.find(c=>c.id===config.id&&c.version===config.version);
 const [definition,setDefinition]=useState(()=>({...original,pages:original.pages.map(p=>p.type===config.type?{...p,body:"Synthetic supporting text."}:p)}));const target=definition.pages.find(p=>p.type===config.type);
 const [run,setRun]=useState(()=>({...createChapterRun(definition),currentPageId:target.id,furthestPageId:target.id}));
 return React.createElement(ChapterPlayer,{definition,run,label:"Typography fixture",onRunChange:setRun,previewMode:config.edit,onEditPage:config.edit?(id,field,value)=>setDefinition(d=>({...d,pages:d.pages.map(p=>p.id===id?{...p,[field]:value}:p)})):undefined});}
const catalogConnection={client:{auth:{getSession:async()=>({data:{session:{access_token:"fixture-token",user:{id:scopes.getAccountScope().accountId}}}})}}};
function Root(){const [path,setPath]=useState(location.pathname);const move=next=>{history.replaceState(history.state,"",next);setPath(location.pathname);};window.goto=setPath;window.navigate=move;const router={push:move,replace:move,prefetch:()=>Promise.resolve(),refresh(){},back(){setPath("/os");},forward(){}};
 const launch=path==="/os" && new URLSearchParams(location.search).has("launch-fixture");
 return React.createElement(AppRouterContext.Provider,{value:router},React.createElement(PathnameContext.Provider,{value:path},
React.createElement(CircleStateProvider,null,React.createElement(Probe),React.createElement(LetterFeedbackProbe),path==="/onboarding-preview/gratitude-study"?React.createElement("main",{className:"circle-os gratitude-study"},React.createElement(GratitudeSurface)):path==="/onboarding-preview/feeling-study"?React.createElement(FeelingStudy):React.createElement(OSFrame,null,path==="/os/history"?React.createElement(HistoryPage):path==="/os/home"?React.createElement(Home):path==="/os/explore"?React.createElement(SupabaseConnection.Provider,{value:window.testFeedback?catalogConnection:null},React.createElement(Explore)):path==="/os/type-chapter"?React.createElement(TypeChapterFixture):path==="/os/mirror"?React.createElement(ReflectFixture):path==="/os/admin"?React.createElement(ChapterEditor):React.createElement(TodayExperience,{key:launch?"launch":"today",launch})))));}
const root=createRoot(document.getElementById("root"));
function renderFixture(){const app=React.createElement(Root);const connected=window.auditWritingSync?React.createElement(SupabaseConnection.Provider,{value:{...catalogConnection,config:{url:location.origin,key:"fixture-key"}}},app):app;const contents=window.testFeedback?React.createElement(FeedbackProvider,null,connected):connected;const identified=window.testAccountMenu?React.createElement(AccountContext.Provider,{value:{accountId:scopes.getAccountScope().accountId,alias:"Synthetic writer",busy:false,message:"",saveAlias:async()=>true,signOut:async()=>{}}},contents):contents;root.render(window.strictMode?React.createElement(React.StrictMode,null,identified):identified);}
window.api={...scopes,...circle,...logHistory,...circleStore,...writingStore,...writingModel,...chapterPublications,createChapterRun,chapterRunId,publishedChapters,fixture,writePinnedChapter,readPinnedDoor,openDevelopmentTestSession,readSharedTaskSync,
 async init(account=true){if(account==="imprint")openDevelopmentTestSession();else if(account)scopes.activateAccountScope("synthetic-writer-a");if(account!=="fresh-imprint")await circleStore.saveCircleState(scopes.getAccountScope(),fixture());sessionStorage.setItem("writing-fixture-ready",account==="imprint"?"imprint":"yes");renderFixture();},
 mount:renderFixture,
 load(){return writingStore.loadWritingState(scopes.getAccountScope());}
};
if(sessionStorage.getItem("writing-fixture-ready")==="imprint")openDevelopmentTestSession();
if(sessionStorage.getItem("writing-fixture-ready"))window.api.mount();
`;

let server,browser,baseURL;
test('Routine timed tasks share start and end boundaries in preview and full page',{timeout:180000,skip:!timetableFixture},()=>isolated(390,async page=>{
 await page.clock.setSystemTime(new Date('2026-12-28T09:59:40+07:00'));await page.reload();await ready(page);
 await page.evaluate(async()=>{
  const {createRoutinePlan}=await import('/app/os/timetable-model.js');
  window.circle.updateState(state=>{state=window.api.updateTask(window.api.addTask(state,'window-ordinary').state,'window-ordinary','Anytime task');state=window.api.updateTask(window.api.addTask(state,'window-overdue').state,'window-overdue','Overdue anytime task');return window.api.setRoutineSchedule(state,'task','window-overdue','once',1,'2026-12-27');});
  for(const [id,start,end] of [['Window task','10:00','10:02'],['Future task','12:00','13:00'],['Ended task','08:00','09:00']]){
   const initial=window.api.updateTask(window.api.addTask(window.api.createEmptyState(),id).state,id,id);
   await window.circle.saveRoutinePlan(createRoutinePlan({id:'plan-'+id,kind:'task',itemId:id,at:new Date().toISOString(),version:{from:window.circle.dateKey,action:id,repeat:'once',weekdays:[],start,end}}),{id:crypto.randomUUID(),baseRevision:0,record:{task:initial.tasks.items[id]}});
  }
 });
 const preview=page.locator('.os-today-dashboard').getByRole('region',{name:'Tasks and habits',exact:true});
 for(const words of ['Window task','Future task','Ended task'])await expect(preview.getByText(words,{exact:true})).toHaveCount(0);
 await expect(preview.getByText('Anytime task',{exact:true})).toBeVisible();
 await expect(preview.getByRole('button',{name:'Overdue anytime task',exact:true})).toBeEnabled();
 await expect(page.locator('.os-timetable-preview').getByText('Future task',{exact:true})).toBeVisible();
 await openRoutineTool(page);const full=page.locator('.os-routine-overview');
 await expect(full.getByText('Window task',{exact:true})).toHaveCount(0);await expect(full.getByText('Anytime task',{exact:true})).toBeVisible();
 await page.clock.runFor(21000);await expect(full.getByText('Window task',{exact:true})).toBeVisible();await expect(full.getByText('Future task',{exact:true})).toHaveCount(0);
 await page.locator('.os-routine-open').getByRole('button',{name:'Back',exact:true}).click();await expect(preview.getByText('Window task',{exact:true})).toBeVisible();
 await openRoutineTool(page);await page.clock.runFor(120000);await expect(full.getByText('Window task',{exact:true})).toHaveCount(0);await expect(full.getByText('Anytime task',{exact:true})).toBeVisible();
 await page.locator('.os-routine-open').getByRole('button',{name:'Back',exact:true}).click();await expect(preview.getByText('Window task',{exact:true})).toHaveCount(0);
 await page.clock.setSystemTime(new Date('2026-12-28T10:01:00+07:00'));await page.evaluate(()=>window.dispatchEvent(new Event('focus')));await expect(preview.getByText('Window task',{exact:true})).toBeVisible();
 await preview.getByRole('button',{name:'Complete: Window task',exact:true}).click();await expect(preview.locator('.os-day-done')).toContainText('Done');
 await page.clock.setSystemTime(new Date('2026-12-28T10:02:00+07:00'));await page.evaluate(()=>window.dispatchEvent(new Event('focus')));await expect(preview.getByText('Window task',{exact:true})).toHaveCount(0);
 const saved=await page.evaluate(()=>window.circle.state.tasks.completions[window.circle.dateKey+':Window task']);assert.equal(saved.completed,true);assert.equal(saved.planned.action,'Window task');
 await page.reload();await ready(page);await expect(preview.getByText('Window task',{exact:true})).toHaveCount(0);await expect(page.locator('.os-timetable-preview').getByRole('button',{name:'Undo: Window task',exact:true})).toHaveAttribute('aria-pressed','true');
},{clock:true}));

test('Routine overnight visibility retains the original completion day across both views',{timeout:120000,skip:!timetableFixture},()=>isolated(390,async page=>{
 await page.clock.setSystemTime(new Date('2026-12-28T06:30:00+07:00'));await page.reload();await ready(page);
 await page.evaluate(async()=>{const {createRoutinePlan}=await import('/app/os/timetable-model.js');const initial=window.api.updateTask(window.api.addTask(window.api.createEmptyState(),'overnight-window').state,'overnight-window','Overnight window');await window.circle.saveRoutinePlan(createRoutinePlan({id:'overnight-plan',kind:'task',itemId:'overnight-window',at:new Date().toISOString(),version:{from:'2026-12-27',action:'Overnight window',repeat:'once',weekdays:[],start:'05:00',end:'07:00'}}),{id:crypto.randomUUID(),baseRevision:0,record:{task:initial.tasks.items['overnight-window']}});});
 const preview=page.locator('.os-today-dashboard').getByRole('region',{name:'Tasks and habits',exact:true});await expect(preview.getByText('Overnight window',{exact:true})).toBeVisible();
 await preview.getByRole('button',{name:'Complete: Overnight window',exact:true}).click();await expect.poll(()=>page.evaluate(()=>window.circle.state.tasks.completions['2026-12-27:overnight-window']?.completed)).toBe(true);assert.equal(await page.evaluate(()=>window.circle.state.tasks.completions['2026-12-28:overnight-window']),undefined);
 await openRoutineTool(page);const full=page.locator('.os-routine-overview');await expect(full.getByRole('button',{name:'Undo: Overnight window',exact:true})).toBeVisible();await full.getByRole('button',{name:'Undo: Overnight window',exact:true}).click();await expect(full.getByRole('button',{name:'Complete: Overnight window',exact:true})).toBeVisible();
 await page.clock.setSystemTime(new Date('2026-12-28T07:00:00+07:00'));await page.evaluate(()=>window.dispatchEvent(new Event('focus')));await expect(full.getByText('Overnight window',{exact:true})).toHaveCount(0);
 await page.locator('.os-routine-open').getByRole('button',{name:'Back',exact:true}).click();await expect(preview.getByText('Overnight window',{exact:true})).toHaveCount(0);
 assert.equal(await page.evaluate(()=>window.circle.state.tasks.completions['2026-12-27:overnight-window'].completed),false);
},{clock:true}));

for(const width of [390,320])test('Shared date labels retain Bone at '+width,{timeout:90000,skip:!timetableFixture},async()=>isolated(width,async page=>{
 const labels=async locator=>{
  await expect(locator).toHaveCount(7);
  const styles=await locator.evaluateAll(cells=>cells.map(el=>{const s=getComputedStyle(el);return {color:s.color,size:s.fontSize,weight:s.fontWeight};}));
  assert.ok(styles.every(s=>s.color==='rgb(241, 239, 232)'&&s.size==='18px'&&s.weight==='700'),JSON.stringify(styles));
 };
 await labels(page.locator('.os-today-dashboard .os-day-rail button'));
 await page.screenshot({path:'outputs/today-bone-dates-'+width+'.png',fullPage:true});
 await page.locator('.os-today-dashboard').getByRole('region',{name:'Timetable',exact:true}).locator('.os-day-section-title button').click();
 await labels(page.locator('.os-timetable-page .os-day-rail button'));
 await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);
 await labels(page.locator('.os-feelings .os-feelings-days button'));
}));

for(const width of [390,320])test('Timetable compact editor and Home stack parity at '+width,{timeout:120000,skip:!timetableFixture},async()=>isolated(width,async page=>{
 await page.clock.setSystemTime(new Date('2026-12-28T08:30:00+07:00'));await page.reload();await ready(page);
 const preview=page.locator('.os-timetable-preview'),plus=preview.getByRole('button',{name:'Add timed task',exact:true});
 const center=await plus.evaluate(el=>{const b=el.getBoundingClientRect(),p=el.parentElement.getBoundingClientRect(),s=el.querySelector('span').getBoundingClientRect();return{offset:Math.abs(b.x+b.width/2-p.x-p.width/2),glyph:Math.abs(s.x+s.width/2-b.x-b.width/2),width:b.width,height:b.height};});
 assert.ok(center.offset<.5&&center.glyph<.5&&center.width>=44&&center.height>=44,JSON.stringify(center));
 await plus.click();let editor=page.locator('.os-plan-editor');
 await expect(editor.locator('.os-timetable-settings')).toHaveCSS('gap','8px');
 const inset=await editor.evaluate(el=>el.getBoundingClientRect().x-el.closest('dialog').getBoundingClientRect().x);assert.ok(inset>=24&&inset<=25,String(inset));
 await editor.getByLabel('Action',{exact:true}).fill('A comfortably wrapping timed task with a complete title');
 await editor.getByRole('group',{name:'Start time',exact:true}).getByRole('listbox',{name:'Hour',exact:true}).press('Enter');
 await editor.getByText('Add end time',{exact:true}).click();await editor.getByRole('group',{name:'End time',exact:true}).getByRole('listbox',{name:'Hour',exact:true}).press('ArrowDown');
 assert.doesNotMatch(await editor.locator('.os-timetable-settings > details > summary').first().textContent(),/–/);
 await editor.getByRole('button',{name:'Remove end time',exact:true}).click();
 await expect(editor.getByRole('group',{name:'End time',exact:true})).not.toBeVisible();await expect(editor.getByText('Add end time',{exact:true})).toBeFocused();
 await editor.locator('summary').filter({hasText:'Repeat · Once'}).click();await editor.getByRole('button',{name:'All',exact:true}).click();
 await editor.getByRole('button',{name:'Add',exact:true}).click();await expect(editor).toHaveCount(0);await expect(plus).toBeFocused();
 await preview.locator('.os-plan-copy').click();editor=page.locator('.os-plan-editor');await expect(editor.getByLabel('Dates to change')).toHaveCount(0);await expect(editor.getByText('Move this occurrence',{exact:true})).toHaveCount(0);
 await page.screenshot({path:'outputs/timetable-compact-editor-'+width+'.png',fullPage:true});
 await editor.getByRole('button',{name:'Close editor',exact:true}).click();
 await page.evaluate(()=>window.circle.updateState(state=>{state=window.api.updateHabitDefinition(window.api.addHabitDefinition(state,'parity-habit').state,'parity-habit','Habit reference');return window.api.updateTask(window.api.addTask(state,'parity-task').state,'parity-task','Task reference');}));
 await page.evaluate(async()=>{const {createRoutinePlan}=await import('/app/os/timetable-model.js');const initial=window.api.updateTask(window.api.addTask(window.api.createEmptyState(),'second-current').state,'second-current','Another current task');await window.circle.saveRoutinePlan(createRoutinePlan({id:'second-current-plan',kind:'task',itemId:'second-current',at:new Date().toISOString(),version:{from:window.circle.dateKey,action:'Another current task',repeat:'once',weekdays:[],start:'06:00'}}),{id:crypto.randomUUID(),baseRevision:0,record:{task:initial.tasks.items['second-current']}});});
 await page.getByRole('link',{name:'Home',exact:true}).click();const home=page.getByRole('main',{name:'Home'}),now=home.getByRole('region',{name:'Now',exact:true}),tasks=home.getByRole('region',{name:'Tasks & Week steps',exact:true});
 await expect(now.locator('time')).toHaveCount(0);await expect(now.locator('.os-home-stack')).toBeVisible();
 await expect(now.locator('.os-home-stack')).toHaveAttribute('data-depth','2');await now.getByRole('button',{name:'Next now item, 1 of 2',exact:true}).click();await expect(now.getByText('Another current task',{exact:true})).toBeVisible();await now.getByRole('group').press('ArrowUp');await expect(now.getByText('A comfortably wrapping timed task with a complete title',{exact:true})).toBeVisible();
 const metrics=locator=>locator.evaluate(el=>{const s=getComputedStyle(el);return Object.fromEntries(['paddingTop','paddingLeft','paddingRight','borderRadius','backgroundImage','fontFamily'].map(k=>[k,s[k]]));});
 assert.deepEqual(await metrics(now.locator('.os-home-bar')),await metrics(tasks.locator('.os-home-bar')));
 await expect(now.locator('.os-home-bar > span').first()).toHaveCSS('font-size','18px');await expect(now.locator('.os-home-bar > span').first()).toHaveCSS('font-weight','700');
 await expectPanelGlassCheckbox(now.getByRole('button',{name:/^Complete:/}));
 await page.screenshot({path:'outputs/timetable-home-stack-'+width+'.png',fullPage:true});
 await now.getByRole('button',{name:/^Complete:/}).click();await expect(now.getByRole('button',{name:/^Undo:/})).toHaveAttribute('aria-pressed','true');
 await page.reload();await ready(page);await page.getByRole('link',{name:'Home',exact:true}).click();await expect(page.getByRole('region',{name:'Now',exact:true}).getByRole('button',{name:/^Undo:/})).toHaveAttribute('aria-pressed','true');
},{clock:true}));

for(const width of [390,320])test('Timetable approved visual polish at '+width,{timeout:90000,skip:!timetableFixture},async()=>isolated(width,async(page,context)=>{
 const dashboard=page.locator('.os-today-dashboard'),preview=dashboard.getByRole('region',{name:'Timetable',exact:true});
 const styles=locator=>locator.evaluate(el=>{const s=getComputedStyle(el);return Object.fromEntries(['fontFamily','fontSize','fontWeight','lineHeight','color','backgroundColor','boxShadow','borderRadius','paddingTop','paddingBottom'].map(key=>[key,s[key]]));});
 const selected=await styles(dashboard.locator('.os-day-rail button[aria-pressed=true]')),plain=await styles(dashboard.locator('.os-day-rail button[aria-pressed=false]').first());
 assert.equal(selected.color,'rgb(241, 239, 232)');assert.equal(plain.color,'rgb(241, 239, 232)');
 await preview.getByRole('button',{name:'Add timed task',exact:true}).click();let editor=page.locator('.os-plan-editor');
 await expect(editor).toHaveCSS('gap','24px');await expect(editor.getByRole('heading',{name:'Add',exact:true})).toHaveCSS('font-size','28px');
 await expect(editor.getByRole('button',{name:'Close editor',exact:true})).toHaveCSS('color','rgb(227, 107, 55)');
 const hour=editor.getByRole('group',{name:'Start time',exact:true}).getByRole('listbox',{name:'Hour',exact:true});
 await expect(hour).toHaveCSS('height','96px');await expect(hour.locator('.is-centred')).toHaveCSS('height','32px');await expect(hour.locator('.is-centred')).toHaveCSS('font-weight','700');await expect(hour.locator('button:not(.is-centred)').first()).toHaveCSS('font-weight','400');await expect(hour.locator('button:not(.is-centred)').first()).toHaveCSS('font-size','16px');
 await expect(editor.locator('.os-time-wheels').first()).toHaveCSS('width','216px');
 await hour.press('ArrowUp');await expect(hour.locator('[aria-selected=true]')).toHaveText('5');
 await hour.evaluate(el=>{el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));el.scrollTop+=32;el.dispatchEvent(new Event('scroll'));});await expect(hour.locator('[aria-selected=true]')).toHaveText('6');
 await editor.getByLabel('Action',{exact:true}).fill('On the glass');await editor.getByText('Add end time',{exact:true}).click();
 await expect(editor.getByRole('group',{name:'End time',exact:true}).getByRole('listbox',{name:'Hour',exact:true})).toHaveCSS('height','96px');
 for(const group of ['Start time','End time'])for(const list of await editor.getByRole('group',{name:group,exact:true}).getByRole('listbox').all())await expect.poll(()=>list.evaluate(el=>{const box=el.getBoundingClientRect(),chosen=el.querySelector('.is-centred').getBoundingClientRect();return Math.abs(chosen.y+chosen.height/2-box.y-box.height/2);})).toBeLessThan(.5);
 await page.screenshot({path:'outputs/timetable-polish-wheels-'+width+'.png',fullPage:true});
 await editor.locator('summary').filter({hasText:'Repeat · Once'}).click();const all=editor.getByRole('button',{name:'All',exact:true});await all.click();
 await expect(editor.locator('.os-plan-weekdays button[aria-pressed=true]')).toHaveCount(8);await expect(all).toHaveCSS('color','rgb(227, 107, 55)');
 const positions=await editor.locator('.os-plan-weekdays button').evaluateAll(buttons=>buttons.map(el=>{const r=el.getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height};}));assert.equal(positions[3].x,positions[7].x);assert.equal(positions[6].y,positions[7].y);assert.ok(positions.every(r=>r.width>=44&&r.height>=44));
 await expect(editor.getByText('Add last date',{exact:true})).toHaveCount(0);await expect(editor.getByLabel('Last date',{exact:true})).toHaveCount(0);
 assert.equal(await editor.locator('summary').first().evaluate(el=>getComputedStyle(el,'::after').display),'none');
 await editor.getByRole('button',{name:'Wed',exact:true}).click();await expect(all).toHaveAttribute('aria-pressed','false');await all.click();await all.click();await expect(editor.locator('.os-plan-weekdays button[aria-pressed=true]')).toHaveCount(8);
 await page.screenshot({path:'outputs/timetable-polish-editor-'+width+'.png',fullPage:true});
 await editor.getByRole('button',{name:'Close editor',exact:true}).click();await preview.getByRole('button',{name:'Add timed task',exact:true}).click();editor=page.locator('.os-plan-editor');await expect(editor.getByLabel('Action',{exact:true})).toHaveValue('On the glass');await editor.getByRole('button',{name:'Add',exact:true}).click();await expect(editor).toHaveCount(0);
 await expect(preview.locator('.os-timetable-entry')).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
 const cutoff=await page.evaluate(async()=>{const {editRoutineOccurrence}=await import('/app/os/timetable-model.js');const plan=window.circle.state.routinePlans.find(p=>p.kind==='task'),date=new Date(window.circle.dateKey+'T12:00:00Z');date.setUTCDate(date.getUTCDate()+8);const until=date.toISOString().slice(0,10);await window.circle.saveRoutinePlan(editRoutineOccurrence(plan,{day:window.circle.dateKey,today:window.circle.dateKey,scope:'onward',changes:{until}}),undefined,plan);return until;});
 await preview.locator('.os-plan-copy').click();editor=page.locator('.os-plan-editor');await expect(editor.getByLabel('Last date',{exact:true})).toHaveCount(0);await editor.getByLabel('Action',{exact:true}).fill('On the glass, revised');await editor.getByRole('button',{name:'Save',exact:true}).click();await expect(editor).toHaveCount(0);assert.equal(await page.evaluate(()=>window.circle.state.routinePlans.find(p=>p.kind==='task').versions.at(-1).until),cutoff);
 await preview.locator('.os-day-section-title button').click();const timetable=page.locator('.os-timetable-page');
 await expect(timetable.locator('.os-timetable-entry')).toHaveCSS('background-color','rgba(0, 0, 0, 0)');await expect(timetable.locator('.os-day-rail button')).toHaveCount(7);
 assert.deepEqual(await styles(timetable.locator('.os-day-rail button[aria-pressed=true]')),selected);assert.deepEqual(await styles(timetable.locator('.os-day-rail button[aria-pressed=false]').first()),plain);
 for(const name of ['Previous week','Next week'])await expect(timetable.getByRole('button',{name,exact:true})).toHaveCSS('color','rgb(227, 107, 55)');
 const rail=timetable.locator('.os-day-rail');await expect(rail).toHaveCSS('scrollbar-width','none');assert.equal(await rail.evaluate(el=>getComputedStyle(el,'::-webkit-scrollbar').display),'none');
 if(width===320){assert.ok(await rail.evaluate(el=>el.scrollWidth>el.clientWidth));await rail.evaluate(el=>{el.scrollLeft=0;});await rail.scrollIntoViewIfNeeded();const box=await rail.boundingBox(),touch=await context.newCDPSession(page);await touchTravel(touch,Array.from({length:8},(_,i)=>({x:box.x+box.width-10-i*12,y:box.y+box.height/2})));assert.ok(await rail.evaluate(el=>el.scrollLeft>0));await expect(page.locator('.os-log-open .os-tool-heading')).toHaveText('Timetable');}
 await rail.evaluate(el=>{el.scrollLeft=0;});await rail.hover();await page.mouse.wheel(80,0);await expect.poll(()=>rail.evaluate(el=>el.scrollLeft)).toBeGreaterThan(0);await expect(page.locator('.os-log-open .os-tool-heading')).toHaveText('Timetable');
 await page.screenshot({path:'outputs/timetable-polish-week-'+width+'.png',fullPage:true});
}));

for (const width of [390,320]) test('Timetable day agenda and restored Routine at '+width,{timeout:150000,skip:!timetableFixture},async()=>isolated(width,async page=>{
 const dashboard=page.locator('.os-today-dashboard');
 const routine=dashboard.getByRole('region',{name:'Tasks and habits',exact:true});
 await page.evaluate(async()=>{const {createRoutinePlan}=await import('/app/os/timetable-model.js');let seed=window.api.addHabitDefinition(window.api.createEmptyState(),'existing-timed-habit',{draft:true}).state;seed=window.api.updateHabitDefinitionParts(seed,'existing-timed-habit',{action:'An existing timed habit',cue:'After tea',identity:'Patient'});const plan=createRoutinePlan({id:'existing-habit-plan',kind:'habit',itemId:'existing-timed-habit',at:new Date().toISOString(),version:{from:window.circle.dateKey,action:'An existing timed habit',repeat:'once',weekdays:[],start:'06:00'}});await window.circle.saveRoutinePlan(plan,{id:crypto.randomUUID(),baseRevision:0,record:{habit:seed.habits.definitions['existing-timed-habit']}});});
 await expect(routine.getByText('An existing timed habit',{exact:true})).toBeVisible();
 await routine.getByRole('button',{name:'+ Add task',exact:true}).click();
 const capture=routine.locator('form');
 await capture.locator('textarea').fill('An ordinary task');
 await capture.getByRole('button',{name:'Add',exact:true}).click();
 await expect(routine.getByText('An ordinary task',{exact:true})).toBeVisible();
 await expect(routine.getByRole('button',{name:'Add habit',exact:true})).toHaveCount(0);
 const preview=dashboard.getByRole('region',{name:'Timetable',exact:true});
 await preview.locator('.os-day-section-title button').click();
 const timetable=page.locator('.os-timetable-page');
 const today=await page.evaluate(()=>window.circle.dateKey);
 await expect(timetable.getByText('An ordinary task',{exact:true})).toHaveCount(0);
 await expect(timetable.getByText('An existing timed habit',{exact:true})).toHaveCount(0);
 await expect(timetable.getByText('Nothing scheduled.',{exact:true})).toBeVisible();
 const range=timetable.getByRole('button',{name:'Open calendar',exact:true});
 await expect(range).toHaveCSS('font-size','16px');await expect(range).toHaveCSS('font-weight','700');
 const originalRange=await range.textContent();
 const forehead=await timetable.evaluate(el=>el.querySelector('.os-day-navigation').getBoundingClientRect().top-el.querySelector('.os-page-header-left button').getBoundingClientRect().bottom);assert.ok(Math.abs(forehead-24)<1,String(forehead));
 const title=page.locator('.os-log-open .os-tool-heading'),frame=page.locator('.os-log-open .os-log-session');
 const t=await title.boundingBox(),f=await frame.boundingBox();
 assert.ok(Math.abs(t.x-f.x)<1&&Math.abs(f.y-t.y-t.height-24)<2);
 await expect(timetable).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
 await timetable.getByRole('button',{name:'Add timed task',exact:true}).click();
 let editor=page.locator('dialog .os-plan-editor');
 await expect(editor.getByRole('group',{name:'Type',exact:true})).toHaveCount(0);
 await expect(editor.getByRole('group',{name:'Start time',exact:true})).toBeVisible();
 const words='A complete title at 9:50 PM that wraps naturally across several lines without crossing an hour border';
 await editor.getByLabel('Action',{exact:true}).fill(words);
 await editor.getByRole('button',{name:'Add',exact:true}).click();
 await expect(editor.getByRole('alert')).toHaveText('Choose a start time.');
 async function timeValue(label,h,m,pm){const group=editor.getByRole('group',{name:label,exact:true});const lists=group.getByRole('listbox');for(const [i,target,total] of [[0,h,12],[1,m,60]]){const current=Number(await lists.nth(i).locator('.is-centred').textContent());for(let n=0;n<(target-current+total)%total;n++)await lists.nth(i).press('ArrowDown');}await lists.nth(2).getByRole('option',{name:pm?'PM':'AM',exact:true}).click();}
 await timeValue('Start time',9,50,true);
 await editor.getByText('Add end time',{exact:true}).click();await timeValue('End time',10,30,true);
 await editor.getByRole('button',{name:'Close editor',exact:true}).click();
 await expect(editor).toHaveCount(0);
 await timetable.getByRole('button',{name:'Add timed task',exact:true}).click();editor=page.locator('dialog .os-plan-editor');
 await expect(editor.getByLabel('Action',{exact:true})).toHaveValue(words);
 await expect(editor.locator('summary').filter({hasText:'Ends 10:30 PM'})).toBeVisible();
 await page.evaluate(()=>{window.originalRoutineTransaction=IDBDatabase.prototype.transaction;IDBDatabase.prototype.transaction=function(){throw Error('Synthetic local save failure');};});
 await editor.getByRole('button',{name:'Add',exact:true}).click();await expect(editor.getByRole('alert')).toBeVisible();await expect(editor.getByLabel('Action',{exact:true})).toHaveValue(words);
 await page.evaluate(()=>{IDBDatabase.prototype.transaction=window.originalRoutineTransaction;});
 const metrics=await editor.evaluate(el=>{const panel=el.closest('dialog'),field=el.querySelector('textarea'),button=el.querySelector('button[type=submit]'),p=panel.getBoundingClientRect(),r=el.getBoundingClientRect(),s=getComputedStyle(field),b=getComputedStyle(button);return{inset:r.x-p.x-1,type:s.fontSize,weight:s.fontWeight,leading:s.lineHeight,placeholder:getComputedStyle(field,'::placeholder').fontSize,action:b.fontSize,height:button.getBoundingClientRect().height};});
 assert.ok(Math.abs(metrics.inset-24)<1,JSON.stringify(metrics));assert.equal(metrics.type,'18px');assert.equal(metrics.weight,'700');assert.equal(metrics.placeholder,'18px');assert.equal(metrics.action,'18px');assert.ok(metrics.height>=52);
 await editor.getByRole('button',{name:'Add',exact:true}).click();await expect.poll(async()=>await editor.count()?await editor.getByRole('alert').allTextContents():[]).toEqual([]);await expect(editor).toHaveCount(0);
 await expect(timetable.locator('.os-plan-copy').filter({hasText:words})).toBeVisible();
 await expect(timetable.locator('.os-plan-copy time')).toHaveText('9:50 PM – 10:30 PM');
 const row=timetable.locator('.os-plan-copy').filter({hasText:words});await expect(row).toHaveCSS('font-size','18px');
 const anchors=await row.evaluate(el=>{const frame=el.closest('.os-log-session').getBoundingClientRect(),row=el.closest('.os-plan-row'),face=row.querySelector('.os-checkbox-face').getBoundingClientRect(),target=row.querySelector('.os-row-tick').getBoundingClientRect(),r=el.getBoundingClientRect();return{left:r.left-frame.left-1,right:frame.right-face.right-1,width:target.width,height:target.height};});assert.ok(Math.abs(anchors.left-24)<1&&Math.abs(anchors.right-24)<1&&anchors.width>=44&&anchors.height>=44,JSON.stringify(anchors));
 await page.screenshot({path:'outputs/timetable-day-long-title-'+width+'.png',fullPage:true});
 assert.equal(await row.evaluate(el=>el.scrollHeight>el.clientHeight+1||el.scrollWidth>el.clientWidth+1),false);
 await row.click();editor=page.locator('dialog .os-plan-editor');await editor.getByLabel('Action',{exact:true}).fill('Revised task');await editor.getByRole('button',{name:'Save',exact:true}).click();await expect(editor).toHaveCount(0);
 await expect(timetable.locator('.os-plan-copy')).toHaveText('9:50 PM – 10:30 PMRevised task');
 await timetable.getByRole('button',{name:'Add timed task',exact:true}).click();editor=page.locator('dialog .os-plan-editor');await editor.getByLabel('Action',{exact:true}).fill('Second task');await timeValue('Start time',9,55,true);await editor.getByRole('button',{name:'Add',exact:true}).click();await expect(editor).toHaveCount(0);
 await expect(timetable.locator('.os-timetable-hour summary')).toHaveText('9:00 PM2 tasks+');
 await expect(timetable.getByText('Revised task',{exact:true})).not.toBeVisible();await timetable.locator('.os-timetable-hour summary').click();await expect(timetable.getByText('Revised task',{exact:true})).toBeVisible();await expect(timetable.getByText('Second task',{exact:true})).toBeVisible();
 await timetable.getByRole('button',{name:'Complete: Revised task',exact:true}).click();await expect(timetable.getByRole('button',{name:'Undo: Revised task',exact:true})).toHaveAttribute('aria-pressed','true');
 await timetable.getByRole('button',{name:'Back',exact:true}).click();await expect(preview.getByText('Revised task',{exact:true})).toBeVisible();await expect(routine.getByText('Revised task',{exact:true})).toHaveCount(0);
 await routine.getByRole('button',{name:'Complete: An ordinary task',exact:true}).click();await expect(routine.locator('summary')).toHaveText('Done · 1');await expect(routine.getByText(/Earlier/)).toHaveCount(0);
 await preview.locator('.os-day-section-title button').click();await range.click();
 const calendar=page.locator('.os-timetable-calendar');
 const month=today.slice(0,7);await expect(calendar.getByRole('heading')).toBeVisible();
 const calendarMetrics=await calendar.locator('.os-timetable-month-grid button').first().boundingBox();assert.ok(calendarMetrics.width>=43.99&&calendarMetrics.height>=44,JSON.stringify(calendarMetrics));
 // Choose a different date in this month; the selected date becomes the middle of three date choices.
 const target=month+'-31';const targetDate=new Date(target+'T12:00:00Z');
 await calendar.getByRole('button',{name:targetDate.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}),exact:true}).click();
 await expect(calendar).toHaveCount(0);await expect(range).toBeFocused();
 await expect(timetable.locator('.os-day-rail button')).toHaveCount(7);await expect(timetable.locator('.os-day-rail button strong')).toHaveText(['28','29','30','31','1','2','3']);
 await expect(timetable.locator('.os-day-rail button[aria-pressed=true] strong')).toHaveText('31');
 assert.notEqual(await range.textContent(),originalRange);
 const before=await timetable.locator('.os-day-week-controls').boundingBox();await timetable.getByRole('button',{name:'Return to today',exact:true}).click();const after=await timetable.locator('.os-day-week-controls').boundingBox();assert.ok(Math.abs(before.y-after.y)<1);
 await page.screenshot({path:'outputs/timetable-day-agenda-'+width+'.png',fullPage:true});
 assert.equal(await timetable.evaluate(el=>el.scrollWidth>el.clientWidth+1),false);
},{clock:true}));

test('Timetable series edits keep combined drafts without scope or move controls',{timeout:90000,skip:!timetableFixture},async()=>isolated(390,async page=>{
 await page.locator('.os-today-dashboard').getByRole('region',{name:'Timetable',exact:true}).getByRole('button',{name:'Add timed task',exact:true}).click();
 let editor=page.locator('.os-plan-editor');
 await editor.getByLabel('Action',{exact:true}).fill('A repeating task');
 await editor.getByRole('group',{name:'Start time',exact:true}).getByRole('listbox',{name:'Hour',exact:true}).press('Enter');
 await editor.locator('summary').filter({hasText:'Repeat · Once'}).click();
 const today=await page.evaluate(()=>window.circle.dateKey),weekday=new Date(today+'T12:00:00Z').getUTCDay(),names=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
 await editor.getByRole('button',{name:names[weekday],exact:true}).click();await editor.getByRole('button',{name:'Add',exact:true}).click();await expect(editor).toHaveCount(0);
 await page.locator('.os-timetable-preview .os-plan-copy').click();editor=page.locator('.os-plan-editor');await editor.locator('summary').filter({hasText:'Repeat · 1 days a week'}).click();
 await expect(editor.getByLabel('Dates to change')).toHaveCount(0);await expect(editor.getByText('Move this occurrence',{exact:true})).toHaveCount(0);
 await editor.getByRole('button',{name:names[(weekday+2)%7],exact:true}).click();await editor.getByLabel('Action',{exact:true}).fill('Repeat proposal');
 await editor.getByRole('button',{name:'Close editor',exact:true}).click();await page.locator('.os-timetable-preview .os-plan-copy').click();editor=page.locator('.os-plan-editor');await expect(editor.getByLabel('Action',{exact:true})).toHaveValue('Repeat proposal');
 await editor.getByRole('button',{name:'Save',exact:true}).click();await expect(editor).toHaveCount(0);assert.equal(await page.evaluate(()=>window.circle.state.routinePlans[0].versions.at(-1).weekdays.length),2);
 await expect(page.locator('.os-timetable-preview .os-plan-copy')).toContainText('Repeat proposal');await expect(page.locator('.os-timetable-preview .os-plan-copy')).toBeFocused();
 await page.locator('.os-today-dashboard').getByRole('region',{name:'Timetable',exact:true}).locator('.os-day-section-title button').click();await page.locator('.os-timetable-page').getByRole('button',{name:'Next week',exact:true}).click();
 await page.locator('.os-timetable-page .os-plan-copy').click();editor=page.locator('.os-plan-editor');await editor.getByLabel('Action',{exact:true}).fill('Whole series from a future date');await editor.getByRole('button',{name:'Save',exact:true}).click();await expect(editor).toHaveCount(0);
 assert.equal(await page.evaluate(async day=>{const {routineOccurrence}=await import('/app/os/timetable-model.js');return routineOccurrence(window.circle.state.routinePlans[0],day).action;},today),'Whole series from a future date');
 await page.evaluate(async()=>{const {createRoutinePlan}=await import('/app/os/timetable-model.js');const d=new Date(window.circle.dateKey+'T12:00:00Z');d.setUTCDate(d.getUTCDate()-7);const initial=window.api.updateTask(window.api.addTask(window.api.createEmptyState(),'past-series').state,'past-series','Earlier terms');await window.circle.saveRoutinePlan(createRoutinePlan({id:'past-series-plan',kind:'task',itemId:'past-series',at:new Date().toISOString(),version:{from:d.toISOString().slice(0,10),action:'Earlier terms',repeat:'weekly',weekdays:[0,1,2,3,4,5,6],start:'07:00'}}),{id:crypto.randomUUID(),baseRevision:0,record:{task:initial.tasks.items['past-series']}});});
 for(let i=0;i<2;i++)await page.locator('.os-timetable-page').getByRole('button',{name:'Previous week',exact:true}).click();
 await page.locator('.os-timetable-page .os-plan-copy').click();editor=page.locator('.os-plan-editor');await expect(editor.getByLabel('Action',{exact:true})).toBeDisabled();await expect(editor.getByRole('button',{name:'Save',exact:true})).toBeDisabled();await editor.getByRole('button',{name:'Close editor',exact:true}).click();
},{clock:true}));

test('Timetable preserves combined edits, optional ends, Week handoffs and durable checks',{timeout:150000,skip:!timetableFixture},async()=>isolated(390,async page=>{
 const today=await page.evaluate(()=>window.circle.dateKey);
 const shift=(day,n)=>{const date=new Date(day+'T12:00:00Z');date.setUTCDate(date.getUTCDate()+n);return date.toISOString().slice(0,10);};
 const future=shift(today,9);
 await page.locator('.os-today-dashboard').getByRole('region',{name:'Timetable',exact:true}).locator('.os-day-section-title button').click();
 const timetable=page.locator('.os-timetable-page');
 async function select(day){await timetable.getByRole('button',{name:'Open calendar',exact:true}).click();const calendar=page.locator('.os-timetable-calendar');const from=new Date(today+'T12:00:00Z'),to=new Date(day+'T12:00:00Z'),delta=(to.getUTCFullYear()-from.getUTCFullYear())*12+to.getUTCMonth()-from.getUTCMonth();for(let i=0;i<Math.abs(delta);i++)await calendar.getByRole('button',{name:delta>0?'Next month':'Previous month',exact:true}).click();await calendar.getByRole('button',{name:to.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}),exact:true}).click();}
 await select(future);await timetable.getByRole('button',{name:'Add timed task',exact:true}).click();let editor=page.locator('.os-plan-editor');
 await editor.getByLabel('Action',{exact:true}).fill('A future appointment');await editor.getByRole('group',{name:'Start time',exact:true}).getByRole('listbox',{name:'Hour',exact:true}).press('ArrowDown');
 await editor.getByRole('button',{name:'Add',exact:true}).click();await expect(editor).toHaveCount(0);
 await timetable.locator('.os-plan-copy').click();editor=page.locator('.os-plan-editor');
 await editor.getByLabel('Action',{exact:true}).fill('Moved appointment');await editor.getByRole('group',{name:'Start time',exact:true}).getByRole('listbox',{name:'Hour',exact:true}).press('ArrowDown');
 await editor.getByText('Add end time',{exact:true}).click();await editor.getByRole('group',{name:'End time',exact:true}).getByRole('listbox',{name:'Hour',exact:true}).press('ArrowDown');await editor.getByRole('group',{name:'End time',exact:true}).getByRole('listbox',{name:'Hour',exact:true}).press('ArrowDown');await editor.getByRole('group',{name:'End time',exact:true}).getByRole('listbox',{name:'Hour',exact:true}).press('ArrowDown');
 await expect(editor.getByText('Move this occurrence',{exact:true})).toHaveCount(0);
 await editor.getByRole('button',{name:'Close editor',exact:true}).click();await timetable.locator('.os-plan-copy').click();editor=page.locator('.os-plan-editor');
 await expect(editor.getByLabel('Action',{exact:true})).toHaveValue('Moved appointment');await expect(editor.getByLabel('Move to date')).toHaveCount(0);
 await editor.getByRole('button',{name:'Save',exact:true}).click();await expect(editor).toHaveCount(0);
 await expect(timetable.locator('.os-day-rail button[aria-pressed=true] strong')).toHaveText(String(Number(future.slice(-2))));
 await expect(timetable.locator('.os-plan-copy')).toHaveText('8:00 AM – 9:00 AMMoved appointment');
 await timetable.getByRole('button',{name:'Open Week',exact:true}).click();
 await page.locator('.os-week-planner').getByRole('button',{name:'Moved appointment',exact:true}).click();editor=page.locator('.os-plan-editor');
 await editor.getByLabel('Action',{exact:true}).fill('Revised from Week');await editor.getByRole('button',{name:'Save',exact:true}).click();await expect(editor).toHaveCount(0);
 await page.locator('.os-week-overview').getByRole('button',{name:'Open Timetable',exact:true}).click();
 await expect(timetable.locator('.os-day-rail button[aria-pressed=true] strong')).toHaveText(String(Number(future.slice(-2))));await expect(timetable.getByText('Revised from Week',{exact:true})).toBeVisible();
 await timetable.locator('.os-plan-copy').click();editor=page.locator('.os-plan-editor');await editor.locator('summary').filter({hasText:'Ends 9 AM'}).click();await editor.getByRole('button',{name:'Remove end time',exact:true}).click();
 await expect(editor.getByText('Add end time',{exact:true})).toBeFocused();await expect(editor.getByRole('group',{name:'End time',exact:true})).not.toBeVisible();
 await editor.getByRole('button',{name:'Save',exact:true}).click();await expect(editor).toHaveCount(0);await expect(timetable.locator('.os-plan-copy time')).toHaveText('8:00 AM');
 await page.clock.setSystemTime(new Date(future+'T08:30:00+07:00'));await page.reload();await ready(page);
 const restored=page.locator(':is(.os-timetable-preview,.os-timetable-page)');await restored.getByRole('button',{name:'Complete: Revised from Week',exact:true}).click();await expect(restored.getByRole('button',{name:'Undo: Revised from Week',exact:true})).toHaveAttribute('aria-pressed','true');await page.reload();await ready(page);
 assert.equal(await page.evaluate(()=>Object.values(window.circle.state.tasks.completions).filter(c=>c.completed&&c.planned?.action==='Revised from Week').length),1);
 await page.evaluate(()=>window.navigate('/os/history'));await expect(page.locator('.os-history-record').filter({hasText:'Revised from Week'})).toHaveCount(1);
},{clock:true}));

test('Week panel planning, atomic edit, alignment and filters', { timeout: 150000 }, async () => isolated(390, async page => {
  await page.getByRole('button', { name: 'Open Week', exact: true }).click();
  const week = page.locator('.os-week-overview'), planner = page.locator('.os-week-planner');
  await planner.getByRole('button', { name: 'Next planning week' }).click();
  const days = planner.locator('.os-week-plan-day');
  const monday = await page.evaluate(() => { const d = new Date(); const offset = (d.getDay()+6)%7; d.setDate(d.getDate()-offset+7); return window.api.getDateKey(d); });
  await planner.getByRole('button', { name: '+ Add task', exact: true }).click();
  const add = page.getByRole('form', { name: 'Add weekly tasks' });
  const field = add.getByRole('textbox', { name: 'Task', exact: true });
  const chooseDay = add.getByRole('button', {name:'Choose task day',exact:true});
  await add.getByLabel('Task day',{exact:true}).evaluate(node => { node.showPicker=()=>{window.weekPickerCalls=(window.weekPickerCalls||0)+1;}; });
  await chooseDay.locator('span').nth(0).click();
  await chooseDay.locator('span').nth(1).click();
  await chooseDay.press('Space');
  assert.equal(await page.evaluate(()=>window.weekPickerCalls),3,'weekday, date and keyboard invoke native picker');
  assert.ok(await chooseDay.evaluate(node=>node.getBoundingClientRect().height>=44&&node.getBoundingClientRect().width>=44));
  await add.getByLabel('Task day',{exact:true}).evaluate(node => { node.showPicker=undefined; });
  await chooseDay.click();
  await expect(add.locator('.os-week-native-date.is-visible')).toBeVisible();
  await add.getByLabel('Task day',{exact:true}).fill(monday);
  for(const title of ['First task','Second task','Third task','Fourth task','Fifth task']) {
    await field.fill(title); await add.getByRole('button', {name:'Add',exact:true}).click();
    await expect(field).toHaveValue(''); await expect(field).toBeFocused();
  }
  await field.fill('Retained draft');
  await add.getByRole('button',{name:'Close creation panel'}).click();
  await expect(add).toHaveCount(0);
  await planner.getByRole('button',{name:'Previous planning week'}).click();
  await planner.getByRole('button',{name:'Next planning week'}).click();
  await expect(days.nth(0).getByText('+2 more',{exact:true})).toBeVisible();
  assert.equal(await days.nth(0).locator('.os-week-day-heading small').count(),0);
  await days.nth(0).getByRole('button',{name:'Show all items for '+monday}).click();
  await expect(days.nth(0).getByRole('button',{name:'Fifth task',exact:true})).toBeVisible();
  const id=await page.evaluate(()=>Object.values(window.circle.state.tasks.items).find(t=>t.text==='First task').id);
  await days.nth(0).getByRole('button',{name:'First task',exact:true}).click();
  const edit=page.getByRole('form',{name:'Edit planned task'});
  await edit.getByRole('textbox',{name:'Task',exact:true}).fill('Renamed task');
  const tuesday=new Date(monday+'T12:00:00Z');tuesday.setUTCDate(tuesday.getUTCDate()+1);
  await edit.getByLabel('Task day',{exact:true}).fill(tuesday.toISOString().slice(0,10));
  assert.equal(await page.evaluate(id=>window.circle.state.tasks.items[id].text,id),'First task','editor changes remain unsaved');
  const rejected=await page.evaluate(async ({id,monday})=>{try{await window.circle.editPlannedTask(id,'Rejected edit','2000-01-01',{text:'First task',day:monday});return false;}catch{return window.circle.state.tasks.items[id].text==='First task'&&window.circle.state.tasks.items[id].schedule.start===monday;}},{id,monday});
  assert.equal(rejected,true,'rejected combined edit changes neither field');
  await page.screenshot({path:'outputs/week-edit-panel-390.png',fullPage:true});
  await edit.getByRole('button',{name:'Save changes',exact:true}).click();
  await expect(edit).toHaveCount(0);
  await expect(days.nth(1).getByRole('button',{name:'Renamed task',exact:true})).toBeVisible();
  assert.equal(await page.evaluate(()=>Object.values(window.circle.state.tasks.items).find(t=>t.text==='Renamed task').id),id);
  await days.nth(1).getByRole('button',{name:'Renamed task',exact:true}).click();
  await edit.getByRole('textbox',{name:'Task',exact:true}).fill('My proposed edit');
  await page.evaluate(id=>window.circle.updateState(s=>window.api.updateTask(s,id,'Newer saved words')),id);
  await edit.getByRole('button',{name:'Save changes',exact:true}).click();
  await expect(edit.getByRole('alert')).toContainText('changed while');
  await expect(edit.getByRole('textbox',{name:'Task',exact:true})).toHaveValue('My proposed edit');
  await edit.getByRole('button',{name:'Use saved task',exact:true}).click();
  await expect(edit.getByRole('textbox',{name:'Task',exact:true})).toHaveValue('Newer saved words');
  await edit.getByRole('textbox',{name:'Task',exact:true}).fill('Renamed task');
  await edit.getByRole('button',{name:'Save changes',exact:true}).click();
  await expect(edit).toHaveCount(0);
  await week.getByRole('button',{name:'Week display options',exact:true}).click();
  const options=week.getByRole('group',{name:'Week display options'});
  await expect(options.getByRole('button',{name:'History',exact:true})).toHaveCount(0);
  await expect(options.getByRole('button',{name:'Return to this week',exact:true})).toHaveCSS('color','rgb(241, 239, 232)');
  await expect(options.getByRole('button',{name:'Show all',exact:true})).toHaveCSS('color','rgb(241, 239, 232)');
  await expect(options.locator('hr')).toHaveCount(1);
  const groupGeometry=await options.evaluate(node=>{const all=node.querySelector('.os-week-filter-group > button'),task=node.querySelector('[aria-pressed]'),icon=task.querySelector('span');return {indent:icon.getBoundingClientRect().left-all.getBoundingClientRect().left,height:task.getBoundingClientRect().height};});
  assert.equal(groupGeometry.indent,12); assert.equal(groupGeometry.height,44);
  await page.screenshot({path:'outputs/week-menu-refinement-390.png',fullPage:true});
  for (const name of ['Tasks','Habits','Unfinished','Completed']) {
    const filter = options.getByRole('button',{name,exact:true});
    await expect(filter).toHaveCSS('color','rgb(241, 239, 232)');
    await expect(filter.locator('.os-visibility-icon')).toHaveAttribute('data-visible',await filter.getAttribute('aria-pressed'));
  }
  const edges=await week.evaluate(el=>{
    const f=el.closest('.os-swipe-session').getBoundingClientRect();
    const ink=node=>{const r=document.createRange();r.selectNodeContents(node);return r.getBoundingClientRect();};
    const back=ink(el.querySelector('.os-page-header-left button span')),more=ink(el.querySelector('.os-page-header-right button span'));
    const arrows=[...el.querySelectorAll('.os-day-week-controls button')].map(ink);
    const menu=el.querySelector('.os-week-options'),m=menu.getBoundingClientRect(),label=ink(menu.querySelector('button'));
    const taskButtons=[...el.querySelectorAll('.os-week-plan-day:first-child .os-week-plan-items > div > button')];
    const copy=taskButtons.map(ink);
    return {back:back.left-f.left-1,more:f.right-more.right-1,previous:arrows[0].left-f.left-1,next:f.right-arrows[1].right-1,menuRight:f.right-m.right-1,menuText:label.left-m.left-1,taskPitch:copy[1].top-copy[0].top,headerToFirstDay:el.querySelector('.os-week-plan-day').getBoundingClientRect().top-f.top};
  });
  console.log('Week measured edges',JSON.stringify(edges));
  for(const key of ['back','more','previous','next','menuRight','menuText'])assert.ok(Math.abs(edges[key]-(key==='menuText'?16:24))<1.5,key+': '+edges[key]);
  assert.ok(edges.taskPitch<=44.5,'compact task pitch');
  await options.getByRole('button',{name:'Tasks',exact:true}).click();
  await expect(options.getByRole('button',{name:'Tasks',exact:true})).toHaveCSS('color','rgb(241, 239, 232)');
  await expect(options.getByRole('button',{name:'Tasks',exact:true}).locator('.os-visibility-slash')).toHaveCSS('stroke-dashoffset','0px');
  await expect(days.nth(1).getByRole('button',{name:'Renamed task',exact:true})).toHaveCount(0);
  await options.getByRole('button',{name:'Show all',exact:true}).click();
  await week.getByRole('button',{name:'Week display options',exact:true}).click();
  await planner.getByRole('button',{name:'+ Add task',exact:true}).click();
  await expect(field).toHaveValue('Retained draft');
  await add.getByRole('button',{name:'Close creation panel'}).click();
  await page.reload(); await ready(page);
  await expect.poll(async()=>await planner.isVisible()||await page.getByRole('button',{name:'Open Week',exact:true}).isVisible()).toBe(true);
  if(!await planner.isVisible())await page.getByRole('button',{name:'Open Week',exact:true}).click();
  await planner.getByRole('button',{name:'Next planning week'}).click();
  await planner.getByRole('button',{name:'+ Add task',exact:true}).click();
  await expect(field).toHaveValue('Retained draft');
  await add.getByRole('button',{name:'Close creation panel'}).click();
  await page.screenshot({path:'outputs/week-panel-planning-390.png',fullPage:true});
  await days.nth(1).locator('.os-week-day-heading').click();
  const dashboard=page.locator('.os-today-dashboard');
  await expect(dashboard).toBeVisible();
  await expect(dashboard.locator('.os-day-rail button[aria-pressed=true]')).toHaveAttribute('aria-label',new Date(tuesday.toISOString()).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',timeZone:'UTC'}));
}));
test('Today corrections preserve text on quota failure and show failed reads honestly', { timeout: 90000 }, async () => isolated(390, async page => {
  const dashboard = page.locator('.os-today-dashboard');
  await dashboard.getByRole('button', { name: '+ New note', exact: true }).click();
  const form = dashboard.getByRole('form', { name: 'Quick note' });
  await form.locator('textarea').last().fill('Original draft');
  await page.evaluate(() => {
    window.originalSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function(key, value) {
      if (key.includes('today-draft-note')) throw new DOMException('Synthetic quota', 'QuotaExceededError');
      return window.originalSetItem.call(this, key, value);
    };
  });
  await form.locator('textarea').last().fill('Latest words survive');
  await expect(form.locator('textarea').last()).toHaveValue('Latest words survive');
  await form.getByRole('button', { name: 'Done', exact: true }).click();
  await expect(form).toHaveCount(0);
  await expect(dashboard.locator('.os-day-note-preview')).toContainText('Latest words survive');
  await page.evaluate(() => { Storage.prototype.setItem = window.originalSetItem; });
  await page.evaluate(async () => {
    window.originalTransaction = IDBDatabase.prototype.transaction;
    IDBDatabase.prototype.transaction = function(...args) {
      if (this.name.includes('writing')) throw new Error('Synthetic read failure');
      return window.originalTransaction.apply(this, args);
    };
    await window.writing.refresh();
  });
  await expect(dashboard.getByRole('region', { name: 'Note', exact: true })).toContainText('Couldn’t open your notes');
  await expect(dashboard.getByRole('button', { name: '+ New note', exact: true })).toBeDisabled();
  await page.evaluate(() => { IDBDatabase.prototype.transaction = window.originalTransaction; });
  await dashboard.getByRole('button', { name: 'Try again', exact: true }).click();
  await expect(dashboard.getByRole('button', { name: '+ New note', exact: true })).toBeEnabled();
}));
for(const width of [320,360,390,416,1024])test(`Compact Week menu and inline Today return at ${width}px`,{timeout:120000},async()=>isolated(width,async page=>{
 const d=page.locator('.os-today-dashboard'),range=d.getByRole('button',{name:'Open Week',exact:true});await expect(range).toHaveCSS('font-weight','700');
 await expect(d.getByRole('button',{name:'Return to today',exact:true})).toHaveCount(0);
 await d.getByRole('button',{name:'Next week',exact:true}).click();const back=d.getByRole('button',{name:'Return to today',exact:true});
 await expect(back).toBeVisible();assert.equal(await back.locator('..').getAttribute('class'),'os-day-range-group');await expect(d.locator('.os-day-return')).toHaveCount(0);
 const edges=await d.locator('.os-day-week-controls').evaluate(el=>{const s=el.closest('.os-app-shell'),r=s.getBoundingClientRect(),p=el.querySelectorAll(':scope > button path'),b=el.querySelector('.os-day-return-inline').getBoundingClientRect();return{left:p[0].getBoundingClientRect().left-.75-r.left-s.clientLeft,right:r.left+s.clientLeft+s.clientWidth-p[1].getBoundingClientRect().right-.75,w:b.width,h:b.height,overflow:document.documentElement.scrollWidth>innerWidth};});assert.equal(edges.left,24);assert.equal(edges.right,24);assert.ok(edges.w>=44&&edges.h>=44);assert.equal(edges.overflow,false);console.log('Inline return geometry',width,JSON.stringify(edges));
 await page.screenshot({path:`outputs/today-inline-return-${width}.png`,fullPage:true});await back.click();await expect(back).toHaveCount(0);await expect(d.locator('.os-day-rail [aria-pressed=true]')).toHaveAttribute('aria-current','date');
 await range.click();const week=page.locator('.os-week-overview');await expect(week.locator('.os-day-week-controls > span')).toHaveCSS('font-weight','700');await week.getByRole('button',{name:'Next planning week',exact:true}).click();await week.getByRole('button',{name:'Week display options',exact:true}).click();
 const menu=week.getByRole('group',{name:'Week display options',exact:true});await expect(menu).toHaveCSS('width','180px');await expect(menu).toHaveCSS('padding','8px 16px');await expect(menu).toHaveCSS('backdrop-filter','blur(12px) saturate(1.2)');assert.equal(await menu.evaluate(el=>el.matches(':popover-open')),true);assert.equal(await menu.evaluate(el=>el.scrollWidth>el.clientWidth),false);
 for(const button of await menu.getByRole('button').all()){await expect(button).toHaveCSS('font-size','16px');await expect(button).toHaveCSS('height','44px');}
 for (const name of ['Tasks','Habits','Unfinished','Completed']) {
   const filter=menu.getByRole('button',{name,exact:true});
   await expect(filter).toHaveCSS('color','rgb(241, 239, 232)');
   await expect(filter.locator('.os-visibility-icon')).toHaveAttribute('data-visible',await filter.getAttribute('aria-pressed'));
 }
 const habits=menu.getByRole('button',{name:'Habits',exact:true});
 const previous=await habits.getAttribute('aria-pressed');await habits.focus();await page.keyboard.press('Space');
 await expect(habits).toHaveAttribute('aria-pressed',String(previous!=='true'));
 await expect(habits).toHaveCSS('color','rgb(241, 239, 232)');
 await expect(habits.locator('.os-visibility-slash')).toHaveCSS('stroke-dashoffset',previous==='true'?'0px':'1px');
 await habits.press('Enter');await expect(habits).toHaveAttribute('aria-pressed',previous);
 const returnWeek=menu.getByRole('button',{name:'Return to this week',exact:true});await expect(returnWeek).toHaveText('This week');await expect(returnWeek).toHaveCSS('color','rgb(241, 239, 232)');await expect(returnWeek).toHaveCSS('white-space','nowrap');
 const anchor=await menu.evaluate(el=>{const r=el.getBoundingClientRect(),f=el.closest('.os-week-overview').getBoundingClientRect();return {position:getComputedStyle(el).position,right:f.right-r.right,top:r.top-f.top};});assert.equal(anchor.position,'fixed');assert.equal(anchor.right,24);assert.equal(anchor.top,68);
 if(width===390){const a=await menu.screenshot();await menu.evaluate(el=>el.style.setProperty('backdrop-filter','none','important'));const b=await menu.screenshot();await menu.evaluate(el=>el.style.removeProperty('backdrop-filter'));const ar=await sharp(a).raw().toBuffer(),br=await sharp(b).raw().toBuffer();const diff=ar.reduce((n,v,i)=>n+(Math.abs(v-br[i])>2?1:0),0);assert.ok(diff>1000,'rendered blur changes pixels behind top-layer menu');console.log('Week rendered blur differing channels',diff);}
 await page.screenshot({path:`outputs/week-compact-glass-${width}.png`,fullPage:true});await menu.getByRole('button',{name:'Return to this week',exact:true}).click();await expect(menu).toHaveCount(0);
 const trigger=week.getByRole('button',{name:'Week display options',exact:true});await trigger.click();await menu.getByRole('button',{name:'History',exact:true}).press('Escape');await expect(menu).toHaveCount(0);await expect(trigger).toBeFocused();await trigger.click();await expect(menu).toBeVisible();await page.mouse.click(8,80);await expect(menu).toHaveCount(0);await trigger.click();await expect(menu).toBeVisible();await trigger.click();await expect(menu).toHaveCount(0);
}));

for(const width of [360,390,416])test(`Today visible edges and preview type at ${width}px`,{timeout:120000},async()=>isolated(width,async page=>{
 const d=page.locator('.os-today-dashboard');
 await page.evaluate(()=>window.circle.updateState(s=>window.api.updateTask(window.api.addTask(s,'edge-preview').state,'edge-preview','Sample task')));
 await d.getByRole('button',{name:'+ New note',exact:true}).click();const note=d.getByRole('form',{name:'Quick note'});
 await note.getByRole('textbox',{name:'Title',exact:true}).fill('A clear title');await note.getByRole('textbox',{name:'Body',exact:true}).fill('The body stays quieter.');await finishTodayCapture(note);await expect(note).toHaveCount(0);
 await d.getByRole('button',{name:'+ Add activity',exact:true}).click();const log=d.getByRole('form',{name:'Quick log'});await log.getByRole('textbox',{name:'Activity',exact:true}).fill('Reading a book');await finishTodayCapture(log);await expect(log).toHaveCount(0);
 await expect(d.locator('.os-day-note-preview strong')).toHaveCSS('font-size','28px');await expect(d.locator('.os-day-note-preview span')).toHaveCSS('font-size','18px');await expect(d.locator('.os-day-hour button').first()).toHaveCSS('color','rgb(241, 239, 232)');
 const edges=await d.evaluate(d=>{const face=d.querySelector('.os-checkbox-face'),pin=d.querySelector('.os-note-actions-trigger svg'),path=pin.querySelector('path'),inside=el=>el.closest('.os-day-section').getBoundingClientRect().right-1;const stroke=parseFloat(getComputedStyle(path).strokeWidth)*pin.getScreenCTM().a/2;return {checkbox:inside(face)-face.getBoundingClientRect().right,pin:inside(pin)-path.getBoundingClientRect().right-stroke,targets:[d.querySelector('.os-row-tick'),d.querySelector('.os-note-actions-trigger')].map(el=>({w:el.getBoundingClientRect().width,h:el.getBoundingClientRect().height}))};});
 for(const key of ['checkbox','pin'])assert.ok(Math.abs(edges[key]-24)<.5,key+': '+JSON.stringify(edges));assert.ok(edges.targets.every(t=>t.w>=44&&t.h>=44));console.log('Today artwork edges',width,JSON.stringify(edges));
 await d.getByRole('button',{name:'Open tools',exact:true}).click();const menu=d.getByRole('navigation',{name:'Tools',exact:true});for(const button of await menu.getByRole('button').all()){await expect(button).toHaveCSS('color','rgb(241, 239, 232)');await expect(button).toHaveCSS('font-size','16px');await expect(button).toHaveCSS('height','44px');}
 await page.screenshot({path:`outputs/today-visible-edges-${width}.png`,fullPage:true});
}));

for (const width of [360, 390, 416]) test(`Today efficient preview edits and shortcuts at ${width}px`, { timeout: 120000 }, async () => isolated(width, async page => {
  const dashboard = page.locator('.os-today-dashboard');
  await expect(dashboard).toBeVisible();
  await page.evaluate(() => window.circle.updateState(s => {
    const a = window.api;
    s = a.updateHabitDefinitionParts(a.addHabitDefinition(s, 'preview-habit').state, 'preview-habit', {action:'Read ten pages', cue:'After breakfast', identity:'A reader'});
    return a.updateTask(a.addTask(s, 'preview-task').state, 'preview-task', 'Book the dentist');
  }));
  await expect(dashboard.getByText('After breakfast', {exact:true})).toBeVisible();
  await expect(dashboard.getByText('Habit', {exact:true})).toHaveCount(0);
  assert.equal(await dashboard.locator('.os-day-hour').count(), 1, 'empty Log shows only the current hour');
  await dashboard.getByRole('button', {name:'Open tools',exact:true}).click();
  const tools = dashboard.getByRole('navigation', {name:'Tools',exact:true});
  for (const name of ['Notes','Deep Thoughts','Routine','Protocol','Log','Week']) await expect(tools.getByRole('button',{name,exact:true})).toBeVisible();
  await tools.getByRole('button',{name:'Notes',exact:true}).press('Escape');
  await expect(tools).toHaveCount(0);
  await expect(dashboard.getByRole('button',{name:'Open tools',exact:true})).toBeFocused();
  await dashboard.getByRole('button',{name:'Book the dentist',exact:true}).click();
  const edit = dashboard.getByRole('form',{name:'Edit item',exact:true});
  await expect(edit.getByRole('textbox',{name:'Action',exact:true})).toBeFocused();
  await edit.getByRole('textbox',{name:'Action',exact:true}).fill('Book a checkup');
  await edit.getByRole('button',{name:'Close edit'}).click();
  await page.reload(); await ready(page);
  await dashboard.getByRole('button',{name:'Book the dentist',exact:true}).click();
  await expect(edit.getByRole('textbox',{name:'Action',exact:true})).toHaveValue('Book a checkup');
  await edit.getByRole('button',{name:'Save',exact:true}).click();
  await expect(edit).toHaveCount(0);
  assert.equal(await page.evaluate(()=>window.circle.state.tasks.items['preview-task'].text),'Book a checkup');
  await dashboard.getByRole('button',{name:'After breakfast',exact:true}).click();
  await expect(edit.getByRole('textbox',{name:'Cue',exact:true})).toBeFocused();
  await edit.getByRole('textbox',{name:'Cue',exact:true}).fill('After lunch');
  await edit.getByRole('button',{name:'Save',exact:true}).click();
  await expect(edit).toHaveCount(0);
  assert.equal(await page.evaluate(()=>window.circle.state.habits.definitions['preview-habit'].identity),'A reader');
  await dashboard.getByRole('button',{name:'Complete: Read ten pages',exact:true}).click();
  const done = dashboard.locator('.os-day-done');
  await done.locator('summary').click();
  await expect(done.getByText('After lunch',{exact:true})).toHaveCount(0);
  await done.getByRole('button',{name:'Undo: Read ten pages',exact:true}).click();
  await expect(dashboard.getByRole('button',{name:'Complete: Read ten pages',exact:true})).toBeVisible();
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.screenshot({path:`outputs/today-efficient-${width}.png`,fullPage:true});
}));

for (const kind of ['task','habit']) test(`Today save acknowledgement regression ${kind}`, {timeout:120000}, async()=>isolated(390,async page=>{
  await page.evaluate(kind=>window.circle.updateState(s=>kind==='task'?window.api.updateTask(window.api.addTask(s,'save-audit').state,'save-audit','Original action'):window.api.updateHabitDefinitionParts(window.api.addHabitDefinition(s,'save-audit').state,'save-audit',{action:'Original action',cue:'After breakfast',identity:'A reader'})),kind);
  const d=page.locator('.os-today-dashboard'),edit=d.getByRole('form',{name:'Edit item',exact:true});
  for(let i=0;i<5;i++){
    await d.getByRole('button',{name:i?'Edited '+(i-1):'Original action',exact:true}).click();
    await edit.getByRole('textbox',{name:'Action',exact:true}).fill('Edited '+i);
    await edit.getByRole('button',{name:'Save',exact:true}).click();await expect(edit).toHaveCount(0);
    await expect(d.getByRole('button',{name:'Edited '+i,exact:true})).toBeFocused();
  }
  const before=await page.evaluate(kind=>kind==='task'?window.circle.state.tasks.items['save-audit'].updatedAt:window.circle.state.habits.definitions['save-audit'].updatedAt,kind);
  await d.getByRole('button',{name:'Edited 4',exact:true}).click();await edit.getByRole('button',{name:'Save',exact:true}).click();await expect(edit).toHaveCount(0);
  assert.equal(await page.evaluate(kind=>kind==='task'?window.circle.state.tasks.items['save-audit'].updatedAt:window.circle.state.habits.definitions['save-audit'].updatedAt,kind),before);
  await d.getByRole('button',{name:'Edited 4',exact:true}).click();await edit.getByRole('textbox',{name:'Action',exact:true}).press('Escape');await expect(d.getByRole('button',{name:'Edited 4',exact:true})).toBeFocused();
  await d.getByRole('button',{name:'Edited 4',exact:true}).click();await edit.getByRole('textbox',{name:'Action',exact:true}).fill('Durable edit');
  await page.evaluate(()=>{const original=Storage.prototype.removeItem;Storage.prototype.removeItem=function(key){if(key.includes('today-draft-edit-'))throw Error('Synthetic cleanup failure');return original.call(this,key);};});
  await edit.getByRole('button',{name:'Save',exact:true}).click();await expect(edit).toHaveCount(0);await expect(d.getByRole('button',{name:'Durable edit',exact:true})).toBeFocused();
  await page.reload();await ready(page);await d.getByRole('button',{name:'Durable edit',exact:true}).click();await expect(edit.getByRole('textbox',{name:'Action',exact:true})).toHaveValue('Durable edit');await edit.getByRole('button',{name:'Save',exact:true}).click();await expect(edit).toHaveCount(0);
},{strictMode:true,reducedMotion:'no-preference'}));

for (const width of [320,390,1024]) test(`remaining consistency roles and targets at ${width}px`, {timeout:90000},async()=>isolated(width,async page=>{
  const d=page.locator('.os-today-dashboard');
  await page.evaluate(()=>window.circle.updateState(s=>window.api.updateTask(window.api.addTask(s,'role-task').state,'role-task','Read a page')));
  const words=d.getByRole('button',{name:'Read a page',exact:true});
  const metrics=el=>{const s=getComputedStyle(el);return [s.fontSize,s.fontWeight,s.lineHeight,s.letterSpacing];};
  const read=await words.evaluate(metrics);await words.click();
  const edit=d.getByRole('form',{name:'Edit item',exact:true}),action=edit.getByRole('textbox',{name:'Action',exact:true});
  assert.deepEqual(await action.evaluate(metrics),read);
  assert.deepEqual(read,['18px','700','23.4px','normal']);
  const targets=await edit.locator('button').evaluateAll(nodes=>nodes.map(el=>{const r=el.getBoundingClientRect();return {w:r.width,h:r.height,left:r.left,right:r.right};}));
  assert.ok(targets.every(r=>r.w>=44&&r.h>=44));assert.ok(targets[0].right<=targets[1].left);
  await action.fill('');await expect(edit.getByRole('button',{name:'Save',exact:true})).toBeDisabled();
  await action.fill('Long action words '.repeat(10));await edit.getByRole('button',{name:'Close edit',exact:true}).click();await words.click();await expect(action).toHaveValue('Long action words '.repeat(10));
  await edit.getByRole('button',{name:'Close edit',exact:true}).click();
  await page.evaluate(()=>window.circle.updateState(s=>window.api.updateHabitDefinitionParts(window.api.addHabitDefinition(s,'role-habit').state,'role-habit',{action:'Read a line',cue:'After breakfast',identity:''})));
  const cue=d.getByRole('button',{name:'After breakfast',exact:true}),cueRead=await cue.evaluate(metrics);await cue.click();
  assert.deepEqual(await edit.getByRole('textbox',{name:'Cue',exact:true}).evaluate(metrics),cueRead);
  await edit.getByRole('button',{name:'Close edit',exact:true}).click();
  async function heading(selector){const h=page.locator(selector);await expect(h).toBeVisible();assert.deepEqual(await h.evaluate(metrics),['28px','700','33.6px','-0.42px']);}
  await d.getByRole('button',{name:'Note',exact:true}).click();await heading('.os-note-page .os-writing-heading');
  await page.locator('.os-note-page').getByRole('button',{name:'Trash',exact:true}).click();await heading('.os-note-page .os-writing-heading');
  const nav=page.getByRole('navigation',{name:'Circle OS',exact:true});await nav.getByRole('link',{name:'Today',exact:true}).click();
  await d.getByRole('button',{name:'Log',exact:true}).click();await page.locator('.os-log-page:not(.os-log-week)').getByRole('button',{name:'History',exact:true}).click();await heading('.os-log-history-page .os-page-heading h2');
  await page.locator('.os-log-history-page').getByRole('button',{name:'Log',exact:true}).click();await page.getByRole('button',{name:'Open Week',exact:true}).click();await page.getByRole('button',{name:'Week display options',exact:true}).click();await page.locator('.os-week-overview').getByRole('button',{name:'History',exact:true}).click();await heading('.os-week-history-page .os-page-heading h2');
  await nav.getByRole('link',{name:'Home',exact:true}).click();await page.getByRole('button',{name:'Quick Add',exact:true}).click();const text=page.getByRole('textbox',{name:'Text to save',exact:true});await text.fill('a'.repeat(241));await page.getByRole('button',{name:'Choose where to save',exact:true}).click();await page.getByRole('group',{name:'Save as',exact:true}).getByRole('button',{name:'Task',exact:true}).click();
  const error=page.getByRole('alert');await expect(error).toContainText('240');assert.deepEqual((await error.evaluate(metrics)).slice(0,3),['16px','400','24px']);await expect(text).toHaveValue('a'.repeat(241));
  assert.equal(await error.evaluate(el=>{const r=el.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&el.scrollWidth<=el.clientWidth+1;}),true);
  await page.screenshot({path:`outputs/consistency-home-error-${width}.png`,fullPage:true});
}));

test('Today failed local edit retains words and retries', {timeout:120000}, async()=>isolated(390,async page=>{
  await page.evaluate(()=>window.circle.updateState(s=>window.api.updateTask(window.api.addTask(s,'failed-inline').state,'failed-inline','Original words')));
  const d=page.locator('.os-today-dashboard'),edit=d.getByRole('form',{name:'Edit item',exact:true});
  await d.getByRole('button',{name:'Original words',exact:true}).click();await edit.getByRole('textbox',{name:'Action',exact:true}).fill('Retry these words');
  await page.evaluate(()=>{window.savedPut=IDBObjectStore.prototype.put;window.savedStorage=Storage.prototype.setItem;IDBObjectStore.prototype.put=function(...args){if(this.name==='state')throw Error('Synthetic state failure');return window.savedPut.apply(this,args);};Storage.prototype.setItem=function(key,value){if(key.includes('circle-os-state-v2'))throw Error('Synthetic quota');return window.savedStorage.call(this,key,value);};});
  await edit.getByRole('button',{name:'Save',exact:true}).click();await expect(edit.getByRole('alert')).toContainText('Could not save');await expect(edit.getByRole('textbox',{name:'Action',exact:true})).toHaveValue('Retry these words');
  await expect.poll(()=>page.evaluate(()=>window.circle.state.tasks.items['failed-inline'].text)).toBe('Original words');
  await page.evaluate(()=>{IDBObjectStore.prototype.put=window.savedPut;Storage.prototype.setItem=window.savedStorage;});
  await edit.getByRole('button',{name:'Save',exact:true}).click();await expect(edit).toHaveCount(0);await page.reload();await ready(page);await expect(d.getByRole('button',{name:'Retry these words',exact:true})).toBeVisible();
},{strictMode:true,reducedMotion:'no-preference'}));

test('Today shortcut destinations and stale edit recovery', {timeout:120000}, async () => isolated(390, async page => {
  const dashboard = page.locator('.os-today-dashboard');
  for (const [name, selector] of [['Notes','.os-note-open'],['Deep Thoughts','.os-deep-thoughts-page'],['Routine','.os-routine-open'],['Protocol','.os-protocol-home'],['Log','.os-log-page:not(.os-log-week)'],['Week','.os-week-overview']]) {
    await dashboard.getByRole('button',{name:'Open tools',exact:true}).click();
    await dashboard.getByRole('navigation',{name:'Tools',exact:true}).getByRole('button',{name,exact:true}).click();
    await expect(page.locator(selector)).toBeVisible();
    await page.getByRole('navigation',{name:'Circle OS',exact:true}).getByRole('link',{name:'Today',exact:true}).click();
    await expect(dashboard).toBeVisible();
  }
  await page.evaluate(()=>window.circle.updateState(s=>window.api.updateTask(window.api.addTask(s,'stale-preview').state,'stale-preview','Original words')));
  await dashboard.getByRole('button',{name:'Original words',exact:true}).click();
  const edit=dashboard.getByRole('form',{name:'Edit item'});
  await edit.getByRole('textbox',{name:'Action',exact:true}).fill('');
  await expect(edit.getByRole('button',{name:'Save',exact:true})).toBeDisabled();
  await edit.getByRole('textbox',{name:'Action',exact:true}).fill('My proposal');
  await page.evaluate(()=>window.circle.updateState(s=>window.api.updateTask(s,'stale-preview','Newer words')));
  await edit.getByRole('button',{name:'Save',exact:true}).click();
  await expect(edit.getByRole('alert')).toContainText('changed');
  await expect(edit.getByRole('textbox',{name:'Action',exact:true})).toHaveValue('My proposal');
  await edit.getByRole('button',{name:'Use saved words',exact:true}).click();
  await expect(edit.getByRole('textbox',{name:'Action',exact:true})).toHaveValue('Newer words');
}));

for (const width of [320, 360, 390, 416, 1024]) test(`Today redesign quick actions, pins and Week at ${width}px`, { timeout: 120000 }, async () => isolated(width, async page => {
  const dashboard = page.locator('.os-today-dashboard');
  await expect(dashboard).toBeVisible();
  await expect(dashboard.getByRole('navigation', { name: 'All tools' })).toHaveCount(0);
  for (const name of ['Manage', 'All notes', 'Open Log']) await expect(dashboard.getByRole('button', { name, exact: true })).toHaveCount(0);
  const baselines = await dashboard.locator('.os-day-section-title').evaluateAll(rows => rows.map(row => {
    const markers = [...row.querySelectorAll('h2, h2 button')].map(node => { const marker = document.createElement('i'); marker.style.cssText = 'display:inline-block;width:0;height:0;padding:0;margin:0;vertical-align:baseline'; node.prepend(marker); return marker; });
    const delta = Math.abs(markers[0].getBoundingClientRect().top - markers[1].getBoundingClientRect().top);
    markers.forEach(marker => marker.remove()); return delta;
  }));
  assert.ok(baselines.every(delta => delta < 1), JSON.stringify(baselines));
  await dashboard.getByRole('button', { name: '+ Add task', exact: true }).click();
  await expect(dashboard.getByRole('dialog')).toBeVisible();
  const task = dashboard.getByRole('form', { name: 'Quick task' });
  await task.locator('textarea').fill('Call the family');
  await finishTodayCapture(task);
  await expect(dashboard.getByRole('button', { name: 'Complete: Call the family', exact: true })).toBeVisible();
  const rowGeometry = await dashboard.locator('.os-day-item').first().evaluate(el => ({
    shell: el.querySelector('.os-creative-button-shell').getBoundingClientRect().width,
    copy: el.querySelector('.os-day-item-text').getBoundingClientRect().width,
  }));
  assert.equal(rowGeometry.shell, 44);
  assert.ok(rowGeometry.copy >= 100, 'task words receive the available row width');
  assert.ok(await dashboard.locator('.os-day-rail button').evaluateAll(nodes => nodes.every(node => node.getBoundingClientRect().width >= 44)));
  await dashboard.getByRole('button', { name: 'Complete: Call the family', exact: true }).click();
  await dashboard.getByText('Done ·', { exact: false }).click();
  await expect(dashboard.getByRole('button', { name: 'Undo: Call the family', exact: true })).toBeVisible();
  await dashboard.getByRole('button', { name: '+ New note', exact: true }).click();
  const note = dashboard.getByRole('form', { name: 'Quick note' });
  await note.locator('textarea').last().fill('Remember the appointment');
  await finishTodayCapture(note);
  await expect(dashboard.locator('.os-day-note-preview')).toContainText('Remember the appointment');
  await expect(dashboard.locator('.os-day-note-preview span')).toHaveCSS('color', 'rgb(241, 239, 232)');
  await dashboard.getByRole('button', { name: 'Pin note', exact: true }).click();
  await expect(dashboard.getByRole('button', { name:'Unpin note', exact:true })).toHaveCSS('color', 'rgb(227, 107, 55)');
  await expect(dashboard.locator('.os-day-note-preview')).toContainText('Pinned');
  const pinned = await page.evaluate(() => localStorage.getItem(window.api.accountStorageKey(window.api.getAccountScope(), 'circle-os-note-pin-v1')));
  assert.ok(pinned);
  await page.reload(); await ready(page);
  await expect(dashboard.locator('.os-day-note-preview')).toContainText('Pinned');
  await dashboard.getByRole('button', { name: 'Next week', exact: true }).click();
  await expect(dashboard.getByRole('region', { name: 'Log', exact: true })).toHaveCount(0);
  await dashboard.getByRole('button', { name: '+ New note', exact: true }).click();
  await note.locator('textarea').last().fill('A note for next week');
  const destination = await page.evaluate(() => JSON.parse(localStorage.getItem(window.api.accountStorageKey(window.api.getAccountScope(), 'circle-os-today-draft-note-v1'))).day);
  await finishTodayCapture(note);
  await expect.poll(() => page.evaluate(() => window.writing.history.find(entry => entry.content.body === 'A note for next week')?.attribution.day)).toBe(destination);
  await expect(dashboard.locator('.os-day-note-preview')).toContainText('Remember the appointment');
  await dashboard.getByRole('button', { name: 'Unpin note', exact: true }).click();
  await expect(dashboard.getByRole('button', { name:'Pin note', exact:true })).toHaveCSS('color', 'rgb(241, 239, 232)');
  await expect(dashboard.locator('.os-day-note-preview')).toContainText('A note for next week');
  await dashboard.locator('.os-day-note-preview').click();
  await expect(page.locator('.os-note-open').getByRole('textbox', { name: 'Write a note', exact: true })).toHaveValue('A note for next week');
  await expect(page.locator('.os-note-open').getByRole('textbox', { name:'Write a note', exact:true })).toHaveCSS('color', 'rgb(241, 239, 232)');
  await page.locator('.os-note-open').getByRole('button', { name: 'Back', exact: true }).click();
  await page.locator('.os-note-open').getByRole('button', { name: 'Back', exact: true }).click();
  await expect(dashboard).toBeVisible();
  await dashboard.getByRole('button', { name: 'Return to today', exact: true }).click();
  const addLog = dashboard.getByRole('button', { name: '+ Add activity', exact: true });
  if (await addLog.count()) {
    await addLog.click(); const log = dashboard.getByRole('form', { name: 'Quick log' });
    await log.locator('textarea').fill('Reading'); await finishTodayCapture(log);
    await expect(dashboard.getByRole('region', { name: 'Log', exact: true })).toContainText('Reading');
  }
  await page.screenshot({ path: `outputs/today-redesign-${width}.png`, fullPage: true });
  assert.ok(await dashboard.evaluate(el => el.scrollWidth <= el.clientWidth + 1), 'no horizontal overflow');
  await dashboard.getByRole('button', { name: 'Open Week', exact: true }).click();
  await expect(page.locator('.os-week-planner-day')).toHaveCount(7);
  await expect(page.locator('.os-week-goals-disclosure summary')).toBeVisible();
  assert.ok(await page.locator('.os-week-goals-disclosure > summary').evaluate(el => el.getBoundingClientRect().height >= 44));
  await expect(page.locator('.os-week-record > summary')).toHaveCSS('font-size', '18px');
  await page.screenshot({ path: `outputs/week-redesign-${width}.png`, fullPage: true });
}));
test('adopted Routine template renders real rows, source details and dated completion after reload',{timeout:90000},async()=>isolated(390,async page=>{
 await page.evaluate(async()=>{const{addRoutineTemplate}=await import('/app/os/routine-template-adoption.js');const{createTemplateDraft,createTemplateItem,createTemplatePage,fixedValue}=await import('/app/os/admin/template-model.js');const template=createTemplateDraft().template;template.title='A real Routine group';template.items[0].action='Read a page';template.items[0].identity='A reader';template.items.push({...createTemplateItem('task'),action:'Water a plant',cue:fixedValue('At seven')});const q={...createTemplatePage('short-text'),question:'Why this group?',purpose:'reflection'};template.pages.push(q);window.circle.updateState(s=>addRoutineTemplate(s,{template,sourceId:'synthetic-routine',version:2,operationId:'real-routine-fixture',ongoing:true,answers:{[q.answerKey]:'A quiet practice'}}).state);});
 await openRoutineTool(page);const row=page.locator('.os-repeated-habit').filter({has:page.getByRole('textbox',{name:'Edit habit: Read a page',exact:true})});const task=page.locator('.os-task-row').filter({has:page.getByRole('textbox',{name:'Edit task: Water a plant',exact:true})});await expect(task.getByText('At seven',{exact:true})).toBeVisible();
 for(const item of [row,task]){const positions=await item.evaluate(el=>({copy:el.querySelector('textarea').getBoundingClientRect().top,tick:el.querySelector('.os-row-tick').getBoundingClientRect().top}));assert.ok(Math.abs(positions.copy-positions.tick)<14,'source details must not move completion away from the action');}
 const before=await page.evaluate(()=>({evidence:window.circle.state.evidence,records:window.circle.state.templateAdoptions,habit:Object.values(window.circle.state.habits.definitions).find(h=>h.action==='Read a page')}));
 await row.locator('.os-template-source > summary').click();await expect(row.locator('.os-template-source-copy')).toContainText('A quiet practice');await expect(row.getByRole('link',{name:'Open original template',exact:true})).toHaveAttribute('href','/os/catalog/read?id=synthetic-routine&version=2');await page.getByRole('button',{name:'Record',exact:true}).focus();
 const after=await page.evaluate(()=>({evidence:window.circle.state.evidence,records:window.circle.state.templateAdoptions,habit:Object.values(window.circle.state.habits.definitions).find(h=>h.action==='Read a page')}));assert.deepEqual(after,before,'reading a source saves no personal evidence');
 await page.locator('.os-habit-session').screenshot({path:'outputs/routine-template-adopted-390.png'});
 await row.getByRole('button',{name:'Mark done: Read a page',exact:true}).click();await task.getByRole('button',{name:'Complete task: Water a plant',exact:true}).click();await expect(task).toHaveCount(0);await page.reload();await ready(page);await openRoutineTool(page);await expect(page.getByRole('button',{name:'Undo: Read a page',exact:true})).toBeVisible();
 assert.equal(await page.evaluate(()=>Object.keys(window.circle.state.templateAdoptions).length),1);assert.equal(await page.evaluate(()=>Object.values(window.circle.state.tasks.completions).filter(c=>c.completed).length),1);
}));
for(const width of [390,320])test(`Letters device lifecycle and geometry ${width}`,{timeout:120000},async()=>isolated(width,async(page,context)=>{
  await page.evaluate(()=>window.navigate('/os/mirror'));
  const letters=page.getByRole('region',{name:'Letters through time',exact:true});
  await letters.getByRole('button',{name:'Write a letter',exact:true}).click();
  const title=letters.getByRole('textbox',{name:'Title, optional',exact:true}),body=letters.getByRole('textbox',{name:'Letter',exact:true});
  await expect(body).toBeFocused();
  await expect(letters.getByRole('button',{name:'Seal letter',exact:true})).toBeDisabled();
  const emptyGeometry=await body.evaluate(el=>({width:el.getBoundingClientRect().width,parent:el.parentElement.getBoundingClientRect().width,height:el.getBoundingClientRect().height}));
  assert.ok(Math.abs(emptyGeometry.width-emptyGeometry.parent)<1,'letter uses full content width');assert.ok(emptyGeometry.height>=81,'empty letter offers three lines');
  await expect(letters.locator('.os-letter-date')).toContainText('Open on ·');
  await title.fill('A title-only letter');
  if(width===320){
    await letters.locator('.os-letter-date').click();
    await letters.getByLabel('Delivery date',{exact:true}).fill('2000-01-01');
    await letters.getByRole('button',{name:'Seal letter',exact:true}).click();
    await expect(letters.getByRole('alert')).toHaveText('Choose a future date.');await expect(page.locator('.os-feedback-bar')).toHaveCount(0);
    await letters.getByRole('button',{name:'1 month',exact:true}).click();
    await expect(letters.getByRole('alert')).toHaveCount(0);
  }
  await letters.getByRole('button',{name:'Back',exact:true}).click();
  await expect(letters.getByRole('button',{name:'Continue letter',exact:true})).toBeFocused();
  await page.reload();await ready(page);
  await letters.getByRole('button',{name:'Continue letter',exact:true}).click();
  await expect(title).toHaveValue('A title-only letter');await expect(body).toHaveValue('');
  await expect(letters.locator('.os-letter-date')).toHaveCSS('font-size','16px');
  await expect.poll(()=>letters.locator('.os-page-primary-action').evaluate(el=>el.getBoundingClientRect().height)).toBeGreaterThanOrEqual(51.99);
  const geometry=await letters.locator('.os-letters-session').evaluate(el=>{
    const frame=el.getBoundingClientRect(),editor=el.querySelector('textarea'),style=getComputedStyle(editor),primary=el.querySelector('.os-page-primary-action');
    const bounds=editor.getBoundingClientRect();return {anchor:bounds.left-frame.left-1,top:bounds.top-frame.top-1,size:style.fontSize,weight:style.fontWeight,radius:getComputedStyle(el).borderRadius,target:primary.getBoundingClientRect().height,height:frame.height};
  });
  console.log('Letter geometry',width,geometry);assert.ok(Math.abs(geometry.anchor-24)<1);assert.ok(Math.abs(geometry.top-24)<1);assert.equal(geometry.size,'18px');assert.equal(geometry.weight,'700');assert.ok(geometry.target>=51.99);
  await letters.screenshot({path:`outputs/letters-writing-${width}.png`});
  const date=(await letters.locator('.os-letter-date-label').innerText()).replace('Open on · ','');
  await letters.getByRole('button',{name:'Seal letter',exact:true}).click();
  await expect(letters.getByRole('heading',{name:`Seal this letter until ${date.replace('⌄','').trim()}?`,exact:true})).toBeVisible();
  await letters.getByRole('button',{name:'Keep writing',exact:true}).click();await expect(title).toHaveValue('A title-only letter');
  await letters.getByRole('button',{name:'Seal letter',exact:true}).click();
  await expect(letters.getByRole('heading',{name:/Seal this letter until/})).toBeVisible();
  await page.evaluate(()=>{window.letterNativeTransaction=IDBDatabase.prototype.transaction;IDBDatabase.prototype.transaction=function(...args){if(this.name.includes('circle-letters')&&args[1]==='readwrite')throw Error('Synthetic letter save failure');return window.letterNativeTransaction.apply(this,args);};});
  await letters.getByRole('button',{name:'Seal letter',exact:true}).click();
  await expect(page.locator('.os-feedback-bar')).toContainText('Synthetic letter save failure');
  await expect(letters.getByRole('heading',{name:/Seal this letter until/})).toBeVisible();
  await page.evaluate(()=>{IDBDatabase.prototype.transaction=window.letterNativeTransaction;});
  await page.getByRole('button',{name:'Try again',exact:true}).click();
  await expect(letters).toHaveCount(0);
  const saved=await page.evaluate(async()=>{const {letterTransaction}=await import('/app/os/letter-store.ts');return await letterTransaction(window.api.getAccountScope());});
  assert.equal(Object.keys(saved.letters).length,1);assert.equal(saved.draft,null);
  const record=Object.values(saved.letters)[0];
  await page.clock.setFixedTime(new Date(`${record.date}T06:00:00+07:00`));
  await page.evaluate(()=>window.dispatchEvent(new Event('focus')));
  await expect(letters.getByRole('button',{name:'Open letter',exact:true})).toBeVisible();
  if(width===390){const touch=await context.newCDPSession(page),box=await page.locator('.os-feedback-bar').boundingBox();await touchTravel(touch,[{x:box.x+30,y:box.y+box.height-10},{x:box.x+30,y:box.y+box.height-30},{x:box.x+30,y:Math.max(0,box.y+box.height-75)}]);await touch.detach();}
  else await page.getByRole('button',{name:'Dismiss letter notice',exact:true}).click();
  await expect(page.locator('.os-feedback-bar')).toHaveCount(0);
  await page.reload();await ready(page);await expect(page.locator('.os-feedback-bar')).toHaveCount(0);
  await context.setOffline(true);
  await letters.getByRole('button',{name:'Open letter',exact:true}).click();
  await expect(letters.getByRole('heading',{name:'A title-only letter',exact:true})).toBeVisible();
  await expect(letters.getByRole('heading',{name:'A title-only letter',exact:true})).toHaveCSS('letter-spacing','-0.42px');
  await expect(letters.locator('.os-letter-reading p')).toHaveCount(0);
  await expect(letters.getByText(/Written /)).toBeVisible();
  await letters.screenshot({path:`outputs/letters-reading-${width}.png`});
  await letters.getByRole('button',{name:'Back',exact:true}).click();
  await letters.getByRole('button',{name:'Write a letter',exact:true}).click();
  await title.fill('Clear me');await body.fill('Words to clear');await title.fill('');await body.fill('');
  await letters.getByRole('button',{name:'Back',exact:true}).click();
  await context.setOffline(false);await page.reload();await ready(page);
  await expect(letters.getByRole('button',{name:'Write a letter',exact:true})).toBeVisible();
  await letters.getByRole('button',{name:'Received letters',exact:true}).click();
  await letters.getByRole('button',{name:/A title-only letter/}).click();
  await expect(letters.getByRole('heading',{name:'A title-only letter',exact:true})).toBeVisible();
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.evaluate(()=>window.api.activateAccountScope('letters-other-account'));
  await expect(letters.getByRole('button',{name:'Write a letter',exact:true})).toBeVisible();
  await expect(letters.getByText('A title-only letter',{exact:true})).toHaveCount(0);
},{feedback:true,clock:true,strictMode:true,reducedMotion:width===390?'no-preference':'reduce'}));

test('Letters local transactions reject competing drafts and late account writes',{timeout:60000},async()=>isolated(390,async page=>{
  const result=await page.evaluate(async()=>{
    const model=await import('/app/os/letter-model.js'),{letterTransaction}=await import('/app/os/letter-store.ts');
    const scope=window.api.getAccountScope(),now=new Date(),a={...model.newLetterDraft('contender-a',now),title:'First tab'},b={...model.newLetterDraft('contender-b',now),title:'Second tab'};
    const outcomes=await Promise.allSettled([a,b].map(draft=>letterTransaction(scope,state=>model.writeLetterDraft(state,0,draft,now.toISOString()))));
    const ledger=await letterTransaction(scope),draft=ledger.draft;
    await Promise.all([letterTransaction(scope,state=>model.sealLetter(state,draft)),letterTransaction(scope,state=>model.sealLetter(state,draft))]);
    const sealed=await letterTransaction(scope);
    window.api.activateAccountScope('letters-switched');
    const late=await Promise.allSettled([letterTransaction(scope,state=>model.openLetter(state,draft.id,new Date(Date.now()+86400000)))]);
    const other=await letterTransaction(window.api.getAccountScope());
    return {outcomes:outcomes.map(r=>r.status),count:Object.keys(sealed.letters).length,late:late[0].status,other:Object.keys(other.letters).length};
  });
  assert.deepEqual(result.outcomes.sort(),['fulfilled','rejected']);assert.equal(result.count,1);assert.equal(result.late,'rejected');assert.equal(result.other,0);
}));

test('Letters notice priority, cross-page opening and long writing',{timeout:120000},async()=>isolated(320,async page=>{
  await page.clock.setFixedTime(new Date('2026-12-22T12:00:00+07:00'));
  await page.evaluate(async()=>{
    const model=await import('/app/os/letter-model.js'),{letterTransaction}=await import('/app/os/letter-store.ts');
    const yesterday=new Date('2026-12-21T12:00:00+07:00');
    const draft={...model.newLetterDraft('notice-letter',yesterday),title:'A delivered letter',body:'A long received letter. '.repeat(100)};
    await letterTransaction(window.api.getAccountScope(),state=>model.sealLetter(model.writeLetterDraft(state,state.revision,draft,yesterday.toISOString()),draft,yesterday));
    window.dispatchEvent(new Event('focus'));
  });
  const bar=page.locator('.os-feedback-bar');await expect(bar).toContainText('A letter from your past self is ready.');
  assert.ok(await bar.evaluate(el=>el.getBoundingClientRect().right<=innerWidth));
  await page.evaluate(()=>window.testLetterNotice({message:'Synthetic blocking error',tone:'error',action:{label:'Resolve',run:()=>window.testLetterNotice(null)}}));
  await expect(bar).toContainText('Synthetic blocking error');await expect(bar.getByRole('button',{name:'Dismiss letter notice'})).toHaveCount(0);
  await bar.getByRole('button',{name:'Resolve',exact:true}).click();await expect(bar).toContainText('A letter from your past self is ready.');
  await page.evaluate(()=>window.testLetterNotice({message:'Synthetic progress',tone:'progress'}));
  await expect(bar).toContainText('Synthetic progress');await page.evaluate(()=>window.testLetterNotice(null));
  await expect(bar).toContainText('A letter from your past self is ready.');
  await page.evaluate(()=>{window.letterOpenTransaction=IDBDatabase.prototype.transaction;IDBDatabase.prototype.transaction=function(...args){if(this.name.includes('circle-letters')&&args[1]==='readwrite')throw Error('Synthetic open failure');return window.letterOpenTransaction.apply(this,args);};});
  await bar.getByRole('button',{name:'Open',exact:true}).click();
  const letters=page.getByRole('region',{name:'Letters through time',exact:true});
  await expect(bar).toContainText('Synthetic open failure');
  assert.equal(await page.evaluate(async()=>{const {letterTransaction}=await import('/app/os/letter-store.ts');return (await letterTransaction(window.api.getAccountScope())).letters['notice-letter'].openedAt;}),null);
  await page.evaluate(()=>{IDBDatabase.prototype.transaction=window.letterOpenTransaction;});
  await bar.getByRole('button',{name:'Try again',exact:true}).click();
  await expect(letters.getByRole('heading',{name:'A delivered letter',exact:true})).toBeVisible();await expect(bar).toHaveCount(0);
  assert.ok(await letters.locator('.os-letters-session').evaluate(el=>el.getBoundingClientRect().height>1000));
  await page.evaluate(async()=>{
    const model=await import('/app/os/letter-model.js'),{letterTransaction}=await import('/app/os/letter-store.ts'),yesterday=new Date('2026-12-21T12:00:00+07:00');
    const draft={...model.newLetterDraft('second-notice',yesterday),title:'Another delivered letter'};
    await letterTransaction(window.api.getAccountScope(),state=>model.sealLetter(model.writeLetterDraft(state,state.revision,draft,yesterday.toISOString()),draft,yesterday));window.dispatchEvent(new Event('focus'));
  });
  await expect(bar).toContainText('A letter from your past self is ready.');await bar.getByRole('button',{name:'Open',exact:true}).click();
  await expect(letters.getByRole('heading',{name:'Another delivered letter',exact:true})).toBeVisible();
  await letters.getByRole('button',{name:'Back',exact:true}).click();
  await letters.getByRole('button',{name:'Write a letter',exact:true}).click();
  await letters.getByRole('textbox',{name:'Letter',exact:true}).fill('Long draft text. '.repeat(120));
  await expect.poll(()=>letters.getByRole('textbox',{name:'Letter',exact:true}).evaluate(el=>el.clientHeight>=el.scrollHeight-1)).toBe(true);
  const natural=await letters.getByRole('textbox',{name:'Letter',exact:true}).evaluate(el=>({height:el.clientHeight,scroll:el.scrollHeight,size:getComputedStyle(el).fontSize}));
  assert.ok(natural.height>=natural.scroll-1);assert.equal(natural.size,'18px');assert.ok(natural.height>1000);
  await letters.getByRole('button',{name:'Back',exact:true}).click();
  await page.evaluate(()=>window.navigate('/os/today'));await page.evaluate(()=>window.navigate('/os/mirror'));
  await letters.getByRole('button',{name:'Continue letter',exact:true}).click();
  await expect(letters.getByRole('textbox',{name:'Letter',exact:true})).toHaveValue('Long draft text. '.repeat(120));
  await letters.getByRole('button',{name:'Back',exact:true}).click();
},{feedback:true,clock:true}));

before(async()=>{
  server=await createServer({configFile:false,cacheDir:"outputs/.vite-writing-tests",define:{"process.env":JSON.stringify({
    NODE_ENV:"development", NEXT_PUBLIC_CIRCLE_WRITING_SYNC:"enabled", NEXT_PUBLIC_CIRCLE_REFLECT_SYNC:process.env.CIRCLE_TEST_REFLECT_SYNC==='1'?'enabled':'disabled', CIRCLE_IMPRINT_HOSTED_REVIEW: hostedImprintReview ? "enabled" : "disabled",
    CIRCLE_COMBINED_SYNC_PREVIEW_HOST: routineSyncFixture || timetableFixture ? "127.0.0.1" : "",
    NEXT_PUBLIC_CIRCLE_TIMETABLE_REVIEW: timetableFixture ? 'enabled' : 'disabled',
  })},
plugins:[react(),{name:"writing-ui-fixture",resolveId(id){if(id==="virtual:writing-ui")return "\0writing-ui.tsx";},load(id){if(id==="\0writing-ui.tsx")return useProductionCSS?harness.replace('import "/app/globals.css";','').replace('import "/app/os/os-app.css";','').replace('import "/app/os/content-glass.css";',''):harness;if(useProductionCSS&&["/app/os/protocol-setup.css","/app/os/routine-day-view.css", "/app/os/timetable-page.css", "/app/os/today/day-rail.css", "/app/os/today/today.css", "/app/os/explore/explore.css", "/app/os/home/home-actions.css", "/app/os/history/history.css", "/app/os/reflect-letters.css"].some(path=>id.replaceAll("\\", "/").endsWith(path)))return "";},
      configureServer(vite){vite.middlewares.use(async(request,response,next)=>{
        if(useProductionCSS&&request.url==="/fixture-production.css"){response.setHeader("Content-Type","text/css; charset=utf-8");response.end(productionStyles);return;}
        const pathname=request.url?.split("?")[0];
        const artwork=imprintAssets.get(pathname);
        if(artwork){
          response.setHeader("Content-Type",artwork.type);
          response.end(readFileSync(`docs/design/${artwork.file}`));return;
        }
        if(pathname==="/os/home/imprint-art/bone"||pathname==="/os/home/imprint-art/coordinates"){
          const bone=pathname.endsWith("/bone");
          response.setHeader("Content-Type",bone?"image/png":"application/octet-stream");
          response.end(readFileSync(`docs/design/personal-imprint-color-v1-sori-${bone?"bone.png":"coordinates.bin"}`));return;
        }
        if(!["/os","/os/home","/os/today","/os/mirror","/os/connect"].includes(pathname))return next();
        try{response.setHeader("Content-Type","text/html; charset=utf-8");response.end(await vite.transformIndexHtml("/os",'<meta name="viewport" content="width=device-width, initial-scale=1">'+(useProductionCSS?'<link rel="stylesheet" href="/fixture-production.css">':'')+'<div id="root"></div><script type="module" src="/@id/virtual:writing-ui"></script>'));}catch(cause){next(cause);}
      });}}],server:{host:"127.0.0.1",port:0,watch:{ignored:["**/.next/**","**/dist/**"]}},
    optimizeDeps:{include:["react","react-dom/client","next/link","next/navigation","next/dist/shared/lib/app-router-context.shared-runtime.js","next/dist/shared/lib/hooks-client-context.shared-runtime.js"]}});
  await server.listen();baseURL=`http://127.0.0.1:${server.httpServer.address().port}`;browser=await chromium.launch();
});
after(async()=>{await browser?.close();await server?.close();});
test('global History keeps Deep Thought editing and Trash available',{timeout:120000},async()=>isolated(390,async page=>{
  await page.evaluate(async()=>{const owner=window.writing.owner,at=new Date().toISOString(),draft={id:crypto.randomUUID(),entryId:crypto.randomUUID(),kind:'deep-thought',source:{questionId:'global-thought',question:'A saved question'},startedAt:at,attribution:{day:'2026-12-18',timeZone:'Asia/Bangkok',occurrenceAt:null},content:{title:'',body:'A saved answer',tags:[]},baseVersionId:null,baseGeneration:0};await window.writing.commit({owner,operationId:crypto.randomUUID(),at,type:'write-draft',draft,expectedDraftVersion:0});await window.writing.commit({owner,operationId:crypto.randomUUID(),at,type:'save',draft:{...draft,version:1}});});
  await page.evaluate(()=>window.navigate('/os/history'));const screen=page.locator('.os-global-history');
  await screen.getByRole('button',{name:/A saved question/}).click();await expect(page.locator('.os-deep-thoughts-page textarea')).toHaveValue('A saved answer');
  await page.getByRole('button',{name:'Move Deep Thought to Trash',exact:true}).click();
  await expect(screen.getByRole('heading',{name:'History',exact:true})).toBeVisible();
  await screen.getByRole('button',{name:'Open Trash',exact:true}).click();await screen.getByRole('button',{name:/A saved question/}).click();
  await screen.getByRole('button',{name:'Restore',exact:true}).click();await expect(screen.getByText('Trash is empty.',{exact:true})).toBeVisible();
}));
test('global History preserves Log corrections, previous goals and Protocol records',{timeout:120000},async()=>isolated(390,async page=>{
  await finishedProtocol(page);
  await page.evaluate(()=>window.circle.updateState(s=>({...s,days:{...s.days,'2020-01-01':{dateKey:'2020-01-01',title:'Past Log',timeBlocks:[{id:'past-log',start:'08:15',end:'09:00',activity:'Saved walk',title:'Saved walk',moments:['Saved moment'],createdAt:'2020-01-01T12:00:00Z',updatedAt:'2020-01-01T12:00:00Z'}]}},goals:{...s.goals,items:{...s.goals.items,legacy:{id:'legacy',scope:'week',dateKey:'2020-01-06',text:'Legacy goal',status:'open',createdAt:'2020-01-06T12:00:00Z'}}}})));
  await page.evaluate(()=>window.navigate('/os/history'));
  const screen=page.locator('.os-global-history');
  await screen.getByRole('button',{name:/Saved walk/}).click();
  await page.getByRole('button',{name:'Edit entry at 08:15',exact:true}).click();
  await page.getByRole('textbox',{name:'Past activity',exact:true}).fill('Corrected walk');
  await page.getByRole('button',{name:'Save changes',exact:true}).click();
  await expect(page.getByRole('textbox',{name:'Past activity',exact:true})).toHaveCount(0);
  await expect.poll(()=>page.evaluate(()=>window.circle.state.days['2020-01-01'].timeBlocks[0].title)).toBe('Corrected walk');
  await page.getByRole('button',{name:'History',exact:true}).click();
  await screen.getByRole('button',{name:/Legacy goal/}).click();await screen.getByRole('button',{name:'Manage previous goals',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Previous goals',exact:true})).toBeVisible();
  await page.locator('.os-log-week').getByRole('button',{name:'Back',exact:true}).click();
  await expect(screen.getByRole('heading',{name:'History',exact:true})).toBeVisible();
  await screen.locator('.os-history-record').filter({hasText:'Protocol'}).first().click();
  await expect(screen.getByText(/Synthetic required term 0/)).toBeVisible();await expect(screen.getByText(/Finished/)).toBeVisible();
  await expect(screen.getByText(/1\/1/)).toBeVisible();
  await screen.getByRole('button',{name:'Archive phase record',exact:true}).click();await screen.getByRole('button',{name:'Confirm archive',exact:true}).click();
  await expect.poll(()=>page.evaluate(()=>!!window.circle.state.protocol.runs['review-phase'].archivedAt)).toBe(true);
}));
test('global History replaces per-tool History and Trash entry interfaces',{timeout:120000},async()=>isolated(390,async page=>{
  for(const name of ['Notes','Deep Thoughts','Routine','Protocol','Log','Week']){
    await page.evaluate(()=>{window.navigate('/os/today');window.dispatchEvent(new PopStateEvent('popstate'));});await ready(page);
    await page.getByRole('button',{name:'Open tools',exact:true}).click();await page.getByRole('navigation',{name:'Tools',exact:true}).getByRole('button',{name,exact:true}).click();
    const opened=page.locator('.os-note-open, .os-routine-open, .os-log-open').filter({visible:true});
    await expect(opened.getByRole('button',{name:'History',exact:true})).toHaveCount(0);
    await expect(opened.getByRole('button',{name:'Trash',exact:true})).toHaveCount(0);
    await expect(opened.getByRole('button',{name:'Record',exact:true})).toHaveCount(0);
    await expect(opened.getByLabel('Past phases',{exact:true})).toHaveCount(0);
    if(name==='Week'){await opened.getByRole('button',{name:'Week display options',exact:true}).click();await expect(page.getByRole('group',{name:'Week display options'}).getByRole('button',{name:'History',exact:true})).toHaveCount(0);}
  }
}));
for(const width of [320,390]) test(`global History navigation, filters and writing recovery at ${width}px`,{timeout:120000},async()=>isolated(width,async page=>{
  await page.evaluate(async()=>{
    const owner=window.writing.owner,at=new Date().toISOString(),draft={id:crypto.randomUUID(),entryId:crypto.randomUUID(),kind:'note',source:null,startedAt:at,attribution:{day:'2026-12-18',timeZone:'Asia/Bangkok',occurrenceAt:null},content:{title:'History fixture',body:'Original words',tags:[]},baseVersionId:null,baseGeneration:0};
    await window.writing.commit({owner,operationId:crypto.randomUUID(),at,type:'write-draft',draft,expectedDraftVersion:0});
    await window.writing.commit({owner,operationId:crypto.randomUUID(),at,type:'save',draft:{...draft,version:1}});
  });
  await page.getByRole('button',{name:'Open tools',exact:true}).click();await page.getByRole('navigation',{name:'Tools',exact:true}).getByRole('button',{name:'History',exact:true}).click();
  const screen=page.locator('.os-global-history');await expect(screen.getByRole('heading',{name:'History',exact:true})).toBeVisible();
  await screen.getByRole('button',{name:'Find records',exact:true}).click();await screen.getByRole('searchbox').fill('History fixture');
  await screen.locator('.os-history-picker').first().locator(':scope > button').click();
  await screen.getByRole('menu',{name:'Type',exact:true}).getByRole('menuitemradio',{name:'Notes',exact:true}).click();
  await expect(screen.locator('.os-history-options.is-types button[aria-checked=true]')).toHaveCSS('color','rgb(227, 107, 55)');
  await expect(screen.locator('.os-history-options.is-types')).not.toContainText('✓');
  await expect(screen.locator('.os-history-icon-pill')).toHaveCSS('height','52px');
  await expect(screen).toHaveCSS('padding-left','24px');
  const alignment=await screen.evaluate(el=>{const title=el.querySelector('h1').getBoundingClientRect(),box=el.querySelector('.os-history-box').getBoundingClientRect(),pill=el.querySelector('.os-history-icon-pill').getBoundingClientRect(),controls=[...el.querySelectorAll('.os-history-picker')].map(item=>item.getBoundingClientRect());return {left:Math.abs(title.left-box.left),right:Math.abs(pill.right-box.right),controlTop:Math.abs(controls[0].top-controls[1].top)};});
  assert.ok(alignment.left<1&&alignment.right<1&&alignment.controlTop<1,JSON.stringify(alignment));
  await screen.locator('.os-history-picker').last().locator(':scope > button').click();
  await screen.getByRole('menu',{name:'Sort by',exact:true}).getByRole('menuitemradio',{name:'Date',exact:true}).click();
  await screen.getByLabel('Choose date range',{exact:true}).click();
  await screen.getByLabel('From',{exact:true}).fill('2026-12-20');await screen.getByLabel('To',{exact:true}).fill('2026-12-18');
  await expect(screen.getByRole('alert')).toContainText('Choose a valid start and end date');
  await screen.getByLabel('From',{exact:true}).fill('2026-12-18');await expect(screen.getByRole('alert')).toHaveCount(0);
  await screen.getByRole('button',{name:'History fixture',exact:false}).click();
  await expect(page.getByRole('textbox',{name:'Write a note',exact:true})).toHaveValue('Original words');
  await page.getByRole('textbox',{name:'Write a note',exact:true}).fill('Words saved before Back');
  await page.locator('.os-note-page').getByRole('button',{name:'Back',exact:true}).click();
  await expect(screen.getByRole('searchbox')).toHaveValue('History fixture');
  await expect(screen.getByRole('button',{name:/History fixture/})).toContainText('Words saved before Back');
  await page.evaluate(async()=>{const e=window.writing.history.find(r=>r.content.title==='History fixture');await window.writing.commit({owner:window.writing.owner,operationId:crypto.randomUUID(),at:new Date().toISOString(),type:'trash',entryId:e.id,expectedGeneration:e.generation});});
  await screen.getByRole('button',{name:'Open Trash',exact:true}).click();await screen.getByRole('button',{name:/History fixture/}).click();
  await page.evaluate(()=>{window.originalHistoryCommit=window.writing.commit;window.writing.commit=async()=>{throw new Error('Synthetic local write failure');};});
  await screen.getByRole('button',{name:'Restore',exact:true}).click();await expect(screen.getByRole('alert')).toContainText('Synthetic local write failure');
  await page.evaluate(()=>{window.writing.commit=window.originalHistoryCommit;});await screen.getByRole('button',{name:'Restore',exact:true}).click();
  await expect(screen.getByText('Trash is empty.',{exact:true})).toBeVisible();
  await screen.getByRole('button',{name:'Open History',exact:true}).click();await expect(screen.getByRole('button',{name:/History fixture/})).toBeVisible();
  await expect.poll(()=>screen.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
  if(width===390){
    await expect(check).toBeEnabled();
    await page.evaluate(async()=>{const e=window.writing.history.find(r=>r.content.title==='History fixture');await window.writing.commit({owner:window.writing.owner,operationId:crypto.randomUUID(),at:new Date().toISOString(),type:'trash',entryId:e.id,expectedGeneration:e.generation});});
    await screen.getByRole('button',{name:'Open Trash',exact:true}).click();await screen.getByRole('button',{name:/History fixture/}).click();
    await screen.getByRole('button',{name:'Delete forever',exact:true}).click();await screen.getByRole('button',{name:'Keep in Trash',exact:true}).click();await expect(screen.getByRole('button',{name:'Restore',exact:true})).toBeVisible();
    await screen.getByRole('button',{name:'Delete forever',exact:true}).click();await screen.getByRole('alertdialog').getByRole('button',{name:'Delete forever',exact:true}).click();await expect(screen.getByText('Trash is empty.',{exact:true})).toBeVisible();
  }
  await screen.screenshot({path:`outputs/global-history-${width}.png`});
  if(width===320){await page.evaluate(()=>window.api.activateAccountScope('synthetic-writer-b'));await expect.poll(()=>page.evaluate(()=>window.writing?.owner)).toBe('account:synthetic-writer-b');await expect(screen.getByRole('button',{name:/History fixture/})).toHaveCount(0);}
}));
async function open(page){await page.goto(`${baseURL}/os/today`,{waitUntil:"domcontentloaded",timeout:60_000});await page.waitForFunction(()=>Boolean(window.api),{},{timeout:60_000});}
test('adopted Protocol template renders on the real Protocol page and keeps fixed terms',{timeout:90000},async()=>isolated(390,async page=>{
 await page.evaluate(async()=>{const{startProtocolTemplate}=await import('/app/os/protocol-template-adoption.js');const{createTemplateDraft}=await import('/app/os/admin/template-model.js');const template=createTemplateDraft('protocol').template;template.title='Adopted reading';template.items[0].action='Read one page';window.circle.updateState(s=>startProtocolTemplate({...s,protocol:{...s.protocol,runs:{}}},{template,sourceId:'synthetic',version:1,operationId:'real-page-fixture',days:3,answers:{}}).state);});
 const tool=page.locator('.os-routine-open .os-protocol');await openRoutineTool(page,'Protocol');await expect(tool.getByText('Adopted reading',{exact:true})).toBeVisible();await expect(tool.getByText('Day 1 of 3',{exact:true})).toBeVisible();
 await tool.getByRole('button',{name:'Keep: Read one page',exact:true}).click();await expect(tool.getByRole('button',{name:'Undo: Read one page',exact:true})).toBeVisible();
 await tool.getByRole('button',{name:'Edit',exact:true}).click();await expect(tool.getByRole('textbox',{name:'Protocol name',exact:true})).toBeVisible();await expect(tool.getByRole('button',{name:'End',exact:true})).toBeVisible();await expect(tool.getByRole('textbox',{name:/Edit Non-negotiable/})).toHaveCount(0);await expect(tool.getByRole('button',{name:/Add a non-negotiable/})).toHaveCount(0);
 await page.reload();await ready(page);await openRoutineTool(page,'Protocol');await expect(tool.getByText('Adopted reading',{exact:true})).toBeVisible();await expect(tool.getByRole('button',{name:'Undo: Read one page',exact:true})).toBeVisible();
}));
test('Routine and Week open without legacy setup completion and preserve unfinished runs', { timeout: 90000 }, async () => isolated(390, async page => {
  const saved = await page.evaluate(() => {
    const runs = Object.fromEntries(['habit-building', 'week-setup'].map(id => {
      const chapter = window.api.publishedChapters.find(c => c.id === id);
      const run = { ...window.api.createChapterRun(chapter), status: 'in-progress', startedAt: new Date().toISOString() };
      return [run.runId, run];
    }));
    window.circle.updateState(s => ({ ...s, chapters: { ...s.chapters, runs: {
      ...Object.fromEntries(Object.entries(s.chapters.runs).filter(([key]) => !key.startsWith('habit-building@') && !key.startsWith('week-setup@'))), ...runs,
    } } }));
    return runs;
  });
  const verifyRuns = async () => {
    const runs = await page.evaluate(() => window.circle.state.chapters.runs);
    assert.deepEqual(Object.fromEntries(Object.entries(runs).filter(([key]) => key.startsWith('habit-building@') || key.startsWith('week-setup@'))), saved);
    assert.ok(!Object.values(runs).some(run => run.chapterId === 'routine-surface'), 'opening tools never saves their presentation run');
  };
  await openRoutineTool(page);
  await expect(page.getByRole('button', { name: 'Add to Routine', exact: true })).toBeVisible();
  await expect(page.locator('.os-habit-session .os-chapter-cover')).toHaveCount(0);
  await page.locator('.os-habit-session').getByRole('button', { name: 'Back', exact: true }).click();
  await page.getByRole('button', { name: 'Log', exact: true }).click();
  await page.getByRole('button', { name: 'Open Week', exact: true }).click();
  await page.locator('.os-week-goals-disclosure > summary').click();
  await expandWeekGoals(page);
  await expect(page.getByRole('button', { name: '+ Add goal', exact: true })).toBeVisible();
  await verifyRuns();
  await page.evaluate(() => history.replaceState(null, '', '/os'));
  await page.reload(); await ready(page); await openRoutineTool(page);
  await expect(page.getByRole('button', { name: 'Add to Routine', exact: true })).toBeVisible();
  await verifyRuns();
}, { account: false }));

test('completed Habit restores its result without replay on reopen and edit return', { timeout: 90000 }, async () => isolated(390, async page => {
  await page.evaluate(() => window.circle.updateState(s => {
    const added = window.api.addHabitDefinition(s, 'restored-result');
    const next = window.api.updateHabitDefinitionParts(added.state, added.id, {
      action: 'Read a line', cue: 'After breakfast', identity: 'I am a reader',
    });
    return window.api.toggleHabitForDay(next, added.id, window.api.getDateKey());
  }));
  const box = page.locator('.os-habit-session');
  const row = box.locator('.os-repeated-habit').filter({ has: page.getByRole('textbox', { name: 'Edit habit: Read a line', exact: true }) });
  const verifyArrival = async action => {
    await page.evaluate(() => {
      window.habitArrival = [];
      window.habitArrivalDone = false;
      const start = performance.now();
      const sample = () => {
        const row = [...document.querySelectorAll('.os-routine-open .os-repeated-habit')].find(el => el.querySelector('.os-habit-identity-copy')?.textContent === 'I am a reader');
        if (row && !row.classList.contains('is-editing')) {
          const result = row.querySelector('.os-habit-identity-copy');
          window.habitArrival.push({
            result: Number(getComputedStyle(result).opacity),
            action: Number(getComputedStyle(row.querySelector('.os-habit-action-copy')).opacity),
            fading: result.getAnimations().some(animation => animation.transitionProperty === 'opacity' && animation.playState === 'running'),
          });
        }
        if (performance.now() - start < 1200) requestAnimationFrame(sample);
        else window.habitArrivalDone = true;
      };
      requestAnimationFrame(sample);
    });
    await action();
    await page.waitForFunction(() => window.habitArrivalDone);
    const frames = await page.evaluate(() => window.habitArrival);
    assert.ok(frames.length > 0, 'observe the completed result during arrival');
    assert.ok(frames.every(frame => frame.result === 1 && frame.action === 0 && !frame.fading), 'restored wording appears immediately without replay or overlapping words');
  };
  await verifyArrival(() => openRoutineTool(page));
  await row.getByRole('button', { name: 'Edit habit behind: I am a reader', exact: true }).click();
  await expect(row.getByRole('textbox', { name: 'Edit habit: Read a line', exact: true })).toBeVisible();
  await expect(row.getByRole('textbox', { name: 'When you do it: Read a line', exact: true })).toHaveValue('After breakfast');
  await verifyArrival(() => box.getByRole('button', { name: 'Record', exact: true }).focus());
  await box.getByRole('button', { name: 'Back', exact: true }).click();
  await verifyArrival(() => openRoutineTool(page));
  await page.reload(); await ready(page);
  await verifyArrival(() => openRoutineTool(page));
  await expect(row.getByRole('button', { name: 'Undo: Read a line', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await box.screenshot({ path: 'outputs/routine-cleanup-restored.png' });
}, { reducedMotion: 'no-preference' }));
test('Routine schedules repeat tasks, preserve Record and recover after reload', {timeout:120_000}, async()=>isolated(390, async page=>{
  await openRoutineTool(page);
  const panel = await openRoutineCreate(page, "Task");
  await panel.getByLabel("What will you do?").fill("Synthetic daily reading");
  await chooseRoutineOption(panel, "Repeat", "Daily for a period");
  await panel.getByLabel("Number of days").fill("0");
  await expect(panel.getByRole("alert")).toContainText("at least 1");
  await panel.getByLabel("Number of days").fill("2");
  await panel.getByRole("button", {name:"Create task"}).click();
  await expect(panel).toBeHidden();
  const row = page.locator(".os-task-row");
  await expect(row.getByText("Schedule", {exact:true})).toHaveCount(0);
  const edges=await row.evaluate(el=>{const text=el.querySelector('textarea').getBoundingClientRect(),tick=el.querySelector('.os-row-tick').getBoundingClientRect();return {textTop:text.top,tickTop:tick.top};});
  assert.ok(Math.abs(edges.textTop-edges.tickTop)<24,JSON.stringify(edges));
  await row.screenshot({path:'outputs/routine-schedule.png'});
  await page.getByRole('button',{name:'Complete task: Synthetic daily reading',exact:true}).click();
  await expect(page.locator('.os-task-row')).toHaveCount(0);
  const record=await page.evaluate(()=>{const s=window.circle.state;const t=Object.values(s.tasks.items).find(t=>t.text==='Synthetic daily reading');return {schedule:t.schedule,status:t.status,done:Object.values(s.tasks.completions).filter(c=>c.completed).length};});
  assert.equal(record.schedule.days,2);assert.equal(record.status,'open');assert.equal(record.done,1);
  await page.reload();await ready(page);await openRoutineTool(page);
  assert.equal(await page.evaluate(()=>Object.values(window.circle.state.tasks.completions).filter(c=>c.completed).length),1);
  await page.getByRole('button',{name:'Record',exact:true}).click();
  await page.getByRole('button',{name:'Undo task: Synthetic daily reading',exact:true}).click();
  await expect.poll(()=>page.evaluate(()=>Object.values(window.circle.state.tasks.completions).filter(c=>c.completed).length)).toBe(0);
  await page.getByRole('button',{name:'Back',exact:true}).click();
  await expect(page.getByRole('button',{name:'Complete task: Synthetic daily reading',exact:true})).toBeVisible();
}));
async function finishTodayCapture(form) {
  const kind = await form.getAttribute('aria-label');
  await form.getByRole('button', { name: kind === 'Quick note' ? 'Done' : 'Add', exact: true }).click();
  if (kind !== 'Quick note') await expect(form).toHaveAttribute('aria-busy', 'false');
  if (kind !== 'Quick note' && !await form.getByRole('alert').count()) await form.getByRole('button', { name: 'Close entry', exact: true }).click();
}
async function ready(page){await page.waitForFunction(()=>Boolean(window.api),{},{timeout:60_000});await expect(page.locator(".os-route-stage")).toHaveAttribute("aria-busy","false",{timeout:30_000});await page.evaluate(()=>document.fonts.ready);}
async function isolated(width,work,{account=true,reducedMotion="reduce",height=844,clock=false,deviceScaleFactor=1,feedback=false,writingSync=false,strictMode=false,accountMenu=false}={}){
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor,isMobile:true,hasTouch:true,timezoneId:"Asia/Bangkok",reducedMotion});
  const errors=[],external=[];context.on("page",page=>page.on("pageerror",cause=>errors.push(cause.message)));
  await context.addInitScript(()=>{window.resizeNotifications=0;window.addEventListener("error",event=>{if(event.message.includes("ResizeObserver"))window.resizeNotifications++;});});
  if(feedback)await context.addInitScript(()=>{window.testFeedback=true;});
  if(writingSync)await context.addInitScript(()=>{window.auditWritingSync=true;});
  if(strictMode)await context.addInitScript(()=>{window.strictMode=true;});
  if(accountMenu)await context.addInitScript(()=>{window.testAccountMenu=true;});
  await context.route("**/*",route=>{if(new URL(route.request().url()).origin===baseURL)return route.continue();external.push(route.request().url());return route.abort();});
  try{const page=await context.newPage();page.setDefaultTimeout(30_000);if(clock)await page.clock.install();await open(page);await page.evaluate(account=>window.api.init(account),account);await ready(page);await work(page,context);await auditAppType(page);assert.deepEqual(errors,[],"no uncaught errors");assert.deepEqual(external,[],"no external backend/model traffic");if(account)assert.deepEqual(await page.evaluate(()=>window.backendCalls),[],"account writing never calls the legacy transport");}
  finally{await context.close();}
}

async function touchTravel(session, points, cancelled = false) {
  await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [points[0]] });
  for (const point of points.slice(1)) {
    await session.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [point] });
  }
  await session.send("Input.dispatchTouchEvent", { type: cancelled ? "touchCancel" : "touchEnd", touchPoints: [] });
}

for(const width of [390,320])test(`Home Protocol shared terms at ${width}px`,{timeout:90000},async()=>isolated(width,async page=>{
  await page.getByRole('link',{name:'Home',exact:true}).click();
  await expect(page.locator('.os-home-category')).toHaveCount(0);
  await page.evaluate(()=>window.circle.updateState(s=>{const a=window.api;s=a.startProtocolDraft(s,'home-phase').state;for(const [id,kind,text] of [['extra','negotiable','Walk outside'],['required','non-negotiable','Read a long page and write down one thing I noticed today']]){s=a.addProtocolItem(s,'home-phase',kind,id).state;s=a.updateProtocolItem(s,'home-phase',id,text);}return a.beginProtocolRun(s,'home-phase',a.getDateKey());}));
  const category=page.getByRole('region',{name:'Monk Mode',exact:true}),stack=category.getByRole('group');
  const check=stack.getByRole('button',{name:/Complete: Read/});
  await expectPanelGlassCheckbox(check);
  await expect(stack.locator('.os-home-term-kind')).toHaveCSS('color','rgba(241, 239, 232, 0.55)');
  await expect(stack.locator('.os-home-term-kind')).toHaveCSS('font-size','16px');
  await expect(stack.locator('.os-home-bar-current > span')).toHaveCSS('font-size','18px');
  const metrics=await stack.locator('.os-home-bar-current').evaluate(el=>({padding:getComputedStyle(el).paddingLeft,width:el.getBoundingClientRect().width,scroll:el.scrollWidth}));assert.equal(metrics.padding,'24px');assert.ok(metrics.scroll<=metrics.width+1);
  await check.click();await expect(stack.getByRole('button',{name:/Undo: Read/})).toHaveAttribute('aria-pressed','true');
  assert.equal(await page.evaluate(()=>window.circle.state.protocol.completions[window.api.getDateKey()+':required'].completed),true);
  await page.reload();await expect(page.getByRole('button',{name:/Undo: Read/})).toBeVisible();
  await page.getByRole('button',{name:/Undo: Read/}).click();await expect(check).toHaveAttribute('aria-pressed','false');
  if(width===390){
    await page.evaluate(()=>{window.savedPut=IDBObjectStore.prototype.put;window.savedStorage=Storage.prototype.setItem;IDBObjectStore.prototype.put=function(...args){if(this.name==='state')throw Error('Synthetic state failure');return window.savedPut.apply(this,args);};Storage.prototype.setItem=function(key,value){if(key.includes('circle-os-state-v2'))throw Error('Synthetic quota');return window.savedStorage.call(this,key,value);};});
    await check.click();await expect(page.getByText('Could not save Protocol. Try again.',{exact:true})).toBeVisible();
    await page.evaluate(()=>{IDBObjectStore.prototype.put=window.savedPut;Storage.prototype.setItem=window.savedStorage;});
    await page.getByRole('button',{name:'Try again',exact:true}).click();await expect(stack.getByRole('button',{name:/Undo: Read/})).toHaveAttribute('aria-pressed','true');
    await page.getByRole('link',{name:'Today',exact:true}).click();await expect(page.getByRole('button',{name:/Undo: Read/})).toHaveAttribute('aria-pressed','true');
    await expect(page.getByRole('button',{name:/Undo: Read/})).toBeEnabled();await page.getByRole('button',{name:/Undo: Read/}).click();await expect(page.getByRole('button',{name:/Keep: Read/})).toHaveAttribute('aria-pressed','false');await page.getByRole('link',{name:'Home',exact:true}).click();await expect(check).toHaveAttribute('aria-pressed','false');
  }
  await category.screenshot({path:`outputs/home-protocol-${width}.png`});
  await category.getByRole('button',{name:/Next monk mode item/}).click();await expect(stack.getByRole('button',{name:'Complete: Walk outside'})).toBeVisible();await expect(stack.locator('.os-home-bar-current .os-home-term-kind')).toHaveCount(0);
  await page.evaluate(()=>window.circle.updateState(s=>{const a=window.api;s=a.renameProtocolRun(s,'home-phase','Quiet days');s=a.toggleProtocolRecordItem(s,'home-phase','required',a.getDateKey());return a.sealProtocolDay(s,a.getDateKey());}));
  await expect(page.getByRole('region',{name:'Quiet days',exact:true}).getByRole('button',{name:'Complete: Walk outside'})).toBeDisabled();
}));

for (const width of [360, 390, 416]) test(`Home stacks and Quick Add at ${width}px`, { timeout: 90_000 }, async () => isolated(width, async (page, context) => {
  await page.clock.setSystemTime(new Date("2026-12-08T05:55:00+07:00"));
  await page.evaluate(async () => {
    const api = window.api;
    const goals = await import("/app/os/goal-model.js");
    const { weekStartKey } = await import("/app/os/week-app-model.js");
    const today = api.getDateKey();
    const week = weekStartKey(today);
    window.circle.updateState(state => {
      for (let i = 1; i <= 4; i++) {
        state = api.updateHabitDefinition(api.addHabitDefinition(state, `home-habit-${i}`).state, `home-habit-${i}`, `Habit ${i}`);
      }
      state = api.updateTask(api.addTask(state, "home-task").state, "home-task", "Today's task");
      state = api.updateTask(api.addTask(state, "future-task").state, "future-task", "Future task");
      state = api.setRoutineSchedule(state, "task", "future-task", "once", 1, "2026-12-08");
      const earlier = "2026-12-06T12:00:00+07:00";
      state = goals.updateGoal(goals.addWeekGoal(state, week, "home-goal", earlier).state, "home-goal", "Goal with a step");
      state = goals.updateGoal(goals.addWeekGoal(state, week, "other-goal", earlier).state, "other-goal", "Goal without a step");
      const step = goals.addGoalStep(state, "home-goal", api.addTask, "home-step", undefined, today);
      return api.updateTask(step.state, step.taskId, "Today's Week step");
    });
  });
  await page.getByRole("link", { name: "Home", exact: true }).click();
  const home = page.getByRole("main", { name: "Home" });
  const habits = home.getByRole("region", { name: "Habits" }).getByRole("group");
  const tasks = home.getByRole("region", { name: "Tasks & Week steps" }).getByRole("group");
  const goal = home.getByRole("button", { name: "Complete: Goal with a step" });
  await expect(habits).toHaveAttribute("data-depth", "3");
  await expect(tasks).toHaveAttribute("data-depth", "2");
  await expect(goal).toBeVisible();
  await expectPanelGlassCheckbox(goal);
  await expect(home.locator('input[type="checkbox"]')).toHaveCount(0);
  await expect(home.getByText("Goal without a step", { exact: true })).toHaveCount(0);
  await expect(home.getByText("Future task", { exact: true })).toHaveCount(0);
  await goal.click();
  const undoGoal = home.getByRole("button", { name: "Undo: Goal with a step" });
  await expect(undoGoal).toHaveAttribute("aria-busy", "false");
  await undoGoal.click();
  await expect(goal).toHaveAttribute("aria-pressed", "false");
  await tasks.press("ArrowDown");
  const step = tasks.getByRole("button", { name: "Complete: Today's Week step" });
  await expectPanelGlassCheckbox(step);
  await step.click();
  await expect(tasks.getByRole("button", { name: "Undo: Today's Week step" })).toHaveAttribute("aria-pressed", "true");
  const front = habits.locator(".os-home-bar-current");
  const second = habits.locator(".os-home-rim-second");
  await expect(front).toHaveCSS("backdrop-filter", "blur(12px) saturate(1.2)");
  await expect(second).toHaveCSS("backdrop-filter", "blur(12px) saturate(1.2)");
  await expect(second).toHaveCSS("border-bottom-left-radius", "26px");
  await expect(second).toHaveCSS("clip-path", /100% - 7px/);
  const rightGap = await front.evaluate(bar => bar.getBoundingClientRect().right - bar.querySelector("button").getBoundingClientRect().right);
  assert.ok(Math.abs(rightGap - 15) < 1, "checkbox target keeps its visible square at the 24px anchor");
  await habits.scrollIntoViewIfNeeded();
  const rect = await habits.boundingBox();
  const touch = await context.newCDPSession(page);
  const pauseMotion = width === 390 ? await page.addStyleTag({ content: `
    .circle-os .os-home-stack :is(.os-home-bar-outgoing, .os-home-bar-current, .os-home-rim-second) { animation-play-state: paused !important; }
  ` }) : null;
  await touchTravel(touch, [0, 12, 26, 40].map(offset => ({ x: rect.x + 35, y: rect.y + 35 - offset })));
  await expect(habits).toHaveAccessibleName(/2 of 4/);
  if (width === 390) {
    const motion = await habits.evaluate(stack => {
      const measure = selector => {
        const element = stack.querySelector(selector);
        const animation = element.getAnimations()[0];
        animation.pause();
        const duration = animation.effect.getTiming().duration;
        const samples = [0, .25, .5, .75].map(progress => {
          const time = duration * progress;
          animation.currentTime = time;
          const css = getComputedStyle(element);
          return { opacity: Number(css.opacity), scale: new DOMMatrix(css.transform).a };
        });
        return { duration, samples, animation };
      };
      const leaving = measure(".os-home-bar-outgoing");
      const incoming = measure(".os-home-bar-current");
      leaving.animation.finish();
      incoming.animation.finish();
      return {
        duration: [leaving.duration, incoming.duration],
        steadyScale: leaving.samples.every(s => s.scale === 1),
        fades: leaving.samples[1].opacity < leaving.samples[0].opacity,
        overlap: leaving.samples[2].opacity > 0 && incoming.samples[2].opacity > 0,
      };
    });
    assert.deepEqual(motion, { duration: [320, 320], steadyScale: true, fades: true, overlap: true });
    await pauseMotion.evaluate(style => style.remove());
  }
  await expect(habits).toHaveAttribute('data-moving','false');
  await habits.press("ArrowDown");
  await expect(habits).toHaveAccessibleName(/3 of 4/);
  await expect(habits).toHaveAttribute('data-moving','false');
  await habits.press("ArrowDown");
  await expect(habits).toHaveAccessibleName(/4 of 4/);
  const last = habits.getByRole("button", { name: "Complete: Habit 4" });
  await expectPanelGlassCheckbox(last);
  await last.click();
  await expect(habits.getByRole("button", { name: "Undo: Habit 4" })).toHaveAttribute("aria-pressed", "true");
  await habits.press("ArrowDown");
  await expect(habits).toHaveAccessibleName(/1 of 4/);

  const plus = home.getByRole("button", { name: "Quick Add" });
  const explore = page.getByRole("link", { name: "Explore", exact: true });
  const [addBox, exploreBox] = await Promise.all([plus.boundingBox(), explore.boundingBox()]);
  assert.ok(Math.abs(addBox.x - exploreBox.x)<=1,'Quick Add aligns with Explore within its existing border');
  assert.equal(addBox.width, exploreBox.width);
  assert.equal(addBox.height, 60);
  assert.ok(addBox.y + addBox.height < exploreBox.y);
  const glyph = await plus.locator("svg").boundingBox();
  assert.ok(Math.abs(glyph.x + glyph.width / 2 - addBox.x - addBox.width / 2) < .1);
  assert.ok(Math.abs(glyph.y + glyph.height / 2 - addBox.y - addBox.height / 2) < .1);
  await expect(plus.locator("svg")).toHaveAttribute("stroke-width", "1.5");
  const compose = page.getByRole("dialog", { name: "Quick Add" });
  const input = compose.getByRole("textbox", { name: "Text to save" });
  const arrow = compose.getByRole("button", { name: "Choose where to save" });
  const menu = compose.getByRole("group", { name: "Save as" });
  async function add(destination, value) {
    await plus.click();
    await expect(input).toBeFocused();
    await expect(menu).toBeHidden();
    await expect(arrow).toBeDisabled();
    await expect(compose.locator(".os-home-composer-field").getByRole("button")).toHaveCount(0);
    await input.fill(value);
    await arrow.click();
    await expect(arrow).toHaveAttribute("aria-expanded", "true");
    await expect(input).toBeFocused();
    await expect(input).toHaveValue(value);
    await expect(menu).toHaveCSS("backdrop-filter", "blur(12px) saturate(1.2)");
    await expect(menu.getByRole("button")).toHaveText(["Note", "Task", "Habit", "Goal", "Log"]);
    const [arrowBox, expanded] = await Promise.all([arrow.boundingBox(), menu.boundingBox()]);
    assert.ok(Math.abs(arrowBox.x + arrowBox.width - expanded.x - expanded.width) < 1);
    assert.ok(expanded.y < arrowBox.y, "menu opens above the arrow");
    if (destination === "Note") {
      assert.equal(await page.evaluate(async () => Object.keys((await window.api.load()).entries).length), 0);
      await input.press("Escape");
      await expect(menu).toBeHidden();
      await expect(input).toHaveValue(value);
      await expect(arrow).toBeFocused();
      await arrow.press("Enter");
    }
    const choice = menu.getByRole("button", { name: destination, exact: true });
    if (destination === "Note") await choice.press("Enter");
    else await choice.click();
    await expect(compose).not.toBeVisible();
    await expect(plus).toBeFocused();
    if (destination === "Note") await expect(plus).toHaveCSS("outline-style", "none");
  }
  await add("Note", "A quick note\nwith two lines");
  await add("Task", "Quick one-time task");
  await add("Habit", "Quick daily habit");
  await add("Goal", "Quick Week goal");
  await add("Log", "Early walk");
  await add("Log", "Saw the moon");
  await page.reload();
  await ready(page);
  await expect.poll(() => page.evaluate(async () => {
    const writing = await window.api.load();
    const state = window.circle.state;
    const block = state.days["2026-12-07"].timeBlocks.find(item => item.start === "05:00");
    return {
      note: Object.values(writing.entries).some(entry => entry.versions.at(-1).content.body === "A quick note\nwith two lines"),
      task: Object.values(state.tasks.items).some(item => item.text === "Quick one-time task" && item.schedule?.mode === "once"),
      habit: Object.values(state.habits.definitions).some(item => item.action === "Quick daily habit" && item.schedule?.mode === "ongoing"),
      goal: Object.values(state.goals.items).some(item => item.text === "Quick Week goal" && item.scope === "week"),
      log: [block?.title, block?.moments?.[0]],
    };
  })).toEqual({ note: true, task: true, habit: true, goal: true, log: ["Early walk", "Saw the moon"] });
}, { clock: true, reducedMotion: width === 390 ? "no-preference" : "reduce" }));

for(const width of [320,390,416])test(`Today Protocol layout and direct check at ${width}px`,{timeout:90000},async()=>isolated(width,async page=>{
  await seedTodayProtocol(page,width===320);
  const preview=page.locator('.os-today-dashboard').getByRole('region',{name:'Protocol',exact:true});
  await expect(preview.getByRole('heading',{name:'Quiet evenings',exact:true})).toBeVisible();
  await expect(preview.locator('.os-day-protocol-footer')).toHaveText('Day 2 of 3');
  const metrics=await preview.evaluate(el=>{const card=el.querySelector('.os-day-section'),title=el.querySelector('h3'),groups=[...el.querySelectorAll('.os-day-protocol-group')],rect=e=>e.getBoundingClientRect();const rows=groups[0].querySelectorAll('.os-protocol-term-row'),button=rows[0].querySelector('button'),face=button.querySelector('.os-checkbox-face');return {title:rect(groups[0]).top-rect(title).bottom,first:rect(rows[0]).top-rect(groups[0].querySelector('h4')).bottom,row:rect(rows[1]).top-rect(rows[0]).bottom,group:rect(groups[1]).top-rect(groups[0]).bottom,footer:rect(el.querySelector('.os-day-protocol-footer')).top-rect(groups[1]).bottom,right:rect(card).right-1-rect(face).right,target:rect(button).height,body:rect(rows[0].querySelector('.os-protocol-block-text')).left-rect(card).left-1};});
  assert.deepEqual(metrics,{title:40,first:24,row:0,group:40,footer:24,right:24,target:44,body:24});
  await expect(preview.locator('.os-day-protocol-group h4').first()).toHaveCSS('font-size','18px');
  await expect(preview.locator('.os-day-protocol-group h4').first()).toHaveCSS('font-weight','700');
  await expect(preview.locator('.os-protocol-block-text').first()).toHaveCSS('font-weight','400');
  const check=preview.getByRole('button',{name:'Keep: Read a page',exact:true});await check.click();
  const undo=preview.getByRole('button',{name:'Undo: Read a page',exact:true});await expect(undo).toHaveAttribute('aria-pressed','true');
  await expect(preview.locator('.os-protocol-block-text').first()).toHaveCSS('text-decoration-line','none');
  await expect(preview.locator('.os-protocol-word-liquid')).toHaveCount(0);
  await expect(preview.locator('.os-protocol-word-base').first()).toHaveCSS('color','rgb(241, 239, 232)');
  await preview.locator('.os-protocol-word-base').first().click();await expect(undo).toHaveAttribute('aria-pressed','true');
  await page.reload();await ready(page);await expect(preview.getByRole('button',{name:'Undo: Read a page',exact:true})).toHaveAttribute('aria-pressed','true');
  await preview.getByRole('button',{name:'Undo: Read a page',exact:true}).press('Space');await expect(check).toHaveAttribute('aria-pressed','false');
  const titles=page.locator('.os-today-dashboard .os-day-section-title button');await expect(titles).toHaveCount(4);
  for(const title of await titles.all()){await expect(title.locator('.os-day-title-chevron')).toHaveAttribute('aria-hidden','true');assert.ok((await title.boundingBox()).height>=44);}
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  await page.screenshot({path:`outputs/today-protocol-${width}.png`,fullPage:true});
},{clock:true}));

async function seedTodayProtocol(page,long=false){
  await page.clock.setSystemTime(new Date('2026-12-18T12:00:00+07:00'));
  await page.evaluate(long=>window.circle.updateState(s=>{const a=window.api;s=a.startProtocolDraft(s,'preview-phase').state;s=a.renameProtocolRun(s,'preview-phase','Quiet evenings');s=a.setProtocolDays(s,'preview-phase',3);for(const [id,kind,text] of [['preview-read','non-negotiable','Read a page'],['preview-phone','non-negotiable',long?'Put my phone away before bed and leave it outside the room until I wake up in the morning':'Put my phone away'],['preview-walk','negotiable','Take a short walk']]){s=a.addProtocolItem(s,'preview-phase',kind,id).state;s=a.updateProtocolItem(s,'preview-phase',id,text);}return a.beginProtocolRun(s,'preview-phase','2026-12-17');}),long);
  await expect.poll(()=>page.evaluate(()=>window.circle.dateKey)).toBe('2026-12-18');
  await selectProtocolDate(page,'2026-12-18');
}

async function selectProtocolDate(page,day){
  const label=new Date(day+'T12:00:00Z').toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',timeZone:'UTC'});
  await page.getByRole('group',{name:'Select a day',exact:true}).getByRole('button',{name:label,exact:true}).click();
}

test('Today Protocol selected dates, sealing and title navigation',{timeout:90000},async()=>isolated(390,async page=>{
  await seedTodayProtocol(page);const preview=page.locator('.os-today-dashboard').getByRole('region',{name:'Protocol',exact:true});
  await selectProtocolDate(page,'2026-12-17');await expect(preview.locator('.os-day-protocol-footer')).toHaveText('Day 1 of 3');
  for(const button of await preview.locator('.os-row-tick').all())await expect(button).toBeDisabled();
  await selectProtocolDate(page,'2026-12-19');await expect(preview.locator('.os-day-protocol-footer')).toHaveText('Day 3 of 3');
  for(const button of await preview.locator('.os-row-tick').all())await expect(button).toBeDisabled();
  await selectProtocolDate(page,'2026-12-16');await expect(preview).toContainText('No Protocol for this day.');await expect(preview.getByRole('button',{name:'Open Protocol',exact:true})).toBeVisible();
  await selectProtocolDate(page,'2026-12-18');await preview.getByRole('button',{name:'Keep: Read a page',exact:true}).click();await preview.getByRole('button',{name:'Keep: Put my phone away',exact:true}).click();
  await expect(preview.getByRole('button',{name:'Undo: Put my phone away',exact:true})).toHaveAttribute('aria-pressed','true');
  await page.evaluate(()=>window.circle.sealProtocolForDay('preview-phase','2026-12-18'));await expect(preview).toContainText('Day sealed');
  for(const button of await preview.locator('.os-row-tick').all())await expect(button).toBeDisabled();
  await preview.getByRole('button',{name:'Protocol',exact:true}).click();await expect(page.locator('.os-routine-open .os-protocol')).toBeVisible();
  await page.getByRole('link',{name:'Today',exact:true}).click();await page.locator('.os-today-dashboard').getByRole('button',{name:'Note',exact:true}).click();await expect(page.locator('.os-note-open')).toBeVisible();
  await page.getByRole('link',{name:'Today',exact:true}).click();await page.locator('.os-today-dashboard').getByRole('button',{name:'Log',exact:true}).click();await expect(page.locator('.os-log-open')).toBeVisible();
},{clock:true}));

test('Today Protocol empty action enters setup without beginning a run',{timeout:90000},async()=>isolated(390,async page=>{
  const preview=page.locator('.os-today-dashboard').getByRole('region',{name:'Protocol',exact:true});await expect(preview).toContainText('No Protocol for this day.');
  const plus=preview.getByRole('button',{name:'Start a phase',exact:true});await expect(plus).toHaveText('+');
  const centered=await plus.evaluate(el=>{const a=el.getBoundingClientRect(),b=el.closest('.os-day-section').getBoundingClientRect();return {offset:(a.left+a.width/2)-(b.left+b.width/2),width:a.width,height:a.height};});
  assert.ok(Math.abs(centered.offset)<1);assert.ok(centered.width>=44&&centered.height>=44);
  await preview.getByRole('button',{name:'Start a phase',exact:true}).click();await expect(page.locator('.os-protocol-draft')).toBeVisible();
  assert.deepEqual(await page.evaluate(()=>Object.values(window.circle.state.protocol.runs).map(run=>run.status)),['draft']);
  assert.equal(await page.evaluate(()=>Object.keys(window.circle.state.protocol.completions).length),0);
  await page.getByRole('link',{name:'Today',exact:true}).click();await expect(preview.getByRole('button',{name:'Continue setup',exact:true})).toBeVisible();
}));

test('Today Protocol manual ending presentation',{timeout:90000},async()=>isolated(390,async page=>{
  await seedTodayProtocol(page);
  const preview=page.locator('.os-today-dashboard').getByRole('region',{name:'Protocol',exact:true});
  await preview.getByRole('button',{name:'Protocol',exact:true}).click();
  const tool=page.locator('.os-routine-open .os-protocol');
  await tool.getByRole('button',{name:'Edit',exact:true}).click();
  await tool.getByRole('button',{name:'End',exact:true}).click();await tool.getByRole('button',{name:'Tap again',exact:true}).click();
  await expect.poll(()=>page.evaluate(()=>window.circle.state.protocol.runs['preview-phase'].status)).toBe('ended');
  await page.getByRole('link',{name:'Today',exact:true}).click();
  await expect(preview).toContainText('No Protocol for this day.');await expect(preview.locator('.os-row-tick')).toHaveCount(0);
  await expect(preview.getByRole('button',{name:'Start a phase',exact:true})).toHaveText('+');
  await page.reload();await ready(page);await expect(preview.getByRole('button',{name:'Start a phase',exact:true})).toHaveText('+');
  await selectProtocolDate(page,'2026-12-17');await expect(preview.getByRole('heading',{name:'Quiet evenings',exact:true})).toBeVisible();
  for(const button of await preview.locator('.os-row-tick').all())await expect(button).toBeDisabled();
  assert.equal(await page.evaluate(()=>window.api.protocolPhaseRecords(window.circle.state).some(run=>run.id==='preview-phase')),true);
  await page.evaluate(()=>window.navigate('/os/history'));await expect(page.getByText('Quiet evenings',{exact:true}).first()).toBeVisible();
},{clock:true}));

test('Today Protocol rejected save stays unchecked and retries through the existing save action',{timeout:90000},async()=>isolated(390,async page=>{
  await seedTodayProtocol(page);await page.evaluate(()=>{window.originalPreviewSave=window.circle.saveProtocolChange;window.circle.saveProtocolChange=async()=>false;});
  await selectProtocolDate(page,'2026-12-17');await selectProtocolDate(page,'2026-12-18');
  const preview=page.locator('.os-today-dashboard').getByRole('region',{name:'Protocol',exact:true});
  const check=preview.getByRole('button',{name:'Keep: Read a page',exact:true});await check.click();
  await expect(preview.getByRole('alert')).toContainText('Couldn’t save.');await expect(check).toHaveAttribute('aria-pressed','false');
  assert.equal(await page.evaluate(()=>Object.keys(window.circle.state.protocol.completions).length),0);
  await page.evaluate(()=>{window.circle.saveProtocolChange=window.originalPreviewSave;});
  await selectProtocolDate(page,'2026-12-17');await selectProtocolDate(page,'2026-12-18');await check.click();
  await expect(preview.getByRole('button',{name:'Undo: Read a page',exact:true})).toHaveAttribute('aria-pressed','true');await expect(preview.getByRole('alert')).toHaveCount(0);
},{clock:true}));

test('Home position stays opaque while browsing',{timeout:90000},async()=>isolated(390,async page=>{
  await page.evaluate(()=>window.circle.updateState(s=>{for(let i=1;i<=3;i++)s=window.api.updateHabitDefinition(window.api.addHabitDefinition(s,'counter-'+i).state,'counter-'+i,'Counter item '+i);return s;}));
  await page.getByRole('link',{name:'Home',exact:true}).click();
  const next=page.getByRole('button',{name:/Next habits item/});
  const samples=await next.evaluate(async button=>{const values=[getComputedStyle(button).opacity];button.click();for(let i=0;i<30;i++){await new Promise(requestAnimationFrame);values.push(getComputedStyle(button).opacity);}return values;});
  assert.deepEqual([...new Set(samples)],['1'],'counter opacity must remain steady');
},{reducedMotion:'no-preference'}));

for(const width of [320,390,416])test(`Home stack long wording and guarded browsing at ${width}px`,{timeout:90000},async()=>isolated(width,async(page,context)=>{
  await page.getByRole('link',{name:'Home',exact:true}).click();
  await expect(page.locator('.os-home-category')).toHaveCount(0);
  await page.evaluate(()=>window.circle.updateState(s=>window.api.updateHabitDefinition(window.api.addHabitDefinition(s,'stack-short').state,'stack-short','Read one page')));
  const category=page.getByRole('region',{name:'Habits',exact:true}),stack=category.getByRole('group');
  await expect(category.locator('.os-home-position')).toHaveCount(0);
  const long='Take a quiet walk outside and notice the trees, the sky, and the sounds around me before returning home for a glass of water.';
  await page.evaluate(text=>window.circle.updateState(s=>window.api.updateHabitDefinition(window.api.addHabitDefinition(s,'stack-long').state,'stack-long',text)),long);
  const next=category.getByRole('button',{name:/Next habits item/});await expect(next).toHaveText('1 of 2');
  const before=await stack.boundingBox();
  const pause=await page.addStyleTag({content:'.os-home-stack :is(.os-home-bar-current,.os-home-bar-outgoing){animation-play-state:paused!important;}'});
  await next.click();await expect(stack).toHaveAttribute('data-moving','true');await expect(next).toHaveText('2 of 2');
  await stack.press('ArrowDown');await stack.press('ArrowUp');await expect(next).toHaveText('2 of 2');
  assert.ok(Math.abs((await stack.boundingBox()).height-before.height)<1,'frame holds during travel');
  await expect(stack.getByRole('button',{name:'Complete: '+long,exact:true})).toBeDisabled();
  await stack.evaluate(el=>el.querySelectorAll('.os-home-bar').forEach(bar=>bar.getAnimations().forEach(a=>a.finish())));
  await pause.evaluate(el=>el.remove());await expect(stack).toHaveAttribute('data-moving','false');
  await expect.poll(()=>stack.evaluate(el=>el.dataset.growing||'false')).toBe('false');
  assert.ok((await stack.boundingBox()).height>before.height+30,'long wording grows naturally');
  const button=stack.getByRole('button',{name:'Complete: '+long,exact:true});await button.click();
  await expect(stack.getByRole('button',{name:'Undo: '+long,exact:true})).toHaveAttribute('aria-pressed','true');await expect(next).toHaveText('2 of 2');
  await stack.screenshot({path:`outputs/home-stack-long-${width}.png`});
  await next.click();await expect(stack).toHaveAttribute('data-moving','false');await expect.poll(()=>stack.evaluate(el=>el.dataset.growing||'false')).toBe('false');
  await expect(next).toHaveText('1 of 2');
  await stack.press('ArrowUp');await expect(next).toHaveText('2 of 2');await expect(stack).toHaveAttribute('data-moving','false');await expect.poll(()=>stack.evaluate(el=>el.dataset.growing||'false')).toBe('false');
  const cdp=await context.newCDPSession(page);const rect=await stack.boundingBox();
  await touchTravel(cdp,[{x:rect.x+30,y:rect.y+30},{x:rect.x+30,y:rect.y+2}],true);await expect(next).toHaveText('2 of 2');
  await page.emulateMedia({reducedMotion:'reduce'});await next.click();await expect(next).toHaveText('1 of 2');await expect(stack).toHaveAttribute('data-moving','false');
  await stack.dispatchEvent('wheel',{deltaY:40,deltaX:0});await expect(next).toHaveText('2 of 2');
  const square=await stack.getByRole('button',{name:'Undo: '+long,exact:true}).boundingBox();
  await touchTravel(cdp,[{x:square.x+22,y:square.y+22},{x:square.x+22,y:square.y-22}]);
  await expect(next).toHaveText('2 of 2');
  await expect(stack.getByRole('button',{name:'Undo: '+long,exact:true})).toHaveAttribute('aria-pressed','true');
  const remaining=await stack.evaluate(el=>el.getAnimations({subtree:true}).filter(a=>a.effect.target===el||['os-home-bar-in','os-home-bar-out'].includes(a.animationName)).map(a=>({state:a.playState,name:a.animationName||'height',duration:a.effect.getTiming().duration})));
  assert.equal(remaining.filter(a=>a.state==='running').length,0,JSON.stringify(remaining));
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
},{reducedMotion:'no-preference'}));

test("Home stacks blur the rendered backdrop outside the route content", { timeout: 90_000 }, async () => isolated(390, async page => {
  await page.evaluate(() => {
    const { addHabitDefinition, updateHabitDefinition } = window.api;
    window.circle.updateState(state => updateHabitDefinition(addHabitDefinition(state, "glass-test").state, "glass-test", "Blur test"));
  });
  await page.getByRole("link", { name: "Home", exact: true }).click();
  const bar = page.locator(".os-home-bar-current");
  await expect(bar).toBeVisible();
  await bar.scrollIntoViewIfNeeded();
  // Unlike a computed-style check, stripes outside the route reveal whether
  // the bar's filter can actually sample the shell behind it.
  await bar.evaluate(element => {
    const rect = element.getBoundingClientRect();
    const shell = element.closest(".os-app-shell");
    const bounds = shell.getBoundingClientRect();
    const probe = document.createElement("div");
    Object.assign(probe.style, {
      position: "absolute", zIndex: 1, pointerEvents: "none",
      top: `${rect.top - bounds.top - 20}px`, left: `${rect.left - bounds.left}px`,
      width: `${rect.width}px`, height: `${rect.height + 40}px`,
      background: "repeating-linear-gradient(90deg, white 0px 4px, black 4px 8px)",
    });
    shell.append(probe);
  });

  async function stripeContrast() {
    const screenshot = await bar.screenshot({ animations: "disabled" });
    const { data, info } = await sharp(screenshot).extract({ left: 165, top: 14, width: 100, height: 24 })
      .removeAlpha().raw().toBuffer({ resolveWithObject: true });
    let contrast = 0;
    for (let y = 0; y < info.height; y++) {
      for (let x = 0; x < info.width - 4; x++) {
        const pixel = (y * info.width + x) * info.channels;
        contrast += Math.abs(data[pixel] - data[pixel + 4 * info.channels]);
      }
    }
    return contrast / (info.height * (info.width - 4));
  }

  const blurred = await stripeContrast();
  await bar.evaluate(element => {
    element.style.setProperty("backdrop-filter", "none");
    element.style.setProperty("-webkit-backdrop-filter", "none");
  });
  const visibleStripes = await stripeContrast();
  assert.ok(visibleStripes > 80, `test backdrop must be visible with the filter off, got ${visibleStripes}`);
  assert.ok(blurred < visibleStripes * .35, `blur must soften the visible stripes, got ${blurred} versus ${visibleStripes}`);
}, { reducedMotion: "no-preference" }));

test("Home Quick Add retains invalid Log text and follows the 06:00 rollover", { timeout: 90_000 }, async () => isolated(390, async page => {
  await page.clock.setSystemTime(new Date("2026-12-08T05:59:00+07:00"));
  await page.getByRole("link", { name: "Home", exact: true }).click();
  await page.getByRole("button", { name: "Quick Add" }).click();
  const compose = page.getByRole("dialog", { name: "Quick Add" });
  const input = compose.getByRole("textbox", { name: "Text to save" });
  const arrow = compose.getByRole("button", { name: "Choose where to save" });
  const log = compose.getByRole("button", { name: "Log", exact: true });
  const words = "Too long for the title of one Log activity. ".repeat(2);
  await input.fill(words);
  await arrow.click();
  await expect(log).toHaveAccessibleDescription("05:00 · Activity");
  await log.click();
  await expect(compose.getByRole("alert")).toContainText("60 characters");
  await expect(input).toHaveValue(words);
  await page.clock.setSystemTime(new Date("2026-12-08T06:00:00+07:00"));
  await input.fill("Breakfast");
  await arrow.click();
  await expect(log).toHaveAccessibleDescription("06:00 · Activity");
  await log.click();
  await expect(compose).not.toBeVisible();
  await expect.poll(() => page.evaluate(() => window.circle.state.days["2026-12-08"]?.timeBlocks[0]?.activity)).toBe("Breakfast");
}, { clock: true }));

test("Home Quick Add retries a failed local goal save once in Strict Mode", { timeout: 90_000 }, async () => isolated(390, async page => {
  await page.clock.setSystemTime(new Date("2026-12-09T05:59:00+07:00"));
  await page.getByRole("link", { name: "Home", exact: true }).click();
  const goals = page.getByRole("region", { name: "Goals", exact: true });
  await expect(goals).toBeHidden();
  await page.getByRole("button", { name: "Quick Add" }).click();
  const compose = page.getByRole("dialog", { name: "Quick Add" });
  const input = compose.getByRole("textbox", { name: "Text to save" });
  await input.fill("Finish the photo album");
  await page.evaluate(() => {
    const setItem = Storage.prototype.setItem;
    const put = IDBObjectStore.prototype.put;
    Storage.prototype.setItem = function(key, value) {
      if (window.failHomeSave && key.startsWith("circle-os-state-v2")) throw new Error("Synthetic local failure");
      return setItem.call(this, key, value);
    };
    IDBObjectStore.prototype.put = function(value, key) {
      if (window.failHomeSave && key === "circle-os-state-v2") throw new Error("Synthetic indexed failure");
      return put.call(this, value, key);
    };
    window.failHomeSave = true;
  });
  const arrow = compose.getByRole("button", { name: "Choose where to save" });
  const goal = compose.getByRole("button", { name: "Goal", exact: true });
  await arrow.click();
  await goal.click();
  await expect(compose.getByRole("alert")).toContainText("Try again");
  await expect(input).toHaveValue("Finish the photo album");
  await expect(goals).toBeHidden();
  await page.evaluate(() => { window.failHomeSave = false; });
  await arrow.click();
  await goal.click();
  await expect(compose).not.toBeVisible();
  await expect(goals.getByText("Finish the photo album")).toBeVisible();
  await page.reload();
  await ready(page);
  await expect(goals.getByText("Finish the photo album")).toBeVisible();
  await expect.poll(() => page.evaluate(() => Object.values(window.circle.state.goals.items).filter(goal => goal.text === "Finish the photo album").length)).toBe(1);
  await page.clock.setSystemTime(new Date("2026-12-09T06:00:00+07:00"));
  await page.reload();
  await ready(page);
  await expect(goals).toBeHidden();
  assert.equal(await page.evaluate(() => Object.values(window.circle.state.goals.items).filter(goal => goal.text === "Finish the photo album").length), 1);
}, { clock: true, strictMode: true }));

for (const width of [360, 390, 416]) {
  test(`root swipes respect local gestures at ${width}px`, { timeout: 120_000 }, () => isolated(width, async (page, context) => {
    const touch = await context.newCDPSession(page);
    const nav = page.getByRole("navigation", { name: "Circle OS" });
    const active = name => expect(nav.getByRole("link", { name, exact: true })).toHaveAttribute("aria-current", "page");
    const horizontal = (x, y, direction, distance = 145) => touchTravel(touch,
      Array.from({ length: 7 }, (_, step) => ({ x: x + direction * distance * step / 6, y })));
    async function rootSwipe(direction) {
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      const header = await page.locator(".os-header").boundingBox();
      const home = await page.locator(".os-route-layer.is-current main[aria-label='Home']").count();
      const brand = await page.locator(".os-header-brand").boundingBox();
      // The glass around the wordmark link is open space inside the header.
      await horizontal(home ? width / 2 : brand.x + brand.width - 16,
        home ? 290 : header.y + header.height / 2, direction, home ? 120 : 80);
    }
    async function swipeBetweenRows(root, direction) {
      const rows = page.locator(`${root} .os-explore-row`);
      const firstCarousel = rows.first().locator(".os-explore-carousel");
      const secondRow = rows.nth(1);
      await secondRow.evaluate(async row => {
        row.scrollIntoView({ block: "center", behavior: "instant" });
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      });
      const first = await firstCarousel.boundingBox();
      const second = await secondRow.boundingBox();
      const gapTop = first.y + first.height;
      assert.ok(second.y > gapTop, "there is open space between carousel rows");
      const x = width / 2;
      const y = (gapTop + second.y) / 2;
      const isOpenSpace = await page.evaluate(({ root, x, y }) => {
        const hit = document.elementFromPoint(x, y);
        return Boolean(hit?.closest(root) && !hit.closest(".os-explore-carousel, button, a"));
      }, { root, x, y });
      assert.ok(isOpenSpace, "the touch starts in the visible gap between carousel rows");
      await horizontal(x, y, direction);
    }
    async function swipeRows(root, direction) {
      const rows = page.locator(`${root} .os-explore-carousel`);
      await expect(rows).toHaveCount(3);
      for (const row of await rows.all()) {
        await row.scrollIntoViewIfNeeded();
        const box = await row.boundingBox();
        await horizontal(box.x + box.width * .74, box.y + 68, -1, 210);
        await expect.poll(() => row.evaluate(element => element.scrollLeft)).toBeGreaterThan(50);
        const panels = row.locator(".os-explore-panel");
        await expect(panels.last()).toHaveClass(/is-selected/);
        if (direction > 0) await row.evaluate(element => element.scrollTo({ left: 0, behavior: "instant" }));
        await expect(direction < 0 ? panels.last() : panels.first()).toHaveClass(/is-selected/);
        await horizontal(box.x + box.width * (direction < 0 ? .74 : .26), box.y + 68, direction);
        await active(root === ".os-today-previews" ? "Today" : "Explore");
      }
    }

    await rootSwipe(1);
    await active("Today");
    await swipeRows(".os-today-previews", -1);
    await swipeBetweenRows(".os-today-previews", -1);
    await active("Home");
    await rootSwipe(-1);
    await active("Reflect");
    await page.getByRole("button", { name: "What matters to me", exact: true }).press("Enter");
    const session = page.locator(".vision-life-apps");
    await session.scrollIntoViewIfNeeded();
    const declaration = session.locator(".os-app-page.current");
    const firstDeclaration = await declaration.innerText();
    const box = await session.boundingBox();
    await horizontal(box.x + box.width * .76, box.y + 93, -1);
    await expect.poll(() => declaration.innerText()).not.toBe(firstDeclaration);
    await active("Reflect");
    await rootSwipe(-1);
    await active("Explore");
    await swipeRows(".os-explore", 1);
    await rootSwipe(-1);
    await active("Explore");
    await swipeBetweenRows(".os-explore", 1);
    await active("Reflect");
    for (const name of ["Home", "Today"]) {
      await rootSwipe(1);
      await active(name);
    }
    const header = await page.locator(".os-header").boundingBox();
    const x = width / 2, y = header.y + header.height / 2;
    await touchTravel(touch, [{ x, y }, { x: x - 8, y: y + 36 }, { x: x - 110, y: y + 44 }]);
    await active("Today");
    const firstRow = await page.locator(".os-today-previews .os-explore-carousel").first().boundingBox();
    await touchTravel(touch, [260, 230, 200, 170, 140].map(offset => ({ x, y: firstRow.y + offset })));
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(20);
    await active("Today");
    await nav.getByRole("link", { name: "Home", exact: true }).press("Enter");
    await active("Home");
    await touch.detach();
  }, { reducedMotion: width === 390 ? "no-preference" : "reduce" }));

  test(`feeling strand study handles selection and cancellation at ${width}px`, { timeout: 90_000 }, () => isolated(width, async (page, context) => {
    await page.evaluate(() => window.navigate("/onboarding-preview/feeling-study"));
    const dial = page.getByRole("radiogroup");
    const value = dial.locator(".onboarding-feeling-value");
    await expect(value).toHaveText("–");
    const strands = dial.locator(".onboarding-feeling-strands");
    await expect(strands).toBeVisible();
    const drawing = () => strands.evaluate(canvas => canvas.toDataURL());
    await expect.poll(() => strands.evaluate(canvas => canvas.getContext("2d").getImageData(278, 66, 5, 28)
      .data.some((channel, index) => index % 4 === 3 && channel > 0))).toBe(true);
    const blank = await drawing();
    if (width === 360) {
      await expect.poll(drawing).not.toBe(blank);
      await expect(value).toHaveText("–");
    } else {
      await page.waitForTimeout(850);
      assert.equal(await drawing(), blank);
    }
    const box = await dial.locator("svg").boundingBox();
    const circlePoint = degrees => ({
      x: box.x + box.width / 2 + box.width * .4 * Math.sin(degrees * Math.PI / 180),
      y: box.y + box.height / 2 - box.height * .4 * Math.cos(degrees * Math.PI / 180),
    });
    const touch = await context.newCDPSession(page);
    const low = circlePoint(-160);
    const hit = await page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.getAttribute("class"), low);
    assert.equal(hit, "onboarding-feeling-hit", JSON.stringify({ box, low, hit }));
    await touchTravel(touch, [low]);
    await expect(dial.getByRole("radio", { name: "0 out of 10", exact: true })).toBeChecked();
    const half = [-145, -120, -95, -70, -45, -20, 0].map(circlePoint);
    await touchTravel(touch, half);
    await expect(value).toHaveText("5");
    await expect.poll(drawing).not.toBe(blank);
    const halfFill = await drawing();
    await touchTravel(touch, [0, 25, 50, 75, 100, 125, 160].map(circlePoint), true);
    await expect(value).toHaveText("5");
    await expect.poll(drawing).toBe(halfFill);
    const middle = dial.getByRole("radio", { name: "5 out of 10" });
    await middle.press("ArrowRight");
    const sixth = dial.getByRole("radio", { name: "6 out of 10" });
    await expect(sixth).toBeChecked();
    await sixth.press("End");
    await expect(dial.getByRole("radio", { name: "10 out of 10" })).toBeChecked();
    await expect.poll(drawing).not.toBe(halfFill);
    if (width === 390) await page.screenshot({ path: "outputs/feeling-dial-study-390.png" });
    await page.emulateMedia({ forcedColors: "active" });
    await expect(strands).toBeHidden();
    await expect(dial.locator(".onboarding-feeling-fill")).toBeVisible();
    await touch.detach();
    await page.evaluate(() => window.navigate("/os/today"));
  }, { reducedMotion: width === 360 ? "no-preference" : "reduce" }));
}

for(const reduced of [false,true])test('Gratitude wave study '+(reduced?'reduced motion':'normal motion'),{timeout:90000},()=>isolated(reduced?320:390,async page=>{
  await page.evaluate(()=>window.navigate('/onboarding-preview/gratitude-study'));
  const section=page.getByRole('region',{name:'Gratitude',exact:true}),frame=section.locator('.os-gratitude-frame'),button=section.getByRole('button',{name:"Tap when you're grateful.",exact:true}),wave=section.locator('.os-gratitude-wave');
  const before=await page.evaluate(()=>JSON.stringify({state:window.circle.state,writing:window.writing?.history}));
  const bounds=await frame.boundingBox(),text=await button.boundingBox();await expect(wave).toHaveCount(0);
  assert.ok(Math.abs((text.x+text.width/2)-(bounds.x+bounds.width/2))<1,'touch surface centres within the box');
  const body=await section.locator('.os-app-page.current .os-page-body').boundingBox();assert.ok(Math.abs((text.y+text.height/2)-(body.y+body.height/2))<1,'reminder centres in its touch body above navigation');
  const words=await button.evaluate(el=>{const range=document.createRange();range.selectNodeContents(el.querySelector('span'));const r=range.getBoundingClientRect(),s=getComputedStyle(el);return {x:r.x,y:r.y,width:r.width,height:r.height,display:s.display,textAlign:s.textAlign,justifyItems:s.justifyItems,child:getComputedStyle(el.querySelector('span')).cssText};});assert.ok(Math.abs(words.x+words.width/2-bounds.x-bounds.width/2)<1,'actual wording centres horizontally '+JSON.stringify({words,bounds}));
  await expect(button).toHaveCSS('font-size','18px');await expect(button).toHaveCSS('font-weight','400');
  assert.equal(await frame.evaluate(el=>getComputedStyle(el).overflow),'hidden');assert.ok(text.width>=44&&text.height>=44);
  const metrics=await section.evaluate(el=>{const title=el.querySelector('h2').getBoundingClientRect(),box=el.querySelector('.os-gratitude-frame').getBoundingClientRect();return {gap:box.top-title.bottom,left:box.left-title.left,height:box.height,gutter:box.left};});assert.ok(Math.abs(metrics.gap-24)<1);assert.ok(Math.abs(metrics.left)<1);assert.ok(metrics.height>=344);assert.ok(Math.abs(metrics.gutter-24)<1);
  console.log('Gratitude geometry',reduced?320:390,JSON.stringify(metrics));
  const x=text.x+text.width*.25,y=text.y+text.height*.3;await page.mouse.click(x,y);await expect(wave).toHaveCount(1);
  const id=await wave.getAttribute('data-wave-id');assert.ok(Math.abs(parseFloat(await wave.evaluate(el=>el.style.left))-(x-bounds.x))<1);assert.ok(Math.abs(parseFloat(await wave.evaluate(el=>el.style.top))-(y-bounds.y))<1);
  await page.mouse.click(text.x+text.width*.75,text.y+text.height*.7);await expect(wave).toHaveAttribute('data-wave-id',id);await expect(button).toHaveAttribute('aria-disabled','true');
  assert.deepEqual(await button.boundingBox(),text,'wording and target remain still');
  if(reduced){await expect(wave).toHaveCSS('animation-name','none');await expect(wave).toHaveCSS('width','44px');}
  else {await expect(wave).toHaveCSS('animation-duration','4.5s, 4.5s');const initial=await wave.evaluate(el=>getComputedStyle(el).transform);await expect.poll(()=>wave.evaluate(el=>getComputedStyle(el).transform)).not.toBe(initial);}
  if(!reduced){const samples=await wave.evaluate(el=>{const animations=el.getAnimations();animations.forEach(a=>a.pause());const travel=animations.find(a=>a.animationName==='gratitude-wave-travel');const values=[500,1500,2500,3500].map(time=>{travel.currentTime=time;return new DOMMatrix(getComputedStyle(el).transform).a;});animations.forEach(a=>a.currentTime=900);return values;});assert.ok(samples[0]<.4,'visible travel starts slower');const distances=samples.slice(1).map((v,i)=>v-samples[i]);assert.ok(distances[0]>distances[1]&&distances[1]>distances[2]&&distances[2]>0,'travel slows continuously while still moving');}
  if(!reduced){
    const shown=await frame.screenshot();await wave.evaluate(el=>el.style.visibility='hidden');const hidden=await frame.screenshot();await wave.evaluate(el=>el.style.visibility='');
    const a=await sharp(shown).removeAlpha().raw().toBuffer(),b=await sharp(hidden).removeAlpha().raw().toBuffer();let changed=0,peak=0;for(let i=0;i<a.length;i++){const delta=Math.abs(a[i]-b[i]);if(delta>3)changed++;peak=Math.max(peak,delta);}assert.ok(changed>40&&peak>10,'the wave visibly changes rendered pixels');
  }
  await page.screenshot({path:'outputs/gratitude-wave-'+(reduced?'320':'390')+'.png'});
  if(!reduced)await wave.evaluate(el=>el.getAnimations().forEach(a=>a.play()));
  await expect(wave).toHaveCount(0,{timeout:6500});await expect(button).toHaveAttribute('aria-disabled','false');
  await button.press('Enter');await expect(wave).toHaveCount(1);assert.ok(Math.abs(parseFloat(await wave.evaluate(el=>el.style.left))-bounds.width/2)<1);
  await page.waitForTimeout(3100);await expect(wave).toHaveCount(1);await expect(button).toHaveAttribute('aria-disabled','true');
  await expect(wave).toHaveCount(0,{timeout:3000});
  await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+80,y+40,{steps:5});await page.mouse.up();await expect(wave).toHaveCount(0);
  assert.equal(await page.evaluate(()=>JSON.stringify({state:window.circle.state,writing:window.writing?.history})),before);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.evaluate(()=>window.navigate('/os/today'));
},{reducedMotion:reduced?'reduce':'no-preference'}));

for(const reduced of [false,true])test('Reflect Gratitude accepted wave '+(reduced?'reduced':'normal'),{timeout:90000},()=>isolated(reduced?320:390,async page=>{
  await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);
  await expect(page.getByRole('region',{name:'Feelings',exact:true}).getByRole('button',{name:'Check in',exact:true})).toBeEnabled();
  const box=page.getByRole('region',{name:'Gratitude',exact:true}),frame=box.locator('.os-gratitude-frame'),button=box.getByRole('button',{name:"Tap when you're grateful.",exact:true}),wave=box.locator('.os-gratitude-wave');
  await button.scrollIntoViewIfNeeded();
  const before=await page.evaluate(async()=>({state:JSON.stringify(window.circle.state),writing:JSON.stringify(await window.api.load())}));
  const headings=await page.locator('.os-reflect-panels > section > h2').allTextContents();assert.deepEqual(headings,['Athena’s readings','Feelings','Gratitude']);
  const metrics=await box.evaluate(el=>{const title=el.querySelector('h2').getBoundingClientRect(),frame=el.querySelector('.os-gratitude-frame').getBoundingClientRect();return {gap:frame.top-title.bottom,left:frame.left,height:frame.height,width:frame.width};});assert.equal(metrics.gap,24);assert.equal(metrics.left,24);assert.equal(metrics.height,422);console.log('Reflect Gratitude',JSON.stringify(metrics));
  const rect=await button.boundingBox(),outer=await frame.boundingBox(),x=rect.x+rect.width*.3,y=rect.y+rect.height*.4;
  await page.mouse.click(x,y);await expect(wave).toHaveCount(1);assert.ok(Math.abs(parseFloat(await wave.evaluate(el=>el.style.left))-(x-outer.x))<1);
  const id=await wave.getAttribute('data-wave-id');await page.mouse.click(x+20,y+10);await expect(wave).toHaveAttribute('data-wave-id',id);
  if(reduced)await expect(wave).toHaveCSS('animation-name','none');else await expect(wave).toHaveCSS('animation-duration','4.5s, 4.5s');
  await page.screenshot({path:'outputs/reflect-gratitude-'+(reduced?'320':'390')+'.png',fullPage:true});
  await expect(wave).toHaveCount(0,{timeout:6500});await button.press('Enter');await expect(wave).toHaveCount(1);assert.ok(Math.abs(parseFloat(await wave.evaluate(el=>el.style.left))-outer.width/2)<1);
  await page.waitForTimeout(3100);await expect(wave).toHaveCount(1);await expect(wave).toHaveCount(0,{timeout:3000});
  const after=await page.evaluate(async()=>({state:JSON.stringify(window.circle.state),writing:JSON.stringify(await window.api.load())}));assert.deepEqual(after,before);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
},{reducedMotion:reduced?'reduce':'no-preference'}));

test('quiet orbit study breathes and settles with smooth deceleration',{timeout:90000},()=>isolated(390,async(page,context)=>{
  await page.evaluate(()=>{window.feelingOrbit=true;window.navigate('/onboarding-preview/feeling-study');});
  const dial=page.getByRole('radiogroup'),ring=dial.locator('.quiet-orbit-ring'),bead=dial.locator('.quiet-orbit-bead');
  await expect(dial.locator('.onboarding-feeling-value')).toHaveText('–');await expect(bead).toHaveCount(0);
  await expect(ring).toHaveCSS('animation-duration','5.5s');await expect(ring).toHaveCSS('animation-play-state','running');
  const opacity=await ring.evaluate(el=>getComputedStyle(el).opacity);await expect.poll(()=>ring.evaluate(el=>getComputedStyle(el).opacity)).not.toBe(opacity);
  await expect(ring).toHaveCSS('stroke-width','3px');
  const restGlow=await ring.evaluate(el=>getComputedStyle(el).filter);assert.match(restGlow,/drop-shadow/);
  await page.screenshot({path:'outputs/quiet-orbit-rest-390.png'});
  const touch=await context.newCDPSession(page),box=await dial.locator('svg').boundingBox();
  const at=angle=>({x:box.x+box.width/2+box.width*.375*Math.sin(angle*Math.PI/180),y:box.y+box.height/2-box.height*.375*Math.cos(angle*Math.PI/180)});
  await touchTravel(touch,[at(0)]);await expect(dial.getByRole('radio',{name:'5 out of 10',exact:true})).toBeChecked();
  await page.waitForTimeout(700);
  assert.equal(Number(await bead.getAttribute('r')),6.5);
  await page.evaluate(()=>{window.orbitSamples=[];const start=performance.now();function tick(now){window.orbitSamples.push({t:now-start,p:Number(document.querySelector('[data-position]').dataset.position)});if(now-start<750)requestAnimationFrame(tick);}requestAnimationFrame(tick);});
  await dial.getByRole('radio',{name:'5 out of 10',exact:true}).press('End');
  await expect(dial).toHaveAttribute('data-settling','true');await expect(ring).toHaveCSS('animation-play-state','paused');
  await page.waitForTimeout(800);await expect(dial).toHaveAttribute('data-settling','false');await expect(ring).toHaveCSS('animation-play-state','running');
  const samples=await page.evaluate(()=>window.orbitSamples);const moving=samples.filter(s=>s.p>5&&s.p<9.999);assert.ok(moving.length>10);
  const speeds=moving.slice(1).map((s,i)=>(s.p-moving[i].p)/(s.t-moving[i].t));assert.ok(speeds[0]>speeds.at(-1)*5);assert.ok(moving.every((s,i)=>i===0||s.p>=moving[i-1].p));
  await expect(dial.getByRole('radio',{name:'10 out of 10',exact:true})).toBeChecked();
  assert.equal(Number(await bead.getAttribute('r')),8);
  const high=await ring.evaluate(el=>{const animation=el.getAnimations()[0];animation.pause();animation.currentTime=0;const low=Number(getComputedStyle(el).opacity);animation.currentTime=2750;const high=Number(getComputedStyle(el).opacity);animation.play();return {low,high};});
  assert.ok(Math.abs(high.low-.9)<.01&&Math.abs(high.high-1)<.01,JSON.stringify(high));
  assert.notEqual(await ring.evaluate(el=>getComputedStyle(el).filter),restGlow);
  await expect(ring).toHaveCSS('animation-duration','5.5s');
  await touchTravel(touch,[at(160),at(175),at(-175),at(-160)]);await expect(dial.getByRole('radio',{name:'10 out of 10',exact:true})).toBeChecked();
  await page.screenshot({path:'outputs/quiet-orbit-390.png'});
  await page.emulateMedia({reducedMotion:'reduce'});await expect(ring).toHaveCSS('animation-name','none');await dial.getByRole('radio',{name:'10 out of 10',exact:true}).press('Home');await expect(dial).toHaveAttribute('data-position','0');
  assert.equal(Number(await bead.getAttribute('r')),5);await expect(ring).toHaveCSS('opacity','0.84');
  await page.emulateMedia({reducedMotion:'no-preference'});
  const low=await ring.evaluate(el=>{const animation=el.getAnimations()[0];animation.pause();animation.currentTime=0;const low=Number(getComputedStyle(el).opacity);animation.currentTime=2750;const high=Number(getComputedStyle(el).opacity);animation.play();return {low,high};});
  assert.ok(Math.abs(low.low-.78)<.01&&Math.abs(low.high-.9)<.01,JSON.stringify(low));
  assert.ok(high.low>low.low&&high.high>low.high);await page.emulateMedia({reducedMotion:'reduce'});
  await page.setViewportSize({width:320,height:740});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await page.screenshot({path:'outputs/quiet-orbit-320.png'});
  await page.emulateMedia({forcedColors:'active'});await expect(ring).toHaveCSS('opacity','1');await expect(ring).toHaveCSS('filter','none');await expect(bead).toBeVisible();await touch.detach();
  await expect(dial.locator('.onboarding-feeling-value')).toHaveCSS('font-size','48px');
  await page.evaluate(()=>window.navigate('/os/today'));
},{reducedMotion:'no-preference'}));

for(const [width,height] of [[360,740],[390,844],[416,844]]) test(`writing pair shares glass, cues and action spacing at ${width}x${height}`,{timeout:90_000},async()=>isolated(width,async(page,context)=>{
  await quoteBackend(context);
  const nav=page.getByRole("navigation",{name:"Circle OS",exact:true});
  await openRoutineTool(page);
  const routine=page.locator(".os-habit-session");
  const reference=await routine.evaluate(el=>{
    const habits=el.querySelector(".os-habit-body-session"),tasks=el.querySelector(".os-task-body-session"),add=el.querySelector(".os-notes-add");
    return {section:tasks.getBoundingClientRect().top-habits.getBoundingClientRect().bottom,button:add.getBoundingClientRect().height};
  });
  console.log("Writing cue reference",width,JSON.stringify(reference));
  assert.equal(reference.section,40);assert.equal(reference.button,44);
  await routine.screenshot({path:`outputs/writing-pair-routine-${width}.png`});
  await nav.getByRole("link",{name:"Today",exact:true}).click();
  await page.getByRole("button",{name:"Note",exact:true}).click();
  const note=notePage(page),frame=page.locator(".os-checkin-session"),noteInput=note.getByRole("textbox",{name:"Write a note",exact:true});
  await expect(note.getByRole("button",{name:"Back",exact:true})).toBeVisible();
  await noteInput.fill("A synthetic note across the pair.");await accepted(page,"A synthetic note across the pair.");await noteInput.blur();
  const measure=async box=>{await expect.poll(()=>box.evaluate(el=>Math.abs(el.getBoundingClientRect().left-el.closest('.os-swipe-session').getBoundingClientRect().left-1))).toBeLessThan(1);return box.evaluate(el=>{
    const cue=el.querySelector(".os-routine-swipe-cue button"),action=el.querySelector(".os-writing-footer .os-creative-button"),frame=el.closest(".os-swipe-session").getBoundingClientRect();
    const range=document.createRange(),text=[...cue.childNodes].find(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());range.selectNodeContents(text);const wording=range.getBoundingClientRect();
    return {gap:wording.top-action.getBoundingClientRect().bottom,right:cue.parentElement.classList.contains("is-back")?cue.getBoundingClientRect().left-frame.left-1:frame.right-cue.getBoundingClientRect().right-1,target:cue.getBoundingClientRect().height,action:action.getBoundingClientRect().height,body:getComputedStyle(el.querySelector("textarea")).color};
  });};
  const noteMetrics=await measure(note);console.log("Writing Note cue",width,JSON.stringify(noteMetrics));
  assert.ok(Math.abs(noteMetrics.gap-reference.visibleSection)<1);assert.ok(Math.abs(noteMetrics.right-24)<1);assert.ok(noteMetrics.target>=44);assert.equal(noteMetrics.action,52);
  await frame.screenshot({path:`outputs/writing-pair-note-${width}.png`});
  await note.getByRole("button",{name:"Open Deep Thoughts",exact:true}).click();
  const deep=page.locator(".os-writing-page.os-deep-thoughts-page"),answer=deep.getByRole("textbox",{name:"Answer the deep thought",exact:true});
  await expect(answer).toBeVisible();assert.equal(await page.evaluate(()=>location.hash),"#thoughts");
  await expect(deep.getByRole("button",{name:"Show a Quote",exact:true})).toHaveText("Quote");
  await expect(page.locator(".os-note-tool-back")).toBeHidden();
  await expect(deep.getByRole("button",{name:"History",exact:true})).toHaveCSS("font-weight","700");
  const deepMetrics=await measure(deep);console.log("Writing Deep Thoughts cue",width,JSON.stringify(deepMetrics));
  assert.ok(Math.abs(deepMetrics.gap-reference.visibleSection)<1);assert.ok(Math.abs(deepMetrics.right-24)<1);assert.equal(deepMetrics.action,52);assert.equal(deepMetrics.body,"rgb(241, 239, 232)");
  const question=await deep.locator(".os-deep-thought-question").textContent();
  await answer.fill("An unfinished synthetic answer.");
  await deep.getByRole("button",{name:"Open Note",exact:true}).click();await expect(noteInput).toHaveValue("A synthetic note across the pair.");
  await thoughts(page);await expect(answer).toHaveValue("An unfinished synthetic answer.");
  await page.reload();await ready(page);await expect(answer).toHaveValue("An unfinished synthetic answer.");await expect(deep.locator(".os-deep-thought-question")).toHaveText(question);
  await deep.getByRole("button",{name:"Show a Quote",exact:true}).click();await expect(page.locator(".os-quote-page")).toContainText("Synthetic quote 1");
  await swipeBoundary(page,-500);await expect(answer).toHaveValue("An unfinished synthetic answer.");await expect(deep.locator(".os-deep-thought-question")).toHaveText(question);
  const long=Array(28).fill("A longer synthetic answer.").join("\n");await answer.fill(long);await answer.blur();
  await expect.poll(()=>deep.evaluate(el=>el.closest(".os-swipe-session").getBoundingClientRect().height)).toBeGreaterThan(height);
  const growth=await deep.evaluate(el=>({height:el.closest(".os-swipe-session").getBoundingClientRect().height,scrollers:[...el.querySelectorAll("*")].filter(n=>["auto","scroll"].includes(getComputedStyle(n).overflowY)&&n.scrollHeight>n.clientHeight+1).length}));
  assert.ok(growth.height>height);assert.equal(growth.scrollers,0);
  await answer.fill("A saved synthetic answer.");await deep.getByRole("button",{name:"Send",exact:true}).click();await accepted(page,"A saved synthetic answer.");
  await expect(answer).toHaveValue("A saved synthetic answer.");await expect(deep.getByRole("button",{name:"Next question",exact:true})).toBeVisible();
  await answer.fill("A corrected synthetic answer.");await deep.getByRole("button",{name:"Save changes",exact:true}).click();await accepted(page,"A corrected synthetic answer.");
  await deep.getByRole("button",{name:"Next question",exact:true}).click();await expect(deep.locator(".os-deep-thought-question")).not.toHaveText(question);
  await frame.screenshot({path:`outputs/writing-pair-deep-${width}.png`});
  await deep.getByRole("button",{name:"Open Note",exact:true}).click();await note.getByRole("button",{name:"Back",exact:true}).click();
  await page.getByRole("button",{name:"Deep Thoughts",exact:true}).click({position:{x:40,y:40}});await expect(answer).toBeVisible();
  await nav.getByRole("link",{name:"Today",exact:true}).click();await expect(page.locator(".os-note-open")).toHaveCount(0);
  console.log("Writing pair",width,height,JSON.stringify({reference,noteMetrics,deepMetrics,growth}));
},{height}));

for(const [width,height] of [[360,740],[390,844],[416,844]]) test(`full-page Log adoption at ${width}x${height}`,{timeout:90_000},async()=>isolated(width,async page=>{
  const entry=page.getByRole("button",{name:"Log",exact:true}),box=page.locator(".os-log-session");
  await expect(box).toBeHidden();await entry.click();await expect(box).toBeVisible();
  await expect(box.getByRole("button",{name:"History",exact:true})).toBeVisible();
  await expect(box.getByRole("button",{name:"History",exact:true})).toHaveCSS("text-transform","none");
  await expect(box.getByRole("button",{name:"Now",exact:true})).toHaveCount(0);
  const timeline=box.locator(".os-timeline"),rows=timeline.locator("article");
  await expect(timeline.locator(":scope > :first-child")).toHaveAttribute("data-log-hour","6");
  const addHour=timeline.getByRole("button",{name:/^Add \d{2}:00 to the log$/});
  await expect(addHour).toHaveText("+");
  const plusGeometry=()=>addHour.evaluate(button=>{
    const bounds=button.getBoundingClientRect(),timeline=button.parentElement.getBoundingClientRect();
    return {width:bounds.width,height:bounds.height,offset:bounds.left+bounds.width/2-timeline.left-timeline.width/2};
  });
  await expect.poll(async()=>{
    const {width,height}=await plusGeometry();
    return Math.min(width,height);
  },{message:"add-hour touch target at rest"}).toBeGreaterThanOrEqual(44);
  assert.ok(Math.abs((await plusGeometry()).offset)<=1,"add-hour control is centered");
  await expect(addHour).toHaveCSS("color","rgb(227, 107, 55)");
  const rowCount=await rows.count();
  const nextHour=Number(await rows.last().getAttribute("data-log-hour"))+1;
  await addHour.click();
  await expect(rows).toHaveCount(rowCount+1);
  await expect(rows.last()).toHaveAttribute("data-log-hour",String(nextHour));
  const title=box.getByRole("textbox",{name:"What this day is called",exact:true});
  await title.fill("Synthetic glass Log");await title.blur();
  await box.locator(".os-timeline article .os-add-moment").first().click();
  const main=box.getByRole("textbox",{name:/^Main activity at/});await expect(main).toBeVisible();
  await main.fill("A synthetic walk");await box.getByRole("button",{name:"Save main activity",exact:true}).click();
  await expect(box.getByRole("button",{name:"A synthetic walk",exact:true})).toBeVisible();
  const activity=box.locator(".os-timeline article").filter({hasText:"A synthetic walk"});
  await expect(activity.locator('.os-log-copy > button')).toHaveCSS('font-size','18px');
  await expect(activity.locator('.os-log-copy > button')).toHaveCSS('font-weight','700');
  const alignment=await activity.evaluate(el=>{const a=el.querySelector('.os-time-range').getBoundingClientRect(),b=el.querySelector('.os-log-copy > button').getBoundingClientRect();return Math.abs(a.top-b.top);});assert.ok(alignment<=1,`hour/activity alignment ${alignment}`);
  console.log('alignment styles',await activity.evaluate(el=>['.os-time-range','.os-time-range strong','.os-log-copy > button'].map(s=>{const e=el.querySelector(s),c=getComputedStyle(e),r=e.getBoundingClientRect();return {s,display:c.display,align:c.alignItems,height:r.height,top:r.top,line:c.lineHeight,size:c.fontSize};})));
  const inkAlignment=await activity.evaluate(el=>{const center=s=>{const range=document.createRange();range.selectNodeContents(el.querySelector(s).lastChild);const r=range.getBoundingClientRect();return r.top+r.height/2;};return Math.abs(center('.os-time-range strong')-center('.os-log-copy > button'));});assert.ok(inkAlignment<=2,`visible hour/activity alignment ${inkAlignment}`);
  await activity.getByRole("button",{name:/^Add a small moment/}).click();
  await activity.getByRole("textbox",{name:/^Small moment at/}).fill("A synthetic small moment");
  await activity.getByRole("button",{name:"Save small moment",exact:true}).click();
  await expect(activity.locator('.os-log-copy ul')).toHaveCSS('font-size','18px');
  await page.reload();await ready(page);await expect(title).toHaveValue("Synthetic glass Log");
  await expect(rows.last()).toHaveAttribute("data-log-hour",String(nextHour));
  await expect(box.getByRole("button",{name:"A synthetic walk",exact:true})).toBeVisible();
  await expect(box.getByRole("button",{name:"A synthetic small moment",exact:true})).toBeVisible();
  const metrics=await box.evaluate(el=>{const p=el.querySelector(".os-log-page"),header=p.querySelector(".os-page-header-left"),heading=p.querySelector(".os-page-heading");return {height:el.getBoundingClientRect().height,gap:heading.getBoundingClientRect().top-header.getBoundingClientRect().bottom,scrollers:[...el.querySelectorAll("*")].filter(n=>["auto","scroll"].includes(getComputedStyle(n).overflowY)&&n.scrollHeight>n.clientHeight+1).length,color:getComputedStyle(p).color};});
  assert.equal(metrics.gap,24);assert.equal(metrics.scrollers,0);assert.ok(metrics.height>=height-196);assert.equal(metrics.color,"rgb(241, 239, 232)");
  await box.screenshot({path:`outputs/log-adoption-${width}.png`,animations:"disabled"});
  await box.getByRole("button",{name:"Open Week",exact:true}).click();await expect(box.locator(".os-log-week")).toBeVisible();
  await box.evaluate(el=>el.dispatchEvent(new WheelEvent("wheel",{deltaX:-500,deltaY:0,bubbles:true,cancelable:true})));await expect(title).toBeVisible();
  await page.getByRole("navigation",{name:"Circle OS",exact:true}).getByRole("link",{name:"Today",exact:true}).click();await expect(entry).toBeVisible();await expect(box).toBeHidden();
  console.log("Log adoption",width,height,JSON.stringify(metrics));
},{height}));

for (const width of [360, 390, 416]) test(`Today dashboard opens all six tools at ${width}px`, { timeout: 90000 }, async () => isolated(width, async page => {
  const dashboard = page.locator('.os-today-dashboard');
  const destinations = [['Notes', '.os-notes-list-page'], ['Deep Thoughts', '.os-deep-thoughts-page'], ['Routine', '.os-routine-open'], ['Protocol', '.os-protocol-home'], ['Log', '.os-log-open .os-timeline'], ['Week', '.os-week-overview']];
  for (const [name, selector] of destinations) {
    await dashboard.getByRole('navigation', { name: 'All tools' }).getByRole('button', { name, exact: true }).click();
    await expect(page.locator(selector)).toBeVisible();
    await expect(dashboard).toBeHidden();
    await page.getByRole('navigation', { name: 'Circle OS', exact: true }).getByRole('link', { name: 'Today', exact: true }).click();
    await expect(dashboard).toBeVisible();
  }
}));

for (const [width, reducedMotion] of [[320, 'reduce'], [360, 'reduce'], [390, 'reduce'], [416, 'reduce'], [1024, 'reduce'], [390, 'no-preference']]) test(`Today outside section headings and circular shortcut dots at ${width}px (${reducedMotion})`, { timeout: 90000 }, async () => isolated(width, async page => {
  const dashboard = page.locator('.os-today-dashboard');
  async function geometry() {
    const measurements = await dashboard.locator('.os-day-group').evaluateAll(groups => groups.map(group => {
      const title = group.querySelector('.os-day-section-title'), button = title.querySelector('button');
      const box = group.querySelector('.os-day-section'), bounds = box.getBoundingClientRect(), label = title.getBoundingClientRect();
      const target = button.getBoundingClientRect(), type = getComputedStyle(button);
      return { name: button.textContent, gap: bounds.top - label.bottom, left: label.left - bounds.left, width: label.width - bounds.width,
        targetWidth: target.width, targetHeight: target.height, size: type.fontSize, weight: type.fontWeight, line: type.lineHeight,
        tracking: type.letterSpacing, headingFont: getComputedStyle(title.querySelector('h2')).font, inside: box.contains(title), innerHeadingCount: box.querySelectorAll('.os-day-section-title').length };
    }));
    for (const item of measurements) {
      assert.equal(item.gap, 24); assert.equal(item.left, 0); assert.equal(item.width, 0);
      assert.equal(item.inside, false); assert.equal(item.innerHeadingCount, 0);
      assert.ok(item.targetWidth >= 44 && item.targetHeight >= 44);
      assert.equal(item.size, '28px', JSON.stringify(item)); assert.equal(item.weight, '700'); assert.equal(item.line, '33.6px'); assert.equal(item.tracking, '-0.42px');
    }
    assert.equal(await dashboard.evaluate(el => el.scrollWidth > el.clientWidth + 1), false);
    return measurements;
  }
  assert.equal((await geometry()).length, 3);
  const shortcut = dashboard.getByRole('button', { name: 'Open tools', exact: true });
  const accountIcon = page.getByRole('button', { name: 'Open account', exact: true }).locator('span');
  await expect(accountIcon).toBeVisible();
  await expect(shortcut.locator('span[aria-hidden="true"]')).toHaveText('⋯');
  assert.equal(await shortcut.locator('span').textContent(), await accountIcon.textContent());
  for (const property of ['font-family', 'font-size', 'font-weight', 'line-height'])
    assert.equal(await shortcut.evaluate((el, property) => getComputedStyle(el).getPropertyValue(property), property), await accountIcon.evaluate((el, property) => getComputedStyle(el).getPropertyValue(property), property));
  await expect(shortcut).toHaveCSS('font-size', '18px');
  const shortcutBox = await shortcut.boundingBox(); assert.equal(shortcutBox.width, 60); assert.equal(shortcutBox.height, 60);
  await shortcut.click();
  await expect(dashboard.getByRole('navigation', { name: 'Tools', exact: true }).getByRole('button')).toHaveCount(7);
  await page.keyboard.press('Escape'); await expect(shortcut).toBeFocused();
  for (const [name, selector] of [['Tasks & habits', '.os-routine-open'], ['Note', '.os-note-open'], ['Log', '.os-log-open']]) {
    const opener = dashboard.getByRole('button', { name, exact: true });
    await opener.scrollIntoViewIfNeeded();
    const scrollBefore = await page.evaluate(() => window.scrollY);
    await opener.click(); await expect(page.locator(selector)).toBeVisible();
    await page.locator(selector).getByRole('button', { name: 'Back', exact: true }).first().click();
    await expect(dashboard).toBeVisible(); await expect(opener).toBeFocused();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(scrollBefore);
  }
  await page.evaluate(() => window.circle.updateState(s => window.api.updateTask(window.api.addTask(s, 'outside-title-task').state, 'outside-title-task', 'Read a page')));
  await expect(dashboard.getByRole('button', { name: 'Read a page', exact: true })).toBeVisible();
  await geometry();
  await dashboard.getByRole('button', { name: '+ New note', exact: true }).click();
  const form = dashboard.getByRole('form', { name: 'Quick note', exact: true });
  await form.getByRole('textbox', { name: 'Title', exact: true }).fill('A content title');
  await form.getByRole('textbox', { name: 'Body', exact: true }).fill('A saved note remains inside its box.');
  await finishTodayCapture(form);
  await expect(dashboard.locator('.os-day-section .os-day-note-preview strong')).toHaveText('A content title');
  await expect(dashboard.getByRole('dialog')).toHaveCount(0);
  await geometry();
  await expect(dashboard.getByRole('region', { name: 'Note', exact: true }).locator('.os-day-section')).not.toContainText('Couldn’t open');
  await page.screenshot({ path: `outputs/today-outside-titles-${width}-${reducedMotion}.png`, fullPage: true });
  const enlargedStyle = await page.addStyleTag({ content: '.circle-os .os-day-group h2 { font-size: 42px !important; }' });
  const enlarged = await dashboard.locator('.os-day-group').evaluateAll(groups => groups.map(group => {
    const title = group.querySelector('.os-day-section-title'), box = group.querySelector('.os-day-section');
    return { gap: box.getBoundingClientRect().top - title.getBoundingClientRect().bottom, overflow: group.scrollWidth > group.clientWidth + 1 };
  }));
  assert.ok(enlarged.every(item => item.gap === 24 && !item.overflow), JSON.stringify(enlarged));
  await enlargedStyle.evaluate(el => el.remove());
  await dashboard.getByRole('button', { name: 'Next week', exact: true }).click();
  await expect(dashboard.getByRole('region', { name: 'Log', exact: true })).toHaveCount(0);
  assert.equal((await geometry()).length, 2);
  console.log('Today outside heading geometry', width, JSON.stringify(await geometry()));
}, { accountMenu: true, reducedMotion }));

for (const width of [320, 390, 1024]) test(`Today quiet header and direct Note entry at ${width}px`, { timeout: 90000 }, async () => isolated(width, async page => {
  const dashboard = page.locator('.os-today-dashboard');
  await expect(dashboard.locator('.os-day-top, .os-day-heading')).toHaveCount(0);
  for (const title of await dashboard.locator('.os-day-section-title h2').all()) await expect(title).toHaveCSS('font-size', '28px');
  for (const name of ['Tasks & habits', 'Note', 'Log']) await expect(dashboard.getByRole('button', { name, exact: true })).toHaveCSS('font-size', '28px');
  await expect(dashboard.getByRole('button', { name: 'Open Week', exact: true })).toHaveCSS('font-size', '16px');
  const edges = await dashboard.locator('.os-day-week-controls').evaluate(node => {
    const buttons = node.querySelectorAll('button'), left = buttons[0].getBoundingClientRect(), right = buttons[2].getBoundingClientRect();
    const shell = document.querySelector('.os-app-shell'), frame = shell.getBoundingClientRect();
    return { left: left.left - frame.left - shell.clientLeft, right: frame.left + shell.clientLeft + shell.clientWidth - right.right, overflow: document.documentElement.scrollWidth > innerWidth };
  });
  assert.equal(edges.left, 24); assert.equal(edges.right, 24); assert.equal(edges.overflow, false);
  await dashboard.getByRole('button', { name: 'Next week', exact: true }).click();
  await dashboard.getByRole('button', { name: 'Return to today', exact: true }).click();
  await expect(dashboard.getByRole('button', { name: 'Return to today', exact: true })).toHaveCount(0);
  await dashboard.getByRole('button', { name: '+ New note', exact: true }).click();
  const form = dashboard.getByRole('form', { name: 'Quick note' });
  await form.locator('textarea').last().fill('Strict Mode preview note');
  await finishTodayCapture(form);
  await dashboard.locator('.os-day-note-preview').click();
  const editor = page.locator('.os-note-open').getByRole('textbox', { name: 'Write a note', exact: true });
  await expect(editor).toHaveValue('Strict Mode preview note');
  await expect(page.locator('.os-note-open .os-app-flip-leaving')).toHaveCount(0);
  await expect.poll(() => editor.evaluate(node => { let opacity = 1; for (let el = node; el; el = el.parentElement) opacity *= Number(getComputedStyle(el).opacity); return opacity; })).toBe(1);
  await editor.fill('Strict Mode edited note');
  await page.locator('.os-note-open').getByRole('button', { name: 'Back', exact: true }).click();
  await expect(page.locator('.os-notes-panel')).toContainText('Strict Mode edited note');
  await page.locator('.os-note-open').getByRole('button', { name: 'Back', exact: true }).click();
  await dashboard.locator('.os-day-note-preview').click();
  await expect(editor).toHaveValue('Strict Mode edited note');
  await page.screenshot({ path: `outputs/today-direct-note-${width}.png`, fullPage: true });
}, { strictMode: true, reducedMotion: 'no-preference' }));

for (const width of [360, 390, 416]) test('Today inline entry adds repeatedly and autosaves one Note at ' + width + 'px', { timeout: 90000 }, async () => isolated(width, async page => {
  const dashboard = page.locator('.os-today-dashboard');
  for (const [action, kind, label] of [['+ Add task', 'task', 'Task'], ['+ Add activity', 'log', 'Activity']]) {
    const add = dashboard.getByRole('button', { name: action, exact: true });
    await expect(add).toHaveText('+');
    await add.click();
    const form = dashboard.getByRole('form', { name: 'Quick ' + kind, exact: true });
    const field = form.getByRole('textbox', { name: label, exact: true });
    await expect(field).toBeFocused();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    assert.equal(await form.evaluate(el => el.parentElement.classList.contains('os-day-section')), true);
    await expect(form.getByRole('button', { name: 'Add', exact: true })).toBeDisabled();
    for (const suffix of ['first', 'second']) {
      await page.keyboard.type(kind + ' ' + suffix);
      if (suffix === 'first') await page.keyboard.press('Enter');
      else await form.getByRole('button', { name: 'Add', exact: true }).click();
      await expect(field).toHaveValue('');
      await expect(field).toBeFocused();
      await expect(form).toBeVisible();
    }
    if (kind === 'task') {
      assert.equal(await page.evaluate(() => Object.values(window.circle.state.tasks.items).filter(x => /^task (first|second)$/.test(x.text)).length), 2);
    } else {
      await expect.poll(() => page.evaluate(() => Object.values(window.circle.state.days).some(d => d.timeBlocks.some(b => b.activity === 'log first' && b.moments.includes('log second'))))).toBe(true);
    }
    await page.keyboard.type(kind + ' unfinished');
    await form.getByRole('button', { name: 'Close entry', exact: true }).click();
    await page.reload(); await ready(page);
    await add.click();
    await expect(field).toHaveValue(kind + ' unfinished');
    await page.keyboard.press('Escape');
    await expect(form).toHaveCount(0);
  }
  await dashboard.getByRole('button', { name: '+ New note', exact: true }).click();
  const note = dashboard.getByRole('form', { name: 'Quick note', exact: true });
  const body = note.getByRole('textbox', { name: 'Body', exact: true });
  await expect(body).toBeFocused();
  await expect(body).toHaveCSS('font-size', '18px');
  await expect(note.getByRole('textbox', { name: 'Title', exact: true })).toHaveCSS('font-size', '28px');
  await expect(note.getByRole('textbox', { name: 'Title', exact: true })).toHaveCSS('font-weight', '700');
  await expect(note.getByRole('button', { name: 'Save', exact: true })).toHaveCount(0);
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.keyboard.type('First inline note');
  await expect.poll(() => page.evaluate(() => window.writing.history.filter(x => x.content.body === 'First inline note').length)).toBe(1);
  await expect(body).toHaveValue('First inline note');
  await note.getByRole('textbox', { name: 'Title', exact: true }).fill('Optional title');
  await body.fill('A growing inline note\n'.repeat(20));
  await expect.poll(() => page.evaluate(() => window.writing.history.find(x => x.content.title === 'Optional title')?.content.body)).toBe('A growing inline note\n'.repeat(20));
  assert.ok(await body.evaluate(el => el.clientHeight >= el.scrollHeight - 1));
  for (const field of await note.locator('textarea').all()) {
    await field.focus();
    await expect(field).toHaveCSS('outline-style', 'none');
    await expect(field).toHaveCSS('border-top-width', '0px');
    await expect(field).toHaveCSS('box-shadow', 'none');
  }
  if (width === 390) await page.screenshot({ path: 'outputs/today-inline-note-390.png', fullPage: true });
  await body.fill('');
  await note.getByRole('textbox', { name: 'Title', exact: true }).fill('');
  await note.getByRole('button', { name: 'Done', exact: true }).click();
  await expect(note).toHaveCount(0);
  assert.equal(await page.evaluate(() => window.writing.history.filter(x => x.kind === 'note').length), 1);
  assert.equal(await page.evaluate(() => window.writing.history.find(x => x.kind === 'note').content.body), '');
  await dashboard.getByRole('button', { name: '+ New note', exact: true }).click();
  await expect(body).toHaveValue('');
  await note.getByRole('button', { name: 'Done', exact: true }).click();
  assert.equal(await page.evaluate(() => window.writing.history.filter(x => x.kind === 'note').length), 1);
}, { strictMode: true, reducedMotion: 'no-preference' }));

test('Today inline Note retains newer typing during autosave and Done waits', { timeout: 90000 }, async () => isolated(390, async page => {
  const dashboard = page.locator('.os-today-dashboard');
  await dashboard.getByRole('button', { name: '+ New note', exact: true }).click();
  const note = dashboard.getByRole('form', { name: 'Quick note' });
  const body = note.getByRole('textbox', { name: 'Body', exact: true });
  await page.evaluate(() => {
    const original = window.writing.commit;
    let held = false;
    window.writing.commit = async command => {
      if (command.type === 'save' && !held) {
        held = true;
        await new Promise(resolve => { window.releaseInlineSave = resolve; });
      }
      return original(command);
    };
  });
  await body.fill('Autosaved words');
  await expect.poll(() => page.evaluate(() => Boolean(window.releaseInlineSave))).toBe(true);
  await body.fill('Latest words before Done');
  await note.getByRole('button', { name: 'Done', exact: true }).click();
  await expect(note).toBeVisible();
  await expect(body).toHaveValue('Latest words before Done');
  await page.evaluate(() => window.releaseInlineSave());
  await expect(note.getByRole('alert')).toHaveCount(0);
  try {
    await expect.poll(() => page.evaluate(() => window.writing.history.find(x => x.kind === 'note')?.content.body)).toBe('Latest words before Done');
  } catch (cause) {
    console.log('Synthetic inline race', await page.evaluate(() => ({ draft: localStorage.getItem(window.api.accountStorageKey(window.api.getAccountScope(), 'circle-os-today-draft-note-v1')), error: document.querySelector('.os-day-inline-capture [role=alert]')?.textContent, ledger: JSON.stringify(window.writing.drafts), body: document.querySelector('#quick-note')?.value, busy: document.querySelector('.os-day-inline-capture')?.getAttribute('aria-busy') })));
    throw cause;
  }
  await expect(note).toHaveCount(0);
  await page.reload(); await ready(page);
  await expect(dashboard.locator('.os-day-note-preview')).toContainText('Latest words before Done');
  assert.equal(await page.evaluate(() => window.writing.history.filter(x => x.kind === 'note').length), 1);
}, { strictMode: true }));

test('Today inline Note keeps text on failed autosave and recovers after reload', { timeout: 90000 }, async () => isolated(390, async page => {
  const dashboard = page.locator('.os-today-dashboard');
  await dashboard.getByRole('button', { name: '+ New note', exact: true }).click();
  const note = dashboard.getByRole('form', { name: 'Quick note' });
  const body = note.getByRole('textbox', { name: 'Body', exact: true });
  await page.evaluate(() => {
    window.inlineOriginalPut = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function(...args) { if (this.name === 'writing') throw new DOMException('Synthetic full storage', 'QuotaExceededError'); return window.inlineOriginalPut.apply(this, args); };
  });
  await body.fill('Keep this failed autosave');
  await expect(note.getByRole('alert')).toBeVisible();
  await note.getByRole('button', { name: 'Done', exact: true }).click();
  await expect(note).toBeVisible();
  await expect(body).toHaveValue('Keep this failed autosave');
  await page.reload(); await ready(page);
  await dashboard.getByRole('button', { name: '+ New note', exact: true }).click();
  await expect(body).toHaveValue('Keep this failed autosave');
  await note.getByRole('button', { name: 'Done', exact: true }).click();
  await expect(note).toHaveCount(0);
  assert.equal(await page.evaluate(() => window.writing.history.filter(x => x.content.body === 'Keep this failed autosave').length), 1);
}, { strictMode: true }));

test('Today inline Note defers composition and preserves a competing edit', { timeout: 90000 }, async () => isolated(390, async page => {
  const dashboard = page.locator('.os-today-dashboard');
  await dashboard.getByRole('button', { name: '+ New note', exact: true }).click();
  const note = dashboard.getByRole('form', { name: 'Quick note' });
  const body = note.getByRole('textbox', { name: 'Body', exact: true });
  await body.dispatchEvent('compositionstart');
  await body.fill('Composed first words');
  await page.waitForTimeout(1200);
  assert.equal(await page.evaluate(() => window.writing.history.length), 0);
  await body.dispatchEvent('compositionend');
  await expect.poll(() => page.evaluate(() => window.writing.history.some(x => x.content.body === 'Composed first words'))).toBe(true);
  await page.evaluate(async () => {
    const entry = window.writing.history.find(x => x.kind === 'note');
    const draft = { id: crypto.randomUUID(), entryId: entry.id, kind: 'note', source: null, startedAt: entry.startedAt, attribution: entry.attribution, content: { title: '', body: 'Competing saved words', tags: [] }, baseVersionId: entry.versionId, baseGeneration: entry.generation };
    const header = () => ({ owner: window.writing.owner, operationId: crypto.randomUUID(), at: new Date().toISOString() });
    const receipt = await window.writing.commit({ ...header(), type: 'write-draft', draft, expectedDraftVersion: 0 });
    await window.writing.commit({ ...header(), type: 'save', draft: { ...draft, version: receipt.draftVersion } });
  });
  await body.fill('My newer local words');
  await expect(note.getByRole('alert')).toBeVisible();
  await expect(body).toHaveValue('My newer local words');
  assert.equal(await page.evaluate(() => window.writing.history.find(x => x.kind === 'note').content.body), 'Competing saved words');
  await note.getByRole('button', { name: 'Done', exact: true }).click();
  await expect(note).toBeVisible();
}, { strictMode: true }));

test('Today inline Note isolates account changes and restores the original draft', { timeout: 90000 }, async () => isolated(390, async page => {
  const dashboard = page.locator('.os-today-dashboard');
  await dashboard.getByRole('button', { name: '+ New note', exact: true }).click();
  const note = dashboard.getByRole('form', { name: 'Quick note' });
  const body = note.getByRole('textbox', { name: 'Body', exact: true });
  await body.dispatchEvent('compositionstart');
  await body.fill('Only account A draft');
  await page.evaluate(() => window.api.activateAccountScope('inline-account-b'));
  await ready(page);
  if (!await note.count()) await dashboard.getByRole('button', { name: '+ New note', exact: true }).click();
  await expect(body).toHaveValue('');
  await body.fill('Only account B note');
  await note.getByRole('button', { name: 'Done', exact: true }).click();
  await expect(note).toHaveCount(0);
  assert.equal(await page.evaluate(() => window.writing.history.some(x => x.content.body.includes('account A'))), false);
  await page.evaluate(() => window.api.activateAccountScope('synthetic-writer-a'));
  await ready(page);
  await dashboard.getByRole('button', { name: '+ New note', exact: true }).click();
  await expect(body).toHaveValue('Only account A draft');
  assert.equal(await page.evaluate(() => window.writing.history.some(x => x.content.body.includes('account B'))), false);
}, { strictMode: true }));

test('Quick capture fields retain drafts and Notes cards grow with content', { timeout: 90000 }, async () => isolated(390, async page => {
  const dashboard = page.locator('.os-today-dashboard');
  await dashboard.getByRole('button', { name: '+ New note', exact: true }).click();
  const form = page.getByRole('form', { name: 'Quick note' });
  await form.getByRole('textbox', { name: 'Title', exact: true }).fill('Short note');
  await form.getByRole('textbox', { name: 'Body', exact: true }).fill('Short body.');
  await expect(form.getByRole('button', { name: /Cancel|Keep draft|Use current hour/ })).toHaveCount(0);
  await expect(form.getByRole('textbox', { name: 'Body', exact: true })).toHaveCSS('resize', 'none');
  await page.reload(); await ready(page);
  await dashboard.getByRole('button', { name: '+ New note', exact: true }).click();
  await expect(form.getByRole('textbox', { name: 'Title', exact: true })).toHaveValue('Short note');
  await expect(form.getByRole('textbox', { name: 'Body', exact: true })).toHaveValue('Short body.');
  await finishTodayCapture(form);
  await expect(dashboard.locator('.os-day-note-preview small')).toHaveCSS('color', 'rgb(241, 239, 232)');
  await dashboard.getByRole('button', { name: '+ New note', exact: true }).click();
  await form.getByRole('textbox', { name: 'Title', exact: true }).fill('Long note');
  await form.getByRole('textbox', { name: 'Body', exact: true }).fill('A longer memory with enough words to fill the preview. '.repeat(18));
  await finishTodayCapture(form);
  await dashboard.getByRole('button', { name: 'Note', exact: true }).click();
  const short = page.locator('.os-notes-panel').filter({ hasText: 'Short note' }), long = page.locator('.os-notes-panel').filter({ hasText: 'Long note' });
  assert.ok((await long.boundingBox()).height > (await short.boundingBox()).height + 24);
  await expect(short.locator('time')).toHaveCSS('color', 'rgb(241, 239, 232)');
  await page.locator('.os-note-open').getByRole('button', { name: 'Back', exact: true }).click();
  const activity = dashboard.getByRole('button', { name: '+ Add activity', exact: true });
  if (await activity.count()) {
    await activity.click();
    const log = page.getByRole('form', { name: 'Quick log' });
    await log.getByRole('button', { name: 'Choose Log hour' }).click();
    await log.getByRole('listbox', { name: 'Hour', exact: true }).press('ArrowDown');
    await log.getByRole('textbox', { name: 'Activity', exact: true }).fill('Chosen hour activity');
    await finishTodayCapture(log);
    await expect(log).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => Object.values(window.circle.state.days).some(day => day.timeBlocks.some(block => block.title === 'Chosen hour activity')))).toBe(true);
  }
}));

test('Inline Log hour picker preserves activity and appends moments', { timeout: 90000 }, async () => isolated(390, async page => {
  const dashboard = page.locator('.os-today-dashboard');
  await dashboard.getByRole('button', { name: '+ Add activity', exact: true }).click();
  const log = dashboard.getByRole('form', { name: 'Quick log' });
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await log.getByRole('button', { name: 'Choose Log hour' }).click();
  const popup = log.locator('.os-log-hour-panel');
  await expect(popup).toBeVisible();
  await expect(popup).toHaveCSS('width', '184px');
  await popup.getByRole('listbox', { name: 'Hour', exact: true }).press('ArrowDown');
  await popup.getByRole('button', { name: 'Done', exact: true }).click();
  await log.getByRole('textbox', { name: 'Activity', exact: true }).fill('First activity');
  await log.getByRole('button', { name: 'Add', exact: true }).click();
  await expect(log.getByRole('textbox', { name: 'Activity', exact: true })).toHaveValue('');
  await log.getByRole('textbox', { name: 'Activity', exact: true }).fill('Second moment');
  await log.getByRole('button', { name: 'Add', exact: true }).click();
  await expect(log.getByRole('textbox', { name: 'Activity', exact: true })).toHaveValue('');
  // New entries use the current hour; the first kept its deliberate chosen hour.
  await expect.poll(() => page.evaluate(() => Object.values(window.circle.state.days).some(day => day.timeBlocks.some(block => block.activity === 'First activity')))).toBe(true);
  await expect.poll(() => page.evaluate(() => Object.values(window.circle.state.days).some(day => day.timeBlocks.some(block => block.activity === 'Second moment' || block.moments.includes('Second moment'))))).toBe(true);
}, { reducedMotion: 'no-preference', strictMode: true }));

test('Log local save failure leaves retryable words instead of pending Saving', { timeout: 90000 }, async () => isolated(390, async page => {
  await page.locator('.os-today-dashboard').getByRole('button', { name: '+ Add activity', exact: true }).click();
  const form = page.getByRole('form', { name: 'Quick log' });
  await form.getByRole('textbox', { name: 'Activity', exact: true }).fill('Retry this activity');
  await page.evaluate(() => {
    window.savedPut = IDBObjectStore.prototype.put; window.savedStorage = Storage.prototype.setItem;
    IDBObjectStore.prototype.put = function(...args) { if (this.name === 'state') throw new Error('Synthetic state failure'); return window.savedPut.apply(this, args); };
    Storage.prototype.setItem = function(key, value) { if (key.includes('circle-os-state-v2')) throw new Error('Synthetic quota'); return window.savedStorage.call(this, key, value); };
  });
  await finishTodayCapture(form);
  await expect(form.getByRole('button', { name: 'Try again', exact: true })).toBeEnabled();
  await expect(form.getByRole('textbox', { name: 'Activity', exact: true })).toHaveValue('Retry this activity');
  await page.evaluate(() => { IDBObjectStore.prototype.put = window.savedPut; Storage.prototype.setItem = window.savedStorage; });
  await form.getByRole('button', { name: 'Try again', exact: true }).click();
  await expect(form.getByRole('textbox', { name: 'Activity', exact: true })).toHaveValue('');
  await form.getByRole('button', { name: 'Close entry', exact: true }).click();
  await expect(form).toHaveCount(0);
  await page.reload(); await ready(page);
  assert.equal(await page.evaluate(() => Object.values(window.circle.state.days).flatMap(day => day.timeBlocks).filter(block => block.title === 'Retry this activity').length), 1);
}, { strictMode: true, reducedMotion: 'no-preference' }));

for (const width of [320, 390, 416]) test('Inline Log closes without a sheet and keeps growing drafts at ' + width + 'px', { timeout: 90000 }, async () => isolated(width, async page => {
  const dashboard = page.locator('.os-today-dashboard');
  await dashboard.getByRole('button', { name: '+ Add activity', exact: true }).click();
  const form = dashboard.getByRole('form', { name: 'Quick log' });
  const field = form.getByRole('textbox', { name: 'Activity', exact: true });
  await field.fill('Line\n'.repeat(10));
  assert.ok(await field.evaluate(el => el.clientHeight >= el.scrollHeight - 1));
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await form.getByRole('button', { name: 'Close entry', exact: true }).click();
  await expect(form).toHaveCount(0);
  const add = dashboard.getByRole('button', { name: '+ Add activity', exact: true });
  await expect(add).toBeFocused();
  await add.click();
  await expect(field).toHaveValue('Line\n'.repeat(10));
}, { reducedMotion: 'no-preference' }));

test('Today glass matches Notes rendered blur', { timeout: 90000 }, async () => isolated(390, async page => {
  const dashboard = page.locator('.os-today-dashboard');
  for (const panel of await dashboard.locator('.os-day-section').all()) {
    await expect(panel).toHaveCSS('background-image', /linear-gradient/);
    await expect(panel).toHaveCSS('border-radius', '36px');
    await expect(panel).toHaveCSS('backdrop-filter', 'blur(12px) saturate(1.2)');
  }
  await page.addStyleTag({ content: '.os-app-shell::before { content:""; position:fixed; inset:0; pointer-events:none; background:repeating-linear-gradient(to right,#000 0 4px,#fff 4px 8px); }' });
  async function sample(panel) {
    const bounds = await panel.boundingBox();
    const clip = { x: Math.floor(bounds.x) + 48, y: Math.floor(bounds.y + bounds.height / 2), width: 80, height: 2 };
    const contrast = async () => { const { data } = await sharp(await page.screenshot({ clip, scale:'css' })).removeAlpha().raw().toBuffer({ resolveWithObject:true }); const red = [...data].filter((_, index) => index % 3 === 0); return Math.max(...red) - Math.min(...red); };
    await panel.locator(':scope > *').evaluateAll(nodes => nodes.forEach(node => node.style.visibility = 'hidden'));
    const blurred = await contrast();
    await panel.evaluate(node => node.style.setProperty('backdrop-filter', 'none', 'important'));
    const sharpValue = await contrast();
    await panel.evaluate(node => node.style.removeProperty('backdrop-filter'));
    await panel.locator(':scope > *').evaluateAll(nodes => nodes.forEach(node => node.style.removeProperty('visibility')));
    assert.ok(sharpValue > 150 && blurred < sharpValue / 3, `rendered blur ${blurred}, sharp ${sharpValue}`);
    return blurred;
  }
  const todayBlur = await sample(dashboard.getByRole('region', { name:'Tasks and habits' }).locator('.os-day-section'));
  await dashboard.getByRole('button', { name:'Note', exact:true }).click();
  const notesBlur = await sample(page.locator('.os-note-open .os-note-glass-session'));
  assert.ok(Math.abs(todayBlur - notesBlur) < 15, `Today ${todayBlur}, Notes ${notesBlur}`);
}));

test('Neutral Week eyes retain saved visibility and reject a failed preference write', { timeout: 90000 }, async () => isolated(390, async page => {
  const week=page.locator('.os-week-overview');
  async function menu() {
    if (!await week.isVisible()) await page.locator('.os-today-dashboard .os-day-range').click();
    await week.getByRole('button',{name:'Week display options',exact:true}).click();
    return week.getByRole('group',{name:'Week display options',exact:true});
  }
  let options=await menu();
  const habits=()=>options.getByRole('button',{name:'Habits',exact:true});
  await expect(habits()).toHaveAttribute('aria-pressed','false');
  await habits().click();await expect(habits().locator('.os-visibility-slash')).toHaveCSS('stroke-dashoffset','1px');
  await page.reload();await ready(page);options=await menu();
  await expect(habits()).toHaveAttribute('aria-pressed','true');
  await expect(habits()).toHaveCSS('color','rgb(241, 239, 232)');
  await expect(habits().locator('.os-visibility-slash')).toHaveCSS('stroke-dashoffset','1px');
  await page.screenshot({path:'outputs/neutral-visibility-week-390.png',fullPage:true});
  await page.evaluate(()=>{
    const original=Storage.prototype.setItem;
    Storage.prototype.setItem=function(key,value){
      if(key.includes('circle-os-week-visibility-v1')){Storage.prototype.setItem=original;throw new DOMException('Synthetic preference failure','QuotaExceededError');}
      return original.call(this,key,value);
    };
  });
  await habits().click();await expect(week).toContainText('Could not keep these display settings');
  await expect(habits()).toHaveAttribute('aria-pressed','true');
  await expect(habits().locator('.os-visibility-icon')).toHaveAttribute('data-visible','true');
  await options.getByRole('button',{name:'Show all',exact:true}).click();
  for(const name of ['Tasks','Habits','Unfinished','Completed']) await expect(options.getByRole('button',{name,exact:true})).toHaveAttribute('aria-pressed','true');
}, {reducedMotion:'no-preference'}));

for (const reducedMotion of ['no-preference', 'reduce']) test(`Note pins share accepted-state motion in all three views with ${reducedMotion}`, { timeout: 90000 }, async () => isolated(390, async page => {
  const dashboard = page.locator('.os-today-dashboard');
  await dashboard.getByRole('button', { name: '+ New note', exact: true }).click();
  const form = dashboard.getByRole('form', { name: 'Quick note' });
  await form.locator('textarea').last().fill('A note for pin motion');
  await finishTodayCapture(form);
  const pinKey = () => page.evaluate(() => localStorage.getItem(window.api.accountStorageKey(window.api.getAccountScope(), 'circle-os-note-pin-v1')));
  async function toggle(root, pinning) {
    const button = root.getByRole('button', { name: pinning ? 'Pin note' : 'Unpin note', exact: true });
    const result = await button.evaluate(async (button, pinning) => {
      const container = button.closest('.os-day-section, .os-swipe-session, .os-notes-item');
      const bounds = () => { const r = container.getBoundingClientRect(); return [r.x,r.y,r.width,r.height]; };
      const before = bounds(); button.click();
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const art = button.querySelector('.os-note-pin-art');
      const animation = art.getAnimations().find(item => item.animationName === (pinning ? 'os-note-pin-in' : 'os-note-pin-out'));
      const sample = { before, after: bounds(), pressed: button.getAttribute('aria-pressed'), color: getComputedStyle(button).color, duration: animation?.effect.getTiming().duration };
      if (animation) { animation.pause(); animation.currentTime = 150; sample.transform = getComputedStyle(art).transform; animation.finish(); }
      return sample;
    }, pinning);
    assert.equal(result.pressed, String(pinning));
    // Opened-tool headers retain their existing Bone override; preview/card pins use Orange.
    const inHeader = await root.locator('.os-note-header-actions').count();
    if (!inHeader || !pinning) assert.equal(result.color, pinning ? 'rgb(227, 107, 55)' : 'rgb(241, 239, 232)');
    if (inHeader) await expect(root.locator('.os-note-actions-trigger')).toHaveCSS('color','rgb(241, 239, 232)');
    assert.deepEqual(result.before, result.after, 'pin motion leaves the frame in place');
    if (reducedMotion === 'reduce') assert.equal(result.duration, undefined);
    else {
      assert.equal(result.duration, 550);
      const matrix = result.transform.match(/matrix\(([^)]+)\)/)[1].split(',').map(Number);
      assert.ok(pinning ? matrix[5] > 0 : matrix[5] < 0, 'push down / lift up');
      await expect(root.locator('.os-note-pin-art[data-pin-motion]')).toHaveCount(0);
    }
    assert.equal(Boolean(await pinKey()), pinning, 'local acceptance precedes animation completion');
    const target = await root.getByRole('button', { name: pinning ? 'Unpin note' : 'Pin note', exact: true }).boundingBox();
    assert.ok(target.width >= 44 && target.height >= 44);
  }
  await toggle(dashboard, true);
  await page.reload(); await ready(page);
  await expect(dashboard.getByRole('button', { name: 'Unpin note', exact: true })).toBeVisible();
  assert.equal(await dashboard.locator('.os-note-pin-art').evaluate(el => el.getAnimations().length), 0, 'reload never replays pin motion');
  await toggle(dashboard, false);
  await dashboard.getByRole('button', { name: 'Note', exact: true }).click();
  const collection = page.locator('.os-notes-columns');
  await toggle(collection, true); await toggle(collection, false);
  await page.locator('.os-notes-panel').click();
  const opened = page.locator('.os-note-page');
  await logSettled(opened);
  await toggle(opened, true); await toggle(opened, false);
  await opened.getByRole('button', { name: 'Pin note', exact: true }).focus();
  await page.keyboard.press('Space');
  await expect(opened.getByRole('button', { name: 'Unpin note', exact: true })).toHaveAttribute('aria-pressed','true');
  await page.keyboard.press('Enter');
  await expect(opened.getByRole('button', { name: 'Pin note', exact: true })).toHaveAttribute('aria-pressed','false');
  if (reducedMotion !== 'reduce') await expect(opened.locator('.os-note-pin-art[data-pin-motion]')).toHaveCount(0);
  await page.evaluate(() => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function(key, value) {
      if (key.includes('circle-os-note-pin-v1')) throw new DOMException('Synthetic pin failure', 'QuotaExceededError');
      return original.call(this, key, value);
    };
  });
  await opened.getByRole('button', { name: 'Pin note', exact: true }).click();
  await expect(opened.getByRole('alert')).toContainText('Could not save the pin');
  await expect(opened.getByRole('button', { name: 'Pin note', exact: true })).toHaveAttribute('aria-pressed','false');
  if (reducedMotion !== 'reduce') await expect(opened.locator('.os-note-pin-art[data-pin-motion]')).toHaveCount(0);
  assert.equal(await pinKey(), null);
}, { reducedMotion }));

test('Quick note Untitled titles are white and pin artwork keeps its anchor', { timeout: 90000 }, async () => isolated(390, async page => {
  const dashboard = page.locator('.os-today-dashboard');
  await dashboard.getByRole('button', { name: '+ New note', exact: true }).click();
  const form = dashboard.getByRole('form', { name: 'Quick note' });
  await form.locator('textarea').last().fill('A quick note without a title');
  await finishTodayCapture(form);
  const pin = dashboard.getByRole('button', { name: 'Pin note', exact: true });
  await expect(pin).toHaveCSS('color', 'rgb(241, 239, 232)');
  const geometry = await pin.evaluate(button => {
    const target = button.getBoundingClientRect(), icon = button.querySelector('svg').getBoundingClientRect();
    const path = button.querySelector('path'), frame = button.closest('.os-day-section').getBoundingClientRect();
    const stroke = parseFloat(getComputedStyle(path).strokeWidth) * button.querySelector('svg').getScreenCTM().a / 2;
    return { width: target.width, height: target.height, inset: frame.right - 1 - path.getBoundingClientRect().right - stroke, dy: Math.abs(target.y + target.height / 2 - icon.y - icon.height / 2) };
  });
  assert.ok(geometry.width >= 44 && geometry.height >= 44 && Math.abs(geometry.inset - 24) < .5 && geometry.dy < 1, JSON.stringify(geometry));
  await pin.click();
  await expect(dashboard.getByRole('button', { name: 'Unpin note', exact: true })).toHaveCSS('color', 'rgb(227, 107, 55)');
  await dashboard.getByRole('button', { name: 'Note', exact: true }).click();
  const title = page.locator('.os-notes-panel strong').filter({ hasText: /^Untitled$/ });
  await expect(title).toHaveCSS('color', 'rgb(241, 239, 232)');
  await expect(title).toHaveCSS('-webkit-text-fill-color', 'rgb(241, 239, 232)');
  await page.screenshot({ path: 'outputs/today-note-collection-review.png', fullPage: true });
  await title.click();
  await expect(page.locator('.os-note-page textarea').first()).toHaveCSS('color', 'rgb(241, 239, 232)');
  await page.screenshot({ path: 'outputs/today-note-title-pin-review.png', fullPage: true });
}));

test('Today completion keeps the row through shared animation and creation closes with a draft', { timeout: 90000 }, async () => isolated(390, async page => {
  const dashboard = page.locator('.os-today-dashboard');
  await dashboard.getByRole('button', { name:'+ Add task', exact:true }).click();
  const form = dashboard.getByRole('form', { name:'Quick task' });
  await form.locator('textarea').last().fill('Animated task');
  await page.keyboard.press('Escape');
  await expect(form).toHaveCount(0);
  await dashboard.getByRole('button', { name:'+ Add task', exact:true }).click();
  await expect(form.locator('textarea').last()).toHaveValue('Animated task');
  await finishTodayCapture(form);
  const tick = dashboard.getByRole('button', { name:'Complete: Animated task', exact:true });
  await expect(tick).toBeVisible();
  const frames = await tick.evaluate(async button => {
    button.click();
    const deadline = performance.now() + 1000;
    while (!document.querySelector('.os-day-item.is-settling') && performance.now() < deadline) await new Promise(resolve => requestAnimationFrame(resolve));
    const capture = () => { const row = document.querySelector('.os-day-item.is-settling'); return row ? { text:row.textContent, opacity:Number(getComputedStyle(row.querySelector('.os-day-item-text')).opacity), checked:row.querySelector('[aria-pressed]').getAttribute('aria-pressed') } : null; };
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const first = capture(); await new Promise(resolve => setTimeout(resolve, 100));
    return [first, capture()];
  });
  assert.ok(frames.every(frame => frame?.text.includes('Animated task') && frame.checked === 'true'), JSON.stringify(frames));
  assert.ok(frames[1].opacity < frames[0].opacity);
  await expect(dashboard.locator('.os-day-item.is-settling')).toHaveCount(0);
  await dashboard.locator('summary').filter({hasText:'Done'}).click();
  await expect(dashboard.getByRole('button', {name:'Undo: Animated task', exact:true})).toBeVisible();
}, { reducedMotion:'no-preference' }));

test('Today drafts survive reload, failed saves retry once, and direct pins stay local', { timeout: 90000 }, async () => isolated(360, async (page, context) => {
  const dashboard = page.locator('.os-today-dashboard');
  await dashboard.getByRole('button', { name: '+ New note', exact: true }).click();
  const form = dashboard.getByRole('form', { name: 'Quick note' });
  await form.locator('textarea').last().fill('Keep this offline reminder');
  await page.reload(); await ready(page);
  await dashboard.getByRole('button', { name: '+ New note', exact: true }).click();
  await expect(form.locator('textarea').last()).toHaveValue('Keep this offline reminder');
  await page.evaluate(() => {
    const original = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function(value, ...args) {
      if (this.name === 'writing') { IDBObjectStore.prototype.put = original; throw new DOMException('Synthetic full storage', 'QuotaExceededError'); }
      return original.call(this, value, ...args);
    };
  });
  await context.setOffline(true);
  await form.locator('textarea').last().fill('Keep this offline reminder updated');
  await finishTodayCapture(form);
  await expect(form.getByRole('alert')).toBeVisible();
  await expect(form.locator('textarea').last()).toHaveValue('Keep this offline reminder updated');
  await form.getByRole('button', { name: 'Try again', exact: true }).click();
  await form.getByRole('button', { name: 'Done', exact: true }).click();
  await expect(dashboard.locator('.os-day-note-preview')).toContainText('Keep this offline reminder updated');
  assert.equal(await page.evaluate(() => window.writing.history.filter(entry => entry.content.body === 'Keep this offline reminder updated').length), 1);
  await context.setOffline(false);
  await dashboard.locator('.os-day-note-preview').scrollIntoViewIfNeeded();
  await expect(dashboard.getByRole('button', { name: 'Pin note', exact: true })).toBeVisible();
  await dashboard.getByRole('button', { name: 'Pin note', exact: true }).click();
  await expect(dashboard.locator('.os-day-note-preview')).toContainText('Pinned');
  const stored = await page.evaluate(() => {
    const pinKey = window.api.accountStorageKey(window.api.getAccountScope(), 'circle-os-note-pin-v1');
    return { pin: localStorage.getItem(pinKey), ledger: JSON.stringify(window.writing.history) };
  });
  assert.ok(stored.pin); assert.ok(!stored.ledger.includes('circle-os-note-pin'));
  await page.evaluate(() => {
    window.originalPinRemove = Storage.prototype.removeItem;
    Storage.prototype.removeItem = function(key) { if (key.includes('note-pin-v1')) throw new DOMException('Synthetic pin failure', 'QuotaExceededError'); return window.originalPinRemove.call(this, key); };
  });
  await dashboard.getByRole('button', {name:'Unpin note', exact:true}).click();
  await expect(dashboard.getByRole('button', {name:'Unpin note', exact:true})).toHaveAttribute('aria-pressed', 'true');
  await expect(dashboard.getByRole('alert')).toContainText('Could not save the pin');
  await page.evaluate(() => { Storage.prototype.removeItem = window.originalPinRemove; });
  await page.evaluate(() => window.api.activateAccountScope('other-today-account'));
  await ready(page);
  await expect(dashboard.locator('.os-day-note-preview')).toHaveCount(0);
  assert.equal(await page.evaluate(() => localStorage.getItem(window.api.accountStorageKey(window.api.getAccountScope(), 'circle-os-note-pin-v1'))), null);
}));

test('Today future task planning and Week rescheduling preserve one task', { timeout: 90000 }, async () => isolated(390, async page => {
  const dashboard = page.locator('.os-today-dashboard');
  await dashboard.getByRole('button', { name: 'Next week', exact: true }).click();
  await dashboard.getByRole('button', { name: '+ Add task', exact: true }).click();
  const form = dashboard.getByRole('form', { name: 'Quick task' });
  await form.locator('textarea').last().fill('A planned task');
  const plannedDay = await page.evaluate(() => JSON.parse(localStorage.getItem(window.api.accountStorageKey(window.api.getAccountScope(), 'circle-os-today-draft-task-v1'))).day);
  await finishTodayCapture(form);
  await expect(dashboard.getByRole('button', { name: 'Complete: A planned task', exact: true })).toBeDisabled();
  await dashboard.getByRole('button', { name: 'Open Week', exact: true }).click();
  const planner = page.locator('.os-week-planner');
  await planner.getByText('Move a task', { exact: true }).click();
  const id = await page.evaluate(() => Object.values(window.circle.state.tasks.items).find(task => task.text === 'A planned task').id);
  await planner.getByLabel('Task to move', { exact: true }).selectOption(id);
  const target = await page.evaluate(async day => (await import('/app/os/today/day-model.js')).shiftDay(day, 1), plannedDay);
  await planner.getByLabel('Move task to day', { exact: true }).fill(target);
  await planner.getByRole('button', { name: 'Move task', exact: true }).click();
  await expect.poll(() => page.evaluate(id => window.circle.state.tasks.items[id].schedule.start, id)).toBe(target);
  assert.equal(await page.evaluate(() => Object.values(window.circle.state.tasks.items).filter(task => task.text === 'A planned task').length), 1);
  await page.reload(); await ready(page);
  assert.equal(await page.evaluate(id => window.circle.state.tasks.items[id].schedule.start, id), target);
}));

async function openRoutineCreate(page, kind = "Habit") {
  await page.getByRole("button", { name: "Add to Routine", exact: true }).click();
  const panel = page.getByRole("dialog", { name: "Add to routine" });
  await panel.getByRole("button", { name: kind, exact: true }).click();
  return panel;
}

async function createRoutineItem(page, kind, action, cue) {
  const panel = await openRoutineCreate(page, kind);
  await panel.getByLabel("What will you do?").fill(action);
  if (cue) {
    await chooseRoutineOption(panel, "When", "Write a cue");
    await panel.getByLabel("Cue", { exact: true }).fill(cue);
  }
  await panel.getByRole("button", { name: `Create ${kind.toLowerCase()}`, exact: true }).click();
  await expect(panel).toBeHidden();
}

async function chooseRoutineOption(panel, label, option) {
  await panel.getByRole("button", { name: new RegExp(`^${label} `) }).click();
  await panel.getByRole("group", { name: `${label} options` }).getByRole("button", { name: option, exact: true }).click();
}

for (const width of [360, 390, 416]) test(`Primary actions match Routine creation at ${width}px`, { timeout: 90_000 }, async () => {
  let reference;
  await isolated(width, async page => { reference = await compareRoutineAndVisionActions(page); });
  await isolated(width, async page => {
    const writing = await thoughts(page);
    const send = writing.getByRole("button", { name: "Send", exact: true });
    await expect(send).toBeDisabled();
    await expect.poll(() => primaryActionFinish(send)).toEqual(reference.disabled);
    await writing.getByRole("textbox", { name: "Answer the deep thought", exact: true }).fill("Take time to notice.");
    await expect.poll(() => primaryActionFinish(send)).toEqual(reference.enabled);
  });
});

async function compareRoutineAndVisionActions(page) {
  await openRoutineTool(page);
  const panel = await openRoutineCreate(page);
  const habit = panel.getByRole("button", { name: "Create habit", exact: true });
  await expect(habit).toBeDisabled();
  const disabled = await primaryActionFinish(habit);
  assert.equal(disabled.opacity, "0.55");
  await panel.getByLabel("What will you do?").fill("Read a page");
  await expect(habit).toBeEnabled();
  await expect(habit).toHaveCSS("opacity", "1");
  const enabled = await primaryActionFinish(habit);
  assert.equal(enabled.border, "1px solid rgba(241, 239, 232, 0.16)");
  assert.equal(enabled.minHeight, "52px");
  assert.equal(enabled.radius, "12px");
  assert.equal(enabled.size, "18px");
  assert.equal(enabled.weight, "700");
  assert.equal(enabled.opacity, "1");
  assert.deepEqual(disabled, { ...enabled, opacity: "0.55" });

  await panel.getByRole("button", { name: "Task", exact: true }).click();
  const task = panel.getByRole("button", { name: "Create task", exact: true });
  await expect.poll(() => primaryActionFinish(task)).toEqual(enabled);
  await panel.getByLabel("What will you do?").clear();
  await expect(task).toBeDisabled();
  await expect.poll(() => primaryActionFinish(task)).toEqual(disabled);
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();

  await page.evaluate(() => window.goto("/os/mirror"));
  await ready(page);
  await page.getByRole("button", { name: "What matters to me", exact: true }).click();
  const sheet = page.locator(".vision-life-apps .os-app-page.current");
  const setup = sheet.getByRole("button", { name: "Set up", exact: true });
  await expect.poll(() => primaryActionFinish(setup)).toEqual(enabled);
  await setup.press("Enter");
  const save = sheet.getByRole("button", { name: "Save declaration", exact: true });
  await expect.poll(() => primaryActionFinish(save)).toEqual(disabled);
  await sheet.getByRole("textbox", { name: "Edit Vision: The life", exact: true }).fill("Make time to read.");
  await sheet.getByRole("textbox", { name: "Edit Vision: Why it is worth wanting", exact: true }).fill("It helps me slow down.");
  await expect(save).toBeEnabled();
  await expect.poll(() => primaryActionFinish(save)).toEqual(enabled);

  return { enabled, disabled };
}

for (const width of [360, 390, 416]) test(`Routine orange plus opens the creation panel at ${width}px`, { timeout: 90_000 }, async () => isolated(width, async page => {
  await openRoutineTool(page);
  const add = page.getByRole("button", { name: "Add to Routine", exact: true });
  await expect(add).toHaveText("+");
  await expect(add).toHaveCSS("color", "rgb(227, 107, 55)");
  const sections = page.locator(".os-routine-body > section");
  await expect(sections).toHaveCount(2);
  const heights = await sections.evaluateAll(items => items.map(item => item.getBoundingClientRect().height));
  assert.ok(heights[0] > 100 && Math.abs(heights[0] - heights[1]) < 1, JSON.stringify(heights));
  const target = await add.boundingBox();
  assert.ok(target.width >= 44 && target.height >= 44);
  await add.click();
  const panel = page.getByRole('dialog', { name: 'Add to routine' });
  await expect(panel.getByRole("heading", {name:"Add to routine"})).toHaveCSS("text-transform", "none");
  const actionInput = panel.getByPlaceholder("What will you do?");
  await expect(actionInput).toHaveValue("");
  await expect(actionInput).toBeFocused();
  await actionInput.press("Tab");
  await actionInput.focus();
  await expect(actionInput).toHaveCSS("outline-style", "none");
  await expect(actionInput).toHaveCSS('box-shadow', 'none');
  await expect(actionInput).toHaveCSS('border-top-width', '0px');
  assert.equal(await actionInput.evaluate(el => getComputedStyle(el.parentElement, "::after").content), 'none');
  if (width === 390) await page.screenshot({path:"outputs/routine-creation-390.png"});
  await expect(panel.getByRole("button", { name: "Create habit" })).toBeDisabled();
  await panel.getByLabel("What will you do?").fill("Read one page");
  await chooseRoutineOption(panel, "When", "Write a cue");
  await panel.getByLabel("Cue", { exact: true }).fill("After lunch");
  await panel.getByLabel("Who this makes you").fill("A reader");
  await page.keyboard.press("Escape");
  await expect(add).toBeFocused();
  await page.reload();
  await ready(page);
  await expect(add).toBeVisible();
  await openRoutineCreate(page);
  await expect(panel.getByLabel("Who this makes you")).toHaveValue("A reader");
  await panel.getByRole("button", { name: "Create habit" }).click();
  await expect(panel).toBeHidden();
  await page.getByRole("button", { name: "Mark done: Read one page", exact: true }).click();
  await expect(page.getByRole("button", { name: "Edit habit behind: A reader" })).toBeVisible();
  await openRoutineCreate(page, "Task");
  await expect(panel.getByRole("button", { name: "Repeat Once" })).toBeVisible();
  await panel.getByLabel("What will you do?").fill("Call a friend");
  await chooseRoutineOption(panel, "Repeat", "Daily for a period");
  await panel.getByLabel("Number of days").fill("3");
  await expect(panel.getByText(/^Through /)).toBeVisible();
  await chooseRoutineOption(panel, "When", "Choose a time");
  await panel.getByRole("listbox", { name: "Hour", exact: true }).press("Enter");
  await panel.getByRole("button", { name: "Create task" }).click();
  await expect(panel).toBeHidden();
  await expect(page.getByRole("button", { name: "Complete task: Call a friend" })).toBeVisible();
  await expect(page.locator('.os-routine-open').getByText("At 06:00", { exact: true })).toBeVisible();
  await expect.poll(() => page.evaluate(async () => {
    const state = await window.api.loadCircleState(window.api.getAccountScope());
    return Object.values(state.tasks.items).filter(task => task.text === "Call a friend").map(task => task.schedule.days);
  })).toEqual([3]);
  await openRoutineCreate(page);
  await panel.getByLabel("What will you do?").fill("Discard this");
  await panel.getByRole("button", { name: "Discard draft" }).click();
  await openRoutineCreate(page);
  await expect(panel.getByLabel("What will you do?")).toHaveValue("");
  await panel.getByRole("button", { name: "Close" }).click();
}));

for (const reducedMotion of ["no-preference", "reduce"]) test(`Routine pickers use shared sheet growth with ${reducedMotion}`, { timeout: 90_000 }, async () => isolated(390, async page => {
  await openRoutineTool(page);
  const panel = await openRoutineCreate(page, "Task");
  for (const label of ["Habit", "Task"]) {
    await expect(panel.getByRole("button", { name: label, exact: true })).toHaveCSS("font-weight", "700");
  }
  const closeInset = await panel.locator(".os-routine-create-close span").evaluate(icon => {
    const dialog = icon.closest("dialog");
    return dialog.getBoundingClientRect().right - parseFloat(getComputedStyle(dialog).borderRightWidth) - icon.getBoundingClientRect().right;
  });
  assert.ok(Math.abs(closeInset - 24) <= 0.5, `Close inset: ${closeInset}px`);
  await expect(panel.locator("select")).toHaveCount(0);
  await expect(panel.locator(".os-routine-sheet-scroll")).toHaveCSS("scrollbar-width", "none");
  const repeat = panel.getByRole("button", { name: "Repeat Once", exact: true });
  await repeat.press("Enter");
  const options = panel.getByRole("group", { name: "Repeat options" });
  await expect(options.getByRole("button", { name: "Once", exact: true })).toHaveCount(0);
  assert.equal(await options.evaluate(el => el.parentElement.classList.contains("os-routine-picker-glass")), true);
  await page.keyboard.press("Escape");
  await expect(options).toHaveCount(0);
  await expect(repeat).toBeFocused();
  await expect.poll(() => panel.evaluate(el =>
    !el.getAnimations().some(animation => animation.playState === "running") &&
    Math.abs(el.getBoundingClientRect().height - el.firstElementChild.getBoundingClientRect().height - 2) < 1,
  )).toBe(true);
  const result = await panel.evaluate(async el => {
    const starting = el.getBoundingClientRect();
    el.querySelector(".os-routine-create-types button").click();
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const growth = el.getAnimations().find(animation => animation.effect.getKeyframes().some(frame => frame.height));
    const duration = growth?.effect.getTiming().duration ?? 0;
    if (growth) growth.currentTime = 300;
    const middle = el.getBoundingClientRect();
    await growth?.finished;
    const end = el.getBoundingClientRect();
    return { duration, start: starting.height, middle: middle.height, end: end.height,
      bottom: Math.max(Math.abs(starting.bottom - middle.bottom), Math.abs(starting.bottom - end.bottom)) };
  });
  assert.equal(result.duration, reducedMotion === "reduce" ? 0 : 600);
  assert.ok(result.end > result.start && result.bottom <= 1, JSON.stringify(result));
  if (reducedMotion !== "reduce") assert.ok(result.middle > result.start && result.middle < result.end, JSON.stringify(result));
  await chooseRoutineOption(panel, "When", "Write a cue");
  await expect(panel.getByLabel("Cue", { exact: true })).toBeVisible();
  await panel.getByRole("button", { name: "When Write a cue", exact: true }).click();
  await expect(panel.getByRole("group", { name: "When options" }).getByRole("button", { name: "Write a cue", exact: true })).toHaveCount(0);
  await page.keyboard.press("Escape");
  await chooseRoutineOption(panel, "When", "Choose a time");
  await expect(panel.getByRole("group", { name: "Planned time" })).toBeVisible();
  await chooseRoutineOption(panel, "When", "Any time");
  await expect(panel.getByRole("group", { name: "Planned time" })).toHaveCount(0);
  const close = panel.getByRole("button", { name: "Close", exact: true });
  if (reducedMotion === "no-preference") {
    const exit = await panel.evaluate(el => {
      el.querySelector('[aria-label="Close"]').click();
      const animation = el.getAnimations().find(candidate => candidate.effect.getKeyframes().some(frame => frame.transform === "translateY(100%)"));
      return animation?.effect.getTiming().duration;
    });
    assert.equal(exit, 220);
  } else await close.click();
  await expect(panel).toBeHidden();
  await expect(page.getByRole("button", { name: "Add to Routine", exact: true })).toBeFocused();
}, { reducedMotion }));

test('Timetable review remains off without its opt-in',{timeout:90000,skip:timetableFixture},async()=>isolated(390,async page=>{
 assert.equal(await page.evaluate(()=>window.circle.timetableEnabled),false);
 await expect(page.locator('.os-today-dashboard').getByRole('heading',{name:'Tasks & habits',exact:true})).toBeVisible();
 await expect(page.locator('.os-today-dashboard').getByRole('heading',{name:'Log',exact:true})).toBeVisible();
 await expect(page.locator('.os-routine-day-view')).toHaveCount(0);
}));


test('Timetable editor uses shared closing motion without losing a growing draft',{timeout:90000,skip:!timetableFixture},async()=>isolated(390,async page=>{
 await page.getByRole('button',{name:'Open tools',exact:true}).click();
 await page.getByRole('navigation',{name:'Tools',exact:true}).getByRole('button',{name:'Timetable',exact:true}).click();
 const preview=page.locator('.os-timetable-page .os-timetable-agenda');
 await preview.getByRole('button',{name:'Add timed task',exact:true}).click();
 const words='A longer action that grows naturally while the panel is being closed. '.repeat(3);
 await page.locator('.os-plan-editor').getByLabel('Action',{exact:true}).fill(words);
 await page.locator('.os-plan-editor').getByRole('button',{name:'Close editor',exact:true}).click();
 const samples=await page.evaluate(async()=>{const dialog=document.querySelector('dialog.os-routine-create-panel');if(!dialog)return[];const rows=[];for(let i=0;i<6;i++){await new Promise(requestAnimationFrame);rows.push({height:dialog.getBoundingClientRect().height,transform:getComputedStyle(dialog).transform,present:document.contains(dialog)});}return rows;});
 assert.ok(samples.length>1,'closing has intermediate frames');
 const heights=samples.filter(s=>s.present).map(s=>s.height);assert.ok(Math.max(...heights)-Math.min(...heights)<=1,JSON.stringify(samples));
 assert.ok(new Set(samples.map(s=>s.transform)).size>1,'shared departure travels downward');
 await expect(page.locator('.os-plan-editor')).toHaveCount(0);
 await preview.getByRole('button',{name:'Add timed task',exact:true}).click();
 await expect(page.locator('.os-plan-editor').getByLabel('Action',{exact:true})).toHaveValue(words);
 await page.keyboard.press('Escape');await expect(page.locator('.os-plan-editor')).toHaveCount(0);
 assert.equal(await page.evaluate(()=>window.circle.state.routinePlans.length),0);
},{reducedMotion:'no-preference',clock:true}));


test("Routine creation keeps a failed save available for one retry", { timeout: 90_000 }, async () => isolated(390, async page => {
  await openRoutineTool(page);
  const panel = await openRoutineCreate(page, "Task");
  await panel.getByLabel("What will you do?").fill("Keep this task");
  await page.evaluate(() => {
    const write = Storage.prototype.setItem;
    const put = IDBObjectStore.prototype.put;
    Storage.prototype.setItem = function(key, value) {
      if (window.failRoutineSave && key.startsWith("circle-os-state-v2")) throw new Error("Synthetic local failure");
      return write.call(this, key, value);
    };
    IDBObjectStore.prototype.put = function(value, key) {
      if (window.failRoutineSave && key === "circle-os-state-v2") throw new Error("Synthetic indexed failure");
      return put.call(this, value, key);
    };
    window.failRoutineSave = true;
  });
  const create = panel.getByRole("button", {name:"Create task"});
  await create.click();
  await expect(panel.getByRole("alert")).toHaveText("Couldn’t save this item.");
  await expect(panel.getByLabel("What will you do?")).toHaveValue("Keep this task");
  await page.evaluate(() => { window.failRoutineSave = false; });
  await panel.getByRole("button", {name:"Try again", exact:true}).click();
  await expect(panel).toBeHidden();
  await expect(page.getByRole("button", {name:"Complete task: Keep this task"})).toHaveCount(1);
}));

test("Routine sync keeps one durable task and habit from the creation panel", { timeout: 90_000, skip: !routineSyncFixture }, async () => isolated(390, async (page, context) => {
  await openRoutineTool(page);
  const panel = await openRoutineCreate(page, "Task");
  await panel.getByLabel("What will you do?").fill("Keep this synced task");
  await context.setOffline(true);
  await page.evaluate(() => {
    const put = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function(value, key) {
      if (window.failSharedCreation && this.transaction.db.name.startsWith("circle-shared-task-sync:") && key === "ledger") {
        throw new Error("Synthetic ledger failure");
      }
      return put.call(this, value, key);
    };
    window.failSharedCreation = true;
  });
  const create = panel.getByRole("button", {name: "Create task"});
  await create.click();
  await expect(panel.getByRole("alert")).toHaveText("Couldn’t save this item.");
  await expect(panel.getByLabel("What will you do?")).toHaveValue("Keep this synced task");
  await page.evaluate(() => { window.failSharedCreation = false; });
  await panel.getByRole("button", {name:"Try again", exact:true}).click();
  await expect(panel).toBeHidden();
  await createRoutineItem(page, "Habit", "Keep this synced habit", "After lunch");
  const pending = await page.evaluate(async () => {
    const ledger = await window.api.readSharedTaskSync(window.api.getAccountScope());
    return Object.values(ledger).flatMap(entry => (entry.pending ?? []).map(operation => operation.record));
  });
  assert.equal(pending.length, 2);
  assert.equal(pending.find(record => record.task).task.text, "Keep this synced task");
  assert.equal(pending.find(record => record.habit).habit.action, "Keep this synced habit");
  await context.setOffline(false);
  await page.reload();
  await ready(page);
  await expect(page.getByRole("button", {name: "Complete task: Keep this synced task"})).toHaveCount(1);
  await expect(page.getByRole("button", {name: "Mark done: Keep this synced habit"})).toHaveCount(1);
}));

test("Routine creation drafts are scoped to the active account", { timeout: 90_000 }, async () => isolated(390, async page => {
  await openRoutineTool(page);
  const panel = await openRoutineCreate(page);
  await panel.getByLabel("What will you do?").fill("First account draft");
  await page.keyboard.press("Escape");
  await page.evaluate(() => window.api.activateAccountScope("other-routine-account"));
  await ready(page);
  if (!await page.getByRole("button", {name:"Add to Routine", exact:true}).isVisible()) await openRoutineTool(page);
  await openRoutineCreate(page);
  await expect(panel.getByLabel("What will you do?")).toHaveValue("");
}));

test('Today current-hour entry retains its destination across the 06:00 boundary', { timeout: 90000 }, async () => isolated(390, async page => {
  await page.clock.setSystemTime(new Date('2026-12-12T05:59:00+07:00'));
  await page.reload(); await ready(page);
  const dashboard = page.locator('.os-today-dashboard');
  await dashboard.getByRole('button', { name: '+ Add activity', exact: true }).click();
  const form = dashboard.getByRole('form', { name: 'Quick log' });
  await form.locator('textarea').last().fill('Before sunrise');
  await page.clock.setSystemTime(new Date('2026-12-12T06:01:00+07:00'));
  await finishTodayCapture(form);
  await expect(form).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => window.circle.state.days['2026-12-11']?.timeBlocks.find(block => block.start === '05:00')?.activity)).toBe('Before sunrise');
}, { clock: true }));

test("Log keeps its last hour on the closing Circle day at 06:00",{timeout:90_000},async()=>isolated(390,async page=>{
  const beforeBoundary=new Date("2026-11-26T05:59:00+07:00");
  await page.clock.setSystemTime(beforeBoundary);
  await page.reload();
  await ready(page);
  await page.evaluate(()=>{
    const {getDateKey,setDayLogRange,ensureDay}=window.api;
    const key=getDateKey();
    window.circle.updateState(state=>{
      const next=ensureDay(state,key);
      return {...next,days:{...next.days,[key]:setDayLogRange(next.days[key],9,28)}};
    });
  });
  await page.getByRole("button",{name:"Log",exact:true}).click();
  const timeline=page.locator(".os-log-session .os-timeline"),rows=timeline.locator("article");
  const addLastHour=timeline.getByRole("button",{name:"Add 05:00 to the log",exact:true});
  await expect(rows.first()).toHaveAttribute("data-log-hour","6");
  await addLastHour.click();
  await expect(rows.last()).toHaveAttribute("data-log-hour","29");
  await expect(rows.last().locator("[aria-current='time']")).toContainText("05:00");
  await expect(addLastHour).toHaveCount(0);
  await rows.last().getByRole("button",{name:"Add a small moment at 05:00",exact:true}).click();
  await rows.last().getByRole("textbox",{name:"Main activity at 05:00",exact:true}).fill("Before sunrise");
  await rows.last().getByRole("button",{name:"Save main activity",exact:true}).click();
  await expect(rows.last().getByRole("button",{name:"Before sunrise",exact:true})).toBeVisible();

  await page.clock.setSystemTime(new Date("2026-11-26T06:00:00+07:00"));
  await page.reload();
  await ready(page);
  await expect(rows.first().locator("[aria-current='time']")).toContainText("06:00");
  await expect(timeline.getByRole("button",{name:"Before sunrise",exact:true})).toHaveCount(0);
  assert.equal(await page.evaluate(()=>window.circle.state.days["2026-11-25"].timeBlocks[0].title),"Before sunrise");
},{clock:true}));

for(const width of [360,390]) test(`Log quiet hour controls at ${width}px`,{timeout:90_000},async()=>isolated(width,async page=>{
  const visibleHour = await page.evaluate(() => {
    const date = new Date();
    date.setHours(14, 0, 0, 0);
    return date.toISOString();
  });
  await page.clock.setFixedTime(new Date(visibleHour));
  await page.reload();
  await ready(page);
  await page.getByRole("button",{name:"Log",exact:true}).click();
  const box=page.locator(".os-log-session");await expect(box.locator('.os-empty-hour').filter({hasText:"Add activity"})).toHaveCount(1);await box.locator(".is-current-hour .os-empty-hour").click();
  await expect(box.locator('[aria-current="time"]')).toHaveCSS("font-weight","700");
  await expect(box.locator(".os-current-time")).toHaveCount(0);
  await expect(box.locator('[aria-current="time"]')).toHaveCSS("color","rgb(227, 107, 55)");
  assert.match(await box.locator('[aria-current="time"]').ariaSnapshot(),/Current hour:/);
  const borders=await box.locator(".os-timeline article").evaluateAll(rows=>rows.map(el=>getComputedStyle(el).borderBottomWidth));assert.ok(borders.every(b=>b==="0px"));
  const save=box.getByRole("button",{name:"Save main activity",exact:true});
  async function checkRightAnchor(button){const gap=await button.evaluate(el=>{const range=document.createRange();range.selectNodeContents(el);const frame=el.closest('.os-log-session').getBoundingClientRect();return frame.right-1-range.getBoundingClientRect().right;});assert.ok(Math.abs(gap-24)<1,`visible mark right inset ${gap}`);}
  await checkRightAnchor(save);
  const style=await save.evaluate(el=>{const s=getComputedStyle(el),r=el.getBoundingClientRect();return {color:s.color,bg:s.backgroundColor,size:s.fontSize,width:r.width,height:r.height};});
  assert.equal(style.color,"rgb(227, 107, 55)");assert.equal(style.bg,"rgba(0, 0, 0, 0)");assert.equal(style.size,"16px");assert.ok(style.width>=44&&style.height>=44);
  await box.getByRole("textbox",{name:/^Main activity at/}).fill("Quiet synthetic activity");await save.click();
  const row=box.locator(".os-timeline article").filter({hasText:"Quiet synthetic activity"});
  const rowGeometry = await box.locator(".os-timeline article").evaluateAll(rows => rows.map(el => ({
    left: el.querySelector(".os-log-copy > button, .os-empty-hour").getBoundingClientRect().left,
    padding: getComputedStyle(el).paddingTop,
  })));
  assert.ok(rowGeometry.every(entry => entry.left === rowGeometry[0].left && entry.padding === "8px"), JSON.stringify(rowGeometry));
  await checkRightAnchor(row.locator('.os-add-moment'));
  await expect(row.locator('.os-add-moment')).toHaveCSS('font-weight','700');
  await row.getByRole("button",{name:/Add a small moment/}).click();await row.getByRole("textbox",{name:/^Small moment at/}).fill("Quiet synthetic moment");
  await expect(row.getByRole("button",{name:"Save small moment",exact:true})).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
  await checkRightAnchor(row.getByRole("button",{name:"Save small moment",exact:true}));
  await row.getByRole("button",{name:"Save small moment",exact:true}).click();await row.getByRole("button",{name:"Quiet synthetic moment",exact:true}).click();
  await expect(row.getByRole("button",{name:"Save small moment",exact:true})).toHaveCSS("font-size",style.size);
  await checkRightAnchor(row.getByRole("button",{name:"Save small moment",exact:true}));
  await row.getByRole("textbox",{name:/^Edit small moment at/}).fill("Corrected quiet moment");await row.getByRole("button",{name:"Save small moment",exact:true}).click();
  const count=await box.locator(".os-timeline article").count(),add=box.getByRole("button",{name:/^Add \d{2}:00 to the log$/});
  const rowPlus=row.getByRole("button",{name:/^Add a small moment/});
  await expect(add).toHaveText("+");
  for(const property of ["color","font-size","background-color","border-style"]){
    await expect(add).toHaveCSS(property,await rowPlus.evaluate((button,name)=>getComputedStyle(button).getPropertyValue(name),property));
  }
  await add.click();await expect(box.locator(".os-timeline article")).toHaveCount(count+1);
  await page.reload();await ready(page);await expect(box.getByRole("button",{name:"Corrected quiet moment",exact:true})).toBeVisible();
  await box.screenshot({path:`outputs/log-quiet-controls-${width}.png`,animations:"disabled"});
  console.log("Log quiet controls",width,JSON.stringify(style));
}));

for(const width of [360,390,416]) test(`Week day-filtered tasks and shared history at ${width}px`,{timeout:120_000},async()=>isolated(width,async(page)=>{
  await page.clock.install({ time: new Date("2026-12-01T14:00:00+07:00") });
  await page.reload();
  await ready(page);
  await page.getByRole('button',{name:'Log',exact:true}).click();await page.getByRole('button',{name:'Open Week',exact:true}).click();
  const week=page.locator('.os-week-overview');
  await expandWeekGoals(page);
  await week.getByRole('button',{name:'+ Add goal',exact:true}).click();
  const goal=week.getByRole('textbox',{name:'Goal for this week',exact:true});await goal.fill('Family time');await goal.blur();
  await page.evaluate(()=>window.circle.updateState(s=>({...s,goals:{...s.goals,items:{...s.goals.items,abandoned:{...Object.values(s.goals.items)[0],id:'abandoned',text:'',previousText:''}}}})));
  await expect(goal).toHaveCount(1);
  await expect(week.getByRole('button',{name:'+ Add step',exact:true})).toBeVisible();
  await expect(week.getByRole('combobox')).toHaveCount(0);
  await week.getByRole('button',{name:'+ Add step',exact:true}).click();
  let task=week.getByRole('textbox',{name:'One step toward this goal',exact:true});await task.fill('Call Mum');await task.blur();
  const today=await page.evaluate(()=>window.api.getDateKey());
  const future=await week.locator('.os-week-date-button').evaluateAll((buttons,today)=>buttons.find(b=>b.dataset.dateKey>today)?.dataset.dateKey,today);
  assert.ok(future,'fixture has a future day in this week');
  await week.locator('[data-date-key="'+future+'"]').click();await expect(goal).toHaveValue('Family time');await expect(task).toHaveCount(0);
  await week.getByRole('button',{name:'+ Add step',exact:true}).click();await task.fill('Dinner together');await task.blur();
  await week.locator('[data-date-key="'+today+'"]').click();await expect(task).toHaveValue('Call Mum');
  const past=await week.locator('.os-week-date-button').evaluateAll((buttons,today)=>buttons.find(b=>b.dataset.dateKey<today).dataset.dateKey,today);
  await week.locator('[data-date-key="'+past+'"]').click();await expect(goal).toBeVisible();await expect(task).toHaveCount(0);await expect(week.getByRole('button',{name:'+ Add step',exact:true})).toHaveCount(0);
  await week.locator('[data-date-key="'+today+'"]').click();
  const alignment=await week.locator('.os-week-goal-head').evaluate(el=>{const input=el.querySelector('textarea'),check=el.querySelector('.os-creative-button'),a=input.getBoundingClientRect(),b=check.getBoundingClientRect();return Math.abs(a.top+a.height/2-b.top-b.height/2);});assert.ok(alignment<=2,alignment);
  await expect(week.locator('.os-week-record-date,.os-week-record-title,.os-week-completed')).toHaveCount(0);
  await task.fill('');await task.blur();await expect(task).toHaveCount(0);
  await week.getByRole('button',{name:'History',exact:true}).click();await expect(page.getByLabel('Finished goals and tasks')).toContainText('Call Mum');
  await page.locator('.os-week-history-page').getByRole('button',{name:'Week',exact:true}).click();await expandWeekGoals(page);
  await goal.fill('');await goal.blur();await expect(goal).toHaveCount(0);
  assert.ok(await page.evaluate(()=>Object.values(window.circle.state.tasks.items).every(t=>t.status==='archived')));
  await week.getByRole('button',{name:'History',exact:true}).click();await expect(page.getByLabel('Finished goals and tasks')).toContainText('Family time');await expect(page.getByLabel('Finished goals and tasks')).toContainText('Dinner together');
  await page.locator('.os-week-history-page').getByRole('button',{name:'Week',exact:true}).click();await expandWeekGoals(page);
  await expandWeekGoals(page);
  await week.getByRole('button',{name:'+ Add goal',exact:true}).click();await goal.blur();await expect(goal).toHaveCount(0);
  await expandWeekGoals(page);
  await week.getByRole('button',{name:'+ Add goal',exact:true}).click();await goal.fill('Write a note');await goal.blur();
  await week.getByRole('button',{name:'+ Add step',exact:true}).click();await task.fill('A small note');await task.blur();
  await week.getByRole('button',{name:'Complete step: A small note',exact:true}).click();await expect(task).toHaveCount(0);
  await week.getByRole('button',{name:'Complete goal: Write a note',exact:true}).click();await expect(goal).toHaveCount(0);
  await week.getByRole('button',{name:'History',exact:true}).click();await expect(page.getByLabel('Finished goals and tasks')).toContainText('Write a note');await expect(page.getByLabel('Finished goals and tasks').locator('.os-week-history-day > summary').first()).toContainText(/[A-Za-z]+, [A-Za-z]+ [0-9]+/);
  await page.reload();await ready(page);await week.getByRole('button',{name:'History',exact:true}).click();await expect(page.getByLabel('Finished goals and tasks')).toContainText('Write a note');
  await page.locator('.os-week-history-page').getByRole('button',{name:'Week',exact:true}).click();await expandWeekGoals(page);await week.screenshot({path:`outputs/week-refined-${width}.png`,animations:'disabled'});
}));

for(const width of [360,390,416]) test(`Week compact rows and folded records at ${width}px`,{timeout:90_000},async()=>isolated(width,async page=>{
  await page.clock.install({ time: new Date("2026-12-01T14:00:00+07:00") });
  await page.reload();
  await ready(page);
  await page.getByRole('button',{name:'Log',exact:true}).click();const frame=page.locator('.os-log-session');await logSettled(frame);
  const headerInk=async()=>frame.locator('.os-page-header-right button').evaluate(el=>{const range=document.createRange();range.selectNodeContents(el);const r=range.getBoundingClientRect(),f=el.closest('.os-log-session').getBoundingClientRect();return {top:r.top-f.top-1,right:f.right-1-r.right};});
  const logHeader=await headerInk();await page.getByRole('button',{name:'Open Week',exact:true}).click();await logSettled(frame);const week=page.locator('.os-week-overview');const weekHeader=await headerInk();
  assert.ok(Math.abs(logHeader.top-weekHeader.top)<=1,JSON.stringify({logHeader,weekHeader}));assert.ok(Math.abs(logHeader.right-24)<=1,JSON.stringify(logHeader));assert.ok(Math.abs(weekHeader.right-24)<=1,JSON.stringify(weekHeader));
  const record = week.locator('.os-week-record');
  const summary = record.locator('summary');
  for (const heading of [week.getByRole('heading', { name: 'This week', exact: true }), summary]) {
    await expect(heading).toHaveCSS('font-size', '28px');
    await expect(heading).toHaveCSS('font-weight', '700');
    await expect(heading).toHaveCSS('line-height', '33.6px');
    await expect(heading).toHaveCSS('letter-spacing', '-0.42px');
  }
  assert.ok((await summary.boundingBox()).height >= 44);
  const recordChevron = summary.locator('.os-week-inline-arrow');
  await expect(recordChevron).toHaveCSS('color', 'rgb(227, 107, 55)');
  await expect(recordChevron).toHaveText('›');
  await expect(recordChevron).toHaveCSS('rotate', '90deg');
  await expect(record).not.toHaveAttribute('open');
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(record.getByText('Nothing recorded in Log yet.', { exact: true })).toBeVisible();
  await page.keyboard.press('Space');
  await expect(record).not.toHaveAttribute('open');
  await expandWeekGoals(page);
  await week.getByRole('button',{name:'+ Add goal',exact:true}).click();const goal=week.getByRole('textbox',{name:'Goal for this week',exact:true});await goal.fill('Walk');await goal.blur();
  await expect(week.getByRole('button',{name:'Hide steps for Walk',exact:true}).locator('span')).toHaveCSS('rotate','90deg');
  for(const words of ['First step','Second step']){await week.getByRole('button',{name:'+ Add step',exact:true}).click();await week.getByRole('textbox',{name:'One step toward this goal',exact:true}).last().fill(words);await week.getByRole('textbox',{name:'One step toward this goal',exact:true}).last().blur();}
  const metrics=await week.evaluate(el=>{const frame=el.closest('.os-log-session').getBoundingClientRect(),head=el.querySelector('.os-week-goal-head'),input=head.querySelector('textarea'),arrow=head.querySelector('.os-week-goal-disclosure span'),canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),font=getComputedStyle(input);ctx.font=font.font;const textRight=input.getBoundingClientRect().left+ctx.measureText(input.value).width;const rows=[head,...el.querySelectorAll('.os-week-step')];return {arrowGap:arrow.getBoundingClientRect().left-textRight,arrowColor:getComputedStyle(arrow).color,rims:rows.map(row=>{const r=row.querySelector('.os-checkbox-face').getBoundingClientRect();return {right:frame.right-1-r.right,center:r.top+r.height/2,size:r.width};}),crosses:rows.map(row=>row.querySelector('.os-routine-clear-cross').getBoundingClientRect().left-frame.left-1),goalGap:rows[1].getBoundingClientRect().top-head.getBoundingClientRect().bottom,taskGap:rows[2].getBoundingClientRect().top-rows[1].getBoundingClientRect().bottom};});
  console.log('Week compact metrics',width,JSON.stringify({logHeader,weekHeader,...metrics}));assert.ok(metrics.arrowGap>=0&&metrics.arrowGap<=8,JSON.stringify(metrics));assert.equal(metrics.arrowColor,'rgb(227, 107, 55)');assert.ok(metrics.rims.every(r=>Math.abs(r.right-24)<=1&&r.size===28));assert.ok(Math.abs(metrics.crosses[0]-24)<=1);assert.ok(metrics.crosses.slice(1).every(x=>Math.abs(x-44)<=1));assert.equal(metrics.goalGap,12);assert.equal(metrics.taskGap,8);
  const alignment=await week.evaluate(el=>{const left=target=>target.getBoundingClientRect().left,group=el.querySelector('.os-week-goal-group'),goal=group.querySelector('textarea'),steps=[...group.querySelectorAll('.os-week-step')],addStep=group.querySelector('.os-week-text-action'),addGoal=el.querySelector('.os-week-open-goals > .os-week-text-action');return {goalLeft:left(goal),taskLeft:left(steps[0].querySelector('textarea')),crossLeft:left(steps[0].querySelector('.os-routine-clear-cross')),addGoalLeft:left(addGoal),addStepLeft:left(addStep),addStepGap:addStep.getBoundingClientRect().top-steps.at(-1).getBoundingClientRect().bottom,addGoalGap:addGoal.getBoundingClientRect().top-group.getBoundingClientRect().bottom,taskFont:getComputedStyle(steps[0].querySelector('textarea')).fontWeight};});
  console.log('Week indentation metrics',width,JSON.stringify(alignment));assert.ok(Math.abs(alignment.crossLeft-alignment.goalLeft)<=1);assert.equal(alignment.taskLeft-alignment.goalLeft,20);assert.equal(alignment.addGoalLeft,alignment.goalLeft-20);assert.equal(alignment.addStepLeft,alignment.goalLeft);assert.equal(alignment.addStepGap,8);assert.equal(alignment.addGoalGap,8);assert.equal(alignment.taskFont,'400');
  const corrected=await week.evaluate(el=>{const groups=el.querySelector('.os-week-open-goals'),goal=groups.querySelector('textarea'),step=groups.querySelector('.os-week-step textarea'),addGoal=groups.querySelector(':scope > .os-week-add-action'),addStep=groups.querySelector('.os-week-goal-steps > .os-week-add-action'),left=node=>node.getBoundingClientRect().left;return {goalLabel:left(addGoal.lastElementChild)-left(goal),stepLabel:left(addStep.lastElementChild)-left(step),goalPlus:left(addGoal.firstElementChild)-left(groups.querySelector('.os-week-goal-head .os-routine-clear-cross')),stepPlus:left(addStep.firstElementChild)-left(groups.querySelector('.os-week-step .os-routine-clear-cross')),forehead:el.querySelector('.os-page-heading').getBoundingClientRect().top-el.querySelector('.os-page-header-left').getBoundingClientRect().bottom};});console.log('Week corrected anchors',width,JSON.stringify(corrected));for(const key of ['goalLabel','stepLabel','goalPlus','stepPlus'])assert.ok(Math.abs(corrected[key])<=1,JSON.stringify(corrected));assert.equal(corrected.forehead,24);
  await expect(week.getByRole('button',{name:'History',exact:true})).toHaveCSS('font-size','16px');
  await expect(week.getByRole('button',{name:'History',exact:true})).toHaveCSS('font-weight','700');
  await expect(week.getByRole('button',{name:'Back',exact:true})).toHaveText('←');
  const rail = week.getByRole('group',{name:'Days of this week',exact:true});
  await rail.evaluate(el => { el.scrollLeft = 0; });
  await expect(rail).toHaveAttribute('data-overflow-right','');
  await expect(rail).not.toHaveAttribute('data-overflow-left');
  await rail.evaluate(el => { el.scrollLeft = el.scrollWidth; });
  await expect(rail).toHaveAttribute('data-overflow-left','');
  await expect(rail).not.toHaveAttribute('data-overflow-right');
  await expect(week.locator('.os-week-step-text').first()).toHaveCSS('font-size','18px');await expect(week.getByRole('button',{name:'+ Add step',exact:true})).toHaveCSS('font-size','16px');await expect(week.getByRole('button',{name:'+ Add step',exact:true})).toHaveCSS('font-weight','400');
  await expandWeekGoals(page);
  await week.getByRole('button',{name:'+ Add goal',exact:true}).click();await expect(week.locator('.os-week-goal-group')).toHaveCount(2);const groupGap=await week.evaluate(el=>{const groups=[...el.querySelectorAll('.os-week-goal-group')];return groups[1].getBoundingClientRect().top-groups[0].getBoundingClientRect().bottom;});assert.equal(groupGap,24);await week.getByRole('textbox',{name:'Goal for this week',exact:true}).last().blur();await expect(week.locator('.os-week-goal-group')).toHaveCount(1);
  await page.evaluate(()=>window.circle.updateState(s=>{const key=window.api.getDateKey();return {...s,days:{...s.days,[key]:{...s.days[key],timeBlocks:[{id:'walk',start:'08:00',end:'09:00',title:'Morning walk',moments:['Birdsong','Met a friend']},{id:'read',start:'20:00',end:'21:00',title:'Reading',moments:['A good line']}]}}};}));
  await expect(record).not.toHaveAttribute('open');await expect(record.getByText('Morning walk',{exact:true})).toBeHidden();await summary.click();await expect(record.locator('article')).toHaveCount(2);await expect(record.locator('article').first().locator('strong')).toHaveText('Morning walk');await expect(record.locator('article').first().locator('time')).toHaveText('08:00');await expect(record.locator('article').first().locator('li')).toHaveText(['Birdsong','Met a friend']);await expect(record.locator('li').first()).toHaveCSS('font-size','16px');
  await expect(record.getByRole('button',{name:/Open Log/})).toHaveCount(0);
  await expect(record.locator('time').first()).toHaveCSS('color','rgb(241, 239, 232)');
  await week.screenshot({path:`outputs/week-compact-${width}.png`,animations:'disabled'});
  await week.getByRole('button',{name:'Clear task: Second step',exact:true}).click();await expect(week.getByRole('textbox',{name:'One step toward this goal',exact:true})).toHaveCount(1);
  await week.getByRole('button',{name:'Clear goal: Walk',exact:true}).click();await expect(goal).toHaveCount(0);assert.ok(await page.evaluate(()=>Object.values(window.circle.state.tasks.items).every(task=>task.status==='archived')));
  const before=await page.evaluate(()=>JSON.stringify(window.api.normalizeState(window.circle.state).goals));await week.getByRole('button',{name:'History',exact:true}).click();const history=page.locator('.os-week-history-page'),day=history.locator('.os-week-history-day').first();await expect(day).not.toHaveAttribute('open');await expect(day.locator('.os-week-history-goal > summary')).toBeHidden();await day.locator(':scope > summary').click();const savedGoal=day.locator('.os-week-history-goal');await expect(savedGoal).not.toHaveAttribute('open');await savedGoal.locator('summary').click();await expect(savedGoal.locator('li')).toHaveText(['First step','Second step']);assert.equal(await page.evaluate(()=>JSON.stringify(window.api.normalizeState(window.circle.state).goals)),before);await history.screenshot({path:`outputs/week-grouped-history-${width}.png`,animations:'disabled'});
  for (const chevron of await history.locator('.os-week-inline-arrow:visible').all()) {
    await expect(chevron).toHaveText('›');
    await expect(chevron).toHaveCSS('rotate', '90deg');
  }
}));

test('Week tasks fade immediately with the shared checkbox response',{timeout:90_000},async()=>isolated(390,async page=>{
  await expandWeekGoals(page);
  await page.getByRole('button',{name:'Log',exact:true}).click();await page.getByRole('button',{name:'Open Week',exact:true}).click();const week=page.locator('.os-week-overview');await expandWeekGoals(page);await week.getByRole('button',{name:'+ Add goal',exact:true}).click();const goal=week.getByRole('textbox',{name:'Goal for this week',exact:true});await goal.fill('A small start');await goal.blur();await week.getByRole('button',{name:'+ Add step',exact:true}).click();const text=week.getByRole('textbox',{name:'One step toward this goal',exact:true});await text.fill('Take one step');await text.blur();
  const button=week.getByRole('button',{name:'Complete step: Take one step',exact:true});await expect(button).toHaveAttribute('aria-busy','false');
  await expectPanelGlassCheckbox(button);
  const samples=await button.evaluate(async el=>{const row=el.closest('.os-week-step'),text=row.querySelector('textarea'),liquid=el.querySelector('.os-checkbox-liquid'),out=[],start=performance.now();el.click();for(let i=0;i<70&&row.isConnected;i++){await new Promise(requestAnimationFrame);out.push({checked:el.getAttribute('aria-pressed'),t:performance.now()-start,fill:Math.min(1,Number(liquid.getAnimations()[0]?.currentTime??300)/300),text:Number(getComputedStyle(text).opacity)});}return out;});
  assert.ok(samples.some(s=>s.checked==='true'&&s.fill>0&&s.fill<1&&s.text>0&&s.text<1),'checkbox and wording animate together');assert.ok(samples.some(s=>s.t<220&&s.text<0.95),'no checkbox-first text delay');assert.ok(samples.at(-1).t<600,'row leaves after the shared 300ms response');await expect(text).toHaveCount(0);assert.equal(await page.evaluate(()=>Object.values(window.circle.state.tasks.items)[0].status),'completed');console.log('Week completion samples',JSON.stringify(samples));
},{reducedMotion:'no-preference'}));

for(const reducedMotion of ['no-preference','reduce'])test(`Week goals share immediate completion and retain history with ${reducedMotion} motion`,{timeout:60_000},async()=>isolated(390,async page=>{
  await page.getByRole('button',{name:'Log',exact:true}).click();await page.getByRole('button',{name:'Open Week',exact:true}).click();
  await expandWeekGoals(page);
  const week=page.locator('.os-week-overview');await expandWeekGoals(page);await week.getByRole('button',{name:'+ Add goal',exact:true}).click();
  const text=week.getByRole('textbox',{name:'Goal for this week',exact:true});await text.fill('A kept goal');await text.blur();
  const button=week.getByRole('button',{name:'Complete goal: A kept goal',exact:true});await expect(button).toHaveAttribute('aria-busy','false');
  const frames=await button.evaluate(async el=>{const row=el.closest('.os-week-goal-group'),out=[];let start=null;el.click();for(let i=0;i<70&&row.isConnected;i++){await new Promise(requestAnimationFrame);if(el.getAttribute('aria-pressed')==='true'&&start===null)start=performance.now();if(start!==null)out.push({t:performance.now()-start,connected:row.isConnected,opacity:Number(getComputedStyle(row).opacity)});}return out;});
  if(reducedMotion==='no-preference')assert.ok(frames.some(f=>f.t<220&&f.opacity>0&&f.opacity<1),'goal fades with no three-second dwell');
  if(reducedMotion==='no-preference')assert.ok(frames.at(-1).t<650);await expect(text).toHaveCount(0);
  assert.equal(await page.evaluate(()=>Object.values(window.circle.state.goals.items)[0].status),'done');
  await week.getByRole('button',{name:'History',exact:true}).click();const history=page.locator('.os-week-history-page');await history.locator('.os-week-history-day > summary').first().click();await expect(history.locator('.os-week-history-goal > summary')).toContainText('A kept goal');
  await page.reload();await ready(page);assert.equal(await page.evaluate(()=>Object.values(window.circle.state.goals.items)[0].status),'done');
},{reducedMotion}));

test("normal-motion writing cues and gestures keep the shared frame stable",{timeout:90_000},async()=>isolated(390,async page=>{
  await page.getByRole("button",{name:"Note",exact:true}).click();
  const frame=page.locator(".os-checkin-session"),note=notePage(page);
  const input=note.getByRole("textbox",{name:"Write a note",exact:true});
  await input.fill("Synthetic words through normal page travel.");await accepted(page,"Synthetic words through normal page travel.");await input.blur();
  async function travel(action) {
    const samples=await frame.evaluate(async(el,action)=>{
      if(action==="forward")el.querySelector('[aria-label="Open Deep Thoughts"]').click();
      else if(action==="back")el.querySelector('[aria-label="Open Note"]').click();
      else el.dispatchEvent(new WheelEvent("wheel",{deltaX:action==="swipe-forward"?500:-500,deltaY:0,bubbles:true,cancelable:true}));
      const samples=[];
      for(let i=0;i<28;i++){
        await new Promise(requestAnimationFrame);
        const current=el.querySelector(".os-app-page.current"),window=el.querySelector(".os-app-window"),a=el.getBoundingClientRect(),b=current.getBoundingClientRect();
        samples.push({x:b.left-a.left-1,height:a.height,top:a.top,overflow:getComputedStyle(window).overflowX});
      }
      return samples;
    },action);
    assert.ok(samples.some(s=>Math.abs(s.x)>1),`${action} has visible intermediate travel`);
    for(const sample of samples){assert.ok(Math.abs(sample.height-660)<1);assert.equal(sample.top,84);assert.ok(["clip","hidden"].includes(sample.overflow));}
    assert.ok(Math.abs(samples.at(-1).x)<1,`${action} settles at the shared anchor`);
    console.log("Writing normal motion",action,JSON.stringify({maxTravel:Math.max(...samples.map(s=>Math.abs(s.x))),height:samples.at(-1).height}));
  }
  await travel("forward");await expect(page.locator(".os-deep-thought-question")).toBeVisible();
  await travel("back");await expect(input).toHaveValue("Synthetic words through normal page travel.");
  await travel("swipe-forward");await expect(page.locator(".os-deep-thought-question")).toBeVisible();
  await travel("swipe-back");await expect(input).toHaveValue("Synthetic words through normal page travel.");
},{reducedMotion:"no-preference"}));

for(const width of [360,390]) test(`automatic writing Sparks stay paused at ${width}px`,{timeout:90_000},async()=>isolated(width,async page=>{
  const before=await page.evaluate(async()=>{
    const a=window.api,ids=['spark-animal-today','spark-brain-noise'];
    const selected=ids.map(id=>a.publishedChapters.find(c=>c.id===id));
    if(selected.some(c=>!c))throw new Error('Missing real Spark fixtures');
    const old=new Date(Date.now()-86400000).toISOString();
    window.circle.updateState(s=>{
      for(const run of Object.values(s.chapters.runs)){run.startedAt=old;run.completedAt=old;run.updatedAt=old;}
      selected.forEach((c,i)=>{if(i===0)s.chapters.runs[a.chapterRunId(c)]={...a.createChapterRun(c),status:'in-progress'};else delete s.chapters.runs[a.chapterRunId(c)];});
      return {...s,chapters:{...s.chapters,runs:{...s.chapters.runs}}};
    });
    for(const [i,c] of selected.entries()) await a.writeChapterPublication(a.getAccountScope(),{chapter:c,source:'admin',publishedAt:new Date().toISOString(),targetApp:i===0?'note':'thoughts',visibility:'public',delivery:'on-view'});
    a.announceChapterPublication();
    return JSON.stringify(window.circle.state.chapters.runs[a.chapterRunId(selected[0])]);
  });
  await page.getByRole('button',{name:'Note',exact:true}).click();
  const body=notePage(page).getByRole('textbox',{name:'Write a note',exact:true});
  await expect(body).toBeVisible();
  await expect(page.getByText('What animal was today?',{exact:true})).toHaveCount(0);
  await expect(page.getByText('What noise is your head making?',{exact:true})).toHaveCount(0);
  await body.fill('Free writing without a Spark.');await accepted(page,'Free writing without a Spark.');
  await page.reload();await ready(page);await expect(body).toHaveValue('Free writing without a Spark.');
  assert.equal(await page.evaluate(()=>JSON.stringify(window.circle.state.chapters.runs['spark-animal-today@1'])),before,'unfinished Spark is unchanged');
  await expect(page.getByText('What animal was today?',{exact:true})).toHaveCount(0);
  await expect(page.getByText('What noise is your head making?',{exact:true})).toHaveCount(0);
  await thoughts(page);await expect(page.locator('.os-deep-thought-question')).toBeVisible();
}));

for (const width of [360,390,416]) test(`bottom navigation routes and stays visible in tools at ${width}px`, {timeout:90_000}, async () => isolated(width, async page => {
  const nav=page.getByRole("navigation",{name:"Circle OS",exact:true});
  await expect(nav).toBeVisible();
  await expect(nav.getByRole("link",{name:"Today",exact:true})).toHaveAttribute("aria-current","page");
  assert.equal(await nav.getByRole("link").count(),4);
  const pill=nav.locator(".os-bottom-nav-pill"),explore=nav.getByRole("link",{name:"Explore",exact:true});
  await expect(pill.getByRole("link")).toHaveText(["Today","Home","Reflect"]);
  const bounds=await nav.boundingBox(),pillBounds=await pill.boundingBox(),exploreBounds=await explore.boundingBox();
  const mainBounds=await page.locator(".os-today-overview").boundingBox();
  assert.deepEqual([bounds.x,bounds.width,bounds.height],[mainBounds.x+24,mainBounds.width-48,60]);
  assert.deepEqual([pillBounds.height,exploreBounds.width,exploreBounds.height],[60,60,60]);
  assert.equal(exploreBounds.x-pillBounds.x-pillBounds.width,8);
  for(const link of await nav.getByRole("link").all()){
    const {width,height}=await link.boundingBox();
    assert.ok(width>=44&&height>=44);
    await expect(link).toHaveCSS("gap","4px");
    await expect(link.locator("svg")).toHaveCSS("width","22px");
    await expect(link.locator("span")).toHaveCSS("font-size","12px");
  }
  for(const name of ["Home","Explore","Reflect","Today"]){
    await nav.getByRole("link",{name,exact:true}).click();
    if(name==="Home"||name==="Explore")await expect(page.getByRole("main",{name,exact:true})).toHaveCount(1);
    if(name==="Home")assert.equal(await page.getByRole("main",{name,exact:true}).innerHTML(),"");
    if(name==="Explore"){
      await expect(page.locator('.os-explore-row-title')).toHaveText(['Chapters','Habit/Protocol','Articles']);
      await expect(page.locator('.os-explore-panel')).toHaveCount(6);
    }
    await expect(nav.getByRole("link",{name,exact:true})).toHaveAttribute("aria-current","page");
    await expect.poll(async()=>{
      const current=await nav.boundingBox();
      return [current.x,current.width,current.height];
    }).toEqual([bounds.x,bounds.width,bounds.height]);
  }
  await openRoutineTool(page);
  await expect(nav).toBeVisible();
  async function paired(selector) {
    const frame=page.locator(selector);
    await expect.poll(async()=>{
      const a=await frame.boundingBox(),b=await nav.boundingBox();
      return Math.max(Math.abs(a.x-b.x),Math.abs(a.width-b.width),Math.abs(b.y-a.y-a.height-16));
    }).toBeLessThan(1);
    const appearance=await frame.evaluate(el=>{
      const frame=getComputedStyle(el),bar=getComputedStyle(document.querySelector('.os-bottom-nav-pill')),circle=getComputedStyle(document.querySelector('.os-bottom-nav-explore'));
      return ['borderTopColor','boxShadow','backdropFilter'].map(key=>[key,frame[key],bar[key],circle[key]]);
    });
    for(const [key,a,b,c] of appearance){assert.equal(a,b,`pill glass ${key}`);assert.equal(a,c,`circle glass ${key}`);}
    await expect(pill).toHaveCSS("border-radius","30px");
    await expect(explore).toHaveCSS("border-radius","30px");
    await expect(frame).toHaveCSS("border-top-color", "rgba(241, 239, 232, 0.16)");
    const [frameRim, navRim] = await Promise.all([frame, pill].map(surface =>
      surface.evaluate(el => getComputedStyle(el, "::after").backgroundImage)));
    assert.match(frameRim, /rgba\(241, 239, 232, 0\.28\)/);
    assert.equal(navRim, frameRim);
    console.log('Paired glass',width,selector,JSON.stringify({frame:await frame.boundingBox(),nav:await nav.boundingBox()}));
  }
  await paired('.os-routine-open .os-habit-session');
  await nav.getByRole("link",{name:"Today",exact:true}).click();
  await expect(page.locator(".os-routine-open")).toHaveCount(0);
  await page.getByRole("button",{name:"Notes",exact:true}).click();
  await expect(nav).toBeVisible();
  await paired('.os-note-open .os-checkin-session');
  await page.screenshot({path:`outputs/navigation-paired-rest-${width}.png`});
  if(width===360){
    await page.setViewportSize({width:1280,height:900});
    await paired('.os-note-open .os-checkin-session');
    await page.screenshot({path:'outputs/navigation-paired-desktop.png'});
    await page.setViewportSize({width,height:844});
    await paired('.os-note-open .os-checkin-session');
  }
  const notes=notePage(page);
  const footer=notes.getByRole("button",{name:"Add note",exact:true});
  await footer.click();
  const body=notes.getByRole("textbox",{name:"Write a note",exact:true});
  await body.fill("Navigation keeps these words.");await accepted(page,"Navigation keeps these words.");
  await page.evaluate(()=>{Object.defineProperty(window.visualViewport,"height",{configurable:true,value:window.innerHeight-240});window.visualViewport.dispatchEvent(new Event("resize"));});
  await expect(nav).toBeHidden();
  await page.evaluate(()=>{delete window.visualViewport.height;window.visualViewport.dispatchEvent(new Event("resize"));});
  await expect(nav).toBeVisible();await body.blur();
  await nav.getByRole("link",{name:"Home",exact:true}).click();
  await nav.getByRole("link",{name:"Today",exact:true}).click();
  await page.getByRole("button",{name:"Notes",exact:true}).click();
  await notes.locator(".os-notes-panel").filter({hasText:"Navigation keeps these words."}).click();
  await expect(body).toHaveValue("Navigation keeps these words.");
  await notes.getByRole("button",{name:"Back",exact:true}).click();
  await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
  assert.ok((await footer.boundingBox()).y+(await footer.boundingBox()).height<=(await nav.boundingBox()).y,"last action can clear the navigation");
  await page.screenshot({path:`outputs/bottom-navigation-${width}.png`});
  await nav.getByRole("link",{name:"Today",exact:true}).click();
  await expect(page.locator(".os-note-open")).toHaveCount(0);
}));


for (const width of [320, 390, 416]) test(`Orange square checkbox consumers at ${width}px`, {timeout:90000}, async()=>isolated(width,async page=>{
  await page.evaluate(async()=>{const goals=await import('/app/os/goal-model.js'),week=await import('/app/os/week-app-model.js');window.circle.updateState(s=>{
    s=window.api.updateHabitDefinitionParts(window.api.addHabitDefinition(s,'square-habit').state,'square-habit',{action:'Read one page',cue:'',identity:''});
    s=window.api.updateTask(window.api.addTask(s,'square-task').state,'square-task','Take a short walk');
    return goals.updateGoal(goals.addWeekGoal(s,week.weekStartKey(window.circle.dateKey),'square-goal').state,'square-goal','A quiet week');
  });});
  async function audit(button, rightAnchor=false) {
    await expectPanelGlassCheckbox(button);
    const metrics=await button.evaluate(el=>{const f=el.querySelector('.os-checkbox-face'),r=f.getBoundingClientRect(),s=getComputedStyle(f),box=el.closest('.os-day-section,.os-swipe-session');return {size:r.width,height:r.height,shadow:getComputedStyle(el).boxShadow,background:s.backgroundColor,right:box?box.getBoundingClientRect().right-r.right-1:null};});
    assert.equal(metrics.size,24);assert.equal(metrics.height,24);assert.equal(metrics.shadow,'none');assert.equal(metrics.background,'rgb(25, 24, 19)');
    if(rightAnchor) assert.ok(Math.abs(metrics.right-24)<1,JSON.stringify(metrics));
  }
  const dashboard=page.locator('.os-today-dashboard');
  await audit(dashboard.getByRole('button',{name:'Complete: Read one page',exact:true}),true);
  await page.getByRole('link',{name:'Home',exact:true}).click();
  const home=page.getByRole('main',{name:'Home',exact:true});
  const homeTick=home.getByRole('button',{name:'Complete: Read one page',exact:true});await audit(homeTick);await homeTick.press('Space');
  await expect(home.getByRole('button',{name:'Undo: Read one page',exact:true})).toHaveAttribute('aria-pressed','true');
  await page.reload();await ready(page);
  await expect(page.getByRole('main',{name:'Home',exact:true}).getByRole('button',{name:'Undo: Read one page',exact:true})).toHaveAttribute('aria-pressed','true');
  await page.getByRole('link',{name:'Today',exact:true}).click();await openRoutineTool(page);
  const routine=page.locator('.os-habit-session');await audit(routine.getByRole('button',{name:'Undo: Read one page',exact:true}));
  await routine.getByRole('button',{name:'Undo: Read one page',exact:true}).click();await expect(routine.getByRole('button',{name:'Mark done: Read one page',exact:true})).toHaveAttribute('aria-pressed','false');
  await page.goto(baseURL+'/os/today?historyGoals=1#log');await ready(page);
  await expandWeekGoals(page);
  await audit(page.locator('.os-week-overview .os-row-tick:visible').first());
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  await page.screenshot({path:`outputs/orange-square-${width}.png`});
}));

async function openRoutineTool(page, name = "Routine") {
  if (!(await page.locator(".os-routine-open").isVisible())) {
    await page.getByRole('button',{name:'Open tools',exact:true}).click();
    await page.getByRole('navigation',{name:'Tools',exact:true}).getByRole('button',{name,exact:true}).click();
  }
  await expect(page.locator(".os-routine-open")).toBeVisible();
}

async function expandWeekGoals(page) {
  const disclosure = page.locator('.os-week-goals-disclosure');
  if (await disclosure.count() && !await disclosure.evaluate(element => element.open)) await disclosure.locator(':scope > summary').click();
}


test('Protocol interaction audit retains term records through toggle and reload',{timeout:90_000},async()=>isolated(390,async page=>{
  await openRoutineTool(page,'Protocol');const box=page.locator('.os-habit-session');
  await box.getByRole('button',{name:'Start a phase',exact:true}).click();await box.getByRole('textbox',{name:'Protocol name',exact:true}).fill('Comparison phase');
  await box.getByRole('button',{name:'Add a non-negotiable',exact:true}).click();await box.locator('.os-protocol-block-edit').fill('Walk outside');
  await box.getByRole('button',{name:'Add a negotiable',exact:true}).click();await box.locator('.os-protocol-block-edit').last().fill('Read a line');
  await box.getByRole('button',{name:'Begin 7 days',exact:true}).click();await logSettled(box);
  const term=box.getByRole('button',{name:'Keep: Walk outside',exact:true});await expect(term).toHaveAttribute('aria-busy','false');
  await expectPanelGlassCheckbox(term);
  const rect=await term.boundingBox();await page.mouse.move(rect.x+rect.width/2,rect.y+rect.height/2);await page.mouse.down();await page.waitForTimeout(180);
  const pressScale=await term.locator('.os-checkbox-face').evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).m11);
  assert.ok(Math.abs(pressScale-.86)<.01,'Protocol uses shared checkbox press feedback');
  await page.mouse.move(1,1);await page.mouse.up();await expect(term).toHaveAttribute('aria-pressed','false');
  await box.locator('.os-protocol-word-base').first().click();await page.waitForTimeout(140);await expect(term).toHaveAttribute('aria-pressed','false');
  const motion=await term.evaluate(async el=>{const words=el.closest('.os-protocol-term-row').querySelector('.os-protocol-word-base'),mark=el.querySelector('.os-checkbox-mark path'),samples=[];el.click();for(let i=0;i<35;i++){await new Promise(requestAnimationFrame);samples.push({checked:el.getAttribute('aria-pressed'),color:getComputedStyle(words).color,offset:parseFloat(getComputedStyle(mark).strokeDashoffset)});}return samples;});
  assert.ok(motion.some(s=>s.checked==='true'&&s.offset>0&&s.offset<1),'Orange check draws');
  assert.ok(motion.every(s=>s.color==='rgb(241, 239, 232)'),'wording stays Bone through every completion frame');
  const kept=box.getByRole('button',{name:'Undo: Walk outside',exact:true});await expect(kept).toHaveAttribute('aria-pressed','true');
  const evidence=await kept.evaluate(el=>{const face=el.querySelector('.os-checkbox-face'),mark=face.querySelector('path'),words=el.closest('.os-protocol-term-row').querySelector('.os-protocol-block-text');return {checked:el.getAttribute('aria-pressed'),faceDirectChild:face.parentElement===el,offset:getComputedStyle(mark).strokeDashoffset,textDecoration:getComputedStyle(words).textDecorationLine,wordOpacity:getComputedStyle(words).opacity,rowWidth:el.getBoundingClientRect().width,faceWidth:face.getBoundingClientRect().width};});
  await expect(kept.locator('.os-checkbox-mark')).toHaveCSS('opacity','1');
  await expect(box.locator('.os-protocol-word-base').first()).toHaveText('Walk outside');await expect(box.locator('.os-protocol-block-text').first()).toHaveCSS('text-decoration-line','none');await expect(box.locator('.os-protocol-word-liquid')).toHaveCount(0);await expect(box.locator('textarea')).toHaveCount(0);await expect(box.getByRole('button',{name:'Edit',exact:true})).toBeVisible();
  console.log('Protocol comparison audit',JSON.stringify({...evidence,pressScale,keptRows:await box.locator('.os-protocol-block.is-kept').count()}));
  await expect(box.locator('.os-protocol-word-base').first()).toHaveCSS('color','rgb(241, 239, 232)');await box.screenshot({path:'outputs/protocol-bone-words.png'});
  await page.reload();await ready(page);await openRoutineTool(page,'Protocol');await expect(box.getByRole('button',{name:'Undo: Walk outside',exact:true})).toHaveAttribute('aria-pressed','true');
  await box.getByRole('button',{name:'Undo: Walk outside',exact:true}).focus();await page.keyboard.press('Space');await expect(box.getByRole('button',{name:'Keep: Walk outside',exact:true})).toHaveAttribute('aria-pressed','false');
  await page.emulateMedia({reducedMotion:'reduce'});await expect(box.locator('.os-checkbox-mark path').first()).toHaveCSS('transition-duration','0s');
},{reducedMotion:'no-preference'}));

for(const deviceScaleFactor of [1,2,3])test(`checkbox endpoints have no liquid seam at device scale ${deviceScaleFactor}`,{timeout:90_000},async()=>isolated(390,async page=>{
  await page.evaluate(()=>window.circle.updateState(s=>window.api.updateHabitDefinitionParts(window.api.addHabitDefinition(s,'edge-test').state,'edge-test',{action:'Read a line',cue:'',identity:''})));
  await openRoutineTool(page);
  await page.evaluate(()=>{
    const probe=document.createElement('div');probe.id='checkbox-edge-probe';probe.className='os-routine-open';probe.style.cssText='position:fixed;left:32.5px;top:32.5px;z-index:9999;';
    const owner=document.createElement('button');owner.type='button';owner.append(document.querySelector('.os-row-tick .os-checkbox-face').cloneNode(true));probe.append(owner);
    const native=document.createElement('input');native.type='checkbox';native.style.margin='0';probe.append(native);document.querySelector('.circle-os').append(probe);
  });
  await page.addStyleTag({content:'#checkbox-edge-probe button{display:block;padding:0;border:0;background:none;}#checkbox-edge-probe .os-checkbox-liquid{transition:none!important;}#checkbox-edge-probe input{display:block;}#checkbox-edge-probe .reference[aria-pressed="false"] .os-checkbox-liquid,#checkbox-edge-probe input.reference:not(:checked)::before{visibility:hidden;}#checkbox-edge-probe .reference[aria-pressed="true"] .os-checkbox-liquid,#checkbox-edge-probe input.reference:checked::before{clip-path:none;}'});
  const probe=page.locator('#checkbox-edge-probe');
  for(const native of [false,true])for(const checked of [false,true]){
    const owner=probe.locator(native?'input':'button'),surface=native?owner:owner.locator('.os-checkbox-face');
    await owner.evaluate((el,{native,checked})=>{if(native)el.checked=checked;else el.setAttribute('aria-pressed',String(checked));},{native,checked});
    const actual=await surface.screenshot();await owner.evaluate(el=>el.classList.add('reference'));const reference=await surface.screenshot();await owner.evaluate(el=>el.classList.remove('reference'));
    const a=await sharp(actual).removeAlpha().raw().toBuffer(),b=await sharp(reference).removeAlpha().raw().toBuffer();let differences=0;
    for(let i=0;i<a.length;i+=3)if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>8)differences++;
    assert.equal(differences,0,`${native?'native':'shared'} ${checked?'filled':'empty'} endpoint matches an unclipped fill or a fully hidden liquid`);
  }
} ,{deviceScaleFactor}));

test('shared Orange check draws and reverses without fill or offset sinking',{timeout:90_000},async()=>isolated(390,async(page,context)=>{
  await page.evaluate(()=>window.circle.updateState(s=>window.api.updateHabitDefinitionParts(window.api.addHabitDefinition(s,'checkbox-test').state,'checkbox-test',{action:'Read a line',cue:'',identity:''})));
  await openRoutineTool(page);
  const tick=page.getByRole('button',{name:'Mark done: Read a line',exact:true});
  await expect(tick).toHaveAttribute('aria-busy','false');
  const face=tick.locator('.os-checkbox-face'),mark=face.locator('.os-checkbox-mark path');
  await expectPanelGlassCheckbox(tick);
  await expect(face.locator('.os-checkbox-liquid')).toHaveCount(0);
  await expect(mark).toHaveCSS('transition-duration','0.3s');await expect(mark).toHaveCSS('stroke-dashoffset','1px');
  const samples=await tick.evaluate(async el=>{const mark=el.querySelector('.os-checkbox-mark path'),out=[];el.click();for(let i=0;i<35;i++){await new Promise(requestAnimationFrame);out.push({offset:parseFloat(getComputedStyle(mark).strokeDashoffset),shadow:getComputedStyle(el).boxShadow,background:getComputedStyle(el.querySelector('.os-checkbox-face')).backgroundColor});}return out;});
  assert.ok(samples.some(s=>s.offset>0&&s.offset<1),'check visibly draws');assert.equal(samples.at(-1).offset,0);
  assert.ok(samples.every(s=>s.shadow==='none'),'sinking shadow never paints on the larger hit target');
  assert.ok(samples.every(s=>s.background==='rgb(25, 24, 19)'),'face keeps brand Ink during completion');
  await page.locator('.os-habit-session').screenshot({path:'outputs/checkbox-routine.png'});
  const undo=page.getByRole('button',{name:'Undo: Read a line',exact:true});await expect(undo).toHaveAttribute('aria-pressed','true');await undo.click();await expect(tick).toHaveAttribute('aria-pressed','false');
  await page.reload();await ready(page);await openRoutineTool(page);await expect(page.getByRole('button',{name:'Mark done: Read a line',exact:true})).toHaveAttribute('aria-pressed','false');
  const cdp=await context.newCDPSession(page);await cdp.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'},{name:'prefers-reduced-transparency',value:'reduce'}]});
  await expect(page.locator('.os-row-tick .os-checkbox-mark path').first()).toHaveCSS('transition-duration','0s');await expect(page.locator('.os-row-tick .os-checkbox-face').first()).toHaveCSS('backdrop-filter','none');
  await page.evaluate(()=>{const label=document.createElement('label');label.className='os-admin-check';label.innerHTML='<input type="checkbox" aria-label="Synthetic admin setting"><span>Synthetic admin setting</span>';document.querySelector('.circle-os').append(label);});
  const native=page.getByRole('checkbox',{name:'Synthetic admin setting',exact:true});await native.check();await expect(native).toBeChecked();
  assert.deepEqual(await native.evaluate(el=>({rim:el.getBoundingClientRect().width,liquid:getComputedStyle(el,'::before').width,tick:getComputedStyle(el,'::after').content,opacity:getComputedStyle(el,'::after').opacity})),{rim:28,liquid:'22px',tick:'"✓"',opacity:'1'});
  await native.uncheck();await expect(native).not.toBeChecked();
  await page.emulateMedia({forcedColors:'active'});await expect(page.locator('.os-row-tick .os-checkbox-face').first()).toHaveCSS('forced-color-adjust','none');
},{reducedMotion:'no-preference'}));

for(const width of [360,390,416])test(`tool consistency across six apps and supporting views at ${width}px`,{timeout:120_000},async()=>isolated(width,async page=>{
  const results=[];
  async function audit(selector,name){
    const box=page.locator(selector);await expect(box).toBeVisible();
    await expect.poll(()=>box.evaluate(el=>Math.abs(el.getBoundingClientRect().left-el.closest('.os-swipe-session').getBoundingClientRect().left-1))).toBeLessThan(1);
    await expect.poll(()=>box.evaluate(el=>el.closest('.os-swipe-session').getBoundingClientRect().height)).toBeGreaterThan(659.5);
    const metrics=await box.evaluate(el=>{
      const frame=el.closest('.os-swipe-session'),r=frame.getBoundingClientRect(),left=el.querySelector('.os-page-header-left'),heading=el.querySelector('.os-page-heading'),body=el.querySelector('.os-page-body');
      const start=heading?.getBoundingClientRect().height?heading:body;
      const headers=[...el.querySelectorAll('.os-page-header button')].map(button=>{
        const style=getComputedStyle(button),text=button.querySelector('.os-routine-nav-text'),range=document.createRange();range.selectNodeContents(text||button);const ink=range.getBoundingClientRect(),rect=button.getBoundingClientRect();
        return {text:button.textContent.trim(),size:style.fontSize,weight:style.fontWeight,line:style.lineHeight,width:rect.width,height:rect.height,left:ink.left-r.left-1,right:r.right-ink.right-1,shared:!!text};
      });
      return {logoGap:r.top-document.querySelector('.os-header').getBoundingClientRect().bottom,height:r.height,gap:start.getBoundingClientRect().top-left.getBoundingClientRect().bottom,growth:getComputedStyle(frame).getPropertyValue('--os-growth-ms').trim(),headers,overflow:el.scrollWidth>el.clientWidth+1};
    });
    assert.equal(metrics.gap,24,name+' content anchor');assert.equal(metrics.growth,'600');assert.equal(metrics.overflow,false);
    assert.equal(metrics.logoGap,24,name+' logo spacing');
    assert.ok(metrics.height>=659.5,name+' shared minimum');
    assert.equal(await box.evaluate(el => getComputedStyle(el.closest('.os-swipe-session')).backdropFilter), 'blur(12px) saturate(1.2)', name+' glass blur');
    for(const header of metrics.headers){assert.equal(header.size,'16px');assert.equal(header.weight,'700');assert.equal(header.line,'22.4px');assert.ok(header.width>=44&&header.height>=44);assert.equal(header.shared,true,name+' shared header engine');assert.ok(Math.abs(header.left-24)<1||Math.abs(header.right-24)<1,name+' visible edge '+JSON.stringify(header));}
    if(width===390){
      const buttons=box.locator('.os-page-header button:has(.os-routine-nav-text)');
      await page.emulateMedia({reducedMotion:'no-preference'});
      for(const button of await buttons.all()){
        // Trigger and sample in one browser task; separate protocol round trips
        // can outlast the real 240ms animation on a busy runner.
        const light=await button.evaluate(button=>{button.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));const el=button.querySelector('.os-routine-nav-text');return {clip:getComputedStyle(el).backgroundClip,durations:el.getAnimations().map(a=>a.effect.getTiming().duration)};});
        assert.equal(light.clip,'text',name+' clipped reflection');assert.deepEqual(light.durations,[240],name+' header response');
        await button.dispatchEvent('pointercancel');
      }
      await page.waitForTimeout(260);await page.emulateMedia({reducedMotion:'reduce'});
      for(const button of await buttons.all()){await expect.poll(()=>button.locator('.os-routine-nav-text').evaluate(el=>el.getAnimations().length)).toBe(0);await button.dispatchEvent('pointerdown');assert.equal(await button.locator('.os-routine-nav-text').evaluate(el=>el.getAnimations().length),0,name+' reduced-motion header');await button.dispatchEvent('pointercancel');}
    }
    const actions=await box.locator('.os-routine-create, .os-protocol-add, .os-creative-button-shell:not(.role-habit) .os-creative-button').evaluateAll(buttons=>buttons.map(button=>{const s=getComputedStyle(button),r=button.getBoundingClientRect(),f=button.closest('.os-swipe-session').getBoundingClientRect();return {text:button.textContent.trim(),height:r.height,radius:s.borderRadius,size:s.fontSize,weight:s.fontWeight,left:r.left-f.left-1,right:f.right-r.right-1};}));
    for(const action of actions){assert.equal(action.height,52,name+' action height');assert.equal(action.radius,'12px',name+' action radius');assert.equal(action.size,'18px');assert.equal(action.weight,'700');assert.ok(Math.abs(action.left-24)<1&&Math.abs(action.right-24)<1,name+' full-width action '+JSON.stringify(action));}
    await auditAppType(page);results.push({name,...metrics,actions});
  }
  const nav=page.getByRole('navigation',{name:'Circle OS',exact:true});
  await page.locator('.os-today-dashboard').getByRole('button',{name:'Note',exact:true}).click();
  const note=notePage(page);await audit('.os-note-page','Notes collection');
  await note.getByRole('button',{name:'Add note',exact:true}).click();
  await note.getByRole('textbox',{name:'Note title',exact:true}).fill('Consistency fixture');
  await note.getByRole('textbox',{name:'Write a note',exact:true}).fill('Synthetic writing kept safe.');
  await accepted(page,'Synthetic writing kept safe.');
  await note.getByRole('button',{name:'Back',exact:true}).click();await audit('.os-note-page','Notes with a saved panel');
  await note.locator('.os-notes-panel').filter({hasText:'Consistency fixture'}).click();
  await note.getByRole('button',{name:'Move note to Trash',exact:true}).click();
  await note.getByRole('button',{name:'Trash',exact:true}).click();await audit('.os-note-page','Note Trash');
  await note.locator('.os-writing-entry').click();await audit('.os-note-page','Note Trash detail');
  await note.getByRole('button',{name:'Delete forever',exact:true}).click();await audit('.os-note-page','Deletion confirmation');
  await note.getByRole('button',{name:'Cancel',exact:true}).click();await note.getByRole('button',{name:'Restore',exact:true}).click();
  await nav.getByRole('link',{name:'Today',exact:true}).click();await thoughts(page);
  await audit('.os-deep-thoughts-page','Deep Thoughts');
  const deep=page.locator('.os-deep-thoughts-page');
  await deep.getByRole('button',{name:'History',exact:true}).click();await audit('.os-deep-thoughts-page','Deep Thoughts History');
  await deep.getByRole('button',{name:'Trash',exact:true}).click();await audit('.os-deep-thoughts-page','Deep Thoughts Trash');
  await nav.getByRole('link',{name:'Today',exact:true}).click();await openRoutineTool(page);
  await audit('.os-habit-session .os-page-layout','Routine');
  await page.locator('.os-habit-session').getByRole('button',{name:'Record',exact:true}).click();await audit('.os-habit-session .os-page-layout','Routine Record');
  await nav.getByRole('link',{name:'Today',exact:true}).click();await openRoutineTool(page,'Protocol');
  await audit('.os-protocol-home','Protocol home / phases');
  await page.locator('.os-protocol-home').getByRole('button',{name:'Start a phase',exact:true}).click();await audit('.os-protocol-draft','Protocol draft');
  await page.locator('.os-protocol-draft').getByRole('button',{name:'Back',exact:true}).click();
  await nav.getByRole('link',{name:'Today',exact:true}).click();await page.locator('.os-today-dashboard').getByRole('button',{name:'Log',exact:true}).click();
  await audit('.os-log-page:not(.os-log-week)','Log');
  await page.locator('.os-log-page:not(.os-log-week)').getByRole('button',{name:'History',exact:true}).click();await audit('.os-log-history-page','Log History');
  await page.locator('.os-log-history-page').getByRole('button',{name:'Log',exact:true}).click();
  await page.getByRole('button',{name:'Open Week',exact:true}).click();await audit('.os-week-overview','Week');
  await expect(page.locator('.os-week-plan-day')).toHaveCount(7);
  await expect(page.locator('.os-week-goals-disclosure')).toHaveCount(0);
  await page.locator('.os-week-overview').getByRole('button',{name:'Week display options',exact:true}).click();
  await page.locator('.os-week-overview').getByRole('button',{name:'History',exact:true}).click();await audit('.os-week-history-page','Week History');
  await page.locator('.os-log-session').screenshot({path:`outputs/tool-consistency-${width}.png`});
  console.log('Tool consistency',width,JSON.stringify(results));
}));

async function auditAppType(page) {
  const violations = await page.locator(".circle-os").evaluateAll(roots => [...new Set(roots.flatMap(root => [...root.querySelectorAll("*")]))].flatMap(el => {
    if (!(el instanceof HTMLElement) || !el.checkVisibility({checkVisibilityCSS:true}) || !el.getBoundingClientRect().width) return [];
    const text = [...el.childNodes].some(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
    if (!text && !el.matches("input,textarea,select")) return [];
    const s=getComputedStyle(el), problems=[];
    if (!["12px","16px","18px","28px"].includes(s.fontSize)) problems.push(`size ${s.fontSize}`);
    if (!["400","700"].includes(s.fontWeight)) problems.push(`weight ${s.fontWeight}`);
    if (!s.fontFamily.includes("Geist")) problems.push(`family ${s.fontFamily}`);
    if (el.matches("input,textarea")) {
      const p=getComputedStyle(el,"::placeholder");
      if (p.fontSize!==s.fontSize || p.fontWeight!==s.fontWeight) problems.push("placeholder metrics");
    }
    return problems.length ? [{element:el.tagName,class:el.className,problems}] : [];
  }));
  assert.deepEqual(violations,[],"rendered app text follows the four-size/two-weight system");
}

for(const width of [360,390])test(`Small cross stays balanced beside mixed habit and task names at ${width}px`,{timeout:60_000},async()=>isolated(width,async page=>{
  await page.evaluate(()=>window.circle.updateState(s=>{
    const a=window.api;
    for(const [i,name] of ["read a page","Read a page","10 push ups"].entries()){
      s=a.updateHabitDefinition(a.addHabitDefinition(s,`small-cross-${i}`).state,`small-cross-${i}`,name);
      s=a.updateTask(a.addTask(s,`small-task-${i}`).state,`small-task-${i}`,name);
    }return s;
  }));
  await openRoutineTool(page);const box=page.locator(".os-habit-session");
  const metrics=await box.locator(".os-repeated-habit,.os-task-row").evaluateAll(rows=>rows.map(row=>{
    const button=row.querySelector(".os-routine-clear"),cross=button.querySelector("span"),b=button.getBoundingClientRect(),c=cross.getBoundingClientRect(),t=row.querySelector("textarea").getBoundingClientRect(),stroke=getComputedStyle(cross,"::before");
    return {width:c.width,height:c.height,stroke:stroke.height,hitWidth:b.width,hitHeight:b.height,gap:t.left-c.right,alignment:Math.abs(c.top+c.height/2-t.top-parseFloat(getComputedStyle(row.querySelector("textarea")).lineHeight)/2)};
  }));
  assert.equal(metrics.length,6);assert.ok(metrics.every(m=>m.width===8&&m.height===8&&m.stroke==="1.5px"&&m.hitWidth>=44&&m.hitHeight>=44&&Math.abs(m.gap-12)<0.5&&m.alignment<0.5),JSON.stringify(metrics));
  await box.getByRole("button",{name:"Clear habit: read a page",exact:true}).focus();await page.keyboard.press("Space");
  await expect(box.getByRole("textbox",{name:"Edit habit: read a page",exact:true})).toHaveCount(0);
  await expect(box.getByRole("textbox",{name:"Edit task: read a page",exact:true})).toBeVisible();
  await box.screenshot({path:`outputs/routine-small-cross-${width}.png`});
}));

for (const width of [360, 390, 1280]) test(`Routine glass and navigation stay aligned without the old threads at ${width}px`, { timeout: 90_000 }, async () => isolated(width, async page => {
  await page.evaluate(() => window.circle.updateState(state => {
    const api = window.api;
    for (let i = 0; i < 12; i++) {
      const id = `alignment-${i}`;
      state = api.updateHabitDefinition(api.addHabitDefinition(state, id).state, id, `Read a page ${i + 1}`);
    }
    return state;
  }));
  await openRoutineTool(page);
  const box = page.locator(".os-habit-session");
  const nav = page.getByRole("navigation", { name: "Circle OS" });
  const oldThreads = page.locator(".os-routine-threads");
  await expect(oldThreads).toHaveCount(0);
  await expect(box).toHaveCSS("backdrop-filter", "blur(12px) saturate(1.2)");
  await expect(page.locator(".os-route-stage")).toHaveCSS("view-transition-name", "none");
  const expectAligned = () => expect.poll(async () => {
    const frame = await box.boundingBox();
    const bar = await nav.boundingBox();
    return Math.max(Math.abs(frame.x - bar.x), Math.abs(frame.width - bar.width));
  }).toBeLessThan(1);
  await expectAligned();
  await page.evaluate(() => window.scrollTo(0, 200));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(100);
  await expectAligned();
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  await box.getByRole("button", { name: "Record", exact: true }).click();
  await expect(box).toHaveClass(/is-history/);
  await expect(oldThreads).toHaveCount(0);
  await expectAligned();
}));

for (const width of [360,390]) test(`Record matches Habits and clear glyph spacing at ${width}px`,{timeout:90_000},async()=>isolated(width,async page=>{
  await page.evaluate(()=>window.circle.updateState(s=>{
    const a=window.api,h=a.addHabitDefinition(s,"record-style");
    s=a.updateHabitDefinitionParts(h.state,h.id,{action:"Read ten pages",cue:"After breakfast",identity:"A thoughtful reader"});
    s=a.toggleHabitForDay(s,h.id,a.previousDateKey(a.getDateKey()));
    s=a.toggleHabitForDay(s,h.id,a.getDateKey());
    s=a.updateTask(a.addTask(s,"record-style-task").state,"record-style-task","Bring a book");
    s=a.completeTask(s,"record-style-task");
    return a.updateTask(a.addTask(s,"layout-task").state,"layout-task","Call a friend");
  }));
  await auditAppType(page);await openRoutineTool(page);
  const box=page.locator(".os-habit-session");
  const heading=await box.locator("#habit-session-title").evaluate(el=>{const s=getComputedStyle(el);return {size:s.fontSize,weight:s.fontWeight,line:s.lineHeight,color:s.color};});
  const gap=await box.locator(".os-repeated-habit").evaluate(el=>{
    const x=el.querySelector(".os-routine-clear span").getBoundingClientRect(),copy=el.querySelector(".os-habit-copy-swap").getBoundingClientRect();
    return copy.left-x.right;
  });
  assert.ok(Math.abs(gap-12)<0.5,`visible cross-to-copy gap is 12px, got ${gap}`);
  const geometry=await box.locator(".os-routine-body").evaluate(el=>[...el.querySelectorAll("section")].map(section=>{
    const row=section.querySelector(".os-extra-mission");
    if(!row)return null;
    const head=section.querySelector("h2").getBoundingClientRect(),cross=row.querySelector(".os-routine-clear-cross").getBoundingClientRect(),copy=row.querySelector(".os-habit-copy-swap,textarea").getBoundingClientRect();
    return {head:head.left,cross:cross.left,copy:copy.left};
  }).filter(Boolean));
  assert.equal(geometry.length,2,"measure both Habit and Task row alignment");
  for(const g of geometry){assert.ok(Math.abs(g.cross-g.head)<0.5);assert.ok(Math.abs(g.copy-g.head-20)<0.5);}
  const glass=await box.evaluate(el=>{const window=el.querySelector(".os-app-window"),surface=getComputedStyle(el);return {surfaceZ:surface.zIndex,filter:surface.backdropFilter,old:getComputedStyle(window,"::after").content};});
  assert.equal(glass.surfaceZ,"1");assert.equal(glass.old,"none");assert.match(glass.filter,/blur\(12px\).*saturate\(1.2\)/);
  await box.screenshot({path:`outputs/routine-cross-glass-${width}.png`});
  await auditAppType(page);
  await page.evaluate(()=>window.circle.updateState(s=>window.api.updateHabitDefinitionParts(s,"record-style",{action:"Changed later",cue:"Not the saved cue",identity:"Not the saved result"})));
  const evidence=await page.evaluate(()=>JSON.stringify(window.circle.state.habits));
  await box.getByRole("button",{name:"Record",exact:true}).click();
  const recordGeometry=await box.evaluate(el=>{const frame=el.getBoundingClientRect(),surface=el.querySelector(".os-app-window").getBoundingClientRect();return {frameHeight:frame.height,surfaceHeight:surface.height,bottomGap:frame.bottom-surface.bottom,rows:[...el.querySelectorAll(".os-record-row")].map(row=>{const copy=row.firstElementChild.getBoundingClientRect(),tick=row.querySelector(".os-row-tick").getBoundingClientRect(),style=getComputedStyle(row.querySelector(".os-creative-button-shell"));return {copyTop:copy.top,tickTop:tick.top,tickX:tick.x,width:tick.width,height:tick.height,visibility:style.visibility,opacity:style.opacity};})};});
  console.log("Record glass geometry",width,JSON.stringify(recordGeometry));
  assert.ok(recordGeometry.rows.every(r=>r.width>=44&&r.height>=44));
  for(const copy of await box.locator(".os-record-habit-copy").all())await expect(copy.locator("p")).toHaveText(["Read ten pages","After breakfast","A thoughtful reader"]);
  await expect(box).not.toContainText("To become");await expect(box).not.toContainText("I will");await expect(box).not.toContainText("Changed later");
  const record=await box.evaluate(el=>{
    const first=el.querySelector(".os-record-label"),s=getComputedStyle(first),header=el.querySelector(".os-page-header-left");
    return {heading:{size:s.fontSize,weight:s.fontWeight,line:s.lineHeight,color:s.color},gap:first.getBoundingClientRect().top-header.getBoundingClientRect().bottom,
      rows:[...el.querySelectorAll(".os-record-text,.os-yesterday-row.is-task")].map(row=>{const t=getComputedStyle(row);return {size:t.fontSize,weight:t.fontWeight,opacity:t.opacity,color:t.color,border:t.borderBottomWidth,padding:t.padding};})};
  });
  assert.deepEqual(record.heading,heading);assert.ok(Math.abs(record.gap-24)<1);
  assert.ok(record.rows.length>=3);assert.ok(record.rows.every(r=>r.size==="18px"&&r.weight==="700"&&r.opacity==="1"&&r.color===heading.color&&r.border==="0px"&&r.padding==="0px"));
  await expect(box.locator(".os-yesterday-list").first()).toHaveCSS("row-gap","8px");
  await auditAppType(page);
  await expect(box.locator(".os-record-cue").first()).toHaveCSS("font-size","16px");await expect(box.locator(".os-record-cue").first()).toHaveCSS("font-weight","400");
  assert.equal(await page.evaluate(()=>JSON.stringify(window.circle.state.habits)),evidence,"Record does not rewrite saved or current words");
  for(const control of await box.locator(".os-record-row .os-row-tick").all()) {
    await expect(control).toHaveCSS("opacity","1");
    await expectPanelGlassCheckbox(control);
    assert.ok(await control.evaluate(el=>{const r=el.getBoundingClientRect();return document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)?.closest("button")===el;}),"Record Undo remains hittable");
  }
  await page.waitForTimeout(500);
  await box.screenshot({path:`outputs/record-shared-style-${width}.png`});
  await page.evaluate(()=>window.goto("/os/mirror"));await ready(page);await auditAppType(page);
}));

test("Record keeps text-only legacy words and first-line Undo without borrowing fields",{timeout:60_000},async()=>isolated(390,async page=>{
  const dates=await page.evaluate(()=>{
    const a=window.api,today=a.getDateKey(),past=a.previousDateKey(today);
    window.circle.updateState(s=>{
      s=a.updateHabitDefinitionParts(a.addHabitDefinition(s,"legacy-copy").state,"legacy-copy",{action:"A later name",cue:"A later cue",identity:"A later result"});
      for(const day of [today,past]){s=a.toggleHabitForDay(s,"legacy-copy",day);s.habits.completions[day+":legacy-copy"].snapshot={text:"Original free-form writing"};}
      return s;
    });return {today,past};
  });
  await openRoutineTool(page);const box=page.locator(".os-habit-session");await box.getByRole("button",{name:"Record",exact:true}).click();
  for(const copy of await box.locator(".os-record-habit-copy").all())await expect(copy.locator("p")).toHaveText(["Original free-form writing"]);
  await expect(box).not.toContainText("A later");await expect(box.locator(".os-record-cue")).toHaveCount(0);
  const alignment=await box.locator(".os-record-row").evaluate(row=>{const text=row.querySelector("p").getBoundingClientRect(),tick=row.querySelector("button").getBoundingClientRect();return Math.abs(text.top+parseFloat(getComputedStyle(row.querySelector("p")).lineHeight)/2-tick.top-tick.height/2);});
  assert.ok(alignment<0.5,"legacy fallback keeps the same first-line Undo anchor");
  const pastBefore=await page.evaluate(day=>JSON.stringify(window.circle.state.habits.completions[day+":legacy-copy"]),dates.past);
  await box.getByRole("button",{name:"Undo: Original free-form writing",exact:true}).click();
  await expect(box.locator(".os-record-row")).toHaveCount(0);
  assert.equal(await page.evaluate(day=>JSON.stringify(window.circle.state.habits.completions[day+":legacy-copy"]),dates.past),pastBefore);
}));

test("Routine reduced transparency uses solid glass and keeps cross targets usable",{timeout:60_000},async()=>isolated(390,async(page,context)=>{
  await page.evaluate(()=>window.circle.updateState(s=>window.api.updateHabitDefinition(window.api.addHabitDefinition(s,"clear-hit").state,"clear-hit","Read a line")));
  await openRoutineTool(page);const box=page.locator(".os-habit-session");
  const hits=await box.locator(".os-routine-clear").evaluate(el=>{const r=el.getBoundingClientRect();return {width:r.width,height:r.height,hits:[r.left+2,r.right-2].map(x=>document.elementFromPoint(x,r.top+r.height/2)?.closest("button")===el)};});
  assert.ok(hits.width>=44&&hits.height>=44&&hits.hits.every(Boolean),JSON.stringify(hits));
  const cdp=await context.newCDPSession(page);await cdp.send("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-transparency",value:"reduce"},{name:"prefers-reduced-motion",value:"reduce"}]});
  await expect(box.locator(".os-app-window")).toHaveCSS("backdrop-filter","none");
  await expect(box).toHaveCSS("backdrop-filter","none");
  await expect(box.getByRole("button",{name:"Add to Routine",exact:true})).toHaveCSS("backdrop-filter","none");
  const fallback=await box.locator('.os-row-tick .os-checkbox-face').first().evaluate(el=>({filter:getComputedStyle(el).backdropFilter,background:getComputedStyle(el).backgroundColor,sheen:getComputedStyle(el.querySelector('.os-checkbox-liquid')).backgroundImage}));
  assert.deepEqual(fallback,{filter:"none",background:"rgb(25, 24, 19)",sheen:"none"});
  await box.getByRole("button",{name:"Clear habit: Read a line",exact:true}).click();await expect(box.locator(".os-repeated-habit")).toHaveCount(0);
}));

for (const width of [360, 390]) test(`Routine field hierarchy and one-click clearing at ${width}px`, {timeout:90_000}, async () => isolated(width, async page => {
  await page.evaluate(() => window.circle.updateState(s => {
    const a = window.api, added = a.addHabitDefinition(s, "clear-habit");
    s = a.updateHabitDefinitionParts(added.state, added.id, {action:"Walk outside", cue:"After breakfast", identity:"I notice the world"});
    s = a.toggleHabitForDay(s, added.id, a.previousDateKey(a.getDateKey()));
    return a.updateTask(a.addTask(s, "clear-task").state, "clear-task", "Bring a book");
  }));
  await openRoutineTool(page);
  const box = page.locator(".os-habit-session");
  await box.getByRole("textbox", {name:"Edit habit: Walk outside", exact:true}).focus();
  for (const [selector, size, weight] of [[".os-repeated-habit .os-mission-text-edit:not(.os-habit-cue-edit)","18px","700"],[".os-habit-cue-edit","16px","400"],[".os-habit-identity-edit","18px","700"],[".os-task-row textarea","18px","700"]]) {
    const field = box.locator(selector);
    await expect(field).toHaveCSS("font-size",size);await expect(field).toHaveCSS("font-weight",weight);
    const placeholder = await field.evaluate(el => {const s=getComputedStyle(el,"::placeholder");return {size:s.fontSize,weight:s.fontWeight,color:s.color};});
    assert.deepEqual(placeholder,{size,weight,color:"rgba(241, 239, 232, 0.65)"});
  }
  const targets = await box.locator(".os-routine-clear").evaluateAll(elements => elements.map(el => {
    const r=el.getBoundingClientRect(), copy=el.parentElement.querySelector("textarea").getBoundingClientRect(), s=getComputedStyle(el);
    return {width:r.width,height:r.height,left:r.right<=copy.left,color:s.color,size:s.fontSize};
  }));
  assert.ok(targets.every(t=>t.width>=44&&t.height>=44&&t.left&&t.color==="rgb(227, 107, 55)"&&t.size==="12px"));
  await box.getByRole("button",{name:"Clear habit: Walk outside",exact:true}).click();
  await expect(box.locator(".os-repeated-habit")).toHaveCount(0);
  await box.getByRole("button",{name:"Clear task: Bring a book",exact:true}).click();
  await expect(box.locator(".os-task-row")).toHaveCount(0);
  await page.waitForTimeout(600);await page.reload();await ready(page);await openRoutineTool(page);
  await expect(box.locator(".os-repeated-habit,.os-task-row")).toHaveCount(0);
  await box.getByRole("button",{name:"Record",exact:true}).click();
  await expect(box).toContainText("Walk outside");
  await expect(box.locator(".os-record-label").first()).toHaveCSS("font-size","28px");
  await box.getByRole("button",{name:"Back",exact:true}).click();
  const panel = await openRoutineCreate(page);
  await panel.getByLabel("Who this makes you").fill("A patient reader");
  await panel.getByRole("button", { name: "Discard draft" }).click();
  await expect(box.locator(".os-repeated-habit")).toHaveCount(0);
  await openRoutineCreate(page);
  await expect(panel.getByLabel("Who this makes you")).toHaveValue("");
  await panel.getByRole("button", { name: "Close" }).click();
  await createRoutineItem(page, "Habit", "Read another line");
  await createRoutineItem(page, "Task", "Keep the finished record");
  await box.getByRole("button",{name:"Complete task: Keep the finished record",exact:true}).click();
  await expect(box.locator(".os-task-row")).toHaveCount(0);
  await box.getByRole("button",{name:"Record",exact:true}).click();
  await expect(box).toContainText("Keep the finished record");
}));

for (const reducedMotion of ["no-preference", "reduce"]) test(`Routine resize survives typing and clearing with ${reducedMotion} motion`, { timeout:60_000 }, async()=>isolated(390,async page=>{
  await page.evaluate(()=>window.circle.updateState(s=>{
    for(let i=0;i<7;i++){const a=window.api.addHabitDefinition(s,`resize-${i}`);s=window.api.updateHabitDefinitionParts(a.state,a.id,{action:`Read ${i}`,cue:"After breakfast",identity:"A reader"});}
    // The taller section determines the height of both halves. Grow that section.
    for (let i = 0; i < 12; i++) {
      const id = `resize-task-${i}`;
      s = window.api.updateTask(window.api.addTask(s, id).state, id, `Task ${i + 1}`);
    }
    return s;
  }));
  await openRoutineTool(page);await page.waitForTimeout(2100);
  const box=page.locator('.os-habit-session'),frame=box.locator('.os-app-window');
  await frame.evaluate(el=>{const animate=el.animate.bind(el);el.animate=(...args)=>{const animation=animate(...args);window.activeResize=animation;animation.playbackRate=0.01;return animation;};});
  await createRoutineItem(page, "Task", 'Read and reflect on the world each morning. '.repeat(4));
  if(reducedMotion==='no-preference') assert.equal(await page.evaluate(()=>window.activeResize?.playState),'running','typing retains the running structural expansion');
  await page.evaluate(()=>{if(window.activeResize)window.activeResize.playbackRate=1;});
  await frame.evaluate(el=>{delete el.animate;});
  await page.waitForTimeout(2200);
  await expect.poll(()=>frame.evaluate(el=>Math.abs(el.getBoundingClientRect().height-el.querySelector('.os-app-page.current').getBoundingClientRect().height))).toBeLessThan(0.5);
  await box.getByRole('textbox',{name:'Edit habit: Read 0',exact:true}).click();await page.waitForTimeout(2100);
  await box.getByRole('button',{name:'Clear habit: Read 6',exact:true}).locator('..').evaluate(el=>{window.clearFrames=[];const observer=new MutationObserver(()=>{if(!el.hasAttribute('data-clearing'))return;observer.disconnect();const sample=()=>{window.clearFrames.push({connected:el.isConnected,inert:el.inert,opacity:Number(getComputedStyle(el).opacity),duration:getComputedStyle(el).animationDuration});if(el.isConnected)requestAnimationFrame(sample);};sample();});observer.observe(el,{attributes:true,attributeFilter:['data-clearing']});});
  await box.getByRole('button',{name:'Clear habit: Read 6',exact:true}).click();
  assert.equal(await page.evaluate(()=>window.circle.state.habits.definitions['resize-6'].status),'archived','clear saves before the visual exit');
  if(reducedMotion==='no-preference'){
    await page.waitForFunction(()=>window.clearFrames.some(f=>!f.connected));
    const frames=await page.evaluate(()=>window.clearFrames);
    assert.ok(frames.some(f=>f.inert&&f.duration==='0.3s'&&f.opacity>0&&f.opacity<1),'clear visibly fades for 300ms while inert');
  }
  await expect(box.locator('[data-clearing]')).toHaveCount(0);
  await page.waitForTimeout(2200);
  await expect.poll(()=>frame.evaluate(el=>Math.abs(el.getBoundingClientRect().height-el.querySelector('.os-app-page.current').getBoundingClientRect().height))).toBeLessThan(0.5);
  await page.reload();await ready(page);await openRoutineTool(page);await expect(box.getByRole('textbox',{name:'Edit habit: Read 6',exact:true})).toHaveCount(0);
},{reducedMotion}));

for(const reducedMotion of ['no-preference','reduce'])test(`Task completion shares the Habit response without strike or dwell with ${reducedMotion} motion`,{timeout:60_000},async()=>isolated(390,async page=>{
  await page.evaluate(()=>window.circle.updateState(s=>{for(let i=0;i<7;i++){const a=window.api.addHabitDefinition(s,`task-response-${i}`);s=window.api.updateHabitDefinitionParts(a.state,a.id,{action:`Read ${i}`,cue:'After breakfast',identity:'A reader'});}const a=window.api.addTask(s,'task-response');return window.api.updateTask(a.state,a.id,'Bring a book');}));
  await openRoutineTool(page);await page.waitForTimeout(1000);const box=page.locator('.os-habit-session');
  const row=box.locator('.os-task-row');
  await row.evaluate(el=>{window.taskResponse=[];window.taskResponseDone=false;const frame=el.closest('.os-app-window'),before=el.getBoundingClientRect().height;const observer=new MutationObserver(()=>{if(!el.classList.contains('completed'))return;observer.disconnect();const start=performance.now();const sample=()=>{const text=el.querySelector('textarea'),style=getComputedStyle(text);window.taskResponse.push({t:performance.now()-start,connected:el.isConnected,opacity:Number(style.opacity),decoration:style.textDecorationLine,color:style.color,row:el.getBoundingClientRect().height,before,frame:frame.getBoundingClientRect().height,fillDuration:getComputedStyle(el.querySelector('.os-row-tick'),'::after').transitionDuration});if(performance.now()-start<1200)requestAnimationFrame(sample);else window.taskResponseDone=true;};sample();});observer.observe(el,{attributes:true,attributeFilter:['class']});});
  await box.getByRole('button',{name:'Complete task: Bring a book',exact:true}).click();
  await expect.poll(()=>page.evaluate(()=>window.circle.state.tasks.items['task-response'].status)).toBe('completed');
  if(reducedMotion==='no-preference'){
    await page.waitForFunction(()=>window.taskResponseDone);const frames=await page.evaluate(()=>window.taskResponse),visible=frames.filter(f=>f.connected);
    assert.ok(visible.some(f=>f.opacity>0&&f.opacity<1),'task words visibly fade');
    assert.ok(visible.every(f=>f.decoration==='none'&&f.color==='rgb(241, 239, 232)'),'no strike or color change');
    assert.ok(visible.every(f=>Math.abs(f.row-f.before)<0.5),'row holds its space through the response');
    assert.ok(frames.find(f=>!f.connected).t<650,'task leaves after the response without a three-second dwell');
    assert.ok(visible.some(f=>f.fillDuration.startsWith('0.3s')),'checkbox shares the response clock');
    const end=await box.locator('.os-app-window').evaluate(el=>({height:el.getBoundingClientRect().height,page:el.querySelector('.os-app-page.current').getBoundingClientRect().height}));assert.ok(Math.abs(end.height-end.page)<0.5);
  }
  await expect(row).toHaveCount(0);
  await box.getByRole('button',{name:'Record',exact:true}).click();const undo=box.getByRole('button',{name:'Undo task: Bring a book',exact:true});await expect(undo).toBeVisible();await undo.click();
  await expect.poll(()=>page.evaluate(()=>window.circle.state.tasks.items['task-response'].status)).toBe('open');
  await box.getByRole('button',{name:'Back',exact:true}).click();await expect(box).not.toHaveClass(/os-app-flip/);await expect(box.getByRole('textbox',{name:'Edit task: Bring a book',exact:true})).toBeVisible();
  await expect.poll(()=>box.locator('.os-app-window').evaluate(el=>Math.abs(el.getBoundingClientRect().height-el.querySelector('.os-app-page.current').getBoundingClientRect().height))).toBeLessThan(0.5);
  await page.reload();await ready(page);await openRoutineTool(page);await expect(box.getByRole('textbox',{name:'Edit task: Bring a book',exact:true})).toBeVisible();
},{reducedMotion}));

test("Habit result fades in and out without overlapping words, including restored Undo", { timeout: 60_000 }, async () => isolated(390, async page => {
  await page.evaluate(() => window.circle.updateState(s => {
    const added = window.api.addHabitDefinition(s, "motion-check");
    return window.api.updateHabitDefinitionParts(added.state, added.id, { action: "Read a line", cue: "After breakfast", identity: "I am a reader" });
  }));
  await openRoutineTool(page);
  const row = page.locator(".os-repeated-habit").filter({ has: page.getByRole("textbox", { name: "Edit habit: Read a line", exact: true }) });
  const before = await row.evaluate(el => {
    const r = el.getBoundingClientRect(), text = el.querySelector(".os-mission-text-edit"), t = text.getBoundingClientRect(), s = getComputedStyle(text);
    // Schedule remains below the animated copy; measure the region that resizes.
    return { height: el.querySelector('.os-habit-copy-swap').getBoundingClientRect().height, x: t.x-r.x, y: t.y-r.y, size: s.fontSize, weight: s.fontWeight, line: s.lineHeight, spacing: s.letterSpacing };
  });
  const completedHeight = await row.locator('.os-habit-copy-swap').evaluate(el => parseFloat(getComputedStyle(el).minHeight));
  assert.ok(before.height > completedHeight, 'the original action and cue need more room than the completed result');
  await row.evaluate(el => {
    window.identityMotion = { frames: [], done: false };
    const observer = new MutationObserver(() => {
      if (!el.classList.contains("completed")) return;
      observer.disconnect();
      const start = performance.now(), copy = el.querySelector(".os-habit-identity-copy");
      const sample = () => {
        const s = getComputedStyle(copy), time = performance.now() - start;
        const outgoing = getComputedStyle(el.querySelector(".os-habit-action-copy")), fill = getComputedStyle(el.querySelector(".os-checkbox-liquid")), r = el.getBoundingClientRect(), t = copy.getBoundingClientRect(), old = el.querySelector(".os-mission-text-edit").getBoundingClientRect();
        const fade=copy.getAnimations().find(a=>'transitionProperty' in a&&a.transitionProperty==='opacity');
        const progress=typeof fade?.currentTime==='number'?Number(fade.currentTime)/300:null;
        window.identityMotion.frames.push({ time, progress, opacity: Number(s.opacity), easing:s.transitionTimingFunction, clip: s.clipPath, x: t.x-r.x, y: t.y-r.y, oldY: old.y-r.y, height: el.querySelector('.os-habit-copy-swap').getBoundingClientRect().height, size: s.fontSize, weight: s.fontWeight, line: s.lineHeight, spacing: s.letterSpacing, filter: s.filter, outgoing: Number(outgoing.opacity), outgoingFilter: outgoing.filter, duration: s.transitionDuration, delay: s.transitionDelay, color: s.color, fill: Math.min(1,Math.max(0,(110-parseFloat(fill.clipPath.split(' ')[1]))/120)), fillDuration: fill.transitionDuration });
        if (time < 1600) requestAnimationFrame(sample); else window.identityMotion.done = true;
      };
      sample();
    });
    observer.observe(el, { attributes: true, attributeFilter: ["class"] });
  });
  await row.getByRole("button", { name: "Mark done: Read a line", exact: true }).click();
  await page.waitForFunction(() => window.identityMotion.done);
  const frames = await page.evaluate(() => window.identityMotion.frames);
  console.log("Actual identity animation frames", JSON.stringify(frames));
  assert.ok(frames.some(f => f.time < 300 && f.opacity > 0 && f.opacity < 1 && f.duration === '0.3s'), "result visibly fades in over 300ms");
  assert.ok(frames.every(f=>f.easing==='ease-in'),'fade-in uses the time-reverse of fade-out');
  assert.ok(frames.some(f=>f.progress>0.35&&f.progress<0.5&&f.opacity<f.progress-0.1),'fade-in no longer reaches readable opacity too early');
  assert.ok(frames.filter(f=>f.time>330).every(f=>f.opacity===1), "result is fully visible before the frame settles");
  assert.ok(frames.every(f=>f.outgoing===0&&f.clip==='none'), "old words leave cleanly, without overlap or an uncover mask");
  assert.ok(frames.every(f => Math.abs(f.x-before.x) < 0.5 && Math.abs(f.y-before.y) < 0.5 && Math.abs(f.oldY-before.y) < 0.5), "the entire text block retains its anchor, including its parent");
  assert.ok(frames.every(f => f.size === before.size && f.weight === before.weight && f.line === before.line && f.spacing === before.spacing), "both faces retain identical font metrics");
  assert.ok(frames.every(f => f.filter === "none" && f.outgoingFilter === "none"), "no blur hides the dissolve");
  assert.ok(frames.filter(f => f.time < 280).every(f => Math.abs(f.height-before.height) < 0.5), "row holds its height through the response");
  assert.ok(frames.some(f => f.time > 400 && f.time < 750 && f.height > completedHeight + 0.5 && f.height < before.height - 0.5), "excess space settles only after the words change");
  assert.ok(frames.some(f => f.time > 750 && f.time < 850 && f.height > completedHeight + 0.01), "the visible copy continues settling near the end of its 600ms duration");
  assert.ok(frames.some(f => f.time > 70 && f.time < 230 && f.fill > 0 && f.fill < 0.95 && f.fillDuration.startsWith("0.3s")), "Orange visibly grows inside the rim over 300ms");
  const last = frames.at(-1); assert.equal(last.opacity, 1); assert.ok(Math.abs(last.height-completedHeight) < 0.5);
  assert.equal(last.color, "rgb(241, 239, 232)");
  const verifyReturn=async()=>{
    await row.evaluate(el=>{window.habitReturn=[];window.habitReturnDone=false;const observer=new MutationObserver(()=>{if(el.classList.contains('completed'))return;observer.disconnect();const start=performance.now();const sample=()=>{const face=el.querySelector('.os-habit-identity-copy'),result=getComputedStyle(face),action=getComputedStyle(el.querySelector('.os-habit-action-copy')),copy=el.querySelector('.os-habit-copy-swap'),fade=face.getAnimations().find(a=>'transitionProperty' in a&&a.transitionProperty==='opacity');window.habitReturn.push({t:performance.now()-start,progress:typeof fade?.currentTime==='number'?Number(fade.currentTime)/300:null,result:Number(result.opacity),easing:result.transitionTimingFunction,action:Number(action.opacity),height:copy.getBoundingClientRect().height,immediate:copy.classList.contains('is-immediate'),returning:copy.classList.contains('is-returning')});if(performance.now()-start<1200)requestAnimationFrame(sample);else window.habitReturnDone=true;};sample();});observer.observe(el,{attributes:true,attributeFilter:['class']});});
    await row.getByRole('button',{name:'Undo: Read a line',exact:true}).click();await page.waitForFunction(()=>window.habitReturnDone);
    const returning=await page.evaluate(()=>window.habitReturn);
    assert.ok(returning.some(f=>f.t<300&&f.result>0&&f.result<1),'result visibly fades out on uncheck');
    assert.ok(returning.every(f=>f.easing==='ease-out'),'Task-style fade-out keeps its curve');
    const pairs=frames.filter(f=>f.progress>0.1&&f.progress<0.9).map(f=>({incoming:f,outgoing:returning.filter(r=>r.progress!==null).sort((a,b)=>Math.abs(a.progress-(1-f.progress))-Math.abs(b.progress-(1-f.progress)))[0]})).filter(pair=>pair.outgoing&&Math.abs(pair.outgoing.progress-(1-pair.incoming.progress))<0.04);
    assert.ok(pairs.length>=3&&pairs.every(pair=>Math.abs(pair.incoming.opacity-pair.outgoing.result)<0.12),'measured fade curves match when played in reverse');
    assert.ok(returning.filter(f=>f.t<280).every(f=>f.action===0&&Math.abs(f.height-completedHeight)<0.5),'original words and copy geometry wait through the response');
    assert.ok(returning.every(f=>f.result===0||f.action===0),'word faces never overlap');
    assert.ok(returning.every(f=>!f.immediate),'restoration suppression does not swallow deliberate Undo');
    assert.ok(returning.some(f=>f.t>750&&f.t<850&&f.returning),'return state covers the full response and height settle with minified CSS time units');
    assert.equal(returning.at(-1).result,0);assert.equal(returning.at(-1).action,1);assert.ok(Math.abs(returning.at(-1).height-before.height)<0.5);
    await expect(row.locator('.os-habit-copy-swap')).not.toHaveClass(/is-returning/);
  };
  await verifyReturn();
  await row.getByRole('button',{name:'Mark done: Read a line',exact:true}).click();await expect(row.getByRole('button',{name:'Edit habit behind: I am a reader',exact:true})).toHaveCSS('opacity','1');
  await page.reload();await ready(page);await openRoutineTool(page);
  await expect(row.locator('.os-habit-copy-swap')).toHaveClass(/is-immediate/);
  await expect(row.getByRole('button',{name:'Edit habit behind: I am a reader',exact:true})).toHaveCSS('opacity','1');
  await verifyReturn();
}, { reducedMotion: "no-preference" }));

test("Routine shares Task typography and retains unchanged Habit words on check-off", { timeout:60_000 }, async()=>isolated(390,async page=>{
  await page.evaluate(()=>window.circle.updateState(s=>{
    for(const [id,action,cue,identity] of [["type-plain","Read a line","",""],["type-identity","Walk outside","After breakfast","I notice the world"]]){
      const a=window.api.addHabitDefinition(s,id);s=window.api.updateHabitDefinitionParts(a.state,a.id,{action,cue,identity});
    }return s;
  }));
  await openRoutineTool(page);const box=page.locator(".os-habit-session");
  await createRoutineItem(page, "Task", "Bring a book");
  const metrics=await box.evaluate(el=>{
    const style=e=>{const s=getComputedStyle(e);return {size:s.fontSize,weight:s.fontWeight,line:s.lineHeight};};
    return {heads:[style(el.querySelector("#habit-session-title")),style(el.querySelector("#task-session-title"))],texts:[...el.querySelectorAll(".os-mission-text-edit:not(.os-habit-cue-edit),.os-habit-identity-copy")].map(style),align:[...el.querySelectorAll(".os-extra-mission")].map(row=>{const t=row.querySelector(".os-mission-text-edit"),c=row.querySelector(".os-row-tick"),r=t.getBoundingClientRect(),b=c.getBoundingClientRect();return Math.abs(r.top+parseFloat(getComputedStyle(t).lineHeight)/2-(b.top+b.height/2));})};
  });
  assert.deepEqual(metrics.heads[0],metrics.heads[1]);assert.ok(metrics.texts.every(s=>s.size==="18px"&&s.weight==="700"&&s.line==="23.4px"));assert.ok(metrics.align.every(n=>n<0.5));
  for (const list of [".os-repeated-habits", ".os-one-time-tasks"]) await expect(box.locator(list)).toHaveCSS("row-gap", "8px");
  const row=box.locator(".os-repeated-habit").first();
  await row.evaluate(el=>{window.pulse=[];const observer=new MutationObserver(()=>{if(!el.classList.contains("completed"))return;observer.disconnect();const start=performance.now();const sample=()=>{const s=getComputedStyle(el.querySelector(".os-habit-action-copy"));window.pulse.push({time:performance.now()-start,opacity:Number(s.opacity)});if(performance.now()-start<1600)requestAnimationFrame(sample);};sample();});observer.observe(el,{attributes:true,attributeFilter:["class"]});});
  await row.getByRole("button",{name:"Mark done: Read a line",exact:true}).click();await page.waitForTimeout(1750);
  const pulse=await page.evaluate(()=>window.pulse);assert.ok(pulse.every(f=>f.opacity===1),'unchanged words stay sharp without pulsing');
},{reducedMotion:"no-preference"}));

test("Routine Record uses local slow resize through the full App-back lifecycle",{timeout:60_000},async()=>isolated(390,async page=>{
  await page.evaluate(()=>window.circle.updateState(s=>{
    const a=window.api,added=a.addHabitDefinition(s,"record-motion");s=a.updateHabitDefinition(added.state,added.id,"A recorded walk");let day=a.getDateKey();
    for(let i=0;i<12;i++){day=a.previousDateKey(day);s=a.toggleHabitForDay(s,added.id,day);}return s;
  }));
  await openRoutineTool(page);await page.waitForTimeout(2000);const box=page.locator(".os-habit-session"),frame=box.locator(".os-app-window");
  const before=await frame.evaluate(el=>el.getBoundingClientRect().height);
  await box.evaluate(el=>{window.recordResize=[];window.recordResizeDone=false;const observer=new MutationObserver(()=>{if(!el.classList.contains('os-app-flip-resizing'))return;observer.disconnect();const frame=el.querySelector('.os-app-window'),start=performance.now();const sample=()=>{window.recordResize.push({height:frame.getBoundingClientRect().height,duration:getComputedStyle(frame).transitionDuration,running:frame.getAnimations().some(a=>a.playState==='running'&&a.effect.getTiming().duration===600)});if(performance.now()-start<1100)requestAnimationFrame(sample);else window.recordResizeDone=true;};sample();});observer.observe(el,{attributes:true,attributeFilter:['class']});});
  await box.getByRole("button",{name:"Record",exact:true}).click();
  await page.waitForFunction(()=>window.recordResizeDone);
  const middle=await page.evaluate(before=>window.recordResize.find(f=>f.running&&f.height>before),before);
  assert.ok(middle,'Record visibly grows during its 600ms transition');
  assert.equal(middle.duration,'0.6s');
  await expect(box).not.toHaveClass(/os-app-flip/);const end=await frame.evaluate(el=>({height:el.getBoundingClientRect().height,page:el.querySelector('.os-app-page.current').getBoundingClientRect().height}));console.log('Record resize',JSON.stringify({before,middle,end}));assert.ok(end.height>middle.height);
  await expect(box.getByRole("button",{name:"History",exact:true})).toHaveCount(0);await box.getByRole("button",{name:"Back",exact:true}).click();await expect(box.getByRole("button",{name:"Add to Routine",exact:true})).toBeVisible();
},{reducedMotion:"no-preference"}));

for (const reducedMotion of ["no-preference", "reduce"]) {
  test(`Routine controls press and release with ${reducedMotion} motion`, { timeout: 60_000 }, async () => isolated(390, async page => {
    await page.evaluate(() => window.circle.updateState(s => {
      const added = window.api.addHabitDefinition(s, "press-check");
      return window.api.updateHabitDefinitionParts(added.state, added.id, { action: "Read a line", identity: "I am a reader" });
    }));
    await openRoutineTool(page);
    const box = page.locator(".os-habit-session"), create = box.getByRole("button", { name: "Add to Routine", exact: true });
    await logSettled(box);
    const tick = box.getByRole("button", { name: "Mark done: Read a line", exact: true });
    const scale = locator => locator.evaluate(el => new DOMMatrix(getComputedStyle(el.querySelector('.os-checkbox-face')).transform).m11);
    const geometry = () => box.locator(".os-app-window").evaluate(el => el.getBoundingClientRect().height);
    const frameHeight = await geometry();
    for(const name of ["Back", "Record"]) await expect(box.getByRole("button",{name,exact:true})).toHaveCSS("font-weight","700");
    await expect(create).toHaveCSS("height", "44px");
    await expect(create).toHaveCSS("color", "rgb(227, 107, 55)");
    const material = await tick.evaluate(el => {
      const rim = getComputedStyle(el.querySelector('.os-checkbox-face')), frame = getComputedStyle(el.closest(".os-habit-session"));
      return { border: rim.borderTopColor, filter: rim.backdropFilter, frame: frame.backdropFilter };
    });
    assert.equal(material.border, "rgb(227, 107, 55)");
    assert.equal(material.filter, "blur(8px) saturate(1.2)");
    assert.equal(material.frame, "blur(12px) saturate(1.2)");
    assert.match(await tick.locator('.os-checkbox-face').evaluate(el=>getComputedStyle(el).boxShadow), /rgba\(227, 107, 55, 0\.12\) 0px 3px 9px/);
    const rect = await create.boundingBox();
    await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2);
    await page.mouse.down();
    await page.mouse.move(1, 1); await page.mouse.up();
    await expect(page.getByRole("dialog", { name: "Add to routine" })).toHaveCount(0);
    const hit = await tick.boundingBox();
    await page.mouse.move(hit.x + hit.width / 2, hit.y + hit.height / 2);
    await page.mouse.down();
    await expect.poll(() => scale(tick)).toBe(reducedMotion === "reduce" ? 1 : 0.86);
    const held = await tick.boundingBox();
    assert.equal(held.width, 44); assert.equal(held.height, 44);
    assert.ok(Math.abs(await geometry() - frameHeight) < 0.5, "pressing does not move the frame");
    await page.mouse.move(1, 1); await page.mouse.up();
    await expect.poll(() => scale(tick)).toBe(1);
    await expect(tick).toHaveAttribute("aria-pressed", "false");
    await tick.click();
    const undo = box.getByRole("button", { name: "Undo: Read a line", exact: true });
    await expect(undo).toHaveAttribute("aria-pressed", "true");
    await expect(undo.locator('.os-checkbox-mark')).toHaveCSS('opacity','1');
    const layers = await undo.evaluate(el => {
      const rim = getComputedStyle(el.querySelector('.os-checkbox-face')), fill = getComputedStyle(el.querySelector('.os-checkbox-liquid'));
      return { rim: parseFloat(rim.width), fill: parseFloat(fill.width), border: rim.borderColor, color: fill.backgroundColor, sheen: fill.backgroundImage };
    });
    assert.equal((layers.rim - layers.fill) / 2, 3, "Orange stops 3px inside the glass boundary");
    assert.equal(layers.color, "rgb(227, 107, 55)"); assert.equal(layers.border, layers.color);
    assert.match(layers.sheen, /radial-gradient/);
    if (reducedMotion === "reduce") await box.screenshot({ path: "outputs/routine-controls-glass-checked.png" });
    await expect.poll(() => scale(undo)).toBe(1);
    if (reducedMotion === "reduce") {
      const identity = box.getByRole("button", { name: "Edit habit behind: I am a reader", exact: true });
      await expect(identity).toHaveCSS("opacity", "1");
      assert.equal(await identity.evaluate(el => new DOMMatrix(getComputedStyle(el).transform).m42), 0);
    }
    await expect(undo).toHaveAttribute("aria-busy", "false"); await undo.click();
    await expect(tick).toHaveAttribute("aria-pressed", "false");
    await create.focus(); await page.keyboard.press("Space");
    await expect(page.getByRole("dialog", { name: "Add to routine" }).getByRole("button", { name: "Close" })).toBeFocused();
  }, { reducedMotion }));
}

for (const reducedMotion of ["no-preference", "reduce"]) {
  test(`Routine additions stagger new rows and grow smoothly with ${reducedMotion} motion`, { timeout: 90_000 }, async () => isolated(390, async page => {
    await page.evaluate(() => window.circle.updateState(s => {
      for (let i = 0; i < 7; i++) {
        const added = window.api.addHabitDefinition(s, `growth-${i}`);
        s = window.api.updateHabitDefinitionParts(added.state, added.id, { action: `Read a page ${i}`, cue: "After breakfast", identity: "I am a reader" });
      }
      return s;
    }));
    await openRoutineTool(page);
    await page.waitForTimeout(1900);
    const box = page.locator(".os-habit-session");
    const spacing = await box.evaluate(el => {
      const rows = [...el.querySelectorAll(".os-repeated-habit")];
      return { gap: rows[1].getBoundingClientRect().top - rows[0].getBoundingClientRect().bottom, borders: rows.map(row => getComputedStyle(row).borderBottomWidth), tasks: getComputedStyle(el.querySelector(".os-one-time-tasks")).gap };
    });
    assert.equal(spacing.gap, 8); assert.equal(spacing.tasks, "8px");
    assert.ok(spacing.borders.every(border => border === "0px"), "spacing replaces the dividers");
    await box.evaluate(el => {
      window.routineGrowth = [];
      const animate = Element.prototype.animate;
      Element.prototype.animate = function(keyframes, options) {
        if (!this.matches(".os-routine-open .os-app-window")) return animate.call(this, keyframes, options);
        const previous = window.routineGrowth.at(-1);
        const call = { keyframes, options, interrupted: Boolean(previous?.cancelRunning), before: previous?.cancelHeight, frames: [] };
        window.routineGrowth.push(call);
        const animation = animate.call(this, keyframes, options), start = performance.now();
        const cancel = animation.cancel.bind(animation);
        animation.cancel = () => {
          call.cancelHeight = this.getBoundingClientRect().height;
          call.cancelRunning = animation.playState === "running";
          cancel();
        };
        const sample = () => {
          const frame = this.getBoundingClientRect(), heading = el.querySelector("#habit-session-title").getBoundingClientRect();
          call.frames.push({ time: performance.now() - start, height: frame.height, page: this.querySelector('.os-app-page.current').getBoundingClientRect().height, anchor: heading.top - frame.top });
          if (animation.playState === "running") requestAnimationFrame(sample);
        };
        sample(); return animation;
      };
      window.newRowMotion = [];
      const observer = new MutationObserver(() => {
        for (const row of el.querySelectorAll(".is-new")) {
          if (window.newRowMotion.some(record => record.row === row)) continue;
          const record = { row, frames: [], timing: row.getAnimations().map(a => a.effect.getTiming()) };
          window.newRowMotion.push(record);
          const start = performance.now();
          const sample = () => {
            record.frames.push({ time: performance.now() - start, opacity: Number(getComputedStyle(row).opacity) });
            if (performance.now() - start < 750 && row.isConnected) requestAnimationFrame(sample);
          };
          sample();
        }
      });
      observer.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    });
    await createRoutineItem(page, "Habit", "A new daily walk");
    // Ensure the next action really interrupts growth even on a slow test host.
    await box.locator('.os-app-window').evaluate(el=>{for(const animation of el.getAnimations())if(animation.effect instanceof KeyframeEffect&&animation.effect.getKeyframes().some(k=>k.height))animation.playbackRate=0.1;});
    // Add another kind of row while the edge is still moving.
    await createRoutineItem(page, "Task", "Bring a book");
    await page.waitForTimeout(2600);
    const result = await page.evaluate(() => ({ calls: window.routineGrowth, rows: window.newRowMotion.map(({ frames, timing }) => ({ frames, timing })) }));
    console.log("Routine growth and row motion", JSON.stringify(result));
    assert.equal(result.rows.length, 2);
    if (reducedMotion === "reduce") {
      assert.equal(result.calls.length, 0, "reduced motion bypasses JavaScript height animation");
      assert.ok(result.rows.every(row => row.frames.every(frame => frame.opacity === 1)), "new rows are immediately readable");
    } else {
      assert.ok(result.calls.length >= 2, "both additions use the existing growth engine");
      for (const call of result.calls) {
        assert.equal(call.options.duration, 600);
        assert.equal(call.options.easing.replace(/(?<![\d])0\./g, "."), "cubic-bezier(.42, 0, .28, 1)");
        const from = parseFloat(call.keyframes[0].height);
        if (call.interrupted) assert.ok(Math.abs(from - call.before) < 1, "interrupted growth starts at the visible edge");
        assert.ok(call.frames.every(frame => Math.abs(frame.anchor - call.frames[0].anchor) < 1), "heading stays anchored during growth");
        if (call.frames.at(-1).time >= 600) assert.ok(call.frames.some(frame => Math.abs(frame.height-frame.page)>1), "actual intermediate heights are rendered");
      }
      assert.ok(result.calls.some(call => call.interrupted), "rapid additions exercise retargeting");
      const finalGrowth = result.calls.at(-1);
      assert.ok(Math.abs(finalGrowth.frames.at(-1).height - finalGrowth.frames.at(-1).page) < 1, "growth finishes at the live content height without a final snap");
      for (const row of result.rows) {
        assert.ok(row.timing.some(timing => timing.delay === 100 && timing.duration === 500));
        assert.ok(row.frames.some(frame => frame.time < 70 && frame.opacity === 0));
        assert.ok(row.frames.some(frame => frame.opacity > 0 && frame.opacity < 1));
        assert.equal(row.frames.at(-1).opacity, 1);
      }
    }
    await page.reload(); await ready(page);
    await expect(box.getByRole("textbox", { name: "Edit habit: A new daily walk", exact: true })).toHaveValue("A new daily walk");
    await expect(box.getByRole("textbox", { name: "Edit task: Bring a book", exact: true })).toHaveValue("Bring a book");
    await expect(box.locator(".is-new")).toHaveCount(0);
  }, { reducedMotion }));
}

for (const reducedMotion of ["no-preference", "reduce"]) {
  test(`Routine small growth and shrink use the full timeline while typing follows directly with ${reducedMotion} motion`, { timeout: 90_000 }, async () => isolated(390, async page => {
    const count = n => page.evaluate(n => window.circle.updateState(s => {
      let next = { ...s, habits: { ...s.habits, definitions: {}, completions: {} } };
      for (let i=0; i<n; i++) {
        const added = window.api.addHabitDefinition(next, `small-${i}`);
        next = window.api.updateHabitDefinitionParts(added.state, added.id, { action: `Read a page ${i}`, cue: "After breakfast", identity: "" });
      }
      return next;
    }), n);
    await count(4); await openRoutineTool(page); await page.waitForTimeout(2100);
    const frame = page.locator(".os-habit-session .os-app-window");
    await page.setViewportSize({ width:390, height:600 });
    await page.waitForTimeout(2100);
    const natural = await frame.evaluate(el => el.getBoundingClientRect().height);
    // Put a real structural addition just above the shared minimum, rather
    // than testing only large lists where every delta already exceeded 40px.
    await page.setViewportSize({ width:390, height:Math.ceil(natural + 182 - 20) });
    await page.waitForTimeout(2100); await count(3); await page.waitForTimeout(2100);
    await frame.evaluate(el => {
      window.smallGrowth = [];
      const animate = Element.prototype.animate;
      Element.prototype.animate = function(keyframes, options) {
        const animation = animate.call(this, keyframes, options);
        if (this !== el) return animation;
        const start = performance.now(), call = { keyframes, duration:options.duration, frames:[] };
        window.smallGrowth.push(call);
        const sample = () => {
          const r = el.getBoundingClientRect(), heading = el.querySelector("#habit-session-title").getBoundingClientRect();
          call.frames.push({ time:performance.now()-start, height:r.height, anchor:heading.top-r.top });
          if (animation.playState === "running") requestAnimationFrame(sample);
        };
        sample(); return animation;
      };
    });
    await count(4); await page.waitForTimeout(2100);
    await count(3); await page.waitForTimeout(2100);
    const calls = await page.evaluate(() => window.smallGrowth);
    console.log("Small structural height timelines", JSON.stringify(calls.map(call => ({ from:call.keyframes[0].height, to:call.keyframes[1].height, duration:call.duration, samples:call.frames.length, middle:call.frames.find(f => f.time>=900), end:call.frames.at(-1) }))));
    if (reducedMotion === "reduce") assert.equal(calls.length, 0);
    else {
      assert.equal(calls.length, 2, "small expansion and reduction both animate");
      for (const [i,call] of calls.entries()) {
        const from=parseFloat(call.keyframes[0].height), to=parseFloat(call.keyframes[1].height);
        assert.ok(Math.abs(to-from)>1 && Math.abs(to-from)<40, "exercise the former instant path");
        assert.equal(Math.sign(to-from), i===0 ? 1 : -1);
        assert.equal(call.duration,600);
        assert.ok(call.frames.some(f => f.time>150 && f.time<450 && f.height>Math.min(from,to)+0.5 && f.height<Math.max(from,to)-0.5));
        assert.ok(call.frames.every(f => Math.abs(f.anchor-call.frames[0].anchor)<0.5));
        assert.ok(Math.abs(call.frames.at(-1).height-to)<0.5);
      }
    }
    const field=page.getByRole("textbox",{name:"Edit habit: Read a page 0",exact:true});
    await field.focus(); await page.waitForTimeout(2100);
    await page.evaluate(() => { window.smallGrowth=[]; });
    await field.fill("Read and reflect on a little of the world around me each morning. ".repeat(3));
    await page.waitForTimeout(250);
    assert.equal(await page.evaluate(() => window.smallGrowth.length),0,"actual typing bypasses decorative frame motion");
    const typing=await frame.evaluate(el => ({ frame:el.getBoundingClientRect().height, page:el.querySelector(".os-app-page.current").getBoundingClientRect().height }));
    assert.ok(Math.abs(typing.frame-typing.page)<0.5,"frame follows the caret immediately");
  }, { reducedMotion }));
}

for (const [width, reducedMotion] of [[360, "reduce"], [390, "no-preference"]]) {
  test(`Habit completion hides empty fields and reveals identity without another tap at ${width}px`, { timeout: 120_000 }, async () => isolated(width, async page => {
    await page.evaluate(() => window.circle.updateState(s => {
      for (const [id, action, cue, identity] of [
        ["name-only", "Read ten pages", "", ""],
        ["with-cue", "Walk outside", "After breakfast", ""],
        ["with-identity", "Draw a line", "", "I am creative"],
        ["all-fields", "Read a page", "Before bed", "I am a reader"],
        ["undo-early", "Stretch gently", "", "I move each day"],
      ]) {
        const added = window.api.addHabitDefinition(s, id);
        s = window.api.updateHabitDefinitionParts(added.state, id, { action, cue, identity });
      }
      return s;
    }));
    await openRoutineTool(page);
    const box = page.locator(".os-habit-session");
    for (const action of ["Read ten pages", "Walk outside"]) {
      const row = box.locator(".os-repeated-habit").filter({ has: page.getByRole("textbox", { name: `Edit habit: ${action}`, exact: true }) });
      const field = row.getByRole("textbox", { name: `Edit habit: ${action}`, exact: true }), original = await field.elementHandle();
      const geometry = await field.evaluate(el => { const r = el.closest("article").getBoundingClientRect(), t = el.getBoundingClientRect(), s = getComputedStyle(el); return { x: t.x-r.x, y: t.y-r.y, size: s.fontSize, weight: s.fontWeight }; });
      await row.getByRole("button", { name: `Mark done: ${action}`, exact: true }).click();
      await expect(row).toHaveClass(/completed/); await expect(row).not.toHaveClass(/is-editing/);
      await expect(row.locator(".os-habit-identity-edit")).toBeHidden();
      if (action === "Read ten pages") await expect(row.locator(".os-habit-cue-edit")).toBeHidden();
      else await expect(row.locator(".os-habit-cue-edit")).toHaveValue("After breakfast");
      assert.equal(await field.evaluate((el, prior) => el === prior, original), true, "unchanged words retain their original element");
      const after = await field.evaluate(el => { const r = el.closest("article").getBoundingClientRect(), t = el.getBoundingClientRect(), s = getComputedStyle(el); return { x: t.x-r.x, y: t.y-r.y, size: s.fontSize, weight: s.fontWeight }; });
      assert.deepEqual(after, geometry, "unchanged words keep their position and font");
      await expect(row.locator(".os-habit-action-copy")).toHaveCSS("opacity", "1");
      await expect(field).toHaveCSS("color", "rgb(241, 239, 232)");
      await expect(row.locator(".os-habit-identity-copy")).toHaveCount(0);
      await expect(row.getByRole("textbox", { name: `Edit habit: ${action}`, exact: true })).toHaveCSS("text-decoration-line", "none");
    }
    for (const [action, identity] of [["Draw a line", "I am creative"], ["Read a page", "I am a reader"]]) {
      const row = box.locator(".os-repeated-habit").filter({ has: page.getByRole("textbox", { name: `Edit habit: ${action}`, exact: true }) });
      const field = row.getByRole("textbox", { name: `Edit habit: ${action}`, exact: true });
      await field.focus();
      await row.getByRole("button", { name: `Mark done: ${action}`, exact: true }).click();
      const copy = row.getByRole("button", { name: `Edit habit behind: ${identity}`, exact: true });
      await expect(copy).toHaveCSS("opacity", "1", { timeout: 8_000 });
      await expect(copy).toHaveCSS("clip-path", "none");
      await expect.poll(() => copy.evaluate(el => new DOMMatrix(getComputedStyle(el).transform).m42)).toBe(0);
      const timing = await copy.evaluate(el => getComputedStyle(el).transitionDuration);
      if (reducedMotion === "reduce") assert.ok(timing.split(",").every(value => parseFloat(value) <= 0.001));
      else assert.equal(timing, "0.3s");
      await copy.click(); await expect(row.locator(".os-habit-identity-edit")).toBeFocused();
      await row.getByRole("button", { name: `Undo: ${action}`, exact: true }).click();
      await expect(row.locator(".os-habit-copy-swap")).not.toHaveClass(/show-identity/);
    }
    const early = box.locator(".os-repeated-habit").filter({ has: page.getByRole("textbox", { name: "Edit habit: Stretch gently", exact: true }) });
    await early.getByRole("button", { name: "Mark done: Stretch gently", exact: true }).click();
    await expect(early.getByRole("button", { name: "Undo: Stretch gently", exact: true })).toHaveAttribute("aria-busy", "false");
    await early.getByRole("button", { name: "Undo: Stretch gently", exact: true }).click();
    await box.getByRole("button", { name: "Mark done: Draw a line", exact: true }).click();
    await page.waitForTimeout(4_200);
    await expect(early.locator(".os-habit-copy-swap")).not.toHaveClass(/show-identity/);
    await expect.poll(() => page.evaluate(async () => (await window.api.loadCircleState(window.api.getAccountScope())).habits.completions[window.api.getDateKey() + ":name-only"]?.completed)).toBe(true);
    await page.reload(); await ready(page);
    await expect(box.getByRole("button", { name: "Undo: Read ten pages", exact: true })).toBeVisible();
    const restoredIdentity = box.getByRole("button", { name: "Edit habit behind: I am creative", exact: true });
    await expect(restoredIdentity).toHaveCSS("opacity", "1");
    await expect(restoredIdentity).toHaveCSS("clip-path", "none");
    await expect(restoredIdentity.locator("..")).toHaveClass(/is-immediate/);
    for (const emptyCue of await box.locator('.os-repeated-habit.completed .os-habit-cue-edit[data-empty="true"]').all()) await expect(emptyCue).toBeHidden();
    await box.screenshot({ path: `outputs/habit-completion-refined-${width}.png` });
  }, { reducedMotion }));
}

test("Routine full-page touch switching pauses hidden writing and removes Focus without deleting its value", { timeout: 90_000 }, async () => isolated(390, async (page, context) => {
  const writingFace = () => page.locator(".os-checkin-session .os-app-page.current").evaluate(el => el.firstElementChild.className);
  const writingIndex = await writingFace();
  await openRoutineTool(page);
  const box = page.locator(".os-habit-session"), touch = await context.newCDPSession(page);
  async function swipe(forward) {
    const rect = await box.boundingBox(), start = forward ? rect.x + rect.width - 20 : rect.x + 20;
    const y = rect.y + 85;
    await touch.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: start, y }] });
    for (let n = 1; n <= 6; n++) await touch.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: start + (forward ? -1 : 1) * n * 30, y }] });
    await touch.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  }
  await swipe(true); await expect(box.locator(".os-app-page.current .os-protocol-home")).toBeVisible(); await logSettled(box);
  await swipe(false); await expect(box.locator(".os-app-page.current .os-routine-body")).toBeVisible(); await logSettled(box);
  await page.clock.fastForward(31_000);
  assert.equal(await writingFace(), writingIndex);
  await box.getByRole("button", { name: "Record", exact: true }).click(); await logSettled(box);
  await expect(box.locator(".os-routine-focus")).toHaveCount(0);
  await expect(box.getByRole("textbox", { name: "Routine identity", exact: true })).toHaveCount(0);
  await touch.detach();
}, { clock: true }));

for (const [width, height] of [[360, 667], [390, 844]]) {
  test(`Routine redesign keeps editing, completion, Protocol and reload at ${width}px`, { timeout: 120_000 }, async () => isolated(width, async (page, context) => {
    await openRoutineTool(page);
    const box = page.locator(".os-habit-session");
    const metrics = await box.locator(".os-page-layout").evaluate(el => {
      const s = getComputedStyle(el), buttons = [...el.querySelectorAll(".os-page-header button")];
      const textTops = buttons.map(button => { const range = document.createRange(); range.selectNodeContents(button); return range.getBoundingClientRect().top; });
      return { padding: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft], textTops };
    });
    assert.deepEqual(metrics.padding, ["24px", "24px", "24px", "24px"]);
    assert.ok(Math.abs(metrics.textTops[0] - metrics.textTops[1]) < 0.5, "Header words align");
    await expect(box.getByRole("button", { name: "Add to Routine", exact: true })).toHaveCSS("height", "44px");
    await expect(box.getByRole("button", { name: "Add to Routine", exact: true })).toHaveCSS("font-size", "16px");
    await expect(page.locator(".os-nav")).toBeHidden();
    for (const name of ["Habits", "Tasks"]) {
      const heading = box.getByRole("heading", { name, exact: true });
      await expect(heading).toHaveCSS("font-size", "28px");
      await expect(heading).toHaveCSS("font-weight", "700");
      await expect(heading).toHaveCSS("text-transform", "none");
      await expect(heading).toHaveCSS("color", "rgb(241, 239, 232)");
    }
    await createRoutineItem(page, "Habit", "Read ten pages", "After breakfast");
    await createRoutineItem(page, "Task", "Update my CV");
    const focused = box.getByRole("textbox", { name: "Edit task: Update my CV", exact: true });
    await focused.focus();
    await expect(focused).toBeFocused();
    const editorStyle = await focused.evaluate(el => { const s = getComputedStyle(el); return { background: s.backgroundColor, border: s.borderWidth, outline: s.outlineStyle, shadow: s.boxShadow }; });
    assert.deepEqual(editorStyle, { background: "rgba(0, 0, 0, 0)", border: "0px", outline: "none", shadow: "none" });
    await focused.blur();
    await box.getByRole("button", { name: "Mark done: Read ten pages", exact: true }).click();
    const done = box.getByRole("button", { name: "Undo: Read ten pages", exact: true });
    await expect(done).toHaveAttribute("aria-pressed", "true");
    await expect(done.locator('.os-checkbox-mark')).toHaveCSS('opacity','1');
    await expect(done.locator('.os-checkbox-liquid')).toHaveCSS('background-color','rgb(227, 107, 55)');
    await expect(done.locator('.os-checkbox-face')).toHaveCSS('width','28px');
    const hit = await done.boundingBox();
    assert.ok(hit.width >= 44 && hit.height >= 44);
    await expect(done).toHaveAttribute("aria-busy", "false");
    await done.click();
    await expect(box.getByRole("button", { name: "Mark done: Read ten pages", exact: true })).toBeVisible();
    await box.getByRole("button", { name: "Complete task: Update my CV", exact: true }).click();
    await expect.poll(() => page.evaluate(() => Object.values(window.circle.state.tasks.items).find(t => t.text === "Update my CV")?.status)).toBe("completed");
    await box.getByRole("button", { name: "Record", exact: true }).click();
    await expect(box).not.toHaveClass(/os-app-flip/);
    await expect(box.getByRole("button", { name: "Undo task: Update my CV", exact: true })).toBeVisible();
    await box.getByRole("button", { name: "Undo task: Update my CV", exact: true }).click();
    await box.getByRole("button", { name: "Back", exact: true }).click();
    await expect(box).not.toHaveClass(/os-app-flip/);
    await box.screenshot({ path: `outputs/routine-design-${width}.png` });
    const layout = await box.evaluate(el => ({ height: el.getBoundingClientRect().height, overflow: el.scrollWidth > el.clientWidth + 1,
      scrollers: [...el.querySelectorAll("*")].filter(n => ["auto", "scroll"].includes(getComputedStyle(n).overflowY) && n.scrollHeight > n.clientHeight + 1).length }));
    assert.equal(layout.overflow, false); assert.equal(layout.scrollers, 0); console.log("Routine design", width, layout);
    await box.getByRole("button", { name: "Back", exact: true }).click();
    await openRoutineTool(page, "Protocol");
    await box.getByRole("button", { name: "Start a phase", exact: true }).click();
    await expect(box.getByRole("button", { name: "Add one non-negotiable", exact: true })).toBeDisabled();
    await box.getByRole("button", { name: "Back", exact: true }).click();
    assert.equal(await page.evaluate(() => window.api.protocolPhaseRecords(window.circle.state).length), 0, "discarded draft creates no past phase");
    await box.getByRole("button", { name: "Start a phase", exact: true }).click();
    await box.getByRole("textbox", { name: "Protocol name", exact: true }).fill("Monk Mode");
    await expect(box.getByRole("group", { name: "How many days" }).getByRole("button")).toHaveCount(5);
    await box.getByRole("button", { name: "Add a non-negotiable", exact: true }).click();
    await box.locator(".os-protocol-block-edit").fill("Walk outside");
    await box.getByRole("button", { name: "Begin 7 days", exact: true }).click();
    await expect(box.getByRole("button", { name: "Completed today", exact: true })).toHaveCount(0);
    await box.getByRole("button", { name: "Keep: Walk outside", exact: true }).click();
    await expect(box.getByRole("button", { name: "Completed today", exact: true })).toBeVisible();
    await expect(box.getByRole("button", { name: "Completed today", exact: true })).toHaveCSS("border-radius","12px");
    await expect.poll(()=>box.getByRole("button", { name: "Completed today", exact: true }).evaluate(el=>el.getBoundingClientRect().height)).toBe(52);
    await logSettled(box);
    assert.deepEqual(await box.locator(".os-protocol-term-row .os-checkbox-face").evaluate(el => ({rim:el.getBoundingClientRect().width,fill:getComputedStyle(el.querySelector('.os-checkbox-liquid')).width,shape:getComputedStyle(el.querySelector('.os-checkbox-liquid')).borderRadius})),{rim:28,fill:"22px",shape:"50%"});
    await box.screenshot({ path: `outputs/protocol-design-${width}.png` });
    await context.setOffline(true);
    await box.getByRole("button", { name: "Completed today", exact: true }).click();
    await expect(box).toContainText("Day 1 of 7 kept");
    await expect.poll(() => page.evaluate(async () => Object.keys((await window.api.loadCircleState(window.api.getAccountScope())).protocol.seals).length)).toBe(1);
    await context.setOffline(false); await page.reload(); await ready(page);
    await expect(page.locator(".os-routine-open")).toBeVisible();
    await expect(box.getByRole("button", { name: "Completed today", exact: true })).toHaveCount(0);
    await box.getByRole("button", { name: "Phases", exact: true }).click();
    await expect(box.locator(".os-protocol-standing")).toHaveCount(0);
    await box.locator(".os-protocol-past-head").click();
    await expect(box.locator(".os-protocol-home")).not.toHaveClass(/os-app-flip/);
    await box.screenshot({ path: `outputs/phases-design-${width}.png` });
    await box.getByRole("button", { name: "Back", exact: true }).click();
    await expect(box.locator(".os-protocol-title-row")).toBeVisible();
    await expect(box.locator(".os-protocol")).not.toHaveClass(/os-app-flip/);
    await box.getByRole("button", { name: "Back", exact: true }).click();
    await expect(page.locator(".os-today-previews")).toBeVisible();
    await openRoutineTool(page);
    await page.goBack();
    await expect(page.locator(".os-today-previews")).toBeVisible();
  }, { height, reducedMotion: width === 390 ? "no-preference" : "reduce" }));
}

for (const width of [360, 390]) test(`Bundled Chapters stay retired after reload at ${width}px`, { timeout: 90_000 }, () => isolated(width, async page => {
  await page.evaluate(async () => {
    const api = window.api;
    const scope = api.getAccountScope();
    const state = api.createEmptyState();
    const definition = api.publishedChapters.find(chapter => chapter.id === "day-one" && chapter.version === 3);
    const run = { ...api.createChapterRun(definition), status: "in-progress" };
    state.chapters.runs[run.runId] = run;
    localStorage.setItem(api.accountStorageKey(scope, "circle-os-pinned-door"), "week-review");
    await api.saveCircleState(scope, state);
  });
  await page.reload();
  await ready(page);
  await expect(page.locator(".os-splash, .os-checkin-session[aria-label='Check-in chapter']")).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => Object.keys(window.circle.state.chapters.runs))).toEqual([]);
  await openRoutineTool(page, "Protocol");
  await expect(page.getByRole("button", { name: "Start a phase" })).toBeVisible();
  await page.evaluate(() => window.navigate("/os?launch-fixture=1"));
  await expect(page).toHaveURL(/\/os\/home$/);
  await page.evaluate(() => window.navigate("/os/mirror"));
  await ready(page);
  await expect(page.getByRole("region", { name: "Quests", exact: true })).toHaveCount(0);
  await page.getByRole("button", { name: "Set up", exact: true }).first().click();
  await expect(page.getByRole("textbox", { name: /^Edit / }).first()).toBeVisible();
}));

async function installSyncFixture(page) {
  await page.evaluate(()=>{
    window.syncSave=async(body,entryId=null)=>{
      const a=window.api,scope=a.getAccountScope(),state=await a.loadWritingState(scope),entry=state.entries[entryId],at=new Date().toISOString();
      const draft={id:crypto.randomUUID(),entryId:entry?.id||crypto.randomUUID(),kind:"note",source:null,
        startedAt:entry?.startedAt||at,attribution:a.writingAttribution(at,"Asia/Bangkok"),
        baseVersionId:entry?.currentVersionId||null,baseGeneration:entry?.generation||0,content:{title:"",body,tags:[]}};
      await a.commitWritingOperation(scope,{owner:state.owner,at,operationId:crypto.randomUUID(),type:"write-draft",draft,expectedDraftVersion:0});
      const command={owner:state.owner,at,operationId:crypto.randomUUID(),type:"save",draft:{...draft,version:1}};
      window.lastSyncCommand=command;
      return a.commitWritingOperation(scope,command);
    };
    // Synthetic receipt only. No authenticated transport is enabled by this test.
    window.syncReceipt=change=>({owner:change.owner,operationId:change.operationId,entryId:change.entryId,
      fingerprint:change.fingerprint,generation:change.generation,receiptId:crypto.randomUUID(),serverVersion:change.sequence});
  });
}

for(const width of [360,390])test(`durable writing sync queue survives offline edits, old acknowledgements and reload at ${width}px`,{timeout:90_000},async()=>isolated(width,async(page,context)=>{
  await installSyncFixture(page);await context.setOffline(true);
  const saved=await page.evaluate(()=>window.syncSave("First synthetic saved words"));
  const first=await page.evaluate(async()=>Object.values((await window.api.loadWritingSyncState(window.api.getAccountScope())).pending)[0]);
  await page.evaluate(entryId=>window.syncSave("Newer synthetic saved words",entryId),saved.receipt.entryId);
  const snapshot=await page.evaluate(async()=>JSON.stringify(await window.api.loadWritingState(window.api.getAccountScope())));
  await page.evaluate(async change=>{
    const a=window.api,scope=a.getAccountScope(),receipt=window.syncReceipt(change);
    window.lastSyncAck=receipt;
    const before=await a.loadWritingSyncState(scope);
    await a.acknowledgeWritingSync(scope,[receipt]);
    await a.acknowledgeWritingSync(scope,[receipt]);
    const after=await a.loadWritingSyncState(scope);
    if(Object.keys(before.pending).length!==2||Object.keys(after.pending).length!==1)throw Error("An older ack retired the newer save");
  },first);
  assert.equal(await page.evaluate(async()=>JSON.stringify(await window.api.loadWritingState(window.api.getAccountScope()))),snapshot);
  await context.setOffline(false);await page.reload();await ready(page);
  const stored=await page.evaluate(async()=>({writing:await window.api.loadWritingState(window.api.getAccountScope()),sync:await window.api.loadWritingSyncState(window.api.getAccountScope())}));
  assert.equal(Object.keys(stored.sync.pending).length,1);assert.equal(Object.keys(stored.sync.acknowledgements).length,1);
  assert.equal(stored.writing.entries[saved.receipt.entryId].versions.at(-1).content.body,"Newer synthetic saved words");
  assert.equal(JSON.stringify(stored.sync).includes("synthetic saved words"),false);
  await context.setOffline(true);
  await page.getByRole("button",{name:"History",exact:true}).first().click();
  await logSettled(page.locator(".os-note-page"));
  await page.locator(".os-note-page").getByRole("button",{name:/^Untitled/}).click();
  await logSettled(page.locator(".os-note-page"));
  await expect(page.locator(".os-note-page").getByRole("textbox",{name:"Write a note",exact:true})).toHaveValue("Newer synthetic saved words");
  await context.setOffline(false);
},{height:width===360?667:844,reducedMotion:width===390?"no-preference":"reduce"}));

test("durable writing sync transaction failures retain the draft and retry atomically",{timeout:90_000},async()=>isolated(390,async page=>{
  await installSyncFixture(page);
  const result=await page.evaluate(async()=>{
    const a=window.api,scope=a.getAccountScope(),nativePut=IDBObjectStore.prototype.put;
    let failure="sync-v1";
    IDBObjectStore.prototype.put=function(value,key){if(key===failure&&Object.keys(value.pending||{}).length)throw new DOMException("Synthetic quota failure","QuotaExceededError");return nativePut.call(this,value,key);};
    try { await window.syncSave("Recover this synthetic draft");throw Error("Expected failure"); }
    catch(error){if(!error.message.includes("Synthetic quota failure"))throw error;}
    finally{IDBObjectStore.prototype.put=nativePut;}
    const before=await a.loadWritingState(scope),queue=await a.loadWritingSyncState(scope);
    const draft=Object.values(before.drafts)[0];
    if(Object.keys(before.entries).length||Object.keys(queue.pending).length||draft.status!=="active")throw Error("Partial transaction survived");
    const command=window.lastSyncCommand;
    // Failure of the other write must leave the same recovered draft too.
    failure="records";IDBObjectStore.prototype.put=function(value,key){if(key===failure)throw new DOMException("Synthetic quota failure","QuotaExceededError");return nativePut.call(this,value,key);};
    try {await a.commitWritingOperation(scope,command);throw Error("Expected failure");}
    catch(error){if(!error.message.includes("Synthetic quota failure"))throw error;}
    finally{IDBObjectStore.prototype.put=nativePut;}
    const afterFailure=await a.loadWritingState(scope);
    if(JSON.stringify(before)!==JSON.stringify(afterFailure))throw Error("Failed save changed writing");
    // Both put requests may succeed before the transaction itself is aborted.
    IDBObjectStore.prototype.put=function(value,key){const request=nativePut.call(this,value,key);if(key==="sync-v1")request.addEventListener("success",()=>this.transaction.abort(),{once:true});return request;};
    let aborted=false;
    try {await a.commitWritingOperation(scope,command);}
    catch{aborted=true;}
    finally{IDBObjectStore.prototype.put=nativePut;}
    if(!aborted||JSON.stringify(before)!==JSON.stringify(await a.loadWritingState(scope))||Object.keys((await a.loadWritingSyncState(scope)).pending).length)throw Error("Request success was mistaken for transaction commit");
    await a.commitWritingOperation(scope,command);await a.commitWritingOperation(scope,command);
    const accepted=await a.loadWritingSyncState(scope),change=Object.values(accepted.pending)[0],receipt=window.syncReceipt(change);
    failure="sync-v1";IDBObjectStore.prototype.put=function(value,key){if(key===failure)throw new DOMException("Synthetic quota failure","QuotaExceededError");return nativePut.call(this,value,key);};
    try {await a.acknowledgeWritingSync(scope,[receipt]);throw Error("Expected failure");}
    catch(error){if(!error.message.includes("Synthetic quota failure"))throw error;}
    finally{IDBObjectStore.prototype.put=nativePut;}
    const failedAck=await a.loadWritingSyncState(scope);
    if(JSON.stringify(accepted)!==JSON.stringify(failedAck))throw Error("Failed ack retired pending work");
    await a.acknowledgeWritingSync(scope,[receipt]);
    return {before,accepted,final:await a.loadWritingSyncState(scope),writing:await a.loadWritingState(scope)};
  });
  assert.equal(Object.keys(result.accepted.pending).length,1);
  assert.equal(Object.keys(result.final.pending).length,0);
  assert.equal(Object.keys(result.final.acknowledgements).length,1);
  assert.equal(Object.values(result.writing.entries)[0].versions.length,1);
}));

test("durable writing sync rejects account-switched and logged-out acknowledgements",{timeout:90_000},async()=>isolated(390,async page=>{
  await installSyncFixture(page);await page.evaluate(()=>window.syncSave("Account A words"));
  const result=await page.evaluate(async()=>{
    const a=window.api,scope=a.getAccountScope(),queue=await a.loadWritingSyncState(scope),receipt=window.syncReceipt(Object.values(queue.pending)[0]);
    let rejected=0;
    for(const target of ["synthetic-sync-b",null]){
      const current=a.getAccountScope(),nativeGet=IDBObjectStore.prototype.get;
      IDBObjectStore.prototype.get=function(key){const request=nativeGet.call(this,key);if(key==="sync-v1")request.addEventListener("success",()=>a.activateAccountScope(target),{once:true});return request;};
      try {await a.acknowledgeWritingSync(current,[receipt]);}
      catch{rejected++;}
      finally{IDBObjectStore.prototype.get=nativeGet;}
      if(target){const other=await a.loadWritingSyncState(a.getAccountScope());if(Object.keys(other.pending).length||Object.keys(other.acknowledgements).length)throw Error("Cross-account sync data");}
      a.activateAccountScope("synthetic-writer-a");
    }
    const active=a.getAccountScope();
    try{await a.acknowledgeWritingSync(scope,[receipt]);}catch{rejected++;}
    const before=JSON.stringify(await a.loadWritingSyncState(active));
    try{await a.acknowledgeWritingSync(active,[{...receipt,owner:"account:synthetic-sync-b"}]);}catch{rejected++;}
    const after=await a.loadWritingSyncState(active);
    if(before!==JSON.stringify(after))throw Error("Rejected acknowledgement changed queue");
    return {rejected,after};
  });
  assert.equal(result.rejected,4);assert.equal(Object.keys(result.after.pending).length,1);assert.equal(Object.keys(result.after.acknowledgements).length,0);
}));

test("durable writing sync serializes competing same-account tabs",{timeout:90_000},async()=>isolated(390,async(page,context)=>{
  await installSyncFixture(page);
  const other=await context.newPage();await open(other);await other.evaluate(()=>window.api.mount());await ready(other);await installSyncFixture(other);
  await Promise.all([page.evaluate(()=>window.syncSave("First tab words")),other.evaluate(()=>window.syncSave("Second tab words"))]);
  const before=await page.evaluate(async()=>window.api.loadWritingSyncState(window.api.getAccountScope()));
  const changes=Object.values(before.pending).sort((a,b)=>a.sequence-b.sequence);
  assert.equal(changes.length,2);assert.deepEqual(changes.map(c=>c.sequence),[1,2]);
  await Promise.all([page.evaluate(change=>window.api.acknowledgeWritingSync(window.api.getAccountScope(),[window.syncReceipt(change)]),changes[0]),other.evaluate(()=>window.syncSave("Third tab change"))]);
  const stored=await other.evaluate(async()=>({writing:await window.api.loadWritingState(window.api.getAccountScope()),sync:await window.api.loadWritingSyncState(window.api.getAccountScope())}));
  assert.equal(Object.keys(stored.writing.entries).length,3);assert.equal(Object.keys(stored.sync.pending).length,2);assert.equal(Object.keys(stored.sync.acknowledgements).length,1);
  await other.close();
}));

async function seedLogHistory(page) {
  await page.evaluate(()=>window.circle.updateState(s=>{
    const a=window.api,at="2020-01-02T10:00:00Z";
    for(const key of ["2020-01-01","2026-01-01"]){s=a.ensureDay(s,key);s.days[key]={...s.days[key],title:key==="2020-01-01"?"Old market day":"",timeBlocks:[
      {id:key+"-late",start:"05:30",end:"06:00",activity:"",note:"Legacy midnight moment",createdAt:at},
      {id:key+"-early",start:"08:15",end:"09:00",activity:"Saved walk",title:"Saved walk",moments:["A small saved moment"],note:"",createdAt:at},
    ]};}
    s=a.ensureDay(s,"2021-01-01");
    for(let n=1;n<=18;n++){const key=`2025-01-${String(n).padStart(2,"0")}`;s=a.ensureDay(s,key);s.days[key].title="Synthetic recorded day "+n;}
    return s;
  }));
  if(!await page.locator(".os-log-open").isVisible()) await page.getByRole("button",{name:"Log",exact:true}).click();
  await expect.poll(()=>page.evaluate(()=>window.circle.state.days["2020-01-01"]?.timeBlocks.length)).toBe(2);
  await expect.poll(()=>page.evaluate(async()=>Boolean((await window.api.loadCircleState(window.api.getAccountScope()))?.days?.["2020-01-01"]))).toBe(true);
}
async function logSettled(box) {
  await expect(box).not.toHaveClass(/os-app-flip/);
  await expect(box.locator('.os-app-flip')).toHaveCount(0);
  await box.evaluate(async el=>{for(let i=0;i<3;i++){await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));await Promise.all(el.getAnimations({subtree:true}).map(animation=>animation.finished.catch(()=>{})));}});
}
for(const [width,height]of[[360,667],[390,844]])test(`Log history reads all recorded days without writing at ${width}px`,{timeout:90_000},async()=>isolated(width,async(page)=>{
  await seedLogHistory(page);const box=page.locator(".os-log-session");await box.scrollIntoViewIfNeeded();
  const before=await page.evaluate(()=>JSON.stringify({days:window.circle.state.days,queue:window.circle.state.outbox,evidence:window.circle.state.evidence}));
  const todayTitle=box.getByRole("textbox",{name:"What this day is called",exact:true});
  await box.getByRole("button",{name:/^(Log|History)$/,exact:true}).click();await logSettled(box);
  const list=box.getByLabel("Recorded Log days");await expect(list.locator("button")).toHaveCount(20);
  await expect.poll(()=>box.evaluate(el=>{const page=el.querySelector(".os-page-layout"),header=page.querySelector(".os-page-header-left"),heading=page.querySelector(".os-page-heading");return heading.getBoundingClientRect().top-header.getBoundingClientRect().bottom;})).toBe(24);
  await expect(list.locator("button").first()).toContainText("2026-01-01");await expect(list).not.toContainText("2021-01-01");
  const old=list.getByRole("button",{name:"Old market day 2020-01-01",exact:true});await old.scrollIntoViewIfNeeded();
  const touch=await old.boundingBox();assert.ok(touch.width>=44&&touch.height>=44);
  await old.click();await logSettled(box);await expect(box.getByRole("heading",{name:"Old market day",exact:true})).toBeVisible();
  const timeline=box.getByLabel("Log for 2020-01-01");await expect(timeline.locator("article")).toHaveCount(2);
  await expect(timeline.locator("article").first()).toContainText("08:15");await expect(timeline).toContainText("05:30");await expect(timeline).toContainText("Legacy midnight moment");await expect(timeline).toContainText("A small saved moment");
  await expect(box.locator("input,textarea,form")).toHaveCount(0);await expect(box.getByRole("button",{name:"Now",exact:true})).toHaveCount(0);await expect(timeline).not.toContainText("Wake up");
  await box.evaluate(el=>el.dispatchEvent(new WheelEvent("wheel",{deltaX:500,deltaY:0,bubbles:true,cancelable:true})));await expect(timeline).toBeVisible();
  const metrics=await box.evaluate(el=>({width:el.getBoundingClientRect().width,scrollWidth:el.scrollWidth,scrollers:[...el.querySelectorAll("*")].filter(node=>["auto","scroll"].includes(getComputedStyle(node).overflowY)&&node.scrollHeight>node.clientHeight+1).length}));assert.ok(metrics.scrollWidth<=metrics.width+1);assert.equal(metrics.scrollers,0);
  await box.screenshot({path:`outputs/log-history-day-${width}.png`});
  await box.getByRole("button",{name:"History",exact:true}).click();await logSettled(box);await expect(list.locator("button")).toHaveCount(20);
  await list.getByRole("button",{name:"Synthetic recorded day 18 2025-01-18",exact:true}).click();await logSettled(box);await expect(box).toContainText("No activities recorded.");
  await box.getByRole("button",{name:"History",exact:true}).click();await logSettled(box);
  assert.equal(await page.evaluate(()=>JSON.stringify({days:window.circle.state.days,queue:window.circle.state.outbox,evidence:window.circle.state.evidence})),before,"browsing changes no records or queue");
  await box.getByRole("button",{name:/^(Log|History)$/,exact:true}).click();await logSettled(box);await expect(todayTitle).toBeVisible();await expect(box.getByRole("button",{name:"History",exact:true})).toBeVisible();
  await page.reload();await ready(page);await box.getByRole("button",{name:/^(Log|History)$/,exact:true}).click();await logSettled(box);await expect(list.locator("button")).toHaveCount(20);
  await box.getByRole("button",{name:/^(Log|History)$/,exact:true}).click();await logSettled(box);await box.locator(".os-timeline article .os-add-moment").first().click();await expect(box.getByRole("textbox",{name:/Main activity at/})).toBeVisible();
},{height,reducedMotion:width===390?"no-preference":"reduce"}));

test("Log history is empty for another account and reads offline after reload",{timeout:90_000},async()=>isolated(390,async(page,context)=>{
  await seedLogHistory(page);const box=page.locator(".os-log-session");await box.getByRole("button",{name:/^(Log|History)$/,exact:true}).click();await logSettled(box);
  await box.getByLabel("Recorded Log days").getByRole("button",{name:"Old market day 2020-01-01",exact:true}).click();await expect(box).toContainText("Legacy midnight moment");
  await page.evaluate(async()=>{const scope=window.api.activateAccountScope("synthetic-log-b");await window.api.saveCircleState(scope,window.api.fixture());});await expect.poll(()=>page.evaluate(()=>window.writing?.owner)).toBe("account:synthetic-log-b");
  await expect(box).not.toContainText("Old market day");await box.getByRole("button",{name:/^(Log|History)$/,exact:true}).click();await expect(box).toContainText("No past days recorded yet.");
  await expect(box.getByLabel("Recorded Log days").locator("button")).toHaveCount(0);
  await page.evaluate(()=>window.api.activateAccountScope("synthetic-writer-a"));await expect.poll(()=>page.evaluate(()=>window.writing?.owner)).toBe("account:synthetic-writer-a");
  // Reload through the local harness, then take the browser offline to read.
  await page.reload();await ready(page);await context.setOffline(true);
  await box.getByRole("button",{name:/^(Log|History)$/,exact:true}).click();await expect(box.getByLabel("Recorded Log days").locator("button")).toHaveCount(20);
  await box.getByLabel("Recorded Log days").getByRole("button",{name:"Old market day 2020-01-01",exact:true}).click();await expect(box).toContainText("Saved walk");
  await context.setOffline(false);
}));

test("Log history grows for long days, resizes and returns to the existing Week Page",{timeout:90_000},async()=>isolated(360,async page=>{
  await seedLogHistory(page);
  await page.evaluate(()=>window.circle.updateState(s=>({...s,days:{...s.days,"2026-01-01":{...s.days["2026-01-01"],timeBlocks:Array.from({length:24},(_,index)=>({id:"long-"+index,start:String((index+6)%24).padStart(2,"0")+":00",end:String((index+7)%24).padStart(2,"0")+":00",activity:"A saved activity with enough words to wrap comfortably on a phone "+index,note:"",moments:["A saved moment "+index],createdAt:"2026-01-02T10:00:00Z"}))}}})));
  if(!await page.locator(".os-log-open").isVisible()) await page.getByRole("button",{name:"Log",exact:true}).click();
  const box=page.locator(".os-log-session");await box.getByRole("button",{name:/^(Log|History)$/,exact:true}).focus();await page.keyboard.press("Enter");await logSettled(box);
  await box.getByLabel("Recorded Log days").getByRole("button",{name:"Thursday 2026-01-01",exact:true}).tap();await logSettled(box);
  const timeline=box.getByLabel("Log for 2026-01-01");await expect(timeline.locator("article")).toHaveCount(24);await timeline.locator("article").last().scrollIntoViewIfNeeded();await expect(timeline.locator("article").last()).toContainText("A saved moment 23");
  for(const width of [360,390]){await page.setViewportSize({width,height:667});await logSettled(box);const metrics=await box.evaluate(el=>({height:el.getBoundingClientRect().height,width:el.getBoundingClientRect().width,scrollWidth:el.scrollWidth,scrollers:[...el.querySelectorAll("*")].filter(node=>["auto","scroll"].includes(getComputedStyle(node).overflowY)&&node.scrollHeight>node.clientHeight+1).length}));assert.ok(metrics.height>480);assert.equal(metrics.scrollers,0);assert.ok(metrics.scrollWidth<=metrics.width+1);console.log("Log long day",width,JSON.stringify(metrics));}
  await box.getByRole("button",{name:"History",exact:true}).click();await logSettled(box);await box.getByRole("button",{name:/^(Log|History)$/,exact:true}).click();await logSettled(box);
  await box.evaluate(el=>el.dispatchEvent(new WheelEvent("wheel",{deltaX:500,deltaY:0,bubbles:true,cancelable:true})));await expect(box.locator(".os-log-week")).toBeVisible();
}));

async function openPastLog(page) {
  await seedLogHistory(page);const box=page.locator(".os-log-session");await box.getByRole("button",{name:/^(Log|History)$/,exact:true}).click();await logSettled(box);
  await box.getByLabel("Recorded Log days").getByRole("button",{name:"Old market day 2020-01-01",exact:true}).click();await logSettled(box);return box;
}

async function openWeekHistory(page) {
  await page.evaluate(()=>window.circle.updateState(s=>window.api.normalizeState({...s,
    weeks:{...s.weeks,"2020-01-06":{weekKey:"2020-01-06",kept:false,fed:"mind",moved:"A saved small start",blocked:"Late nights",keep:"The morning walk",reviewedAt:"2020-01-12T14:00:00Z"}},
    goals:{items:{...s.goals.items,old:{id:"old",scope:"week",dateKey:"2020-01-06",text:"An old weekly goal",status:"done",createdAt:"2020-01-06T01:00:00Z"},unreviewed:{id:"unreviewed",scope:"week",dateKey:"2020-01-13",text:"An unreviewed goal",status:"open",createdAt:"2020-01-13T01:00:00Z"}},steps:{...s.goals.steps,oldstep:{id:"oldstep",goalId:"old",taskId:"oldtask",dateKey:"2020-01-07",createdAt:"2020-01-06T01:00:00Z"}}},
    tasks:{...s.tasks,items:{...s.tasks.items,oldtask:{id:"oldtask",text:"A saved linked step",status:"archived",createdAt:"2020-01-06T01:00:00Z",updatedAt:"2020-01-08T01:00:00Z"}}}
  })));
  await page.getByRole("button",{name:"Log",exact:true}).click();
  const box=page.locator(".os-log-session");await box.getByRole("button",{name:"Open Week",exact:true}).click();
  await expect(box.locator('.os-week-overview')).toBeVisible();await logSettled(box);
  await box.getByRole("button",{name:"History",exact:true}).click();await logSettled(box);
  await box.locator('.os-week-saved-weeks > summary').click();
  return box;
}
for(const [width,height] of [[360,667],[390,844]])test(`Week history reads saved goals and reviews without writes at ${width}px`,{timeout:90_000},async()=>isolated(width,async(page)=>{
  const box=await openWeekHistory(page),list=box.getByLabel("Recorded weeks");
  await expect(list.locator("button")).toHaveCount(2);await expect(list.locator("button").first()).toHaveText("Week of 2020-01-13");
  const before=await page.evaluate(()=>JSON.stringify({goals:window.circle.state.goals,tasks:window.circle.state.tasks,weeks:window.circle.state.weeks,chapters:window.circle.state.chapters,protocol:window.circle.state.protocol,outbox:window.circle.state.outbox,evidence:window.circle.state.evidence}));
  const older=list.getByRole("button",{name:"Week of 2020-01-06",exact:true});const hit=await older.boundingBox();assert.ok(hit.width>=44&&hit.height>=44);
  await older.focus();await page.keyboard.press("Enter");await logSettled(box);
  const detail=box.getByLabel("Saved week 2020-01-06");await expect(detail).toContainText("An old weekly goal");await expect(detail).toContainText("A saved linked step");await expect(detail).toContainText("Archived");await expect(detail).toContainText("2020-01-07");await expect(detail).toContainText("A saved small start");await expect(detail.locator("time")).toHaveAttribute("datetime","2020-01-12T14:00:00Z");await expect(detail.locator("time")).toContainText("Jan 12, 2020");
  await expect(box.locator("input,textarea,form")).toHaveCount(0);
  await box.evaluate(el=>el.dispatchEvent(new WheelEvent("wheel",{deltaX:500,deltaY:0,bubbles:true,cancelable:true})));await expect(detail).toBeVisible();
  await box.screenshot({path:`outputs/week-history-${width}.png`});
  const metrics=await box.evaluate(el=>{const p=el.querySelector(".os-page-layout"),header=p.querySelector(".os-page-header-left"),heading=p.querySelector(".os-page-heading");return {gap:heading.getBoundingClientRect().top-header.getBoundingClientRect().bottom,width:el.getBoundingClientRect().width,scrollWidth:el.scrollWidth,scrollers:[...el.querySelectorAll("*")].filter(n=>["auto","scroll"].includes(getComputedStyle(n).overflowY)&&n.scrollHeight>n.clientHeight+1).length};});assert.equal(metrics.gap,24);assert.ok(metrics.scrollWidth<=metrics.width+1);assert.equal(metrics.scrollers,0);console.log("Week history metrics",width,metrics);
  await box.getByRole("button",{name:"History",exact:true}).tap();await logSettled(box);await box.locator('.os-week-saved-weeks > summary').click();await list.getByRole("button",{name:"Week of 2020-01-13",exact:true}).tap();await logSettled(box);await expect(box).toContainText("No review saved.");
  await expandWeekGoals(page);
  await box.getByRole("button",{name:"History",exact:true}).click();await logSettled(box);await box.getByRole("button",{name:"Week",exact:true}).click();await logSettled(box);await expect(box.getByRole("button",{name:"+ Add goal",exact:true})).toBeVisible();
  assert.equal(await page.evaluate(()=>JSON.stringify({goals:window.circle.state.goals,tasks:window.circle.state.tasks,weeks:window.circle.state.weeks,chapters:window.circle.state.chapters,protocol:window.circle.state.protocol,outbox:window.circle.state.outbox,evidence:window.circle.state.evidence})),before);
  await page.reload();await ready(page);await expect(box.getByRole("button",{name:"History",exact:true})).toBeVisible();await box.getByRole("button",{name:"History",exact:true}).click();await logSettled(box);await expect(list.locator("button")).toHaveCount(2);
},{height,reducedMotion:width===390?"no-preference":"reduce"}));

test("Week history closes on account switch and reads offline",{timeout:90_000},async()=>isolated(390,async(page,context)=>{
  const box=await openWeekHistory(page);await context.setOffline(true);await box.getByRole("button",{name:"Week of 2020-01-06",exact:true}).click();await expect(box).toContainText("A saved small start");await context.setOffline(false);
  await page.evaluate(async()=>{const scope=window.api.activateAccountScope("synthetic-week-b");await window.api.saveCircleState(scope,window.api.fixture());});await expect.poll(()=>page.evaluate(()=>window.writing?.owner)).toBe("account:synthetic-week-b");
  await expect(box).not.toContainText("An old weekly goal");await box.evaluate(el=>el.dispatchEvent(new WheelEvent("wheel",{deltaX:500,deltaY:0,bubbles:true,cancelable:true})));await expect(box.getByRole("button",{name:"History",exact:true})).toBeVisible();await logSettled(box);await box.getByRole("button",{name:"History",exact:true}).click();await logSettled(box);await expect(box).toContainText("No past weeks recorded yet.");
}));

test("Week history reaches long and incomplete records across resize",{timeout:90_000},async()=>isolated(360,async page=>{
  const box=await openWeekHistory(page);
  await page.evaluate(()=>window.circle.updateState(s=>{
    const goals={...s.goals,items:{...s.goals.items},steps:{...s.goals.steps}},weeks={...s.weeks};
    for(let i=1;i<=24;i++){const d=new Date(Date.UTC(2021,0,4+(i-1)*7)),key=d.toISOString().slice(0,10);weeks[key]={...weeks["2020-01-06"],weekKey:key};}
    for(let i=0;i<25;i++)goals.steps["missing-"+i]={id:"missing-"+i,goalId:"old",taskId:"unavailable-"+i,dateKey:"2020-01-08",createdAt:"2020-01-07T01:00:00Z"};
    return {...s,goals,weeks};
  }));
  const list=box.getByLabel("Recorded weeks");await expect(list.locator("button")).toHaveCount(26);await list.locator("button").last().scrollIntoViewIfNeeded();await list.locator("button").last().tap();await logSettled(box);
  await expect(box.getByText("Step unavailable",{exact:true})).toHaveCount(25);
  await box.locator('.os-week-history-goal > summary').first().click();
  for(const width of [360,390]){await page.setViewportSize({width,height:667});await logSettled(box);await box.getByLabel("Saved review").scrollIntoViewIfNeeded();const m=await box.evaluate(el=>({height:el.getBoundingClientRect().height,width:el.getBoundingClientRect().width,scrollWidth:el.scrollWidth,scrollers:[...el.querySelectorAll("*")].filter(n=>["auto","scroll"].includes(getComputedStyle(n).overflowY)&&n.scrollHeight>n.clientHeight+1).length}));assert.ok(m.height>480);assert.ok(m.scrollWidth<=m.width+1);assert.equal(m.scrollers,0);console.log("Long Week history",width,m);}
}));
for(const [width,height]of[[360,667],[390,844]])test(`Log corrections save, cancel and reload at ${width}px`,{timeout:90_000},async()=>isolated(width,async(page,context)=>{
  const box=await openPastLog(page),before=await page.evaluate(()=>JSON.stringify(window.circle.state.days));
  const entry=box.getByRole("button",{name:"Edit entry at 08:15",exact:true});await entry.click();await logSettled(box);
  await box.getByRole("textbox",{name:"Past activity",exact:true}).fill("Unaccepted words");await box.getByRole("button",{name:"Cancel",exact:true}).click();await logSettled(box);assert.equal(await page.evaluate(()=>JSON.stringify(window.circle.state.days)),before);
  await entry.click();await logSettled(box);await box.getByRole("textbox",{name:"Past activity",exact:true}).fill("A corrected saved walk");await box.getByRole("textbox",{name:"Past moments",exact:true}).fill("A corrected moment\nAnother moment");
  for(const name of ["Past activity","Past moments"]){const input=box.getByRole("textbox",{name,exact:true});await input.focus();await expect(input).toBeFocused();await expect(input).toHaveCSS("outline-style","none");const caret=await input.evaluate(el=>({color:getComputedStyle(el).caretColor,visibility:getComputedStyle(el).visibility}));assert.notEqual(caret.color,"transparent");assert.notEqual(caret.color,"rgba(0, 0, 0, 0)");assert.equal(caret.visibility,"visible");}
  await box.getByRole("button",{name:"Cancel",exact:true}).focus();await page.keyboard.press("Tab");await page.keyboard.press("Shift+Tab");await expect(box.getByRole("button",{name:"Cancel",exact:true})).toBeFocused();await expect(box.getByRole("button",{name:"Cancel",exact:true})).toHaveCSS("outline-style","solid");await box.getByRole("textbox",{name:"Past moments",exact:true}).focus();
  await box.screenshot({path:`outputs/log-correction-editor-${width}.png`});
  const earliest=Date.now();if(width===360)await context.setOffline(true);
  await box.getByRole("button",{name:"Save changes",exact:true}).click();await expect(box.locator("form")).toHaveCount(0);await logSettled(box);await expect(entry).toContainText("A corrected saved walk");await expect(entry).toContainText("Another moment");
  const saved=await page.evaluate(()=>window.circle.state.days["2020-01-01"]),receipt=Object.values(saved.logCorrections)[0];
  assert.equal(Object.keys(saved.logCorrections).length,1);assert.ok(Date.parse(receipt.correctedAt)>=earliest);assert.equal(receipt.before.activity,"Saved walk");assert.equal(receipt.after.activity,"A corrected saved walk");
  assert.equal(receipt.after.start,"08:15");assert.equal(receipt.after.end,"09:00");assert.equal(receipt.after.createdAt,"2020-01-02T10:00:00Z");
  const original=JSON.parse(before)["2020-01-01"];assert.deepEqual(saved.timeBlocks.find(b=>b.start==="05:30"),original.timeBlocks.find(b=>b.start==="05:30"));
  await expect.poll(()=>page.evaluate(async()=>Object.keys((await window.api.loadCircleState(window.api.getAccountScope())).days["2020-01-01"].logCorrections||{}).length)).toBe(1);
  if(width===360)await context.setOffline(false);await page.reload();await ready(page);
  await box.getByRole("button",{name:/^(Log|History)$/,exact:true}).click();await logSettled(box);await box.getByLabel("Recorded Log days").getByRole("button",{name:"Old market day 2020-01-01",exact:true}).click();await logSettled(box);await expect(entry).toContainText("A corrected saved walk");
  const unchanged=await page.evaluate(()=>JSON.stringify({day:window.circle.state.days["2020-01-01"],evidence:window.circle.state.evidence,outbox:window.circle.state.outbox}));
  await entry.click();await logSettled(box);await box.getByRole("button",{name:"Save changes",exact:true}).click();await expect(box.locator("form")).toHaveCount(0);await logSettled(box);
  assert.equal(await page.evaluate(()=>JSON.stringify({day:window.circle.state.days["2020-01-01"],evidence:window.circle.state.evidence,outbox:window.circle.state.outbox})),unchanged,"unchanged save is a no-op");
  await page.evaluate(()=>window.circle.updateState(s=>({...s,days:{...s.days,"2020-01-01":{...s.days["2020-01-01"],timeBlocks:s.days["2020-01-01"].timeBlocks.map(b=>b.start==="05:30"?{...b,note:"First legacy line\nSecond legacy line"}:b)}}})));
  const legacyBefore=await page.evaluate(()=>JSON.stringify(window.circle.state.days["2020-01-01"]));
  await box.getByRole("button",{name:"Edit entry at 05:30",exact:true}).click();await logSettled(box);await expect(box.getByRole("textbox",{name:"Past moments",exact:true})).toHaveValue("First legacy line\nSecond legacy line");
  await box.getByRole("button",{name:"Save changes",exact:true}).click();await expect(box.locator("form")).toHaveCount(0);await logSettled(box);assert.equal(await page.evaluate(()=>JSON.stringify(window.circle.state.days["2020-01-01"])),legacyBefore,"unchanged multiline legacy note retains its representation");
},{height,reducedMotion:width===390?"no-preference":"reduce"}));

test("Log corrections reject stale drafts and close on account changes",{timeout:90_000},async()=>isolated(390,async page=>{
  const box=await openPastLog(page),entry=box.getByRole("button",{name:"Edit entry at 08:15",exact:true});await entry.click();await logSettled(box);await box.getByRole("textbox",{name:"Past activity",exact:true}).fill("Stale local draft");
  await page.evaluate(()=>window.circle.updateState(s=>({...s,days:{...s.days,"2020-01-01":{...s.days["2020-01-01"],timeBlocks:s.days["2020-01-01"].timeBlocks.map(b=>b.start==="08:15"?{...b,activity:"A newer saved change",title:"A newer saved change",updatedAt:new Date().toISOString()}:b)}}})));
  await expect(box.getByRole("alert")).toContainText("This entry changed");await expect(box.getByRole("button",{name:"Save changes",exact:true})).toBeDisabled();
  await box.getByRole("button",{name:"Cancel",exact:true}).click();await logSettled(box);await expect(entry).toContainText("A newer saved change");assert.equal(await page.evaluate(()=>Object.keys(window.circle.state.days["2020-01-01"].logCorrections||{}).length),0);
  await entry.click();await logSettled(box);await box.getByRole("textbox",{name:"Past moments",exact:true}).fill("Only account A's unsaved draft");
  await page.evaluate(async()=>{const scope=window.api.activateAccountScope("synthetic-correction-b");await window.api.saveCircleState(scope,window.api.fixture());});await expect.poll(()=>page.evaluate(()=>window.writing?.owner)).toBe("account:synthetic-correction-b");
  await expect(box.getByRole("textbox",{name:"Past moments",exact:true})).toHaveCount(0);await expect(box).not.toContainText("A newer saved change");
  await page.evaluate(()=>window.api.activateAccountScope("synthetic-writer-a"));await expect.poll(()=>page.evaluate(()=>window.writing?.owner)).toBe("account:synthetic-writer-a");
  await box.getByRole("button",{name:/^(Log|History)$/,exact:true}).click();await logSettled(box);await box.getByLabel("Recorded Log days").getByRole("button",{name:"Old market day 2020-01-01",exact:true}).click();await logSettled(box);await expect(entry).toContainText("A newer saved change");await expect(box).not.toContainText("Only account A's unsaved draft");
}));

test("Log corrections keep clearing evidence through stale merge and reload",{timeout:90_000},async()=>isolated(360,async(page,context)=>{
  const box=await openPastLog(page),stale=await page.evaluate(()=>structuredClone(window.circle.state));await context.setOffline(true);
  for(const start of ["08:15","05:30"]){await box.getByRole("button",{name:`Edit entry at ${start}`,exact:true}).click();await logSettled(box);await box.getByRole("textbox",{name:"Past activity",exact:true}).fill("");await box.getByRole("textbox",{name:"Past moments",exact:true}).fill("");await box.getByRole("button",{name:"Save changes",exact:true}).click();await expect(box.locator("form")).toHaveCount(0);await logSettled(box);}
  await expect(box).toContainText("No activities recorded.");await expect(box.getByRole("button",{name:/Edit entry at/})).toHaveCount(0);
  await page.evaluate(stale=>window.circle.updateState(s=>window.api.mergeServerState(s,stale)),stale);await expect(box).toContainText("No activities recorded.");
  const cleared=await page.evaluate(()=>window.circle.state.days["2020-01-01"]);assert.equal(cleared.timeBlocks.length,0);assert.equal(Object.keys(cleared.logCorrections).length,2);assert.ok(Object.values(cleared.logCorrections).every(r=>r.after.updatedAt&&!r.after.activity&&!r.after.note&&r.after.moments.length===0));
  await expect.poll(()=>page.evaluate(async()=>Object.keys((await window.api.loadCircleState(window.api.getAccountScope())).days["2020-01-01"].logCorrections||{}).length)).toBe(2);
  await context.setOffline(false);await page.reload();await ready(page);await box.getByRole("button",{name:/^(Log|History)$/,exact:true}).click();await logSettled(box);await box.getByLabel("Recorded Log days").getByRole("button",{name:"Old market day 2020-01-01",exact:true}).click();await logSettled(box);await expect(box).toContainText("No activities recorded.");
}));

test("baseline legacy placeholder report is reproducible without touching owner data",{timeout:90_000},async()=>isolated(390,async page=>{
  const title=page.getByRole("textbox",{name:"Edit idle title",exact:true});await expect(title).toBeVisible();
  const placeholder=await title.getAttribute("placeholder");assert.ok(placeholder);
  await title.focus();await page.getByRole("textbox",{name:"Edit idle note",exact:true}).focus();
  await expect(title).toHaveValue(placeholder);
  await expect.poll(()=>page.evaluate(()=>window.circle.state.profile.profileCase.survey.answers.find(a=>a.questionId==="checkin-idle-title")?.answer)).toBe(placeholder);
},{account:false}));

const notePage=page=>page.locator(".os-writing-page.os-note-page");
for(const width of [390,320])test('Protocol clear all refill and shared editing at '+width,{timeout:120000},()=>isolated(width,async page=>{
  await openRoutineTool(page,'Protocol');const setup=page.locator('.os-protocol-setup');
  await expect(setup.locator('details')).toHaveCount(0);
  await expect(setup.getByRole('heading',{name:'Non-negotiable',exact:true})).toHaveCSS('font-size','22px');
  const measure=()=>setup.evaluate(el=>{const label=el.querySelector('section h2'),row=el.querySelector('section textarea'),last=el.querySelector('fieldset').lastElementChild,footer=el.querySelector('.os-page-footer');return {labelGap:row.getBoundingClientRect().top-label.getBoundingClientRect().bottom,footerGap:footer.getBoundingClientRect().top-last.getBoundingClientRect().bottom,height:el.getBoundingClientRect().height};});
  const empty=await measure();assert.equal(empty.labelGap,24);assert.ok(empty.footerGap<=25,JSON.stringify(empty));
  for(let i=1;i<=3;i++)await setup.getByRole('textbox',{name:'Non-negotiable '+i,exact:true}).fill('Term '+i);
  assert.ok((await measure()).height>empty.height+70,'content grows the box downward');
  for(let i=3;i>=1;i--){await setup.getByRole('textbox',{name:'Non-negotiable '+i,exact:true}).fill('');await setup.getByLabel('Protocol name',{exact:true}).click();}
  await expect(setup.getByRole('textbox',{name:/^Non-negotiable /})).toHaveCount(1);
  await setup.getByRole('textbox',{name:'Non-negotiable 1',exact:true}).fill('A fresh agreement');
  await setup.getByRole('button',{name:'Start',exact:true}).click();await expect(setup).toHaveCount(0);
  const tool=page.locator('.os-routine-open .os-protocol');await expect(tool.getByRole('button',{name:'Phases',exact:true})).toHaveCount(0);
  await tool.getByRole('button',{name:'Edit',exact:true}).click();await expect(setup).toBeVisible();
  await expect(setup.getByRole('heading',{name:'Negotiable',exact:true})).toHaveCSS('font-size','22px');
  await expect(setup.getByRole('group',{name:'How many days',exact:true})).toContainText('agreed on day one');
  await setup.getByLabel('Protocol name',{exact:true}).fill('Changed name');
  await setup.getByRole('textbox',{name:'Non-negotiable 1',exact:true}).fill('Tomorrow agreement');
  await setup.getByRole('button',{name:'Done',exact:true}).click();
  await expect(setup).toHaveCount(0);await expect(tool.getByText('Changed name',{exact:true})).toBeVisible();
  const terms=await page.evaluate(()=>{const s=window.circle.state,run=window.api.activeProtocolRun(s),day=window.circle.dateKey,next=new Date(day+'T12:00:00Z');next.setUTCDate(next.getUTCDate()+1);return [window.api.protocolTermsForDate(s,run,day).map(t=>t.text),window.api.protocolTermsForDate(s,run,next.toISOString().slice(0,10)).map(t=>t.text)];});
  assert.deepEqual(terms,[['A fresh agreement'],['Tomorrow agreement']]);
  console.log('Protocol content geometry',width,empty);await page.screenshot({path:'outputs/protocol-content-sized-'+width+'.png',fullPage:true});
},{feedback:true}));
for(const width of [390,320])test('Protocol direct setup and horizontal durations at '+width,{timeout:120000},()=>isolated(width,async page=>{
  await openRoutineTool(page,'Protocol');
  const setup=page.locator('.os-protocol-setup');await expect(setup).toBeVisible();
  const title=setup.getByRole('textbox',{name:'Protocol name',exact:true});
  await expect(title).toHaveAttribute('placeholder','Monk Mode');await expect(title).toHaveValue('');
  await expect(title).toHaveCSS('font-size','28px');await expect(title).toHaveCSS('font-weight','700');
  assert.equal(await title.evaluate(el=>getComputedStyle(el,'::placeholder').fontSize),'28px');
  assert.ok(await title.evaluate(el=>el===el.parentElement.firstElementChild));
  const layout=await title.evaluate(el=>{const page=el.closest('.os-page-layout'),header=page.querySelector('.os-page-header button'),group=page.querySelector('section');return{headerGap:el.getBoundingClientRect().top-header.getBoundingClientRect().bottom,sectionGap:group.getBoundingClientRect().top-page.querySelector('.os-protocol-setup-days').getBoundingClientRect().bottom,placeholder:getComputedStyle(el,'::placeholder').fontWeight};});
  console.log('Protocol setup geometry',width,layout);assert.equal(layout.headerGap,24);assert.equal(layout.sectionGap,24);assert.equal(layout.placeholder,'700');
  await expect(setup.locator('details')).toHaveCount(0);
  assert.equal(await page.evaluate(()=>Object.keys(window.circle.state.protocol.runs).length),0);
  const first=setup.getByRole('textbox',{name:'Non-negotiable 1',exact:true});
  await first.fill('Write one line');await expect(first).toBeFocused();
  await expect(first).toHaveCSS('font-size','18px');
  const inset=await first.evaluate(el=>el.getBoundingClientRect().left-el.closest('.os-page-layout').getBoundingClientRect().left);
  assert.equal(inset,24);
  await expect(setup.getByRole('textbox',{name:'Non-negotiable 2',exact:true})).toHaveValue('');
  await setup.getByLabel('Protocol name',{exact:true}).fill('Quiet mornings');
  const days=setup.getByRole('group',{name:'How many days',exact:true});
  const geometry=await days.evaluate(el=>{const s=getComputedStyle(el),buttons=[...el.querySelectorAll('button')],r=buttons.map(b=>b.getBoundingClientRect());return {wrap:s.flexWrap,scrollbar:s.scrollbarWidth,webkit:getComputedStyle(el,'::-webkit-scrollbar').display,overflow:el.scrollWidth>el.clientWidth,oneRow:r.every(b=>b.top===r[0].top),targets:r.every(b=>b.width>=44&&b.height>=44)};});
  assert.deepEqual(geometry,{wrap:'nowrap',scrollbar:'none',webkit:'none',overflow:true,oneRow:true,targets:true});
  await days.getByRole('button',{name:'21 days',exact:true}).click();
  await expect(days.getByRole('button',{name:'21 days',exact:true})).toHaveAttribute('aria-pressed','true');
  await setup.getByRole('button',{name:'Back',exact:true}).click();await openRoutineTool(page,'Protocol');
  await expect(first).toHaveValue('Write one line');await expect(setup.getByLabel('Protocol name',{exact:true})).toHaveValue('Quiet mornings');
  await page.reload();await ready(page);await openRoutineTool(page,'Protocol');
  await expect(first).toHaveValue('Write one line');
  if(width===390){
    await expect.poll(()=>page.evaluate(async()=>Object.values((await window.api.loadCircleState(window.api.getAccountScope())).protocol.runs)[0]?.days)).toBe(21);
    await page.evaluate(()=>{window.protocolPut=IDBObjectStore.prototype.put;window.protocolSet=Storage.prototype.setItem;IDBObjectStore.prototype.put=function(...args){if(this.name==='state')throw Error('Synthetic full storage');return window.protocolPut.apply(this,args);};Storage.prototype.setItem=function(key,...args){if(key.includes('circle-os-state-v2'))throw Error('Synthetic full storage');return window.protocolSet.call(this,key,...args);};});
    await setup.getByRole('button',{name:'Start',exact:true}).click();
    await expect(page.locator('.os-feedback-bar').getByRole('alert')).toContainText('Could not');await expect(first).toHaveValue('Write one line');
    await page.evaluate(()=>{IDBObjectStore.prototype.put=window.protocolPut;Storage.prototype.setItem=window.protocolSet;});await page.waitForTimeout(350);
  }
  await page.screenshot({path:'outputs/protocol-setup-'+width+'.png',fullPage:true});
  await setup.getByRole('button',{name:'Start',exact:true}).click();
  await expect(setup).toHaveCount(0);
  const runs=await page.evaluate(()=>Object.values(window.circle.state.protocol.runs));
  assert.equal(runs.length,1);assert.equal(runs[0].status,'active');assert.equal(runs[0].name,'Quiet mornings');assert.equal(runs[0].days,21);
  assert.equal(Object.values(runs[0].items).filter(item=>item.status==='active').length,1);
},{feedback:true}));
for(const width of [390,320])test('Routine two boxes and complete editor saves at '+width,{timeout:90000},()=>isolated(width,async page=>{
  await openRoutineTool(page);
  const overview=page.locator('.os-routine-overview');
  await expect(page.locator('.os-routine-two-box .os-habit-session')).toHaveCSS('border-radius','0px');
  await expect(page.locator('.os-routine-two-box .os-habit-session > .os-app-window')).toHaveCSS('border-radius','0px');
  assert.equal(await page.locator('.os-routine-two-box .os-habit-session').evaluate(el=>getComputedStyle(el,'::after').content),'none');
  for(const title of ['Habits','Tasks']) {
    await expect(overview.getByRole('heading',{name:title,exact:true})).toHaveCSS('font-size','28px');
    await expect(overview.getByRole('heading',{name:title,exact:true})).toHaveCSS('text-transform','none');
  }
  await expect(overview.getByText('No habits yet',{exact:true})).toBeVisible();
  await expect(overview.getByText('No tasks yet',{exact:true})).toBeVisible();
  await expect(overview.getByRole('button',{name:'Add to Routine',exact:true})).toHaveCount(1);
  await page.evaluate(()=>window.circle.updateState(s=>{
    const a=window.api;
    s=a.updateHabitDefinitionParts(a.addHabitDefinition(s,'slice4-habit').state,'slice4-habit',{action:'Read a page',cue:'After tea',identity:'A reader'});
    return a.updateTask(a.addTask(s,'slice4-task').state,'slice4-task','Call the library');
  }));
  await overview.getByRole('button',{name:'Read a page After tea',exact:true}).click();
  const editor=page.locator('.os-routine-item-editor');
  for(const control of [editor.getByLabel('Action',{exact:true}),editor.getByRole('button',{name:'Back',exact:true}),editor.getByRole('button',{name:'Save',exact:true}),editor.getByText('Details',{exact:true})]) {
    const rect=await control.boundingBox();assert.ok(rect.width>=44&&rect.height>=44,JSON.stringify(rect));
  }
  await editor.getByLabel('Action',{exact:true}).fill('Read two pages');
  await expect(editor.getByLabel('Action',{exact:true})).toHaveCSS('font-size','18px');
  await expect(editor.getByLabel('Action',{exact:true})).toHaveCSS('font-weight','700');
  const actionInset=await editor.getByLabel('Action',{exact:true}).evaluate(input=>input.getBoundingClientRect().left-input.closest('dialog').getBoundingClientRect().left);
  assert.ok(Math.abs(actionInset-25)<1);
  await editor.getByText('Details',{exact:true}).click();
  await editor.getByLabel('Cue',{exact:true}).fill('After breakfast');
  await expect(editor.getByLabel('Cue',{exact:true})).toHaveCSS('font-size','16px');
  await editor.getByLabel('Who this makes you',{exact:true}).fill('A careful reader');
  await editor.getByLabel('Repeat',{exact:true}).selectOption('daily');
  await editor.getByLabel('Number of days',{exact:true}).fill('5');
  await editor.getByRole('button',{name:'Back',exact:true}).click();
  await overview.getByRole('button',{name:'Read a page After tea',exact:true}).click();
  await expect(editor.getByLabel('Action',{exact:true})).toHaveValue('Read two pages');
  await editor.getByRole('button',{name:'Save',exact:true}).click();
  await expect(editor).toHaveCount(0);
  const habit=await page.evaluate(()=>window.circle.state.habits.definitions['slice4-habit']);
  assert.equal(habit.action,'Read two pages');assert.equal(habit.cue,'After breakfast');assert.equal(habit.identity,'A careful reader');assert.equal(habit.schedule.days,5);
  await overview.getByRole('button',{name:'Complete: Read two pages',exact:true}).click();
  await expect(overview.getByText('A careful reader',{exact:true})).toBeVisible();
  await page.waitForTimeout(350);
  await overview.getByRole('button',{name:'Undo: Read two pages',exact:true}).click();
  await expect(overview.getByRole('button',{name:'Complete: Read two pages',exact:true})).toHaveAttribute('aria-pressed','false');
  for(const control of [overview.getByRole('button',{name:'Read two pages After breakfast',exact:true}),overview.getByRole('button',{name:'Complete: Read two pages',exact:true}),overview.getByRole('button',{name:'Add to Routine',exact:true}),page.locator('.os-routine-tool-back button')]) {
    const rect=await control.boundingBox();assert.ok(rect.width>=44&&rect.height>=44,JSON.stringify(rect));
  }
  await overview.getByRole('button',{name:'Call the library',exact:true}).click();
  await editor.getByRole('button',{name:'Remove',exact:true}).click();
  await expect(editor).toHaveCount(0);
  assert.equal(await page.evaluate(()=>window.circle.state.tasks.items['slice4-task'].status),'archived');
  const metrics=await overview.evaluate(el=>[...el.querySelectorAll('.os-routine-group')].map(box=>{const r=box.getBoundingClientRect(),heading=box.previousElementSibling.getBoundingClientRect();return {padding:getComputedStyle(box).paddingLeft,gap:r.top-heading.bottom,width:r.width};}));
  assert.deepEqual(metrics.map(m=>m.padding),['24px','24px']);assert.deepEqual(metrics.map(m=>m.gap),[24,24]);
  console.log('Routine two boxes',width,metrics);
  await page.evaluate(()=>window.circle.updateState(s=>window.api.updateTask(window.api.addTask(s,'routine-long').state,'routine-long','Longword'.repeat(28))));
  await expect(overview.getByRole('button',{name:'Longword'.repeat(28),exact:true})).toBeVisible();
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.equal(await overview.evaluate(el=>[...el.querySelectorAll('*')].filter(node=>['auto','scroll'].includes(getComputedStyle(node).overflowY)&&node.scrollHeight>node.clientHeight+1).length),0);
  await overview.screenshot({path:'outputs/routine-two-boxes-'+width+'.png'});
  await page.locator('.os-routine-open .os-habit-session').screenshot({path:'outputs/routine-two-boxes-frame-'+width+'.png'});
  await page.screenshot({path:'outputs/routine-two-boxes-page-'+width+'.png',fullPage:true});
}));

test('Routine editor retains failed saves and resolves stale drafts deliberately',{timeout:120000},()=>isolated(390,async page=>{
  await page.evaluate(()=>window.circle.updateState(s=>window.api.updateTask(window.api.addTask(s,'routine-retry').state,'routine-retry','Original task')));
  await expect.poll(()=>page.evaluate(async()=>!!(await window.api.loadCircleState(window.api.getAccountScope())).tasks.items['routine-retry'])).toBe(true);
  await openRoutineTool(page);
  const overview=page.locator('.os-routine-overview');
  await overview.getByRole('button',{name:'Original task',exact:true}).click();
  const editor=page.locator('.os-routine-item-editor');
  await editor.getByLabel('Action',{exact:true}).fill('Retained task');
  await page.evaluate(()=>{window.routineOriginalPut=IDBObjectStore.prototype.put;window.routineOriginalSet=Storage.prototype.setItem;Storage.prototype.setItem=function(key,...args){if(key.includes('circle-os-state-v2'))throw new DOMException('Synthetic full device','QuotaExceededError');return window.routineOriginalSet.call(this,key,...args);};IDBObjectStore.prototype.put=function(...args){if(this.name==='state')throw new DOMException('Synthetic full device','QuotaExceededError');return window.routineOriginalPut.apply(this,args);};});
  await editor.getByRole('button',{name:'Save',exact:true}).click();
  await expect(editor.getByRole('alert')).toContainText('Could not save');
  await expect(editor.getByLabel('Action',{exact:true})).toHaveValue('Retained task');
  await page.waitForTimeout(350);
  await page.evaluate(()=>{IDBObjectStore.prototype.put=window.routineOriginalPut;Storage.prototype.setItem=window.routineOriginalSet;});
  await editor.getByRole('button',{name:'Save',exact:true}).click();
  await expect(editor).toHaveCount(0);
  await overview.getByRole('button',{name:'Retained task',exact:true}).click();
  await editor.getByLabel('Action',{exact:true}).fill('Unaccepted proposal');
  await page.evaluate(()=>window.circle.updateState(s=>window.api.updateTask(s,'routine-retry','A newer saved task')));
  await editor.getByRole('button',{name:'Save',exact:true}).click();
  await expect(editor.getByRole('alert')).toContainText('changed');
  assert.equal(await page.evaluate(()=>window.circle.state.tasks.items['routine-retry'].text),'A newer saved task');
  await editor.getByRole('button',{name:'Use saved words',exact:true}).click();
  await expect(editor.getByLabel('Action',{exact:true})).toHaveValue('A newer saved task');
}));

test('Routine managed editor saves combined fields and archives through the same panel',{timeout:120000,skip:!timetableFixture},()=>isolated(390,async page=>{
  await page.evaluate(async()=>{
    const {createRoutinePlan}=await import('/app/os/timetable-model.js');
    let seed=window.api.addHabitDefinition(window.api.createEmptyState(),'routine-managed',{draft:true}).state;
    seed=window.api.updateHabitDefinitionParts(seed,'routine-managed',{action:'Managed reading',cue:'After tea',identity:'A reader'});
    const plan=createRoutinePlan({id:'routine-managed-plan',kind:'habit',itemId:'routine-managed',at:new Date().toISOString(),version:{from:window.circle.dateKey,action:'Managed reading',cue:'After tea',identity:'A reader',repeat:'once',weekdays:[],start:'06:00'}});
    await window.circle.saveRoutinePlan(plan,{id:crypto.randomUUID(),baseRevision:0,record:{habit:seed.habits.definitions['routine-managed']}});
  });
  await openRoutineTool(page);
  const overview=page.locator('.os-routine-overview');
  await overview.getByRole('button',{name:'Managed reading After tea',exact:true}).click();
  const editor=page.locator('.os-plan-editor');
  await expect(editor.getByRole('button',{name:'Remove',exact:true})).toHaveCount(0);
  await editor.getByLabel('Action',{exact:true}).fill('Revised reading');
  await editor.getByText('Habit details',{exact:true}).click();
  await editor.getByLabel('Cue',{exact:true}).fill('After breakfast');
  await editor.getByLabel('Who this makes you',{exact:true}).fill('Patient');
  await editor.getByText('6 AM',{exact:true}).click();
  await editor.getByRole('group',{name:'Start time',exact:true}).getByRole('listbox',{name:'Hour',exact:true}).press('ArrowDown');
  await editor.getByRole('button',{name:'Close editor',exact:true}).click();
  await overview.getByRole('button',{name:'Managed reading After tea',exact:true}).click();
  await expect(editor.getByLabel('Action',{exact:true})).toHaveValue('Revised reading');
  await editor.getByRole('button',{name:'Save',exact:true}).click();
  await expect(editor).toHaveCount(0);
  const occurrence=await page.evaluate(async()=>{const {routineOccurrence}=await import('/app/os/timetable-model.js');return routineOccurrence(window.circle.state.routinePlans.find(p=>p.itemId==='routine-managed'),window.circle.dateKey);});
  assert.equal(occurrence.action,'Revised reading');assert.equal(occurrence.cue,'After breakfast');assert.equal(occurrence.identity,'Patient');assert.equal(occurrence.start,'07:00');
  await page.evaluate(async()=>{
    const {syncSharedTasks,readSharedTaskSync,projectSharedTasks}=await import('/app/os/shared-task-sync-store.ts');
    const habit={...window.circle.state.habits.definitions['routine-managed']};
    delete habit.sharedHabitRevision;delete habit.sharedHabitDraft;
    const scope=window.api.getAccountScope();
    await syncSharedTasks(scope,async()=>new Response(JSON.stringify([{record:{habit},revision:1}]),{headers:{'Content-Type':'application/json'}}));
    const ledger=await readSharedTaskSync(scope);
    window.circle.updateState(s=>projectSharedTasks(s,ledger));
  });
  await overview.getByRole('button',{name:'Complete: Revised reading',exact:true}).click();
  await expect(overview.getByRole('button',{name:'Undo: Revised reading',exact:true})).toHaveAttribute('aria-pressed','true');
  await page.waitForTimeout(350);
  await overview.getByRole('button',{name:'Undo: Revised reading',exact:true}).click();
  await expect(overview.getByRole('button',{name:'Complete: Revised reading',exact:true})).toHaveAttribute('aria-pressed','false');
  await overview.getByRole('button',{name:'Revised reading After breakfast',exact:true}).click();
  await editor.getByRole('button',{name:'Remove',exact:true}).click();
  await expect(editor).toHaveCount(0);
  assert.equal(await page.evaluate(()=>window.circle.state.habits.definitions['routine-managed'].status),'archived');
}));

test('Routine task date and time save with wording in one revision',{timeout:90000},()=>isolated(390,async page=>{
  await page.evaluate(()=>window.circle.updateState(s=>window.api.updateTask(window.api.addTask(s,'routine-date').state,'routine-date','Original appointment')));
  await openRoutineTool(page);
  const overview=page.locator('.os-routine-overview');
  await overview.getByRole('button',{name:'Original appointment',exact:true}).click();
  const editor=page.locator('.os-routine-item-editor');
  await editor.getByLabel('Action',{exact:true}).fill('Revised appointment');
  await editor.getByText('Details',{exact:true}).click();
  const tomorrow=await page.evaluate(()=>{const date=new Date(window.circle.dateKey+'T12:00:00Z');date.setUTCDate(date.getUTCDate()+1);return date.toISOString().slice(0,10);});
  await editor.getByLabel('Start date',{exact:true}).fill(tomorrow);
  await editor.getByLabel('When',{exact:true}).selectOption('time');
  await editor.getByRole('group',{name:'Planned time',exact:true}).getByRole('listbox',{name:'Hour',exact:true}).press('ArrowDown');
  await editor.getByRole('button',{name:'Save',exact:true}).click();
  await expect(editor).toHaveCount(0);
  const task=await page.evaluate(()=>window.circle.state.tasks.items['routine-date']);
  assert.equal(task.id,'routine-date');assert.equal(task.text,'Revised appointment');assert.equal(task.cue,'At 07:00');assert.equal(task.schedule.start,tomorrow);
  await expect(overview.getByText('Revised appointment',{exact:true})).toHaveCount(0);
}));

test('Routine normal motion preserves travel and creation draft dismissal',{timeout:90000},()=>isolated(390,async page=>{
  await openRoutineTool(page);
  const frame=page.locator('.os-routine-open .os-habit-session'),overview=page.locator('.os-routine-overview');
  await logSettled(frame);
  await frame.evaluate(el=>{window.routineTravel=[];window.recordRoutineTravel=true;const sample=()=>{if(!window.recordRoutineTravel)return;const r=el.getBoundingClientRect();window.routineTravel.push({top:r.top+scrollY,height:r.height});requestAnimationFrame(sample);};requestAnimationFrame(sample);});
  await page.locator('.os-routine-open .os-routine-swipe-cue button:visible').click();
  await expect(page.locator('.os-tool-heading:visible')).toHaveText('Protocol');await logSettled(frame);
  await page.locator('.os-routine-open .os-routine-swipe-cue button:visible').click();
  await expect(overview).toBeVisible();await logSettled(frame);
  const samples=await page.evaluate(()=>{window.recordRoutineTravel=false;return window.routineTravel;});
  assert.ok(samples.length>3);assert.ok(samples.every(sample=>sample.height>0&&Math.abs(sample.top-samples[0].top)<1));
  const add=overview.getByRole('button',{name:'Add to Routine',exact:true});
  await add.click();const field=page.getByRole('textbox',{name:'What will you do?',exact:true});
  await field.fill('A recoverable creation draft');await field.press('Escape');
  await expect(field).toHaveCount(0);await expect(add).toBeFocused();
  await add.click();await expect(field).toHaveValue('A recoverable creation draft');
},{reducedMotion:'no-preference'}));

for(const width of [390,320])test('Notes collection and full-page writing at '+width+'px',{timeout:90000},()=>isolated(width,async(page,context)=>{
  await page.locator('.os-today-dashboard').getByRole('button',{name:'Note',exact:true}).click();
  const box=notePage(page),add=box.getByRole('button',{name:'Add note',exact:true}),back=box.getByRole('button',{name:'Back',exact:true});
  const title=box.getByRole('textbox',{name:'Note title',exact:true}),body=box.getByRole('textbox',{name:'Write a note',exact:true});
  await expect(box.locator('.os-notes-collection')).toBeEmpty();
  await add.click();await expect(body).toBeFocused();await back.click();
  await expect(box.locator('.os-notes-collection')).toBeEmpty();
  await context.setOffline(true);
  for(const [heading,text] of [['Long','A long preview sentence. '.repeat(30)],['Medium','A medium preview sentence. '.repeat(8)],['Short','A short note.'],['Title only',''],['','Body only.']]){
    await add.click();await title.fill(heading);await body.fill(text);await back.click();
  }
  await context.setOffline(false);
  const panels=box.locator('.os-notes-panel');
  await expect(panels.locator('strong')).toHaveText(['Untitled','Title only','Short','Medium','Long']);
  const metrics=await panels.evaluateAll(cards=>cards.map((card,i)=>{
    const r=card.getBoundingClientRect(),s=getComputedStyle(card),body=card.querySelector('[data-note-preview-lines]'),pin=card.parentElement.querySelector('button[aria-label="Pin note"]').getBoundingClientRect();
    return {width:r.width,left:r.left,gap:i?r.top-cards[i-1].getBoundingClientRect().bottom:4,padding:[s.paddingTop,s.paddingLeft,s.paddingRight],type:[getComputedStyle(card.querySelector('strong')).fontSize,body?getComputedStyle(body).fontSize:null,getComputedStyle(card.querySelector('time')).fontSize],limit:body?Number(getComputedStyle(body).webkitLineClamp):null,pin:[pin.width,pin.height]};
  }));
  for(const [i,m] of metrics.entries()){
    assert.ok(Math.abs(m.width-(width-98))<1,JSON.stringify(m));assert.equal(m.left,metrics[0].left);assert.equal(m.gap,4);
    assert.deepEqual(m.padding,['12px','12px','44px']);assert.deepEqual(m.type,['18px',i===1?null:'16px','12px']);
    assert.equal(m.limit,[2,null,2,4,6][i]);assert.ok(m.pin[0]>=44&&m.pin[1]>=44);
  }
  console.log('Notes single column',width,metrics);
  const item=box.locator('.os-notes-item').filter({hasText:'Medium'});
  await item.getByRole('button',{name:'Pin note',exact:true}).click();await expect(item.getByRole('button',{name:'Unpin note',exact:true})).toHaveAttribute('aria-pressed','true');
  await item.getByRole('button',{name:'Unpin note',exact:true}).click();
  await panels.filter({hasText:'Long'}).click();await body.fill('Edited words');await back.click();
  await expect(panels.filter({hasText:'Long'})).toBeFocused();await expect(panels.filter({hasText:'Long'})).toContainText('Edited words');
  await add.click();await title.fill('Retry note');
  await page.evaluate(()=>{window.notesOriginalPut=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(value,...args){if(this.name==='writing')throw new DOMException('Synthetic full device','QuotaExceededError');return window.notesOriginalPut.call(this,value,...args);};});
  await body.fill('Keep these words');await back.click();await expect(body).toHaveValue('Keep these words');
  await expect(page.getByRole('alert')).toContainText('Note not saved');
  await page.evaluate(()=>{IDBObjectStore.prototype.put=window.notesOriginalPut;});
  await page.getByRole('button',{name:'Try again',exact:true}).click();await expect(panels.filter({hasText:'Retry note'})).toBeVisible();
  await page.reload();await ready(page);
  if(!await page.locator('.os-note-open').isVisible()) await page.locator('.os-today-dashboard').getByRole('button',{name:'Note',exact:true}).click();
  await expect(panels).toHaveCount(6);
  assert.equal(await box.evaluate(el=>[...el.querySelectorAll('*')].filter(n=>['auto','scroll'].includes(getComputedStyle(n).overflowY)&&n.scrollHeight>n.clientHeight+1).length),0);
  await box.screenshot({path:'outputs/notes-single-column-'+width+'.png'});
},{feedback:true}));
async function options(box,name){if(name==="History"&&await box.getAttribute("class").then(value=>value.includes("os-writing-bounded"))){await box.getByRole("button",{name:"History",exact:true}).click();return;}await box.getByRole("button",{name:"Writing options",exact:true}).click();await box.getByRole("button",{name,exact:true}).click();}
async function saved(page,count=1){await expect.poll(()=>page.evaluate(async()=>Object.keys((await window.api.load()).entries).length)).toBe(count);}
async function accepted(page,body){await expect.poll(()=>page.evaluate(async body=>Object.values((await window.api.load()).entries).some(entry=>entry.versions.at(-1).content.body===body),body)).toBe(true);await expect.poll(()=>page.evaluate(()=>window.writing.status)).toBe("ready");}
const row=(box,title)=>box.locator(".os-writing-entry").filter({hasText:title});
const trashRow=(box,title)=>box.getByRole("button",{name:`Move ${title} to Trash`,exact:true});

async function checkTrashSpacing(box){
  await expect(box.getByText("In Trash",{exact:true})).toHaveCount(0);
  const restore=box.getByRole("button",{name:"Restore",exact:true}),remove=box.getByRole("button",{name:"Delete forever",exact:true});
  await expect(restore).toBeVisible();await expect(remove).toBeVisible();
  await expect(box.locator(".os-writing-footer")).toHaveCSS("gap","4px");
  await expect(box.locator(".os-page-footer")).toHaveCSS("padding-top","24px");
  const a=await restore.boundingBox(),b=await remove.boundingBox();
  const shell=await restore.evaluate(el=>el.closest(".os-creative-button-shell").getBoundingClientRect().toJSON());
  assert.ok(a.height>=44&&b.height>=44,"Trash actions retain touch targets");
  assert.ok(Math.abs(b.y-shell.y-shell.height-4)<=1,"rendered Trash layout gap is 4px");
}

const syntheticQuote=n=>({id:`00000000-0000-4000-8000-${String(n).padStart(12,"0")}`,text:`Synthetic quote ${n}`,author:"Synthetic author"});
async function quoteBackend(context) {
  const state={pool:[syntheticQuote(1),syntheticQuote(2),syntheticQuote(3)],fail:false};
  await context.route("**/os/quotes",route=>state.fail?route.abort():route.fulfill({json:state.pool}));
  await context.route("**/os/admin/quotes",async route=>{
    if(state.fail)return route.fulfill({status:503,json:{error:"Synthetic database failure."}});
    const request=route.request();if(request.method()==="GET")return route.fulfill({json:state.pool});
    const value=request.postDataJSON();
    if(request.method()==="POST"){const added={id:crypto.randomUUID(),...value};state.pool.push(added);return route.fulfill({json:[added]});}
    const removed=state.pool.filter(item=>item.id===value.id);state.pool=state.pool.filter(item=>item.id!==value.id);return route.fulfill({json:removed});
  });
  return state;
}
async function swipeBoundary(page,deltaX){await page.locator(".os-checkin-session").evaluate((el,deltaX)=>el.dispatchEvent(new WheelEvent("wheel",{deltaX,deltaY:0,bubbles:true,cancelable:true})),deltaX);}

test("Quote visits rotate, preserve the question/draft, survive reload/offline, and honor an empty catalog",{timeout:90_000},async()=>isolated(390,async(page,context)=>{
  const backend=await quoteBackend(context),box=await thoughts(page),question=await box.locator(".os-deep-thought-question").textContent();
  const input=box.getByRole("textbox",{name:"Answer the deep thought",exact:true});await input.fill("An unfinished synthetic answer.");
  for(const n of [1,2,3,1]){
    await box.getByRole("button",{name:"Show a Quote",exact:true}).click();await expect(page.locator(".os-quote-page")).toContainText(`Synthetic quote ${n}`);
    const loved = page.getByRole("button", { name: "Loved it", exact: true });
    const notForMe = page.getByRole("button", { name: "Not for me", exact: true });
    await expect(loved).toBeVisible();
    await expect(notForMe).toBeVisible();
    if (n === 2) await loved.click();
    else if (n === 3) await notForMe.click();
    else await swipeBoundary(page, -500);
    await expect(input).toHaveValue("An unfinished synthetic answer.");
    await expect(box.locator(".os-deep-thought-question")).toHaveText(question);
  }
  assert.equal(Object.keys((await page.evaluate(()=>window.api.load())).entries).length,0,"viewing quotes never submits a draft");
  await options(box,"History");
  const unsent = row(box, "An unfinished synthetic answer.");
  await expect(unsent).toContainText("Unsent");
  await expect(unsent.locator("time").first()).toHaveAttribute("datetime", /^\d{4}-\d{2}-\d{2}$/);
  await expect(unsent.locator("time").nth(1)).toHaveText(/\d+:\d{2} [AP]M/);
  await box.getByRole("button",{name:"Deep Thoughts",exact:true}).click();
  await page.reload();await ready(page);await thoughts(page);backend.fail=true;
  await box.getByRole("button",{name:"Show a Quote",exact:true}).click();await expect(page.locator(".os-quote-page")).toContainText("Synthetic quote 2");
  await swipeBoundary(page,500);
  await expect(input).toHaveValue("An unfinished synthetic answer.");
  await expect(box.locator(".os-deep-thought-question")).toHaveText(question);
  backend.fail=false;backend.pool=[];await box.getByRole("button",{name:"Show a Quote",exact:true}).click();await expect(box.getByRole("alert")).toContainText("No quotes are available yet");
  backend.fail=true;await box.getByRole("button",{name:"Show a Quote",exact:true}).click();await expect(page.locator(".os-quote-page")).toHaveCount(0);await expect(input).toHaveValue("An unfinished synthetic answer.");
  await page.locator(".os-checkin-session").screenshot({path:"outputs/deep-thoughts-quote-return-390.png"});
}));

for(const [width,height]of[[360,667],[390,844]])test(`Deep Thoughts History/Trash matches Note at ${width}x${height}`,{timeout:90_000},async()=>isolated(width,async(page)=>{
  const box=await thoughts(page),question=await box.locator(".os-deep-thought-question").textContent();
  await box.getByRole("textbox",{name:"Answer the deep thought",exact:true}).fill("A saved synthetic answer for Trash.");await box.getByRole("button",{name:"Send",exact:true}).click();await saved(page);
  await options(box,"History");await expect(box.getByText("Today",{exact:true})).toBeVisible();await expect(box.getByRole("button",{name:/Undo|Versions|Writing options/})).toHaveCount(0);
  const entry = await page.evaluate(async () => Object.values((await window.api.load()).entries)[0]);
  const { day } = entry.versions.find(version => version.id === entry.currentVersionId).attribution;
  const times = row(box, question).locator("time");
  await expect(times.first()).toHaveAttribute("datetime", day);
  await expect(times.first()).toHaveText(new Intl.DateTimeFormat("en", {
    month: "short", day: "numeric", year: "numeric", timeZone: "UTC"
  }).format(new Date(`${day}T12:00:00Z`)));
  await expect(times.nth(1)).toHaveAttribute("datetime", entry.createdAt);
  const bounds=await trashRow(box,question).boundingBox();assert.ok(bounds.width>=44&&bounds.height>=44);
  await trashRow(box,question).click();await expect(row(box,question)).toHaveCount(0);await expect(box).not.toContainText("Moved to Trash");
  await box.getByRole("button",{name:"Trash",exact:true}).click();await row(box,question).click();await expect(box.getByRole("heading",{name:question,exact:true})).toBeVisible();await expect(box).toContainText("A saved synthetic answer for Trash.");
  await box.getByRole("button",{name:"Restore",exact:true}).click();await row(box,question).click();await expect(box.getByRole("textbox",{name:"Answer the deep thought",exact:true})).toHaveValue("A saved synthetic answer for Trash.");
  await options(box,"History");await trashRow(box,question).click();await box.getByRole("button",{name:"Trash",exact:true}).click();await row(box,question).click();await box.getByRole("button",{name:"Delete forever",exact:true}).click();await box.getByRole("button",{name:"Delete forever",exact:true}).click();
  const ledger=await page.evaluate(()=>window.api.load());assert.equal(Object.keys(ledger.entries).length,0);assert.equal(Object.values(ledger.tombstones)[0].usage.question,question);
  await box.getByRole("button",{name:"History",exact:true}).click();await box.getByRole("button",{name:"Deep Thoughts",exact:true}).click();await expect(box.getByText("This question was answered.",{exact:true})).toBeVisible();await expect(box.getByRole("button",{name:"Send",exact:true})).toHaveCount(0);
  await box.getByRole("button",{name:"Next question",exact:true}).click();await expect(box.locator(".os-deep-thought-question")).not.toHaveText(question);
  await page.evaluate(async()=>{const a=window.api,scope=a.getAccountScope(),owner="account:"+scope.accountId;
    for(let i=0;i<18;i++){const at=new Date(Date.now()-i*60_000-60_000).toISOString(),draft={id:crypto.randomUUID(),entryId:crypto.randomUUID(),kind:"deep-thought",baseVersionId:null,baseGeneration:0,startedAt:at,attribution:a.writingAttribution(at,"Asia/Bangkok"),content:{title:"",body:"Synthetic saved answer "+i,tags:[]},source:{questionId:"synthetic-"+i,question:"Synthetic saved question "+i,source:"local"}};const commit=v=>a.commitWritingOperation(scope,{owner,operationId:crypto.randomUUID(),at,...v});await commit({type:"write-draft",draft,expectedDraftVersion:0});await commit({type:"save",draft:{...draft,version:1}});}
  });
  await options(box,"History");const frame=page.locator(".os-checkin-session");await expect(box).not.toHaveClass(/\bos-app-flip\b/);await expect.poll(async()=>(await frame.boundingBox()).height).toBeGreaterThan(height);
  const metrics=await box.evaluate(el=>{const body=el.querySelector(".os-page-body");return{height:el.closest(".os-swipe-session").getBoundingClientRect().height,overflow:body.scrollHeight-body.clientHeight,scrollers:[...el.querySelectorAll("*")].filter(e=>["auto","scroll"].includes(getComputedStyle(e).overflowY)&&e.scrollHeight>e.clientHeight+1).length};});
  assert.ok(metrics.height>height,JSON.stringify(metrics));assert.equal(metrics.overflow,0);assert.equal(metrics.scrollers,0);
  await frame.screenshot({path:`outputs/deep-thoughts-history-${width}.png`});
},{height}));

test("Quotes Admin adds/removes shared quotes and preserves failed input",{timeout:90_000},async()=>isolated(390,async(page,context)=>{
  const backend=await quoteBackend(context);await page.evaluate(()=>window.goto("/os/admin"));await ready(page);await page.waitForTimeout(900);const existingResize=await page.evaluate(()=>window.resizeNotifications);await page.getByRole("tab",{name:"Quotes",exact:true}).click();
  const editor=page.getByRole("region",{name:"Quote library",exact:true});await expect(editor).toContainText("Synthetic quote 1");
  for(const action of [editor.getByRole("button",{name:"Add quote",exact:true}),editor.getByRole("button",{name:"Remove quote",exact:true}).first()])assert.ok((await action.boundingBox()).height>=44);
  await editor.getByLabel("Quote",{exact:true}).fill("A newly authored synthetic quote.");await editor.getByLabel("Author (optional)",{exact:true}).fill("Synthetic writer");backend.fail=true;
  await editor.getByRole("button",{name:"Add quote",exact:true}).click();await expect(editor.getByRole("alert")).toContainText("Synthetic database failure");await expect(editor.getByRole("textbox",{name:"Quote",exact:true})).toHaveValue("A newly authored synthetic quote.");
  backend.fail=false;await editor.getByRole("button",{name:"Add quote",exact:true}).click();await expect(editor.locator("blockquote").filter({hasText:"A newly authored synthetic quote."})).toBeVisible();
  const article=editor.locator("article").filter({hasText:"A newly authored synthetic quote."});await article.getByRole("button",{name:"Remove quote",exact:true}).click();await article.getByRole("button",{name:"Confirm removal",exact:true}).click();await expect(article).toHaveCount(0);
  await page.locator(".os-admin").screenshot({path:"outputs/quote-admin-390.png"});
  assert.equal(await page.evaluate(()=>window.resizeNotifications),existingResize,"Quote controls add no resize notifications after the existing Admin navigation settles");console.log("Existing Admin navigation resize notifications",existingResize);
}));

test("Note Line keeps its existing first-swipe reactions and second-swipe exit",{timeout:90_000},async()=>isolated(390,async page=>{
  const note=notePage(page);await note.getByRole("button",{name:"Show a Line",exact:true}).click();const line=page.locator(".os-line-page");await expect(line).toBeVisible();await expect(page.getByRole("button",{name:"Loved this",exact:true})).toHaveCount(0);
  await swipeBoundary(page,500);await expect(page.getByRole("button",{name:"Loved this",exact:true})).toBeVisible();await expect(line).toBeVisible();await swipeBoundary(page,500);await expect(note.getByRole("button",{name:"Show a Line",exact:true})).toBeVisible();
}));

test("legacy Deep Thoughts keeps the answer and uses the quote back without migrating writing",{timeout:90_000},async()=>isolated(390,async(page,context)=>{
  await quoteBackend(context);
  await page.getByRole("button", { name: "Deep Thoughts", exact: true }).click({ position: { x: 40, y: 40 } });
  const box=page.locator(".os-thoughts-page"),question=await box.locator(".os-deep-thought-question").textContent();
  const input=box.getByRole("textbox",{name:"Answer the deep thought",exact:true});await input.fill("A synthetic legacy answer.");await box.getByRole("button",{name:"Send",exact:true}).click();await expect(box.getByRole("button",{name:"Next question",exact:true})).toBeVisible();await expect(input).toHaveValue("A synthetic legacy answer.");
  await box.getByRole("button",{name:"Show a Quote",exact:true}).click();
  const quote = page.locator(".os-quote-page");
  await expect(quote).toContainText("Synthetic quote 1");
  await expect(quote.getByRole("button", { name: "Loved it", exact: true })).toBeVisible();
  await expect(quote.getByRole("button", { name: "Not for me", exact: true })).toBeVisible();
  await swipeBoundary(page,500);
  await expect(input).toHaveValue("A synthetic legacy answer.");
  await expect(box.locator(".os-deep-thought-question")).toHaveText(question);
  await box.getByRole("button",{name:"Next question",exact:true}).click();await expect(input).toHaveValue("");await expect(box.locator(".os-deep-thought-question")).not.toHaveText(question);
},{account:false}));

test("older untitled Thoughts remain correctable without inventing a question",{timeout:90_000},async()=>isolated(360,async page=>{
  await page.evaluate(async()=>{const a=window.api,scope=a.getAccountScope(),owner="account:"+scope.accountId,at=new Date().toISOString(),draft={id:crypto.randomUUID(),entryId:crypto.randomUUID(),kind:"thought",baseVersionId:null,baseGeneration:0,startedAt:at,attribution:a.writingAttribution(at,"Asia/Bangkok"),content:{title:"",body:"An older synthetic untitled Thought.",tags:[]},source:null};const commit=v=>a.commitWritingOperation(scope,{owner,operationId:crypto.randomUUID(),at,...v});await commit({type:"write-draft",draft,expectedDraftVersion:0});await commit({type:"save",draft:{...draft,version:1}});});
  const box=await thoughts(page);await options(box,"History");await row(box,"An older synthetic untitled Thought.").click();
  await expect(box.locator(".os-deep-thought-question")).toHaveCount(0);const input=box.getByRole("textbox",{name:"Write a thought",exact:true});await input.fill("A corrected older Thought.");await box.getByRole("button",{name:"Save changes",exact:true}).click();await accepted(page,"A corrected older Thought.");
  const entries=Object.values((await page.evaluate(()=>window.api.load())).entries);assert.equal(entries.length,1);assert.equal(entries[0].kind,"thought");assert.equal(entries[0].source,null);assert.equal(entries[0].versions[0].content.body,"An older synthetic untitled Thought.");
}));

test("Deep Thought save failures and in-flight typing keep recoverable writing",{timeout:90_000},async()=>isolated(390,async page=>{
  const box=await thoughts(page),input=box.getByRole("textbox",{name:"Answer the deep thought",exact:true});await input.fill("Initial synthetic answer.");
  await expect.poll(()=>page.evaluate(()=>window.writing.status)).toBe("ready");
  await page.evaluate(()=>{const put=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(value,...args){if(this.name==="writing"&&value.entries&&Object.keys(value.entries).length){IDBObjectStore.prototype.put=put;throw new DOMException("Synthetic full device","QuotaExceededError");}return put.call(this,value,...args);};});
  await box.getByRole("button",{name:"Send",exact:true}).click();await expect(box.getByRole("alert")).toBeVisible();await expect(input).toHaveValue("Initial synthetic answer.");await expect(box.getByRole("button",{name:"Next question",exact:true})).toHaveCount(0);
  await page.reload();await ready(page);await thoughts(page);await expect(input).toHaveValue("Initial synthetic answer.");
  await page.evaluate(()=>{const digest=crypto.subtle.digest.bind(crypto.subtle);crypto.subtle.digest=async(...args)=>{if(new TextDecoder().decode(args[1]).includes('"type":"save"')){crypto.subtle.digest=digest;await new Promise(resolve=>window.releaseSend=resolve);}return digest(...args);};});
  await box.getByRole("button",{name:"Send",exact:true}).click();await page.waitForFunction(()=>Boolean(window.releaseSend));await input.fill("Newer synthetic answer while saving.");await page.evaluate(()=>window.releaseSend());await saved(page);
  await expect(input).toHaveValue("Newer synthetic answer while saving.");await box.getByRole("button",{name:"Save changes",exact:true}).click();await accepted(page,"Newer synthetic answer while saving.");
  const entry=Object.values((await page.evaluate(()=>window.api.load())).entries)[0];assert.equal(entry.versions[0].content.body,"Initial synthetic answer.");assert.equal(entry.versions.at(-1).content.body,"Newer synthetic answer while saving.");
}));

test("normal-motion Quote flips keep the frame filled and return to the same answer",{timeout:90_000},async()=>isolated(390,async(page,context)=>{
  await quoteBackend(context);const box=await thoughts(page),input=box.getByRole("textbox",{name:"Answer the deep thought",exact:true});await input.fill("A synthetic answer held through a flip.");await box.getByRole("button",{name:"Show a Quote",exact:true}).click();
  const quote=page.locator(".os-quote-page");await expect(quote).toBeVisible();await expect(quote).not.toHaveClass(/\bos-app-flip\b/);
  const rect=await page.locator(".os-checkin-session").boundingBox();assert.ok(rect.height>=346);await swipeBoundary(page,-500);await expect(input).toHaveValue("A synthetic answer held through a flip.");await expect(box).not.toHaveClass(/\bos-app-flip\b/);
  await page.locator(".os-checkin-session").screenshot({path:"outputs/deep-thoughts-motion-390.png"});
},{reducedMotion:"no-preference"}));
test("Note autosaves silently offline and restores only through the Trash page",{timeout:90_000},async()=>isolated(390,async(page,context)=>{
  let box=notePage(page);
  const title=box.getByRole("textbox",{name:"Note title",exact:true});
  await title.focus();await box.getByRole("textbox",{name:"Write a note",exact:true}).focus();
  await expect(title).toHaveValue("");
  assert.deepEqual(await page.evaluate(async()=>Object.keys((await window.api.load()).drafts)),[]);
  await title.fill("A small moment");await box.getByRole("textbox",{name:"Write a note",exact:true}).fill("Synthetic walk by the river.");
  await expect.poll(()=>page.evaluate(async()=>Object.values((await window.api.load()).drafts).filter(d=>d.status==="active")[0]?.content.body)).toBe("Synthetic walk by the river.");
  await page.reload();await ready(page);box=notePage(page);
  await expect(box.getByRole("textbox",{name:"Note title",exact:true})).toHaveValue("A small moment");
  await context.setOffline(true);await accepted(page,"Synthetic walk by the river.");
  await expect(box.getByRole("button",{name:/^Save/})).toHaveCount(0);await expect(box).not.toContainText(/draft/i);
  await box.getByRole("textbox",{name:"Write a note",exact:true}).fill("Synthetic walk by the quiet river.");
  await accepted(page,"Synthetic walk by the quiet river.");
  await box.getByRole("textbox",{name:"Write a note",exact:true}).blur();
  await expect(box).not.toContainText(/Saving on this device|Saved on this device/);await expect(box.getByRole("button",{name:/Versions|Writing options|Undo/})).toHaveCount(0);
  await page.locator(".os-checkin-session").screenshot({path:"outputs/note-controls-write-390.png"});
  await expect.poll(()=>page.evaluate(async()=>Object.values((await window.api.load()).entries)[0]?.versions.length)).toBe(2);
  await options(box,"History");await expect(box.getByText("Today",{exact:true})).toBeVisible();await page.locator(".os-checkin-session").screenshot({path:"outputs/note-controls-history-390.png"});
  await trashRow(box,"A small moment").click();await expect(row(box,"A small moment")).toHaveCount(0);await expect(box.getByRole("button",{name:"Undo",exact:true})).toHaveCount(0);await expect(box).not.toContainText("Moved to Trash");
  await box.getByRole("button",{name:"Trash",exact:true}).click();await row(box,"A small moment").click();
  await page.locator(".os-checkin-session").screenshot({path:"outputs/note-controls-trash-390.png"});
  await box.getByRole("button",{name:"Restore",exact:true}).click();await expect(row(box,"A small moment")).toBeVisible();await trashRow(box,"A small moment").click();
  await box.getByRole("button",{name:"Trash",exact:true}).click();await row(box,"A small moment").click();
  await box.getByRole("button",{name:"Delete forever",exact:true}).click();await expect(box.getByRole("button",{name:"Cancel",exact:true})).toBeVisible();
  await box.getByRole("button",{name:"Delete forever",exact:true}).click();
  await expect.poll(()=>page.evaluate(async()=>Object.keys((await window.api.load()).entries).length)).toBe(0);
  const ledger=await page.evaluate(()=>window.api.load());assert.equal(Object.keys(ledger.tombstones).length,1);assert.equal(Object.keys(ledger.drafts).length,0);
}));

async function thoughts(page){
  const box=page.locator(".os-writing-page.os-thoughts-page");
  if(!await page.locator(".os-note-open").isVisible()) await page.locator('.os-today-dashboard').getByRole("button",{name:"Note",exact:true}).click();
  const session=page.locator(".os-checkin-session");
  await session.scrollIntoViewIfNeeded();
  if(!await box.locator(".os-deep-thought-question").isVisible()) await session.evaluate(element=>{element.dispatchEvent(new WheelEvent("wheel",{deltaX:500,deltaY:0,bubbles:true,cancelable:true}));});
  await expect(box.getByRole("button",{name:"Show a Quote",exact:true})).toBeVisible();await expect(box.locator(".os-deep-thought-question")).toBeVisible();return box;
}
test("Deep Thoughts opens directly, holds its saved answer, and advances only on Next question",{timeout:90_000},async()=>isolated(360,async page=>{
  const box=await thoughts(page);
  const question=await box.locator(".os-deep-thought-question").textContent();
  await box.getByRole("textbox",{name:"Answer the deep thought",exact:true}).fill("Synthetic answer with enough words to keep.");
  await expect(box.getByRole("button",{name:"Send",exact:true})).toBeEnabled();await box.getByRole("button",{name:"Send",exact:true}).click();await saved(page);
  const ledger=await page.evaluate(()=>window.api.load());const deep=Object.values(ledger.entries).find(e=>e.kind==="deep-thought");assert.equal(deep.source.question,question);assert.ok(deep.source.questionId);
  await expect(box.getByRole("textbox",{name:"Answer the deep thought",exact:true})).toHaveValue("Synthetic answer with enough words to keep.");
  await expect(box.getByRole("button",{name:"Next question",exact:true})).toBeVisible();
  await page.reload();await ready(page);await thoughts(page);await expect(box.getByRole("textbox",{name:"Answer the deep thought",exact:true})).toHaveValue("Synthetic answer with enough words to keep.");
  await box.getByRole("button",{name:"Next question",exact:true}).click();await expect(box.locator(".os-deep-thought-question")).not.toHaveText(question);
  await expect(box.getByRole("textbox",{name:"Answer the deep thought",exact:true})).toHaveValue("");
  await options(box,"History");await row(box,question).click();await expect(box.getByRole("heading",{name:question,exact:true})).toBeVisible();
  await box.getByRole("textbox",{name:"Answer the deep thought",exact:true}).fill("A corrected synthetic answer.");
  await box.getByRole("button",{name:"Save changes",exact:true}).click();await accepted(page,"A corrected synthetic answer.");
  assert.equal(Object.keys((await page.evaluate(()=>window.api.load())).entries).length,1);
}));

test("Deep Thoughts quietly recovers drafts and clearing an answer survives reload",{timeout:90_000},async()=>isolated(390,async page=>{
  let box=await thoughts(page);
  const quiet=async()=>{await expect(box.locator(".os-writing-footer")).not.toContainText(/Saving on this device|Saved on this device|Recovered draft|Draft discarded|\bSent\b/i);await expect(box.getByRole("button",{name:"Discard draft",exact:true})).toHaveCount(0);};
  const input=()=>box.getByRole("textbox",{name:"Answer the deep thought",exact:true});
  await input().fill("An unfinished synthetic answer.");
  await expect.poll(()=>page.evaluate(async()=>Object.values((await window.api.load()).drafts).some(d=>d.status==="active"&&d.content.body==="An unfinished synthetic answer."))).toBe(true);
  await quiet();await page.reload();await ready(page);box=await thoughts(page);
  await expect(input()).toHaveValue("An unfinished synthetic answer.");await quiet();
  await input().fill("");
  await expect.poll(()=>page.evaluate(async()=>Object.values((await window.api.load()).drafts).filter(d=>d.status==="active").every(d=>d.content.body===""))).toBe(true);
  await page.reload();await ready(page);box=await thoughts(page);await expect(input()).toHaveValue("");await quiet();
  await input().fill("An answer deliberately sent.");await box.getByRole("button",{name:"Send",exact:true}).click();await accepted(page,"An answer deliberately sent.");
  await expect(box.getByRole("button",{name:"Next question",exact:true})).toBeVisible();await quiet();
}));

test("failed local commit keeps open text and retry saves once",{timeout:90_000},async()=>isolated(390,async page=>{
  const box=notePage(page);
  await page.getByRole("button",{name:"Notes",exact:true}).click();
  await box.getByRole("button",{name:"Add note",exact:true}).click();
  await page.evaluate(()=>{const put=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(value,...args){if(this.name==="writing"&&value.entries&&Object.keys(value.entries).length){IDBObjectStore.prototype.put=put;throw new DOMException("Synthetic full device","QuotaExceededError");}return put.call(this,value,...args);};});
  await box.getByRole("textbox",{name:"Note title",exact:true}).fill("Synthetic retry");await box.getByRole("button",{name:"Back",exact:true}).click();await expect(box.getByRole("alert")).toContainText("Note not saved.");await expect(box.getByRole("textbox",{name:"Note title",exact:true})).toHaveValue("Synthetic retry");
  assert.equal(Object.keys((await page.evaluate(()=>window.api.load())).entries).length,0);
  await box.getByRole("button",{name:"Try again",exact:true}).click();await saved(page);
  await expect(box.locator(".os-notes-panel")).toContainText("Synthetic retry");
  assert.equal(Object.values((await page.evaluate(()=>window.api.load())).entries)[0].versions.length,1);
}));

async function tapOnce(page, button) {
  await button.waitFor({ state: "visible" });
  const box = await button.boundingBox();
  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
}

for (const width of [360, 390, 416]) {
  test(`one tap returns from a Note during arrival at ${width}px`, { timeout: 60000 }, () => isolated(width, async page => {
    const note = notePage(page);
    await tapOnce(page, page.getByRole("button", { name: "Notes", exact: true }));
    await tapOnce(page, note.getByRole("button", { name: "Add note", exact: true }));
    await expect(note.getByRole("textbox", { name: "Note title", exact: true })).toBeVisible();
    await tapOnce(page, note.getByRole("button", { name: "Back", exact: true }));
    await expect(note.getByRole("heading", { name: "Notes", exact: true })).toBeVisible();
    await tapOnce(page, note.getByRole("button", { name: "Add note", exact: true }));
    await expect(note.getByRole("textbox", { name: "Note title", exact: true })).toBeVisible();
    await expect(page.locator(".os-feedback-bar")).toHaveCount(0);
    await saved(page, 0);
  }, { reducedMotion: width === 416 ? "reduce" : "no-preference", feedback: true }));
}

test("the notice bar waits for a slow local save and lets offline retry complete the original Back", { timeout: 60000 }, () => isolated(390, async (page, context) => {
  const note = notePage(page);
  const bar = page.locator(".os-feedback-bar");
  const nav = page.getByRole("navigation", { name: "Circle OS" });
  await tapOnce(page, page.getByRole("button", { name: "Notes", exact: true }));
  await tapOnce(page, note.getByRole("button", { name: "Add note", exact: true }));
  await page.evaluate(() => {
    const original = SubtleCrypto.prototype.digest;
    let release;
    const gate = new Promise(resolve => { release = resolve; });
    SubtleCrypto.prototype.digest = async function (...args) { await gate; return original.apply(this, args); };
    window.releaseSave = () => { SubtleCrypto.prototype.digest = original; release(); };
    const put = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (value, ...args) {
      if (this.name === "writing" && value.entries && Object.keys(value.entries).length) {
        IDBObjectStore.prototype.put = put;
        throw new DOMException("Synthetic full device", "QuotaExceededError");
      }
      return put.call(this, value, ...args);
    };
  });
  await note.getByRole("textbox", { name: "Note title", exact: true }).fill("Held save");
  await tapOnce(page, note.getByRole("button", { name: "Back", exact: true }));
  await expect(bar).toHaveCount(0);
  await expect(bar).toContainText("Saving note…");
  await page.evaluate(() => window.releaseSave());
  await expect(bar).toContainText("Note not saved.");
  await expect(bar).toHaveCSS("min-block-size", "60px");
  await expect(note.getByRole("textbox", { name: "Note title", exact: true })).toHaveValue("Held save");
  await context.setOffline(true);
  const retry = bar.getByRole("button", { name: "Try again", exact: true });
  assert.ok((await retry.boundingBox()).height >= 44);
  await tapOnce(page, retry);
  await expect(note.locator(".os-notes-panel")).toContainText("Held save");
  await expect(bar).toHaveCount(0);
  await saved(page, 1);
  await context.setOffline(false);
  await expect(nav.getByRole("link", { name: "Today", exact: true })).toHaveAttribute("aria-current", "page");
}, { reducedMotion: "no-preference", feedback: true }));

for (const width of [360, 390, 416, 1280]) test(`Explore matches bar heights and offers network retry only while online at ${width}px`, { timeout: 60000 }, () => isolated(width, async (page, context) => {
  let release;
  const first = new Promise(resolve => { release = resolve; });
  let calls = 0;
  await context.route("**/os/catalog?view=explore", async route => {
    ++calls;
    if (calls === 1) await first;
    await route.fulfill({ status: calls === 1 ? 503 : 200, json: [] });
  });
  const nav = page.getByRole("navigation", { name: "Circle OS" });
  const bar = page.locator(".os-feedback-bar");
  await tapOnce(page, nav.getByRole("link", { name: "Explore", exact: true }));
  await expect(page.locator(".os-route-layer.is-current .os-explore")).toHaveAttribute("aria-busy", "true");
  await expect(bar).toHaveCount(0);
  await expect(bar).toContainText("Opening Explore…");
  release();
  await expect(bar).toContainText("Couldn’t open Explore.");
  const positions = await page.evaluate(() => {
    const header = document.querySelector(".os-header-glass").getBoundingClientRect();
    const wordmarkSlot = document.querySelector(".os-header-brand").getBoundingClientRect();
    const feedback = document.querySelector(".os-feedback-bar").getBoundingClientRect();
    const navigation = document.querySelector(".os-bottom-nav").getBoundingClientRect();
    return { heights: [header.height, feedback.height, navigation.height],
      slot: [wordmarkSlot.left, wordmarkSlot.top, wordmarkSlot.width],
      notice: [feedback.left, feedback.top, feedback.width] };
  });
  assert.deepEqual(positions.heights, [60, 60, 60]);
  assert.deepEqual(positions.notice, positions.slot);
  await page.evaluate(() => window.scrollTo({ top: 300, behavior: "instant" }));
  await expect(page.locator(".os-feedback-host .os-feedback-bar")).toContainText("Couldn’t open Explore.");
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(page.locator(".os-feedback-slot .os-feedback-bar")).toContainText("Couldn’t open Explore.");
  await context.setOffline(true);
  await expect(bar.getByRole("button", { name: "Try again" })).toHaveCount(0);
  await context.setOffline(false);
  await expect(page.locator(".os-route-layer.is-current .os-explore")).toHaveAttribute("aria-busy", "false");
  await expect(bar).toHaveCount(0);
}, { feedback: true }));

test("saved offline Notes stay visible without Sync or Saved copies controls", { timeout: 60000 }, () => isolated(390, async (page, context) => {
  await context.setOffline(true);
  await tapOnce(page, page.getByRole("button", { name: "Notes", exact: true }));
  const note = notePage(page);
  await tapOnce(page, note.getByRole("button", { name: "Add note", exact: true }));
  await note.getByRole("textbox", { name: "Write a note", exact: true }).fill("Saved offline");
  await tapOnce(page, note.getByRole("button", { name: "Back", exact: true }));
  await expect(note.locator(".os-notes-panel")).toContainText("Saved offline");
  await saved(page, 1);
  await expect(note.getByRole("button", { name: /^(Sync|Saved copies)$/ })).toHaveCount(0);
  await expect(page.locator(".os-feedback-bar")).toHaveCount(0);
}, { feedback: true, writingSync: true }));

test("rapid taps keep the tab bar live and the current route shows glass immediately", { timeout: 60000 }, () => isolated(390, async page => {
  const nav = page.getByRole("navigation", { name: "Circle OS" });
  const tab = name => nav.getByRole("link", { name, exact: true });
  for (const name of ["Home", "Explore", "Reflect", "Today"]) {
    await tapOnce(page, tab(name));
    await expect(tab(name)).toHaveAttribute("aria-current", "page");
    if (name === "Explore") await expect(page.locator(".os-route-layer.is-current .os-explore")).toHaveCount(1);
    if (name === "Reflect") {
      await expect(page.locator(".os-route-layer.is-outgoing")).toHaveCount(0);
      await expect(page.locator(".os-app-shell")).toHaveCSS("background-color", "rgb(25, 24, 19)");
    }
    await expect(page.locator(".os-route-layer.is-current")).toHaveCSS("opacity", "1");
    await expect(page.locator(".os-route-content")).toHaveCSS("animation-name", "none");
  }
}, { reducedMotion: "no-preference", feedback: true }));

for (const width of [360, 390, 416]) test(`Home Imprint launches whole and clips at the correct edges at ${width}px`, { timeout: 90_000 }, async () => isolated(width, async page => {
  await page.goto(`${baseURL}/os?launch-fixture=1`);
  await expect(page).toHaveURL(/\/os\/home$/);
  const nav = page.getByRole("navigation", { name: "Circle OS" });
  assert.deepEqual(await nav.getByRole("link").allTextContents(), ["Today", "Home", "Reflect", "Explore"]);
  const background = page.locator(".os-imprint-background");
  const canvas = background.locator("canvas");
  await expect(canvas).toHaveAttribute("data-ready", "true");
  const geometry = () => background.evaluate(el => {
    const shell = el.getBoundingClientRect();
    const art = el.querySelector(".imprint-home-art");
    const rect = art.getBoundingClientRect();
    return { width: rect.width, height: rect.height, middle: (rect.left + rect.right) / 2,
      left: shell.left, right: shell.right, clip: getComputedStyle(art).clipPath.replace(/(?<!\d)0%/g, "0px") };
  });
  const home = await geometry();
  assert.ok(Math.abs(home.middle - (home.left + home.right) / 2) < 1);
  for (const [name, view, edge, clip] of [
    ["Today", "today", "right", "inset(0px 50% 0px 0px)"],
    ["Reflect", "reflect", "left", "inset(0px 0px 0px 50%)"],
  ]) {
    await nav.getByRole("link", { name, exact: true }).click();
    await expect(background).toHaveAttribute("data-imprint-view", view);
    await expect(background).toHaveAttribute("aria-hidden", "true");
    const crop = await geometry();
    assert.equal(crop.width, home.width);
    assert.equal(crop.height, home.height);
    await expect.poll(async () => {
      const settled = await geometry();
      return Math.abs(settled.middle - settled[edge]);
    }, { message: `${name} crop at ${width}px: ${JSON.stringify(crop)}` }).toBeLessThan(1);
    await expect.poll(async () => (await geometry()).clip).toBe(clip);
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    if (width === 390 && name === "Today") {
      await page.screenshot({ path: "outputs/compact-navigation-imprint-390.png" });
    }
  }
  await page.goto(`${baseURL}/os?launch-fixture=1#note`);
  await expect(page).toHaveURL(/\/os\/today.*#note$/);
  await expect(page.getByRole("textbox", { name: "Write a note" })).toBeVisible();
}, { account: imprintAccount }));

for (const width of [360, 390]) test(`real writing feeds the Home Imprint at ${width}px`, { timeout: 120_000 }, async () => {
  const reduced = width === 360;
  await isolated(width, async (page, context) => {
    const canvas = page.getByRole("img", { name: "Activity colors on the accepted shape" });
    const showHome = async () => {
      await page.evaluate(() => window.navigate("/os/home"));
      await expect(canvas).toHaveAttribute("data-ready", "true");
    };
    const today = () => page.evaluate(() => window.navigate("/os"));
    const pixels = async () => createHash("sha256").update(await canvas.evaluate(element => element.toDataURL())).digest("hex");
    const days = () => page.evaluate(async () => (await window.api.load()).imprint?.days || {});
    const openNote = async () => {
      await today();
      await page.getByRole("button", { name: "Note", exact: true }).click();
      return notePage(page);
    };
    await showHome();
    const empty = await pixels();
    const note = await openNote();
    await page.evaluate(() => {
      const put = IDBObjectStore.prototype.put;
      IDBObjectStore.prototype.put = function (value, ...args) {
        if (this.name === "writing" && value.imprint) {
          IDBObjectStore.prototype.put = put;
          throw new DOMException("Synthetic full device", "QuotaExceededError");
        }
        return put.call(this, value, ...args);
      };
    });
    await note.getByRole("textbox", { name: "Note title", exact: true }).fill("First Imprint Note");
    await expect(note.getByRole("alert")).toContainText("Note not saved.");
    assert.deepEqual(await days(), {});
    assert.deepEqual((await page.evaluate(() => window.api.load())).entries, {});
    await context.setOffline(true);
    await note.getByRole("button", { name: "Try again", exact: true }).click();
    await saved(page);
    await showHome();
    if (!reduced) {
      await expect(canvas).toHaveAttribute("data-pulsing", "true");
      const during = await pixels();
      await expect(canvas).toHaveAttribute("data-pulsing", "false");
      assert.notEqual(await pixels(), during);
    }
    const firstNote = await pixels();
    assert.notEqual(firstNote, empty);
    assert.equal(Object.values(await days()).filter(day => day.group === "notes").length, 1);
    await context.setOffline(false);
    await page.reload();
    await expect(canvas).toHaveAttribute("data-ready", "true");
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    assert.equal(await pixels(), firstNote);

    await openNote();
    await options(note, "History");
    await expect(note.getByRole("heading", { name: "History", exact: true })).toBeVisible();
    await expect(note).not.toHaveClass(/os-app-flip/);
    await trashRow(note, "First Imprint Note").click();
    await expect.poll(() => page.evaluate(() => window.writing.trash.map(entry => entry.title))).toContain("First Imprint Note");
    await showHome();
    await expect.poll(pixels).toBe(empty);
    await openNote();
    await options(note, "History");
    await expect(note.getByRole("heading", { name: "History", exact: true })).toBeVisible();
    await expect(note).not.toHaveClass(/os-app-flip/);
    await note.getByRole("button", { name: "Trash", exact: true }).click();
    await expect(note.getByRole("heading", { name: "Trash", exact: true })).toBeVisible();
    await expect(note).not.toHaveClass(/os-app-flip/);
    await row(note, "First Imprint Note").click();
    await expect(note.getByRole("heading", { name: "First Imprint Note", exact: true })).toBeVisible();
    await expect(note).not.toHaveClass(/os-app-flip/);
    await note.getByRole("button", { name: "Restore", exact: true }).click();
    await expect.poll(() => page.evaluate(() => window.writing.history.map(entry => entry.title))).toContain("First Imprint Note");
    await showHome();
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    assert.equal(await pixels(), firstNote);

    await today();
    const thought = await thoughts(page);
    await page.clock.setFixedTime(new Date("2026-11-21T05:55:00+07:00"));
    await thought.getByRole("textbox", { name: "Answer the deep thought", exact: true }).fill("Across the Circle day.");
    await expect.poll(() => page.evaluate(async () => Object.values((await window.api.load()).drafts)
      .some(draft => draft.status === "active" && draft.content?.body === "Across the Circle day."))).toBe(true);
    await page.clock.setFixedTime(new Date("2026-11-21T06:10:00+07:00"));
    await thought.getByRole("button", { name: "Send", exact: true }).click();
    await saved(page, 2);
    const stamp = (await days())["thoughts:2026-11-20"];
    assert.equal(stamp.at, "2026-11-20T23:10:00.000Z");
    assert.equal(stamp.timeZone, "Asia/Bangkok");
    assert.equal(stamp.fadeAt, Date.parse("2026-11-23T06:00:00+07:00"));
    await showHome();
    await expect.poll(pixels).not.toBe(firstNote);
    await page.evaluate(() => window.api.openDevelopmentTestSession(true));
    await expect(canvas).toHaveAttribute("data-ready", "true");
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    assert.equal(await pixels(), empty);
  }, { account: "imprint", reducedMotion: reduced ? "reduce" : "no-preference" });
});

test("a fresh signed-in account sees the sample Imprint before onboarding", { skip: !hostedImprintReview, timeout: 90_000 }, async () => {
  await isolated(390, async page => {
    await page.evaluate(() => window.navigate("/os/home"));
    const canvas = page.getByRole("img", { name: "Activity colors on the accepted shape" });
    await expect(canvas).toBeVisible();
    await expect(canvas).toHaveAttribute("data-ready", "true");
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    const { runs, entries } = await page.evaluate(async () => ({
      runs: window.circle.state.chapters.runs,
      entries: (await window.api.load()).entries,
    }));
    assert.ok(!Object.values(runs).some(run => run.chapterId === "day-one" && run.status === "completed"));
    assert.deepEqual(entries, {});
  }, { account: "fresh-imprint" });
});

test("Routine habit saves feed Home and Undo removes only the last daily contribution", { timeout: 90_000 }, async () => {
  await isolated(390, async (page, context) => {
    await page.evaluate(() => window.circle.updateState(state => {
      for (const action of ["Read a page", "Walk outside"]) {
        const added = window.api.addHabitDefinition(state);
        state = window.api.updateHabitDefinitionParts(added.state, added.id, { action, identity: "A learner" });
      }
      return state;
    }));
    const canvas = page.getByRole("img", { name: "Activity colors on the accepted shape" });
    const pixels = () => canvas.evaluate(element => element.toDataURL());
    const showHome = async () => {
      await page.evaluate(() => window.navigate("/os/home"));
      await expect(canvas).toHaveAttribute("data-ready", "true");
    };
    const routine = async () => {
      await page.evaluate(() => window.navigate("/os"));
      await openRoutineTool(page);
      return page.locator(".os-habit-session");
    };
    const waitForSources = count => expect.poll(() => page.evaluate(() =>
      window.circle.localImprint.days.flatMap(day => day.sources).length)).toBe(count);
    const complete = async (action, count) => {
      await (await routine()).getByRole("button", { name: `Mark done: ${action}`, exact: true }).click();
      await waitForSources(count);
      await page.clock.fastForward(10_100);
      await showHome();
      await expect(canvas).toHaveAttribute("data-pulsing", "true");
      await expect(canvas).toHaveAttribute("data-pulsing", "false");
    };

    await showHome();
    const empty = await pixels();
    await context.setOffline(true);
    await complete("Read a page", 1);
    const first = await pixels();
    assert.notEqual(first, empty);
    await complete("Walk outside", 2);
    assert.equal(await pixels(), first);
    await context.setOffline(false);
    await page.reload();
    await expect(canvas).toHaveAttribute("data-ready", "true");
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    assert.equal(await pixels(), first);

    let box = await routine();
    await box.getByRole("button", { name: "Undo: Read a page", exact: true }).click();
    await waitForSources(1);
    await showHome();
    assert.equal(await pixels(), first);
    box = await routine();
    await box.getByRole("button", { name: "Record", exact: true }).click();
    await box.getByRole("button", { name: "Undo: Walk outside", exact: true }).click();
    await waitForSources(0);
    await showHome();
    assert.equal(await pixels(), empty);
    box = await routine();
    await box.getByRole("button", { name: "Mark done: Read a page", exact: true }).click();
    await waitForSources(1);
    const undo = box.getByRole("button", { name: "Undo: Read a page", exact: true });
    await expect(undo).toHaveAttribute("aria-busy", "false");
    await undo.click();
    await waitForSources(0);
    await showHome();
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    await complete("Read a page", 1);
    assert.equal(await pixels(), first);

    box = await routine();
    await page.evaluate(() => {
      const set = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) {
        if (key.startsWith("circle-os-state-v2")) throw new DOMException("Synthetic full device", "QuotaExceededError");
        return set.call(this, key, value);
      };
      const put = IDBObjectStore.prototype.put;
      IDBObjectStore.prototype.put = function (value, key) {
        if (this.name === "state") throw new DOMException("Synthetic full device", "QuotaExceededError");
        return put.call(this, value, key);
      };
    });
    const failedSave = page.waitForEvent("console", { predicate: message =>
      message.text() === "Circle local state could not be saved." });
    await box.getByRole("button", { name: "Undo: Read a page", exact: true }).click();
    await failedSave;
    await showHome();
    assert.equal(await pixels(), first);
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
  }, { account: imprintAccount, reducedMotion: "no-preference", clock: true });
});

test("Week task check colors Log/Week, Routine Undo removes it, and Routine re-check changes patches", { timeout: 90_000 }, async () => {
  await isolated(390, async (page, context) => {
    const go = path => page.evaluate(path => window.navigate(path), path);
    const canvas = page.getByRole("img", { name: "Activity colors on the accepted shape" });
    const showHome = async () => {
      await go("/os/home");
      await expect(canvas).toHaveAttribute("data-ready", "true");
    };
    const pixels = () => canvas.evaluate(element => element.toDataURL());
    const groups = () => page.evaluate(() => window.circle.localImprint.days.map(day => day.group));
    await showHome();
    const empty = await pixels();
    await go("/os");
    await page.getByRole("button", { name: "Log", exact: true }).click();
    await page.getByRole("button", { name: "Open Week", exact: true }).click();
    const week = page.locator(".os-week-overview");
    await expandWeekGoals(page);
    await week.getByRole("button", { name: "+ Add goal", exact: true }).click();
    const goal = week.getByRole("textbox", { name: "Goal for this week", exact: true });
    await goal.fill("Read more");
    await goal.blur();
    await week.getByRole("button", { name: "+ Add step", exact: true }).click();
    const step = week.getByRole("textbox", { name: "One step toward this goal", exact: true });
    await step.fill("Read one page");
    await step.blur();
    await context.setOffline(true);
    await week.getByRole("button", { name: "Complete step: Read one page", exact: true }).click();
    await expect.poll(groups).toEqual(["log-week"]);
    await showHome();
    await expect(canvas).toHaveAttribute("data-pulsing", "true");
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    const weekColor = await pixels();
    assert.notEqual(weekColor, empty);

    await go("/os");
    await openRoutineTool(page);
    const routine = page.locator(".os-habit-session");
    await routine.getByRole("button", { name: "Record", exact: true }).click();
    await routine.getByRole("button", { name: "Undo task: Read one page", exact: true }).click();
    await expect.poll(groups).toEqual([]);
    await showHome();
    assert.equal(await pixels(), empty);
    await expect(canvas).toHaveAttribute("data-pulsing", "false");

    await go("/os");
    await openRoutineTool(page);
    await routine.getByRole("button", { name: "Complete task: Read one page", exact: true }).click();
    await expect.poll(groups).toEqual(["routine"]);
    await showHome();
    await expect(canvas).toHaveAttribute("data-pulsing", "true");
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    const routineColor = await pixels();
    assert.notEqual(routineColor, weekColor);
    assert.notEqual(routineColor, empty);
    await context.setOffline(false);
    await page.reload();
    await expect(canvas).toHaveAttribute("data-ready", "true");
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    assert.equal(await pixels(), routineColor);
  }, { account: imprintAccount, reducedMotion: "no-preference" });
});

test("Chapter Imprint counts durable Day One and resumed published finishes", { timeout: 90_000 }, async () => {
  await isolated(390, async (page, context) => {
    const go = path => page.evaluate(path => window.navigate(path), path);
    const canvas = page.getByRole("img", { name: "Activity colors on the accepted shape" });
    const days = () => page.evaluate(() => window.circle.localImprint.days);
    const seed = (id, pin = false) => page.evaluate(({ id, pin }) => {
      const api = window.api;
      const chapter = api.publishedChapters.filter(chapter => chapter.id === id).at(-1);
      const terminal = chapter.pages.find(page => page.type === "result");
      const run = { ...api.createChapterRun(chapter), status: "in-progress",
        currentPageId: terminal.id, furthestPageId: terminal.id, startedAt: new Date().toISOString() };
      if (pin) api.writePinnedChapter(id);
      window.circle.updateState(state => ({
        ...state, chapters: { ...state.chapters, runs: {
          ...Object.fromEntries(Object.entries(state.chapters.runs).filter(([, run]) => run.chapterId !== id)),
          [run.runId]: run,
        } },
      }));
      return run.runId;
    }, { id, pin });
    const finish = async (session) => {
      await expect(session.getByText("Swipe when ready", { exact: true })).toBeVisible();
      await session.scrollIntoViewIfNeeded();
      const { x, y, width, height } = await session.boundingBox();
      await page.mouse.move(x + width * .8, y + Math.min(150, height / 2));
      await page.mouse.down();
      await page.mouse.move(x + width * .2, y + Math.min(150, height / 2), { steps: 14 });
      await page.mouse.up();
    };
    const showPulse = async () => {
      await go("/os/home");
      await expect(canvas).toHaveAttribute("data-ready", "true");
      await expect(canvas).toHaveAttribute("data-pulsing", "true");
      await expect(canvas).toHaveAttribute("data-pulsing", "false");
    };
    await go("/os/home");
    await expect(canvas).toHaveAttribute("data-ready", "true");
    assert.deepEqual(await days(), []);
    const dayOne = await seed("day-one");
    await context.setOffline(true);
    await go("/os");
    await finish(page.locator(".os-day-one-session"));
    await expect.poll(async () => (await days())[0]?.sources).toEqual([`chapter:${dayOne}`]);
    await showPulse();
    const [first] = await days();

    const continued = await seed("declare-mission-statement", true);
    await go("/os");
    await finish(page.locator(".os-quest-step-session"));
    await expect.poll(async () => (await days())[0]?.sources.length).toBe(2);
    await showPulse();
    assert.deepEqual(await days(), [{ ...first, sources: [`chapter:${dayOne}`, `chapter:${continued}`] }]);
    await context.setOffline(false);
    await page.reload();
    await expect(canvas).toHaveAttribute("data-ready", "true");
    await expect(canvas).toHaveAttribute("data-pulsing", "false");

    await seed("declare-vision", true);
    await go("/os");
    await page.evaluate(() => {
      const set = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) {
        if (key.startsWith("circle-os-state-v2")) throw new DOMException("Synthetic full device", "QuotaExceededError");
        return set.call(this, key, value);
      };
      const put = IDBObjectStore.prototype.put;
      IDBObjectStore.prototype.put = function (value, key) {
        if (this.name === "state") throw new DOMException("Synthetic full device", "QuotaExceededError");
        return put.call(this, value, key);
      };
    });
    const failed = page.waitForEvent("console", { predicate: message => message.text() === "Circle local state could not be saved." });
    await finish(page.locator(".os-quest-step-session"));
    await failed;
    await go("/os/home");
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    assert.equal((await days())[0].sources.length, 2);
  }, { account: imprintAccount, reducedMotion: "no-preference" });
});

test("Log Imprint waits for the end, pulses for a late save, and survives reload", { timeout: 90_000 }, async () => {
  await isolated(390, async (page, context) => {
    await page.clock.setSystemTime(new Date("2026-11-22T14:55:00+07:00"));
    const canvas = page.getByRole("img", { name: "Activity colors on the accepted shape" });
    const go = path => page.evaluate(path => window.navigate(path), path);
    const home = async () => {
      await go("/os/home");
      await expect(canvas).toHaveAttribute("data-ready", "true");
    };
    const openLog = async () => {
      await go("/os");
      if (!(await page.locator(".os-log-session").isVisible())) {
        await page.getByRole("button", { name: "Log", exact: true }).click();
      }
    };
    const save = async (hour, words, existing) => {
      const row = page.locator(`[data-log-hour="${hour}"]`);
      if (existing) await row.getByRole("button", { name: existing, exact: true }).click();
      else await row.locator(".os-add-moment").click();
      await row.getByRole("textbox", { name: /^Main activity at/ }).fill(words);
      await row.getByRole("button", { name: "Save main activity", exact: true }).click();
    };
    const days = () => page.evaluate(() => window.circle.localImprint.days);
    await home();
    await context.setOffline(true);
    await openLog();
    await save(14, "An on-time walk");
    await home();
    assert.deepEqual(await days(), []);
    const untilEnd = await page.evaluate(() => Date.parse("2026-11-22T15:00:00+07:00") - Date.now());
    await page.clock.fastForward(untilEnd + 100);
    await expect(canvas).toHaveAttribute("data-pulsing", "true");
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    const [first] = await days();
    assert.equal(first.at, "2026-11-22T08:00:00.000Z");

    await openLog();
    await save(13, "A late walk");
    await expect.poll(async () => (await days())[0]?.sources.length).toBe(2);
    await page.clock.fastForward(10_100);
    await home();
    await expect(canvas).toHaveAttribute("data-pulsing", "true");
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    assert.equal((await days())[0].at, first.at);
    assert.equal((await days())[0].sources.length, 2);
    await context.setOffline(false);
    await page.reload();
    await expect(canvas).toHaveAttribute("data-ready", "true");
    await expect(canvas).toHaveAttribute("data-pulsing", "false");

    await openLog();
    await save(14, "", "An on-time walk");
    await home();
    await expect.poll(async () => (await days())[0]?.sources.length).toBe(1);
    assert.equal((await days())[0].at, first.at);
    await expect(canvas).toHaveAttribute("data-pulsing", "false");

    await openLog();
    await page.evaluate(() => {
      const set = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) {
        if (key.startsWith("circle-os-state-v2")) throw new DOMException("Synthetic full device", "QuotaExceededError");
        return set.call(this, key, value);
      };
      const put = IDBObjectStore.prototype.put;
      IDBObjectStore.prototype.put = function (value, key) {
        if (this.name === "state") throw new DOMException("Synthetic full device", "QuotaExceededError");
        return put.call(this, value, key);
      };
    });
    const failed = page.waitForEvent("console", { predicate: message => message.text() === "Circle local state could not be saved." });
    await save(12, "A failed save");
    await failed;
    await home();
    assert.equal((await days())[0].sources.length, 1);
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    await page.reload();
    await expect(canvas).toHaveAttribute("data-ready", "true");
    await openLog();
    await save(13, "An edited walk", "A late walk");
    await home();
    assert.equal((await days())[0].at, first.at);
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    await openLog();
    await save(13, "", "An edited walk");
    await home();
    await expect.poll(days).toEqual([]);
  }, { account: imprintAccount, reducedMotion: "no-preference", clock: true });
});

test("a saved Protocol seal colors Home and a failed re-seal leaves the patch empty", { timeout: 90_000 }, async () => {
  await isolated(390, async (page, context) => {
    await page.evaluate(() => window.circle.updateState(state => {
      const a = window.api;
      state = a.startProtocolDraft(state, "imprint-phase").state;
      state = a.setProtocolDays(state, "imprint-phase", 3);
      state = a.addProtocolItem(state, "imprint-phase", "non-negotiable", "imprint-term").state;
      state = a.updateProtocolItem(state, "imprint-phase", "imprint-term", "Read a page");
      return a.beginProtocolRun(state, "imprint-phase", a.getDateKey());
    }));
    const nav = page.getByRole("navigation", { name: "Circle OS", exact: true });
    const canvas = page.getByRole("img", { name: "Activity colors on the accepted shape" });
    const box = page.locator(".os-habit-session");
    const keep = box.getByRole("button", { name: "Keep: Read a page", exact: true });
    const seal = box.getByRole("button", { name: "Completed today", exact: true });
    const days = () => page.evaluate(() => window.circle.localImprint.days);
    const pixels = () => canvas.evaluate(element => element.toDataURL());
    const home = async () => {
      await nav.getByRole("link", { name: "Home", exact: true }).click();
      await expect(canvas).toHaveAttribute("data-ready", "true");
    };
    const protocol = async () => {
      await nav.getByRole("link", { name: "Today", exact: true }).click();
      await openRoutineTool(page, "Protocol");
    };
    const observeSeal = async () => {
      await seal.click();
      await expect(box.getByText("Day 1 of 3 kept", { exact: true })).toBeVisible();
      await expect.poll(async () => (await days()).map(day => day.group)).toEqual(["protocol"]);
      await home();
      await expect(canvas).toHaveAttribute("data-pulsing", "true");
      await expect(canvas).toHaveAttribute("data-pulsing", "false");
    };

    await home();
    const empty = await pixels();
    await context.setOffline(true);
    await protocol();
    await keep.click();
    await expect(seal).toBeVisible();
    await home();
    assert.equal(await pixels(), empty);
    await protocol();
    await observeSeal();
    const [first] = await days();
    const colored = await pixels();
    assert.notEqual(colored, empty);
    await context.setOffline(false);
    await page.reload();
    await expect(canvas).toHaveAttribute("data-ready", "true");
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    assert.equal(await pixels(), colored);

    await protocol();
    await box.getByRole("button", { name: "Undo: Read a page", exact: true }).click();
    await expect.poll(days).toEqual([]);
    await home();
    assert.equal(await pixels(), empty);
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    await protocol();
    await keep.click();
    await observeSeal();
    assert.deepEqual(await days(), [first]);
    assert.equal(await pixels(), colored);

    await protocol();
    await box.getByRole("button", { name: "Undo: Read a page", exact: true }).click();
    await expect.poll(days).toEqual([]);
    await expect(keep).toHaveAttribute("aria-busy", "false");
    await keep.click();
    await expect(seal).toBeVisible();
    await page.evaluate(() => {
      const set = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) {
        if (key.startsWith("circle-os-state-v2")) throw new DOMException("Synthetic full device", "QuotaExceededError");
        return set.call(this, key, value);
      };
      const put = IDBObjectStore.prototype.put;
      IDBObjectStore.prototype.put = function (value, key) {
        if (this.name === "state") throw new DOMException("Synthetic full device", "QuotaExceededError");
        return put.call(this, value, key);
      };
    });
    const failed = page.waitForEvent("console", { predicate: message => message.text() === "Circle local state could not be saved." });
    await seal.click();
    await failed;
    await home();
    assert.equal(await pixels(), empty);
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    await page.reload();
    await expect(canvas).toHaveAttribute("data-ready", "true");
    assert.equal(await pixels(), empty);
    assert.deepEqual(await days(), []);
  }, { account: imprintAccount, reducedMotion: "no-preference" });
});

test("Home draws the sharper Imprint on a high-density screen and falls back when its asset fails", { timeout: 90_000 }, async () => {
  await isolated(390, async page => {
    const nav = page.getByRole("navigation", { name: "Circle OS", exact: true });
    const home = nav.getByRole("link", { name: "Home", exact: true });
    const today = nav.getByRole("link", { name: "Today", exact: true });
    const canvas = page.getByRole("img", { name: "Activity colors on the accepted shape" });
    const measure = () => canvas.evaluate(element => {
      const rect = element.getBoundingClientRect();
      return [element.width, element.height, rect.width, rect.height];
    });
    let requests = 0;
    const url = "**/os/home/imprint-art/bone-strands-1170?*";
    await page.route(url, async route => { requests++; await route.continue(); });
    await home.click();
    await expect(canvas).toHaveAttribute("data-ready", "true");
    assert.deepEqual(await measure(), [1170, 1755, 390, 585]);
    await today.click();
    await expect(canvas).toHaveCount(0);
    await home.click();
    await expect(canvas).toHaveAttribute("data-ready", "true");
    assert.deepEqual(await measure(), [1170, 1755, 390, 585]);
    assert.equal(requests, 1, "the decoded artwork is reused on return");

    await page.route(url, route => route.fulfill({ status: 404 }));
    await page.reload();
    await ready(page);
    await expect(canvas).toHaveAttribute("data-ready", "true");
    assert.deepEqual(await measure(), [390, 585, 390, 585]);
  }, { account: imprintAccount, deviceScaleFactor: 3 });
});

test("Home claims the Imprint pulse on arrival even when the artwork is delayed", { timeout: 90_000 }, async () => {
  await isolated(390, async page => {
    const nav = page.getByRole("navigation", { name: "Circle OS", exact: true });
    const home = nav.getByRole("link", { name: "Home", exact: true });
    const today = nav.getByRole("link", { name: "Today", exact: true });
    const canvas = page.getByRole("img", { name: "Activity colors on the accepted shape" });
    await page.evaluate(() => {
      window.imprintFrames = [];
      const put = CanvasRenderingContext2D.prototype.putImageData;
      CanvasRenderingContext2D.prototype.putImageData = function (frame, ...args) {
        if (this.canvas.matches(".imprint-loop-reference")) {
          let orange = 0;
          for (let index = 0; index < frame.data.length; index += 4) {
            orange += frame.data[index] - frame.data[index + 1];
          }
          window.imprintFrames.push(orange);
        }
        return put.call(this, frame, ...args);
      };
    });
    const frames = () => page.evaluate(() => {
      const values = window.imprintFrames;
      return { first: values[0], peak: Math.max(...values), settled: values.at(-1) };
    });
    let colorRequested = false;
    const colorLoad = Promise.withResolvers();
    await page.route(url => url.pathname === "/os/home/imprint-art/coordinates-strands-1170", async route => {
      colorRequested = true;
      await colorLoad.promise;
      await route.continue();
    });

    try {
      await page.getByRole("button", { name: "Note", exact: true }).click();
      await notePage(page).getByRole("textbox", { name: "Note title", exact: true }).fill("Note before a slow Home visit");
      await saved(page);
      await expect.poll(() => page.evaluate(() => window.writing.write.status)).toBe("saved");
      await page.clock.fastForward(6_000);
      await notePage(page).getByRole("textbox", { name: "Write a note", exact: true }).fill("I kept writing after the first autosave.");
      await accepted(page, "I kept writing after the first autosave.");
      await page.clock.fastForward(5_000);
      await home.click();
      await expect(page.getByRole("main", { name: "Home", exact: true })).toHaveCount(1);
      await expect.poll(() => colorRequested).toBe(true);
      const plain = page.locator(".imprint-home-art > img");
      await expect(plain).toBeVisible();
      await expect.poll(() => plain.evaluate(element => element.naturalWidth)).toBe(390);
      await expect(page.getByText("Loading artwork…", { exact: true })).toHaveCount(0);
      await expect(canvas).not.toHaveAttribute("data-ready", "true");
      await today.click();
      await expect(canvas).toHaveCount(0);
      await page.clock.fastForward(10_100);
      await home.click();
      await expect(canvas).not.toHaveAttribute("data-ready", "true");
    } finally {
      colorLoad.resolve();
    }

    await expect(canvas).toHaveAttribute("data-pulsing", "true");
    assert.deepEqual(await canvas.evaluate(element => [element.width, element.height]), [1170, 1755]);
    await page.clock.runFor(450);
    await expect(canvas).toHaveAttribute("data-pulsing", "true");
    const brightened = await canvas.evaluate(element => element.toDataURL());
    await page.clock.runFor(1_500);
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    const settled = await canvas.evaluate(element => element.toDataURL());
    assert.notEqual(brightened, settled);
    const firstNote = await frames();
    assert.ok(firstNote.first < firstNote.settled, "the first frame still shows the previous color");
    assert.ok(firstNote.peak > firstNote.settled, "the new color brightens before settling");

    await today.click();
    await home.click();
    await expect(canvas).toHaveAttribute("data-ready", "true");
    await expect(canvas).toHaveAttribute("data-pulsing", "false");

    await today.click();
    await expect(today).toHaveAttribute("aria-current", "page");
    await page.evaluate(async () => {
      const { owner } = window.writing;
      const [first] = Object.values((await window.api.load()).entries);
      const at = new Date().toISOString();
      const draft = {
        id: crypto.randomUUID(), entryId: crypto.randomUUID(), kind: "note", source: null,
        startedAt: at, attribution: first.versions[0].attribution,
        content: { title: "Repeat Note", body: "", tags: [] }, baseGeneration: 0, baseVersionId: null,
      };
      const commit = operation => window.writing.commit({
        ...operation, owner, at, operationId: crypto.randomUUID(),
      });
      await commit({ type: "write-draft", draft, expectedDraftVersion: 0 });
      await commit({ type: "save", draft: { ...draft, version: 1 } });
      window.imprintFrames = [];
    });
    await home.click();
    await expect(canvas).toHaveAttribute("data-pulsing", "true");
    await page.clock.runFor(1_700);
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    const repeatNote = await frames();
    assert.equal(repeatNote.first, firstNote.settled);
    assert.equal(repeatNote.settled, firstNote.settled);
    assert.ok(repeatNote.peak > repeatNote.settled, "a repeat Note lifts the same patch");
  }, { account: imprintAccount, reducedMotion: "no-preference", clock: true, deviceScaleFactor: 2 });
});

test("Home shows saved Imprint growth after reloading before the first visit", { timeout: 90_000 }, async () => {
  await isolated(390, async page => {
    const home = page.getByRole("navigation", { name: "Circle OS", exact: true })
      .getByRole("link", { name: "Home", exact: true });
    const canvas = page.getByRole("img", { name: "Activity colors on the accepted shape" });
    await page.getByRole("button", { name: "Note", exact: true }).click();
    await notePage(page).getByRole("textbox", { name: "Note title", exact: true }).fill("Note before reloading");
    await saved(page);
    await expect.poll(() => page.evaluate(() => window.writing.write.status)).toBe("saved");
    await page.reload();
    await ready(page);
    await home.click();
    await expect(canvas).toHaveAttribute("data-ready", "true");
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    assert.ok(await canvas.evaluate(element => {
      const { data } = element.getContext("2d").getImageData(0, 0, element.width, element.height);
      return data.some((value, index) => index % 4 === 0 && value - data[index + 1] > 50);
    }), "the saved Note leaves visible Orange");
  }, { account: imprintAccount, reducedMotion: "no-preference", clock: true });
});

test("3× Home pulses Notes and Routine together after a minute away", { timeout: 90_000 }, async () => {
  await isolated(390, async page => {
    const nav = page.getByRole("navigation", { name: "Circle OS", exact: true });
    const home = nav.getByRole("link", { name: "Home", exact: true });
    const canvas = page.getByRole("img", { name: "Activity colors on the accepted shape" });
    await page.evaluate(() => window.circle.updateState(state => {
      const added = window.api.addHabitDefinition(state);
      return window.api.updateHabitDefinitionParts(added.state, added.id, { action: "Read a page", identity: "A learner" });
    }));
    await page.getByRole("button", { name: "Note", exact: true }).click();
    await notePage(page).getByRole("textbox", { name: "Note title", exact: true }).fill("Two areas on Home");
    await saved(page);
    await expect.poll(() => page.evaluate(() => window.writing.write.status)).toBe("saved");
    await notePage(page).getByRole("button", { name: "Back", exact: true }).click();
    await openRoutineTool(page);
    await page.getByRole("button", { name: "Mark done: Read a page", exact: true }).click();
    await expect.poll(() => page.evaluate(() => window.circle.localImprint.days.some(day => day.group === "routine"))).toBe(true);
    await page.locator(".os-habit-session").getByRole("button", { name: "Back", exact: true }).click();
    await page.clock.fastForward(60_000);

    await page.evaluate(() => {
      window.strandFrames = [];
      const put = CanvasRenderingContext2D.prototype.putImageData;
      CanvasRenderingContext2D.prototype.putImageData = function (...args) {
        if (this.canvas.dataset.pulsing === "true") window.strandFrames.push(performance.now());
        return put.apply(this, args);
      };
    });
    await home.click();
    await expect(canvas).toHaveAttribute("data-pulse-groups", "notes routine");
    await expect(canvas).toHaveAttribute("data-pulsing", "true");
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    const timings = await page.evaluate(() => {
      const frames = window.strandFrames;
      const gaps = frames.slice(1).map((time, index) => time - frames[index]).sort((a, b) => a - b);
      return { frames: frames.length, medianMs: gaps[Math.floor(gaps.length / 2)], p95Ms: gaps[Math.floor(gaps.length * .95)] };
    });
    assert.ok(timings.frames > 8, "the two areas draw intermediate frames");
    console.log("3× Home frame intervals at 390px", timings);
    await canvas.screenshot({ path: "outputs/imprint/strands/home-390-3x.png" });
    await page.reload();
    await expect(canvas).toHaveAttribute("data-pulsing", "false");
    assert.deepEqual(await canvas.evaluate(element => [element.width, element.height]), [1170, 1755]);
  }, { account: imprintAccount, reducedMotion: "no-preference", clock: true, deviceScaleFactor: 3 });
});

test("another tab's correction requires review before Note autosave",{timeout:90_000},async()=>isolated(390,async(page,context)=>{
  const box=notePage(page);await box.getByRole("textbox",{name:"Note title",exact:true}).fill("Shared synthetic Note");await saved(page);await expect.poll(()=>page.evaluate(()=>window.writing.status)).toBe("ready");
  const other=await context.newPage();await open(other);await other.evaluate(()=>window.api.mount());await ready(other);const otherBox=notePage(other);
  await otherBox.getByRole("textbox",{name:"Write a note",exact:true}).fill("Other saved words.");await accepted(other,"Other saved words.");
  await box.getByRole("textbox",{name:"Write a note",exact:true}).fill("My unsaved words.");
  await expect.poll(()=>page.evaluate(async()=>Object.values((await window.api.load()).entries)[0].versions.length)).toBe(2);
  await expect(box.getByText("Review both copies",{exact:true})).toBeVisible();
  await expect(box.getByText("My unsaved words.",{exact:true})).toBeVisible();await expect(box.getByText("Other saved words.",{exact:true})).toBeVisible();
  await expect(box).not.toContainText(/draft|discard/i);await box.getByRole("button",{name:"Keep my text",exact:true}).click();await expect(box.getByRole("textbox",{name:"Write a note",exact:true})).toHaveValue("My unsaved words.");
  await accepted(page,"My unsaved words.");await expect.poll(()=>page.evaluate(async()=>Object.values((await window.api.load()).entries)[0].versions.length)).toBe(3);
}));

async function questSetupFixture(page) {
  await page.evaluate(()=>window.circle.updateState(s=>{
    const a=window.api,added=a.addHabitDefinition(s,"quest-existing-habit");s=a.updateHabitDefinitionParts(added.state,added.id,{action:"A habit already set",cue:"After breakfast",identity:"Someone who walks"});
    const runs=Object.fromEntries(Object.entries(s.chapters.runs).filter(([id])=>!id.startsWith("habit-building@")&&!id.startsWith("log-setup@")&&!id.startsWith("week-review@")));
    const at="2020-01-01T01:00:00.000Z",answers=[...s.profile.profileCase.survey.answers.filter(a=>!["routine-wake","routine-sleep"].includes(a.questionId)),...[["routine-wake","07:00"],["routine-sleep","23:00"]].map(([questionId,answer])=>({questionId,answer,answeredAt:at,updatedAt:at}))];
    return {...s,chapters:{...s.chapters,runs},profile:{...s.profile,profileCase:{...s.profile.profileCase,survey:{...s.profile.profileCase.survey,answers}}}};
  }));
  await page.evaluate(()=>window.goto("/os/mirror"));await ready(page);const box=page.locator(".quest-catalogue-apps");await box.scrollIntoViewIfNeeded();await logSettled(box);return box;
}

for(const [width,height]of[[360,667],[390,844]])test(`Quest setup status and reusable View Hide steps at ${width}px`,{timeout:90_000},async()=>isolated(width,async(page)=>{
  const box=await questSetupFixture(page);await expect(box.locator(".quest-count")).toContainText("4 of 5 steps");
  const before=await page.evaluate(()=>JSON.stringify({habits:window.circle.state.habits,days:window.circle.state.days,profile:window.circle.state.profile,chapters:window.circle.state.chapters,goals:window.circle.state.goals,protocol:window.circle.state.protocol,evidence:window.circle.state.evidence,outbox:window.circle.state.outbox}));
  for(let i=0;i<3;i++){
    await box.getByRole("button",{name:"View steps",exact:true}).tap();await expect(box.locator(".quest-steps")).toBeVisible();await logSettled(box);
    await box.getByRole("button",{name:"Hide steps",exact:true}).tap();await expect(box.locator(".quest-steps")).toHaveCount(0);await logSettled(box);
  }
  await box.getByRole("button",{name:"View steps",exact:true}).click();await logSettled(box);await box.screenshot({path:`outputs/quest-setup-${width}.png`});const setup=box.locator(".quest-step").filter({hasText:"Habit"});await expect(setup).toContainText("Already set up");
  await setup.click();await logSettled(box);await expect(box).toContainText("Already set up. No chapter answers were saved.");await expect(box.locator("form,input,textarea")).toHaveCount(0);
  await box.getByRole("button",{name:"History",exact:true}).click();await logSettled(box);await expect(box.getByLabel("Completed chapters").locator("button")).toHaveCount(4);
  await box.getByRole("button",{name:"Quests",exact:true}).click();await logSettled(box);await expect(box.locator(".quest-steps")).toBeVisible();
  const logStep=box.locator(".quest-step").nth(2);await expect(logStep).toContainText("Already set up");await logStep.click();await logSettled(box);await expect(box).toContainText("Already set up. No chapter answers were saved.");
  assert.equal(await page.evaluate(()=>JSON.stringify({habits:window.circle.state.habits,days:window.circle.state.days,profile:window.circle.state.profile,chapters:window.circle.state.chapters,goals:window.circle.state.goals,protocol:window.circle.state.protocol,evidence:window.circle.state.evidence,outbox:window.circle.state.outbox})),before);
  await page.evaluate(()=>{window.api.writePinnedChapter("habit-building");window.goto("/os");});await ready(page);await expect.poll(()=>page.evaluate(()=>window.api.readPinnedDoor())).toBe(null);await expect(page.locator(".os-habit-session")).toContainText("A habit already set");
  await page.evaluate(()=>window.goto("/os/mirror"));await ready(page);await page.evaluate(()=>{window.api.writePinnedChapter("log-setup");window.goto("/os");});await ready(page);await expect.poll(()=>page.evaluate(()=>window.api.readPinnedDoor())).toBe(null);await expect(page.locator(".os-log-session").getByRole("button",{name:"History",exact:true})).toBeVisible();
},{height,reducedMotion:width===390?"no-preference":"reduce"}));

test("Completed Quests open history and unfinished steps still launch",{timeout:90_000},async()=>isolated(390,async page=>{
  await page.evaluate(()=>window.goto("/os/mirror"));await ready(page);const box=page.locator(".quest-catalogue-apps");await logSettled(box);await expect(box.getByRole("button",{name:"View history",exact:true})).toBeVisible();
  await box.getByRole("button",{name:"View history",exact:true}).click();await logSettled(box);await expect(box.getByLabel("Completed chapters").locator("button")).toHaveCount(5);await box.screenshot({path:"outputs/completed-quest-history-390.png"});await box.getByLabel("Completed chapters").locator("button").first().click();await logSettled(box);await expect(box).toContainText("No chapter answers were saved.");
  await page.evaluate(()=>window.goto("/os"));await ready(page);await page.evaluate(()=>window.circle.updateState(s=>({...s,chapters:{...s.chapters,runs:Object.fromEntries(Object.entries(s.chapters.runs).filter(([id])=>!id.startsWith("profile-spark-01@")))}})));await page.evaluate(()=>window.goto("/os/mirror"));await ready(page);
  for(let i=0;i<2;i++){await box.evaluate(el=>el.dispatchEvent(new WheelEvent("wheel",{deltaX:500,deltaY:0,bubbles:true,cancelable:true})));await logSettled(box);}
  await expect(box.getByRole("button",{name:"View steps",exact:true})).toBeVisible();await box.getByRole("button",{name:"View steps",exact:true}).click();await logSettled(box);const first=box.locator(".quest-step").first();await expect(first).not.toContainText("Done");await first.click();await expect.poll(()=>page.evaluate(()=>window.api.readPinnedDoor())).toBe("chapter:profile-spark-01");await expect(page.locator(".quest-catalogue-apps")).toHaveCount(0);
}));

async function chapterArchive(page,{empty=false,long=false}={}) {
  await page.evaluate(({empty,long})=>window.circle.updateState(s=>{
    const runs={...s.chapters.runs},base=runs["day-one@3"],at="2020-01-02T04:00:00.000Z";
    for(const [id,run] of Object.entries(runs))if(id.startsWith("day-one@")||id.startsWith("week-review@"))runs[id]={...run,completedAt:"2019-01-01T04:00:00.000Z"};
    if(!empty){
      for(const [id,date] of [["day-one@3:history-one",at],["day-one@3:history-two","2020-02-02T04:00:00.000Z"]])runs[id]={...base,runId:id,status:"completed",completedAt:date,answers:Array.from({length:long?26:1},(_,i)=>({pageId:"old-question-"+i,answerKey:"old-key-"+i,questionSnapshot:"An original saved question "+i+"?",value:"Saved raw value",displaySnapshot:"An original saved answer "+i,answeredAt:date,changedAt:date}))};
      runs["week-review@999:missing"]={...base,runId:"week-review@999:missing",chapterId:"week-review",chapterVersion:999,status:"completed",completedAt:null,updatedAt:"2020-03-01T04:00:00.000Z",answers:[{pageId:"old",answerKey:"old",value:0,displaySnapshot:"",answeredAt:at,changedAt:at}]};
    }
    return {...s,chapters:{...s.chapters,runs}};
  }),{empty,long});
  await page.evaluate(()=>window.goto("/os/mirror"));await ready(page);
  const box=page.locator(".quest-catalogue-apps");await box.scrollIntoViewIfNeeded();await logSettled(box);
  await expect(box.getByRole("button",{name:"Chapter History",exact:true})).toHaveCount(0);
  const entry=box.getByRole("button",{name:"View history",exact:true}),target=await entry.boundingBox();assert.ok(target.width>=44&&target.height>=44);
  await entry.click();await expect(box.getByLabel("Completed chapters")).toBeVisible();await logSettled(box);return box;
}

for(const [width,height]of[[360,667],[390,844]])test(`Chapter history preserves answered runs without replay at ${width}px`,{timeout:90_000},async()=>isolated(width,async page=>{
  const box=await chapterArchive(page),list=box.getByLabel("Completed chapters");await expect(list.locator("button")).toHaveCount(5);await expect(box).not.toContainText(/Version \d/);
  const snapshot=()=>page.evaluate(async()=>JSON.stringify({profile:window.circle.state.profile,habits:window.circle.state.habits,tasks:window.circle.state.tasks,days:window.circle.state.days,goals:window.circle.state.goals,protocol:window.circle.state.protocol,chapters:window.circle.state.chapters,evidence:window.circle.state.evidence,outbox:window.circle.state.outbox,writing:await window.api.load()}));
  const before=await snapshot();const first=list.locator("button").first(),hit=await first.boundingBox();assert.ok(hit.width>=44&&hit.height>=44);await first.focus();await page.keyboard.press("Enter");await logSettled(box);
  const detail=box.getByLabel("Saved chapter answers");await expect(detail).not.toContainText(/Version \d/);await expect(detail.locator("time")).toHaveAttribute("datetime","2020-02-02T04:00:00.000Z");await expect(detail).toContainText("An original saved question 0?");await expect(detail).toContainText("An original saved answer 0");await expect(box.locator("form,input,textarea")).toHaveCount(0);
  await box.evaluate(el=>el.dispatchEvent(new WheelEvent("wheel",{deltaX:500,deltaY:0,bubbles:true,cancelable:true})));await expect(detail).toBeVisible();
  await box.screenshot({path:`outputs/chapter-history-${width}.png`});
  const m=await box.evaluate(el=>{const p=el.querySelector(".os-chapter-history-page");return {gap:p.querySelector(".os-page-heading").getBoundingClientRect().top-p.querySelector(".os-page-header-left").getBoundingClientRect().bottom,width:el.getBoundingClientRect().width,scrollWidth:el.scrollWidth};});assert.equal(m.gap,48);assert.ok(m.scrollWidth<=m.width+1);console.log("Chapter history",width,m);
  await box.getByRole("button",{name:"History",exact:true}).tap();await logSettled(box);await list.locator("button").last().tap();await logSettled(box);await expect(box).toContainText("Chapter title unavailable");await expect(detail).toContainText("Original question unavailable");await expect(detail).toContainText("Completion date not recorded");await expect(detail.getByText("0",{exact:true})).toBeVisible();
  await box.getByRole("button",{name:"History",exact:true}).click();await logSettled(box);await box.getByRole("button",{name:"Quests",exact:true}).click();await logSettled(box);await expect(box.getByRole("button",{name:"View history",exact:true})).toBeVisible();await expect(box.getByRole("button",{name:"Chapter History",exact:true})).toHaveCount(0);assert.equal(await snapshot(),before);
  await box.evaluate(el=>el.dispatchEvent(new WheelEvent("wheel",{deltaX:500,deltaY:0,bubbles:true,cancelable:true})));await logSettled(box);
  const chosenTitle=await box.locator(".quest-page .os-page-main h2").textContent();await box.getByRole("button",{name:"View history",exact:true}).click();await logSettled(box);await box.getByRole("button",{name:"Quests",exact:true}).click();await logSettled(box);await expect(box.locator(".quest-page .os-page-main h2")).toHaveText(chosenTitle);
  await page.reload({waitUntil:"domcontentloaded",timeout:60_000});await ready(page);await page.evaluate(()=>window.goto("/os/mirror"));await ready(page);await expect(box.locator(".quest-page .os-page-main h2")).toHaveText(chosenTitle);await box.getByRole("button",{name:"View history",exact:true}).click();await logSettled(box);await expect(list.locator("button")).toHaveCount(4);
},{height,reducedMotion:width===390?"no-preference":"reduce"}));

test("Chapter history is isolated, reads offline and handles empty/long records",{timeout:90_000},async()=>isolated(360,async(page,context)=>{
  let box=await chapterArchive(page,{long:true});await context.setOffline(true);await box.getByLabel("Completed chapters").locator("button").first().click();await logSettled(box);await expect(box).toContainText("An original saved answer 25");
  for(const width of [360,390]){await page.setViewportSize({width,height:667});await logSettled(box);const m=await box.evaluate(el=>({height:el.getBoundingClientRect().height,width:el.getBoundingClientRect().width,scrollWidth:el.scrollWidth,scrollers:[...el.querySelectorAll("*")].filter(n=>["auto","scroll"].includes(getComputedStyle(n).overflowY)&&n.scrollHeight>n.clientHeight+1).length}));assert.ok(m.height>480);assert.ok(m.scrollWidth<=m.width+1);assert.equal(m.scrollers,0);console.log("Long chapter history",width,m);}
  await context.setOffline(false);await page.evaluate(async()=>{const scope=window.api.activateAccountScope("synthetic-chapter-b");await window.api.saveCircleState(scope,window.api.fixture());});await expect.poll(()=>page.evaluate(()=>window.writing?.owner)).toBe("account:synthetic-chapter-b");await expect(box).not.toContainText("An original saved answer");
  await box.getByRole("button",{name:"View history",exact:true}).click();await logSettled(box);await box.getByLabel("Completed chapters").locator("button").first().click();await logSettled(box);await expect(box).toContainText("No chapter answers were saved.");await expect(box).not.toContainText(/Version \d/);
}));

for (const width of [360,390,416]) test(`Reflect overview opens its two panels at ${width}px`, {timeout:90_000}, () => isolated(width, async page => {
  await page.evaluate(() => window.goto("/os/mirror"));
  await ready(page);
  const overview = page.locator(".os-reflect-panels");
  const panels = overview.locator(".os-reflect-panel");
  await expect(panels).toHaveCount(2);
  await expect(overview.getByRole("button")).toHaveText([/Athena’s readings/, /What matters to me/, /What I’m learning/]);
  await expect(panels.first()).toContainText("Synthetic reading.");
  await expect(panels.first().locator("time")).toHaveCount(1);
  await expect(panels.last()).toContainText("No direction chosen yet.");
  await expect(overview).toHaveCSS("row-gap", "24px");
  await expect(panels.last()).toHaveCSS("padding-left", "24px");
  await expect(panels.last().locator("button").last()).toHaveCSS("border-top-color", "rgb(227, 107, 55)");
  const back = page.locator(".os-reflect-back").getByRole("button", {name:"Back", exact:true});
  for (const [label, target] of [["Athena’s readings", ".athena-reader-session"], ["What matters to me", ".vision-life-apps"], ["What I’m learning", ".os-reflect-empty"]]) {
    const opener = overview.getByRole("button", {name:label, exact:true});
    await opener.press("Enter");
    await expect(page.locator(target)).toBeVisible();
    await expect(back).toBeFocused();
    if (label === "Athena’s readings") {
      const reading = page.locator(target);
      await expect(reading.getByRole("heading", {name:"Athena's Reading", exact:true})).toBeVisible();
      await expect(reading.locator(".athena-reading-cover time")).toHaveCount(1);
      await expect(reading).toHaveCSS("backdrop-filter", "blur(12px) saturate(1.2)");
    }
    await back.click();
    await expect(opener).toBeFocused();
  }
  await page.evaluate(() => window.circle.updateState(state => ({ ...state, athenaMemory: {
    ...state.athenaMemory, reading:{cover:"",days:[],alive:[],shape:[]}, editions:[],
  }})));
  await expect(panels.first()).toContainText("No readings yet.");
  await expect(panels.first().locator("time")).toHaveCount(0);
  await expect(page.getByRole("heading", {name:"What should be better?"})).toHaveCount(0);
  await expect(page.getByRole("region", {name:"Chapter History", exact:true})).toHaveCount(0);
  const completedAt = "2026-11-30T08:00:00.000Z";
  await page.evaluate(completedAt => {
    const chapter = window.api.publishedChapters.find(item => item.id === "day-one");
    const run = { ...window.api.createChapterRun(chapter), runId:"reflect-history-fixture", status:"completed", completedAt,
      answers:[{pageId:"example",answerKey:"example",questionSnapshot:"What did you notice?",displaySnapshot:"A saved answer.",value:"A saved answer."}] };
    const unfinished = { ...window.api.createChapterRun(chapter), runId:"reflect-draft-fixture", status:"in-progress" };
    window.circle.updateState(state => ({ ...state, chapters:{...state.chapters, runs:{...state.chapters.runs,[run.runId]:run,[unfinished.runId]:unfinished}} }));
  }, completedAt);
  const runs = () => page.evaluate(() => window.circle.state.chapters.runs);
  await expect.poll(async () => (await runs())["reflect-history-fixture"]?.answers[0]?.value).toBe("A saved answer.");
  await page.reload();
  await ready(page);
  await page.evaluate(() => window.goto("/os/mirror"));
  await ready(page);
  await expect(panels).toHaveCount(2);
  await expect(page.getByRole("region", {name:"Chapter History", exact:true})).toHaveCount(0);
  await expect(page.getByRole("button", {name:"Resume Day One", exact:true})).toHaveCount(0);
  await expect(page.getByRole("heading", {name:"What should be better?"})).toHaveCount(0);
  const saved = await runs();
  assert.equal(saved["reflect-history-fixture"].answers[0].value,"A saved answer.");
  assert.equal(saved["reflect-draft-fixture"].status,"in-progress");
}));

async function feelingLedger(page) { return page.evaluate(async()=> (await import('/app/os/feeling-store.ts')).feelingTransaction(window.api.getAccountScope())); }
test('Feelings check-in recovers drafts and retries one durable offline moment',{timeout:120000},()=>isolated(390,async(page,context)=>{
  await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);
  const box=page.getByRole('region',{name:'Feelings',exact:true}),current=box.locator('.os-app-page.current');
  await box.getByRole('button',{name:'Check in',exact:true}).click();await expect(current.getByRole('heading',{name:'How do you feel right now?',exact:true})).toBeVisible();
  await expect(current.getByRole('button',{name:'Save',exact:true})).toBeDisabled();
  await current.getByRole('radio',{name:'0 out of 10',exact:true}).press('Home');
  await current.getByRole('button',{name:'Add a note',exact:true}).click();await current.getByRole('textbox',{name:'Note — optional',exact:true}).fill('A quiet pause.');
  await expect.poll(async()=> (await feelingLedger(page)).draft?.note).toBe('A quiet pause.');
  await current.getByRole('button',{name:'Back',exact:true}).click();assert.equal(Object.keys((await feelingLedger(page)).moments).length,0);
  await page.reload();await ready(page);await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);
  await box.getByRole('button',{name:'Check in',exact:true}).click();await expect(current.getByRole('radio',{name:'0 out of 10',exact:true})).toBeChecked();await expect(current.getByRole('textbox',{name:'Note — optional',exact:true})).toHaveValue('A quiet pause.');
  await context.setOffline(true);
  await page.evaluate(()=>{const put=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(value,...args){if(this.name==='feelings'&&value.draft===null&&Object.keys(value.moments || {}).length){IDBObjectStore.prototype.put=put;throw new DOMException('Synthetic feeling save failure','QuotaExceededError');}return put.call(this,value,...args);};});
  await current.getByRole('button',{name:'Save',exact:true}).click();await expect(current.getByRole('alert')).toContainText('Synthetic feeling save failure');
  const pending=(await feelingLedger(page)).draft.pending;assert.equal(Object.keys((await feelingLedger(page)).moments).length,0);
  await expect(current.getByRole('textbox',{name:'Note — optional',exact:true})).toHaveValue('A quiet pause.');
  await context.setOffline(false);await page.reload();await ready(page);await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);
  await box.getByRole('button',{name:'Check in',exact:true}).click();await expect(current.getByRole('textbox',{name:'Note — optional',exact:true})).toHaveValue('A quiet pause.');assert.deepEqual((await feelingLedger(page)).draft.pending,pending);await context.setOffline(true);
  await current.getByRole('button',{name:'Save',exact:true}).click();await expect(box.getByRole('button',{name:'Check in',exact:true})).toBeVisible();
  const saved=await feelingLedger(page);assert.equal(saved.draft,null);assert.equal(Object.keys(saved.moments).length,1);assert.deepEqual(Object.values(saved.moments)[0],pending);await expect(current.locator('.os-feelings-score')).toHaveText('0 / 10');await expect(current).toContainText('A quiet pause.');
  await context.setOffline(false);
  await box.getByRole('button',{name:'Check in',exact:true}).click();await expect(current.getByRole('button',{name:'Save',exact:true})).toBeDisabled();
  await current.getByRole('radio',{name:'0 out of 10',exact:true}).press('Home');await expect.poll(async()=> (await feelingLedger(page)).draft?.value).toBe(0);
  await current.getByRole('button',{name:'Save',exact:true}).click();await expect(box.getByRole('button',{name:'Check in',exact:true})).toBeVisible();assert.equal(Object.keys((await feelingLedger(page)).moments).length,2);
  await expect(current.locator('.os-feelings-moment')).toHaveCount(2);
  await page.screenshot({path:'outputs/feeling-checkin-saved-390.png',fullPage:true});
  await page.reload();await ready(page);await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);assert.equal(Object.keys((await feelingLedger(page)).moments).length,2);
  await box.getByRole('button',{name:'Check in',exact:true}).click();
  async function geometry(width) {
    await page.setViewportSize({width,height:844});
    await expect.poll(()=>box.evaluate(el=>Math.abs(el.querySelector('.os-app-window').getBoundingClientRect().height-el.querySelector('.os-app-page.current').getBoundingClientRect().height))).toBeLessThan(1);
    const metrics=await box.evaluate(el=>{const layout=el.querySelector('.os-app-page.current .os-page-layout'),body=layout.querySelector('.os-page-body');return {height:layout.getBoundingClientRect().height,anchor:body.getBoundingClientRect().top-layout.querySelector('.os-page-heading').getBoundingClientRect().bottom,padding:getComputedStyle(layout).paddingLeft,scrollers:[...layout.querySelectorAll('*')].filter(n=>['auto','scroll'].includes(getComputedStyle(n).overflowY)&&n.scrollHeight>n.clientHeight+1).length};});
    assert.equal(metrics.padding,'24px');assert.equal(metrics.scrollers,0);assert.ok(metrics.height>=344);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    console.log('Feeling geometry',width,JSON.stringify(metrics));await page.screenshot({path:'outputs/feeling-checkin-dial-'+width+'.png',fullPage:true});
  }
  await geometry(390);await geometry(320);
  await current.getByRole('button',{name:'Add a note',exact:true}).click();
  const longNote=Array.from({length:24},(_,i)=>'A saved draft line '+i).join('\n');
  await current.getByRole('textbox',{name:'Note — optional',exact:true}).fill(longNote);await expect.poll(async()=> (await feelingLedger(page)).draft?.note).toBe(longNote);
  await expect.poll(()=>current.getByRole('textbox',{name:'Note — optional',exact:true}).evaluate(el=>el.scrollHeight<=el.clientHeight+1)).toBe(true);
  await geometry(320);
  await current.getByRole('button',{name:'Back',exact:true}).click();await page.evaluate(async()=>{const scope=window.api.activateAccountScope('synthetic-feeling-new');await window.api.saveCircleState(scope,window.api.fixture());});
  await expect.poll(()=>page.evaluate(()=>window.writing?.owner)).toBe('account:synthetic-feeling-new');await expect(box).toContainText('No check-ins');assert.equal(Object.keys((await feelingLedger(page)).moments).length,0);
}));

test('Feeling dial drag stays inside its Page with normal motion',{timeout:90000},()=>isolated(320,async(page,context)=>{
  await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);
  const box=page.getByRole('region',{name:'Feelings',exact:true}),current=box.locator('.os-app-page.current');
  await box.getByRole('button',{name:'Check in',exact:true}).click();await expect(current.getByRole('heading',{name:'How do you feel right now?',exact:true})).toBeVisible();
  await expect.poll(()=>box.evaluate(el=>Math.abs(el.querySelector('.os-app-window').getBoundingClientRect().height-el.querySelector('.os-app-page.current').getBoundingClientRect().height))).toBeLessThan(1);
  const svg=await current.locator('.onboarding-feeling-control svg').boundingBox(),touch=await context.newCDPSession(page);
  const at=angle=>({x:svg.x+svg.width/2+svg.width*.375*Math.sin(angle*Math.PI/180),y:svg.y+svg.height/2-svg.height*.375*Math.cos(angle*Math.PI/180)});
  await touchTravel(touch,[0,20,40,60].map(at));await expect(current.getByRole('heading',{name:'How do you feel right now?',exact:true})).toBeVisible();await expect.poll(async()=> (await feelingLedger(page)).draft?.value).toBe(7);
  await current.getByRole('button',{name:'Back',exact:true}).click();await expect(box.getByRole('button',{name:'Check in',exact:true})).toBeVisible();assert.equal(Object.keys((await feelingLedger(page)).moments).length,0);await touch.detach();
},{reducedMotion:'no-preference'}));

test('Feeling stale tab cannot overwrite a newer durable draft',{timeout:90000},()=>isolated(390,async page=>{
  await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);
  const box=page.getByRole('region',{name:'Feelings',exact:true}),current=box.locator('.os-app-page.current');
  await box.getByRole('button',{name:'Check in',exact:true}).click();await current.getByRole('radio',{name:'5 out of 10',exact:true}).press('Home');
  await expect.poll(async()=> (await feelingLedger(page)).draft?.value).toBe(0);
  await page.evaluate(async()=>{const {feelingTransaction}=await import('/app/os/feeling-store.ts'),{changeFeelingDraft}=await import('/app/os/feeling-model.js');await feelingTransaction(window.api.getAccountScope(),state=>changeFeelingDraft(state,state.revision,{...state.draft,note:'Words saved by another tab'}));});
  await current.getByRole('button',{name:'Add a note',exact:true}).click();await current.getByRole('textbox',{name:'Note — optional',exact:true}).fill('My competing words');
  await expect(current.getByRole('alert')).toContainText('Another tab');await expect(current.getByRole('textbox',{name:'Note — optional',exact:true})).toHaveValue('My competing words');
  assert.equal((await feelingLedger(page)).draft.note,'Words saved by another tab');await expect(current.getByRole('button',{name:'Save',exact:true})).toBeDisabled();
  await current.getByRole('button',{name:'Use saved draft',exact:true}).click();await expect(current.getByRole('textbox',{name:'Note — optional',exact:true})).toHaveValue('Words saved by another tab');await current.getByRole('button',{name:'Back',exact:true}).click();
}));

for(const width of [390,320]) test('Outside tool headings preserve frame and content geometry at '+width,{timeout:120000},()=>isolated(width,async page=>{
  for(const name of ['Notes','Deep Thoughts','Routine','Protocol','Log','Week']) {
    await page.evaluate(()=>window.goto('/os/home'));
    await page.getByRole('navigation',{name:'Circle OS',exact:true}).getByRole('link',{name:'Today',exact:true}).click();
    await page.getByRole('button',{name:'Open tools',exact:true}).click();
    await page.getByRole('navigation',{name:'Tools',exact:true}).getByRole('button',{name:name==='Log'&&timetableFixture?'Timetable':name,exact:true}).click();
    if(name==='Routine'){
      const routine=page.locator('.os-routine-overview');
      await expect(routine.getByRole('heading',{name:'Habits',exact:true})).toBeVisible();
      await expect(routine.getByRole('heading',{name:'Tasks',exact:true})).toBeVisible();
      await page.locator('.os-routine-open .os-routine-swipe-cue button:visible').click();
      await expect(page.locator('.os-tool-heading:visible')).toHaveText('Protocol');
      await page.locator('.os-routine-open .os-routine-swipe-cue button:visible').click();
      await expect(routine).toBeVisible();
      continue;
    }
    const title=page.locator('.os-tool-heading:visible');
    const expected=name==='Log'&&timetableFixture?'Timetable':name;
    await expect(title).toHaveText(expected);
    await page.waitForFunction(()=>![...document.getAnimations()].some(animation=>animation.playState==='running'&&animation.effect?.getTiming().iterations!==Infinity));
    await expect(title).toHaveCSS('font-size','28px');
    await expect(title).toHaveCSS('font-weight','700');
    const metrics=await title.evaluate(el=>{
      const section=el.closest('.os-note-open,.os-routine-open,.os-log-open');
      const frame=section.querySelector('.os-swipe-session');
      const t=el.getBoundingClientRect(),f=frame.getBoundingClientRect();
      const current=frame.querySelector('.os-app-page.current .os-page-layout');
      return {left:t.left-f.left,gap:f.top-t.bottom,height:f.height,padding:current&&getComputedStyle(current).paddingLeft,overflow:document.documentElement.scrollWidth>innerWidth};
    });
    assert.ok(Math.abs(metrics.left)<1,JSON.stringify({name,...metrics}));
    assert.ok(Math.abs(metrics.gap-24)<1,JSON.stringify({name,...metrics}));
    assert.equal(metrics.padding,'24px');
    assert.ok(metrics.height>=344);
    assert.equal(metrics.overflow,false);
    const targets=await page.locator('.os-app-page.current:visible .os-page-header button:visible').evaluateAll(nodes=>nodes.map(node=>{const r=node.getBoundingClientRect(),s=getComputedStyle(node);return {text:node.textContent,width:r.width,height:r.height,size:s.fontSize,weight:s.fontWeight};}));
    for(const target of targets){assert.ok(target.width>=43.99&&target.height>=43.99,JSON.stringify({name,target}));assert.equal(target.size,'16px');assert.equal(target.weight,'700');}
    console.log('Outside heading',width,name,metrics);
    if(name==='Notes'){
      await page.getByRole('button',{name:'Add note',exact:true}).click();
      await expect(title).toHaveText('Notes');
      await page.getByRole('textbox',{name:'Note title',exact:true}).fill('Content title stays inside');
      await page.getByRole('textbox',{name:'Write a note',exact:true}).fill('Retained writing');
      await page.locator('.os-note-page').getByRole('button',{name:'Back',exact:true}).click();
      await expect(page.locator('.os-notes-panel').filter({hasText:'Retained writing'})).toBeVisible();
      await page.locator('.os-note-open .os-routine-swipe-cue button:visible').click();
      await expect(title).toHaveText('Deep Thoughts');
      await page.locator('.os-note-open .os-routine-swipe-cue button:visible').click();
      await expect(title).toHaveText('Notes');
    }
    if(name==='Routine'){
      await page.locator('.os-routine-open .os-routine-swipe-cue button:visible').click();
      await expect(title).toHaveText('Protocol');
      await page.locator('.os-routine-open .os-routine-swipe-cue button:visible').click();
      await expect(title).toHaveText('Routine');
    }
    if(name==='Protocol'){
      await page.getByRole('button',{name:'Start a phase',exact:true}).click();
      await expect(title).toHaveText('Protocol');
      await expect(page.getByRole('textbox',{name:'Protocol name',exact:true})).toBeVisible();
    }
  }
}));

test('Habit and Task previews keep Action and Cue above the keyboard',{timeout:90000},()=>isolated(390,async page=>{
  await page.evaluate(()=>window.circle.updateState(s=>{
    const a=window.api;
    s=a.updateHabitDefinitionParts(a.addHabitDefinition(s,'keyboard-habit').state,'keyboard-habit',{action:'Read ten pages',cue:'After breakfast',identity:'A reader'});
    return a.updateTask(a.addTask(s,'keyboard-task').state,'keyboard-task','Book the dentist');
  }));
  const dashboard=page.locator('.os-today-dashboard');
  for(const name of ['Book the dentist','After breakfast']){
    await dashboard.getByRole('button',{name,exact:true}).click();
    const form=dashboard.getByRole('form',{name:'Edit item',exact:true});
    const field=form.getByRole('textbox',{name:name==='After breakfast'?'Cue':'Action',exact:true});
    await expect(field).toBeFocused();
    await page.evaluate(()=>{Object.defineProperty(visualViewport,'height',{configurable:true,value:350});visualViewport.dispatchEvent(new Event('resize'));});
    await expect.poll(()=>field.evaluate(el=>{const r=el.getBoundingClientRect();return r.top>=visualViewport.offsetTop&&r.bottom<=visualViewport.offsetTop+visualViewport.height;})).toBe(true);
    await field.fill(name+' updated');
    await form.getByRole('button',{name:'Close edit'}).click();
    await dashboard.getByRole('button',{name,exact:true}).click();
    await expect(field).toHaveValue(name+' updated');
    await form.getByRole('button',{name:'Save',exact:true}).click();
  }
}));

test('Writing keyboard viewport keeps preview fields visible and Notes starts on Body',{timeout:90000},()=>isolated(390,async page=>{
  await page.getByRole('region',{name:'Note',exact:true}).getByRole('button',{name:'Note',exact:true}).click();
  const add=page.getByRole('button',{name:'Add note',exact:true});
  await add.scrollIntoViewIfNeeded();
  await page.evaluate(()=>document.addEventListener('click',event=>{if(event.target.closest('.os-notes-add'))window.bodyFocusedDuringTap=document.activeElement?.getAttribute('aria-label')==='Write a note';}));
  await add.tap();
  assert.equal(await page.evaluate(()=>window.bodyFocusedDuringTap),true);
  const body=page.getByRole('textbox',{name:'Write a note',exact:true});
  await expect(body).toBeFocused();
  await page.evaluate(()=>{Object.defineProperty(visualViewport,'height',{configurable:true,value:350});visualViewport.dispatchEvent(new Event('resize'));});
  await body.fill('A recoverable keyboard note');
  await expect.poll(()=>body.evaluate(el=>{const r=el.getBoundingClientRect();return r.top>=visualViewport.offsetTop&&r.bottom<=visualViewport.offsetTop+visualViewport.height;})).toBe(true);
  await page.getByRole('button',{name:'Back',exact:true}).click();
  await expect(page.locator('.os-notes-panel').filter({hasText:'A recoverable keyboard note'})).toBeVisible();
}, {reducedMotion:'no-preference'}));

test('Feelings day journal reads distinct notes with compact Today date controls',{timeout:90000},()=>isolated(390,async(page,context)=>{
  const cellStyle=locator=>locator.evaluate(el=>{const props=['borderRadius','backgroundColor','color','boxShadow','fontSize','fontWeight','lineHeight','paddingTop','paddingBottom','borderTopWidth'];const style=node=>Object.fromEntries(props.map(key=>[key,getComputedStyle(node)[key]]));return {button:style(el),weekday:style(el.querySelector('span')),date:style(el.querySelector('strong')),dot:getComputedStyle(el.querySelector('i')).backgroundColor};});
  const todaySelectedStyle=await cellStyle(page.locator('.os-today-dashboard .os-day-rail button[aria-pressed=true]'));
  const todayPlainStyle=await cellStyle(page.locator('.os-today-dashboard .os-day-rail button[aria-pressed=false]').first());
  const todayRange=await page.locator('.os-today-dashboard .os-day-range').textContent();
  const todayCellWidth=await page.locator('.os-today-dashboard .os-day-rail button').first().evaluate(el=>el.getBoundingClientRect().width);
  const dateStyle=await page.locator('.os-today-dashboard .os-day-range').evaluate(el=>{const s=getComputedStyle(el);return [s.fontFamily,s.fontSize,s.fontWeight,s.lineHeight,s.color];});
  if(timetableFixture){await page.locator('.os-today-dashboard').getByRole('region',{name:'Timetable',exact:true}).locator('.os-day-section-title button').click();const range=page.locator('.os-timetable-page .os-day-range');await expect(range).toHaveText(todayRange);assert.deepEqual(await range.evaluate(el=>{const s=getComputedStyle(el);return [s.fontFamily,s.fontSize,s.fontWeight,s.lineHeight,s.color];}),dateStyle);}
  await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);
  const box=page.getByRole('region',{name:'Feelings',exact:true});
  await expect(box.locator('.os-feelings-range > span')).toHaveText(todayRange);
  assert.deepEqual(await box.locator('.os-feelings-range > span').evaluate(el=>{const s=getComputedStyle(el);return [s.fontFamily,s.fontSize,s.fontWeight,s.lineHeight,s.color];}),dateStyle);
  await expect(box.locator('.os-feelings-journal .os-feelings-empty')).toHaveText('No check-ins');
  await expect(box.locator('.os-feelings-empty')).toHaveCSS('color','rgba(241, 239, 232, 0.65)');
  await page.evaluate(async()=>{const {feelingTransaction}=await import('/app/os/feeling-store.ts');const day=window.circle.dateKey;await feelingTransaction(window.api.getAccountScope(),s=>({...s,moments:Object.fromEntries([0,6,6,10].map((value,i)=>[String(i),{id:String(i),value,note:'Private saved note',day,at:day+'T12:00:00Z',timeZone:'UTC',occurrenceAt:null}]))}));window.api.mount();});
  for(const width of [390,320]) {
    await page.setViewportSize({width,height:844});
    if(width===390){await page.reload();await ready(page);await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);}
    await expect(box.locator('.os-feelings-moment')).toHaveCount(4);
    const cellWidth=await box.locator('.os-feelings-days button').first().evaluate(el=>el.getBoundingClientRect().width);
    assert.ok(Math.abs(cellWidth-(width===390?todayCellWidth:44))<1);
    await expect(box.locator('.os-feelings-days')).toHaveCSS('scrollbar-width','none');
    assert.deepEqual(await box.locator('.os-feelings-days button > span:first-child').allTextContents(),['Mon','Tue','Wed','Thu','Fri','Sat','Sun']);
    assert.deepEqual(await cellStyle(box.locator('.os-feelings-days button[aria-pressed=true]')),todaySelectedStyle);
    assert.deepEqual(await cellStyle(box.locator('.os-feelings-days button[aria-pressed=false]').first()),todayPlainStyle);
    await expect(box.locator('.os-feelings-score')).toHaveText(['0 / 10','6 / 10','6 / 10','10 / 10']);
    await expect(box.locator('.os-feelings-note')).toHaveText(Array(4).fill('Private saved note'));
    const before=await feelingLedger(page);
    const dates=box.getByRole('navigation',{name:'Feeling day',exact:true}).getByRole('button');
    for(const date of await dates.all()){const r=await date.boundingBox();assert.ok(r.width>=43.99&&r.height>=43.99);}
    await box.getByRole('button',{name:'Previous feeling week',exact:true}).click();await expect(box).toContainText('No check-ins');
    await logSettled(box.locator('.os-swipe-session'));console.log('Empty journal height',width,(await box.locator('.os-swipe-session').boundingBox()).height);
    await box.getByRole('button',{name:'This week',exact:true}).click();await expect(box.locator('.os-feelings-moment')).toHaveCount(4);
    if(width===320){
      const strip=box.getByRole('navigation',{name:'Feeling day',exact:true});await strip.evaluate(el=>{el.scrollLeft=0;});await strip.scrollIntoViewIfNeeded();
      const r=await strip.boundingBox(),touch=await context.newCDPSession(page);
      await touchTravel(touch,Array.from({length:8},(_,i)=>({x:r.x+r.width-10-i*12,y:r.y+r.height/2})));
      await touch.detach();await expect.poll(()=>strip.evaluate(el=>el.scrollLeft)).toBeGreaterThan(0);
      await expect(box.getByRole('button',{name:'Check in',exact:true})).toBeVisible();
      const selected=strip.getByRole('button',{pressed:true});await selected.focus();await selected.press('Enter');
    }
    assert.deepEqual(await feelingLedger(page),before);
    const metrics=await box.evaluate(el=>{const frame=el.querySelector('.os-swipe-session').getBoundingClientRect(),buttons=[...el.querySelectorAll('.os-feelings-period > button')],left=buttons[0].querySelector('svg').getBoundingClientRect(),right=buttons[1].querySelector('svg').getBoundingClientRect(),check=el.querySelector('.os-feelings-preview .os-page-footer-navigation button').getBoundingClientRect();return {left:left.left-frame.left-1,right:frame.right-right.right-1,centre:(check.left+check.right-frame.left-frame.right)/2};});
    assert.equal(metrics.left,24);assert.equal(metrics.right,24);assert.ok(Math.abs(metrics.centre)<1);console.log('Simplified Feelings',width,metrics);
    const geometry=await box.evaluate(el=>{const p=el.querySelector('.os-app-page.current .os-page-layout'),body=p.querySelector('.os-page-body');return {height:p.getBoundingClientRect().height,anchor:body.getBoundingClientRect().top-p.getBoundingClientRect().top,padding:getComputedStyle(p).paddingLeft,scrollers:[...p.querySelectorAll('*')].filter(n=>['auto','scroll'].includes(getComputedStyle(n).overflowY)&&n.scrollHeight>n.clientHeight+1).length};});
    assert.equal(geometry.padding,'24px');assert.equal(geometry.scrollers,0);assert.ok(Math.abs(geometry.anchor-24)<.01);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));console.log('Journal geometry',width,geometry);
    await box.screenshot({path:`outputs/feelings-journal-${width}.png`});
  }
  await box.getByRole('button',{name:'Check in',exact:true}).click();
  const current=box.locator('.os-app-page.current'),add=current.getByRole('button',{name:'Add a note',exact:true}),save=current.getByRole('button',{name:'Save',exact:true});
  await expect(add).toHaveCSS('color','rgb(227, 107, 55)');
  const a=await add.boundingBox(),s=await save.boundingBox();console.log('Add note to Save gap',s.y-a.y-a.height);assert.ok(s.y-a.y-a.height<=25);
  await current.getByRole('radio',{name:'0 out of 10',exact:true}).press('Home');
  await save.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
  assert.ok(await save.evaluate(el=>{const r=el.getBoundingClientRect();return el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));}),'Save can be scrolled clear of the fixed navigation');
  await box.screenshot({path:'outputs/feelings-journal-composer-320.png'});
  await current.getByRole('button',{name:'Back',exact:true}).click();
  await box.getByRole('button',{name:'Previous feeling week',exact:true}).click();
  await box.getByRole('button',{name:'Check in',exact:true}).click();
  await current.getByRole('radio',{name:'0 out of 10',exact:true}).press('Home');
  await page.evaluate(()=>{document.addEventListener('click',event=>{if(event.target.closest('.os-feelings-note-toggle'))window.noteFocusedDuringTap=document.activeElement?.matches('.os-feelings-note-field textarea');},{once:true});});
  await add.click();assert.equal(await page.evaluate(()=>window.noteFocusedDuringTap),true,'note focus happens during the original tap');
  await expect(current.getByRole('textbox',{name:'Note — optional',exact:true})).toBeFocused();await expect(current.locator('.os-feelings-note-field')).toHaveText('');
  const longNote=Array.from({length:16},(_,i)=>'Journal line '+i).join('\n');
  await current.getByRole('textbox',{name:'Note — optional',exact:true}).fill(longNote);await save.click();
  await expect(current.locator('.os-feelings-moment')).toHaveCount(5);await expect(current.locator('.os-feelings-note').filter({hasText:'Journal line 0'})).toHaveText(longNote);
  await expect(box.getByRole('button',{name:'This week',exact:true})).toHaveCount(0);
  const longGeometry=await current.evaluate(el=>{const layout=el.querySelector('.os-page-layout');return {height:layout.getBoundingClientRect().height,scrollers:[...layout.querySelectorAll('*')].filter(n=>['auto','scroll'].includes(getComputedStyle(n).overflowY)&&n.scrollHeight>n.clientHeight+1).length};});
  assert.equal(longGeometry.scrollers,0);console.log('Long journal geometry',longGeometry);
  await page.reload();await ready(page);await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);await expect(box.locator('.os-feelings-note').filter({hasText:'Journal line 0'})).toHaveText(longNote);
}));

test('Reflect audit measures navigation and writing roles',{timeout:90000},()=>isolated(390,async page=>{
  await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);
  for(const width of [390,320]) {
    await page.setViewportSize({width,height:844});
    const box=page.getByRole('region',{name:'Feelings',exact:true}),check=box.getByRole('button',{name:'Check in',exact:true});
    await expect(check).toHaveCSS('font-size','16px');await expect(check).toHaveCSS('font-weight','700');
    await expect(page.locator('.os-reflect-row-copy time')).toHaveCSS('font-size','12px');
    await check.click();const current=box.locator('.os-app-page.current');
    const back=current.getByRole('button',{name:'Back',exact:true});await expect(back).toBeVisible();
    assert.equal(await back.locator('..').getAttribute('class'),'os-page-header-left');
    const metrics=await back.evaluate(el=>{const b=el.getBoundingClientRect(),p=el.closest('.os-page-layout').getBoundingClientRect();return {anchor:b.left-p.left,height:b.height,width:b.width};});
    assert.ok(Math.abs(metrics.anchor-24)<.01);assert.ok(metrics.height>=43.99 && metrics.width>=43.99);console.log('Reflect Back',width,metrics);
    const heading=current.getByRole('heading',{name:'How do you feel right now?',exact:true});
    await expect(heading).toHaveCSS('font-size','28px');await expect(heading).toHaveCSS('font-weight','700');await expect(heading).toHaveCSS('line-height','33.6px');
    const spacing=await current.evaluate(el=>{const box=selector=>el.querySelector(selector).getBoundingClientRect();return {headerToHeading:box('.os-page-heading').top-box('.os-page-header').bottom,headingToBody:box('.os-page-body').top-box('.os-page-heading').bottom,mainToSub:box('.os-feelings-note-area').top-box('.os-feelings-composer').bottom,bodyToFooter:box('.os-page-footer').top-box('.os-page-body').bottom};});
    for(const gap of Object.values(spacing))assert.ok(Math.abs(gap-24)<.01);console.log('Feeling shared spacing',width,spacing);
    const addNote=current.getByRole('button',{name:'Add a note',exact:true});if(await addNote.count())await addNote.click();
    const note=current.getByRole('textbox',{name:'Note — optional',exact:true});await note.fill('Synthetic audit note');
    await expect(note).toHaveCSS('border-top-width','0px');await expect(note).toHaveCSS('font-size','18px');await expect(note).toHaveCSS('line-height','27px');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await box.screenshot({path:`outputs/reflect-audit-${width}.png`});await back.click();
    await page.getByRole('button',{name:'Athena’s readings',exact:true}).click();
    const outerBack=page.locator('.os-reflect-back button');await expect(outerBack).toBeVisible();
    const outer=await outerBack.boundingBox();assert.ok(Math.abs(outer.x-24)<.01);assert.ok(outer.height>=43.99);
    await outerBack.click();
  }
}));

test('Gratitude history tap and slide keeps records and frame safe',{timeout:120000},()=>isolated(390,async(page,context)=>{
  await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);
  const region=page.getByRole('region',{name:'Gratitude',exact:true}),session=region.locator('.os-swipe-session'),current=region.locator('.os-app-page.current');
  await expect(region.getByRole('button',{name:'Your moments',exact:true})).toBeEnabled();
  await page.evaluate(async()=>{
    const {gratitudeTransaction}=await import('/app/os/gratitude-store.ts'),{gratitudeMoment,prepareGratitude,acceptGratitude}=await import('/app/os/gratitude-model.js'),{shiftDateKey}=await import('/app/os/gratitude-history-model.js');
    const day=window.circle.dateKey,first=day.slice(0,7)+'-01';
    for(const [id,date,time] of [['a',day,'12:00:00'],['a2',day,'12:00:30'],['b',day,'12:01:00'],['b2',day,'12:02:00'],['b3',day,'12:03:00'],['c',shiftDateKey(day,-1),'10:00:00'],['d',first,'14:00:00']]){
      const m=gratitudeMoment(id,date+'T'+time+'.000Z','UTC');await gratitudeTransaction(window.api.getAccountScope(),s=>acceptGratitude(prepareGratitude(s,m),m));
    }
  });
  const snapshot=()=>page.evaluate(async()=>JSON.stringify(await (await import('/app/os/gratitude-store.ts')).gratitudeTransaction(window.api.getAccountScope())));
  const before=await snapshot(),weekCount=await page.evaluate(async()=>{const {historyMarks}=await import('/app/os/gratitude-history-model.js'),state=await (await import('/app/os/gratitude-store.ts')).gratitudeTransaction(window.api.getAccountScope());return historyMarks(state.moments,'Week',window.circle.dateKey,268).length;});
  await region.getByRole('button',{name:'Your moments',exact:true}).click();await logSettled(session);
  const back=current.getByRole('button',{name:'Back to gratitude',exact:true});await expect(back.locator('..')).toHaveClass('os-page-header-left');
  const backMetrics=await back.evaluate(el=>{const b=el.getBoundingClientRect(),p=el.closest('.os-page-layout').getBoundingClientRect();return {anchor:b.left-p.left,width:b.width,height:b.height};});
  assert.ok(Math.abs(backMetrics.anchor-24)<.01&&backMetrics.width>=44&&backMetrics.height>=44);
  const plot=()=>current.locator('.os-gratitude-drawing');
  async function point(id){await plot().evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));const r=await current.locator('[data-gratitude-mark="'+id+'"]').boundingBox();return {x:r.x+r.width/2-5,y:r.y+r.height/2};}
  for(const width of [390,320]){
    await page.setViewportSize({width,height:844});await current.getByRole('button',{name:'Week',exact:true}).click();
    const start=await point('a'),touch=await context.newCDPSession(page);
    await touchTravel(touch,[start,{x:start.x+13,y:start.y},{x:start.x+26,y:start.y}]);await expect(current.locator('.os-gratitude-time')).toHaveText('12:02 PM');
    await touchTravel(touch,[start],true);await expect(current.locator('.os-gratitude-time')).toHaveText('12:02 PM');
    const selectedSlider=current.locator('[role="slider"][aria-valuetext="12:02 PM"]');await selectedSlider.focus();await page.keyboard.press('ArrowRight');await expect(current.locator('.os-gratitude-time')).toHaveText('12:03 PM');await page.keyboard.press('Home');await expect(current.locator('.os-gratitude-time')).toHaveText('12:00 PM');await page.keyboard.press('End');await expect(current.locator('.os-gratitude-time')).toHaveText('12:03 PM');
    // A vertical drag belongs to document scrolling and restores the previous selection.
    const vertical=await point('a'),scrollBefore=await page.evaluate(()=>scrollY);
    await touchTravel(touch,Array.from({length:8},(_,i)=>({x:vertical.x,y:vertical.y-i*15})));await page.waitForTimeout(100);
    await expect(current.locator('.os-gratitude-time')).toHaveText('12:03 PM');assert.ok(await page.evaluate(previous=>scrollY>previous,scrollBefore));await touch.detach();
    await current.getByRole('button',{name:'Day',exact:true}).click();const dayStart=await point('a');await page.mouse.move(dayStart.x,dayStart.y);await page.mouse.down();await page.mouse.move(dayStart.x+13,dayStart.y,{steps:4});await page.mouse.up();await expect(current.locator('.os-gratitude-centre')).toHaveText('12:01 PM');
    await current.getByRole('slider',{name:'Select gratitude time',exact:true}).focus();await page.keyboard.press('End');await expect(current.locator('.os-gratitude-centre')).toHaveText('12:03 PM');
    await current.getByRole('button',{name:'Month',exact:true}).click();const first=await point((await page.evaluate(()=>window.circle.dateKey)).slice(0,7)+'-01');await page.mouse.click(first.x,first.y);
    const date=current.locator('.os-gratitude-selection button');await expect(date).toHaveCSS('color','rgb(241, 239, 232)');await expect(date.locator('span')).toHaveCSS('color','rgb(227, 107, 55)');
    const heights=[];for(const scale of ['Month','Week','Day']){await current.getByRole('button',{name:scale,exact:true}).click();await logSettled(session);heights.push((await session.boundingBox()).height);}
    assert.ok(Math.max(...heights)-Math.min(...heights)<1);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));console.log('Gratitude scrub frames',width,heights);
    assert.equal(await snapshot(),before);await region.screenshot({path:'outputs/gratitude-scrub-day-'+width+'.png'});
  }
  await current.getByRole('button',{name:'Month',exact:true}).click();const first=await point((await page.evaluate(()=>window.circle.dateKey)).slice(0,7)+'-01');await page.mouse.click(first.x,first.y);await current.locator('.os-gratitude-selection button').click();await expect(current.getByRole('button',{name:'Day',exact:true})).toHaveAttribute('aria-pressed','true');
  await current.getByRole('slider',{name:'Select gratitude time',exact:true}).focus();await page.keyboard.press('Home');await expect(current.locator('.os-gratitude-centre')).toHaveText('2:00 PM');
  await current.getByRole('button',{name:'Week',exact:true}).click();await current.getByRole('button',{name:'Previous gratitude period',exact:true}).click();await current.getByRole('button',{name:'Current gratitude period',exact:true}).click();
  await context.setOffline(true);await current.getByRole('button',{name:'Month',exact:true}).click();assert.equal(await snapshot(),before);await context.setOffline(false);
  await current.getByRole('button',{name:'Back to gratitude',exact:true}).click();await logSettled(session);await session.scrollIntoViewIfNeeded();const rect=await session.boundingBox(),touch=await context.newCDPSession(page);
  await touchTravel(touch,Array.from({length:8},(_,i)=>({x:rect.x+rect.width*(.8-i*.08),y:rect.y+12})));await touch.detach();await expect(current.getByRole('button',{name:'Month',exact:true})).toBeVisible();assert.equal(await snapshot(),before);
  await current.getByRole('button',{name:'Back to gratitude',exact:true}).click();
  await page.evaluate(()=>{const get=IDBObjectStore.prototype.get;IDBObjectStore.prototype.get=function(...args){if(this.name==='gratitude'){IDBObjectStore.prototype.get=get;throw Error('Synthetic gratitude read failure');}return get.apply(this,args);};});
  await region.getByRole('button',{name:'Your moments',exact:true}).click();await expect(region.getByRole('alert')).toContainText('Couldn’t open your moments');await region.getByRole('button',{name:'Try again',exact:true}).click();await expect(current.getByRole('button',{name:'Month',exact:true})).toBeVisible();assert.equal(await snapshot(),before);
  await current.getByRole('button',{name:'Week',exact:true}).click();await current.getByRole('button',{name:'Previous gratitude period',exact:true}).click();await current.getByRole('button',{name:'Back to gratitude',exact:true}).click();
  await region.getByRole('button',{name:"Tap when you're grateful.",exact:true}).click();await expect(region.locator('.os-gratitude-wave')).toHaveCount(1);await region.getByRole('button',{name:'Your moments',exact:true}).click();await expect(current.getByRole('button',{name:'Week',exact:true})).toHaveAttribute('aria-pressed','true');await expect(current.locator('.os-gratitude-dot')).toHaveCount(weekCount+1);
  await page.reload();await ready(page);await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);await region.getByRole('button',{name:'Your moments',exact:true}).click();await expect(current.locator('.os-gratitude-dot')).toHaveCount(weekCount+1);
  await page.evaluate(async()=>{const scope=window.api.activateAccountScope('gratitude-history-other');await window.api.saveCircleState(scope,window.api.fixture());});
  await region.getByRole('button',{name:'Your moments',exact:true}).click();await expect(current.locator('.os-gratitude-no-moments')).toHaveText('No moments');await expect(current.getByRole('slider')).toHaveCount(0);
}));

test('Reflect backend retries saved records and restores them on a fresh device without drafts',{timeout:120000},async()=>{
 let remoteHeads;
 await isolated(390,async page=>{
  remoteHeads=await page.evaluate(async()=>{
   const {syncReflect}=await import('/app/os/reflect-sync.ts'),{gratitudeTransaction}=await import('/app/os/gratitude-store.ts'),{feelingTransaction}=await import('/app/os/feeling-store.ts');
   const g=await import('/app/os/gratitude-model.js'),f=await import('/app/os/feeling-model.js'),scope=window.api.getAccountScope(),at=new Date().toISOString();
   await gratitudeTransaction(scope,s=>{const m=g.gratitudeMoment('sync-gratitude',at,'UTC');s=g.acceptGratitude(g.prepareGratitude(s,m),m);s=g.changeGratitudeDraft(s,m.id,0,'Saved thanks');return g.saveGratitudeNote(s,m.id,1,'Saved thanks',at);});
   await feelingTransaction(scope,s=>{s=f.changeFeelingDraft(s,s.revision,{id:'sync-feeling',value:0,note:'Saved feeling'});s=f.prepareFeeling(s,s.revision,at,'UTC');s=f.acceptFeeling(s,s.draft.pending);return f.changeFeelingDraft(s,s.revision,{id:'private-draft',value:5,note:'Private draft words'});});
   const heads={};let fail=true;
   async function rpc(op){
    if(op.type==='inventory')return Object.values(heads).sort((a,b)=>(a.kind+':'+a.id).localeCompare(b.kind+':'+b.id));
    const key=op.kind+':'+op.id;
    if(op.type==='moment')heads[key]??={owner:scope.accountId,kind:op.kind,id:op.id,moment:op.moment,notes:[],main:null,revision:0};
    if(op.type==='note'){const h=heads[key];if(!h.notes.some(n=>n.id===op.note.id)){h.notes.push(op.note);h.main??=op.note.id;h.revision++;}if(fail){fail=false;throw Error('Synthetic lost reply');}}
    return structuredClone(heads[key]);
   }
   try{await syncReflect(scope,rpc);}catch{}
   const retained=await gratitudeTransaction(scope);if(retained.notes['sync-gratitude'].text!=='Saved thanks')throw Error('Local save lost');
   await syncReflect(scope,rpc);
   if((await feelingTransaction(scope)).draft.note!=='Private draft words')throw Error('Draft changed');
   return Object.values(heads);
  });
  assert.equal(remoteHeads.length,2);assert.equal(remoteHeads.find(h=>h.kind==='gratitude').notes.length,1);assert.ok(!JSON.stringify(remoteHeads).includes('Private draft words'));
 });
 await isolated(320,async page=>{
  const restored=await page.evaluate(async heads=>{
   const {syncReflect}=await import('/app/os/reflect-sync.ts'),{feelingTransaction}=await import('/app/os/feeling-store.ts'),{gratitudeTransaction}=await import('/app/os/gratitude-store.ts');
   const scope=window.api.getAccountScope();await syncReflect(scope,async op=>{if(op.type!=='inventory')throw Error('Unexpected fresh-device upload');return heads;});
   return {f:await feelingTransaction(scope),g:await gratitudeTransaction(scope)};
  },remoteHeads);
  assert.equal(restored.f.moments['sync-feeling'].value,0);assert.equal(restored.f.draft,null);assert.equal(restored.g.cloud['sync-gratitude'].head.notes[0].text,'Saved thanks');
  await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);
  await expect(page.getByRole('region',{name:'Feelings',exact:true})).toContainText('Saved feeling');
  const region=page.getByRole('region',{name:'Gratitude',exact:true});await region.getByRole('button',{name:'Your moments',exact:true}).click();await region.getByRole('slider').first().focus();await page.keyboard.press('Home');await expect(region.locator('.os-gratitude-note-entries p')).toHaveText('Saved thanks');
  await page.evaluate(async()=>{
   const {gratitudeTransaction}=await import('/app/os/gratitude-store.ts');
   const {receiveReflectHeads}=await import('/app/os/reflect-sync-model.js');const scope=window.api.getAccountScope();
   await gratitudeTransaction(scope,s=>{const h=structuredClone(s.cloud['sync-gratitude'].head);h.notes.push({id:'b'.repeat(64),text:'Another saved note',at:h.moment.at});h.revision++;return receiveReflectHeads(s,[h],scope.accountId,'gratitude');});
  });
  await region.getByRole('button',{name:'Review copies',exact:true}).click();await expect(region.locator('.os-writing-review')).toContainText('Saved thanks');
  await region.getByRole('button',{name:'Use this note',exact:true}).click();
  await expect(region).toContainText('Waiting to sync your choice.');
  await page.evaluate(async()=>{
   const {syncReflect}=await import('/app/os/reflect-sync.ts'),{gratitudeTransaction}=await import('/app/os/gratitude-store.ts'),{feelingTransaction}=await import('/app/os/feeling-store.ts');const scope=window.api.getAccountScope();
   const f=await feelingTransaction(scope),g=await gratitudeTransaction(scope),heads=[...Object.values(f.cloud),...Object.values(g.cloud)].map(e=>structuredClone(e.head));
   await syncReflect(scope,async op=>{if(op.type==='inventory')return heads.sort((a,b)=>(a.kind+':'+a.id).localeCompare(b.kind+':'+b.id));if(op.type==='choose'){const h=heads.find(h=>h.id===op.id);h.main=op.noteId;h.revision++;return {status:'resolved',requestId:op.requestId,head:structuredClone(h)};}throw Error('Unexpected upload');});
  });
  await region.getByRole('button',{name:'Close',exact:true}).click();await expect(region.locator('.os-gratitude-note-entries > article > p')).toHaveText('Another saved note');
  await region.getByRole('button',{name:'Review copies',exact:true}).click();await expect(region.locator('.os-writing-review')).toContainText('Saved thanks');
  await region.screenshot({path:'outputs/reflect-note-copies-320.png'});
  await region.getByRole('button',{name:'Close',exact:true}).click();
  await page.evaluate(async()=>{const {gratitudeTransaction}=await import('/app/os/gratitude-store.ts');await gratitudeTransaction(window.api.getAccountScope(),s=>({...s,drafts:{...s.drafts,'sync-gratitude':{text:'Private words already being written',revision:1}}}));});
  await region.getByRole('button',{name:'Continue note',exact:true}).click();await expect(region.getByRole('textbox',{name:'Gratitude note'})).toHaveValue('Private words already being written');
  await expect(region.getByRole('textbox',{name:'Gratitude note'})).toBeFocused();await region.getByRole('button',{name:'Back',exact:true}).click();await expect(region.getByRole('button',{name:'Continue note',exact:true})).toBeVisible();
 });
});

test('Gratitude note offer replaces the reminder for five seconds without interrupting writing',{timeout:60000},()=>isolated(390,async page=>{
  await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);
  const region=page.getByRole('region',{name:'Gratitude',exact:true}),touch=region.locator('.os-gratitude-touch');
  const before=await touch.boundingBox();await touch.click();await expect(touch).toHaveText('Add a note');
  const after=await touch.boundingBox();assert.equal(after.height,before.height);
  await expect(touch).toHaveText("Tap when you're grateful.",{timeout:6500});
  await touch.click();await expect(touch).toHaveText('Add a note');await touch.click();
  const field=region.getByRole('textbox',{name:'Gratitude note'});await expect(field).toBeFocused();await field.fill('Still writing.');
  await page.waitForTimeout(5200);await expect(field).toHaveValue('Still writing.');
  await region.getByRole('button',{name:'Back',exact:true}).click();await expect(touch).toHaveText("Tap when you're grateful.");
}));

test('Gratitude note placement visual review in every time view',{timeout:60000},()=>isolated(390,async page=>{
  await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);
  await page.evaluate(async()=>{
    const {gratitudeTransaction}=await import('/app/os/gratitude-store.ts');
    const {gratitudeMoment,prepareGratitude,acceptGratitude,changeGratitudeDraft,saveGratitudeNote}=await import('/app/os/gratitude-model.js');
    const at=window.circle.dateKey+'T12:00:00Z',moment=gratitudeMoment('visual-note',at,'UTC');
    await gratitudeTransaction(window.api.getAccountScope(),s=>{s=acceptGratitude(prepareGratitude(s,moment),moment);s=changeGratitudeDraft(s,moment.id,0,'A quiet walk with my family.');return saveGratitudeNote(s,moment.id,1,'A quiet walk with my family.',at);});
  });
  const region=page.getByRole('region',{name:'Gratitude',exact:true});await region.getByRole('button',{name:'Your moments',exact:true}).click();
  for(const width of [390,320]){
    await page.setViewportSize({width,height:844});
    for(const scale of ['Month','Week','Day']){
      await region.getByRole('button',{name:scale,exact:true}).click();await region.getByRole('slider').first().focus();await page.keyboard.press('Home');
      await expect(region.locator('.os-gratitude-note-entries')).toHaveText('A quiet walk with my family.');
      await logSettled(region.locator('.os-swipe-session'));await region.screenshot({path:`outputs/gratitude-reading-${scale.toLowerCase()}-${width}.png`});
    }
  }
}));

test('Gratitude optional notes focus, recover and save without changing moments',{timeout:120000},()=>isolated(390,async(page,context)=>{
  await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);
  const region=page.getByRole('region',{name:'Gratitude',exact:true});
  const ledger=()=>page.evaluate(async()=>{const {gratitudeTransaction}=await import('/app/os/gratitude-store.ts');return gratitudeTransaction(window.api.getAccountScope());});
  await region.getByRole('button',{name:"Tap when you're grateful.",exact:true}).click();
  await region.getByRole('button',{name:'Add a note',exact:true}).click();
  const field=region.getByRole('textbox',{name:'Gratitude note'});
  await expect(field).toBeFocused();await expect(region.getByRole('button',{name:'Save',exact:true})).toBeDisabled();
  const original=(await ledger()).moments,id=Object.keys(original)[0];
  await field.fill('A quiet morning.');
  await expect.poll(async()=>(await ledger()).drafts?.[id]?.text).toBe('A quiet morning.');
  await region.getByRole('button',{name:'Back',exact:true}).click();
  await region.getByRole('button',{name:'Your moments',exact:true}).click();await region.getByRole('slider').first().focus();await page.keyboard.press('Home');
  await region.getByRole('button',{name:'Add a note',exact:true}).click();await expect(field).toHaveValue('A quiet morning.');
  await field.fill('');await expect.poll(async()=>(await ledger()).drafts?.[id]?.text).toBe('');
  const long='A quiet morning with friends. '.repeat(70);await field.fill(long);
  await expect.poll(async()=>(await ledger()).drafts?.[id]?.text).toBe(long);
  for(const width of [390,320]){
    await page.setViewportSize({width,height:844});
    await expect.poll(()=>field.evaluate(el=>el.scrollHeight<=el.clientHeight+1)).toBe(true);
    const metrics=await field.evaluate(el=>{const s=getComputedStyle(el),b=el.getBoundingClientRect();return {font:s.fontSize,height:b.height,scroll:el.scrollHeight,client:el.clientHeight};});
    assert.equal(metrics.font,'18px');assert.ok(metrics.scroll<=metrics.client+1);assert.ok(metrics.height>200);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    console.log('Gratitude note geometry',width,metrics);
    await region.screenshot({path:`outputs/gratitude-note-${width}.png`});
  }
  await page.reload();await ready(page);await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);
  await region.getByRole('button',{name:'Your moments',exact:true}).click();
  const slider=region.getByRole('slider').first();await slider.focus();await page.keyboard.press('Home');
  await region.getByRole('button',{name:'Add a note',exact:true}).click();await expect(field).toHaveValue(long);
  await page.evaluate(()=>{const put=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(value,...args){if(this.name==='gratitude'&&value.notes){IDBObjectStore.prototype.put=put;throw Error('Synthetic note failure');}return put.call(this,value,...args);};});
  await region.getByRole('button',{name:'Save',exact:true}).click();await expect(region.getByRole('alert')).toContainText('Couldn’t save your note');await expect(field).toHaveValue(long);
  await context.setOffline(true);await region.getByRole('button',{name:'Save',exact:true}).click();
  await expect.poll(async()=>(await ledger()).notes?.[id]?.text).toBe(long);assert.deepEqual((await ledger()).moments,original);
  await expect(region.locator('.os-gratitude-note-entries p')).toHaveText(long);await expect(region.getByRole('textbox')).toHaveCount(0);
  await context.setOffline(false);await page.reload();await ready(page);await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);
  assert.equal((await ledger()).notes[id].text,long);
  await page.evaluate(async()=>{
    const {gratitudeTransaction}=await import('/app/os/gratitude-store.ts'),{prepareGratitude,acceptGratitude}=await import('/app/os/gratitude-model.js');
    await gratitudeTransaction(window.api.getAccountScope(),s=>{const first=Object.values(s.moments)[0],copy={...first,id:'same-minute'};return acceptGratitude(prepareGratitude(s,copy),copy);});
  });
  await region.getByRole('button',{name:'Your moments',exact:true}).click();await region.getByRole('slider').first().focus();await page.keyboard.press('Home');
  await expect(region.getByRole('article',{name:'Gratitude moment',exact:true})).toHaveCount(2);
  await expect(region.locator('.os-gratitude-note-entries p')).toHaveText(long);await expect(region.getByRole('button',{name:'Add a note',exact:true})).toHaveCount(1);
  for(const width of [390,320]){
    await page.setViewportSize({width,height:844});
    for(const scale of ['Month','Week','Day']){
      await region.getByRole('button',{name:scale,exact:true}).click();await expect(region.locator('.os-gratitude-note-entries')).toHaveCount(0);
      await region.getByRole('slider').first().focus();await page.keyboard.press('Home');
      await expect(region.locator('.os-gratitude-note-entries p')).toHaveText(long);
      await expect(region.locator('.os-gratitude-note-entries time')).toHaveCount(0);
      const position=await region.evaluate(el=>{const notes=el.querySelector('.os-gratitude-note-entries').getBoundingClientRect(),drawing=el.querySelector('.os-gratitude-drawing').getBoundingClientRect(),scales=el.querySelector('.os-gratitude-scales').getBoundingClientRect();return {before:notes.bottom<=drawing.top,after:notes.top>=scales.bottom,gap:drawing.top-notes.bottom};});
      assert.ok(position.before&&position.after);assert.equal(position.gap,24);console.log('Gratitude reading placement',width,scale,position);
    }
  }
  await page.evaluate(async()=>{const scope=window.api.activateAccountScope('gratitude-note-other');await window.api.saveCircleState(scope,window.api.fixture());});
  assert.deepEqual((await ledger()).moments,{});assert.equal((await ledger()).notes,undefined);
}));

test('Gratitude records offline, survives reload and isolates accounts',{timeout:90000},()=>isolated(390,async(page,context)=>{
  await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);
  const button=page.getByRole('button',{name:"Tap when you're grateful.",exact:true});
  await expect(button).toHaveAttribute('aria-disabled','false');
  const ledger=()=>page.evaluate(async()=>{const {gratitudeTransaction}=await import('/app/os/gratitude-store.ts');return gratitudeTransaction(window.api.getAccountScope());});
  await context.setOffline(true);await button.click();
  await expect.poll(async()=>Object.keys((await ledger()).moments).length).toBe(1);
  await page.locator('.os-gratitude-touch').evaluate(el=>el.click());assert.equal(Object.keys((await ledger()).moments).length,1);
  const before=await ledger();await context.setOffline(false);await page.reload();await ready(page);
  await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);
  await expect(button).toHaveAttribute('aria-disabled','false');assert.deepEqual(await ledger(),before);
  await page.evaluate(async()=>{const {gratitudeTransaction}=await import('/app/os/gratitude-store.ts');const {gratitudeMoment,prepareGratitude}=await import('/app/os/gratitude-model.js');await gratitudeTransaction(window.api.getAccountScope(),s=>prepareGratitude(s,gratitudeMoment('pending-reload','2026-12-21T05:59:00Z','UTC')));});
  await page.reload();await ready(page);await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);
  await expect.poll(async()=>Object.keys((await ledger()).moments).length).toBe(2);
  assert.equal((await ledger()).moments['pending-reload'].day,'2026-12-20');
  await expect(button).toHaveAttribute('aria-disabled','false');
  await page.evaluate(()=>{const put=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(value,...args){if(this.name==='gratitude' && Object.keys(value.moments).length===3){IDBObjectStore.prototype.put=put;throw Error('Synthetic acceptance failure');}return put.call(this,value,...args);};});
  await button.click();await expect(page.getByRole('alert')).toContainText('Couldn’t save your moment');
  const failed=await ledger(),pending=Object.values(failed.pending)[0];assert.ok(pending);assert.equal(Object.keys(failed.moments).length,2);
  await page.getByRole('button',{name:'Try again',exact:true}).click();
  await expect.poll(async()=>Object.keys((await ledger()).moments).length).toBe(3);
  assert.deepEqual((await ledger()).moments[pending.id],pending);assert.deepEqual((await ledger()).pending,{});
  await page.evaluate(async()=>{const scope=window.api.activateAccountScope('gratitude-other');await window.api.saveCircleState(scope,window.api.fixture());});
  await expect(button).toHaveAttribute('aria-disabled','false');assert.deepEqual((await ledger()).moments,{});
}));

test("Reflect Feelings reads weekly setup evidence without writes", {timeout:90000}, () => isolated(390, async page => {
  async function source(value){await page.evaluate(value=>{window.feelingSource={owner:window.api.getAccountScope().accountId,...value};window.api.mount();},value);}
  await page.evaluate(()=>window.goto('/os/mirror'));await ready(page);
  const box=page.getByRole('region',{name:'Feelings',exact:true});
  await expect(box).toContainText('No check-ins');
  await source({status:'loading'});await expect(box).toContainText('Loading check-ins');await expect(box).not.toContainText('No check-ins');
  await source({status:'error'});await expect(box).toContainText('Couldn’t load your check-ins.');
  const day=await page.evaluate(()=>window.circle.dateKey);
  const draft={feeling:0,feelingSaved:true,feelingAttribution:{day,at:day+'T12:00:00.000Z',timeZone:'UTC'}};
  await source({status:'ready',draft});
  const before=await page.evaluate(()=>JSON.stringify(window.circle.state));
  const point=box.getByRole('navigation',{name:'Feeling day',exact:true}).getByRole('button',{pressed:true});await expect(point).toBeVisible();
  await point.focus();await page.keyboard.press('Enter');await expect(box.locator('.os-feelings-score')).toHaveText('0 / 10');
  const bounds=await point.boundingBox();assert.ok(bounds.width>=44&&bounds.height>=44);
  await box.getByRole('button',{name:'Previous feeling week',exact:true}).click();await expect(box).toContainText('No check-ins');await box.getByRole('button',{name:'This week',exact:true}).click();await expect(point).toBeVisible();
  assert.equal(await page.evaluate(()=>JSON.stringify(window.circle.state)),before);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.screenshot({path:'outputs/reflect-feelings-390.png',fullPage:true});
  async function outsideTitles() {
    const sections=page.locator('.os-reflect-section').filter({has:page.locator('.os-reflect-panel')});await expect(sections).toHaveCount(3);
    for(const section of await sections.all()) {
      const metrics=await section.evaluate(el=>{const title=el.querySelector(':scope > h2'),box=el.querySelector('.os-reflect-panel'),t=title.getBoundingClientRect(),b=box.getBoundingClientRect();return {left:t.left-box.getBoundingClientRect().left,gap:b.top-t.bottom,size:getComputedStyle(title).fontSize,weight:getComputedStyle(title).fontWeight,inside:[...box.querySelectorAll('h2')].some(h=>h.textContent===title.textContent)};});
      assert.ok(Math.abs(metrics.left)<1);assert.ok(Math.abs(metrics.gap-24)<1);assert.equal(metrics.size,'28px');assert.equal(metrics.weight,'700');assert.equal(metrics.inside,false);
    }
  }
  await outsideTitles();
  assert.equal(await box.locator('.os-app-page.current .os-page-layout').evaluate(el=>getComputedStyle(el).paddingLeft),'24px');
  await page.setViewportSize({width:320,height:844});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await expect(point).toBeVisible();
  await page.screenshot({path:'outputs/reflect-feelings-320.png',fullPage:true});
  await outsideTitles();
  await source({status:'ready',draft:{feeling:4,feelingSaved:true}});await expect(box.locator('.os-feelings-score')).toHaveText('4 / 10');await expect(box).toContainText('Date not recorded');await expect(box).toContainText('Time not recorded');
  await source({status:'ready',draft});
  await page.evaluate(async()=>{const scope=window.api.activateAccountScope('synthetic-feelings-b');await window.api.saveCircleState(scope,window.api.fixture());});
  await expect.poll(()=>page.evaluate(()=>window.writing?.owner)).toBe('account:synthetic-feelings-b');await expect(box.locator('.os-feelings-moment')).toHaveCount(0);await expect(box).toContainText('No check-ins');
}));

test("Reflect retires personal panels and preserves stored declarations", {timeout:90000}, () => isolated(390, async page => {
  await page.evaluate(() => window.goto("/os/mirror")); await ready(page);
  await expect(page.locator(".os-reflect-panels .os-reflect-reading")).toHaveCount(1);
  await expect(page.getByRole("button", {name:"What matters to me",exact:true})).toHaveCount(0);
  await expect(page.getByRole("button", {name:"What I’m learning",exact:true})).toHaveCount(0);
  await page.evaluate(async () => {
    let state = window.circle.state;
    for (const [kind,content] of [["vision",{life:"A quiet life",why:"Family"}],["missionStatement",{statement:"Be kind"}],["typicalTuesday",{wake:"Home",morning:"Walk",day:"Work",people:"Family",evening:"Rest",feeling:"Calm"}]])
      state = window.api.declareLife(state,kind,content);
    window.circle.updateState(() => state);
    await window.api.saveCircleState(window.api.getAccountScope(),state);
  });
  await expect.poll(() => page.evaluate(() => Object.keys(window.circle.state.declarations.records).length)).toBe(3);
  const before = await page.evaluate(() => ({declarations:window.circle.state.declarations, runs:window.circle.state.chapters.runs}));
  const opener = page.getByRole("button",{name:"Athena’s readings",exact:true});
  await opener.focus(); await page.keyboard.press("Enter");
  await expect(page.locator(".athena-reader-session")).toBeVisible();
  await page.locator(".os-reflect-back").getByRole("button",{name:"Back",exact:true}).click();
  await expect(opener).toBeFocused();
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.screenshot({path:"outputs/reflect-retired-panels-390.png"});
  await page.reload(); await ready(page);
  await page.evaluate(() => window.goto("/os/mirror")); await ready(page);
  assert.deepEqual(await page.evaluate(() => ({declarations:window.circle.state.declarations,runs:window.circle.state.chapters.runs})),before);
  await expect(page.locator(".os-reflect-panels .os-reflect-reading")).toHaveCount(1);
  await expect(page.locator(".vision-life-apps, .os-reflect-empty")).toHaveCount(0);
  await page.getByRole("button",{name:"Athena’s readings",exact:true}).click();
  await page.evaluate(async () => {
    const scope = window.api.activateAccountScope("synthetic-reflect-b");
    await window.api.saveCircleState(scope,window.api.fixture());
  });
  await expect.poll(() => page.evaluate(() => window.writing?.owner)).toBe("account:synthetic-reflect-b");
  await expect(page.locator(".athena-reader-session")).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => Object.keys(window.circle.state.declarations.records).length)).toBe(0);
  await expect(page.locator(".os-reflect-panels .os-reflect-reading")).toHaveCount(1);
}));

test("Reflect glass matches Today and blurs the live backdrop", {timeout:90_000}, () => isolated(390, async page => {
  const glassStyles = panel => panel.evaluate(node => {
    const properties = ["backdropFilter", "backgroundImage", "backgroundColor", "borderColor", "borderRadius", "boxShadow"];
    const style = getComputedStyle(node);
    const edge = getComputedStyle(node, "::after");
    return { ...Object.fromEntries(properties.map(key => [key, style[key]])), edge:edge.backgroundImage, edgeWidth:edge.width };
  });
  await page.evaluate(() => window.goto("/os/mirror"));
  await ready(page);
  const panels = page.locator(".os-reflect-panels .os-reflect-reading");
  for (const panel of await panels.all()) {
    const glass = await glassStyles(panel);
    const width = await panel.evaluate(node => node.clientWidth);
    assert.equal(parseFloat(glass.edgeWidth),width);
    delete glass.edgeWidth;
    assert.equal(glass.backdropFilter,"blur(12px) saturate(1.2)");
  }
  const panel = panels.first();
  const bounds = await panel.boundingBox();
  const clip = {x:Math.floor(bounds.x)+48,y:Math.floor(bounds.y+bounds.height/2),width:80,height:2};
  await page.addStyleTag({content:`
    .os-app-shell::before { content:""; position:fixed; inset:0; pointer-events:none; background:repeating-linear-gradient(to right,#000 0 4px,#fff 4px 8px); }
    .os-reflect-reading .os-reflect-row { visibility:hidden; }
  `});
  async function contrast() {
    const shot = await page.screenshot({clip,scale:"css"});
    return page.evaluate(async base64 => {
      const photo = new Image();
      photo.src = `data:image/png;base64,${base64}`;
      await photo.decode();
      const surface = document.createElement("canvas");
      surface.width = photo.width;
      surface.height = photo.height;
      const context = surface.getContext("2d");
      context.drawImage(photo,0,0);
      const values = context.getImageData(0,0,photo.width,1).data.filter((_,index)=>index%4===0);
      return Math.max(...values)-Math.min(...values);
    }, shot.toString("base64"));
  }
  const blurred = await contrast();
  await page.addStyleTag({content:".circle-os .os-reflect-reading { backdrop-filter:none; }"});
  const sharp = await contrast();
  assert.ok(sharp > 150 && blurred < sharp / 3, `backdrop pixel contrast with blur ${blurred}, without blur ${sharp}`);
  console.log(`Reflect backdrop contrast ${blurred} blurred, ${sharp} sharp`);
  await page.emulateMedia({forcedColors:"active"});
  await expect(panels.last()).toHaveCSS("backdrop-filter","none");
}, {reducedMotion:"no-preference"}));

async function readingHistory(page,{empty=false,long=false}={}) {
  await page.evaluate(({empty,long})=>window.circle.updateState(s=>({...s,athenaMemory:{...s.athenaMemory,
    reading:empty?{cover:"",days:[],alive:[],shape:[]}:s.athenaMemory.reading,
    rhythms:empty?[]:[{id:"today-only",statement:"Today-only derived rhythm",sourceRefs:[]}],
    editions:empty?[]:[
      {id:"old-reading",publishedAt:"2020-01-02T04:00:00.000Z",cover:"An older saved reading",days:[{heading:"An older day",paragraphs:long?Array.from({length:28},(_,i)=>"A saved paragraph that grows down the page "+i):["Exact old words.","A second saved paragraph."]}],alive:[],shape:[]},
      {id:"undated-reading",publishedAt:null,cover:"An undated saved reading",shape:[{heading:"An earlier question",paragraphs:["An old saved question?"]}]},
    ]}})),{empty,long});
  await expect.poll(()=>page.evaluate(()=>window.writing?.memory?.editions?.some(e=>e.id==="old-reading")||false)).toBe(!empty);
  await page.evaluate(()=>window.goto("/os/mirror"));await ready(page);
  await page.getByRole("button",{name:"Athena’s readings",exact:true}).click();
  const box=page.locator(".athena-reader-session");await box.scrollIntoViewIfNeeded();await logSettled(box);
  const opener=box.getByRole("button",{name:"History",exact:true});await expect(opener).toBeVisible();
  await expect.poll(async()=>Math.round((await opener.boundingBox()).height)).toBe(44);
  const hit=await opener.boundingBox();assert.ok(hit.width>=44&&hit.height>=43.99);
  await opener.focus();await page.keyboard.press("Enter");await logSettled(box);return box;
}

for(const [width,height]of[[360,667],[390,844]])test(`Athena history reads immutable saved editions at ${width}px`,{timeout:90_000},async()=>isolated(width,async(page)=>{
  const box=await readingHistory(page),list=box.getByLabel("Saved readings");await expect(list.locator("button")).toHaveCount(3);
  await expect(list.locator("button").first()).toContainText("Synthetic reading.");await expect(list.locator("button").last()).toContainText("Date not recorded");
  const snapshot=()=>page.evaluate(async()=>JSON.stringify({memory:window.circle.state.athenaMemory,chapters:window.circle.state.chapters,profile:window.circle.state.profile,outbox:window.circle.state.outbox,evidence:window.circle.state.evidence,writing:await window.api.load()}));
  const before=await snapshot();const old=list.getByRole("button",{name:/An older saved reading/});const hit=await old.boundingBox();assert.ok(hit.width>=44&&hit.height>=44);await old.tap();await logSettled(box);
  const detail=box.getByLabel("Saved reading",{exact:true});await expect(detail).toContainText("Exact old words.");await expect(detail).toContainText("A second saved paragraph.");await expect(detail.getByLabel("What feels alive",{exact:true})).toContainText("No saved words for this part.");await expect(detail.getByLabel("Your shape",{exact:true})).toContainText("No saved words for this part.");
  await expect(detail).not.toContainText("Today-only");await expect(detail).not.toContainText("What would you like to notice today?");await expect(detail.locator("time")).toHaveAttribute("datetime","2020-01-02T04:00:00.000Z");await expect(box.locator("input,textarea,form")).toHaveCount(0);
  await box.evaluate(el=>el.dispatchEvent(new WheelEvent("wheel",{deltaX:500,deltaY:0,bubbles:true,cancelable:true})));await expect(detail).toBeVisible();
  const metrics=await box.evaluate(el=>{const p=el.querySelector(".athena-history-page"),heading=p.querySelector(".os-page-heading");return {inset:heading.getBoundingClientRect().left-p.getBoundingClientRect().left,width:el.getBoundingClientRect().width,scrollWidth:el.scrollWidth};});assert.equal(metrics.inset,24);assert.ok(metrics.scrollWidth<=metrics.width+1);console.log("Athena history",width,metrics);
  await box.screenshot({path:`outputs/athena-history-${width}.png`});
  await box.getByRole("button",{name:"History",exact:true}).click();await logSettled(box);await list.getByRole("button",{name:/An undated saved reading/}).click();await logSettled(box);await expect(detail).toContainText("Date not recorded");await expect(detail).toContainText("An old saved question?");await expect(box.locator("input,textarea,form")).toHaveCount(0);
  await box.getByRole("button",{name:"History",exact:true}).click();await logSettled(box);assert.equal(await snapshot(),before,"browsing changes no saved records or writing");
  await box.getByRole("button",{name:"Athena’s Reading",exact:true}).click();await logSettled(box);await expect(box.getByRole("heading",{name:"Athena's Reading",exact:true})).toBeVisible();
  await page.reload();await ready(page);await page.evaluate(()=>window.goto("/os/mirror"));await ready(page);await page.getByRole("button",{name:"Athena’s readings",exact:true}).click();await box.getByRole("button",{name:"History",exact:true}).click();await logSettled(box);await expect(list.locator("button")).toHaveCount(3);
},{height,reducedMotion:width===390?"no-preference":"reduce"}));

test("Athena history reads offline and closes across account changes",{timeout:90_000},async()=>isolated(390,async(page,context)=>{
  const box=await readingHistory(page);await context.setOffline(true);await box.getByRole("button",{name:/An older saved reading/}).click();await expect(box).toContainText("Exact old words.");await context.setOffline(false);
  await page.evaluate(async()=>{const scope=window.api.activateAccountScope("synthetic-reading-b");await window.api.saveCircleState(scope,window.api.fixture());});await expect.poll(()=>page.evaluate(()=>window.writing?.owner)).toBe("account:synthetic-reading-b");await expect(box).toHaveCount(0);await page.getByRole("button",{name:"Athena’s readings",exact:true}).click();await expect(box.getByRole("heading",{name:"Athena's Reading",exact:true})).toBeVisible();
  await box.getByRole("button",{name:"History",exact:true}).click();await logSettled(box);await expect(box.getByLabel("Saved readings").locator("button")).toHaveCount(1);await expect(box).not.toContainText("An older saved reading");
}));

test("Athena history shows an empty archive and long editions grow through resize",{timeout:90_000},async()=>isolated(360,async page=>{
  let box=await readingHistory(page,{empty:true});await expect(box).toContainText("No saved readings yet.");await box.getByRole("button",{name:"Athena’s Reading",exact:true}).click();await logSettled(box);
  await expect(box.locator(".athena-reading-cover .os-page-main")).toHaveText("Still learning");
  await expect(box.locator(".athena-reading-cover time, .athena-reading-cover .os-reflect-reading-meta")).toHaveCount(0);
  await page.evaluate(()=>window.goto("/os"));await ready(page);box=await readingHistory(page,{long:true});
  await page.evaluate(()=>window.circle.updateState(s=>({...s,athenaMemory:{...s.athenaMemory,editions:[...s.athenaMemory.editions,...Array.from({length:58},(_,i)=>({id:"many-"+i,publishedAt:new Date(Date.UTC(2021,0,i+1)).toISOString(),cover:"Saved reading "+i,days:[{heading:"A saved day",paragraphs:["Saved words "+i]}]}))]}})));
  await expect(box.getByLabel("Saved readings").locator("button")).toHaveCount(60);await box.getByLabel("Saved readings").locator("button").last().scrollIntoViewIfNeeded();await expect(box.getByLabel("Saved readings").locator("button").last()).toContainText("An undated saved reading");
  await box.getByRole("button",{name:/An older saved reading/}).click();await logSettled(box);await expect(box).toContainText("A saved paragraph that grows down the page 27");
  for(const width of [360,390]){await page.setViewportSize({width,height:667});await logSettled(box);const m=await box.evaluate(el=>({height:el.getBoundingClientRect().height,width:el.getBoundingClientRect().width,scrollWidth:el.scrollWidth,scrollers:[...el.querySelectorAll("*")].filter(n=>["auto","scroll"].includes(getComputedStyle(n).overflowY)&&n.scrollHeight>n.clientHeight+1).length}));assert.ok(m.height>480);assert.ok(m.scrollWidth<=m.width+1);assert.equal(m.scrollers,0);console.log("Long Athena history",width,m);}
}));

test("real Reflect reading reply uses the shared ledger and edition source",{timeout:90_000},async()=>isolated(390,async page=>{
  await page.evaluate(()=>window.goto("/os/mirror"));await ready(page);
  await page.getByRole("button",{name:"Athena’s readings",exact:true}).click();
  const session=page.locator(".athena-reader-session");
  for(let i=0;i<3;i++){await session.evaluate(element=>element.dispatchEvent(new WheelEvent("wheel",{deltaX:500,deltaY:0,bubbles:true,cancelable:true})));await page.waitForTimeout(450);}
  const reply=page.locator(".os-writing-embedded");await expect(reply).toBeVisible();
  await expect(reply.locator(".os-deep-thought-question")).toHaveCSS("font-size","28px");
  await expect(reply.locator("textarea")).toHaveCSS("font-size","18px");
  await reply.getByRole("textbox",{name:"Reply to Athena: What would you like to notice today?",exact:true}).fill("Synthetic reading answer.");await expect(reply.getByRole("button",{name:"Send",exact:true})).toBeEnabled();await reply.getByRole("button",{name:"Send",exact:true}).click();await saved(page);
  const entry=Object.values((await page.evaluate(()=>window.api.load())).entries)[0];assert.equal(entry.kind,"reading-answer");assert.equal(entry.source.question,"What would you like to notice today?");assert.match(entry.source.editionId,/^edition-/);
}));

test("account change closes autosave and recovers only the original account's text",{timeout:90_000},async()=>isolated(390,async page=>{
  const box=notePage(page);await box.getByRole("textbox",{name:"Note title",exact:true}).fill("Only account A");
  await expect.poll(()=>page.evaluate(async()=>Object.values((await window.api.load()).drafts).some(item=>item.status==="active"&&item.content.title==="Only account A"))).toBe(true);
  await page.evaluate(async()=>{const scope=window.api.activateAccountScope("synthetic-writer-b");await window.api.saveCircleState(scope,window.api.fixture());});
  await expect.poll(()=>page.evaluate(()=>window.writing?.owner)).toBe("account:synthetic-writer-b");await expect(box.getByRole("textbox",{name:"Note title",exact:true})).toHaveValue("");assert.equal(Object.keys((await page.evaluate(()=>window.api.load())).drafts).length,0);
  await page.evaluate(()=>window.api.activateAccountScope("synthetic-writer-a"));await expect.poll(()=>page.evaluate(()=>window.writing?.owner)).toBe("account:synthetic-writer-a");await expect(box.getByRole("textbox",{name:"Note title",exact:true})).toHaveValue("Only account A");
}));

for(const width of [360,390])test(`Day One v3 Routine task controls at ${width}px`,{timeout:90_000},async()=>isolated(width,async page=>{
  await openRoutineTool(page);
  // Keep Day One v3 complete, but remove the older setup completions and
  // recovery markers that would hide the actual fresh-v3 regression.
  await page.evaluate(()=>window.circle.updateState(state=>{
    const runs=Object.fromEntries(Object.entries(state.chapters.runs).filter(([id])=>!id.includes("habit")));
    return {...state,chapters:{...state.chapters,runs},habits:{...state.habits,definitions:{}}};
  }));
  const routine=page.locator(".os-habit-session");
  const add=routine.getByRole("button",{name:"Add to Routine",exact:true});
  await expect(add).toBeVisible();
  await createRoutineItem(page, "Task", "Synthetic task after v3");
  await createRoutineItem(page, "Habit", "Synthetic habit after v3");
  const habitTick=routine.locator(".os-repeated-habit .os-row-tick-habit");
  const taskTick=routine.getByRole("button",{name:"Complete task: Synthetic task after v3",exact:true});
  for(const tick of [habitTick,taskTick]){
    await expect(tick).toHaveCSS("width","44px");await expect(tick).toHaveCSS("height","44px");
    const hit=await tick.locator(".os-creative-button-label").boundingBox();assert.ok(hit.width>=44&&hit.height>=44,"row tick touch area");
  }
  await habitTick.locator(".os-creative-button-label").click({position:{x:1,y:22}});await expect(habitTick).toHaveAttribute("aria-pressed","true");
  await expect(habitTick.locator('.os-checkbox-mark')).toHaveText('✓');await expect(habitTick.locator('.os-checkbox-mark')).toHaveCSS('opacity','1');
  await expect(habitTick).toHaveAttribute("aria-busy","false");
  await habitTick.click();await expect(habitTick).toHaveAttribute("aria-pressed","false");
  await taskTick.click();
  await expect.poll(()=>page.evaluate(()=>Object.values(window.circle.state.tasks.items).find(t=>t.text==="Synthetic task after v3")?.status)).toBe("completed");
  await expect.poll(()=>page.evaluate(async()=>{const s=await window.api.loadCircleState(window.api.getAccountScope());return Object.values(s.tasks.items).some(t=>t.text==="Synthetic task after v3"&&t.status==="completed");})).toBe(true);
  await page.reload();await ready(page);await expect(add).toBeVisible();
  await expect(routine.getByRole("textbox",{name:"Edit habit: Synthetic habit after v3",exact:true})).toBeVisible();
  assert.equal(await page.evaluate(()=>Object.values(window.circle.state.chapters.runs).some(r=>r.chapterId==="habit-building"&&r.status==="completed")),false,"no false setup completion");
  await routine.getByRole("button",{name:"Record",exact:true}).click();
  await expect(add).toHaveCount(0);
  const undo=routine.getByRole("button",{name:"Undo task: Synthetic task after v3",exact:true});await expect(undo).toBeVisible();await undo.click();
  await expect.poll(()=>page.evaluate(()=>Object.values(window.circle.state.tasks.items).find(t=>t.text==="Synthetic task after v3")?.status)).toBe("open");
}));

for(const width of [360,390])test(`Habit dated history scrolls separately and keeps today's Undo at ${width}px`,{timeout:90_000},async()=>isolated(width,async page=>{
  await openRoutineTool(page);
  const dates=await page.evaluate(()=>{
    const a=window.api,today=a.getDateKey(),yesterday=a.previousDateKey(today);
    let past=yesterday;for(let i=0;i<7;i++)past=a.previousDateKey(past);
    window.circle.updateState(s=>{
      let added=a.addHabitDefinition(s,"history-snapshot");
      s=a.updateHabitDefinitionParts(added.state,added.id,{action:"Original walk",cue:"after coffee",identity:"A steady walker"});
      s=a.toggleHabitForDay(s,added.id,past);
      s=a.toggleHabitForDay(s,added.id,yesterday);
      let older=past;for(let i=0;i<12;i++){older=a.previousDateKey(older);s=a.toggleHabitForDay(s,added.id,older);}
      s=a.updateHabitDefinitionParts(s,added.id,{action:"Renamed action",cue:"at night",identity:"New identity"});
      s.habits.definitions[added.id].status="archived";
      added=a.addHabitDefinition(s,"history-legacy");s=a.updateHabitDefinition(added.state,added.id,"Legacy current wording");s=a.toggleHabitForDay(s,added.id,past);delete s.habits.completions[past+":"+added.id].snapshot;
      added=a.addHabitDefinition(s,"history-orphan");s=a.updateHabitDefinition(added.state,added.id,"Unavailable old wording");s=a.toggleHabitForDay(s,added.id,past);delete s.habits.completions[past+":"+added.id].snapshot;delete s.habits.definitions[added.id];
      added=a.addHabitDefinition(s,"history-today");s=a.updateHabitDefinition(added.state,added.id,"Today only");s=a.toggleHabitForDay(s,added.id,today);
      s.tasks.items["history-task"]={id:"history-task",text:"Older task",status:"completed",createdAt:past+"T12:00:00+07:00",updatedAt:past+"T12:00:00+07:00",completedAt:past+"T12:00:00+07:00"};
      return s;
    });return {today,yesterday,past};
  });
  await expect.poll(()=>page.evaluate(async()=>Boolean((await window.api.loadCircleState(window.api.getAccountScope())).habits.completions[window.api.getDateKey()+":history-today"]?.completed))).toBe(true);
  const routine=page.locator(".os-habit-session");await routine.getByRole("button",{name:"Record",exact:true}).click();
  const historyButton=routine.getByRole("button",{name:"History",exact:true});await expect(historyButton).toHaveCount(0);await expect(routine).not.toHaveClass(/\bos-app-flip\b/);
  await expect(routine.locator(".os-page-header")).toHaveText("Back");
  await expect(routine.getByRole("combobox")).toHaveCount(0);await expect(routine.locator(".os-record-seam")).toHaveCount(0);
  await expect(routine.getByRole("button",{name:"Back",exact:true})).toBeVisible();
  const before=await page.evaluate(()=>JSON.stringify({habits:window.circle.state.habits,tasks:window.circle.state.tasks,protocol:window.circle.state.protocol}));
  const history=routine.locator('[aria-label="Habit history"]');await expect(history).toBeVisible();await expect(routine).not.toHaveClass(/\bos-app-flip\b/);
  const past=history.locator(`[aria-label="${dates.past}"]`);
  const originalCopy=()=>past.locator(".os-record-habit-copy").filter({has:page.getByText("Original walk",{exact:true})});
  await expect(originalCopy().locator("p")).toHaveText(["Original walk", "after coffee", "A steady walker"]);
  await expect(past).not.toContainText("To become");
  await expect(past).not.toContainText("Renamed action");await expect(past).toContainText("Legacy current wording");
  await expect(history).not.toContainText("Original wording");await expect(past).toContainText("Older task");
  await expect(history.locator(`[aria-label="${dates.yesterday}"] .os-record-label`)).toHaveText("Yesterday");
  await expect(history).not.toContainText(dates.yesterday);await expect(past.locator(".os-record-label")).toHaveText(dates.past);
  await expect(history.getByRole("button")).toHaveCount(0);await expect(history.getByRole("textbox")).toHaveCount(0);
  assert.equal(await page.evaluate(()=>JSON.stringify({habits:window.circle.state.habits,tasks:window.circle.state.tasks,protocol:window.circle.state.protocol})),before,"browsing does not write records or replay outcomes");
  const layout=await routine.evaluate(el=>({scroll:[...el.querySelectorAll("*")].some(n=>["auto","scroll"].includes(getComputedStyle(n).overflowY)&&n.scrollHeight>n.clientHeight+1),overflow:el.scrollWidth>el.clientWidth+1}));
  assert.deepEqual(layout,{scroll:false,overflow:false});
  assert.ok((await routine.boundingBox()).height>(width===360?667:844),"long history grows with its records");
  await history.locator(".os-habit-history-day").last().scrollIntoViewIfNeeded();
  await routine.screenshot({path:`outputs/habit-history-list-${width}.png`});
  // Today and read-only past records coexist on one Page.
  await routine.getByRole("button",{name:"Undo: Today only",exact:true}).click();
  await expect.poll(()=>page.evaluate(()=>window.circle.state.habits.completions[window.api.getDateKey()+":history-today"].completed)).toBe(false);
  await expect.poll(()=>page.evaluate(async()=>Boolean((await window.api.loadCircleState(window.api.getAccountScope())).habits.completions[window.api.getDateKey()+":history-today"]?.completed))).toBe(false);
  assert.equal(await page.evaluate(()=>window.circle.state.habits.completions[Object.keys(window.circle.state.habits.completions).find(k=>k.endsWith(":history-snapshot"))].completed),true);
  await page.reload();await ready(page);await routine.getByRole("button",{name:"Record",exact:true}).click();await expect(historyButton).toHaveCount(0);await expect(originalCopy().locator("p")).toHaveText(["Original walk","after coffee","A steady walker"]);
  assert.equal(await page.evaluate(()=>window.circle.state.habits.completions[window.api.getDateKey()+":history-today"].completed),false);
  await routine.getByRole("button",{name:"Back",exact:true}).click();await expect(routine.getByRole("button",{name:"Add to Routine",exact:true})).toBeVisible();
},{reducedMotion:width===390?"no-preference":"reduce",height:width===360?667:844}));

for (const width of [360,390]) test(`Routine creation recovers earlier Habit drafts at ${width}px`, {timeout:90_000}, async () => isolated(width, async page => {
  await page.evaluate(() => window.circle.updateState(state => {
    const added = window.api.addHabitDefinition(state, "earlier-draft", { draft: true });
    return window.api.updateHabitDefinitionDraft(added.state, added.id, { cue: "After lunch", identity: "A steady walker" });
  }));
  await openRoutineTool(page);
  const panel = await openRoutineCreate(page);
  await expect(panel.getByLabel("Cue", {exact:true})).toHaveValue("After lunch");
  await expect(panel.getByLabel("Who this makes you")).toHaveValue("A steady walker");
  await expect(panel.getByRole("button", {name:"Create habit"})).toBeDisabled();
  await panel.getByLabel("What will you do?").fill("A short walk");
  await panel.getByRole("button", {name:"Create habit"}).click();
  await expect(panel).toBeHidden();
  await expect.poll(() => page.evaluate(() => window.circle.state.habits.definitions["earlier-draft"].action)).toBe("A short walk");
}));

for(const width of [360,390])test(`empty Habit History keeps the shared resting frame at ${width}px`,{timeout:90_000},async()=>isolated(width,async page=>{
  await openRoutineTool(page);
  const routine=page.locator(".os-habit-session");await routine.getByRole("button",{name:"Record",exact:true}).click();
  await expect(routine.locator('[aria-label="Habit history"]')).toHaveText("No past records yet.");
  await expect.poll(async()=>Math.round((await routine.boundingBox()).height)).toBe(Math.max(344,844-180)+2);
  assert.equal(await routine.locator(".os-page-body").evaluate(el=>el.scrollHeight>el.clientHeight+1),false);
  await expect(routine.getByRole("combobox")).toHaveCount(0);
}));

async function finishedProtocol(page, terms = 1) {
  return page.evaluate(terms=>{
    const a=window.api,key=a.previousDateKey(a.getDateKey());
    window.circle.updateState(s=>{
      s=a.startProtocolDraft(s,"review-phase").state;s=a.setProtocolDays(s,"review-phase",1);
      for(let i=0;i<terms;i++){
        s=a.addProtocolItem(s,"review-phase","non-negotiable","review-term-"+i).state;
        s=a.updateProtocolItem(s,"review-phase","review-term-"+i,"Synthetic required term "+i);
      }
      s=a.addProtocolItem(s,"review-phase","negotiable","review-extra").state;
      s=a.updateProtocolItem(s,"review-phase","review-extra","Synthetic extra term");
      s=a.beginProtocolRun(s,"review-phase",key);
      for(let i=0;i<terms;i++)s=a.toggleProtocolItem(s,"review-term-"+i,key);
      return a.sealProtocolDay(s,key);
    });return key;
  },terms);
}

for (const width of [360,390]) test(`Protocol wording edits start tomorrow and retain dated history at ${width}px`, {timeout:90_000}, async()=>isolated(width, async(page,context)=>{
  await openRoutineTool(page);
  await page.evaluate(()=>window.circle.updateState(s=>{
    const a=window.api, today=a.getDateKey();
    s=a.startProtocolDraft(s,"wording-phase").state;
    s=a.setProtocolDays(s,"wording-phase",3);
    s=a.addProtocolItem(s,"wording-phase","non-negotiable","wording-walk").state;
    s=a.updateProtocolItem(s,"wording-phase","wording-walk","Walk 10 minutes");
    return a.beginProtocolRun(s,"wording-phase",a.previousDateKey(today));
  }));
  const routine=page.locator(".os-habit-session");
  await routine.evaluate(el=>el.dispatchEvent(new WheelEvent("wheel",{deltaX:500,deltaY:0,bubbles:true,cancelable:true})));
  await expect(routine.getByRole("button",{name:"Keep: Walk 10 minutes",exact:true})).toBeVisible();
  await routine.getByRole("button",{name:"Keep: Walk 10 minutes",exact:true}).click();
  await expect(routine.getByRole("button",{name:"Undo: Walk 10 minutes",exact:true})).toBeVisible();
  const evidence=await page.evaluate(()=>JSON.stringify({completions:window.circle.state.protocol.completions,seals:window.circle.state.protocol.seals}));
  await context.setOffline(true);
  await routine.getByRole("button",{name:"Edit",exact:true}).click();
  await expect(routine).toContainText("Term changes start next Circle day at 06:00.");
  await routine.locator(".os-protocol-block-edit").fill("Walk 30 minutes");
  await routine.getByRole("button",{name:"Done",exact:true}).click();
  await expect(routine.getByRole("button",{name:"Undo: Walk 10 minutes",exact:true})).toBeVisible();
  assert.equal(await page.evaluate(()=>JSON.stringify({completions:window.circle.state.protocol.completions,seals:window.circle.state.protocol.seals})),evidence);
  await expect.poll(()=>page.evaluate(async()=>Object.keys((await window.api.loadCircleState(window.api.getAccountScope())).protocol.termVersions).length)).toBeGreaterThan(1);
  await context.setOffline(false);await page.reload();await ready(page);
  await routine.evaluate(el=>el.dispatchEvent(new WheelEvent("wheel",{deltaX:500,deltaY:0,bubbles:true,cancelable:true})));
  await expect(routine.getByRole("button",{name:"Undo: Walk 10 minutes",exact:true})).toBeVisible();
  await routine.getByRole("button",{name:"Edit",exact:true}).click();
  await expect(routine.locator(".os-protocol-block-edit")).toHaveValue("Walk 30 minutes");
  await routine.getByRole("button",{name:"Done",exact:true}).click();
  await page.evaluate(()=>window.circle.updateState(s=>window.api.endProtocolRun(s,"wording-phase","completed")));
  const home=routine.locator(".os-protocol-home");await home.locator(".os-protocol-past-head").click();
  const rows=home.locator(".os-protocol-record-term");await expect(rows).toHaveCount(2);
  await expect(rows.nth(0)).toContainText("Walk 10 minutes");await expect(rows.nth(0)).toContainText("1/2");
  await expect(rows.nth(1)).toContainText("Walk 30 minutes");await expect(rows.nth(1)).toContainText("0/1");
  const saved=await page.evaluate(()=>JSON.stringify(window.circle.state.protocol));
  await rows.nth(0).click();assert.equal(await page.evaluate(()=>JSON.stringify(window.circle.state.protocol)),saved);
  await rows.nth(1).scrollIntoViewIfNeeded();
  await routine.screenshot({path:`outputs/protocol-wording-${width}.png`});
}, {height:width===360?667:844,reducedMotion:width===390?"no-preference":"reduce"}));

async function protocolHistory(page) {
  await openRoutineTool(page);
  const routine=page.locator(".os-habit-session");
  await routine.evaluate(el=>el.dispatchEvent(new WheelEvent("wheel",{deltaX:500,deltaY:0,bubbles:true,cancelable:true})));
  const home=routine.locator(".os-protocol-home");await expect(home).toBeVisible();
  await home.locator(".os-protocol-past-head").click();return {routine,home};
}

for(const width of [360,390])test(`Protocol finished history stays read only without correction controls at ${width}px`,{timeout:90_000},async()=>isolated(width,async page=>{
  await finishedProtocol(page);const {home}=await protocolHistory(page);
  const before=await page.evaluate(()=>JSON.stringify(window.circle.state.protocol));
  await home.locator(".os-protocol-record-term").first().click();
  await expect(home.locator(".os-protocol-record-kept")).toHaveCount(0);
  await expect(home.getByRole("button",{name:/Correct last day|Save correction|last day:/})).toHaveCount(0);
  await expect(home.locator("button.os-protocol-record-term")).toHaveCount(0);
  assert.equal(await page.evaluate(()=>JSON.stringify(window.circle.state.protocol)),before,"browsing cannot alter a completed phase");
  await page.reload();await ready(page);
  assert.equal(await page.evaluate(()=>JSON.stringify(window.circle.state.protocol)),before,"reload preserves the complete history");
},{reducedMotion:width===390?"no-preference":"reduce"}));

for(const width of [360,390,1280])test(`Protocol term inputs hide native scrollbars and keep wrapped text at ${width}px`,{timeout:90_000},async()=>isolated(width,async page=>{
  await openRoutineTool(page);
  const routine=page.locator(".os-habit-session");
  await routine.evaluate(el=>el.dispatchEvent(new WheelEvent("wheel",{deltaX:500,deltaY:0,bubbles:true,cancelable:true})));
  await routine.getByRole("button",{name:"Start a phase",exact:true}).click();
  const terms=["A synthetic non-negotiable with enough words to wrap across multiple lines in the term field.","A synthetic negotiable with enough words to wrap across multiple lines in the term field."];
  const measure=field=>field.evaluate(el=>({height:el.getBoundingClientRect().height,client:el.clientHeight,scroll:el.scrollHeight,width:el.clientWidth,scrollWidth:el.scrollWidth,scrollbar:getComputedStyle(el).scrollbarWidth,webkit:getComputedStyle(el,"::-webkit-scrollbar").display}));
  for(const [index,kind] of ["non-negotiable","negotiable"].entries()){
    await routine.getByRole("button",{name:`Add a ${kind}`,exact:true}).click();
    const field=routine.locator(".os-protocol-block-edit").nth(index);await expect(field).toHaveValue("");
    await field.fill("Short term");const short=await measure(field);
    await field.fill(terms[index]);const long=await measure(field);
    assert.equal(long.scrollbar,"none");assert.equal(long.webkit,"none");
    assert.ok(long.scroll<=long.client+1,"wrapped text is not clipped vertically");assert.ok(long.scrollWidth<=long.width+1,"no horizontal overflow");
    if(width<500)assert.ok(long.height>short.height,"term grows with real content");
    await expect(field).toHaveValue(terms[index]);console.log("Protocol term input",width,kind,JSON.stringify({short,long}));
  }
  if(width===390)await routine.screenshot({path:"outputs/protocol-inputs-390.png"});
  await routine.getByRole("button",{name:"Begin 7 days",exact:true}).click();
  await expect(routine.locator(".os-protocol-block-text")).toHaveText(terms);
  await page.reload();await ready(page);
  await routine.evaluate(el=>el.dispatchEvent(new WheelEvent("wheel",{deltaX:500,deltaY:0,bubbles:true,cancelable:true})));
  await expect(routine.locator(".os-protocol-block-text")).toHaveText(terms);
  await routine.getByRole("button",{name:`Keep: ${terms[0]}`,exact:true}).click();
  await expect(routine.getByRole("button",{name:`Undo: ${terms[0]}`,exact:true})).toHaveAttribute("aria-pressed","true");
},{height:width===360?667:844}));

for(const [width,height] of [[360,667],[390,844]])test(`Protocol past phases grow naturally and retain read-only records at ${width}px`,{timeout:90_000},async()=>isolated(width,async page=>{
  const {home}=await protocolHistory(page),summary=home.locator(".os-protocol-past-head");await summary.click();
  await page.evaluate(()=>window.circle.updateState(s=>{
    const a=window.api;let key=a.previousDateKey(a.getDateKey());for(let i=0;i<6;i++)key=a.previousDateKey(key);
    for(let i=0;i<12;i++){
      const id="past-phase-"+i,days=i%2?7:1;s=a.startProtocolDraft(s,id).state;s=a.setProtocolDays(s,id,days);s=a.renameProtocolRun(s,id,"Synthetic phase "+i);
      for(const kind of ["non-negotiable","negotiable"]){const term=id+"-"+kind;s=a.addProtocolItem(s,id,kind,term).state;s=a.updateProtocolItem(s,id,term,kind==="non-negotiable"?"Write a line":"Read a page");}
      s=a.beginProtocolRun(s,id,key);s=a.toggleProtocolItem(s,id+"-non-negotiable",key);s=a.endProtocolRun(s,id,i%3?"completed":"ended");
    }return s;
  }));
  await expect(home.locator(".os-protocol-past-count")).toHaveText("12");await summary.click();
  const before=await page.evaluate(()=>JSON.stringify(window.circle.state.protocol));
  for(let i=0;i<12;i++){
    const record=home.locator(".os-protocol-record").filter({has:page.getByRole("heading",{name:"Synthetic phase "+i,exact:true})}),days=i%2?7:1;
    await expect(record.locator(".os-protocol-record-kept")).toHaveCount(0);
    await expect(record.locator(".os-protocol-record-term small:first-of-type")).toHaveText([`1/${days}`,`0/${days}`]);
    await expect(record.locator("button.os-protocol-record-term")).toHaveCount(0);
    const hit=await record.getByRole("button",{name:/Remove phase record:/}).boundingBox();assert.ok(hit.width>=44&&hit.height>=44);
  }
  const dimensions=await home.evaluate(el=>({height:el.getBoundingClientRect().height,overflow:el.scrollWidth>el.clientWidth+1,scrollers:[...el.querySelectorAll("*")].filter(n=>["auto","scroll"].includes(getComputedStyle(n).overflowY)&&n.scrollHeight>n.clientHeight+1).length}));
  assert.ok(dimensions.height>height);assert.equal(dimensions.overflow,false);assert.equal(dimensions.scrollers,0);
  await home.locator(".os-protocol-record").last().scrollIntoViewIfNeeded();
  assert.equal(await page.evaluate(()=>JSON.stringify(window.circle.state.protocol)),before);
  await page.reload();await ready(page);const reopened=await protocolHistory(page);
  await expect(reopened.home.locator(".os-protocol-record")).toHaveCount(12);
  const remove=reopened.home.locator(".os-protocol-record").last().getByRole("button",{name:/Remove phase record:/});
  await remove.click();await expect(remove).toHaveText("Tap again to remove");await expect(reopened.home.locator(".os-protocol-record")).toHaveCount(12);
  await remove.click();await expect(reopened.home.locator(".os-protocol-record")).toHaveCount(11);
  assert.deepEqual(await page.evaluate(()=>window.circle.state.protocol.completions),JSON.parse(before).completions);
  console.log("Full-page Protocol history",width,dimensions);
},{height,reducedMotion:width===390?"no-preference":"reduce"}));

for(const width of [360,390,416])test(`Routine approved edges and navigation at ${width}px`,{timeout:90_000},async()=>isolated(width,async page=>{
  await page.evaluate(()=>window.circle.updateState(s=>{
    const a=window.api;
    s=a.updateHabitDefinitionParts(a.addHabitDefinition(s,'edge-habit').state,'edge-habit',{action:'Read a page',cue:'After breakfast',identity:'A reader'});
    return a.updateTask(a.addTask(s,'edge-task').state,'edge-task','Call a friend');
  }));
  await openRoutineTool(page);
  const box=page.locator('.os-habit-session');
  const geometry=await box.evaluate(frame=>{
    const b=frame.getBoundingClientRect();
    const left=el=>el.getBoundingClientRect().left-b.left-1;
    const right=el=>b.right-el.getBoundingClientRect().right-1;
    return {head:left(frame.querySelector('#habit-session-title')),cross:left(frame.querySelector('.os-routine-clear-cross')),copy:left(frame.querySelector('.os-habit-copy-swap')),back:left(frame.querySelector('.os-page-header-left .os-routine-nav-text')),record:right(frame.querySelector('.os-page-header-right .os-routine-nav-text')),cue:right(frame.querySelector('.os-routine-swipe-cue button')),arrowGap:getComputedStyle(frame.querySelector('.os-routine-swipe-cue button')).gap,sectionGap:getComputedStyle(frame.querySelector('.os-routine-body')).gap,buttons:[...frame.querySelectorAll('.os-routine-create')].map(el=>({left:left(el),right:right(el),height:el.getBoundingClientRect().height,size:getComputedStyle(el).fontSize})),tick:right(frame.querySelector('.os-row-tick'))+8};
  });
  for(const key of ['head','cross','back','record','cue','tick'])assert.ok(Math.abs(geometry[key]-24)<.6,`${key}: ${JSON.stringify(geometry)}`);
  assert.ok(Math.abs(geometry.copy-44)<.6);assert.equal(geometry.arrowGap,'4px');
  for(const button of geometry.buttons){assert.ok(Math.abs(button.left-24)<.6&&Math.abs(button.right-24)<.6);assert.equal(button.height,52);assert.equal(button.size,'18px');}
  const evidence=await page.evaluate(()=>JSON.stringify(window.circle.state.habits));
  const cueEdge=await box.locator('.os-routine-swipe-cue button span').evaluate(el=>{const frame=el.closest('.os-habit-session').getBoundingClientRect(),glyph=el.getBoundingClientRect();return {right:frame.right-glyph.right-1,bottom:frame.bottom-glyph.bottom-1};});
  assert.ok(Math.abs(cueEdge.right-24)<.6,JSON.stringify(cueEdge));
  await box.locator('.os-routine-swipe-cue button').click();await expect(box.locator('.os-protocol-home')).toBeVisible();
  const returning=box.locator('.os-protocol-home .os-routine-swipe-cue button');await expect(returning).toHaveAccessibleName('Open Routine');
  await expect.poll(()=>returning.evaluate(el=>Math.abs(el.getBoundingClientRect().left-el.closest('.os-habit-session').getBoundingClientRect().left-25))).toBeLessThan(.6);
  await returning.click();await expect(box.locator('.os-routine-body')).toBeVisible();
  await box.getByRole('button',{name:'Record',exact:true}).click();await expect(box.locator('.os-habit-history-list')).toBeVisible();
  await box.getByRole('button',{name:'Back',exact:true}).click();await expect(box.locator('.os-routine-body')).toBeVisible();
  assert.equal(await page.evaluate(()=>JSON.stringify(window.circle.state.habits)),evidence);
  await box.screenshot({path:`outputs/routine-approved-${width}.png`});
}));

for(const [width,height] of [[360,740],[390,844],[416,844]])test(`Routine first entries fit the phone at ${width}x${height}`,{timeout:90_000},async()=>isolated(width,async page=>{
  await openRoutineTool(page);
  for(const [habit,task] of [[false,false],[true,false],[false,true],[true,true]]){
    await page.evaluate(()=>window.circle.updateState(()=>window.api.fixture()));
    if(habit){
      await createRoutineItem(page, "Habit", "Read a page", "After breakfast");
    }
    if(task){
      await createRoutineItem(page, "Task", "Call a friend");
    }
    await expect(page.locator('.os-repeated-habit')).toHaveCount(habit?1:0);
    await expect(page.locator('.os-task-row')).toHaveCount(task?1:0);
    const fit=await page.evaluate(()=>{const b=document.querySelector('.os-habit-session').getBoundingClientRect();return {viewport:innerHeight,document:document.scrollingElement.scrollHeight,frameTop:b.top,frameBottom:b.bottom,frameHeight:b.height};});
    console.log('Routine phone fit',width,height,{habit,task,...fit});
    assert.ok(fit.frameTop>=0&&fit.frameBottom<=height+1);
    const split = await page.locator(".os-routine-body").evaluate(body => {
      const habits = body.querySelector("#habit-session-title").getBoundingClientRect();
      const tasks = body.querySelector("#task-session-title").getBoundingClientRect();
      const add = body.querySelector(".os-notes-add").getBoundingClientRect();
      return [tasks.top - habits.top, add.top - tasks.top];
    });
    assert.ok(Math.abs(split[0] - split[1]) <= 1, JSON.stringify(split));
  }
},{height}));

test('Routine header reflection stays inside text and respects reduced motion',{timeout:60_000},async()=>isolated(390,async page=>{
  await openRoutineTool(page);const record=page.locator('.os-habit-session').getByRole('button',{name:'Record',exact:true});
  await record.dispatchEvent('pointerdown');
  const result=await record.locator('span').evaluate(el=>({clip:getComputedStyle(el).backgroundClip,animations:el.getAnimations().map(a=>({duration:a.effect.getTiming().duration,frames:a.effect.getKeyframes().map(f=>f.backgroundPosition)}))}));
  assert.equal(result.clip,'text');assert.equal(result.animations[0].duration,240);assert.deepEqual(result.animations[0].frames,['100% 0px','0% 0px']);
  const back=page.locator('.os-habit-session').getByRole('button',{name:'Back',exact:true});await back.dispatchEvent('pointerdown');
  assert.deepEqual(await back.locator('span').evaluate(el=>el.getAnimations()[0].effect.getKeyframes().map(f=>f.backgroundPosition)),['0% 0px','100% 0px']);
  await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(260);await record.dispatchEvent('pointerdown');assert.equal(await record.locator('span').evaluate(el=>el.getAnimations().length),0);
},{reducedMotion:'no-preference'}));

test("Routine task timing aligns with Habit and does not replay on swipe return", { timeout: 90_000 }, async () => isolated(390, async page => {
  await openRoutineTool(page);
  const habitSheet = await openRoutineCreate(page, "Habit");
  await habitSheet.getByPlaceholder("What will you do?").fill("Read");
  await chooseRoutineOption(habitSheet, "When", "Choose a time");
  await expect(habitSheet.getByRole("listbox", { name: "Hour", exact: true })).toHaveCSS('height','132px');
  await expect(habitSheet.getByRole("listbox", { name: "Hour", exact: true }).locator('.is-centred')).toHaveCSS('height','44px');
  await habitSheet.getByRole("listbox", { name: "Hour", exact: true }).press("Enter");
  await habitSheet.getByRole("button", { name: "Create habit" }).click();
  await expect(habitSheet).toBeHidden();
  const taskSheet = await openRoutineCreate(page, "Task");
  await taskSheet.getByPlaceholder("What will you do?").fill("Drink");
  await chooseRoutineOption(taskSheet, "When", "Choose a time");
  await taskSheet.getByRole("listbox", { name: "Hour", exact: true }).press("Enter");
  await taskSheet.getByRole("button", { name: "Create task" }).click();
  await expect(taskSheet).toBeHidden();
  const routine = page.locator(".os-habit-session");
  const read = routine.locator(".os-repeated-habit");
  const drink = routine.locator(".os-task-row");
  const offsets = row => row.evaluate(el => {
    const name = el.querySelector(".os-mission-text-edit").getBoundingClientRect();
    const time = el.querySelector(".os-habit-cue-edit, .os-record-cue").getBoundingClientRect();
    const check = el.querySelector(".os-row-tick").getBoundingClientRect();
    return { time: time.top - name.bottom, check: (check.top + check.bottom - name.top - name.bottom) / 2 };
  });
  const habit = await offsets(read);
  const task = await offsets(drink);
  assert.ok(Math.abs(task.time - habit.time) <= 1 && Math.abs(task.check - habit.check) <= 1, JSON.stringify({ habit, task }));
  const swipe = deltaX => routine.evaluate((el, deltaX) =>
    el.dispatchEvent(new WheelEvent("wheel", { deltaX, bubbles: true, cancelable: true })), deltaX);
  for (let attempt = 0; attempt < 2; attempt++) {
    await swipe(500);
    await expect(routine.locator(".os-protocol-home")).toBeVisible();
    await page.waitForTimeout(450);
    await swipe(-500);
    await expect(drink).toBeVisible();
    await expect(drink).toHaveCSS("animation-name", "none");
    await page.waitForTimeout(450);
  }
  await page.evaluate(() => window.circle.updateState(state => {
    for (let index = 0; index < 12; index++) {
      const id = `long-routine-${index}`;
      state = window.api.updateTask(window.api.addTask(state, id).state, id, `Task ${index + 1}`);
    }
    return state;
  }));
  await expect(drink).toHaveCount(13);
  const longLayout = await routine.locator(".os-routine-body").evaluate(body => {
    const [habits, tasks, footer] = body.children;
    return {
      sections: [habits, tasks].map(section => section.getBoundingClientRect().height),
      lastRowBottom: tasks.querySelector(".os-task-row:last-child").getBoundingClientRect().bottom,
      addTop: footer.getBoundingClientRect().top,
    };
  });
  assert.ok(Math.abs(longLayout.sections[0] - longLayout.sections[1]) <= 1 &&
    longLayout.lastRowBottom < longLayout.addTop, JSON.stringify(longLayout));
}, { reducedMotion: "no-preference" }));

for(const width of [360,390])test(`shared App Box geometry at ${width}px`,{timeout:90_000},async()=>isolated(width,async page=>{
  async function measure(selector){await expect.poll(()=>page.locator(selector).evaluate(el=>el.closest(".os-swipe-session").getBoundingClientRect().height)).toBe(660);return page.locator(selector).evaluate(el=>{
    const frame=el.closest(".os-swipe-session"),header=el.querySelector(".os-page-header-left");
    const main=el.querySelector(".os-routine-body, .os-protocol-past, textarea, input, h1, h2, [data-os-main-text]");
    return {height:frame.getBoundingClientRect().height,gap:main.getBoundingClientRect().top-header.getBoundingClientRect().bottom,scroll:el.scrollHeight>el.clientHeight+1};
  });}
  await page.getByRole("button",{name:"Notes",exact:true}).click();
  const result={note:await measure(".os-writing-page.os-note-page")};
  await thoughts(page);result.thoughts=await measure(".os-writing-page.os-thoughts-page");
  await page.getByRole("navigation",{name:"Circle OS",exact:true}).getByRole("link",{name:"Today",exact:true}).click();
  await openRoutineTool(page);result.habit=await measure(".os-habit-session .os-page-layout");
  const routine=page.locator(".os-habit-session");
  await routine.evaluate(el=>el.dispatchEvent(new WheelEvent("wheel",{deltaX:500,deltaY:0,bubbles:true,cancelable:true})));
  await expect(routine.locator(".os-protocol-home")).toBeVisible();await page.waitForTimeout(450);
  result.protocol=await measure(".os-habit-session .os-page-layout");
  console.log("Measured App Boxes",width,JSON.stringify(result));
  assert.equal(result.note.height,660);assert.equal(result.thoughts.height,660);
  assert.ok(Math.abs(result.habit.height-result.protocol.height)<=1,"full-page tools share one minimum");
  assert.equal(result.habit.height,result.note.height,"opened writing and tools share the approved full-page floor");
  for(const item of Object.values(result)){assert.equal(item.scroll,false);assert.ok(Math.abs(item.gap-24)<=1,"approved content anchor");}
}));

test("new typing during delayed autosave is saved again without losing either version",{timeout:90_000},async()=>isolated(390,async page=>{
  const box=notePage(page);
  await tapOnce(page, page.getByRole("button", { name: "Notes", exact: true }));
  await tapOnce(page, box.getByRole("button", { name: "Add note", exact: true }));
  await page.evaluate(()=>{const digest=crypto.subtle.digest.bind(crypto.subtle);crypto.subtle.digest=async(...args)=>{if(new TextDecoder().decode(args[1]).includes('"type":"save"')){crypto.subtle.digest=digest;await new Promise(resolve=>window.releaseSave=resolve);}return digest(...args);};});
  await box.getByRole("textbox",{name:"Note title",exact:true}).fill("Snapshot at Save");await page.waitForFunction(()=>Boolean(window.releaseSave));
  await expect(page.locator(".os-feedback-bar")).toHaveCount(0);
  await expect(box).not.toContainText(/Saving on this device|Saved on this device/);
  await box.getByRole("textbox",{name:"Write a note",exact:true}).fill("Newer typing after Save.");await page.evaluate(()=>window.releaseSave());await saved(page);
  await expect(box.getByRole("textbox",{name:"Write a note",exact:true})).toHaveValue("Newer typing after Save.");await accepted(page,"Newer typing after Save.");
  const ledger=await page.evaluate(()=>window.api.load());assert.equal(Object.values(ledger.entries)[0].versions[0].content.body,"");assert.equal(Object.values(ledger.entries)[0].versions.length,2);
  await expect(box).not.toContainText(/Saving on this device|Saved on this device/);
},{feedback:true}));

test("normal-motion Deep Thoughts waits for durable acceptance and retains the answer",{timeout:90_000},async()=>isolated(390,async page=>{
  const box=await thoughts(page);const input=box.getByRole("textbox",{name:"Answer the deep thought",exact:true});await input.fill("Synthetic thought waiting for acceptance.");await expect(box.getByRole("button",{name:"Send",exact:true})).toBeEnabled();
  await page.evaluate(()=>{const digest=crypto.subtle.digest.bind(crypto.subtle);crypto.subtle.digest=async(...args)=>{if(new TextDecoder().decode(args[1]).includes('"type":"save"')){crypto.subtle.digest=digest;await new Promise(resolve=>window.releaseSend=resolve);}return digest(...args);};});
  await box.getByRole("button",{name:"Send",exact:true}).click();await page.waitForFunction(()=>Boolean(window.releaseSend));await page.waitForTimeout(800);
  await expect(box.locator(".os-writing-footer")).not.toContainText(/Saving on this device|Saved on this device|\bSent\b/);
  await expect(input).toHaveValue("Synthetic thought waiting for acceptance.");assert.equal(await box.locator(".is-departing").count(),0);assert.equal(Object.keys((await page.evaluate(()=>window.api.load())).entries).length,0);
  await page.evaluate(()=>window.releaseSend());await saved(page);await expect(input).toHaveValue("Synthetic thought waiting for acceptance.");await expect(box.getByRole("button",{name:"Next question",exact:true})).toBeVisible();
  await expect(box.locator(".os-writing-footer")).not.toContainText(/Saving on this device|Saved on this device|\bSent\b/);
},{reducedMotion:"no-preference"}));

for(const width of [360,390])test(`Page spacing across Today and Reflect at ${width}px`,{timeout:90_000},async()=>isolated(width,async page=>{
  const measurements=[];
  const reflectBack=page.locator(".os-reflect-back").getByRole("button",{name:"Back",exact:true});
  for(const [route, opener] of [["/os",null],["/os/mirror","What matters to me"],["/os/mirror","Athena’s readings"]]){
    await page.evaluate(path=>window.goto(path),route);await ready(page);
    await auditAppType(page);
    if(opener)await page.getByRole("button",{name:opener,exact:true}).click();
    await expect(page.locator(opener==="What matters to me"?".vision-life-apps":opener?".athena-reader-session":".os-checkin-session")).toBeVisible();
    if(route==="/os/mirror")await expect(page.locator(".os-checkin-session")).toHaveCount(0);
    const sessions=page.locator(".os-swipe-session:visible");
    for(let s=0;s<await sessions.count();s++){
      const session=sessions.nth(s),seen=new Set();
      for(let i=0;i<12;i++){
        const current=session.locator(".os-app-page.current");
        const key=await current.innerText();if(seen.has(key))break;seen.add(key);
        await auditAppType(page);
        const metrics=await current.evaluate(el=>{
          const layout=el.querySelector(".os-page-layout"),header=layout?.querySelector(".os-page-header-left"),label=header||el.querySelector(".os-card-label");
          const heading=layout?.querySelector(".os-page-heading");
          if(el.closest(".os-reflect-session") && heading?.childElementCount){
            return {label:heading.textContent.trim(),gap:heading.getBoundingClientRect().top-layout.getBoundingClientRect().top,compactReflect:true};
          }
          const main=layout?(heading?.getBoundingClientRect().height>0?heading:[...layout.querySelectorAll(".os-page-body > *")].find(e=>e.getBoundingClientRect().height>0)):el.querySelector("h2");
          return label&&main?{label:label.textContent.trim(),gap:main.getBoundingClientRect().top-label.getBoundingClientRect().bottom,footer:layout?getComputedStyle(layout).getPropertyValue("--os-body-footer-gap").trim():null}:null;
        });
        if(metrics){measurements.push({route,...metrics});assert.ok(Math.abs(metrics.gap-(metrics.compactReflect?24:48))<=1,JSON.stringify(metrics));if(metrics.footer)assert.equal(metrics.footer,"24px");}
        await session.evaluate(el=>el.dispatchEvent(new WheelEvent("wheel",{deltaX:500,deltaY:0,bubbles:true,cancelable:true})));await page.waitForTimeout(450);
      }
    }
    if(route==="/os/mirror")await reflectBack.click();
  }
  console.log("Page spacing audit",width,JSON.stringify(measurements));assert.ok(measurements.length>=10);
}));

for(const width of [360,390])test(`read and write typography at ${width}px`,{timeout:90_000},async()=>isolated(width,async page=>{
  const size=async(locator,expected)=>{await expect(locator).toHaveCSS("font-size",`${expected}px`);};
  const note=notePage(page);await size(note.getByRole("textbox",{name:"Note title",exact:true}),28);await size(note.getByRole("textbox",{name:"Write a note",exact:true}),18);
  await note.getByRole("textbox",{name:"Note title",exact:true}).fill("A short title");await note.getByRole("textbox",{name:"Write a note",exact:true}).fill("An editable body.");await accepted(page,"An editable body.");if(width===390)await page.locator(".os-checkin-session").screenshot({path:"outputs/writing-type-note-390.png"});
  await options(note,"History");await size(note.locator(".os-writing-list strong").first(),18);await trashRow(note,"A short title").click();await note.getByRole("button",{name:"Trash",exact:true}).click();await row(note,"A short title").click();await size(note.locator(".os-writing-review h2"),28);await size(note.locator(".os-writing-review p"),18);await checkTrashSpacing(note);
  await page.reload();await ready(page);const deep=await thoughts(page);await size(deep.locator(".os-deep-thought-question"),28);await size(deep.getByRole("textbox",{name:"Answer the deep thought",exact:true}),18);
  const question=await deep.locator(".os-deep-thought-question").textContent();await deep.getByRole("textbox",{name:"Answer the deep thought",exact:true}).fill("A readable answer.");await deep.getByRole("button",{name:"Send",exact:true}).click();await accepted(page,"A readable answer.");await options(deep,"History");await size(deep.locator(".os-writing-list strong").first(),18);await trashRow(deep,question).click();await deep.getByRole("button",{name:"Trash",exact:true}).click();await row(deep,question).click();await size(deep.locator(".os-writing-review h2"),28);await size(deep.locator(".os-writing-review p"),18);await checkTrashSpacing(deep);
}));

for(const type of ["short-text","long-text"])for(const edit of [false,true])test(`Chapter ${type} typography ${edit?"Workshop":"runtime"}`,{timeout:90_000},async()=>isolated(390,async page=>{
  await page.evaluate(({type,edit})=>{window.typeChapter={id:"declare-dreamline",version:1,type,edit};window.goto("/os/type-chapter");},{type,edit});
  const card=page.locator(`.os-chapter-card.os-chapter-${type}`);await expect(card).toBeVisible();
  await expect(card.locator(edit?"textarea.os-chapter-inline-copy.main":".os-page-main > h2")).toHaveCSS("font-size","28px");
  await expect(card.locator(edit?"textarea.os-chapter-inline-copy.sub":".os-chapter-body")).toHaveCSS("font-size","18px");
  const input=card.locator("textarea.os-chapter-text-input");await expect(input).toHaveCSS("font-size","18px");await input.fill("Synthetic chapter answer.");await expect(input).toHaveValue("Synthetic chapter answer.");
}));

for(const width of [360,390])test(`Week read and write sizes at ${width}px`,{timeout:90_000},async()=>isolated(width,async page=>{
  await page.evaluate(()=>window.goto("/os"));await ready(page);
  await page.getByRole("button",{name:"Log",exact:true}).click();await page.getByRole("button",{name:"Open Week",exact:true}).click();
  const week=page.locator(".os-week-overview");
  await expandWeekGoals(page);
  await week.getByRole("button",{name:"+ Add goal",exact:true}).click();const goal=week.getByRole("textbox",{name:"Goal for this week",exact:true});await expect(goal).toHaveCSS("font-size","18px");await goal.fill("An editable week goal");await goal.blur();
  await week.getByRole("button",{name:"Show steps for An editable week goal",exact:true}).click();
  await week.getByRole("button",{name:"+ Add step",exact:true}).click();const step=week.getByRole("textbox",{name:"One step toward this goal",exact:true});await expect(step).toHaveCSS("font-size","18px");await step.fill("An editable step");await expect(step).toHaveValue("An editable step");
}));

for(const type of ["cover","info"])test(`reading-only Chapter ${type} keeps its type scale`,{timeout:90_000},async()=>isolated(390,async page=>{
  await page.evaluate(type=>{window.typeChapter={id:"day-one",version:1,type,edit:false};window.goto("/os/type-chapter");},type);
  const title=page.locator(type==="cover"?".os-cover-page h2":".os-chapter-info .os-page-main > h2");await expect(title).toBeVisible();await expect(title).toHaveCSS("font-size","28px");
}));

test("real Habit and Protocol rows grow down without nested scrolling",{timeout:90_000},async()=>isolated(390,async page=>{
  await openRoutineTool(page);
  await page.evaluate(()=>window.circle.updateState(state=>{const a=window.api;for(let i=0;i<8;i++){const added=a.addHabitDefinition(state,"synthetic-habit-"+i);state=a.updateHabitDefinitionParts(added.state,added.id,{action:"Synthetic walk "+i,cue:"After lunch",identity:"Someone who notices"});}const started=a.startProtocolDraft(state,"synthetic-phase");state=started.state;for(let i=0;i<8;i++){const added=a.addProtocolItem(state,started.id,"non-negotiable","synthetic-term-"+i);state=a.updateProtocolItem(added.state,started.id,added.id,"Synthetic term "+i);}return a.beginProtocolRun(state,started.id,a.getDateKey());}));
  const routine=page.locator(".os-habit-session");await expect(routine.locator(".os-repeated-habit")).toHaveCount(8);
  await logSettled(routine);
  const habit=await routine.evaluate(el=>({height:el.getBoundingClientRect().height,scroll:[...el.querySelectorAll("*")].some(e=>getComputedStyle(e).overflowY==="auto"&&e.scrollHeight>e.clientHeight+1)}));
  await routine.evaluate(el=>el.dispatchEvent(new WheelEvent("wheel",{deltaX:500,deltaY:0,bubbles:true,cancelable:true})));await expect(routine.getByRole("button",{name:"Keep: Synthetic term 0",exact:true})).toBeVisible();
  const protocol=await routine.evaluate(el=>({height:el.getBoundingClientRect().height,scroll:[...el.querySelectorAll("*")].some(e=>getComputedStyle(e).overflowY==="auto"&&e.scrollHeight>e.clientHeight+1)}));
  console.log("Measured real row growth",JSON.stringify({habit,protocol}));assert.ok(habit.height>346);assert.ok(protocol.height>346);assert.equal(habit.scroll,false);assert.equal(protocol.scroll,false);
}));

for(const width of [360,390])test(`Note header alignment, borderless focus and manual clearing at ${width}px`,{timeout:90_000},async()=>isolated(width,async page=>{
  const box=notePage(page),title=box.getByRole("textbox",{name:"Note title",exact:true}),body=box.getByRole("textbox",{name:"Write a note",exact:true});
  await title.fill("First synthetic Note");await body.fill("Text to clear by selecting it.");await accepted(page,"Text to clear by selecting it.");
  for(const input of [title,body]){await input.focus();await input.press("ControlOrMeta+A");await input.press("Backspace");}
  await expect.poll(()=>page.evaluate(async()=>Object.values((await window.api.load()).entries)[0].versions.at(-1).content)).toEqual({title:"",body:"",tags:[]});
  await page.reload();await ready(page);await expect(title).toHaveValue("");await expect(body).toHaveValue("");
  const entries=Object.values((await page.evaluate(()=>window.api.load())).entries);assert.equal(entries.length,1);assert.equal(entries[0].versions[0].content.title,"First synthetic Note");assert.ok(entries[0].versions.length>=2,"each accepted clearing edit can retain its own revision");
  for(const button of [box.getByRole("button",{name:"Show a Line",exact:true}),box.getByRole("button",{name:"History",exact:true})]){
    assert.equal(await button.evaluate(el=>getComputedStyle(el).color),"rgb(241, 239, 232)");const bounds=await button.boundingBox();assert.ok(bounds.height>=44&&bounds.width>=44);
  }
  const labels=await box.locator("[data-os-note-header-text]").evaluateAll(elements=>elements.map(el=>{const range=document.createRange();range.selectNodeContents(el);const rect=range.getBoundingClientRect(),style=getComputedStyle(el);return{top:rect.top,bottom:rect.bottom,font:style.fontFamily,size:style.fontSize,weight:style.fontWeight,line:style.lineHeight,spacing:style.letterSpacing};}));
  console.log("Measured Note header",width,JSON.stringify(labels));assert.ok(Math.abs(labels[0].top-labels[1].top)<=0.25);assert.ok(Math.abs(labels[0].bottom-labels[1].bottom)<=0.25);assert.deepEqual({...labels[0],top:0,bottom:0},{...labels[1],top:0,bottom:0});
  for(const input of [title,body]){await input.focus();const style=await input.evaluate(el=>{const s=getComputedStyle(el);return{outline:s.outlineStyle,border:s.borderWidth,shadow:s.boxShadow,caret:s.caretColor,focused:el===document.activeElement};});assert.deepEqual({...style,caret:null},{outline:"none",border:"0px",shadow:"none",caret:null,focused:true});assert.notEqual(style.caret,"transparent");}
  await expect(box.getByRole("button",{name:/^(Clear|Discard.*|Drafts|Save.*|Versions|Undo|Writing options)$/})).toHaveCount(0);await expect(box).not.toContainText(/draft|Saving on this device|Saved on this device/i);
  assert.equal(await box.getByRole("button",{name:"History",exact:true}).evaluate(el=>getComputedStyle(el).color),"rgb(241, 239, 232)");await box.getByRole("button",{name:"History",exact:true}).click();
  assert.equal(await box.getByRole("button",{name:"Trash",exact:true}).evaluate(el=>getComputedStyle(el).color),"rgb(241, 239, 232)");
  await expect(box.getByRole("button",{name:"New Note",exact:true})).toHaveCount(0);await box.getByRole("button",{name:"Note",exact:true}).click();await box.getByRole("button",{name:"New Note",exact:true}).click();await expect(title).toBeFocused();await expect(title).toHaveValue("");await body.fill("A separate second Note.");await saved(page,2);
}));

for(const [width,height] of [[360,740],[390,844],[416,844]])test(`Note adopts Routine glass without changing its writing frame at ${width}x${height}`,{timeout:90_000},async()=>isolated(width,async page=>{
  await page.getByRole("button",{name:"Note",exact:true}).click();
  const box=notePage(page),frame=page.locator(".os-checkin-session"),action=box.getByRole("button",{name:"New Note",exact:true});
  await expect(frame).toHaveCSS("border-radius","36px");
  await expect(frame).toHaveCSS("backdrop-filter","blur(12px) saturate(1.2)");
  await expect(box).toHaveCSS("background-color","rgba(0, 0, 0, 0)");
  await expect(box.getByRole("textbox",{name:"Write a note",exact:true})).toHaveCSS("color","rgb(241, 239, 232)");
  await expect(action).toHaveCSS("border-radius","12px");await expect(action).toHaveCSS("font-size","18px");
  const metrics=await box.evaluate(el=>{
    const frame=el.closest(".os-swipe-session"),r=frame.getBoundingClientRect(),button=el.querySelector(".os-creative-button"),b=button.getBoundingClientRect();
    const headers=[...el.querySelectorAll(".os-page-header button")].map(header=>{
      const text=header.querySelector(".os-routine-nav-text"),range=document.createRange();range.selectNodeContents(text);
      const t=range.getBoundingClientRect(),s=getComputedStyle(header);return{left:t.left-r.left-1,right:r.right-1-t.right,size:s.fontSize,weight:s.fontWeight};
    });
    return{height:r.height,buttonHeight:b.height,left:b.left-r.left-1,right:r.right-1-b.right,headers,overflow:el.scrollWidth>el.clientWidth+1};
  });
  assert.equal(metrics.height,height-196);assert.equal(metrics.buttonHeight,52);assert.equal(metrics.overflow,false);
  assert.equal(metrics.headers.length,2);
  for(const value of [metrics.left,metrics.right,metrics.headers[0].left,metrics.headers[1].right])assert.ok(Math.abs(value-24)<0.5,JSON.stringify(metrics));
  assert.ok(metrics.headers.every(h=>h.size==="16px"&&h.weight==="700"));
  const finish=await frame.evaluate(el=>{const s=getComputedStyle(el);return{s:s.boxShadow,b:s.borderColor,bg:s.backgroundColor};});
  await frame.screenshot({path:`outputs/note-glass-empty-${width}.png`});
  await box.getByRole("textbox",{name:"Note title",exact:true}).fill("A quiet moment");
  await box.getByRole("textbox",{name:"Write a note",exact:true}).fill("I sat outside after breakfast and watched the street wake up.");
  await accepted(page,"I sat outside after breakfast and watched the street wake up.");
  await box.getByRole("textbox",{name:"Write a note",exact:true}).blur();
  await frame.screenshot({path:`outputs/note-glass-writing-${width}.png`});
  await options(box,"History");await expect(box.getByRole("heading",{name:"History",exact:true})).toBeVisible();
  await expect(box.locator("time")).toHaveCSS("font-size","12px");
  await expect(box.getByRole("button",{name:"Note",exact:true})).toHaveCSS("font-size","16px");
  await frame.screenshot({path:`outputs/note-glass-history-${width}.png`});
  await page.getByRole("navigation",{name:"Circle OS",exact:true}).getByRole("link",{name:"Today",exact:true}).click();
  await openRoutineTool(page);
  const routine=page.locator(".os-habit-session");
  assert.deepEqual(await routine.evaluate(el=>{const s=getComputedStyle(el);return{s:s.boxShadow,b:s.borderColor,bg:s.backgroundColor};}),finish,"Note and Routine consume the same panel finish");
  console.log("Note glass geometry",width,height,JSON.stringify(metrics));
},{height}));

test("Note shares immediate header light and accessible glass fallbacks",{timeout:90_000},async()=>isolated(390,async(page,context)=>{
  await page.getByRole('button',{name:'Note',exact:true}).click();
  const box=notePage(page),frame=page.locator(".os-checkin-session"),history=box.getByRole("button",{name:"History",exact:true});
  await page.keyboard.press('Tab');await history.focus();await expect(history).toHaveCSS("outline-style","solid");
  await history.dispatchEvent("pointerdown");
  const light=await history.locator(".os-routine-nav-text").evaluate(el=>({clip:getComputedStyle(el).backgroundClip,duration:el.getAnimations()[0].effect.getTiming().duration}));
  assert.deepEqual(light,{clip:"text",duration:240});
  await history.click();await expect(box.getByRole("heading",{name:"History",exact:true})).toBeVisible();
  await expect(box).not.toHaveClass(/\bos-app-flip\b/);
  const back=box.getByRole("button",{name:"Note",exact:true});await back.dispatchEvent("pointerdown");
  assert.deepEqual(await back.locator(".os-routine-nav-text").evaluate(el=>el.getAnimations()[0].effect.getKeyframes().map(f=>f.backgroundPosition)),["0% 0px","100% 0px"]);
  const cdp=await context.newCDPSession(page);
  await cdp.send("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-transparency",value:"reduce"},{name:"prefers-reduced-motion",value:"reduce"}]});
  assert.equal(await page.evaluate(()=>matchMedia("(prefers-reduced-transparency: reduce)").matches),true);
  await expect(frame).toHaveCSS("backdrop-filter","none");
  assert.equal(await frame.evaluate(el => getComputedStyle(el, "::after").display), "none");
  await back.click();await expect(box.getByRole("textbox",{name:"Note title",exact:true})).toBeVisible();
  const fresh=box.getByRole("button",{name:"New Note",exact:true});await expect(fresh).toHaveCSS("backdrop-filter","none");
  await fresh.dispatchEvent("pointerdown");await expect(fresh).toHaveCSS("transform","none");
  await history.dispatchEvent("pointerdown");assert.equal(await history.locator(".os-routine-nav-text").evaluate(el=>el.getAnimations().length),0);
  await cdp.send("Emulation.setEmulatedMedia",{features:[{name:"forced-colors",value:"active"},{name:"prefers-reduced-motion",value:"reduce"}]});
  await expect(frame).toHaveCSS("backdrop-filter","none");
  assert.notEqual(await history.locator(".os-routine-nav-text").evaluate(el=>getComputedStyle(el).webkitTextFillColor),"rgba(0, 0, 0, 0)");
  await cdp.detach();
},{reducedMotion:"no-preference"}));

test("leaving Note and hiding the page flush autosave before the pause; composition waits",{timeout:90_000},async()=>isolated(390,async page=>{
  const box=notePage(page),body=box.getByRole("textbox",{name:"Write a note",exact:true});
  await body.dispatchEvent("compositionstart");await body.fill("မင်္ဂလာပါ — mixed writing");await page.waitForTimeout(1200);
  assert.equal(Object.keys((await page.evaluate(()=>window.api.load())).entries).length,0,"composition does not publish partial writing");
  await body.dispatchEvent("compositionend");await options(box,"History");await expect(row(box,"Untitled")).toBeVisible();await accepted(page,"မင်္ဂလာပါ — mixed writing");
  await row(box,"Untitled").click();await body.fill("Saved when the page hides.");await page.evaluate(()=>window.dispatchEvent(new PageTransitionEvent("pagehide")));await accepted(page,"Saved when the page hides.");
  await body.fill("Saved when leaving Today.");await page.evaluate(()=>window.goto("/os/mirror"));await accepted(page,"Saved when leaving Today.");
  await page.evaluate(()=>window.goto("/os"));await expect(body).toHaveValue("Saved when leaving Today.");
}));

test("older Note recovery copies are reachable from the collection with a short date",{timeout:90_000},async()=>isolated(390,async page=>{
  await page.clock.setFixedTime(new Date("2026-11-26T12:00:00+07:00"));
  await page.evaluate(async()=>{
    const scope=window.api.getAccountScope(),owner="account:"+scope.accountId;
    for(const title of ["Recovered one","Recovered two"]){const at="2026-11-25T05:00:00.000Z",draft={id:crypto.randomUUID(),entryId:crypto.randomUUID(),kind:"note",baseVersionId:null,baseGeneration:0,startedAt:at,attribution:window.api.writingAttribution(at,"Asia/Bangkok"),content:{title,body:title+" body",tags:[]},source:null};
      await window.api.commitWritingOperation(scope,{owner,operationId:crypto.randomUUID(),at,type:"write-draft",draft,expectedDraftVersion:0});}
  });
  await page.goto(`${baseURL}/os#note`);await ready(page);
  const box=notePage(page),panel=title=>box.locator(".os-notes-panel").filter({hasText:title});
  await expect(box.getByRole("heading",{name:"Notes",exact:true})).toBeVisible();
  await expect(box).not.toContainText(/draft|discard/i);await saved(page,0);
  for(const title of ["Recovered one","Recovered two"]){await expect(panel(title).locator("time")).toHaveText("Nov 25");await panel(title).click();await expect(box.getByRole("textbox",{name:"Note title",exact:true})).toHaveValue(title);await accepted(page,title+" body");await box.getByRole("button",{name:"Back",exact:true}).click();}
  await saved(page,2);await page.reload();await ready(page);await expect(panel("Recovered one")).toHaveCount(1);await expect(panel("Recovered two")).toHaveCount(1);
}));

test("erasing a new Note before autosave creates no empty History entry",{timeout:90_000},async()=>isolated(360,async page=>{
  const box=notePage(page),body=box.getByRole("textbox",{name:"Write a note",exact:true});await body.fill("Temporary text");await body.fill("");await options(box,"History");
  await expect(box.getByText("No saved writing yet.",{exact:true})).toBeVisible();assert.equal(Object.keys((await page.evaluate(()=>window.api.load())).entries).length,0);
  await page.reload();await ready(page);await expect(body).toHaveValue("");await options(box,"History");await expect(box.getByText("No saved writing yet.",{exact:true})).toBeVisible();
}));

test("History bins move only their own Note and restore is available only in Trash",{timeout:90_000},async()=>isolated(360,async page=>{
  const box=notePage(page),title=box.getByRole("textbox",{name:"Note title",exact:true}),body=box.getByRole("textbox",{name:"Write a note",exact:true});
  await title.fill("First note with a longer title that wraps");await body.fill("First note evidence.");await accepted(page,"First note evidence.");await box.getByRole("button",{name:"New Note",exact:true}).click();
  await expect(title).toHaveValue("");
  await title.fill("Second note");await body.fill("Second note evidence.");await accepted(page,"Second note evidence.");await options(box,"History");
  const bin=trashRow(box,"First note with a longer title that wraps"),bounds=await bin.boundingBox();assert.ok(bounds.width>=44&&bounds.height>=44);assert.equal(await bin.evaluate(el=>getComputedStyle(el).color),"rgb(227, 107, 55)");
  await bin.focus();await page.keyboard.press("Tab");await page.keyboard.press("Shift+Tab");await expect(bin).toBeFocused();assert.equal(await bin.evaluate(el=>getComputedStyle(el).outlineStyle),"solid","button keyboard focus stays visible");
  await page.locator(".os-checkin-session").screenshot({path:"outputs/note-controls-history-360.png"});await bin.click();
  await expect(box.getByRole("heading",{name:"History",exact:true})).toBeVisible();await expect(row(box,"First note")).toHaveCount(0);await expect(row(box,"Second note")).toBeVisible();await expect(box.getByRole("button",{name:"Undo",exact:true})).toHaveCount(0);
  const before=Object.values((await page.evaluate(()=>window.api.load())).entries);assert.equal(before.find(e=>e.versions.at(-1).content.title.startsWith("First note")).status,"trashed");assert.equal(before.find(e=>e.versions.at(-1).content.title==="Second note").status,"active");
  await page.reload();await ready(page);await options(box,"History");await expect(row(box,"First note")).toHaveCount(0);await box.getByRole("button",{name:"Trash",exact:true}).click();await row(box,"First note").click();await box.getByRole("button",{name:"Restore",exact:true}).click();
  await expect(row(box,"First note")).toBeVisible();await expect(row(box,"Second note")).toBeVisible();const after=Object.values((await page.evaluate(()=>window.api.load())).entries);assert.deepEqual(after.map(e=>[e.id,e.versions]),before.map(e=>[e.id,e.versions]));
}));

test("a recovered History row is saved before Trash and a failed save keeps all its text",{timeout:90_000},async()=>isolated(390,async page=>{
  await page.evaluate(async()=>{const scope=window.api.getAccountScope(),owner="account:"+scope.accountId;for(const title of ["Recovered target","Other recovery"]){const at=new Date().toISOString(),draft={id:crypto.randomUUID(),entryId:crypto.randomUUID(),kind:"note",baseVersionId:null,baseGeneration:0,startedAt:at,attribution:window.api.writingAttribution(at,"Asia/Bangkok"),content:{title,body:title+" text",tags:[]},source:null};await window.api.commitWritingOperation(scope,{owner,operationId:crypto.randomUUID(),at,type:"write-draft",draft,expectedDraftVersion:0});}});
  const box=notePage(page);await options(box,"History");
  await page.evaluate(()=>{const put=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(value,...args){if(this.name==="writing"&&value.entries&&Object.keys(value.entries).length){IDBObjectStore.prototype.put=put;throw new DOMException("Synthetic full device","QuotaExceededError");}return put.call(this,value,...args);};});
  await trashRow(box,"Recovered target").click();await expect(box.getByRole("alert")).toContainText("Note not saved.");await expect(row(box,"Recovered target")).toBeVisible();let state=await page.evaluate(()=>window.api.load());assert.equal(Object.keys(state.entries).length,0);assert.equal(Object.values(state.drafts).filter(d=>d.status==="active").length,2);
  await trashRow(box,"Recovered target").click();await expect(row(box,"Recovered target")).toHaveCount(0);await expect(row(box,"Other recovery")).toBeVisible();await expect(box.getByRole("button",{name:"Undo",exact:true})).toHaveCount(0);
  await box.getByRole("button",{name:"Trash",exact:true}).click();await row(box,"Recovered target").click();await expect(box.getByText("Recovered target text",{exact:true})).toBeVisible();await box.getByRole("button",{name:"Restore",exact:true}).click();await expect(row(box,"Recovered target")).toBeVisible();await expect(row(box,"Other recovery")).toBeVisible();
  state=await page.evaluate(()=>window.api.load());assert.equal(Object.values(state.entries)[0].versions.at(-1).content.body,"Recovered target text");assert.equal(Object.values(state.drafts).find(d=>d.status==="active").content.body,"Other recovery text");
}));

test("a stale recovered row cannot trash a newer saved Note",{timeout:90_000},async()=>isolated(390,async page=>{
  const box=notePage(page);await box.getByRole("textbox",{name:"Note title",exact:true}).fill("Original Note");await box.getByRole("textbox",{name:"Write a note",exact:true}).fill("Original text");await accepted(page,"Original text");await options(box,"History");
  await page.evaluate(async()=>{const a=window.api,scope=a.getAccountScope(),state=await a.load(),entry=Object.values(state.entries)[0],at=new Date().toISOString(),base={entryId:entry.id,kind:"note",baseVersionId:entry.currentVersionId,baseGeneration:entry.generation,startedAt:entry.startedAt,attribution:entry.versions.at(-1).attribution,source:null};
    const commit=values=>a.commitWritingOperation(scope,{owner:state.owner,operationId:crypto.randomUUID(),at,...values});
    const recovery={...base,id:crypto.randomUUID(),content:{title:"Older recovery",body:"Older recovered text",tags:[]}};await commit({type:"write-draft",draft:recovery,expectedDraftVersion:0});
    const newer={...base,id:crypto.randomUUID(),content:{title:"Current saved copy",body:"Newer accepted text",tags:[]}};await commit({type:"write-draft",draft:newer,expectedDraftVersion:0});await commit({type:"save",draft:{...newer,version:1}});
  });
  await expect(row(box,"Current saved copy")).toBeVisible();await trashRow(box,"Older recovery").click();await expect(box.getByRole("alert")).toContainText("Open it to review both copies");await expect(row(box,"Current saved copy")).toBeVisible();
  const state=await page.evaluate(()=>window.api.load()),entry=Object.values(state.entries)[0];assert.equal(entry.status,"active");assert.equal(entry.versions.at(-1).content.body,"Newer accepted text");assert.ok(Object.values(state.drafts).some(d=>d.status==="active"&&d.content.body==="Older recovered text"));
}));

test("New Note flushes in-flight typing and keeps the current note if saving fails",{timeout:90_000},async()=>isolated(390,async page=>{
  const box=notePage(page),title=box.getByRole("textbox",{name:"Note title",exact:true}),body=box.getByRole("textbox",{name:"Write a note",exact:true}),fresh=box.getByRole("button",{name:"New Note",exact:true});
  await expect(fresh).toBeVisible();
  await page.evaluate(()=>{const digest=crypto.subtle.digest.bind(crypto.subtle);crypto.subtle.digest=async(...args)=>{if(new TextDecoder().decode(args[1]).includes('"type":"save"')){crypto.subtle.digest=digest;await new Promise(resolve=>window.releaseNewNote=resolve);}return digest(...args);};});
  await title.fill("Save before the next note");await fresh.click();await page.waitForFunction(()=>Boolean(window.releaseNewNote));
  await expect(title).toHaveValue("Save before the next note");await body.fill("Typing while New Note waits.");await page.evaluate(()=>window.releaseNewNote());
  await expect(title).toHaveValue("");await expect(body).toHaveValue("");await accepted(page,"Typing while New Note waits.");await saved(page,1);
  await expect(fresh).toHaveAttribute("aria-busy","false");await body.dispatchEvent("compositionstart");await body.fill("Unfinished composition");await fresh.click();await expect(fresh).toHaveAttribute("aria-busy","false");await expect(body).toHaveValue("Unfinished composition");
  await body.dispatchEvent("compositionend");
  await page.evaluate(()=>{const put=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(value,...args){if(this.name==="writing"&&value.entries&&Object.keys(value.entries).length>1){IDBObjectStore.prototype.put=put;throw new DOMException("Synthetic full device","QuotaExceededError");}return put.call(this,value,...args);};});
  await fresh.click();await expect(box.getByRole("alert")).toContainText("Note not saved.");await expect(body).toHaveValue("Unfinished composition");await saved(page,1);await expect(fresh).toHaveAttribute("aria-busy","false");
  await fresh.click();await expect(title).toBeFocused();await expect(body).toHaveValue("");await accepted(page,"Unfinished composition");await saved(page,2);
  await options(box,"History");await expect(fresh).toHaveCount(0);await expect(row(box,"Save before the next note")).toBeVisible();
}));

for(const [width,height] of [[390,844],[360,667]])test(`Note, History and Trash stay bounded at ${width}x${height}`,{timeout:90_000},async()=>isolated(width,async(page,context)=>{
  const box=notePage(page),frame=page.locator(".os-checkin-session"),body=box.getByRole("textbox",{name:"Write a note",exact:true});
  const long=Array.from({length:45},(_,i)=>`Line ${i+1}: synthetic writing stays inside the frame.`).join("\n");
  await box.getByRole("textbox",{name:"Note title",exact:true}).fill("A longer bounded note");await body.fill(long);await accepted(page,long);
  async function settled(){await expect(box).not.toHaveClass(/\bos-app-flip\b/);await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));await expect(box.locator(".os-page-body")).toHaveCSS("scrollbar-width","none");}
  async function dimensions(){return box.evaluate(el=>{const body=el.querySelector(".os-page-body"),frame=el.closest(".os-swipe-session"),header=el.querySelector(".os-page-header"),footer=el.querySelector(".os-page-footer"),rect=frame.getBoundingClientRect();return{height:rect.height,bodyHeight:body.clientHeight,overflow:body.scrollHeight-body.clientHeight,top:body.scrollTop,header:header.getBoundingClientRect().top-rect.top,footer:footer.getBoundingClientRect().top-rect.top,footerClass:footer.className,footerHeight:footer.getBoundingClientRect().height,footerPadding:getComputedStyle(footer).paddingTop,parts:[...footer.children].map(e=>({height:e.getBoundingClientRect().height,parts:[...e.children].map(c=>({tag:c.tagName,height:c.getBoundingClientRect().height,cls:c.className}))})),scrollers:[...el.querySelectorAll("*")].filter(e=>["auto","scroll"].includes(getComputedStyle(e).overflowY)&&e.scrollHeight>e.clientHeight+1).length};});}
  const ceiling=Math.min(480,height*.6),initial=await dimensions();console.log("Bounded Note",width,height,JSON.stringify(initial));assert.ok(Math.abs(initial.height-ceiling)<=1);assert.ok(initial.bodyHeight>50);assert.ok(initial.overflow>500);assert.equal(initial.scrollers,1);
  await frame.scrollIntoViewIfNeeded();await box.locator(".os-page-body").evaluate(el=>el.scrollTop=el.scrollHeight);
  const before=await dimensions();await body.press("ControlOrMeta+End");await body.press("Enter");await body.pressSequentially("Last visible line");
  await expect.poll(()=>body.evaluate(el=>el.scrollTop)).toBe(0);
  const caret=await box.locator(".os-page-body").evaluate(el=>{const field=el.querySelector('textarea[aria-label="Write a note"]'),line=parseFloat(getComputedStyle(field).lineHeight);return{bottom:field.getBoundingClientRect().bottom,viewport:el.getBoundingClientRect().bottom,line,innerScroll:field.scrollTop,client:field.clientHeight,scroll:field.scrollHeight};});
  assert.ok(caret.bottom<=caret.viewport+caret.line,"typing at the end stays in the visible body");assert.equal(caret.innerScroll,0,`textarea does not create a second scroll area: ${JSON.stringify(caret)}`);
  const after=await dimensions();assert.equal(after.header,before.header);assert.equal(after.footer,before.footer);assert.equal(after.height,before.height);
  await frame.screenshot({path:`outputs/note-bounded-write-${width}.png`});
  await page.evaluate(async()=>{const a=window.api,scope=a.getAccountScope(),owner="account:"+scope.accountId;
    for(let i=0;i<24;i++){const at=new Date(Date.now()-i*60_000-60_000).toISOString(),draft={id:crypto.randomUUID(),entryId:crypto.randomUUID(),kind:"note",baseVersionId:null,baseGeneration:0,startedAt:at,attribution:a.writingAttribution(at,"Asia/Bangkok"),content:{title:`Synthetic row ${String(i).padStart(2,"0")}`,body:Array(30).fill("Long synthetic Trash content.").join("\n"),tags:[]},source:null};
      const commit=values=>a.commitWritingOperation(scope,{owner,operationId:crypto.randomUUID(),at,...values});await commit({type:"write-draft",draft,expectedDraftVersion:0});const {receipt}=await commit({type:"save",draft:{...draft,version:1}});if(i>=12)await commit({type:"trash",entryId:draft.entryId,expectedGeneration:receipt.generation});}
  });
  await options(box,"History");await expect(box.getByRole("heading",{name:"History",exact:true})).toBeVisible();await settled();await expect(box.getByRole("button",{name:"New Note",exact:true})).toHaveCount(0);
  let metrics=await dimensions();assert.ok(Math.abs(metrics.height-ceiling)<=1);assert.equal(metrics.scrollers,1);assert.equal(metrics.top,0,"a new page begins at the top");
  const scrollbox=box.locator(".os-page-body");await scrollbox.hover();await page.mouse.wheel(0,240);await expect.poll(()=>scrollbox.evaluate(el=>el.scrollTop)).toBeGreaterThan(0);await expect(box.getByRole("heading",{name:"History",exact:true})).toBeVisible();
  const touch=await context.newCDPSession(page),rect=await scrollbox.boundingBox(),x=rect.x+rect.width/2,y=rect.y+rect.height-15;
  await touch.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x,y}]});for(let delta=15;delta<Math.min(rect.height-15,100);delta+=15)await touch.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[{x,y:y-delta}]});await touch.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});await touch.detach();
  await expect(box.getByRole("heading",{name:"History",exact:true})).toBeVisible();await settled();await scrollbox.evaluate(el=>el.scrollTop=el.scrollHeight);await row(box,"Synthetic row 11").click();await expect(box.getByRole("textbox",{name:"Note title",exact:true})).toHaveValue("Synthetic row 11");await settled();
  await options(box,"History");await expect(box.getByRole("heading",{name:"History",exact:true})).toBeVisible();await settled();await frame.screenshot({path:`outputs/note-bounded-history-${width}.png`});await trashRow(box,"A longer bounded note").click();await expect(row(box,"A longer bounded note")).toHaveCount(0);await expect(box).not.toContainText(/Moved to Trash|Undo/);
  await box.getByRole("button",{name:"Trash",exact:true}).click();await expect(box.getByRole("heading",{name:"Trash",exact:true})).toBeVisible();await settled();metrics=await dimensions();assert.ok(Math.abs(metrics.height-ceiling)<=1);assert.equal(metrics.scrollers,1);assert.equal(metrics.top,0);await scrollbox.evaluate(el=>el.scrollTop=el.scrollHeight);await row(box,"Synthetic row 23").click();
  await expect(box.getByRole("button",{name:"Restore",exact:true})).toBeVisible();await settled();metrics=await dimensions();console.log("Bounded Trash",width,height,JSON.stringify(metrics));assert.ok(Math.abs(metrics.height-ceiling)<=1);assert.equal(metrics.scrollers,1);assert.ok(metrics.bodyHeight>50);await expect(box.getByRole("button",{name:"Delete forever",exact:true})).toBeVisible();
  await scrollbox.evaluate(el=>el.scrollTop=el.scrollHeight);const detail=await dimensions();assert.equal(detail.header,metrics.header);assert.equal(detail.footer,metrics.footer,JSON.stringify({metrics,detail}));await frame.screenshot({path:`outputs/note-bounded-trash-${width}.png`});
  await page.setViewportSize({width,height:560});await expect.poll(async()=>(await dimensions()).height).toBeLessThanOrEqual(346);await expect(box.getByRole("button",{name:"Restore",exact:true})).toBeVisible();await page.setViewportSize({width,height});await settled();
  await box.getByRole("button",{name:"Delete forever",exact:true}).click();await expect(box.getByRole("button",{name:"Cancel",exact:true})).toBeVisible();await settled();assert.ok((await dimensions()).height<=ceiling+1);await box.getByRole("button",{name:"Cancel",exact:true}).click();await expect(box.getByRole("button",{name:"Restore",exact:true})).toBeVisible();await settled();
},{height,reducedMotion:height===844?"no-preference":"reduce"}));
