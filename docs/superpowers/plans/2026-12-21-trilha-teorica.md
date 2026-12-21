# Trilha teórica com livros: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Substituir os blocos genéricos de teoria por uma trilha de unidades ligadas a Med, Chediak e Guest, com exercícios gerados, nivelamento, domínio a 90%, revisão espaçada e dados prontos para uma IA futura.

**Architecture:** Três módulos novos sem DOM (`books.js` com livros e unidades, `drills.js` com geradores de questões, funções de progresso em `core.js`), extensões em `theory.js` e `store.js`, e telas em `app.js`. Tudo testado em Node por `tests/run-tests.js`.

**Tech Stack:** JavaScript sem build (IIFE em `window.Compasso`), Node 22 para testes, Chrome headless para conferência visual.

**Spec:** `docs/superpowers/specs/2026-12-21-trilha-teorica-design.md`

## Global Constraints

- Sem dependências novas e sem etapa de build; cada arquivo novo é carregado por `<script>` em `index.html` antes de `core.js` quando `core.js` depende dele.
- Cifras no padrão Chediak: `C7M`, `Cm7`, `C7`, `Cm7(b5)`, `C°`, `C(#5)`; nomes de notas em português com `♯` e `♭`.
- Endereços de tela só com letras, dígitos e hífens: `#treino-<tipo>-<unidade>`.
- Nenhum texto ou exercício copiado dos livros; só capítulo, seção e páginas.
- Documentos do banco inalterados em nome: `meta`, `plan_*`, `idea_*`, `w_<segunda>`; o que é novo entra como campo (`meta.theory`, `w_*.drills`).
- Minutos nunca são registrados sem ação do usuário.

## Review Focus

1. **Grafia com acidentes duplos ou triplos** em intervalos e acordes construídos (ex.: diminuto a partir de Fá♭): geradores só usam fundamentais que produzem no máximo acidente duplo. Teste: 500 sorteios de cada gerador sem `♯♯♯`, `♭♭♭`, `undefined` ou `NaN`.
2. **Duas opções corretas na mesma questão** (ex.: Fá♯ e Sol♭ quando o enunciado aceita ambas): teste de que as quatro opções são distintas e só a resposta satisfaz a checagem do gerador.
3. **Treino interrompido** por sincronização vinda de outro aparelho ou por troca de aba: a sessão vive em `ui.session` e só é descartada ao sair da rota `treino-*`. Conferência no navegador: responder 3 questões, disparar `render()` e confirmar que continua na 4ª.
4. **Semanas anteriores ao início da trilha** não recebem unidade retroativa. Teste em `weekUnits` com data anterior a `theory.startedAt`.
5. **Prova de unidade que não é a atual**: registra o resultado, marca dominada se passar, mas só move o ponteiro se a unidade for a atual. Teste em `recordAttempt`.

---

### Task 1: Motor de teoria ampliado

**Files:**
- Modify: `js/theory.js`
- Test: `tests/run-tests.js` (seção "Teoria ampliada")

**Interfaces:**
- Produces:
  - `intervalName(a: Note, b: Note) -> {number: int(1..15), quality: 'J'|'M'|'m'|'A'|'d', label: string}` (label: "4ª aumentada", "3ª menor", "9ª maior", "uníssono", "8ª justa")
  - `intervalUp(n: Note, number: int, quality) -> Note`
  - `keySignature(key: string, mode: 'maior'|'menor') -> {count: int, type: '♯'|'♭'|'', notes: string[]}`
  - `keyFromSignature(count: int, type) -> {major: string, minor: string}` (nomes em pt, ex. "Mi♭ maior", "Dó menor")
  - `minorScale(key: string, form: 'natural'|'harmonica'|'melodica') -> Note[]`
  - `modeScale(root: string, mode: 'jonio'|'dorico'|'frigio'|'lidio'|'mixolidio'|'eolio'|'locrio') -> Note[]`
  - `CHORDS` acrescido de `'(#5)'` (aumentado), `'°'` (diminuto tríade = `'dim'` interno), `'°7'` (diminuto com sétima), `'m(7M)'`
  - `chordSymbol(root: Note, quality: string) -> string` (formato Chediak)

