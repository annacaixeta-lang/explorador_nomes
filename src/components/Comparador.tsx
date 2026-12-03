import { useState, type FormEvent } from 'react'
import { urlNomes } from '../api'
import { CORES, normalizarNome } from '../formatos'
import { useFetch } from '../hooks/useFetch'
import type { NomeCenso } from '../types'
import { Erro, Esqueleto, Vazio } from './Estados'
import { GraficoDecadas } from './GraficoDecadas'

type Props = {
  nomes: string[]
  aoMudarNomes: (nomes: string[]) => void
  favoritos: string[]
  aoAlternarFavorito: (nome: string) => void
}

export function Comparador({ nomes, aoMudarNomes, favoritos, aoAlternarFavorito }: Props) {
  const [texto, setTexto] = useState('') // input controlado
  const [aviso, setAviso] = useState('')
  const { dados, erro, carregando, tentarDeNovo } = useFetch<NomeCenso[]>(urlNomes(nomes))

  const encontrados = nomes.filter((n) => dados?.some((d) => d.nome === n))
  const ausentes = dados ? nomes.filter((n) => !encontrados.includes(n)) : []

  function enviar(evento: FormEvent) {
    evento.preventDefault() // impede o recarregamento da página
    const nome = normalizarNome(texto)

    if (!/^[A-Z]{2,}$/.test(nome)) return setAviso('Digite um só nome, apenas com letras.')
    if (nomes.includes(nome)) return setAviso(`${nome} já está na comparação.`)
    if (nomes.length === 3) return setAviso('Máximo de 3 nomes. Remova um antes.')

    aoMudarNomes([...nomes, nome]) // array novo, sem push
    setTexto('')
    setAviso('')
  }

  return (
    <section className="space-y-4">
      <form onSubmit={enviar} className="flex gap-2">
        <input
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          aria-label="Nome para pesquisar"
          placeholder="Ex.: Ana"
          className="min-w-0 flex-1 border-b-2 border-tinta bg-transparent px-2 py-2 text-lg outline-none focus:border-carimbo"
        />
        <button type="submit" className="bg-tinta px-4 font-bold text-folha hover:bg-carimbo">
          Registrar
        </button>
      </form>
      {aviso && <p className="text-sm text-carimbo">{aviso}</p>}

      {nomes.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {nomes.map((nome, i) => (
            <li key={nome} className="flex items-center gap-2 border border-tinta px-2 py-1 text-sm">
              <span className={`size-3 ${CORES[i]}`} />
              {nome}
              <button
                type="button"
                onClick={() => aoAlternarFavorito(nome)}
                aria-pressed={favoritos.includes(nome)}
                aria-label={`Favoritar ${nome}`}
                className="text-carimbo"
              >
                {favoritos.includes(nome) ? '★' : '☆'}
              </button>
              <button
                type="button"
                onClick={() => aoMudarNomes(nomes.filter((n) => n !== nome))}
                aria-label={`Remover ${nome} da comparação`}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      {nomes.length === 0 && <Vazio>Pesquise até 3 nomes para comparar as décadas.</Vazio>}
      {carregando && <Esqueleto />}
      {erro && <Erro mensagem={erro} aoTentar={tentarDeNovo} />}
      {ausentes.length > 0 && (
        <Vazio>{`Nenhum registro para ${ausentes.join(', ')}. Confira a grafia ou tente outro nome.`}</Vazio>
      )}
      {dados && encontrados.length > 0 && <GraficoDecadas nomes={nomes} dados={dados} />}
    </section>
  )
}
