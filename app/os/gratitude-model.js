import { writingAttribution } from './writing-model.js';
export const emptyGratitude = () => ({ pending:{}, moments:{} });
export function gratitudeMoment(id, at, timeZone) {
  if (!id || !Number.isFinite(Date.parse(at))) throw Error('Invalid gratitude moment.');
  at=new Date(at).toISOString();
  return {id,at,...writingAttribution(at,timeZone)};
}
export function prepareGratitude(state, moment) {
  const previous=state.moments[moment.id] || state.pending[moment.id];
  if(previous) {
    if(JSON.stringify(previous)!==JSON.stringify(moment)) throw Error('This moment already has a different time.');
    return state;
  }
  return {...state,pending:{...state.pending,[moment.id]:moment}};
}
export function acceptGratitude(state, moment) {
  const prepared=prepareGratitude(state,moment);
  if(state.moments[moment.id]) return state;
  if(!state.pending[moment.id]) throw Error('This moment has not been prepared.');
  const pending={...prepared.pending};delete pending[moment.id];
  return {...prepared,pending,moments:{...state.moments,[moment.id]:moment}};
}

export function changeGratitudeDraft(state,id,expected,text) {
  if(!state.moments[id] || state.notes?.[id] || (state.cloud?.[id]?.head.notes.length&&!state.drafts?.[id])) throw Error('This moment cannot receive a note.');
  const old=state.drafts?.[id];
  if((old?.revision || 0)!==expected) throw Error('Another tab changed this note. Reopen it to continue.');
  return {...state,drafts:{...state.drafts,[id]:{text,revision:expected+1}}};
}
export function saveGratitudeNote(state,id,expected,text,at) {
  if(state.notes?.[id]) {
    if(state.notes[id].text===text) return state;
    throw Error('This moment already has a saved note.');
  }
  if(state.cloud?.[id]?.head.notes.length&&!state.drafts?.[id])throw Error('This moment already has a saved note.');
  if(!state.moments[id] || !text.trim() || !Number.isFinite(Date.parse(at))) throw Error('Write a note first.');
  const draft=state.drafts?.[id];
  if(!draft || draft.revision!==expected || draft.text!==text) throw Error('This note changed. Reopen it to continue.');
  return {...state,notes:{...state.notes,[id]:{text,at:new Date(at).toISOString()}},drafts:{...state.drafts,[id]:{text:'',revision:expected+1}}};
}
export function gratitudeSavedNote(state,id){
 const cloud=state.cloud?.[id]?.head,local=state.notes?.[id];
 if(local&&!cloud?.notes.some(note=>note.text===local.text&&note.at===local.at))return local;
 return cloud?.notes.find(note=>note.id===cloud.main)||local||null;
}
