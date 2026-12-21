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
