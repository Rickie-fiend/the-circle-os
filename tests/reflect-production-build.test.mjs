import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createRequire} from 'node:module';
import {validateReflectSyncBuild} from '../app/os/imprint-onboarding-build.js';
const valid={NEXT_PUBLIC_CIRCLE_REFLECT_SYNC:'enabled',VERCEL:'1',VERCEL_ENV:'production',VERCEL_GIT_COMMIT_REF:'main',CIRCLE_IMPRINT_PRODUCTION_ONBOARDING:'1',NEXT_PUBLIC_CIRCLE_AUTH_MODE:'supabase',NEXT_PUBLIC_SUPABASE_URL:'https://gcqmblrkpfvjnewzdycj.supabase.co',NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:'synthetic-public-key'};
test('Reflect activation rejects incorrect production configuration',()=>{
 assert.equal(validateReflectSyncBuild({}),false);assert.equal(validateReflectSyncBuild(valid),true);
 for(const [key,value] of [['VERCEL',''],['VERCEL_ENV','preview'],['VERCEL_GIT_COMMIT_REF','other'],['CIRCLE_IMPRINT_PRODUCTION_ONBOARDING',''],['NEXT_PUBLIC_CIRCLE_AUTH_MODE','legacy'],['NEXT_PUBLIC_SUPABASE_URL','https://other.supabase.co'],['NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY',''],['NEXT_PUBLIC_CIRCLE_REFLECT_SYNC','yes']])assert.throws(()=>validateReflectSyncBuild({...valid,[key]:value}));
});
test('Compiled enabled Reflect endpoint enforces authentication and private source access',{skip:process.env.CIRCLE_TEST_REFLECT_PRODUCTION_BUILD!=='1'},async t=>{
 const require=createRequire(import.meta.url),{POST}=require('../.next/server/app/os/reflect-evidence/route.js').routeModule.userland;
 const original=globalThis.fetch,calls=[];let denied=false;
 t.after(()=>{globalThis.fetch=original;});
 globalThis.fetch=async(url,init)=>{calls.push(url);assert.equal(new URL(url).origin,valid.NEXT_PUBLIC_SUPABASE_URL);assert.equal(init.headers.Authorization,'Bearer synthetic-token');assert.equal(init.cache,'no-store');
 if(url.endsWith('/auth/v1/user'))return Response.json({id:'synthetic-owner',email_confirmed_at:'2026-12-26'});
 assert.ok(url.endsWith('/rpc/circle_reflect_evidence'));assert.deepEqual(JSON.parse(init.body),{sources:[{kind:'feeling',id:'one'}]});return denied?new Response('private upstream detail',{status:403}):Response.json([{sourceId:'feeling:one',value:0}]);};
 const request=(auth=true)=>new Request('https://the-circle-os-ashen.vercel.app/os/reflect-evidence',{method:'POST',headers:auth?{Authorization:'Bearer synthetic-token'}:{},body:JSON.stringify({sources:[{kind:'feeling',id:'one'}]})});
 assert.equal((await POST(request(false))).status,401);assert.equal(calls.length,0);
 const result=await POST(request());assert.equal(result.status,200);assert.equal(result.headers.get('cache-control'),'private, no-store');assert.deepEqual(await result.json(),[{sourceId:'feeling:one',value:0}]);
 denied=true;const failure=await POST(request());assert.equal(failure.status,503);assert.equal(await failure.text(),'');
});
