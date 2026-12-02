export interface Appointment {
  id: string;
  date: string;
  time: string;
  client: string;
}

export const periods = [
  { name: 'Manhã', range: '09h – 12h', times: ['09:00','10:00','11:00'] },
  { name: 'Tarde', range: '13h – 18h', times: ['13:00','14:00','15:00','16:00','17:00'] },
  { name: 'Noite', range: '18h – 21h', times: ['18:00','19:00','20:00'] }
] as const;

export function localDate(now = new Date()): string {
  return [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-');
}
