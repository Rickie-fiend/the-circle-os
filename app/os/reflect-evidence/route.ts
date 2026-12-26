import {readReflectEvidence} from './server';
export async function POST(request:Request){
 if(process.env.NEXT_PUBLIC_CIRCLE_REFLECT_SYNC!=='enabled')return new Response(null,{status:404});
 if(!request.headers.get('authorization')?.startsWith('Bearer '))return new Response(null,{status:401,headers:{'Cache-Control':'private, no-store'}});
 try{
  const text=await request.text();if(Buffer.byteLength(text)>32768)return new Response(null,{status:413});
  const body=JSON.parse(text);
  return Response.json(await readReflectEvidence(request,body.sources),{headers:{'Cache-Control':'private, no-store'}});
 }catch{return new Response(null,{status:503,headers:{'Cache-Control':'private, no-store'}});}
}
