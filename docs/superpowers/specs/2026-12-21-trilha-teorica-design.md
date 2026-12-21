# Trilha teórica com livros de referência: desenho

Data: 2026-12-21. Aprovado pelo usuário na conversa ("pode escrever o documento, pode seguir com o plano, pode implementar").

## Por que

A teoria do app ficou rasa: cada bloco de teoria repete fórmulas genéricas ("monte a escala de Sol maior e diga onde ficam os semitons") e, a partir da 5ª semana, o tema semanal só repete o tema do mês. O usuário tem três livros e quer que eles conduzam o fundamento teórico e a harmonia, num plano feito para o nível dele:

- Bohumil Med, *Teoria da Música*, 5ª edição (sumário de 58 capítulos, com páginas, enviado pelo usuário).
- Almir Chediak, *Harmonia & Improvisação*, vol. I (ISBN 978-85-7407-263-0). Estrutura de cinco partes com capítulos e páginas, conforme a 21ª edição; a impressão do usuário pode ter páginas um pouco diferentes.
- Ian Guest, *Harmonia: Método Prático*, vol. 1 (ISBN 978-85-7407-295-1). Só as seções são conhecidas, sem páginas.

Nível atual do usuário: conhece escalas maiores e menores, quartas, quintas, graus, campo harmônico, tônica, subdominante, dominante e II-V-I. Lê a pauta contando linhas a partir do Sol. Não tem avaliação formal.

Sucesso: abrir o bloco de teoria do dia e saber exatamente o que ler (livro, capítulo, páginas), treinar o assunto no app com correção na hora, e ver o domínio de cada assunto crescer na Evolução.

## Objetivos

1. Trilha de teoria em unidades, cada uma ligada a capítulos dos três livros, em ordem adequada ao nível do usuário.
2. Exercícios gerados pelo app para cada unidade, com múltipla escolha, correção imediata e explicação curta.
3. Teste de nivelamento que marca como dispensadas as unidades que o usuário já domina.
4. Domínio: uma unidade só é concluída com 90% ou mais na prova dela; senão continua na semana seguinte.
5. Revisão espaçada no domingo, com questões de unidades anteriores, pesando as que mais erra.
6. Suporte a vários livros desde já: incluir um livro é cadastrar dados, sem mudar a estrutura.
7. Dados organizados para que, no futuro, uma IA monte a semana: contexto do estudante exportável e um formato de proposta de semana validável.

## Não objetivos

- Integração com IA agora (sem chave de API, sem servidor).
- Copiar texto ou exercícios dos livros. O app indica capítulo e páginas e traz exercícios próprios.
- Exercícios com áudio.
- Mudanças na grade de instrumentos, nas metas ou no Caderno.

## Antiobjetivos

- Questões com resposta errada ou grafia de nota errada (Sol♭ onde deveria ser Fá♯). Toda questão vem do motor de teoria e é testada.
- O treino virar tempo computado sozinho. Minutos continuam registrados só por ação do usuário.
- Perder dados já salvos ou exigir configuração nova no Firebase.

## Restrições

- Mesma base: HTML, CSS e JavaScript sem build; Firebase e o banco do claude.ai com os mesmos documentos (`meta`, `plan_*`, `idea_*`, `w_<segunda>`). As regras do Firestore cobrem qualquer documento em `users/<uid>/docs`, então nada muda lá.
- Endereços de tela no formato `#nome-com-hifens` (exigência do claude.ai).
- Uso no celular durante o trajeto: questões de toque único, alvos grandes.

## Abordagens consideradas

- **A. Leitura guiada mais exercícios do app (escolhida).** Unidade semanal com leitura nos livros, exercícios gerados com correção, exercícios do livro conferidos nas respostas, domínio a 90%. Mede o progresso; é a mais trabalhosa.
- **B. Só roteiro de leitura.** Rápida, mas não mede domínio.
- **C. Trilha no próprio ritmo, separada da semana.** Flexível, mas perde a ligação entre a teoria da semana e a prática. O mecanismo de domínio dela foi incorporado à A.

