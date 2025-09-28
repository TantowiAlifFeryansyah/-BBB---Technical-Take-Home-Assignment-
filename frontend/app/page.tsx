'use client'; import React,{useState} from 'react'; 
import { Filters } from '../components/Filters'; 
import { NewUnitForm } from '../components/NewUnitForm'; 
import { UnitTable } from '../components/UnitTable';

export default function Page(){ 
  const [type,setType]=useState(''); 
  const [status,setStatus]=useState(''); 
  const reset=()=>{setType(''); setStatus('');};
  
  return (
  <main>
    <Filters type={type} status={status} onTypeChange={setType} onStatusChange={setStatus} onReset={reset} />
    <NewUnitForm onCreated={()=>{ setStatus(s=>s);
     }} />
     <UnitTable type={type} status={status} />
  </main>);
}