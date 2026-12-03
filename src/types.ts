export type FrequenciaPeriodo = {
  periodo: string
  frequencia: number
}

export type NomeCenso = {
  nome: string
  sexo: string | null
  localidade: string
  res: FrequenciaPeriodo[]
}

export type PosicaoRanking = {
  nome: string
  frequencia: number
  ranking: number
}

export type RankingResposta = {
  localidade: string
  sexo: string | null
  res: PosicaoRanking[]
}

export type Sexo = 'F' | 'M'
