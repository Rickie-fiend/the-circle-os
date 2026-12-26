import assert from 'node:assert/strict';
import {randomUUID,randomBytes} from 'node:crypto';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {verifyReflectHosted} from '../tests/reflect-sync-live.browser.mjs';
if(!process.argv.includes('--write'))throw Error('Approved hosted writes require --write.');
const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,secret=process.env.SUPABASE_SECRET_KEY;
assert.equal(url,'https://gcqmblrkpfvjnewzdycj.supabase.co','Only the approved CircleOS Server target is allowed');
assert.ok(key&&secret,'Missing hosted test credentials');
const accounts=[];let checked=0;
const report={target:'CircleOS Server',accounts:[],passed:false,cleanup:false};
await mkdir('outputs',{recursive:true});
const save=()=>writeFile('outputs/reflect-hosted-result.json',JSON.stringify(report,null,2));
async function admin(path,body,method='POST'){
 const r=await fetch(url+path,{method,headers:{apikey:secret,Authorization:'Bearer '+secret,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(20000)});
 assert.ok(r.ok,`Synthetic account administration HTTP ${r.status}`);return r;
}
async function removeTemporary(id){
 assert.match(id,/^[a-f0-9-]{36}$/);
 const read=()=>fetch(url+'/auth/v1/admin/users/'+id,{headers:{apikey:secret,Authorization:'Bearer '+secret},signal:AbortSignal.timeout(15000)});
 const before=await read();if(before.status===404)return;
 assert.ok(before.ok,'Read synthetic account before cleanup');const user=await before.json();assert.match(user.email,/^reflect-[a-f0-9-]+@example.com$/);
 await admin('/auth/v1/admin/users/'+id,undefined,'DELETE');assert.equal((await read()).status,404,'Temporary account removed');
}
if(process.argv.includes('--cleanup-only')){
 const previous=JSON.parse(await readFile('outputs/reflect-hosted-result.json','utf8'));
 assert.equal(previous.target,'CircleOS Server');
 const results=await Promise.allSettled(previous.accounts.map(removeTemporary));assert.ok(results.every(r=>r.status==='fulfilled'),'Synthetic cleanup incomplete');
 previous.cleanup=true;await writeFile('outputs/reflect-hosted-result.json',JSON.stringify(previous,null,2));console.log('Stopped-attempt temporary accounts deleted');process.exit(0);
}
try{
 for(let i=0;i<2;i++){
  const account={email:`reflect-${randomUUID()}@example.com`,password:randomBytes(32).toString('hex')};
  const r=await admin('/auth/v1/admin/users',{...account,email_confirm:true,user_metadata:{alias:'Synthetic Reflect check'}});
  account.id=(await r.json()).id;accounts.push(account);report.accounts.push(account.id);await save();
 }
 checked=await verifyReflectHosted({url,key,secret,accounts});report.passed=true;report.checks=checked;
}finally{
 const results=await Promise.allSettled(accounts.map(account=>removeTemporary(account.id)));
 report.cleanup=results.every(r=>r.status==='fulfilled');await save();assert.ok(report.cleanup,'Synthetic cleanup incomplete; recorded IDs require cleanup');console.log(JSON.stringify({passed:report.passed,checks:checked,temporaryAccountsRemoved:accounts.length}));
}
