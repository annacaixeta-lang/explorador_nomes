import { useEffect, useState } from 'react'

export function useLocalStorage<T>(chave: string, inicial: T) {
  // A função dentro do useState roda só na primeira renderização
  const [valor, setValor] = useState<T>(() => {
    try {
      const salvo = localStorage.getItem(chave)
      return salvo ? (JSON.parse(salvo) as T) : inicial
    } catch {
      return inicial
    }
  })

  // Efeito: sincroniza o estado do React com algo de fora (o navegador)
  useEffect(() => {
    try {
      localStorage.setItem(chave, JSON.stringify(valor))
    } catch {
      // armazenamento indisponível: o app segue funcionando sem salvar
    }
  }, [chave, valor])

  return [valor, setValor] as const
}
