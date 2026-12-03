import { useState } from 'react'
import { urlRanking } from '../api'
import { DECADAS, numero } from '../formatos'
import { useFetch } from '../hooks/useFetch'
import type { RankingResposta, Sexo } from '../types'
import { Erro, Esqueleto, Vazio } from './Estados'

export function Ranking() {
  const [decada, setDecada] = useState(1990)
  const [sexo, setSexo] = useState<Sexo>('F')

  // Mudou o select -> mudou o estado -> mudou a URL -> o hook busca de novo
  const { dados, erro, carregando, tentarDeNovo } = useFetch<RankingResposta[]>(
    urlRanking(decada, sexo),
  )

  const lista = dados?.[0]?.res ?? []
  const maior = lista[0]?.frequencia ?? 1
  const estiloSelect = 'ml-2 border-b-2 border-tinta bg-folha py-1'

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap gap-4">
        <label>
          Década
          <select value={decada} onChange={(e) => setDecada(Number(e.target.value))} className={estiloSelect}>
            {DECADAS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>
        <label>
          Sexo
          <select value={sexo} onChange={(e) => setSexo(e.target.value as Sexo)} className={estiloSelect}>
            <option value="F">Feminino</option>
            <option value="M">Masculino</option>
          </select>
        </label>
      </div>

      {carregando && <Esqueleto />}
      {erro && <Erro mensagem={erro} aoTentar={tentarDeNovo} />}
      {dados && lista.length === 0 && <Vazio>Sem ranking para essa combinação. Tente outra década.</Vazio>}

      <ol className="space-y-1">
        {lista.map((item) => (
          <li key={item.nome} className="grid grid-cols-[2rem_7rem_1fr_5rem] items-center gap-2 text-sm">
            <span className="font-bold text-carimbo">{item.ranking}º</span>
            <span className="truncate">{item.nome}</span>
            <span className="h-3 bg-tinta" style={{ width: `${(item.frequencia / maior) * 100}%` }} />
            <span className="text-right">{numero(item.frequencia)}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
