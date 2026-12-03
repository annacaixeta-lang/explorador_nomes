import { useEffect, useState } from 'react'

type Resposta<T> = {
  chave: string | null // de qual pedido é esta resposta
  dados: T | null
  erro: string | null
}

export function useFetch<T>(url: string | null) {
  const [tentativa, setTentativa] = useState(0)
  const [resposta, setResposta] = useState<Resposta<T>>({
    chave: null,
    dados: null,
    erro: null,
  })

  // Muda quando a URL muda OU quando o usuário clica em "tentar de novo"
  const chave = url ? `${tentativa}:${url}` : null

  useEffect(() => {
    if (!url) return
    const controle = new AbortController()

    fetch(url, { signal: controle.signal })
      .then((r) => {
        // fetch só rejeita em falha de rede; erro 404/500 precisa deste teste
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json() as Promise<T>
      })
      .then((dados) => setResposta({ chave, dados, erro: null }))
      .catch((e: Error) => {
        if (e.name !== 'AbortError') setResposta({ chave, dados: null, erro: e.message })
      })

    return () => controle.abort() // limpeza: cancela a busca antiga
  }, [url, chave])

  const atual = resposta.chave === chave

  return {
    dados: atual ? resposta.dados : null,
    erro: atual ? resposta.erro : null,
    carregando: chave !== null && !atual, // estado derivado
    tentarDeNovo: () => setTentativa((t) => t + 1),
  }
}
