import { Router } from 'express'; import { z } from 'zod';
import { readUnits, writeUnits } from '../store/units.store';
import { newId } from '../utils/id'; 
import { UNIT_TYPES, UNIT_STATUSES, Unit } from '../models/Unit';

const router=Router();
const CreateUnit=z.object({ name:z.string().min(1), type:z.enum(['capsule','cabin']) });
const UpdateStatus=z.object({ status:z.enum(['Available','Occupied','Cleaning In Progress','Maintenance Needed']) });

router.get('/',(req,res)=>{ const status=req.query.status as string|undefined; 
  const type=req.query.type as string|undefined;
  let units=readUnits(); 
  if(status && (UNIT_STATUSES as any).includes(status)) units=units.filter(u=>u.status===status);
  if(type && (UNIT_TYPES as any).includes(type)) units=units.filter(u=>u.type===type); res.json(units); });

router.get('/:id',(req,res)=>{ const u=readUnits().find(x=>x.id===req.params.id); 
  if(!u) return res.status(404).json({error:'Unit not found'}); 
  res.json(u); });

router.post('/',(req,res)=>{ const p=CreateUnit.safeParse(req.body); 
  if(!p.success) return res.status(400).json({error:'Invalid payload'});
    const now=new Date().toISOString(); 
    const unit:Unit={ id:newId(), name:p.data.name, type:p.data.type, status:'Available', lastUpdated:now };
    const units=readUnits(); units.push(unit); writeUnits(units);
    res.status(201).json(unit);
  });

router.put('/:id',(req,res)=>{ const p=UpdateStatus.safeParse(req.body);
  if(!p.success) return res.status(400).json({error:'Invalid payload'});
    const units=readUnits(); 
    const idx=units.findIndex(u=>u.id===req.params.id); 
  if(idx===-1) return res.status(404).json({error:'Unit not found'});
   const cur=units[idx]; 
  if(cur.status==='Occupied' && p.data.status==='Available') 
    return res.status(400).json({error:'Invalid status transition', message:"A unit can't change directly from Occupied to Available. Use Cleaning In Progress or Maintenance Needed first."});
    units[idx]={...cur, status:p.data.status, lastUpdated:new Date().toISOString()};
    writeUnits(units);
    res.json(units[idx]); 
  });

export default router;
