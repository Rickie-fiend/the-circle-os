import {catalogAccount} from '../catalog/server';
/** Same-owner source retrieval only; this does not generate or publish an Athena response. */
export async function readReflectEvidence(request:Request,sources:unknown){
 if(!Array.isArray(sources)||sources.length>50)throw Error('Invalid reflection sources.');
 const {url,headers}=await catalogAccount(request);
 const response=await fetch(`${url}/rest/v1/rpc/circle_reflect_evidence`,{method:'POST',headers,body:JSON.stringify({sources}),cache:'no-store',redirect:'error',signal:AbortSignal.any([request.signal,AbortSignal.timeout(12000)])});
 if(!response.ok)throw Error('Couldn’t read saved reflection sources.');
 return response.json();
}
