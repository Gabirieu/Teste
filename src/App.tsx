import { useEffect, useState } from 'react'
import type { ComponentProps, FormEvent } from 'react'
import './styles.css'

type Agendamento = {
  id: string
  nome: string
  data: string
  horario: string
}

const periodos = [
  { nome: 'Manhã', inicio: 9, fim: 12 },
  { nome: 'Tarde', inicio: 13, fim: 18 },
  { nome: 'Noite', inicio: 19, fim: 21 },
]

function Input(props: ComponentProps<'input'>) {
  return <input {...props} />
}

function Botao(props: ComponentProps<'button'>) {
  return <button type="button" {...props} />
}

type PeriodoProps = {
  nome: string
  inicio: number
  fim: number
  agendamentos: Agendamento[]
  remover: (id: string) => void
}

function Periodo({ nome, inicio, fim, agendamentos, remover }: PeriodoProps) {
  return (
    <section className="periodo">
      <h3>{nome} <small>{inicio}h às {fim}h</small></h3>

      {agendamentos.length === 0 ? (
        <p>Você ainda não tem agendamentos cadastrados nesse período.</p>
      ) : (
        <ul>
          {agendamentos.map(item => (
            <li key={item.id}>
              <strong>{item.horario}</strong>
              <span>{item.nome}</span>
              <Botao className="excluir" aria-label={'Excluir ' + item.nome} onClick={() => remover(item.id)}>
                🗑️
              </Botao>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

type SidebarProps = {
  data: string
  mudarData: (data: string) => void
  agendamentos: Agendamento[]
  adicionar: (item: Agendamento) => void
}

function Sidebar({ data, mudarData, agendamentos, adicionar }: SidebarProps) {
  const [horario, setHorario] = useState('')
  const [nome, setNome] = useState('')

  function agendar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!data || !horario || !nome.trim()) {
      alert('Preencha todos os campos.')
      return
    }

    if (agendamentos.some(item => item.data === data && item.horario === horario)) {
      alert('Esse horário já está ocupado.')
      return
    }

    adicionar({ id: crypto.randomUUID(), nome: nome.trim(), data, horario })
    setNome('')
    setHorario('')
  }

  return (
    <aside>
      <div className="logo">✂ HAIRDAY</div>
      <h1>Agende um horário</h1>
      <p>Escolha uma data e um horário para o cliente.</p>

      <form onSubmit={agendar}>
        <label htmlFor="data">Data</label>
        <Input id="data" type="date" required value={data}
          onChange={event => {
            mudarData(event.target.value)
            setHorario('')
          }}
        />

        <label>Horários</label>
        {periodos.map(periodo => (
          <div key={periodo.nome}>
            <p>{periodo.nome}</p>
            <div className="horarios">
              {Array.from({ length: periodo.fim - periodo.inicio + 1 }, (_, i) => {
                const hora = String(periodo.inicio + i).padStart(2, '0') + ':00'
                const ocupado = agendamentos.some(item => item.data === data && item.horario === hora)

                return (
                  <Botao key={hora} disabled={ocupado} aria-pressed={horario === hora}
                    className={horario === hora ? 'selecionado' : ''}
                    onClick={() => setHorario(hora)}>
                    {hora}
                  </Botao>
                )
              })}
            </div>
          </div>
        ))}

        <label htmlFor="nome">Cliente</label>
        <Input id="nome" placeholder="Nome do cliente" required value={nome}
          onChange={event => setNome(event.target.value)}
        />
        <Botao type="submit" className="agendar">Agendar</Botao>
      </form>
    </aside>
  )
}

function ListaAgendamentos({ data, agendamentos, remover }: {
  data: string
  agendamentos: Agendamento[]
  remover: (id: string) => void
}) {
  const lista = agendamentos
    .filter(item => item.data === data)
    .sort((a, b) => a.horario.localeCompare(b.horario))

  const grupos = lista.reduce<Record<string, Agendamento[]>>((resultado, item) => {
    const hora = Number(item.horario.split(':')[0])
    const periodo = periodos.find(p => hora >= p.inicio && hora <= p.fim)
    if (periodo) (resultado[periodo.nome] ??= []).push(item)
    return resultado
  }, {})

  return (
    <main>
      <h2>Sua agenda</h2>
      <p>Agendamentos do dia {data ? data.split('-').reverse().join('/') : '—'}</p>

      {periodos.map(periodo => (
        <Periodo key={periodo.nome} {...periodo} remover={remover}
          agendamentos={grupos[periodo.nome] || []}
        />
      ))}
    </main>
  )
}

export default function App() {
  const [data, setData] = useState(() => {
    const hoje = new Date()
    return hoje.getFullYear() + '-' +
      String(hoje.getMonth() + 1).padStart(2, '0') + '-' +
      String(hoje.getDate()).padStart(2, '0')
  })

  const [agendamentos, setAgendamentos] = useState<Agendamento[]>(() => {
    try {
      const salvo = localStorage.getItem('agendamentos')
      if (salvo) {
        const lista = JSON.parse(salvo)
        return Array.isArray(lista) ? lista : []
      }

      // Recupera os agendamentos da primeira versão.
      const antigos = JSON.parse(localStorage.getItem('hairday.appointments.v1') || '[]')
      return Array.isArray(antigos) ? antigos.map(item => ({
        id: item.id, nome: item.client, data: item.date, horario: item.time
      })) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('agendamentos', JSON.stringify(agendamentos))
    } catch {
      console.warn('Não foi possível salvar os agendamentos.')
    }
  }, [agendamentos])

  function adicionar(item: Agendamento) {
    setAgendamentos(lista => [...lista, item])
  }

  function remover(id: string) {
    setAgendamentos(lista => lista.filter(item => item.id !== id))
  }

  return (
    <div className="app">
      <Sidebar data={data} mudarData={setData}
        agendamentos={agendamentos} adicionar={adicionar} />
      <ListaAgendamentos data={data} agendamentos={agendamentos} remover={remover} />
    </div>
  )
}
