import { ETAPAS, HOJE, ORDENS, PESSOAS } from './dados.js'
import {
  avancamHoje, chegaramHoje, comPendencia, doResponsavel, funil, prazosCriticos, situacaoDoPrazo,
} from './logica.js'

const principal = document.getElementById('conteudo')
const seletor = document.getElementById('papel')
const nomeEtapa = Object.fromEntries(ETAPAS.map((e) => [e.id, e.nome]))

const escapar = (texto) =>
  String(texto).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const dataBr = (iso) => iso.split('-').reverse().join('/')

document.getElementById('hoje').textContent = dataBr(HOJE)
document.getElementById('hoje').dateTime = HOJE
seletor.innerHTML = ['<option value="">Gestão (todas as ordens)</option>', ...PESSOAS.map((p) => `<option>${p}</option>`)].join('')

const cartao = (o) => {
  const prazo = situacaoDoPrazo(o.prazo, HOJE)
  return `<li class="ordem">
    <div><strong>${escapar(o.id)}</strong> · ${escapar(o.cliente)} <span class="tipo">${escapar(o.tipo)}</span></div>
    <div class="meta">${nomeEtapa[o.etapa]} · ${escapar(o.responsavel)} · prazo ${dataBr(o.prazo)}
      <span class="selo ${prazo.tom}">${prazo.texto}</span></div>
    ${o.pendencia ? `<div class="pendencia">Pendência: ${escapar(o.pendencia)}</div>` : ''}
  </li>`
}

const lista = (ordens, vazio) =>
  ordens.length ? `<ul class="ordens">${ordens.map(cartao).join('')}</ul>` : `<p class="vazio">${vazio}</p>`

const bloco = (titulo, ordens, vazio) =>
  `<section class="bloco"><h2>${titulo} <span class="contagem">${ordens.length}</span></h2>${lista(ordens, vazio)}</section>`

const telas = {
  'meu-dia': (ordens) => `
    <h1>O que chegou, o que falta, o que avança hoje</h1>
    <div class="trio">
      ${bloco('Chegou hoje', chegaramHoje(ordens, HOJE), 'Nada novo hoje.')}
      ${bloco('Falta resolver', comPendencia(ordens), 'Nenhuma pendência.')}
      ${bloco('Avança hoje', avancamHoje(ordens, HOJE), 'Nada vence hoje.')}
    </div>`,
  prazos: (ordens) => `<h1>Prazos dos próximos 3 dias</h1>${lista(prazosCriticos(ordens, HOJE), 'Nenhum prazo crítico.')}`,
  funil: (ordens) => {
    const etapas = funil(ordens)
    const maior = Math.max(1, ...etapas.map((e) => e.total))
    return `<h1>Funil por etapa</h1><ol class="funil">${etapas
      .map((e) => `<li><span class="rotulo">${e.nome}</span>
        <span class="barra" style="--p:${(e.total / maior) * 100}%" aria-hidden="true"></span>
        <span class="valor">${e.total}</span></li>`)
      .join('')}</ol>`
  },
  ordens: (ordens) => `<h1>Todas as ordens</h1>${lista(ordens, 'Nenhuma ordem.')}`,
}

function desenhar() {
  const rota = telas[location.hash.slice(1)] ? location.hash.slice(1) : 'meu-dia'
  const ordens = doResponsavel(ORDENS, seletor.value)
  principal.innerHTML = telas[rota](ordens)
  document.querySelectorAll('.abas a').forEach((a) => {
    a.toggleAttribute('aria-current', a.getAttribute('href') === `#${rota}`)
    if (a.getAttribute('href') === `#${rota}`) a.setAttribute('aria-current', 'page')
  })
}

addEventListener('hashchange', desenhar)
seletor.addEventListener('change', desenhar)
desenhar()
