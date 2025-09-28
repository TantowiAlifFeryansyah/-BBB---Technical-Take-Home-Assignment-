import fs from 'fs'; import path from 'path';
import { Unit } from '../models/Unit';

const dataFile=process.env.DATA_FILE||'./data/units.json';
const abs=path.resolve(process.cwd(), dataFile);
const ensure=()=>{ const dir=path.dirname(abs); 
    if(!fs.existsSync(dir)) fs.mkdirSync(dir,{recursive:true});
    if(!fs.existsSync(abs)) fs.writeFileSync(abs, JSON.stringify([],null,2),'utf-8'); };

export function readUnits():Unit[]{ ensure();
    const raw=fs.readFileSync(abs,'utf-8'); try{ const d=JSON.parse(raw); return Array.isArray(d)?d:[];}catch{return[];}}
export function writeUnits(units:Unit[]){ ensure();
    fs.writeFileSync(abs, JSON.stringify(units,null,2),'utf-8'); }
