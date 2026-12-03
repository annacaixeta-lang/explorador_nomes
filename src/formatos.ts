export const PERIODOS = [
  { chave: '1930[', rotulo: '<1930' },
  ...[1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000].map((ano) => ({
    chave: `[${ano},${ano + 10}[`,
    rotulo: String(ano),
  })),
]

export const DECADAS = [1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000]

export const CORES = ['bg-tinta', 'bg-carimbo', 'bg-selo']

export function normalizarNome(texto: string): string {
  return texto
    .trim()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toUpperCase()
}

export function numero(valor: number): string {
  return valor.toLocaleString('pt-BR')
}
