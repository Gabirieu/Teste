import { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import AppointmentList from './components/AppointmentList';
import { localDate, isValidAppointment, addAppointment, removeAppointment, type Appointment } from './types';

const STORAGE_KEY = 'hairday.appointments.v1';
function loadAppointments(): Appointment[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    if (!Array.isArray(data)) return [];
    return data.filter(isValidAppointment).reduce<Appointment[]>((list,item)=>addAppointment(list,item),[]);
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
    const id = globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
    const item = {...data,id};
    if (addAppointment(appointments,item) === appointments) return false;
    setAppointments(previous=>addAppointment(previous,item));
    return true;
  }
  function remove(id:string) { setAppointments(previous=>removeAppointment(previous,id)); }
  return <div className="layout">
    <Sidebar date={date} onDateChange={setDate} appointments={appointments} onAdd={add} />
    <div className="main-content">
      {storageError && <p role="alert" className="warning">Não foi possível salvar no navegador. Os dados podem ser perdidos ao fechar a página.</p>}
      <AppointmentList date={date} appointments={appointments} onDelete={remove} />
    </div>
  </div>;
}
