# Compasso

Diário pessoal de formação musical, em português. Mostra o que estudar hoje, quanto falta para a meta de 60 minutos e como foi a semana. Também guarda as ideias de composição.

- **Hoje:** os exercícios do dia, separados entre trajeto e casa, cada um com passo a passo, minutos por etapa, como avaliar e o próximo degrau. Os textos se adaptam à tonalidade da semana.
- **Semana:** os sete dias desenhados numa pauta, dias estudados, metas cumpridas, tempo por instrumento, revisão e resumo para levar a uma IA.
- **Caderno:** ideias musicais guardadas em segundos, com tonalidade, acordes, melodia, link de áudio e próximo passo.
- **Plano:** sessões de 60, 90 ou 120 minutos, ativação do teclado numa data, edição da grade, repertório e cópia de segurança.
- **Evolução:** últimas 12 semanas, checkpoint a cada quatro semanas e currículo de 12 meses.

Instrumentos: violão, contrabaixo, flauta transversal e teclado (este, quando consertado).

## Trilha de teoria

A teoria segue três livros, sem reproduzir o conteúdo deles: o app indica capítulo e páginas e traz exercícios próprios.

- Bohumil Med, *Teoria da Música*, 5ª edição: fundamentos (claves, intervalos, escalas, tonalidade, ritmo, acordes).
- Almir Chediak, *Harmonia & Improvisação*, vol. I: harmonia funcional, músicas analisadas e escalas de acordes.
- Ian Guest, *Harmonia: Método Prático*, vol. 1: harmonia prática, em paralelo ao Chediak.

Funcionamento:
- **Unidades:** 25 de teoria e harmonia (nos trajetos de segunda, terça e quinta), 7 de ritmo (quarta e sexta) e 10 de leitura de consulta.
- **Domínio:** a unidade só avança com 90% na prova (14 de 15). Sem isso, continua na semana seguinte.
- **Domingo:** revisão espaçada, com mais peso no que você tem errado.
- **Nivelamento:** um teste de 28 questões sugere quais unidades dispensar.
- **Páginas:** cada referência pode ter a página corrigida para a sua edição.

Para incluir um livro, acrescente-o em `js/books.js` (`SOURCES`) e cite os capítulos nas unidades.

## Usar

- **GitHub Pages:** https://lucasborges21.github.io/compasso/ com login Google (veja [FIREBASE.md](FIREBASE.md) para ativar).
- **Localmente:** abra `index.html` no navegador. Os dados ficam só naquele navegador.

Mais detalhes em [COMO-USAR.md](COMO-USAR.md). A especificação original do projeto está em [docs/especificacao-inicial.md](docs/especificacao-inicial.md).

## Onde ficam os dados

| Aberto em | Onde salva |
|---|---|
| GitHub Pages, com login Google | Firestore, em `users/<seu uid>/docs`, só você acessa ([firestore.rules](firestore.rules)) |
| Link do claude.ai | Banco de dados privado do artifact, na sua conta do Claude |
| Arquivo local ou sem login | `localStorage` do navegador |

Os documentos são os mesmos nos dois bancos: `meta`, `plan_<id>`, `idea_<id>` e `w_<segunda-feira>` (registros e revisões da semana). Agrupar por semana mantém o número e o tamanho dos documentos sob controle por anos.

## Código

HTML, CSS e JavaScript sem dependências e sem etapa de build. O Firebase é carregado do CDN só quando configurado.

| Arquivo | Conteúdo |
|---|---|
| `js/theory.js` | Notas, escalas, acordes e perguntas de revisão com a grafia correta |
| `js/data.js` | Grades semanais, currículo de 48 semanas e repertório |
| `js/guides.js` | Passo a passo de cada exercício |
| `js/books.js` | Livros de referência (capítulos, seções, páginas) e unidades da trilha |
| `js/drills.js` | 52 tipos de questão gerados pelo motor de teoria |
| `js/core.js` | Regras: plano por data, registros, metas, exportação, resumo |
| `js/store.js` | Conversão para documentos, junção entre aparelhos e motor de sincronização |
| `js/firebase.js` | Login Google e Firestore |
| `js/app.js` | Telas e eventos |

## Testes

```
node tests/run-tests.js
```

Cobrem os cenários de aceitação da especificação, o motor de teoria, o passo a passo dos exercícios e a sincronização entre dois aparelhos simulados, inclusive sem internet.
