import type { Appointment, Period } from '../types';
import Button from './Button';

type Props = { period: Period; items: Appointment[]; onDelete: (id: string) => void };

export default function AppointmentPeriod({period, items, onDelete}: Props) {
  return <section className="period" aria-label={period.name}>
    <div className="period-header"><h3><span aria-hidden="true">{period.icon}</span> {period.name}</h3><span>{period.range}</span></div>
    {items.length===0 ? <p className="empty">Você ainda não tem agendamentos cadastrados nesse período.</p> : <ul>
      {items.map(item=><li key={item.id}><strong>{item.time}</strong><span className="client">{item.client}</span><Button className="delete" aria-label={'Excluir agendamento de '+item.client+' às '+item.time} onClick={()=>onDelete(item.id)}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V3h8v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/></svg></Button></li>)}
    </ul>}
  </section>;
}
