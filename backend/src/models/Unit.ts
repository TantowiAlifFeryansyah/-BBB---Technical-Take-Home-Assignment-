export type UnitType='capsule'|'cabin';
export type UnitStatus='Available'|'Occupied'|'Cleaning In Progress'|'Maintenance Needed';
export interface Unit{ id:string; name:string; type:UnitType; status:UnitStatus; lastUpdated:string; }
export const UNIT_TYPES:UnitType[]=['capsule','cabin'];
export const UNIT_STATUSES:UnitStatus[]=['Available','Occupied','Cleaning In Progress','Maintenance Needed'];
