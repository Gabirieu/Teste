import { periods, appointmentsForDate, getPeriod, type Appointment } from '../types';
import AppointmentPeriod from './AppointmentPeriod';

type Props = { date: string; appointments: Appointment[]; onDelete: (id:string) => void };

export default function AppointmentList({date, appointments, onDelete}: Props) {
  const daily = appointmentsForDate(appointments,date);
  const grouped = daily.reduce<Record<string, Appointment[]>>((groups,item)=>{
    const period = getPeriod(item.time);
    if (period) (groups[period.name] ??= []).push(item);
    return groups;
  }, {});
  const label = date ? new Date(date+'T12:00:00').toLocaleDateString('pt-BR',{day:'numeric',month:'long',year:'numeric'}) : 'Nenhuma data selecionada';
  return <main className="schedule">
    <header><div><h2>Sua agenda</h2><p>Consulte os agendamentos do dia.</p></div><div className="date-label">{label}</div></header>
    {periods.map(period=><AppointmentPeriod key={period.name} period={period} items={grouped[period.name] ?? []} onDelete={onDelete} />)}
    <p className="summary" aria-live="polite">{daily.length} agendamento(s) nesta data.</p>
  </main>;
}
