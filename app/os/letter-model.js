export const emptyLetters = () => ({ revision: 0, draft: null, letters: {} });
export function localDate(now = new Date()) {
  return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
}
export function futureLetterDate(now = new Date(), months = 0) {
  const date = new Date(now);
  if (months) {
    const day = date.getDate();
    date.setDate(1); date.setMonth(date.getMonth()+months);
    const last = new Date(date.getFullYear(),date.getMonth()+1,0).getDate();
    date.setDate(Math.min(day,last));
  } else date.setDate(date.getDate()+1);
  return localDate(date);
}
export function newLetterDraft(id, now = new Date(), timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone) {
  const day = new Date(now); if(day.getHours()<6) day.setDate(day.getDate()-1);
  return { id, title:'', body:'', date:futureLetterDate(now), startedAt:now.toISOString(), writtenDay:localDate(day), timeZone };
}
export const hasLetterWords = draft => !!draft && !!(draft.title.trim() || draft.body.trim());
export function letterDue(letter, now = new Date()) {
  const today = localDate(now);
  return letter.date < today || (letter.date === today && now.getHours() >= 6);
}
export const pendingLetter = state => Object.values(state.letters).find(letter=>!letter.openedAt) || null;
export function writeLetterDraft(state, revision, draft, at) {
  if(state.revision!==revision)throw Error('This letter changed in another tab. Reload the saved letter before continuing.');
  if(pendingLetter(state))throw Error('Open your delivered letter before writing another.');
  // Keep an explicit empty revision so old queued edits cannot restore cleared words.
  return {...state, revision:state.revision+1, draft:hasLetterWords(draft)?{...draft}:null, clearedAt:hasLetterWords(draft)?state.clearedAt:at};
}
export function sealLetter(state, draft, now = new Date()) {
  const existing=state.letters[draft.id];
  if(existing){
    if(existing.title!==draft.title || existing.body!==draft.body || existing.date!==draft.date)throw Error('This letter is already sealed.');
    return state;
  }
  if(pendingLetter(state))throw Error('A letter is already waiting.');
  if(!state.draft || JSON.stringify(state.draft)!==JSON.stringify(draft))throw Error('The saved draft changed. Return to writing and try again.');
  if(!hasLetterWords(draft))throw Error('Write a title or a few words first.');
  const parsed=new Date(`${draft.date}T12:00:00`);
  if(!/^\d{4}-\d{2}-\d{2}$/.test(draft.date) || Number.isNaN(+parsed) || localDate(parsed)!==draft.date || draft.date<=localDate(now))throw Error('Choose a future date.');
  const letter={...draft,sealedAt:now.toISOString(),openedAt:null,dismissedAt:null};
  return {...state,revision:state.revision+1,draft:null,letters:{...state.letters,[letter.id]:letter}};
}
export function openLetter(state,id,now = new Date()) {
  const letter=state.letters[id];
  if(letter?.openedAt)return state;
  if(!letter || !letterDue(letter,now))throw Error('This letter is not ready to open.');
  return {...state,revision:state.revision+1,letters:{...state.letters,[id]:{...letter,openedAt:now.toISOString()}}};
}
export function dismissLetter(state,id,now = new Date()) {
  const letter=state.letters[id];
  if(!letter || letter.openedAt || letter.dismissedAt || !letterDue(letter,now))return state;
  return {...state,revision:state.revision+1,letters:{...state.letters,[id]:{...letter,dismissedAt:now.toISOString()}}};
}
