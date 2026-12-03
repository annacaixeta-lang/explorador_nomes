// Tipos que descrevem o JSON da API de Nomes do IBGE (Censo 2010)

// Ex.: { "periodo": "[1930,1940[", "frequencia": 56160 }
export type FrequenciaPeriodo = {
  periodo: string
  frequencia: number
}

// GET /nomes/{nome} devolve um ARRAY destes (um item por nome encontrado)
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

// GET /nomes/ranking também devolve um array, com a lista dentro de "res"
export type RankingResposta = {
  localidade: string
  sexo: string | null
  res: PosicaoRanking[]
}

export type Sexo = 'F' | 'M'
