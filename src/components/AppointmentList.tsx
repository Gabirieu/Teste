import { periods, type Appointment } from '../types';

type Props = { date: string; appointments: Appointment[]; onDelete: (id:string) => void };

export default function AppointmentList({date, appointments, onDelete}: Props) {
  const daily = appointments.filter(item=>item.date===date).sort((a,b)=>a.time.localeCompare(b.time));
  const label = date ? new Date(date+'T12:00:00').toLocaleDateString('pt-BR',{day:'numeric',month:'long',year:'numeric'}) : 'Nenhuma data selecionada';
  return <main className="schedule">
    <header><div><h2>Sua agenda</h2><p>Consulte os agendamentos do dia.</p></div><div className="date-label">{label}</div></header>
    {periods.map(period=>{
      const items = daily.filter(item=>(period.times as readonly string[]).includes(item.time));
      return <section className="period" key={period.name}>
        <div className="period-header"><h3>{period.name}</h3><span>{period.range}</span></div>
        {items.length===0 ? <p className="empty">Nenhum agendamento neste período.</p> : <ul>
          {items.map(item=><li key={item.id}><strong>{item.time}</strong><span className="client">{item.client}</span><button type="button" className="delete" aria-label={'Excluir agendamento de '+item.client+' às '+item.time} onClick={()=>onDelete(item.id)}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V3h8v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/></svg></button></li>)}
        </ul>}
      </section>;
    })}
    <p className="summary" aria-live="polite">{daily.length} agendamento(s) nesta data.</p>
  </main>;
}
