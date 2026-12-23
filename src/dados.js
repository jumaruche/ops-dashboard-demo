// Dados 100% fictícios. "Hoje" é fixo para a demonstração ser sempre a mesma.
export const HOJE = '2027-03-10'

export const ETAPAS = [
  { id: 'recebido', nome: 'Recebido' },
  { id: 'conferencia', nome: 'Conferência' },
  { id: 'exigencia', nome: 'Em exigência' },
  { id: 'concluido', nome: 'Concluído' },
]

export const PESSOAS = ['Ana', 'Bruno', 'Carla']

// id, cliente, tipo, etapa, responsavel, chegouEm, prazo, pendencia
const linhas = [
  ['OS-101', 'Família Alfa', 'Certidão', 'recebido', 'Ana', '2027-03-10', '2027-03-24', null],
  ['OS-102', 'Família Beta', 'Tradução', 'recebido', 'Bruno', '2027-03-10', '2027-03-19', null],
  ['OS-103', 'Família Gama', 'Revisão', 'recebido', 'Carla', '2027-03-09', '2027-03-17', null],
  ['OS-104', 'Família Delta', 'Certidão', 'conferencia', 'Ana', '2027-03-04', '2027-03-10', null],
  ['OS-105', 'Família Épsilon', 'Tradução', 'conferencia', 'Ana', '2027-03-02', '2027-03-12', null],
  ['OS-106', 'Família Zeta', 'Revisão', 'conferencia', 'Bruno', '2027-03-03', '2027-03-10', null],
  ['OS-107', 'Família Eta', 'Certidão', 'conferencia', 'Carla', '2027-03-01', '2027-03-15', null],
  ['OS-108', 'Família Teta', 'Certidão', 'exigencia', 'Bruno', '2027-02-20', '2027-03-11', 'Falta a segunda via de um documento'],
  ['OS-109', 'Família Iota', 'Tradução', 'exigencia', 'Carla', '2027-02-18', '2027-03-09', 'Aguardando resposta do cliente'],
  ['OS-110', 'Família Capa', 'Revisão', 'exigencia', 'Ana', '2027-02-25', '2027-03-13', 'Data divergente entre dois documentos'],
  ['OS-111', 'Família Lambda', 'Certidão', 'concluido', 'Ana', '2027-02-10', '2027-03-05', null],
  ['OS-112', 'Família Mi', 'Tradução', 'concluido', 'Bruno', '2027-02-12', '2027-03-08', null],
  ['OS-113', 'Família Ni', 'Revisão', 'recebido', 'Bruno', '2027-03-10', '2027-03-26', null],
  ['OS-114', 'Família Ômicron', 'Certidão', 'conferencia', 'Carla', '2027-03-05', '2027-03-10', null],
]

export const ORDENS = linhas.map(([id, cliente, tipo, etapa, responsavel, chegouEm, prazo, pendencia]) => ({
  id, cliente, tipo, etapa, responsavel, chegouEm, prazo, pendencia,
}))
