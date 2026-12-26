export type FeelingMoment={id:string;value:number;note:string;at:string;day:string;timeZone:string;occurrenceAt:null};
export type FeelingDraft={id:string;value:number|null;note:string;pending?:FeelingMoment|null};
export type FeelingLedger={revision:number;draft:FeelingDraft|null;moments:Record<string,FeelingMoment>;cloud?:import('./reflect-sync-model.js').ReflectCloud};
export function emptyFeelings():FeelingLedger;
export function changeFeelingDraft(state:FeelingLedger,expected:number,draft:FeelingDraft):FeelingLedger;
export function prepareFeeling(state:FeelingLedger,expected:number,at:string,timeZone:string):FeelingLedger;
export function acceptFeeling(state:FeelingLedger,moment:FeelingMoment):FeelingLedger;
