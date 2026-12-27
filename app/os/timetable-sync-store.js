import { assertAccountScope, scopedTransaction } from './account-scope.js';
import { circleClock, planVersionForDay } from './timetable-model.js';

export function reviewedTimetablePlan(saved, chosen, today) {
  if (saved.id !== chosen.id || saved.itemId !== chosen.itemId || saved.kind !== chosen.kind) throw Error('These copies belong to different items.');
  const effective = planVersionForDay(chosen,today);
  if(effective?.until&&effective.until<today)throw Error('This copy ends before today. Use the saved copy and review future dates.');
  const current=effective&&!(effective.repeat==='once'&&effective.from<today)?effective:null;
  return {...structuredClone(saved),versions:[...saved.versions.filter(v=>v.from<today),...(current?[{...structuredClone(current),from:today}]:[]),...structuredClone(chosen.versions.filter(v=>v.from>today))],exceptions:{...Object.fromEntries(Object.entries(saved.exceptions).filter(([day])=>day<today)),...structuredClone(Object.fromEntries(Object.entries(chosen.exceptions).filter(([day])=>day>=today)))}};
}

export function chooseTimetableCopy(scope,key,expected,chosen) {
  assertAccountScope(scope);
  return transaction(scope,ledger=>{
    const entry=ledger[key];
    if(!entry?.competing?.length || !same(entry,expected)) throw Error('These copies changed. Reopen the comparison.');
    if(chosen && !entry.competing.some(record=>same(record,chosen))) throw Error('This copy is no longer available.');
    const plan=chosen?reviewedTimetablePlan(entry.head.record.routinePlan,chosen.routinePlan,circleClock().day):null;
    ledger[key]={...entry,reviewed:[...(entry.reviewed??[]),{head:entry.head,copies:entry.competing}],competing:[],pending:plan?[{id:crypto.randomUUID(),baseRevision:entry.head.revision,timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone,record:{routinePlan:plan}}]:[]};
    return true;
  });
}

const same = (a,b) => JSON.stringify(a) === JSON.stringify(b);
const locks = new WeakSet();
function transaction(scope, change) {
  if (scope.kind !== 'account') throw Error('Sign in to save a timetable.');
  return scopedTransaction(scope, 'circle-timetable-sync', 'records', change ? 'readwrite' : 'readonly',
    db => db.createObjectStore('records'), (store, result, fail) => {
      const request = store.get('ledger');
      request.onsuccess = () => {
        try { const ledger = Object.assign(Object.create(null), request.result); if (change?.(ledger)) store.put(ledger,'ledger'); result(ledger); }
        catch (error) { fail(error); }
      };
    });
}
export const readTimetableSync = scope => transaction(scope);
export function timetablePlans(ledger) {
  return Object.values(ledger).flatMap(entry => {
    const record = entry.pending?.at(-1)?.record ?? entry.head?.record;
    return record ? [record.routinePlan] : [];
  });
}
export function queueTimetablePlan(scope, plan, expectedRevision, creation = null) {
  assertAccountScope(scope);
  const record = structuredClone({ routinePlan: plan, ...(creation && { creation }) });
  return transaction(scope, ledger => {
    const key = `${plan.kind}:${plan.itemId}`;
    const entry = ledger[key] ?? {};
    if (entry.competing?.length) throw Error('Review the competing timetable copies first.');
    const base = (entry.head?.revision ?? 0) + (entry.pending?.length ?? 0);
    if (base !== expectedRevision) throw Error('This timetable changed. Reopen it to continue.');
    const visible = entry.pending?.at(-1)?.record ?? entry.head?.record;
    if (same(visible?.routinePlan, plan)) return false;
    ledger[key] = { ...entry, pending: [...(entry.pending ?? []), { id: crypto.randomUUID(), baseRevision: base, timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone, record }] };
    return true;
  });
}
export async function syncTimetablePlans(scope, request) {
  assertAccountScope(scope);
  if (locks.has(scope)) return;
  locks.add(scope);
  const call = async operation => {
    assertAccountScope(scope);
    const response = await request('/os/shared-task-sync', { method:'POST', headers:{'Content-Type':'application/json'},
      signal:scope.signal, body:JSON.stringify({ owner:scope.accountId, timetableInventory:true, operation }) });
    if (!response.ok) throw Error('Could not sync your timetable.');
    const reply = await response.json(); assertAccountScope(scope); return reply;
  };
  try {
    const local = await readTimetableSync(scope);
    for (const [key, entry] of Object.entries(local)) {
      for (const operation of entry.pending ?? []) {
        const reply = await call(operation);
        await transaction(scope, ledger => {
          const current = ledger[key];
          if (current?.pending?.[0]?.id !== operation.id) return false;
          if (reply.status === 'accepted') {
            if (reply.operationId !== operation.id || reply.revision !== operation.baseRevision + 1) throw Error('Unexpected timetable acknowledgement.');
            ledger[key] = { ...current, head:{record:{routinePlan:operation.record.routinePlan},revision:reply.revision}, pending:current.pending.slice(1) };
          } else if (reply.status === 'conflict' && reply.head?.record?.routinePlan && Number.isInteger(reply.head.revision)) {
            ledger[key] = { ...current, head:reply.head, competing:[...(current.competing ?? []), ...current.pending.map(op=>op.record)], pending:[] };
          } else throw Error('Invalid timetable response.');
          return true;
        });
        if (reply.status === 'conflict') break;
      }
    }
    const heads = await call(null);
    if (!Array.isArray(heads)) throw Error('Invalid timetable inventory.');
    await transaction(scope, ledger => {
      for (const head of heads) {
        const plan = head?.record?.routinePlan;
        if (!plan || !['task','habit'].includes(plan.kind) || typeof plan.itemId !== 'string' || !Number.isInteger(head.revision) || head.revision < 1) throw Error('Invalid timetable inventory.');
        const key = `${plan.kind}:${plan.itemId}`, entry = ledger[key] ?? {};
        if (!entry.pending?.length && (entry.head?.revision ?? 0) < head.revision) ledger[key] = { ...entry, head };
      }
      return true;
    });
  } finally { locks.delete(scope); }
}
