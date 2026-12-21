export type GratitudeMoment={id:string;at:string;day:string;timeZone:string;occurrenceAt:null};
export type GratitudeLedger={pending:Record<string,GratitudeMoment>;moments:Record<string,GratitudeMoment>};
export function emptyGratitude():GratitudeLedger;
export function gratitudeMoment(id:string,at:string,timeZone:string):GratitudeMoment;
export function prepareGratitude(state:GratitudeLedger,moment:GratitudeMoment):GratitudeLedger;
export function acceptGratitude(state:GratitudeLedger,moment:GratitudeMoment):GratitudeLedger;
