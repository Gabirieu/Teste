export interface Appointment {
  id: string;
  date: string;
  time: string;
  client: string;
}

export const periods = [
  { name: 'Manhã', range: '09h – 12h', icon: '☀', times: ['09:00','10:00','11:00','12:00'] },
  { name: 'Tarde', range: '13h – 18h', icon: '◐', times: ['13:00','14:00','15:00','16:00','17:00','18:00'] },
  { name: 'Noite', range: '19h – 21h', icon: '☾', times: ['19:00','20:00','21:00'] }
] as const;
export type Period = (typeof periods)[number];

export function localDate(now = new Date()): string {
  return [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-');
}

export function getPeriod(time: string): Period | undefined {
  return periods.find(period => (period.times as readonly string[]).includes(time));
}

export function isValidAppointment(item: unknown): item is Appointment {
  if (!item || typeof item !== 'object') return false;
  const a = item as Partial<Appointment>;
  if (typeof a.id !== 'string' || !a.id || typeof a.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(a.date) || typeof a.time !== 'string' || !getPeriod(a.time) || typeof a.client !== 'string' || !a.client.trim() || a.client.trim().length > 100) return false;
  const date = new Date(a.date + 'T12:00:00');
  return !Number.isNaN(date.getTime()) && localDate(date) === a.date;
}

export function addAppointment(list: Appointment[], item: Appointment): Appointment[] {
  if (!isValidAppointment(item) || list.some(a => a.id === item.id || (a.date === item.date && a.time === item.time))) return list;
  return [...list, {...item, client: item.client.trim()}];
}

export function removeAppointment(list: Appointment[], id: string): Appointment[] {
  return list.filter(item => item.id !== id);
}

export function appointmentsForDate(list: Appointment[], date: string): Appointment[] {
  return list.filter(item => item.date === date).sort((a,b) => a.time.localeCompare(b.time));
}