## Desenho

### Livros e unidades (dados)

Arquivo novo `js/books.js`:

- `SOURCES`: cada livro com id (`med`, `chediak`, `guest`), título, autor, volume, edição, e a lista de capítulos ou seções com página inicial quando conhecida. As páginas finais do Med e do Chediak são calculadas pela página inicial do capítulo seguinte.
- `UNITS`: lista ordenada de unidades, cada uma com `id`, `track` (`altura`, `ritmo` ou `consulta`), título, referências (`{src, cap}` ou `{src, secao}`, marcadas como principal ou complementar), tipos de questão (`skills`), indicação de exercícios do livro e uma linha de aplicação no instrumento.
- Trilhas:
  - **altura** (teoria e harmonia, nos trajetos de segunda, terça e quinta): Med na base (pauta e claves; semitom e enarmonia; intervalos; série harmônica e consonância; escalas e armaduras; menores; maior harmônica; tons vizinhos e modulação; transporte; modos; escalas artificiais e exóticas; tríades; vozes; tétrades; nonas). Depois, harmonia funcional conduzida pelo Chediak, parte II, com o Guest em paralelo (funções e trítono; tom menor; empréstimo modal; dominantes secundárias; diminutos e SubV; modulação; harmonia modal; escalas de acordes). As partes I e III do Chediak e as Preliminares do Guest entram como leitura complementar. A parte IV do Chediak (músicas analisadas) entra na aplicação das unidades de harmonia.
  - **ritmo** (trajetos de quarta e sexta): valores e pontos; compasso; métrica, síncope e contratempo; quiálteras; andamento; dinâmica e expressão; depois uma unidade contínua de leitura.
  - **consulta** (leitura leve sugerida na tela Semana, sem prova): características do som, claves de Dó, ornamentos, termos, nomenclatura, instrumentos transpositores, notação moderna.

### Exercícios (gerados)

Arquivo novo `js/drills.js`, com geradores por tipo de questão. Cada um devolve enunciado, pauta opcional (nota numa clave), quatro opções sem repetição, a resposta e uma explicação curta. Tipos: nota na clave de Sol e de Fá; tom ou semitom; enarmonia; classificar intervalo (justos, maiores, menores, aumentados, diminutos); construir intervalo; compostos; inversão; série harmônica; consonância e dissonância; nomes dos graus; armaduras nos dois sentidos; nota de escala maior; escalas menores (três formas); relativas e homônimas; maior harmônica; tons vizinhos; transporte; modos e nota característica; pentatônica e tons inteiros; tríades pela cifra e pela notas; classificação de tríades; inversões de acordes; movimento das vozes; tétrades; tensões; funções; trítono e resolução; campo menor; empréstimo modal; dominante secundária e II cadencial; SubV; diminuto de sétima; acorde comum entre tons; escala de acorde; valores; compassos; síncope e contratempo; quiálteras; andamento; dinâmica.

`js/theory.js` ganha o que os geradores precisam: nomear intervalo entre duas notas, construir intervalo pelo nome, armaduras, escalas menores e modos, mais qualidades de acorde (aumentado, diminuto, diminuto com sétima) e tensões.

Cifras no padrão do Chediak: `C7M`, `Cm7`, `C7`, `Cm7(b5)`, `C°`, `C(#5)`.

### Sessões de treino

Tela nova `#treino-<tipo>-<unidade>`:

| Tipo | Questões | Para quê |
|---|---|---|
| treino | 12 | da unidade atual, quantas vezes quiser |
| prova | 15 | 90% ou mais marca a unidade como dominada |
| revisao | 15 | domingo: 5 da unidade atual e 10 de unidades anteriores, pesando erros recentes |
| nivelamento | cerca de 30 | duas questões por unidade candidata; acertar as duas sugere dispensar a unidade |

