# ops-dashboard-demo

**EN:** A small, dependency-free sample of a role-based operations dashboard ("what arrived, what's missing, what moves today"), with the rules written as pure, tested functions. Fictitious data only; no build step.

Amostra de um painel operacional por papel: cada pessoa vê o que chegou, o que falta resolver e o que precisa avançar hoje, e a gestão vê o conjunto. É uma versão simplificada, escrita do zero, com **dados 100% fictícios**.

![Painel "Meu dia" com três colunas: chegou hoje, falta resolver e avança hoje](docs/captura-meu-dia.png)

## O que a amostra mostra

- **Visão por papel**: o seletor troca entre a gestão (todas as ordens) e cada analista.
- **Regras como funções puras** (`src/logica.js`): o que chegou hoje, o que tem pendência, o que vence hoje ou já venceu, prazos críticos e funil por etapa. Os testes ficam em `test/`.
- **O prazo é dito em palavras** ("atrasada 1 dia", "vence hoje"), não só em cor.
- **Acessível**: contraste verificado com axe, link para pular ao conteúdo, foco visível, funciona em tela de 360 px.
- **Sem build e sem dependências**: HTML, CSS e JavaScript.
- Os dados e a data de "hoje" são fixos (`src/dados.js`), então a demonstração é sempre a mesma.

## Como rodar

Node 20 ou mais novo.

```bash
npm test     # 8 testes das regras
npm start    # abre em http://localhost:8080
```

## Estrutura

```
index.html        página
style.css         estilos
src/dados.js      ordens e pessoas fictícias; "hoje" fixo
src/logica.js     regras do painel (funções puras)
src/app.js        desenha as telas
test/             testes com o executor nativo do Node
```

## Limites

É uma amostra de interface e de regras. Não tem login, não grava nada e não se conecta a nenhum sistema.
