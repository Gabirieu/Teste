import test from 'node:test';
import assert from 'node:assert/strict';
import { periods, getPeriod, addAppointment, removeAppointment, appointmentsForDate, isValidAppointment, localDate } from '../src/types.ts';

const item = {id:'1',date:'2026-12-02',time:'09:00',client:'Cliente teste'};

test('Todos os 13 horários, incluindo os limites dos três períodos',()=>{
  assert.equal(periods.flatMap(p=>p.times).length,13);
  for (const [time,name] of [['09:00','Manhã'],['12:00','Manhã'],['13:00','Tarde'],['18:00','Tarde'],['19:00','Noite'],['21:00','Noite']]) assert.equal(getPeriod(time)?.name,name);
  assert.equal(getPeriod('22:00'),undefined);
});
test('Adição imutável e nome normalizado',()=>{
  const initial=[]; const next=addAppointment(initial,{...item,client:'  Ana  '});
  assert.deepEqual(initial,[]); assert.equal(next.length,1); assert.equal(next[0].client,'Ana');
});
test('Rejeita horário duplicado e permite outra data',()=>{
  const list=[item];
  assert.equal(addAppointment(list,{...item,id:'2'}),list);
  assert.equal(addAppointment(list,{...item,id:'2',date:'2026-12-03'}).length,2);
});
test('Rejeita campos inválidos',()=>{
  for(const value of [null,{}, {...item,client:' '},{...item,date:'2026-02-30'},{...item,time:'22:00'},{...item,date:''}]) assert.equal(isValidAppointment(value),false);
});
test('Exclusão imutável',()=>{
  const list=[item];assert.deepEqual(removeAppointment(list,'1'),[]);assert.equal(list.length,1);
});
test('Filtragem e ordenação por data',()=>{
  const list=[{...item,id:'2',time:'21:00'}, {...item,id:'3',date:'2026-12-03'},item];
  assert.deepEqual(appointmentsForDate(list,item.date).map(a=>a.id),['1','2']);assert.equal(list[0].id,'2');
});
test('Data local no formato ISO',()=>assert.equal(localDate(new Date(2026,11,2,23,30)),'2026-12-02'));
