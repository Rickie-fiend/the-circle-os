import { canonicalWriting, writingDigest } from './writing-cloud-model.js';

const same = (a,b) => canonicalWriting(a) === canonicalWriting(b);
const requireRecord = (ok,message='These copies changed. Review them again.') => {if(!ok)throw Error(message);};

/** Saved sources only. Drafts and durable-but-unaccepted snapshots are excluded. */
export async function reflectUploads(kind,ledger) {
  requireRecord(['feeling','gratitude'].includes(kind),'Invalid reflection kind.');
  const result=[];
  for(const moment of Object.values(ledger.moments)) {
    result.push({kind,id:moment.id,type:'moment',moment});
    const note=kind==='gratitude'?ledger.notes?.[moment.id]:null;
    if(note)result.push({kind,id:moment.id,type:'note',note:{...note,id:await writingDigest({momentId:moment.id,...note})}});
  }
  return result;
}

/** Local drafts and the original accepted moments never become cloud state. */
export function receiveReflectHeads(ledger,heads,owner,kind) {
  const next=structuredClone(ledger);
  next.cloud={...next.cloud};
  for(const head of heads) {
    requireRecord(typeof head.id==='string'&&head.id.length>0&&head.id.length<=128&&!['__proto__','constructor','prototype'].includes(head.id),'Invalid reflection identity.');
    requireRecord(head.owner===owner&&head.kind===kind&&head.id===head.moment?.id,'Invalid reflection owner or source.');
    requireRecord(Number.isSafeInteger(head.revision)&&head.revision>=0&&Array.isArray(head.notes),'Invalid reflection reply.');
    requireRecord(head.notes.every(note=>typeof note.id==='string'&&typeof note.text==='string'&&note.text.trim()&&Number.isFinite(Date.parse(note.at))),'Invalid saved note.');
    requireRecord(new Set(head.notes.map(note=>note.id)).size===head.notes.length,'Duplicate saved note.');
    requireRecord(head.main===null||head.notes.some(note=>note.id===head.main),'Invalid main note.');
    if(kind==='feeling')requireRecord(head.notes.length===0&&head.main===null,'Invalid feeling annotation.');
    const old=next.cloud[head.id];
    if(old?.revision>head.revision)continue;
    if(old?.revision===head.revision)requireRecord(same(old.head,head),'A saved cloud revision changed.');
    const local=next.moments[head.id];
    requireRecord(!local||same(local,head.moment),'A saved moment changed. Both copies must be reviewed.');
    next.moments[head.id]=structuredClone(head.moment);
    next.cloud[head.id]={...old,revision:head.revision,head:structuredClone(head)};
  }
  return next;
}

/** Like Note: capture the exact reviewed version, persist the request before sending. */
export async function prepareReflectChoice(ledger,id,noteId,at) {
  const entry=ledger.cloud?.[id];
  requireRecord(entry&&!entry.choice&&entry.head.notes.some(note=>note.id===noteId));
  requireRecord(new Date(at).toISOString()===at);
  const snapshot={id,owner:entry.head.owner,kind:entry.head.kind,revision:entry.revision,noteId,at,notes:structuredClone(entry.head.notes)};
  return {...snapshot,requestId:await writingDigest(snapshot)};
}
export function queueReflectChoice(ledger,request) {
  const entry=ledger.cloud?.[request.id];
  requireRecord(entry&&!entry.choice&&entry.revision===request.revision&&same(entry.head.notes,request.notes));
  requireRecord(entry.head.owner===request.owner&&entry.head.kind===request.kind&&entry.head.notes.some(note=>note.id===request.noteId));
  const next=structuredClone(ledger);next.cloud[request.id].choice=structuredClone(request);return next;
}
export function receiveReflectChoice(ledger,request,reply) {
  requireRecord(reply.requestId===request.requestId&&same(ledger.cloud?.[request.id]?.choice,request));
  requireRecord(['resolved','changed'].includes(reply.status));
  requireRecord(reply.head.id===request.id&&reply.head.owner===request.owner&&reply.head.kind===request.kind);
  if(reply.status==='resolved')requireRecord(reply.head.revision===request.revision+1&&reply.head.main===request.noteId&&same(reply.head.notes,request.notes));
  const next=structuredClone(ledger);delete next.cloud[request.id].choice;
  return receiveReflectHeads(next,[reply.head],request.owner,request.kind);
}

/** Athena receives the chosen saved source, not drafts, variants or an inferred diagnosis. */
export function reflectEvidence(heads,owner) {
  return heads.map(head=>{
    requireRecord(head.owner===owner,'Invalid reflection evidence owner.');
    const note=head.kind==='feeling'?head.moment.note:head.notes.find(note=>note.id===head.main)?.text;
    return {sourceId:`${head.kind}:${head.id}`,kind:head.kind,evidenceKind:'self-reported',at:head.moment.at,
      day:head.moment.day,timeZone:head.moment.timeZone,
      ...(head.kind==='feeling'?{value:head.moment.value}:{}),note:note||'',revision:head.revision};
  });
}
