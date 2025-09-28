export const API_BASE=process.env.NEXT_PUBLIC_API_BASE||'http://localhost:4000';
export type UnitType='capsule'|'cabin';
export type UnitStatus='Available'|'Occupied'|'Cleaning In Progress'|'Maintenance Needed';
export interface Unit{ id:string; name:string; type:UnitType; status:UnitStatus; lastUpdated:string; }
export async function fetchUnits(params?:{status?:string;type?:string}):Promise<Unit[]>{ const q=new URLSearchParams(); 
  if(params?.status) q.set('status',params.status); 
  if(params?.type) q.set('type',params.type);
  
  const res=await fetch(`${API_BASE}/api/units?${q.toString()}`,{cache:'no-store'}); 
  if(!res.ok) throw new Error('Failed to fetch units'); 
  return res.json(); }

export async function createUnit(payload:{name:string;type:UnitType}):Promise<Unit>{ 
  const res=await fetch(`${API_BASE}/api/units`,
    {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
  if(!res.ok){ const d=await res.json().catch(()=>({})); throw new Error(d.error||'Failed to create unit'); }
   return res.json(); }
export async function updateUnitStatus(id:string,status:UnitStatus):Promise<Unit>{ 
  const res=await fetch(`${API_BASE}/api/units/${id}`,
    {method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({status})});
  if(!res.ok){ const d=await res.json().catch(()=>({})); 
  throw new Error(d.message||d.error||'Failed to update status'); } 
  return res.json(); }
