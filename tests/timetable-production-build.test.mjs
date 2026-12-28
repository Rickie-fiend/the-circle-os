import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createRequire} from 'node:module';
import {timetableProductionHost} from '../app/os/imprint-onboarding-build.js';

const host='the-circle-os-ashen.vercel.app';
const valid={CIRCLE_TIMETABLE_PRODUCTION:'1',CIRCLE_COMBINED_SYNC_PRODUCTION:'1',NEXT_PUBLIC_CIRCLE_WRITING_SYNC:'enabled',VERCEL:'1',VERCEL_ENV:'production',VERCEL_GIT_COMMIT_REF:'main',CIRCLE_IMPRINT_PRODUCTION_ONBOARDING:'1',NEXT_PUBLIC_CIRCLE_AUTH_MODE:'supabase',NEXT_PUBLIC_SUPABASE_URL:'https://gcqmblrkpfvjnewzdycj.supabase.co',NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:'synthetic-public-key'};

test('Timetable production requires the exact reviewed account/build configuration',()=>{
  assert.equal(timetableProductionHost({}),'');
  assert.equal(timetableProductionHost(valid),host);
  for(const [key,value] of Object.entries({CIRCLE_TIMETABLE_PRODUCTION:'enabled',CIRCLE_COMBINED_SYNC_PRODUCTION:'',NEXT_PUBLIC_CIRCLE_WRITING_SYNC:'',VERCEL:'',VERCEL_ENV:'preview',VERCEL_GIT_COMMIT_REF:'other',CIRCLE_IMPRINT_PRODUCTION_ONBOARDING:'',NEXT_PUBLIC_CIRCLE_AUTH_MODE:'legacy',NEXT_PUBLIC_SUPABASE_URL:'https://other.supabase.co',NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:''}))assert.throws(()=>timetableProductionHost({...valid,[key]:value}),key);
});

test('Compiled hosted Timetable route strips selectors and retains authenticated private sync',{skip:process.env.CIRCLE_TEST_TIMETABLE_PRODUCTION_BUILD!=='1'},async t=>{
  const require=createRequire(import.meta.url),{POST}=require('../.next/server/app/os/shared-task-sync/route.js').routeModule.userland;
  const original=globalThis.fetch,calls=[];let denied=false;
  t.after(()=>{globalThis.fetch=original;});
  globalThis.fetch=async(url,init)=>{
    calls.push(url);assert.equal(new URL(url).origin,valid.NEXT_PUBLIC_SUPABASE_URL);
    assert.equal(init.headers.Authorization,'Bearer synthetic-token');assert.equal(init.cache,'no-store');
    if(url.endsWith('/auth/v1/user'))return Response.json({id:'synthetic-owner',email_confirmed_at:'2026-12-27'});
    assert.ok(url.endsWith('/rpc/circle_timetable_sync'));
    const body=JSON.parse(init.body);assert.deepEqual(Object.keys(body).sort(),['operation','owner']);assert.equal(body.owner,'synthetic-owner');
    return denied?new Response('private upstream detail',{status:403}):Response.json(body.operation?{status:'accepted',operationId:body.operation.id,revision:1}:[]);
  };
  const request=(auth=true,operation=null,hostname=host)=>new Request('https://'+hostname+'/os/shared-task-sync',{method:'POST',headers:auth?{Authorization:'Bearer synthetic-token'}:{},body:JSON.stringify({owner:'synthetic-owner',timetableInventory:true,operation})});
  const out=await POST(request(false));assert.notEqual(out.status,200);assert.equal(await out.text(),'');assert.equal(calls.length,0);
  const inventory=await POST(request());assert.equal(inventory.status,200);assert.equal(inventory.headers.get('cache-control'),'private, no-store');assert.deepEqual(await inventory.json(),[]);
  const accepted=await POST(request(true,{id:'operation-one'}));assert.equal((await accepted.json()).operationId,'operation-one');
  denied=true;const failure=await POST(request());assert.equal(failure.status,403);assert.equal(await failure.text(),'');
  assert.equal((await POST(request(true,null,'unreviewed.vercel.app'))).status,404);
});
