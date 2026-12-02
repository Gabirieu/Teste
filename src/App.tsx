import { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import AppointmentList from './components/AppointmentList';
import { localDate, periods, type Appointment } from './types';

const STORAGE_KEY = 'hairday.appointments.v1';
function loadAppointments(): Appointment[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    if (!Array.isArray(data)) return [];
    return data.filter((item): item is Appointment => item !== null && typeof item === 'object' && typeof item.id === 'string' && typeof item.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(item.date) && typeof item.time === 'string' && periods.some(p=>(p.times as readonly string[]).includes(item.time)) && typeof item.client === 'string');
  } catch { return []; }
}
export default function App() {
  const [date,setDate] = useState(localDate);
  const [appointments,setAppointments] = useState(loadAppointments);
  const [storageError,setStorageError] = useState(false);
  useEffect(()=>{
    try { localStorage.setItem(STORAGE_KEY,JSON.stringify(appointments)); setStorageError(false); }
    catch { setStorageError(true); }
  },[appointments]);
  function add(data:Omit<Appointment,'id'>) {
    if (appointments.some(item=>item.date===data.date && item.time===data.time)) return false;
    const id = globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
    setAppointments(previous=>previous.some(item=>item.date===data.date && item.time===data.time) ? previous : [...previous,{...data,id}]);
    return true;
  }
  function remove(id:string) { setAppointments(previous=>previous.filter(item=>item.id!==id)); }
  return <div className="layout">
    <Sidebar date={date} onDateChange={setDate} appointments={appointments} onAdd={add} />
    <div className="main-content">
      {storageError && <p role="alert" className="warning">Não foi possível salvar no navegador. Os dados podem ser perdidos ao fechar a página.</p>}
      <AppointmentList date={date} appointments={appointments} onDelete={remove} />
    </div>
  </div>;
}
