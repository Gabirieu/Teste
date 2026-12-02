import { useState, type FormEvent } from 'react';
import { periods, localDate, type Appointment } from '../types';

type Props = { date: string; onDateChange: (date: string) => void; appointments: Appointment[]; onAdd: (appointment: Omit<Appointment, 'id'>) => boolean };

export default function Sidebar({date, onDateChange, appointments, onAdd}: Props) {
  const [time,setTime] = useState('');
  const [client,setClient] = useState('');
  const [message,setMessage] = useState('');
  const occupied = new Set(appointments.filter(item => item.date === date).map(item => item.time));
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!client.trim() || !date || !time || date < localDate() || occupied.has(time)) {
      setMessage('Informe uma data válida, um horário disponível e o nome do cliente.');
      return;
    }
    if (onAdd({date,time,client:client.trim()})) {
      setClient(''); setTime(''); setMessage('Agendamento realizado com sucesso!');
    } else setMessage('Este horário não está mais disponível.');
  }
  return <aside className="sidebar">
    <div className="brand"><span aria-hidden="true">✂</span> HAIR<span>DAY</span></div>
    <h1>Agende um horário</h1>
    <p>Selecione a data, o horário e informe o nome do cliente.</p>
    <form onSubmit={submit}>
      <label htmlFor="schedule-date">Data</label>
      <input id="schedule-date" type="date" required min={localDate()} value={date} onChange={e=>{onDateChange(e.target.value);setTime('');setMessage('');}} />
      <fieldset><legend>Horários</legend>
        {periods.map(period=><div className="slots-group" key={period.name}>
          <span className="hint">{period.name}</span>
          <div className="slots">{period.times.map(slot=><button key={slot} type="button" className={time===slot?'slot selected':'slot'} disabled={occupied.has(slot)} aria-pressed={time===slot} onClick={()=>{setTime(slot);setMessage('');}}>{slot}</button>)}</div>
        </div>)}
      </fieldset>
      <label htmlFor="client">Cliente</label>
      <input id="client" required maxLength={100} placeholder="Nome do cliente" value={client} onChange={e=>setClient(e.target.value)} />
      <button className="primary" type="submit">Agendar</button>
      <p role="status" className="status">{message}</p>
    </form>
  </aside>;
}
