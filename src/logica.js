// Regras do painel. Funções puras: recebem os dados e o "hoje" e devolvem listas ou números.
import { ETAPAS } from './dados.js'

const DIA = 86_400_000
const paraData = (iso) => new Date(`${iso}T00:00:00Z`)

/** Dias de `hoje` até `prazo`. Negativo = atrasado. */
export function diasAte(prazo, hoje) {
  return Math.round((paraData(prazo) - paraData(hoje)) / DIA)
}

const abertas = (ordens) => ordens.filter((o) => o.etapa !== 'concluido')

export const doResponsavel = (ordens, pessoa) => (pessoa ? ordens.filter((o) => o.responsavel === pessoa) : ordens)

export const chegaramHoje = (ordens, hoje) => ordens.filter((o) => o.chegouEm === hoje)

export const comPendencia = (ordens) => abertas(ordens).filter((o) => o.etapa === 'exigencia' || o.pendencia)

/** Abertas que vencem hoje ou antes: o que precisa avançar hoje. */
export const avancamHoje = (ordens, hoje) => abertas(ordens).filter((o) => diasAte(o.prazo, hoje) <= 0)

/** Abertas com prazo nos próximos `dias` (inclui as atrasadas), do prazo mais curto ao mais longo. */
export function prazosCriticos(ordens, hoje, dias = 3) {
  return abertas(ordens)
    .filter((o) => diasAte(o.prazo, hoje) <= dias)
    .sort((a, b) => a.prazo.localeCompare(b.prazo) || a.id.localeCompare(b.id))
}

export function funil(ordens) {
  return ETAPAS.map((etapa) => ({ ...etapa, total: ordens.filter((o) => o.etapa === etapa.id).length }))
}

/** Situação do prazo em palavras, para não depender só de cor. */
export function situacaoDoPrazo(prazo, hoje) {
  const dias = diasAte(prazo, hoje)
  if (dias < 0) return { tom: 'atrasado', texto: `atrasada ${-dias} ${-dias === 1 ? 'dia' : 'dias'}` }
  if (dias === 0) return { tom: 'hoje', texto: 'vence hoje' }
  if (dias <= 3) return { tom: 'proximo', texto: `vence em ${dias} ${dias === 1 ? 'dia' : 'dias'}` }
  return { tom: 'ok', texto: `vence em ${dias} dias` }
}
