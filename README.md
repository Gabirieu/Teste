# HairDay — Agendamentos

Desafio educacional da formação React 2025. Aplicação de agendamento de horários com React, Vite e TypeScript.

## Executar

Requisitos: Node.js 22 e npm.

```bash
npm install
npm run dev
```

Abra o endereço informado pelo Vite. Para verificar os tipos e compilar: `npm run build`.
Para executar os testes da lógica de agendamento: `npm test`.

## Requisitos atendidos no código

- [x] React + Vite + TypeScript.
- [x] Sidebar com data, horários e nome do cliente.
- [x] Componentes reutilizáveis Input, Button e AppointmentPeriod.
- [x] Inclusão e remoção imediatas por atualização imutável de estado.
- [x] Manhã (09h–12h), tarde (13h–18h), noite (19h–21h).
- [x] Exibição de horário, nome do cliente e botão com ícone de lixeira.
- [x] Mensagem de estado vazio indicada no enunciado.
- [x] Objetos com id, nome, data e horário; uso de map, filter e reduce.
- [x] Horários duplicados bloqueados para a mesma data.
- [x] Persistência local e interface responsiva.

## Validação manual

1. Selecione a data, 12:00 e um nome fictício; clique em Agendar.
2. Confirme a presença do cliente na manhã e o bloqueio daquele horário.
3. Repita para 18:00 (tarde) e 21:00 (noite).
4. Recarregue a página e confira a persistência; troque a data para conferir o filtro.
5. Exclua o agendamento pela lixeira e confira a mensagem de estado vazio.

Os dados permanecem no navegador e não são sincronizados com servidor. Os testes automatizados verificam a lógica, não substituem a validação no navegador.

Referência: [enunciado HairDay da Rocketseat](https://app.rocketseat.com.br/projetos/hair-day-agendamentos).