- [ ] Testes: `intervalName(Dó, Fá♯)` = "4ª aumentada"; `intervalName(Mi, Dó acima)` = "6ª menor"; `intervalName(Dó, Ré da oitava seguinte)` = "9ª maior"; `intervalUp(Ré, 6, 'm')` = Si♭; `keySignature('E','maior')` = 4 sustenidos Fá♯ Dó♯ Sol♯ Ré♯; `keyFromSignature(3,'♭')` = Mi♭ maior / Dó menor; `minorScale('A','harmonica')[6]` = Sol♯; `minorScale('A','melodica')` contém Fá♯ e Sol♯; `modeScale('D','dorico')` = Ré Mi Fá Sol Lá Si Dó; `chordNotes('C','°7')` = Dó Mi♭ Sol♭ Si♭♭.
- [ ] Rodar `node tests/run-tests.js`: novos testes falham.
- [ ] Implementar.
- [ ] Rodar: todos passam.
- [ ] Commit "Motor de teoria: intervalos, armaduras, menores, modos e mais acordes".

### Task 2: Livros e unidades

**Files:**
- Create: `js/books.js`
- Modify: `index.html` (script antes de `core.js`)
- Test: `tests/run-tests.js` (seção "Livros e unidades")

**Interfaces:**
- Produces:
  - `Compasso.books.SOURCES: {med, chediak, guest}`, cada um `{id, short, title, author, volume, edition, chapters: [{cap, title, page?}]}`; Chediak usa `cap` no formato `"II.XVI"` (parte.capítulo); Guest usa `cap` como id de seção sem página.
  - `Compasso.books.UNITS: Unit[]`, `Unit = {id, track: 'altura'|'ritmo'|'consulta', title, refs: [{src, cap, main?: bool}], skills: string[], bookExercises: string, apply: string}`
  - `pagesFor(ref) -> string` ("71–74"; "" quando sem página) e `refLabel(ref) -> string` ("Med, cap. XI, p. 71–74")
  - `unitsOf(track) -> Unit[]`, `unitById(id) -> Unit`
- [ ] Testes: toda ref aponta para capítulo existente; `pagesFor({src:'med',cap:'XI'})` = "71–74"; `pagesFor({src:'med',cap:'LVIII'})` = "388–392" (até a Coda, p. 393); toda unidade de altura e ritmo tem pelo menos um skill; ids únicos; trilha consulta sem skills.
- [ ] Rodar: falham.
- [ ] Implementar com o sumário da 5ª edição do Med, a estrutura do Chediak vol. I (21ª ed.) e as seções do Guest vol. 1.
- [ ] Rodar: passam.
- [ ] Commit "Livros de referência e unidades da trilha".

### Task 3: Geradores de questões

**Files:**
- Create: `js/drills.js`
- Modify: `index.html`
- Test: `tests/run-tests.js` (seção "Questões")

**Interfaces:**
- Consumes: Task 1 (theory), Task 2 (`UNITS[].skills`)
- Produces:
  - `Compasso.drills.SKILLS: {[id]: {label: string, gen(rng) -> Question}}`
  - `Question = {skill, prompt: string, staff?: {clef: 'sol'|'fa', note: Note}, options: string[4], answer: string, explain: string}`
  - `makeQuestion(skill: string, rng?) -> Question`
- [ ] Testes: todo skill citado em `UNITS` existe em `SKILLS`; para cada skill, 300 sorteios: 4 opções distintas, `answer` está nas opções, nada contém `undefined`, `NaN`, `♯♯♯` ou `♭♭♭`; casos fixos com rng determinístico (questão de intervalo com resposta "4ª aumentada" para Dó–Fá♯).
- [ ] Rodar: falham.
- [ ] Implementar os skills listados no desenho.
- [ ] Rodar: passam.
- [ ] Commit "Questões geradas para cada tipo de exercício".

### Task 4: Progresso, sessões e contexto para IA

**Files:**
- Modify: `js/core.js`
- Test: `tests/run-tests.js` (seção "Trilha")

