import test from 'node:test'
import assert from 'node:assert/strict'
import { HOJE, ORDENS } from '../src/dados.js'
import {
  avancamHoje, chegaramHoje, comPendencia, diasAte, doResponsavel, funil, prazosCriticos, situacaoDoPrazo,
} from '../src/logica.js'

const ids = (lista) => lista.map((o) => o.id)

test('diasAte: negativo quando atrasado', () => {
  assert.equal(diasAte('2027-03-09', HOJE), -1)
  assert.equal(diasAte('2027-03-10', HOJE), 0)
  assert.equal(diasAte('2027-03-24', HOJE), 14)
})

test('chegaram hoje', () => {
  assert.deepEqual(ids(chegaramHoje(ORDENS, HOJE)), ['OS-101', 'OS-102', 'OS-113'])
})

test('pendências: só as abertas em exigência ou com bloqueio', () => {
  assert.deepEqual(ids(comPendencia(ORDENS)), ['OS-108', 'OS-109', 'OS-110'])
})

test('avançam hoje: abertas que vencem hoje ou antes, nunca as concluídas', () => {
  assert.deepEqual(ids(avancamHoje(ORDENS, HOJE)), ['OS-104', 'OS-106', 'OS-109', 'OS-114'])
})

test('prazos críticos em ordem, com as atrasadas primeiro', () => {
  assert.deepEqual(ids(prazosCriticos(ORDENS, HOJE)), ['OS-109', 'OS-104', 'OS-106', 'OS-114', 'OS-108', 'OS-105', 'OS-110'])
})

test('funil soma todas as ordens', () => {
  const total = funil(ORDENS).reduce((soma, etapa) => soma + etapa.total, 0)
  assert.equal(total, ORDENS.length)
  assert.deepEqual(funil(ORDENS).map((e) => e.total), [4, 5, 3, 2])
})

test('fila por responsável; sem responsável devolve tudo (visão de gestão)', () => {
  assert.deepEqual(ids(doResponsavel(ORDENS, 'Carla')), ['OS-103', 'OS-107', 'OS-109', 'OS-114'])
  assert.equal(doResponsavel(ORDENS, '').length, ORDENS.length)
})

test('situação do prazo escrita em palavras', () => {
  assert.equal(situacaoDoPrazo('2027-03-09', HOJE).texto, 'atrasada 1 dia')
  assert.equal(situacaoDoPrazo('2027-03-10', HOJE).tom, 'hoje')
  assert.equal(situacaoDoPrazo('2027-03-12', HOJE).texto, 'vence em 2 dias')
  assert.equal(situacaoDoPrazo('2027-04-01', HOJE).tom, 'ok')
})
