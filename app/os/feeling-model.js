import { writingAttribution } from './writing-model.js';
export const emptyFeelings = () => ({ revision:0, draft:null, moments:{} });
const validValue = value => Number.isInteger(value) && value>=0 && value<=10;
export function changeFeelingDraft(state, expected, draft) {
  if(state.revision!==expected) throw Error('Another tab changed this check-in. Use the saved draft to continue.');
  if(!draft?.id || !(draft.value===null || validValue(draft.value)) || typeof draft.note!=='string') throw Error('Invalid check-in.');
  return {...state, revision:state.revision+1, draft:{id:draft.id,value:draft.value,note:draft.note,pending:null}};
}
export function prepareFeeling(state, expected, at, timeZone) {
  if(state.revision!==expected) throw Error('Another tab changed this check-in. Use the saved draft to continue.');
  if(!validValue(state.draft?.value)) throw Error('Choose a feeling first.');
  if(state.draft.pending) return state;
  const moment={id:state.draft.id,value:state.draft.value,note:state.draft.note,at,...writingAttribution(at,timeZone)};
  return {...state,revision:state.revision+1,draft:{...state.draft,pending:moment}};
}
export function acceptFeeling(state, moment) {
  const previous=state.moments[moment.id];
  if(previous) {
    if(JSON.stringify(previous)!==JSON.stringify(moment)) throw Error('This check-in was already saved with different words.');
    return state;
  }
  if(!state.draft?.pending || JSON.stringify(state.draft.pending)!==JSON.stringify(moment)) throw Error('This check-in changed. Reopen the saved draft.');
  return {...state,revision:state.revision+1,draft:null,moments:{...state.moments,[moment.id]:moment}};
}