**Interfaces:**
- Consumes: Tasks 2 e 3
- Produces (em `Compasso.core`):
  - `state.theory = {startedAt, current: {altura, ritmo, consulta}, units: {}, weeks: {}, placement: null, pageFixes: {}}` e `state.drills: Attempt[]` criados em `createState` e completados em `migrate`
  - `Attempt = {id, date, kind: 'treino'|'prova'|'revisao'|'nivelamento', unitId|null, right, total, ms, skills: {[skill]: {right, total}}, createdAt}`
  - `weekUnits(state, date, today) -> {altura: Unit|null, ritmo: Unit|null, consulta: Unit|null}` (fixa em `theory.weeks[segunda]` na primeira chamada para semana ≤ hoje e ≥ `startedAt`)
  - `buildSession(state, kind, unitId, today, rng?) -> {kind, unitId, questions: Question[]}` (12, 15, 15 e nivelamento com 2 por unidade candidata)
  - `recordAttempt(state, session, answers: bool[], ms, today) -> {attempt, mastered: bool, placement?}`; prova ≥ 90% marca `dominada`; ponteiro só avança se a unidade é a atual
  - `applyPlacement(state, skipIds: string[], today)` marca `dispensada` e move ponteiros para a primeira não concluída de cada trilha
  - `startNextUnit(state, track, date)` reatribui a semana de `date` à unidade atual
  - `skillStats(state, today, days=30) -> {[skill]: {right, total}}`
  - `studentContext(state, today) -> object` e `validateWeekProposal(obj) -> {ok, errors: string[]}`
- [ ] Testes:
  - estado novo tem a primeira unidade de cada trilha;
  - prova com 14/15 marca dominada e a próxima semana recebe a unidade seguinte;
  - prova com 13/15 mantém a unidade;
  - prova de unidade não atual não move o ponteiro;
  - `weekUnits` não atribui semana anterior a `startedAt`;
  - nivelamento sugere dispensar unidade com 2/2 e não com 1/2;
  - `applyPlacement` move o ponteiro;
  - revisão traz 5 questões da unidade atual;
  - `migrate` em estado antigo cria `theory` e `drills`;
  - `validateWeekProposal` recusa bloco sem minutos.
- [ ] Rodar: falham.
- [ ] Implementar.
- [ ] Rodar: passam.
- [ ] Commit "Progresso da trilha, sessões de treino e contexto para IA".

### Task 5: Sincronização dos treinos

**Files:**
- Modify: `js/store.js`
- Test: `tests/run-tests.js` (seção "Armazenamento")

**Interfaces:**
- Consumes: Task 4 (`state.drills`, `state.theory`)
- Produces: `toDocs` grava `meta.theory` e `w_<segunda>.drills` (mapa por id); `fromDocs` lê de volta; `mergeWeek` junta `drills` item a item.
- [ ] Testes: ida e volta preserva `theory` e `drills`; dois aparelhos com treinos diferentes na mesma semana somam os dois após a junção.
- [ ] Rodar: falham.
- [ ] Implementar.
- [ ] Rodar: passam.
- [ ] Commit "Treinos sincronizados entre aparelhos".

### Task 6: Telas

**Files:**
- Modify: `js/app.js`, `css/app.css`, `js/guides.js` (papéis de teoria por id de bloco)
- Test: conferência no Chrome headless (roteiro em `drive.mjs` no scratchpad)

**Interfaces:**
- Consumes: Tasks 2 a 5
- Produces: `Compasso.guides.THEORY_ROLE = {'seg-t1':'altura-ler','ter-t1':'altura-livro','qui-t1':'altura-prova','qua-t1':'ritmo-ler','sex-t1':'ritmo-livro','ksex-t1':'ritmo-livro','dom-t1':'revisao'}`; rota `#treino-<tipo>-<unidade>` e `#treino-nivelamento`.
- [ ] Hoje: bloco de teoria mostra título e passo a passo da unidade, refs com página editável e botões Treinar e Prova; cabeçalho mostra a unidade de altura.
- [ ] Tela de treino: questão, pauta SVG quando houver, opções, correção com explicação, resumo final com botão para registrar os minutos no bloco de teoria de hoje.
- [ ] Plano: seção Teoria com as trilhas, estado das unidades, nivelamento e escolha manual da unidade.
- [ ] Semana: unidades da semana, consulta sugerida, referência "treinos de teoria" e "Copiar contexto completo (JSON)".
- [ ] Evolução: unidades dominadas e acerto por tipo de questão.
- [ ] Rodar o roteiro no navegador: nenhum erro de console; treino completo grava tentativa; render no meio do treino não perde a questão atual.
- [ ] Rodar `node tests/run-tests.js`: todos passam.
- [ ] Commit "Telas da trilha teórica".

### Task 7: Entrega

**Files:**
- Modify: `README.md`, `COMO-USAR.md`
- [ ] Documentar a trilha e os livros.
- [ ] `git push` e conferir o GitHub Pages servindo `js/books.js` e `js/drills.js`.
- [ ] Atualizar o artifact do claude.ai com `publish_files` (mesmos caminhos).
- [ ] Commit "Documentação da trilha teórica".