Fluxo: uma questão por vez, toque na opção, correção com explicação, próxima. No fim: acertos, tempo, acertos por tipo, e botões para treinar de novo, voltar ao dia e marcar o bloco de teoria de hoje como feito com os minutos do treino (sugeridos, nunca automáticos). No nivelamento, o resultado lista o que pode ser dispensado e só aplica depois de confirmação.

### Como a trilha entra no dia

Os blocos de teoria da grade continuam com os mesmos ids. Uma tabela mapeia ids a papéis: `seg-t1`, `ter-t1` e `qui-t1` são altura; `qua-t1`, `sex-t1` e `ksex-t1` são ritmo; `dom-t1` é revisão. Na hora de mostrar e de registrar, o bloco recebe o título da unidade ("Teoria: Intervalos aumentados e diminutos") e um passo a passo próprio, conforme o dia:

- segunda e quarta: ler a referência principal e treinar;
- terça e sexta: exercícios do livro (conferir nas respostas) ou leitura complementar, e treinar;
- quinta: treinar e fazer a prova da unidade;
- domingo: revisão espaçada.

Cada referência mostra livro, capítulo e páginas, com opção de corrigir a página. A correção fica salva por referência.

### Progresso e semana

Em `meta`, um objeto `theory`:

- `units[id]`: `status` (`dominada` ou `dispensada`) e data;
- `current`: unidade atual de cada trilha;
- `weeks[segunda]`: unidades de altura, ritmo e consulta daquela semana, fixadas na primeira vez que a semana é aberta;
- `placement`: data e resultado do nivelamento;
- `pageFixes`: páginas corrigidas pelo usuário.

A semana guarda as unidades com que começou. Se a unidade for dominada no meio da semana, o bloco mostra "Unidade dominada" e oferece começar a próxima agora. Sem domínio até domingo, a semana seguinte continua na mesma unidade.

Os resultados dos treinos vão para o documento da semana (`w_<segunda>`), num mapa `drills` por id, e entram na junção item a item entre aparelhos. Cada resultado guarda data, tipo, unidade, acertos e total por tipo de questão e tempo.

Estados antigos sem `theory` recebem um objeto vazio na migração. A trilha começa pela primeira unidade de cada trilha, com o convite para o nivelamento.

### Onde aparece

- **Hoje:** cabeçalho com a unidade de altura da semana, ao lado da tonalidade; blocos de teoria com o passo a passo da unidade e botões Treinar e Prova.
- **Semana:** unidades da semana, leitura de consulta sugerida e uma nova referência "treinos de teoria".
- **Plano:** seção Teoria com as três trilhas, o estado de cada unidade, as referências, o nivelamento e a escolha manual da unidade atual.
- **Evolução:** unidades dominadas, acerto por tipo de questão nos últimos 30 dias e últimos treinos.

### Preparação para IA

- `studentContext(state, hoje)` devolve um objeto com perfil, instrumentos disponíveis, unidades (atuais, dominadas, dispensadas, com referências), acerto por tipo de questão, minutos das últimas semanas por instrumento e área, ideias por etapa e o próximo passo anotado.
- `validateWeekProposal(obj)` valida uma proposta de semana no formato dos dias da grade (blocos com título, instrumento, área, minutos, momento e instruções) e devolve erros legíveis. Por enquanto sem uso na interface além de testes.
- A tela Semana ganha "Copiar contexto completo (JSON)", ao lado do resumo em texto.

## Decisões deixadas ao construtor

- Texto exato dos enunciados e explicações, dentro do estilo do app.
- Pesos da revisão espaçada e a escolha de quais tipos de questão entram no nivelamento.
- Desenho da pauta (SVG), desde que mostre a clave e a nota com linhas suplementares.

## Riscos

- **Páginas do Chediak** podem diferir na impressão do usuário: mitigado pela correção de página.
- **Guest sem páginas:** citado por seção.
- **Convenções teóricas** (por exemplo, numeração dos harmônicos, classificação da quarta justa): enunciados explícitos e, quando houver controvérsia, a questão é evitada.
