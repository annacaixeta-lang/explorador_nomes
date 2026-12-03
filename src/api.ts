import type { Sexo } from './types'

const BASE = 'https://servicodados.ibge.gov.br/api/v2/censos/nomes'

export function urlNomes(nomes: string[]): string | null {
  if (nomes.length === 0) return null
  return `${BASE}/${nomes.map(encodeURIComponent).join('|')}`
}

export function urlRanking(decada: number, sexo: Sexo): string {
  return `${BASE}/ranking?decada=${decada}&sexo=${sexo}`
}
