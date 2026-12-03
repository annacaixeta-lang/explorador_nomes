import { CORES, PERIODOS, numero } from '../formatos'
import type { NomeCenso } from '../types'

type Props = {
  nomes: string[] // ordem escolhida pelo usuário (define a cor)
  dados: NomeCenso[]
}

export function GraficoDecadas({ nomes, dados }: Props) {
  // Tudo aqui é calculado na renderização: não precisa de estado nem de efeito
  const maior = Math.max(...dados.flatMap((d) => d.res.map((r) => r.frequencia)), 1)

  // Década sem registro não vem no JSON, então vale 0
  const frequencia = (nome: string, periodo: string) =>
    dados.find((d) => d.nome === nome)?.res.find((r) => r.periodo === periodo)?.frequencia ?? 0

  return (
    <figure className="space-y-4">
      <div className="flex h-64 items-stretch gap-2 border-b-2 border-tinta">
        {PERIODOS.map((p) => (
          <div key={p.chave} className="flex flex-1 items-end justify-center gap-0.5">
            {nomes.map((nome, i) => {
              const valor = frequencia(nome, p.chave)
              return (
                <div
                  key={nome}
                  title={`${nome}, ${p.rotulo}: ${numero(valor)}`}
                  className={`w-full max-w-6 ${CORES[i]}`}
                  // altura é um valor calculado, por isso vai em style
                  style={{ height: `${(valor / maior) * 100}%` }}
                />
              )
            })}
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="-mt-3 flex gap-2 text-center text-xs">
        {PERIODOS.map((p) => (
          <span key={p.chave} className="flex-1">
            {p.rotulo}
          </span>
        ))}
      </div>

      <figcaption className="overflow-x-auto">
        <table className="w-full text-right text-xs">
          <thead>
            <tr>
              <th className="py-1 text-left">Nascidos por década</th>
              {nomes.map((nome, i) => (
                <th key={nome} className="px-2">
                  <span className={`mr-1 inline-block size-3 ${CORES[i]}`} />
                  {nome}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PERIODOS.map((p) => (
              <tr key={p.chave} className="border-t border-tinta/20">
                <td className="py-1 text-left">{p.rotulo}</td>
                {nomes.map((nome) => {
                  const valor = frequencia(nome, p.chave)
                  return (
                    <td key={nome} className="px-2">
                      {valor ? numero(valor) : 'sem registro'}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </figcaption>
    </figure>
  )
}
