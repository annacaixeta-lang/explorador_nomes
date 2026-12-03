import { useState } from 'react'
import { Comparador } from './components/Comparador'
import { Favoritos } from './components/Favoritos'
import { Ranking } from './components/Ranking'
import { useLocalStorage } from './hooks/useLocalStorage'

type Tela = 'comparar' | 'ranking'

export function App() {
  const [tela, setTela] = useState<Tela>('comparar')
  // "nomes" mora aqui porque o Comparador e os Favoritos precisam dele
  const [nomes, setNomes] = useState<string[]>([])
  const [favoritos, setFavoritos] = useLocalStorage<string[]>('nomes-favoritos', [])

  function alternarFavorito(nome: string) {
    setFavoritos((atuais) =>
      atuais.includes(nome) ? atuais.filter((n) => n !== nome) : [...atuais, nome],
    )
  }

  // Clicar num favorito: reage ao clique direto, sem useEffect
  function abrirFavorito(nome: string) {
    setTela('comparar')
    setNomes((atuais) => (atuais.includes(nome) ? atuais : [...atuais, nome].slice(-3)))
  }

  const aba = (valor: Tela, rotulo: string) => (
    <button
      type="button"
      onClick={() => setTela(valor)}
      aria-current={tela === valor ? 'page' : undefined}
      className={`px-4 py-2 font-bold ${tela === valor ? 'bg-folha' : 'opacity-60'}`}
    >
      {rotulo}
    </button>
  )

  return (
    <div className="mx-auto max-w-4xl p-4 sm:p-8">
      <header className="mb-6">
        <h1 className="font-titulo text-4xl font-bold">Cartório de Nomes</h1>
        <p className="mt-1">Como os nomes do Brasil mudaram, segundo o Censo 2010 do IBGE.</p>
      </header>

      <div className="grid gap-6 md:grid-cols-[1fr_12rem]">
        <main className="min-w-0">
          <nav className="flex gap-1">
            {aba('comparar', 'Comparar nomes')}
            {aba('ranking', 'Ranking')}
          </nav>
          <div className="bg-folha p-4 shadow-md">
            {tela === 'comparar' ? (
              <Comparador
                nomes={nomes}
                aoMudarNomes={setNomes}
                favoritos={favoritos}
                aoAlternarFavorito={alternarFavorito}
              />
            ) : (
              <Ranking />
            )}
          </div>
        </main>
        <Favoritos favoritos={favoritos} aoAbrir={abrirFavorito} aoRemover={alternarFavorito} />
      </div>
    </div>
  )
}
