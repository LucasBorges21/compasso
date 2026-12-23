/* Compasso: aulas das unidades da trilha (gerado a partir das aulas revisadas).
   Texto original do Compasso, escrito a partir de teoria musical de domínio comum.
   Não reproduz texto, exemplos nem exercícios dos livros citados; os livros ficam como referência.
   Figuras: docs/superpowers/specs/aulas-figuras.md */
(function (g) {
  'use strict';
  var C = (g.Compasso = g.Compasso || {});
  var BY_ID = {
   "a-pauta": {
    "intro": "Antes de ler qualquer partitura, você precisa saber onde cada nota mora. Esta aula mostra a pauta, as linhas suplementares e as duas claves que mais importam para você: a de Sol, usada pelo violão e pela flauta, e a de Fá, usada pelo baixo. Para quem compõe, ler e escrever na pauta é o que permite registrar uma ideia com precisão, passar uma linha de baixo para outro músico ou conferir no papel o que você imaginou.",
    "sections": [
     {
      "title": "Os sete nomes e a pauta",
      "body": [
       "A música ocidental usa sete nomes de nota que se repetem em ciclo: Dó, Ré, Mi, Fá, Sol, Lá, Si, e depois Dó de novo, mais agudo. A distância de um Dó até o Dó seguinte se chama oitava (8ª). Por isso existem vários Dós, vários Rés e assim por diante, cada um numa região diferente do instrumento.",
       "A pauta, também chamada pentagrama, é um conjunto de cinco linhas horizontais com quatro espaços entre elas. Linhas e espaços são contados de baixo para cima: a 1ª linha é a de baixo e a 5ª é a de cima. As notas sobem em ordem alternando linha e espaço, então duas notas de nomes vizinhos nunca ficam ambas em linhas.",
       "A regra visual é simples: quanto mais alta a cabeça da nota na pauta, mais agudo o som. Mas a pauta sozinha não diz que nota está em cada linha. Para isso existe a clave."
      ]
     },
     {
      "title": "Clave de Sol",
      "body": [
       "A clave é o símbolo no início de cada pauta que dá nome a uma linha. A clave de Sol começa com uma espiral que se enrola em torno da 2ª linha e avisa: aqui mora o Sol logo acima do Dó central. A partir desse ponto fixo você deduz as outras notas, subindo ou descendo pela ordem dos nomes.",
       "Na clave de Sol, as linhas, de baixo para cima, são Mi, Sol, Si, Ré e Fá. Os espaços são Fá, Lá, Dó e Mi. Vale decorar os dois grupos, porque eles aceleram muito a leitura: você reconhece a nota de imediato em vez de contar a partir do Sol.",
       "É a clave da flauta transversal, que lê exatamente na altura em que soa, e do violão, que tem uma particularidade explicada no fim da aula."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "E4",
        "G4",
        "B4",
        "D5",
        "F5"
       ],
       "labels": [
        "Mi",
        "Sol",
        "Si",
        "Ré",
        "Fá"
       ],
       "caption": "As cinco linhas da clave de Sol, de baixo para cima."
      }
     },
     {
      "title": "Clave de Fá",
      "body": [
       "A clave de Fá na 4ª linha tem um desenho curvo seguido de dois pontos, um acima e outro abaixo da 4ª linha. Esses pontos marcam o Fá logo abaixo do Dó central. Ela serve para os sons graves: baixo elétrico, contrabaixo, violoncelo e a mão esquerda do piano.",
       "Na clave de Fá, as linhas, de baixo para cima, são Sol, Si, Ré, Fá e Lá. Os espaços são Lá, Dó, Mi e Sol. Repare que tudo fica deslocado em relação à clave de Sol: o que era Mi na 1ª linha agora é Sol. Esse é o erro mais comum de quem lê as duas claves, então treine cada uma separadamente antes de alternar."
      ],
      "figure": {
       "type": "staff",
       "clef": "fa",
       "notes": [
        "G2",
        "B2",
        "D3",
        "F3",
        "A3"
       ],
       "labels": [
        "Sol",
        "Si",
        "Ré",
        "Fá",
        "Lá"
       ],
       "caption": "As cinco linhas da clave de Fá, de baixo para cima."
      }
     },
     {
      "title": "Linhas suplementares e o Dó central",
      "body": [
       "Quando a nota passa do limite da pauta, escrevemos pequenos traços acima ou abaixo dela, as linhas suplementares. Elas continuam a mesma alternância de linha e espaço. Abaixo da clave de Sol, a 1ª linha suplementar é o Dó central. Acima da clave de Fá, a 1ª linha suplementar é esse mesmo Dó.",
       "Isso mostra que as duas claves são janelas vizinhas da mesma escada de notas, com o Dó central bem entre elas. No teclado, é o Dó perto do meio. Na flauta, é a nota mais grave do modelo mais comum.",
       "Muitas linhas suplementares cansam a leitura. Por isso cada instrumento usa a clave que deixa a maior parte das suas notas dentro da pauta."
      ]
     },
     {
      "title": "Violão e baixo: escrito e soado",
      "body": [
       "O violão é escrito na clave de Sol, mas soa uma 8ª abaixo do que está na pauta. Se fosse escrito na altura real, quase tudo ficaria cheio de linhas suplementares inferiores. Às vezes a clave aparece com um pequeno 8 embaixo, lembrando essa diferença. O baixo faz o mesmo na clave de Fá: soa uma 8ª abaixo do escrito.",
       "As cordas soltas do violão ficam assim: a 6ª, Mi, logo abaixo da 3ª linha suplementar inferior; a 5ª, Lá, na 2ª linha suplementar inferior; a 4ª, Ré, logo abaixo da pauta; a 3ª, Sol, na 2ª linha; a 2ª, Si, na 3ª linha; e a 1ª, Mi, no 4º espaço.",
       "No baixo, a 4ª corda, Mi, fica na 1ª linha suplementar inferior da clave de Fá; a 3ª, Lá, no 1º espaço; a 2ª, Ré, na 3ª linha; e a 1ª, Sol, no 4º espaço."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "A3",
        "D4",
        "G4",
        "B4",
        "E5"
       ],
       "labels": [
        "5ª",
        "4ª",
        "3ª",
        "2ª",
        "1ª"
       ],
       "caption": "Cordas soltas do violão, da 5ª à 1ª, como são escritas na clave de Sol."
      }
     }
    ],
    "points": [
     "A pauta tem 5 linhas e 4 espaços, contados de baixo para cima. Mais alto na pauta, mais agudo.",
     "Clave de Sol: linhas Mi, Sol, Si, Ré, Fá; espaços Fá, Lá, Dó, Mi.",
     "Clave de Fá: linhas Sol, Si, Ré, Fá, Lá; espaços Lá, Dó, Mi, Sol.",
     "O Dó central fica na 1ª linha suplementar abaixo da clave de Sol e acima da clave de Fá.",
     "Violão (clave de Sol) e baixo (clave de Fá) soam uma 8ª abaixo do escrito. A flauta soa como está escrito."
    ],
    "example": "No baixo, leia a 4ª corda solta na 1ª linha suplementar inferior: Mi. Suba pela 4ª corda: a casa 3 é Sol, na 1ª linha, e a casa 5 é Lá, no 1º espaço, a mesma nota da 3ª corda solta. No violão, a 3ª corda solta é o Sol da 2ª linha da clave de Sol."
   },
   "a-semitom": {
    "intro": "Para entender escalas, acordes e intervalos, você precisa de uma régua para medir a distância entre as notas. Essa régua é o semitom. Nesta aula você vai ver o que são tom e semitom, como os acidentes alteram as notas e por que uma mesma casa do braço pode ter dois nomes. É a base de tudo o que vem depois em harmonia e composição.",
    "sections": [
     {
      "title": "Semitom e tom",
      "body": [
       "O semitom é a menor distância entre duas notas no sistema usado na música ocidental, que divide a 8ª em doze partes iguais. No violão e no baixo, é a distância de uma casa para a casa vizinha, na mesma corda. No teclado, é a distância de uma tecla para a tecla imediatamente ao lado, seja branca ou preta.",
       "Dois semitons somam um tom. No braço, um tom são duas casas: da casa 3 para a casa 5, por exemplo. Doze semitons formam a 8ª inteira, e por isso a casa 12 repete a nota da corda solta, uma 8ª acima."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 5,
         "fret": 0,
         "label": "A"
        },
        {
         "string": 5,
         "fret": 1,
         "label": "A#"
        },
        {
         "string": 5,
         "fret": 2,
         "label": "B"
        },
        {
         "string": 5,
         "fret": 3,
         "label": "C"
        },
        {
         "string": 5,
         "fret": 5,
         "label": "D"
        }
       ],
       "caption": "Na 5ª corda: Lá, Lá♯, Si, Dó e Ré. Cada casa é um semitom; de Dó a Ré, um tom."
      }
     },
     {
      "title": "Onde ficam os semitons naturais",
      "body": [
       "As sete notas naturais, sem acidente, não estão todas à mesma distância. Entre Dó e Ré há um tom, entre Ré e Mi também, mas entre Mi e Fá há só um semitom. Depois vêm Fá-Sol, Sol-Lá e Lá-Si, todos de um tom, e Si-Dó volta a ser semitom.",
       "No teclado isso fica visível: as teclas pretas aparecem entre as brancas que estão a um tom, e faltam justamente entre Mi e Fá e entre Si e Dó. No braço você sente a mesma coisa: da casa 7 da 5ª corda, que é Mi, para a casa 8, que é Fá, basta uma casa.",
       "Guarde a sequência das naturais a partir de Dó: tom, tom, semitom, tom, tom, tom, semitom. Ela vai reaparecer como a fórmula da escala maior."
      ],
      "figure": {
       "type": "keyboard",
       "notes": [
        "E4",
        "F4",
        "B4",
        "C5"
       ],
       "labels": [
        "Mi",
        "Fá",
        "Si",
        "Dó"
       ],
       "caption": "Entre Mi e Fá e entre Si e Dó não há tecla preta: são semitons."
      }
     },
     {
      "title": "Sustenido, bemol e bequadro",
      "body": [
       "Os acidentes mudam a altura de uma nota. O sustenido (♯) sobe um semitom: Fá♯ é uma casa acima do Fá. O bemol (♭) desce um semitom: Si♭ é uma casa abaixo do Si. O bequadro (♮) cancela uma alteração anterior e devolve a nota ao estado natural.",
       "Existem ainda o dobrado sustenido, que sobe dois semitons, e o dobrado bemol, que desce dois. Eles parecem raros, mas surgem em tonalidades com muitos acidentes, quando a escrita precisa manter os nomes das notas em ordem.",
       "Na partitura, um acidente escrito junto da nota vale para aquela nota, na mesma linha ou espaço, até o fim do compasso. A barra de compasso apaga o efeito. Já os acidentes da armadura, no começo da pauta, valem para a música inteira; esse assunto volta na aula de escalas maiores."
      ]
     },
     {
      "title": "Enarmonia",
      "body": [
       "Como sustenido e bemol mexem um semitom, duas notas de nomes diferentes podem cair no mesmo som. Fá♯ e Sol♭ são a mesma casa no violão e a mesma tecla preta no teclado. Notas assim são enarmônicas. O mesmo vale para Dó♯ e Ré♭, Ré♯ e Mi♭, Sol♯ e Lá♭, Lá♯ e Si♭.",
       "Por causa dos semitons naturais, até notas sem tecla preta entram nessa troca: Mi♯ soa como Fá, Fá♭ como Mi, Si♯ como Dó e Dó♭ como Si. Com dobrados, Ré pode ser escrito como Dó dobrado sustenido.",
       "Se o som é igual, por que dois nomes? Porque o nome mostra a função da nota. Na escala de Ré maior, a nota da casa 4 da 4ª corda é Fá♯, nunca Sol♭, porque a escala usa cada letra uma vez. Escolher o nome certo deixa a partitura legível e a harmonia coerente."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "F#4",
        "Gb4",
        "C#5",
        "Db5",
        "E#4",
        "F4"
       ],
       "labels": [
        "Fá♯",
        "Sol♭",
        "Dó♯",
        "Ré♭",
        "Mi♯",
        "Fá"
       ],
       "caption": "Três pares enarmônicos: cada par soa igual, com nomes e lugares diferentes na pauta."
      }
     },
     {
      "title": "Semitom diatônico e cromático",
      "body": [
       "Há duas formas de escrever um semitom. No semitom diatônico, os nomes são diferentes e vizinhos: Mi-Fá, Dó-Ré♭, Fá♯-Sol. No semitom cromático, o nome se repete e só o acidente muda: Dó-Dó♯, Si♭-Si. No instrumento os dois soam igual; a diferença está na escrita.",
       "Para quem compõe, isso importa ao escrever uma linha que anda por semitons. Em geral se usam sustenidos na subida (Dó, Dó♯, Ré) e bemóis na descida (Ré, Ré♭, Dó), o que deixa a leitura mais fluente."
      ]
     }
    ],
    "points": [
     "Semitom = uma casa no braço ou a tecla vizinha. Tom = dois semitons, ou duas casas.",
     "Entre as naturais, só Mi-Fá e Si-Dó são semitons. As demais vizinhas estão a um tom.",
     "♯ sobe um semitom, ♭ desce um, ♮ cancela. Os dobrados alteram dois semitons.",
     "Acidente junto da nota vale até o fim do compasso; o da armadura vale para a música inteira.",
     "Enarmônicas: mesmo som, nomes diferentes, como Fá♯ e Sol♭. O nome certo depende da escala."
    ],
    "example": "No baixo, na 4ª corda: a casa 1 já é Fá, porque Mi-Fá é semitom; a casa 2 é Fá♯ ou Sol♭; a casa 3 é Sol. Na 3ª corda, a casa 1 é Lá♯ ou Si♭, a casa 2 é Si e a casa 3 já é Dó, porque Si-Dó também é semitom."
   },
   "a-intervalos": {
    "intro": "Intervalo é a distância entre duas notas. Saber nomear intervalos é o que permite descrever um acorde, entender por que uma melodia soa luminosa ou sombria e transpor uma ideia para outro tom sem errar. Nesta aula você aprende a dar o nome completo aos intervalos justos, maiores e menores, que formam a maior parte do que você toca no dia a dia.",
    "sections": [
     {
      "title": "Número: contar os nomes",
      "body": [
       "Todo intervalo tem um número e uma qualidade. O número sai da contagem dos nomes das notas, incluindo a primeira e a última. De Dó a Mi você conta Dó, Ré, Mi: três nomes, uma 3ª. De Ré a Lá: Ré, Mi, Fá, Sol, Lá, uma 5ª. Duas notas iguais formam um uníssono; de um Dó ao Dó seguinte, uma 8ª.",
       "Os acidentes não mudam o número. Dó-Mi, Dó-Mi♭ e Dó♯-Mi são todas 3ªs, porque as letras são as mesmas. É isso que diferencia intervalos que soam igual mas se escrevem de outro jeito.",
       "Quando as notas soam uma depois da outra, o intervalo é melódico. Quando soam juntas, como num acorde, é harmônico. A medida é a mesma nos dois casos."
      ]
     },
     {
      "title": "Qualidade: contar os semitons",
      "body": [
       "O número sozinho não basta: Dó-Mi e Dó-Mi♭ são 3ªs, mas soam diferente. A qualidade diz quantos semitons cabem no intervalo. De Dó a Mi há quatro semitons, uma 3ª maior. De Dó a Mi♭ há três, uma 3ª menor.",
       "Os intervalos se dividem em duas famílias. Uníssono, 4ª, 5ª e 8ª são justos: têm uma única forma padrão. 2ª, 3ª, 6ª e 7ª têm duas formas, maior e menor, e a menor tem um semitom a menos que a maior. A tabela resume as medidas; vale decorá-la.",
       "O valor de 6 semitons, entre a 4ª e a 5ª justas, é o trítono, assunto da próxima aula."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Intervalo",
        "Semitons",
        "Exemplo"
       ],
       "rows": [
        [
         "Uníssono",
         "0",
         "Dó-Dó"
        ],
        [
         "2ª menor",
         "1",
         "Dó-Ré♭"
        ],
        [
         "2ª maior",
         "2",
         "Dó-Ré"
        ],
        [
         "3ª menor",
         "3",
         "Dó-Mi♭"
        ],
        [
         "3ª maior",
         "4",
         "Dó-Mi"
        ],
        [
         "4ª justa",
         "5",
         "Dó-Fá"
        ],
        [
         "5ª justa",
         "7",
         "Dó-Sol"
        ],
        [
         "6ª menor",
         "8",
         "Dó-Lá♭"
        ],
        [
         "6ª maior",
         "9",
         "Dó-Lá"
        ],
        [
         "7ª menor",
         "10",
         "Dó-Si♭"
        ],
        [
         "7ª maior",
         "11",
         "Dó-Si"
        ],
        [
         "8ª justa",
         "12",
         "Dó-Dó"
        ]
       ],
       "caption": "Os intervalos simples e seus semitons, todos a partir de Dó."
      }
     },
     {
      "title": "O atalho da escala maior",
      "body": [
       "Existe um atalho poderoso: na escala maior, todos os intervalos que partem da tônica para cima são justos ou maiores. Em Dó maior, Dó-Ré é 2ª maior, Dó-Mi 3ª maior, Dó-Fá 4ª justa, Dó-Sol 5ª justa, Dó-Lá 6ª maior, Dó-Si 7ª maior e Dó-Dó 8ª justa.",
       "Então, para classificar um intervalo, imagine a escala maior da nota de baixo. Se a nota de cima pertence a ela, o intervalo é maior ou justo. Se a nota de cima está um semitom abaixo da nota da escala, numa 2ª, 3ª, 6ª ou 7ª, o intervalo é menor. Exemplo: Mi-Sol. A escala de Mi maior tem Sol♯; o Sol está um semitom abaixo, então Mi-Sol é 3ª menor."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "D4",
        "E4",
        "F4",
        "G4",
        "A4",
        "B4",
        "C5"
       ],
       "labels": [
        "Dó",
        "2ªM",
        "3ªM",
        "4ªJ",
        "5ªJ",
        "6ªM",
        "7ªM",
        "8ªJ"
       ],
       "caption": "Escala de Dó maior: cada nota forma com o Dó um intervalo justo ou maior."
      }
     },
     {
      "title": "Construindo intervalos passo a passo",
      "body": [
       "Para construir um intervalo a partir de uma nota, trabalhe sempre em duas etapas. Primeiro escolha a letra: para uma 6ª acima de Ré, conte seis nomes, Ré, Mi, Fá, Sol, Lá, Si, e a letra é Si. Depois ajuste o acidente para chegar ao número de semitons. A 6ª maior tem 9 semitons; de Ré a Si há 9, então Ré-Si é 6ª maior, e a 6ª menor é Ré-Si♭.",
       "Se você inverter essas etapas, o resultado sai errado. Três semitons acima de Dó dão a casa que pode se chamar Ré♯ ou Mi♭, mas só Mi♭ forma uma 3ª. Dó-Ré♯ é outro intervalo, com outro nome, mesmo soando igual.",
       "No braço, os semitons viram casas e a conta fica rápida: na mesma corda, basta contar as casas. Com o tempo você memoriza o desenho de cada intervalo entre cordas vizinhas, e a conta deixa de ser necessária."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 5,
         "fret": 0,
         "label": "1"
        },
        {
         "string": 5,
         "fret": 3,
         "label": "3m"
        },
        {
         "string": 5,
         "fret": 4,
         "label": "3M"
        },
        {
         "string": 5,
         "fret": 5,
         "label": "4J"
        },
        {
         "string": 5,
         "fret": 7,
         "label": "5J"
        },
        {
         "string": 3,
         "fret": 2,
         "label": "8J"
        }
       ],
       "caption": "Intervalos a partir do Lá da 5ª corda solta; o 8J é o Lá da 3ª corda, casa 2."
      }
     }
    ],
    "points": [
     "Número: conte os nomes das notas, incluindo as duas pontas. Qualidade: conte os semitons.",
     "Justos: uníssono (0), 4ª (5), 5ª (7) e 8ª (12 semitons).",
     "2ª, 3ª, 6ª e 7ª são maiores ou menores; a menor tem um semitom a menos.",
     "Na escala maior, todo intervalo da tônica para cima é justo ou maior.",
     "Construa primeiro a letra, depois o acidente. Dó-Mi♭ é 3ª; Dó-Ré♯ não é."
    ],
    "example": "No violão, a partir do Lá da 5ª corda solta: a casa 3 é Dó (3ª menor), a casa 4 é Dó♯ (3ª maior), a casa 5 é Ré (4ª justa), a casa 7 é Mi (5ª justa) e a casa 2 da 3ª corda é o Lá uma 8ª acima. No baixo, a partir da 3ª corda solta, a conta de casas é a mesma."
   },
   "a-aumdim": {
    "intro": "Os intervalos justos, maiores e menores cobrem quase tudo, mas não tudo. Quando um deles ganha ou perde um semitom sem mudar o nome das notas, ele vira aumentado ou diminuto. Esses intervalos são raros dentro da escala maior, mas aparecem justamente nos pontos de maior tensão. O mais famoso deles, o trítono, é o motor do acorde de dominante, e entender isso muda o jeito de compor progressões.",
    "sections": [
     {
      "title": "Aumentado e diminuto",
      "body": [
       "A regra parte das qualidades que você já conhece. Um intervalo justo ou maior que ganha mais um semitom vira aumentado. Um intervalo justo ou menor que perde um semitom vira diminuto. O número não muda, porque as letras continuam as mesmas; só o acidente se mexe.",
       "Exemplos com Dó embaixo: Dó-Sol é 5ª justa, com 7 semitons. Dó-Sol♯ tem 8 e é 5ª aumentada. Dó-Sol♭ tem 6 e é 5ª diminuta. Com a 3ª: Dó-Mi é maior, com 4 semitons, e Dó-Mi♯, com 5, é 3ª aumentada. Dó-Mi♭ é menor, com 3, e Dó♯-Mi♭, com 2, é 3ª diminuta.",
       "Repare na escada. Para 2ª, 3ª, 6ª e 7ª: diminuto, menor, maior, aumentado. Para uníssono, 4ª, 5ª e 8ª: diminuto, justo, aumentado. Um intervalo justo nunca vira maior ou menor."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "G4",
        "C4",
        "G#4",
        "C4",
        "Gb4"
       ],
       "labels": [
        "Dó",
        "5ªJ",
        "Dó",
        "5ªaum",
        "Dó",
        "5ªdim"
       ],
       "caption": "A mesma 5ª a partir de Dó: justa, aumentada e diminuta. A letra Sol não muda."
      }
     },
     {
      "title": "Mesmo som, nome diferente",
      "body": [
       "Como aumentados e diminutos podem ter o mesmo número de semitons que um intervalo comum, é fácil confundi-los no instrumento. Dó-Ré♯ é 2ª aumentada e Dó-Mi♭ é 3ª menor: os dois têm 3 semitons e soam igual. Dó-Sol♯, 5ª aumentada, e Dó-Lá♭, 6ª menor, têm 8 semitons.",
       "A diferença está na escrita e no papel que a nota cumpre. A 2ª aumentada aparece, por exemplo, na escala menor harmônica: em Lá menor harmônica, entre Fá e Sol♯. Ali o Sol♯ precisa ter esse nome porque é a sensível que sobe para Lá. Chamá-lo de Lá♭ quebraria a lógica da escala."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Intervalo",
        "Semitons",
        "Soa como"
       ],
       "rows": [
        [
         "3ª diminuta",
         "2",
         "2ª maior"
        ],
        [
         "2ª aumentada",
         "3",
         "3ª menor"
        ],
        [
         "4ª diminuta",
         "4",
         "3ª maior"
        ],
        [
         "4ª aumentada",
         "6",
         "5ª diminuta"
        ],
        [
         "5ª aumentada",
         "8",
         "6ª menor"
        ],
        [
         "7ª diminuta",
         "9",
         "6ª maior"
        ],
        [
         "6ª aumentada",
         "10",
         "7ª menor"
        ]
       ],
       "caption": "Aumentados e diminutos e os intervalos comuns com que eles soam igual."
      }
     },
     {
      "title": "O trítono",
      "body": [
       "O trítono é o intervalo de três tons inteiros, ou 6 semitons, exatamente metade da 8ª. Ele recebe dois nomes conforme a escrita: Fá-Si é 4ª aumentada e Si-Fá é 5ª diminuta. Como é metade da 8ª, ao trocar as notas de posição você obtém outro trítono, igualmente tenso.",
       "Na escala maior, o trítono aparece uma única vez: entre o IV e o VII grau. Em Dó maior, entre Fá e Si. Todos os outros pares de notas da escala formam intervalos justos, maiores ou menores.",
       "Por isso ele é tão importante na harmonia. O acorde G7 tem Sol, Si, Ré e Fá, e contém justamente o Si e o Fá de Dó maior. Essas duas notas puxam para as vizinhas: o Si sobe para Dó e o Fá desce para Mi. É esse movimento que faz o V7 pedir a resolução no I."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 6,
         "fret": 3,
         "label": "G"
        },
        {
         "string": 5,
         "fret": 2,
         "label": "B"
        },
        {
         "string": 4,
         "fret": 3,
         "label": "F"
        }
       ],
       "caption": "Sol, Si e Fá: o trítono Si-Fá dentro do G7."
      }
     },
     {
      "title": "Ouvindo e usando",
      "body": [
       "Para firmar o ouvido, toque um trítono e deixe soar. Depois mova as duas notas um semitom em direções opostas. No violão, o Si da casa 2 da 5ª corda sobe para a casa 3, Dó, e o Fá da casa 3 da 4ª corda desce para a casa 2, Mi. A tensão se desfaz na 3ª maior Dó-Mi.",
       "Ao compor, use aumentados e diminutos com intenção. A 5ª aumentada é o som do acorde C(#5), cheio de suspense. A 5ª diminuta está na tríade diminuta, como Bm(b5). A 7ª diminuta, Si-Lá♭, dá nome ao acorde B°, muito usado para ligar um acorde a outro."
      ]
     }
    ],
    "points": [
     "Justo ou maior mais um semitom = aumentado. Justo ou menor menos um semitom = diminuto.",
     "Um intervalo justo nunca vira maior ou menor: vai direto para aumentado ou diminuto.",
     "Trítono: 6 semitons. Fá-Si é 4ª aumentada; Si-Fá é 5ª diminuta.",
     "Na escala maior, o único trítono fica entre o IV e o VII grau.",
     "Intervalos enarmônicos soam igual, mas o nome segue a escrita: Dó-Ré♯ é 2ª aumentada, Dó-Mi♭ é 3ª menor."
    ],
    "example": "No baixo, toque Si na 3ª corda, casa 2, junto com Fá na 2ª corda, casa 3: é a 5ª diminuta Si-Fá. Depois leve o Si para a casa 3, Dó, e o Fá para a casa 2, Mi, e ouça a tensão se resolver numa 3ª maior."
   },
   "a-compostos": {
    "intro": "Até aqui os intervalos cabiam dentro de uma 8ª. Mas acordes e melodias espalham notas por mais de uma 8ª, e os números das tensões que você vê nas cifras, como 9, 11 e 13, vêm justamente dos intervalos compostos. Nesta aula você também aprende a inversão, que mostra que todo intervalo tem um par complementar dentro da 8ª. As duas ideias ajudam muito a montar acordes no violão e linhas de baixo.",
    "sections": [
     {
      "title": "O que é intervalo composto",
      "body": [
       "Intervalo simples é o que cabe dentro de uma 8ª. Composto é o que passa dela. A contagem de nomes continua a mesma: de Dó até o Ré da 8ª seguinte você conta Dó, Ré, Mi, Fá, Sol, Lá, Si, Dó, Ré, nove nomes, uma 9ª.",
       "O atalho é somar 7 ao intervalo simples. Soma-se 7, e não 8, porque a nota onde a 8ª termina já é contada como começo da próxima. Assim, a 2ª vira 9ª, a 3ª vira 10ª, a 4ª vira 11ª, a 5ª vira 12ª, a 6ª vira 13ª, e duas 8ªs formam uma 15ª. Para o caminho inverso, subtraia 7: uma 10ª é uma 3ª com uma 8ª a mais.",
       "A qualidade não muda. A 9ª maior tem a qualidade da 2ª maior, com 12 semitons a mais: 14 no total. A 10ª menor é uma 3ª menor uma 8ª acima, com 15 semitons."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "D5",
        "C4",
        "E5",
        "C4",
        "F5",
        "C4",
        "A5"
       ],
       "labels": [
        "Dó",
        "9ªM",
        "Dó",
        "10ªM",
        "Dó",
        "11ªJ",
        "Dó",
        "13ªM"
       ],
       "caption": "Intervalos compostos a partir do Dó central: 9ª, 10ª, 11ª e 13ª."
      }
     },
     {
      "title": "Compostos e tensões dos acordes",
      "body": [
       "Na cifra, os números acima de 7 são intervalos compostos contados a partir da fundamental do acorde. Em C7(9), a 9ª é o Ré. Em Dm7(11), a 11ª é o Sol. Em G7(13), a 13ª é o Mi. Eles se chamam 9, 11 e 13, e não 2, 4 e 6, porque soam como cor acima do acorde básico, que já ocupa fundamental, 3ª, 5ª e 7ª.",
       "Na prática, a nota pode estar em qualquer oitava do acorde. O nome composto avisa que ela é uma tensão somada a um acorde completo, e não uma nota que substitui a 3ª, como acontece no sus4. Para quem compõe, pensar em 9ª, 11ª e 13ª ajuda a escolher cores sem perder a base do acorde."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 5,
         "fret": 3,
         "label": "1"
        },
        {
         "string": 4,
         "fret": 2,
         "label": "3"
        },
        {
         "string": 3,
         "fret": 3,
         "label": "7"
        },
        {
         "string": 2,
         "fret": 3,
         "label": "9"
        },
        {
         "string": 1,
         "fret": 3,
         "label": "5"
        }
       ],
       "caption": "Um C7(9) no violão: a 9ª, Ré, fica na 2ª corda, casa 3."
      }
     },
     {
      "title": "Inversão de intervalos",
      "body": [
       "Inverter um intervalo é trocar a posição das duas notas: a de baixo sobe uma 8ª, ou a de cima desce uma 8ª. Dó-Mi, com Dó embaixo, vira Mi-Dó, com Mi embaixo. As notas são as mesmas; muda quem está no grave.",
       "Há duas regras. Os números somam 9: 2ª e 7ª, 3ª e 6ª, 4ª e 5ª, uníssono e 8ª se correspondem. E as qualidades se trocam: maior vira menor, menor vira maior, aumentado vira diminuto e diminuto vira aumentado. O justo continua justo.",
       "Assim, Dó-Mi, 3ª maior, vira Mi-Dó, 6ª menor. Dó-Sol, 5ª justa, vira Sol-Dó, 4ª justa. Fá-Si, 4ª aumentada, vira Si-Fá, 5ª diminuta."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "E4",
        "E4",
        "C5"
       ],
       "labels": [
        "Dó",
        "3ªM",
        "Mi",
        "6ªm"
       ],
       "caption": "Dó-Mi é 3ª maior; com o Dó levado uma 8ª acima, Mi-Dó vira 6ª menor."
      }
     },
     {
      "title": "A conta dos semitons",
      "body": [
       "Os semitons de um intervalo e de sua inversão somam 12, porque juntos completam a 8ª. A 3ª maior tem 4 semitons e a 6ª menor, 8. A 2ª menor tem 1 e a 7ª maior, 11. Isso serve de prova: se a soma não der 12, algo está errado.",
       "A inversão também é um atalho de cálculo. Para achar a 6ª maior abaixo de Sol, pense na 3ª menor acima de Sol, que é Si♭. O Si♭ uma 8ª abaixo está a uma 6ª maior do Sol. Calcular um intervalo grande pelo seu par pequeno costuma ser mais rápido."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Intervalo",
        "Semitons",
        "Inversão",
        "Semitons"
       ],
       "rows": [
        [
         "2ª menor",
         "1",
         "7ª maior",
         "11"
        ],
        [
         "2ª maior",
         "2",
         "7ª menor",
         "10"
        ],
        [
         "3ª menor",
         "3",
         "6ª maior",
         "9"
        ],
        [
         "3ª maior",
         "4",
         "6ª menor",
         "8"
        ],
        [
         "4ª justa",
         "5",
         "5ª justa",
         "7"
        ],
        [
         "4ª aumentada",
         "6",
         "5ª diminuta",
         "6"
        ]
       ],
       "caption": "Cada intervalo e sua inversão: os semitons sempre somam 12."
      }
     }
    ],
    "points": [
     "Composto = simples + 7: 9ª (2ª), 10ª (3ª), 11ª (4ª), 12ª (5ª), 13ª (6ª), 15ª (duas 8ªs).",
     "No intervalo composto, a qualidade é a mesma do simples correspondente.",
     "Inversão: os números somam 9 e os semitons somam 12.",
     "Na inversão, maior e menor se trocam, aumentado e diminuto se trocam, justo continua justo.",
     "9, 11 e 13 na cifra são intervalos compostos sobre a fundamental: as tensões do acorde."
    ],
    "example": "No violão, toque Dó na 5ª corda, casa 3, junto com Ré na 2ª corda, casa 3: é uma 9ª maior. Troque o Ré pelo Mi da 1ª corda solta e você tem uma 10ª maior. No baixo, toque o Lá da 3ª corda solta com o Dó da 1ª corda, casa 5: é uma 10ª menor."
   },
   "a-serie": {
    "intro": "Por que alguns intervalos soam calmos e outros pedem movimento? Parte da resposta está dentro de cada nota que você toca. Uma corda vibrando ou o ar dentro da flauta não produzem um som único, mas uma pilha de sons organizada numa ordem fixa, a série harmônica. Entender essa série explica o timbre dos instrumentos, os harmônicos do violão e a ideia de consonância e dissonância.",
    "sections": [
     {
      "title": "O som de uma nota",
      "body": [
       "Quando você toca a 5ª corda solta do violão, ela vibra inteira e produz o Lá que você reconhece. Ao mesmo tempo, vibra em duas metades, em três terços, em quatro quartos, e assim por diante. Cada uma dessas vibrações parciais gera um som mais agudo e mais fraco. O som principal se chama fundamental; os outros, harmônicos.",
       "Os harmônicos não aparecem como notas separadas: eles se fundem à fundamental e formam o timbre. Flauta, violão e baixo tocando o mesmo Lá soam diferentes porque cada um reforça harmônicos diferentes, com intensidades diferentes.",
       "As frequências dos harmônicos são múltiplos inteiros da fundamental: o dobro, o triplo, o quádruplo. Se a fundamental vibra 110 vezes por segundo, como o Lá da 5ª corda, os harmônicos vibram 220, 330, 440 e assim por diante."
      ]
     },
     {
      "title": "A ordem da série",
      "body": [
       "A série harmônica segue sempre a mesma sequência de intervalos, qualquer que seja a fundamental. Partindo de um Dó grave, os primeiros harmônicos são: Dó uma 8ª acima, Sol, Dó, Mi, Sol, um Si♭ e Dó de novo. Depois vêm Ré, Mi e notas cada vez mais próximas umas das outras.",
       "Repare nos intervalos entre harmônicos vizinhos: 8ª, 5ª justa, 4ª justa, 3ª maior, 3ª menor. Eles diminuem à medida que a série sobe. O 7º harmônico, o Si♭, soa um pouco mais baixo que o Si♭ do violão ou do teclado, que usam a afinação temperada, em que todos os semitons são iguais.",
       "Note também que os harmônicos 4, 5 e 6, Dó, Mi e Sol, formam uma tríade maior. A série guarda dentro de si o acorde mais usado da música ocidental."
      ],
      "figure": {
       "type": "staff",
       "clef": "fa",
       "notes": [
        "C2",
        "C3",
        "G3",
        "C4",
        "E4"
       ],
       "labels": [
        "1",
        "2",
        "3",
        "4",
        "5"
       ],
       "caption": "Os cinco primeiros sons da série sobre um Dó grave; o 1 é a fundamental."
      }
     },
     {
      "title": "Harmônicos no instrumento",
      "body": [
       "No violão você pode isolar os harmônicos. Encoste o dedo de leve na corda, sem apertar, bem em cima do traste da casa 12, e toque: soa a 8ª da corda solta, o 2º harmônico, porque a corda é forçada a vibrar em duas metades. Sobre o traste da casa 7 sai o 3º harmônico, uma 8ª mais uma 5ª acima. Sobre a casa 5, o 4º, duas 8ªs acima. Sobre a casa 4, o 5º, duas 8ªs mais uma 3ª maior.",
       "Na 6ª corda, Mi, isso dá Mi, Si, Mi e Sol♯. No baixo funciona do mesmo jeito, uma 8ª mais grave. Na flauta, o mecanismo é o sopro: com o dedilhado do Dó grave, aumentar a pressão do ar faz o som saltar para os harmônicos seguintes. É assim que a flauta alcança suas regiões mais agudas."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 6,
         "fret": 4,
         "label": "5"
        },
        {
         "string": 6,
         "fret": 5,
         "label": "4"
        },
        {
         "string": 6,
         "fret": 7,
         "label": "3"
        },
        {
         "string": 6,
         "fret": 12,
         "label": "2"
        }
       ],
       "caption": "Pontos de harmônico na 6ª corda; o número indica qual harmônico soa."
      }
     },
     {
      "title": "Consonância e dissonância",
      "body": [
       "Consonância é o intervalo que soa estável, como se a música pudesse parar ali. Dissonância é o intervalo que soa tenso e cria expectativa de movimento. A série ajuda a entender essa sensação: os intervalos que aparecem primeiro, entre harmônicos de números pequenos, se fundem com mais facilidade.",
       "A 8ª corresponde à razão 2 para 1, a 5ª justa a 3 para 2, a 4ª justa a 4 para 3. Junto com o uníssono, são as consonâncias perfeitas. A 3ª maior (5 para 4), a 3ª menor (6 para 5) e as 6ªs são as consonâncias imperfeitas: estáveis, mas com mais cor. 2ªs, 7ªs, o trítono e os intervalos aumentados e diminutos em geral são dissonâncias.",
       "A 4ª justa tem um caso especial. Na harmonia tradicional, quando ela se forma com a nota mais grave, é tratada como dissonância e pede resolução. Entre as vozes de cima, conta como consonância."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Intervalo",
        "Razão",
        "Classe"
       ],
       "rows": [
        [
         "Uníssono",
         "1:1",
         "Perfeita"
        ],
        [
         "8ª justa",
         "2:1",
         "Perfeita"
        ],
        [
         "5ª justa",
         "3:2",
         "Perfeita"
        ],
        [
         "4ª justa",
         "4:3",
         "Perfeita"
        ],
        [
         "3ª maior",
         "5:4",
         "Imperfeita"
        ],
        [
         "3ª menor",
         "6:5",
         "Imperfeita"
        ],
        [
         "6ª maior",
         "5:3",
         "Imperfeita"
        ],
        [
         "6ª menor",
         "8:5",
         "Imperfeita"
        ],
        [
         "2ªs e 7ªs",
         "várias",
         "Dissonância"
        ],
        [
         "Trítono",
         "várias",
         "Dissonância"
        ]
       ],
       "caption": "Quanto mais simples a razão, mais o intervalo tende a soar estável."
      }
     },
     {
      "title": "Dissonância não é erro",
      "body": [
       "Na música tonal, a dissonância é o que cria movimento. O V7 soa tenso por causa do trítono, e é essa tensão que dá sentido à chegada no I. Sem dissonâncias, a música fica parada; sem consonâncias, fica sem lugar para descansar.",
       "A fronteira também muda com o estilo. Na bossa nova e no jazz, 7ªs e 9ªs soam como cor, sem exigir resolução. No rock, a 5ª justa sem a 3ª virou o power chord, uma consonância perfeita usada como acorde. Ao compor, pense em dosar: onde você quer tensão e onde quer repouso."
      ]
     }
    ],
    "points": [
     "Cada nota é uma fundamental somada a harmônicos; a proporção entre eles define o timbre.",
     "Série sobre Dó: Dó, Dó, Sol, Dó, Mi, Sol, Si♭, Dó. Intervalos: 8ª, 5ª, 4ª, 3ª maior, 3ª menor.",
     "Harmônicos naturais no violão: casa 12 (2º), casa 7 (3º), casa 5 (4º), casa 4 (5º).",
     "Consonâncias perfeitas: uníssono, 8ª, 5ª e 4ª justas. Imperfeitas: 3ªs e 6ªs.",
     "Dissonâncias: 2ªs, 7ªs, trítono, aumentados e diminutos. Elas criam movimento e pedem resolução."
    ],
    "example": "Na 5ª corda do violão, toque os harmônicos sobre as casas 12, 7, 5 e 4: soam Lá, Mi, Lá e Dó♯, os harmônicos 2 a 5 da corda solta. No baixo, faça o mesmo na 4ª corda: Mi, Si, Mi e Sol♯."
   },
   "a-escalas-maiores": {
    "intro": "A escala maior é a régua de quase toda a teoria tonal. Os nomes dos graus, os acordes do campo harmônico e as armaduras de clave saem dela. Nesta aula você vai ver a fórmula da escala maior, o nome de cada grau e como a armadura resume os acidentes de cada tom. Para quem compõe, isso é o mapa que diz quais notas pertencem a uma música e quais trazem cor de fora.",
    "sections": [
     {
      "title": "A fórmula da escala maior",
      "body": [
       "Escala é uma sequência de notas em ordem, dentro de uma 8ª. A escala maior tem sete notas diferentes e segue sempre a mesma fórmula de distâncias: tom, tom, semitom, tom, tom, tom, semitom. Os dois semitons ficam entre o III e o IV grau e entre o VII grau e a tônica.",
       "Dó maior é a única escala maior feita só de notas naturais, porque os semitons naturais, Mi-Fá e Si-Dó, caem exatamente nos lugares certos. Toque Dó, Ré, Mi, Fá, Sol, Lá, Si, Dó e você terá a fórmula pronta.",
       "Uma regra de escrita vale para toda escala maior: cada letra aparece uma única vez, em ordem. Por isso a escala usa Fá♯, e não Sol♭, quando precisa de um Sol logo depois."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "D4",
        "E4",
        "F4",
        "G4",
        "A4",
        "B4",
        "C5"
       ],
       "labels": [
        "I",
        "II",
        "III",
        "IV",
        "V",
        "VI",
        "VII",
        "I"
       ],
       "caption": "Dó maior: os semitons ficam entre III e IV e entre VII e I."
      }
     },
     {
      "title": "Os nomes dos graus",
      "body": [
       "Cada posição da escala é um grau, numerado em romanos. Além do número, cada grau tem um nome ligado à sua função. O I é a tônica, o centro, a nota de repouso. O V é a dominante, a nota de maior peso depois da tônica, uma 5ª acima dela. O IV é a subdominante, uma 5ª abaixo da tônica.",
       "O III é a mediante, a meio caminho entre tônica e dominante. O VI é a superdominante, logo acima da dominante. O II é a supertônica, logo acima da tônica. E o VII é a sensível, a um semitom da tônica: ela dá a sensação de que a melodia quer subir e chegar ao I."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Grau",
        "Nome",
        "Em Dó",
        "Em Sol"
       ],
       "rows": [
        [
         "I",
         "Tônica",
         "Dó",
         "Sol"
        ],
        [
         "II",
         "Supertônica",
         "Ré",
         "Lá"
        ],
        [
         "III",
         "Mediante",
         "Mi",
         "Si"
        ],
        [
         "IV",
         "Subdominante",
         "Fá",
         "Dó"
        ],
        [
         "V",
         "Dominante",
         "Sol",
         "Ré"
        ],
        [
         "VI",
         "Superdominante",
         "Lá",
         "Mi"
        ],
        [
         "VII",
         "Sensível",
         "Si",
         "Fá♯"
        ]
       ],
       "caption": "Os sete graus, seus nomes e as notas em Dó maior e Sol maior."
      }
     },
     {
      "title": "Construindo outras escalas",
      "body": [
       "Para montar a escala maior de qualquer nota, escreva as sete letras em ordem a partir dela e ajuste os acidentes para cumprir a fórmula. Em Sol: Sol, Lá, Si, Dó, Ré, Mi, Fá, Sol. De Mi a Fá há só um semitom, mas a fórmula pede um tom entre o VI e o VII. E de Fá a Sol há um tom, onde a fórmula pede semitom. A solução é Fá♯: Sol maior tem um sustenido.",
       "Em Fá: Fá, Sol, Lá, Si, Dó, Ré, Mi, Fá. De Lá a Si há um tom, mas a fórmula pede semitom entre o III e o IV. A solução é Si♭: Fá maior tem um bemol.",
       "Repare no padrão: Sol está uma 5ª acima de Dó e ganha um sustenido. Fá está uma 5ª abaixo e ganha um bemol. Seguindo em 5ªs, cada tom novo acrescenta um acidente."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 6,
         "fret": 3,
         "label": "1"
        },
        {
         "string": 6,
         "fret": 5,
         "label": "2"
        },
        {
         "string": 5,
         "fret": 2,
         "label": "3"
        },
        {
         "string": 5,
         "fret": 3,
         "label": "4"
        },
        {
         "string": 5,
         "fret": 5,
         "label": "5"
        },
        {
         "string": 4,
         "fret": 2,
         "label": "6"
        },
        {
         "string": 4,
         "fret": 4,
         "label": "7"
        },
        {
         "string": 4,
         "fret": 5,
         "label": "8"
        }
       ],
       "caption": "Sol maior a partir da 6ª corda, casa 3; o 7, Fá♯, é a sensível."
      }
     },
     {
      "title": "Armadura de clave",
      "body": [
       "Escrever o acidente em cada nota seria cansativo. Por isso os acidentes do tom vão para o começo de cada pauta, logo depois da clave: é a armadura. Ela vale para todas as notas com aquele nome, em qualquer oitava, durante toda a música, até que outra armadura apareça.",
       "Os sustenidos entram sempre na mesma ordem: Fá, Dó, Sol, Ré, Lá, Mi, Si. Os bemóis, na ordem inversa: Si, Mi, Lá, Ré, Sol, Dó, Fá. Um tom com três sustenidos tem os três primeiros da lista, Fá♯, Dó♯ e Sol♯.",
       "Dois atalhos ajudam a ler o tom pela armadura. Com sustenidos, a tônica está um semitom acima do último sustenido: com Fá♯, Dó♯ e Sol♯, a tônica é Lá. Com bemóis, a tônica é o penúltimo bemol: com Si♭, Mi♭ e Lá♭, a tônica é Mi♭. Fá maior, com um bemol só, você memoriza.",
       "No fim das listas os tons se encontram por enarmonia: Si maior, com 5 sustenidos, soa como Dó♭ maior, com 7 bemóis; Fá♯ maior soa como Sol♭ maior; Dó♯ maior soa como Ré♭ maior."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Nº",
        "Tom com ♯",
        "Último ♯",
        "Tom com ♭",
        "Último ♭"
       ],
       "rows": [
        [
         "1",
         "Sol",
         "Fá♯",
         "Fá",
         "Si♭"
        ],
        [
         "2",
         "Ré",
         "Dó♯",
         "Si♭",
         "Mi♭"
        ],
        [
         "3",
         "Lá",
         "Sol♯",
         "Mi♭",
         "Lá♭"
        ],
        [
         "4",
         "Mi",
         "Ré♯",
         "Lá♭",
         "Ré♭"
        ],
        [
         "5",
         "Si",
         "Lá♯",
         "Ré♭",
         "Sol♭"
        ],
        [
         "6",
         "Fá♯",
         "Mi♯",
         "Sol♭",
         "Dó♭"
        ],
        [
         "7",
         "Dó♯",
         "Si♯",
         "Dó♭",
         "Fá♭"
        ]
       ],
       "caption": "Tons maiores por número de acidentes, com o acidente que cada um acrescenta."
      }
     }
    ],
    "points": [
     "Fórmula da escala maior: T T S T T T S. Semitons entre III-IV e VII-I.",
     "Graus: tônica, supertônica, mediante, subdominante, dominante, superdominante e sensível.",
     "Ordem dos sustenidos: Fá, Dó, Sol, Ré, Lá, Mi, Si. Ordem dos bemóis: a inversa.",
     "Com sustenidos, a tônica fica um semitom acima do último sustenido. Com bemóis, é o penúltimo bemol.",
     "Subindo uma 5ª, o tom ganha um sustenido; descendo uma 5ª, ganha um bemol."
    ],
    "example": "No violão, toque Sol maior a partir da 6ª corda, casa 3: Sol (6ª corda, casa 3), Lá (casa 5), Si (5ª corda, casa 2), Dó (casa 3), Ré (casa 5), Mi (4ª corda, casa 2), Fá♯ (casa 4) e Sol (casa 5). No baixo, o mesmo desenho funciona nas cordas 4, 3 e 2."
   },
   "a-menores": {
    "intro": "O modo menor é a outra metade do sistema tonal. Ele soa mais sombrio, mais introspectivo, e aparece no rock, no samba-canção, na música erudita e em quase toda trilha sonora. Diferente do maior, que tem uma única forma, o menor tem três: natural, harmônica e melódica. Elas só diferem no 6º e no 7º grau, mas essa pequena diferença muda o caráter da melodia e os acordes disponíveis. Para quem compõe, saber qual forma usar em cada momento é o que faz uma música em tom menor soar convincente.",
    "sections": [
     {
      "title": "A menor natural",
      "body": [
       "A escala menor natural segue a fórmula tom, semitom, tom, tom, semitom, tom, tom. Partindo do Lá, ela usa só as notas naturais: Lá, Si, Dó, Ré, Mi, Fá, Sol, Lá. Os semitons ficam entre o II e o III grau (Si-Dó) e entre o V e o VI (Mi-Fá).",
       "O que define o modo menor é a 3ª menor entre a tônica e o III grau: de Lá a Dó há um tom e meio. Na escala maior essa distância é de dois tons. A 6ª e a 7ª também são menores na forma natural, e isso reforça a cor escura.",
       "O ponto fraco da forma natural está no VII grau. O Sol fica a um tom do Lá, longe demais para puxar a melodia para a tônica. A resolução Sol-Lá soa mais modal que tonal, sem aquela sensação de chegada que o Si-Dó dá em Dó maior."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "A4",
        "B4",
        "C5",
        "D5",
        "E5",
        "F5",
        "G5",
        "A5"
       ],
       "labels": [
        "I",
        "II",
        "III",
        "IV",
        "V",
        "VI",
        "VII",
        "VIII"
       ],
       "caption": "Lá menor natural: só notas naturais, semitons em II-III e V-VI."
      }
     },
     {
      "title": "A menor harmônica e a sensível",
      "body": [
       "Para criar uma nota que puxe para a tônica, a forma harmônica eleva o VII grau em um semitom. Em Lá menor, o Sol vira Sol♯, e a escala fica Lá, Si, Dó, Ré, Mi, Fá, Sol♯, Lá. O Sol♯ está a um semitom do Lá: é a sensível, a nota que pede resolução.",
       "O nome harmônica vem dos acordes. Com o Sol♯, o acorde do V grau passa de Em para E (Mi, Sol♯, Si), e a tétrade vira E7. A dominante maior é o que dá força às cadências no tom menor. O VII grau também muda e vira G#°, um diminuto com 7ª diminuta.",
       "O efeito colateral é um salto de 2ª aumentada entre o VI e o VII grau: de Fá a Sol♯ há um tom e meio. Esse intervalo tem um sabor marcante, associado à música do Leste Europeu, ao flamenco e ao rock neoclássico."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "A4",
        "B4",
        "C5",
        "D5",
        "E5",
        "F5",
        "G#5",
        "A5"
       ],
       "labels": [
        "I",
        "II",
        "III",
        "IV",
        "V",
        "VI",
        "VII♯",
        "VIII"
       ],
       "caption": "Lá menor harmônica: o Sol♯ é a sensível. Entre Fá e Sol♯ há uma 2ª aumentada."
      }
     },
     {
      "title": "A menor melódica",
      "body": [
       "A forma melódica resolve o salto da harmônica elevando também o VI grau. Em Lá menor: Lá, Si, Dó, Ré, Mi, Fá♯, Sol♯, Lá. A subida fica lisa, só com tons e semitons, e a sensível continua lá.",
       "Repare que, da tônica até o V grau, ela é igual à menor natural. Daí em diante, ela se parece com Lá maior. A única nota que a separa de Lá maior é o Dó, a 3ª menor.",
       "Na teoria tradicional, a melódica sobe com o VI e o VII elevados e desce como a natural, porque na descida não há sensível para resolver. Na música popular e no jazz, ela costuma ser usada igual nos dois sentidos, e muitos acordes com tensões vêm dela."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Forma",
        "VI",
        "VII",
        "Fórmula"
       ],
       "rows": [
        [
         "Natural",
         "Fá",
         "Sol",
         "T S T T S T T"
        ],
        [
         "Harmônica",
         "Fá",
         "Sol♯",
         "T S T T S 2ªaum S"
        ],
        [
         "Melódica",
         "Fá♯",
         "Sol♯",
         "T S T T T T S"
        ]
       ],
       "caption": "As três formas de Lá menor só diferem no VI e no VII grau."
      }
     },
     {
      "title": "Relativos e homônimos",
      "body": [
       "Lá menor natural e Dó maior têm exatamente as mesmas notas e a mesma armadura, sem acidentes. Tons assim são relativos. Para achar o relativo menor de um tom maior, desça uma 3ª menor: Sol maior e Mi menor (um sustenido), Fá maior e Ré menor (um bemol), Mi♭ maior e Dó menor (três bemóis).",
       "Homônimos têm a mesma tônica e armaduras diferentes. Dó maior não tem acidentes; Dó menor tem três bemóis (Si♭, Mi♭, Lá♭). Trocar um tom pelo homônimo é um recurso forte de composição: a tônica continua a mesma, mas a luz da música muda.",
       "Os sustenidos da forma harmônica e da melódica nunca entram na armadura. Eles aparecem como acidentes ao longo da música, e por isso a armadura de um tom menor sempre coincide com a do relativo maior."
      ]
     },
     {
      "title": "No braço",
      "body": [
       "No violão, a partir da casa 5 da 6ª corda, você toca Lá menor sem mudar de posição. Na forma natural, a 4ª corda dá o Sol na casa 5. Para a harmônica, troque pelo Sol♯ na casa 6 e ouça a escala ganhar tensão logo antes do Lá da casa 7."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 6,
         "fret": 5,
         "label": "A"
        },
        {
         "string": 6,
         "fret": 7,
         "label": "B"
        },
        {
         "string": 6,
         "fret": 8,
         "label": "C"
        },
        {
         "string": 5,
         "fret": 5,
         "label": "D"
        },
        {
         "string": 5,
         "fret": 7,
         "label": "E"
        },
        {
         "string": 5,
         "fret": 8,
         "label": "F"
        },
        {
         "string": 4,
         "fret": 6,
         "label": "G#"
        },
        {
         "string": 4,
         "fret": 7,
         "label": "A"
        }
       ],
       "caption": "Lá menor harmônica na casa 5: o Sol♯ da 4ª corda, casa 6, é a sensível."
      }
     }
    ],
    "points": [
     "Natural: T S T T S T T. Em Lá: Lá, Si, Dó, Ré, Mi, Fá, Sol.",
     "Harmônica: VII elevado, que vira sensível. Cria a dominante maior (E7 em Lá menor) e uma 2ª aumentada entre VI e VII.",
     "Melódica: VI e VII elevados na subida. Tradicionalmente desce como a natural.",
     "Relativos: mesma armadura, tônicas a uma 3ª menor de distância, como Dó maior e Lá menor.",
     "Homônimos: mesma tônica e armaduras diferentes, como Dó maior e Dó menor (três bemóis)."
    ],
    "example": "No violão, toque Mi menor natural a partir da 6ª corda solta, usando as cordas soltas por onde a escala passa. Depois troque o Ré da 4ª corda solta pelo Ré♯ da casa 1 e ouça a sensível aparecer. No baixo, faça o mesmo: Mi solto na 4ª corda e, na 3ª corda, troque o Ré da casa 5 pelo Ré♯ da casa 6."
   },
   "a-maior-harm": {
    "intro": "A escala maior também ganha formas alteradas, como a menor. A diferença é que aqui o movimento vai no sentido contrário: em vez de elevar graus, abaixam-se o VI e, em certos casos, o VII. O resultado é um tom maior com sombras do menor. Essas formas explicam por que acordes como Fm aparecem com tanta naturalidade em músicas em Dó maior, e dão a quem compõe um jeito de escurecer uma passagem sem perder a tônica maior.",
    "sections": [
     {
      "title": "A maior harmônica",
      "body": [
       "A escala maior harmônica é a maior natural com o VI grau abaixado. Em Dó: Dó, Ré, Mi, Fá, Sol, Lá♭, Si, Dó. A fórmula fica tom, tom, semitom, tom, semitom, 2ª aumentada, semitom.",
       "A 3ª continua maior (Dó-Mi), então o tom segue maior. A sensível Si também continua. O que muda é o Lá♭, que fica a um semitom do Sol e puxa para baixo, em direção ao V grau. É um movimento muito expressivo, que soa melancólico mesmo num contexto alegre."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "D4",
        "E4",
        "F4",
        "G4",
        "Ab4",
        "B4",
        "C5"
       ],
       "labels": [
        "I",
        "II",
        "III",
        "IV",
        "V",
        "VI♭",
        "VII",
        "VIII"
       ],
       "caption": "Dó maior harmônica: igual à maior natural, só com o Lá♭ no VI grau."
      }
     },
     {
      "title": "A 2ª aumentada de novo",
      "body": [
       "Entre o Lá♭ e o Si há um tom e meio, uma 2ª aumentada. É o mesmo salto da menor harmônica, só que agora entre o VI e o VII de um tom maior. No teclado, dá para ver que entre as duas teclas ficam duas teclas puladas, o Lá e o Si♭.",
       "Ao compor uma melodia com essa escala, você pode explorar o salto como cor, ou evitá-lo caminhando de Lá♭ para Sol e de Si para Dó, cada nota indo para a vizinha mais próxima. As duas escolhas são válidas; a segunda soa mais suave."
      ],
      "figure": {
       "type": "keyboard",
       "notes": [
        "G4",
        "Ab4",
        "B4",
        "C5"
       ],
       "labels": [
        "V",
        "VI♭",
        "VII",
        "I"
       ],
       "caption": "De Lá♭ a Si: uma 2ª aumentada, cercada por dois semitons."
      }
     },
     {
      "title": "Os acordes que ela traz",
      "body": [
       "O Lá♭ altera todos os acordes do campo harmônico de Dó maior que contêm o Lá; três deles são os mais usados. O IV grau, que era F, vira Fm (Fá, Lá♭, Dó). O II grau, que era Dm7, vira Dm7(b5) (Ré, Fá, Lá♭, Dó). E o VII grau, que era Bm7(b5), vira B° (Si, Ré, Fá, Lá♭), o diminuto com 7ª diminuta.",
       "Esses acordes são todos do tom de Dó menor, o homônimo. Por isso a maior harmônica é a explicação teórica de um recurso que você vai ouvir o tempo todo: a progressão C, F, Fm, C, em que o Lá passa a Lá♭ e volta ao Sol. O Fm funciona como uma subdominante mais escura.",
       "O B° tem uma vantagem extra: ele contém o trítono Si-Fá e também o Lá♭, e resolve em C com muita força. Já o G7 pode ganhar a 9ª menor (Lá♭) e virar G7(b9), outra dominante tirada dessa escala."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Grau",
        "Maior natural",
        "Maior harmônica"
       ],
       "rows": [
        [
         "II",
         "Dm7",
         "Dm7(b5)"
        ],
        [
         "IV",
         "F7M",
         "Fm(7M)"
        ],
        [
         "V",
         "G7",
         "G7(b9)"
        ],
        [
         "VII",
         "Bm7(b5)",
         "B°"
        ]
       ],
       "caption": "Em Dó maior, o Lá♭ transforma os acordes que contêm o VI grau; no V, ele entra como 9ª menor."
      }
     },
     {
      "title": "A maior melódica",
      "body": [
       "A forma melódica do modo maior sobe igual à maior natural e desce com o VII e o VI abaixados. Em Dó, a subida é Dó, Ré, Mi, Fá, Sol, Lá, Si, Dó, e a descida é Dó, Si♭, Lá♭, Sol, Fá, Mi, Ré, Dó.",
       "A lógica é o espelho da menor melódica. Subindo, a sensível Si é útil, porque leva ao Dó. Descendo, não há para onde o Si resolver, e o Si♭ e o Lá♭ deixam a linha mais escura e fluida. Mesmo assim a 3ª continua maior, e o acorde de tônica também.",
       "Para compor, pense nessas formas como tintas. Uma melodia maior pode descer por Si♭ e Lá♭ num final de frase e voltar ao Mi natural logo depois, sem que a música mude de tom. Acordes como Ab e Bb, também comuns nesse contexto, vêm do tom menor homônimo completo."
      ]
     }
    ],
    "points": [
     "Maior harmônica: VI grau abaixado. Fórmula T T S T S, 2ª aumentada, S.",
     "Em Dó: Dó, Ré, Mi, Fá, Sol, Lá♭, Si. A sensível continua e o VI fica a um semitom do V.",
     "Ela traz para o tom maior o Fm no IV, o Dm7(b5) no II e o B° no VII.",
     "Maior melódica: sobe como a natural e desce com VII e VI abaixados (Si♭ e Lá♭, em Dó).",
     "Essas formas explicam acordes do homônimo menor dentro do tom maior, um recurso clássico de cor melancólica."
    ],
    "example": "No violão, a partir do Dó da 5ª corda, casa 3, suba Dó maior natural e desça na forma melódica: Dó (2ª corda, casa 1), Si♭ (3ª corda, casa 3), Lá♭ (3ª corda, casa 1), Sol (3ª corda solta), Fá (4ª corda, casa 3), Mi (4ª corda, casa 2), Ré (4ª corda solta) e Dó (5ª corda, casa 3). Depois toque C, F, Fm, C e ouça o Lá virar Lá♭."
   },
   "a-vizinhos": {
    "intro": "Pouca música fica num tom só do começo ao fim. Mudar de tom renova o interesse, cria contraste entre partes e dá sensação de viagem. Mas nem toda mudança soa igual: alguns tons ficam tão perto do tom de partida que a passagem quase não se percebe, e outros causam um choque. Esta aula mostra quais são os tons próximos, chamados vizinhos, e como fazer a transição entre eles, a modulação, de um jeito que soe natural.",
    "sections": [
     {
      "title": "O que são tons vizinhos",
      "body": [
       "Tons vizinhos são aqueles cuja armadura é igual à do tom principal ou difere dele por um único acidente. Como dividem seis das sete notas, a passagem entre eles soa suave.",
       "Todo tom tem cinco vizinhos: o relativo, o tom da dominante (uma 5ª justa acima), o tom da subdominante (uma 4ª justa acima, ou 5ª abaixo) e os relativos desses dois. Para Dó maior, isso dá Lá menor, Sol maior, Mi menor, Fá maior e Ré menor.",
       "Para um tom menor a lógica é a mesma. Os vizinhos de Lá menor são Dó maior (relativo), Mi menor (dominante), Sol maior (relativo de Mi menor), Ré menor (subdominante) e Fá maior (relativo de Ré menor). É o mesmo grupo de Dó maior, visto a partir do relativo."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Relação",
        "Tom",
        "Armadura"
       ],
       "rows": [
        [
         "Principal",
         "Dó maior",
         "nenhum"
        ],
        [
         "Relativo",
         "Lá menor",
         "nenhum"
        ],
        [
         "Dominante",
         "Sol maior",
         "Fá♯"
        ],
        [
         "Rel. da dominante",
         "Mi menor",
         "Fá♯"
        ],
        [
         "Subdominante",
         "Fá maior",
         "Si♭"
        ],
        [
         "Rel. da subdominante",
         "Ré menor",
         "Si♭"
        ]
       ],
       "caption": "Dó maior e seus cinco vizinhos: no máximo um acidente de diferença."
      }
     },
     {
      "title": "O atalho do campo harmônico",
      "body": [
       "Há um jeito rápido de achar os vizinhos: olhe os acordes maiores e menores do campo harmônico. Em Dó maior, eles são Dm, Em, F, G e Am, nos graus IIm, IIIm, IV, V e VIm. Cada um desses acordes é a tônica de um tom vizinho.",
       "O VII grau, Bm(b5), fica de fora, porque um acorde com 5ª diminuta não pode ser tônica. No tom menor o atalho também funciona: em Lá menor, os acordes C, Dm, Em, F e G apontam para os cinco vizinhos.",
       "Os tons que não são vizinhos se chamam afastados. Ir de Dó maior para Mi maior, por exemplo, troca quatro notas de uma vez e soa como uma mudança de cenário."
      ]
     },
     {
      "title": "Modulação",
      "body": [
       "Modular é trocar o centro tonal: a música passa a repousar numa nova tônica. Para o ouvido aceitar o novo tom, ele precisa ser confirmado, e quem faz isso é a dominante do novo tom, porque ela traz a nova sensível. Para ir de Dó para Sol, o D7 traz o Fá♯, que puxa para o Sol.",
       "Uma modulação costuma ter três etapas. Primeiro, um acorde comum aos dois tons prepara a mudança. Depois, a dominante do novo tom introduz a nota nova. Por fim, uma cadência no novo tom firma o repouso.",
       "Quando a ida ao novo tom é breve e a música volta logo ao tom original, muitos chamam isso de tonicização: o acorde ganha destaque de tônica por um instante, mas o tom principal não muda de verdade."
      ]
     },
     {
      "title": "O acorde pivô",
      "body": [
       "O acorde pivô é um acorde que pertence aos dois tons e muda de função no meio do caminho. Entre Dó maior e Sol maior há quatro tríades em comum: C, Em, G e Am. O Am, por exemplo, é VIm em Dó e IIm em Sol.",
       "Na progressão C, Am, D7, G, você ouve o Am primeiro como parte de Dó. Quando o D7 chega, o ouvido reinterpreta o Am como IIm de Sol, e a sequência Am, D7, G soa como um IIm, V7, I no novo tom.",
       "Ao compor, escolha um pivô que soe natural nos dois tons e coloque a nova dominante logo depois. Se você ouvir uma alteração nova que se firma, como o Fá♯ numa música em Dó, é sinal de que houve modulação."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Acorde",
        "Em Dó maior",
        "Em Sol maior"
       ],
       "rows": [
        [
         "C",
         "I",
         "IV"
        ],
        [
         "Em",
         "IIIm",
         "VIm"
        ],
        [
         "G",
         "V",
         "I"
        ],
        [
         "Am",
         "VIm",
         "IIm"
        ]
       ],
       "caption": "Tríades comuns a Dó maior e Sol maior: todas servem de pivô."
      }
     }
    ],
    "points": [
     "Tons vizinhos têm armadura igual ou com um só acidente de diferença. Todo tom tem cinco.",
     "Vizinhos de Dó maior: Lá menor, Sol maior, Mi menor, Fá maior e Ré menor.",
     "Atalho: os acordes IIm, IIIm, IV, V e VIm do campo harmônico são as tônicas dos vizinhos.",
     "Modular é trocar o centro tonal. A dominante do novo tom confirma a mudança com a nova sensível.",
     "Acorde pivô pertence aos dois tons: Am é VIm em Dó maior e IIm em Sol maior."
    ],
    "example": "No violão, toque C, Am, D7 e G, e repare no Fá♯ do D7 (1ª corda, casa 2). Depois volte com G7 e C: o Fá natural do G7 (1ª corda, casa 1) devolve a música a Dó maior."
   },
   "a-transporte": {
    "intro": "Transportar é passar uma música para outro tom sem mudar nada da sua estrutura. Melodia, acordes e baixo sobem ou descem a mesma distância, e a música continua igual, só mais aguda ou mais grave. É uma habilidade do dia a dia: serve para encaixar uma melodia na extensão da flauta, para tocar com alguém que prefere outro tom, para facilitar uma digitação no violão ou, na composição, para testar em que região uma ideia soa melhor.",
    "sections": [
     {
      "title": "O princípio: manter os intervalos",
      "body": [
       "Uma música é, no fundo, um conjunto de distâncias entre notas. Se todas as notas andam a mesma distância, essas relações se mantêm, e o ouvido reconhece a mesma música. Esse deslocamento comum é o intervalo de transporte.",
       "Para levar de Dó maior para Ré maior, o intervalo é uma 2ª maior acima. Cada nota sobe uma letra e um tom: Dó vira Ré, Mi vira Fá♯, Sol vira Lá. Para levar de Dó para Lá maior, você pode subir uma 6ª maior ou descer uma 3ª menor. As notas são as mesmas; muda só a oitava.",
       "Respeitar a letra é importante. Na 2ª maior acima, todo Mi vira Fá♯, nunca Sol♭, porque o intervalo precisa ser uma 2ª, uma letra de distância."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "E4",
        "G4",
        "F#4",
        "G4",
        "A4",
        "G4"
       ],
       "caption": "Trecho original em Dó maior, com um Fá♯ de passagem."
      }
     },
     {
      "title": "Transportando a melodia",
      "body": [
       "Agora o mesmo trecho uma 2ª maior acima, em Ré maior. A armadura muda para dois sustenidos, Fá♯ e Dó♯, e cada nota sobe um tom.",
       "Atenção ao acidente de passagem. No original, o Fá♯ é um semitom acima do Fá natural do tom. No transporte, ele vira Sol♯, que está um semitom acima do Sol natural de Ré maior. Transporte os acidentes pelo intervalo, nunca copiando o nome da nota: um sustenido no original pode virar natural, sustenido ou dobrado sustenido, dependendo do tom de chegada."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "D4",
        "F#4",
        "A4",
        "G#4",
        "A4",
        "B4",
        "A4"
       ],
       "caption": "O mesmo trecho em Ré maior: o Fá♯ de passagem virou Sol♯."
      }
     },
     {
      "title": "Transportando acordes por graus",
      "body": [
       "Para acordes, o jeito mais seguro é pensar em graus. Em Dó maior, C, Am, Dm, G7 é I, VIm, IIm, V7. Em qualquer outro tom maior, basta montar os mesmos graus. Em Ré: D, Bm, Em, A7. Em Sol: G, Em, Am, D7.",
       "Pensar em graus tem um benefício extra para quem compõe: você passa a ver a progressão como uma função, e não como uma lista de cifras. Uma ideia escrita em Dó pode ser testada em vários tons em minutos, e você escolhe o que soa melhor no instrumento."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Grau",
        "Dó",
        "Ré",
        "Sol"
       ],
       "rows": [
        [
         "I",
         "C",
         "D",
         "G"
        ],
        [
         "IIm",
         "Dm",
         "Em",
         "Am"
        ],
        [
         "IIIm",
         "Em",
         "F#m",
         "Bm"
        ],
        [
         "IV",
         "F",
         "G",
         "C"
        ],
        [
         "V7",
         "G7",
         "A7",
         "D7"
        ],
        [
         "VIm",
         "Am",
         "Bm",
         "Em"
        ]
       ],
       "caption": "Os mesmos graus em três tons maiores."
      }
     },
     {
      "title": "Escolhendo o tom de chegada",
      "body": [
       "Antes de transportar, confira a extensão. Uma melodia que sobe muito pode passar do limite confortável da flauta ou exigir posições difíceis no violão. Às vezes vale transportar uma 5ª abaixo em vez de uma 4ª acima: o tom de chegada é o mesmo, só a oitava muda.",
       "Quando dois tons soam iguais, como Ré♭ maior e Dó♯ maior, prefira o de armadura mais simples. Ré♭ tem cinco bemóis; Dó♯ tem sete sustenidos. O som é o mesmo, a leitura não."
      ]
     },
     {
      "title": "Transporte no instrumento",
      "body": [
       "No violão, o capotraste faz um transporte mecânico: cada casa sobe tudo um semitom. Com ele na casa 2, as formas de C, Am, Dm e G soam como D, Bm, Em e A.",
       "Alguns instrumentos são transpositores: leem uma nota e soam outra. O clarinete em Si♭ soa uma 2ª maior abaixo do escrito, e o saxofone alto, uma 6ª maior abaixo. Violão e baixo soam uma 8ª abaixo da escrita. A flauta transversal comum soa como está escrito, o que facilita tocar a partir de uma cifra ou partitura de piano."
      ]
     }
    ],
    "points": [
     "Transportar é mudar o tom mantendo todos os intervalos. Tudo anda a mesma distância.",
     "Respeite a letra: numa 2ª maior acima, cada nota sobe uma letra e um tom.",
     "Para acordes, pense em graus. A cifra muda, a função continua.",
     "Use a armadura do novo tom e transporte cada acidente pelo intervalo, não pelo nome.",
     "Capotraste: cada casa sobe tudo um semitom. A flauta transversal soa como está escrito."
    ],
    "example": "Com o capotraste na casa 2, as formas de C, Am, Dm e G soam como D, Bm, Em e A. No baixo, a mesma linha sobe um tom tocando cada nota duas casas acima: o Dó da 3ª corda, casa 3, vira o Ré da casa 5."
   },
   "a-modos": {
    "intro": "Antes do sistema maior e menor se firmar, a música europeia era organizada em modos. Cada modo usa as mesmas notas naturais, mas parte de uma nota diferente, e isso muda o lugar dos semitons e, com ele, todo o caráter da melodia. Os modos nunca saíram de cena: estão no baião, no jazz modal, no rock, no folk e em trilhas sonoras. Para quem compõe, eles são uma paleta de cores além do maior e do menor.",
    "sections": [
     {
      "title": "De onde vêm os modos",
      "body": [
       "Os modos litúrgicos, também chamados modos gregorianos ou eclesiásticos, organizavam o canto da Igreja medieval. Cada modo é uma escala de sete notas naturais, e a nota em que a melodia repousa se chama final. Ela cumpre o papel que hoje chamamos de tônica.",
       "Na Idade Média eram quatro modos autênticos: Dórico, com final Ré; Frígio, Mi; Lídio, Fá; e Mixolídio, Sol. Os nomes foram tomados emprestados dos gregos antigos, mas não correspondem às escalas gregas originais. Mais tarde, no século XVI, foram acrescentados o Eólio (Lá) e o Jônio (Dó). O Lócrio (Si) ficou como possibilidade teórica, porque sua 5ª é diminuta."
      ]
     },
     {
      "title": "Os semitons dão a cor",
      "body": [
       "Todos os modos têm dois semitons, mas em graus diferentes. É essa posição, e não a nota de partida, que define cada modo. Por isso Ré dórico e Lá eólio, embora ambos sejam menores, soam diferentes.",
       "Uma forma prática de ouvir os modos é compará-los com o maior e o menor. Lídio é um maior com a 4ª aumentada; Mixolídio, um maior com a 7ª menor. Dórico é um menor com a 6ª maior; Frígio, um menor com a 2ª menor. Jônio é a própria escala maior, e Eólio, a menor natural."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Modo",
        "Final",
        "Semitons",
        "Cor"
       ],
       "rows": [
        [
         "Jônio",
         "Dó",
         "III-IV, VII-VIII",
         "maior"
        ],
        [
         "Dórico",
         "Ré",
         "II-III, VI-VII",
         "menor, 6ª maior"
        ],
        [
         "Frígio",
         "Mi",
         "I-II, V-VI",
         "menor, 2ª menor"
        ],
        [
         "Lídio",
         "Fá",
         "IV-V, VII-VIII",
         "maior, 4ª aum."
        ],
        [
         "Mixolídio",
         "Sol",
         "III-IV, VI-VII",
         "maior, 7ª menor"
        ],
        [
         "Eólio",
         "Lá",
         "II-III, V-VI",
         "menor natural"
        ],
        [
         "Lócrio",
         "Si",
         "I-II, IV-V",
         "5ª diminuta"
        ]
       ],
       "caption": "Os sete modos nas notas naturais e o lugar dos semitons."
      }
     },
     {
      "title": "Ré dórico na pauta",
      "body": [
       "Ré dórico vai de Ré a Ré só com notas naturais: Ré, Mi, Fá, Sol, Lá, Si, Dó, Ré. Os semitons caem entre Mi e Fá (II-III) e entre Si e Dó (VI-VII).",
       "Compare com Ré menor natural, que tem Si♭. A única diferença é o Si natural, a 6ª maior. Essa nota clareia o menor e dá ao dórico o tom ao mesmo tempo melancólico e luminoso que aparece no funk, no jazz e no rock."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "D4",
        "E4",
        "F4",
        "G4",
        "A4",
        "B4",
        "C5",
        "D5"
       ],
       "labels": [
        "I",
        "II",
        "III",
        "IV",
        "V",
        "VI",
        "VII",
        "VIII"
       ],
       "caption": "Ré dórico: notas naturais de Ré a Ré, com semitons em II-III e VI-VII."
      }
     },
     {
      "title": "Autênticos e plagais",
      "body": [
       "Cada modo autêntico tinha um parceiro plagal com a mesma final e o prefixo hipo: Hipodórico, Hipofrígio, Hipolídio e Hipomixolídio. A diferença está na extensão, o âmbito onde a melodia circula.",
       "No autêntico, a melodia vai da final até a 8ª acima dela. No plagal, ela vai de uma 4ª abaixo da final até uma 5ª acima, ficando com a final no meio. O Hipodórico, por exemplo, circula de Lá a Lá, mas repousa no Ré.",
       "Cada modo tinha também uma nota de recitação, chamada dominante, onde a melodia se demorava. No Dórico ela é o Lá, uma 5ª acima da final. No Frígio seria o Si, mas como o Si era evitado, a dominante passa para o Dó."
      ]
     },
     {
      "title": "Transpondo os modos",
      "body": [
       "Para levar um modo a outra final, mantenha os semitons nos mesmos graus. Mi dórico precisa de semitons em II-III e VI-VII. Partindo do Mi, isso exige Fá♯ e Dó♯: Mi, Fá♯, Sol, Lá, Si, Dó♯, Ré, Mi.",
       "Um atalho: um modo transposto usa a armadura do tom maior em que ele está contido. Mi dórico é o segundo grau de Ré maior, então usa os dois sustenidos de Ré. Sol mixolídio é o quinto grau de Dó maior e usa só notas naturais.",
       "Na composição, use os acordes que mostram a nota característica. Em Ré dórico, alterne Dm e G: o G contém o Si natural. Em Mi frígio, alterne Em e F: o F traz o Fá da 2ª menor."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "E4",
        "F#4",
        "G4",
        "A4",
        "B4",
        "C#5",
        "D5",
        "E5"
       ],
       "labels": [
        "I",
        "II",
        "III",
        "IV",
        "V",
        "VI",
        "VII",
        "VIII"
       ],
       "caption": "Mi dórico: Fá♯ e Dó♯ mantêm os semitons em II-III e VI-VII."
      }
     }
    ],
    "points": [
     "O modo é definido pela posição dos semitons, não pela nota inicial. A nota de repouso se chama final.",
     "Perto do maior: Lídio tem 4ª aumentada, Mixolídio tem 7ª menor.",
     "Perto do menor: Dórico tem 6ª maior, Frígio tem 2ª menor.",
     "Plagais têm a mesma final do autêntico e extensão de uma 4ª abaixo a uma 5ª acima dela.",
     "Para transpor, mantenha os semitons nos mesmos graus. Mi dórico tem Fá♯ e Dó♯."
    ],
    "example": "No violão, toque Lá eólio a partir da 5ª corda solta e depois Lá dórico, trocando só o Fá (4ª corda, casa 3) pelo Fá♯ (casa 4). Essa 6ª maior é a cor do dórico. No baixo, faça Ré dórico a partir da 2ª corda solta e ouça o Si natural na 1ª corda, casa 4."
   },
   "a-artificiais": {
    "intro": "As escalas maiores, menores e modais não esgotam as possibilidades. Existem escalas construídas com outras fórmulas, algumas simétricas e artificiais, outras ligadas a tradições musicais específicas. Elas dão cores que o sistema tonal não oferece: o som flutuante dos tons inteiros, a tensão da escala diminuta, o sabor do Leste Europeu na menor húngara. E a mais usada de todas na música popular, a pentatônica, também está aqui.",
    "sections": [
     {
      "title": "Pentatônica",
      "body": [
       "A pentatônica tem cinco notas e nenhum semitom. A maior usa os graus I, II, III, V e VI da escala maior. Em Dó: Dó, Ré, Mi, Sol, Lá. Ela tira justamente o IV e o VII, as duas notas que formam semitons e o trítono, e por isso quase nunca soa errada sobre os acordes do tom.",
       "A pentatônica menor usa as mesmas notas a partir do relativo. Lá menor pentatônica é Lá, Dó, Ré, Mi, Sol: tônica, 3ª menor, 4ª justa, 5ª justa e 7ª menor. É a base do blues, do rock e de muito improviso. Acrescentando o Mi♭ entre Ré e Mi, ela vira a escala de blues."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 6,
         "fret": 5,
         "label": "A"
        },
        {
         "string": 6,
         "fret": 8,
         "label": "C"
        },
        {
         "string": 5,
         "fret": 5,
         "label": "D"
        },
        {
         "string": 5,
         "fret": 7,
         "label": "E"
        },
        {
         "string": 4,
         "fret": 5,
         "label": "G"
        },
        {
         "string": 4,
         "fret": 7,
         "label": "A"
        },
        {
         "string": 3,
         "fret": 5,
         "label": "C"
        },
        {
         "string": 3,
         "fret": 7,
         "label": "D"
        },
        {
         "string": 2,
         "fret": 5,
         "label": "E"
        },
        {
         "string": 2,
         "fret": 8,
         "label": "G"
        },
        {
         "string": 1,
         "fret": 5,
         "label": "A"
        },
        {
         "string": 1,
         "fret": 8,
         "label": "C"
        }
       ],
       "caption": "Pentatônica menor de Lá na casa 5. Com repouso no Dó, vira a maior de Dó."
      }
     },
     {
      "title": "Tons inteiros",
      "body": [
       "A escala de tons inteiros tem seis notas, todas a um tom de distância: Dó, Ré, Mi, Fá♯, Sol♯, Lá♯, Dó. Como não há semitons, não existe sensível, e nenhuma nota se destaca como tônica. O som é suspenso, como um sonho, muito usado pelos impressionistas e em trilhas para cenas de mistério.",
       "Ela é simétrica: começando de qualquer uma de suas notas, a fórmula é a mesma. Por isso só existem duas escalas de tons inteiros diferentes, a que contém Dó e a que contém Dó♯. Os acordes que ela gera são aumentados, como C(#5) (Dó, Mi, Sol♯), e dominantes alterados como C7(#5)."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "D4",
        "E4",
        "F#4",
        "G#4",
        "A#4",
        "C5"
       ],
       "caption": "Tons inteiros a partir do Dó: seis notas, só tons."
      }
     },
     {
      "title": "Cromática e diminuta",
      "body": [
       "A escala cromática usa os doze semitons da oitava. Na escrita, ela costuma subir com sustenidos e descer com bemóis, para que cada nota alterada aponte para a direção em que a linha vai.",
       "A escala diminuta, ou octatônica, tem oito notas e alterna tom e semitom. A partir do Dó, começando com tom: Dó, Ré, Mi♭, Fá, Fá♯, Sol♯, Lá, Si. Também é simétrica, e por isso só existem três diferentes. Ela contém os acordes diminutos e é muito usada no jazz sobre acordes C° e sobre dominantes."
      ]
     },
     {
      "title": "Escalas de outras tradições",
      "body": [
       "A menor húngara é a menor harmônica com o IV grau elevado. Em Lá: Lá, Si, Dó, Ré♯, Mi, Fá, Sol♯. Ela tem duas 2ªs aumentadas, entre o III e o IV (Dó-Ré♯) e entre o VI e o VII (Fá-Sol♯), e um som dramático, associado à música cigana.",
       "A escala maior dupla harmônica abaixa o II e o VI da maior: Dó, Ré♭, Mi, Fá, Sol, Lá♭, Si. Ela também tem duas 2ªs aumentadas e é associada à música árabe e ao flamenco.",
       "No Brasil, o baião e o forró usam muito uma escala maior com a 4ª aumentada e a 7ª menor, mistura de lídio e mixolídio, às vezes chamada escala nordestina. Em Dó: Dó, Ré, Mi, Fá♯, Sol, Lá, Si♭."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "A4",
        "B4",
        "C5",
        "D#5",
        "E5",
        "F5",
        "G#5",
        "A5"
       ],
       "labels": [
        "I",
        "II",
        "III",
        "IV♯",
        "V",
        "VI",
        "VII♯",
        "VIII"
       ],
       "caption": "Lá menor húngara: duas 2ªs aumentadas, Dó-Ré♯ e Fá-Sol♯."
      }
     }
    ],
    "points": [
     "Pentatônica maior: graus I, II, III, V e VI. A menor: tônica, 3ª menor, 4ª, 5ª e 7ª menor.",
     "Tons inteiros: 6 notas, só tons, sem tônica clara. Só existem duas diferentes.",
     "Cromática: 12 semitons. Sobe com sustenidos e desce com bemóis.",
     "Diminuta: 8 notas alternando tom e semitom. Só existem três diferentes.",
     "Menor húngara: menor harmônica com o IV elevado, com duas 2ªs aumentadas."
    ],
    "example": "No violão, a pentatônica menor de Lá na casa 5 usa: 6ª corda casas 5 e 8, 5ª, 4ª e 3ª cordas casas 5 e 7, 2ª e 1ª cordas casas 5 e 8. As mesmas casas, com repouso no Dó, viram a pentatônica maior de Dó. Depois, na 5ª corda, toque tons inteiros a partir do Dó da casa 3, subindo de duas em duas casas até a casa 15."
   },
   "a-triades": {
    "intro": "A tríade é o tijolo da harmonia: três notas que soam juntas e dão cor a um trecho de música. Quase todo acompanhamento de violão, toda linha de baixo e toda melodia que você compuser apoia-se em tríades, mesmo quando ninguém as nomeia. Nesta aula você vai aprender a montar os quatro tipos de tríade a partir de qualquer nota, a ler e escrever a cifra de cada uma e a reconhecer as inversões, que mudam o peso do acorde sem mudar sua identidade.",
    "sections": [
     {
      "title": "Três notas empilhadas em 3ªs",
      "body": [
       "Para formar uma tríade, escolha uma nota de partida, a fundamental, e empilhe sobre ela duas 3ªs. A primeira nota acima da fundamental é a 3ª do acorde; a seguinte, que fica a uma 5ª da fundamental, é a 5ª do acorde. Partindo de Dó e usando só notas naturais, você chega a Dó, Mi e Sol.",
       "Pense nisso como pular uma nota da escala de cada vez: Dó, pula Ré, Mi, pula Fá, Sol. Esse método funciona sobre qualquer nota e é a forma mais rápida de descobrir as notas de um acorde de cabeça, sem precisar do instrumento na mão."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "E4",
        "G4"
       ],
       "chord": true,
       "labels": [
        "C"
       ],
       "caption": "Tríade de Dó maior: fundamental Dó, 3ª Mi e 5ª Sol, empilhadas em linhas seguidas da pauta."
      }
     },
     {
      "title": "Os quatro tipos",
      "body": [
       "O que diferencia uma tríade de outra é o tamanho de cada 3ª. A 3ª maior tem dois tons; a 3ª menor tem um tom e meio. Combinando as duas, saem quatro tipos.",
       "A tríade maior tem 3ª maior embaixo e 3ª menor em cima, o que dá 5ª justa entre os extremos. A menor inverte a ordem: 3ª menor embaixo e 3ª maior em cima, também com 5ª justa. A diminuta empilha duas 3ªs menores e fica com 5ª diminuta. A aumentada empilha duas 3ªs maiores e fica com 5ª aumentada.",
       "Para o ouvido, a maior soa estável e luminosa; a menor, estável e mais sombria; a diminuta, tensa e instável; a aumentada, suspensa, como se estivesse à espera de algo. Para comparar, mude uma nota de cada vez a partir de Dó maior e ouça o efeito de cada alteração."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Tipo",
        "Notas em Dó",
        "3ª",
        "5ª",
        "Cifra"
       ],
       "rows": [
        [
         "Maior",
         "Dó Mi Sol",
         "maior",
         "justa",
         "C"
        ],
        [
         "Menor",
         "Dó Mi♭ Sol",
         "menor",
         "justa",
         "Cm"
        ],
        [
         "Diminuta",
         "Dó Mi♭ Sol♭",
         "menor",
         "diminuta",
         "Cm(b5)"
        ],
        [
         "Aumentada",
         "Dó Mi Sol♯",
         "maior",
         "aumentada",
         "C(#5)"
        ]
       ],
       "caption": "Os quatro tipos de tríade sobre Dó: só a 3ª e a 5ª mudam."
      }
     },
     {
      "title": "Inversões",
      "body": [
       "As notas de cima podem aparecer em qualquer ordem e com repetições: o acorde continua sendo o mesmo. O que muda a sua posição é a nota mais grave, o baixo. Com a fundamental no baixo, o acorde está no estado fundamental. Com a 3ª no baixo, está em 1ª inversão. Com a 5ª no baixo, em 2ª inversão.",
       "Na cifra popular, a nota do baixo vem depois de uma barra: C é Dó maior no estado fundamental, C/E é a 1ª inversão e C/G é a 2ª. Na tradição clássica existe o baixo cifrado, que indica os intervalos acima do baixo: o estado fundamental é 5/3, normalmente omitido; a 1ª inversão é 6; a 2ª inversão é 6/4.",
       "O estado fundamental é o mais firme. A 1ª inversão soa mais leve e ajuda a linha do baixo a andar por grau conjunto. A 2ª inversão é a menos estável e aparece em pontos de passagem ou antes de uma cadência."
      ],
      "figure": {
       "type": "staff",
       "clef": "fa",
       "notes": [
        "E3",
        "G3",
        "C4"
       ],
       "chord": true,
       "labels": [
        "C/E"
       ],
       "caption": "C/E: as mesmas notas de Dó maior, mas com o Mi no baixo, em 1ª inversão."
      }
     },
     {
      "title": "Tríades dentro da escala maior",
      "body": [
       "Quando você empilha 3ªs só com as notas de uma escala maior, cada grau gera uma tríade. Em Dó maior, saem C, Dm, Em, F, G, Am e Bm(b5). Em graus: I, IV e V são maiores; IIm, IIIm e VIm são menores; o VIIm(b5) é diminuto. A aumentada não aparece na escala maior.",
       "Esse padrão é o mesmo em qualquer tom maior. Decorá-lo poupa muito trabalho: sabendo o tom, você já sabe o tipo de cada acorde, e isso vale para compor, tirar música de ouvido e transpor."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 4,
         "fret": 2,
         "label": "Mi"
        },
        {
         "string": 3,
         "fret": 0,
         "label": "Sol"
        },
        {
         "string": 2,
         "fret": 1,
         "label": "Dó"
        }
       ],
       "caption": "C/E nas cordas 4, 3 e 2 do violão: o Mi fica embaixo."
      }
     }
    ],
    "points": [
     "Tríade: fundamental, 3ª e 5ª, empilhadas em 3ªs.",
     "Maior = 3ª maior + 3ª menor; menor = 3ª menor + 3ª maior; diminuta = duas menores; aumentada = duas maiores.",
     "Cifras: C, Cm, Cm(b5) e C(#5).",
     "A inversão depende só do baixo: C, C/E (1ª inversão) e C/G (2ª inversão).",
     "Escala maior: I, IV e V maiores; IIm, IIIm e VIm menores; VIIm(b5) diminuta."
    ],
    "example": "No violão, toque só as cordas 4, 3 e 2 com Mi (4ª corda, casa 2), Sol (3ª solta) e Dó (2ª corda, casa 1): é C/E, em 1ª inversão. Agora toque a 5ª corda na casa 3 junto e o Dó vai para o baixo: estado fundamental. No baixo, tocar Mi (4ª corda solta) sob um C feito no violão também produz C/E."
   },
   "a-vozes": {
    "intro": "Um acorde não é só um bloco: cada nota dele é uma voz que vem de algum lugar e vai para outro. Quando você passa de um acorde para o seguinte, essas vozes se movem, e a forma como se movem decide se a harmonia soa lisa ou desajeitada. Esta aula trata dos tipos de movimento entre duas vozes, da escrita a quatro vozes e das regras práticas de condução, que valem tanto para um arranjo de coro quanto para escolher posições de acordes no violão.",
    "sections": [
     {
      "title": "Três tipos de movimento",
      "body": [
       "Compare duas vozes que mudam de nota ao mesmo tempo. No movimento direto, as duas vão na mesma direção, ambas sobem ou ambas descem. Quando, além disso, mantêm o mesmo intervalo entre si, o movimento se chama paralelo.",
       "No movimento contrário, uma voz sobe e a outra desce. No movimento oblíquo, uma voz fica parada na mesma nota e a outra se move. O contrário e o oblíquo são os que mais preservam a independência das vozes, porque o ouvido percebe com clareza duas linhas diferentes."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Movimento",
        "Voz de cima",
        "Voz de baixo",
        "Resultado"
       ],
       "rows": [
        [
         "Paralelo",
         "Mi → Fá",
         "Dó → Ré",
         "3ª e 3ª"
        ],
        [
         "Direto",
         "Sol → Lá",
         "Dó → Fá",
         "5ª e 3ª"
        ],
        [
         "Contrário",
         "Mi → Fá",
         "Dó → Si",
         "3ª e 5ª dim."
        ],
        [
         "Oblíquo",
         "Sol → Sol",
         "Mi → Ré",
         "3ª e 4ª"
        ]
       ],
       "caption": "Exemplos dos movimentos entre duas vozes, com o intervalo antes e depois."
      }
     },
     {
      "title": "Paralelas proibidas",
      "body": [
       "A harmonia tradicional evita 5ªs justas e 8ªs justas paralelas entre quaisquer duas vozes. Esses intervalos são tão consonantes que, andando juntos, fazem as duas vozes soarem como uma só, e a textura perde uma voz de repente.",
       "Já as 3ªs e 6ªs paralelas são bem-vindas: soam cheias e mantêm as vozes distintas. Na música popular, 5ªs paralelas aparecem de propósito, como nos power chords do rock, mas é bom saber que é uma escolha de estilo e não um acaso."
      ]
     },
     {
      "title": "Escrita a quatro vozes",
      "body": [
       "O modelo clássico usa quatro vozes: soprano, a mais aguda; contralto; tenor; e baixo, a mais grave. Como a tríade tem só três notas, uma delas precisa ser dobrada. A preferência é dobrar a fundamental; em seguida, a 5ª. Nunca dobre a sensível, o 7º grau da escala maior, porque ela tem uma direção obrigatória e as duas cópias acabariam em 8ªs paralelas.",
       "A distância entre as três vozes de cima define a posição. Na posição fechada, soprano, contralto e tenor cabem dentro de uma 8ª. Na posição aberta, ocupam mais que uma 8ª, o que deixa o som mais espaçoso. Entre vozes vizinhas de cima, a distância não deve passar de uma 8ª; entre tenor e baixo, pode ser maior."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "G4",
        "E5",
        "C6"
       ],
       "chord": true,
       "labels": [
        "aberta"
       ],
       "caption": "Dó maior a quatro vozes em posição aberta, com a fundamental dobrada."
      }
     },
     {
      "title": "Regras práticas de condução",
      "body": [
       "Para ligar dois acordes, comece pelas notas comuns: se uma nota existe nos dois acordes, mantenha-a na mesma voz. Depois, mova as outras vozes para a nota mais próxima disponível, de preferência por grau conjunto. Saltos grandes ficam reservados para o baixo.",
       "Duas notas têm tendência forte. A sensível quer subir meio tom até a tônica. A 7ª de um acorde de sétima quer descer por grau conjunto. Respeitar essas tendências é o que dá à resolução aquela sensação de chegada.",
       "No violão, essas regras ajudam a escolher posições próximas no braço em vez de pular de uma forma aberta para uma pestana distante."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 4,
         "fret": 2,
         "label": "Mi"
        },
        {
         "string": 4,
         "fret": 0,
         "label": "Ré"
        },
        {
         "string": 3,
         "fret": 0,
         "label": "Sol"
        },
        {
         "string": 2,
         "fret": 1,
         "label": "Dó"
        },
        {
         "string": 2,
         "fret": 0,
         "label": "Si"
        }
       ],
       "caption": "De C/E para G/D: o Sol fica, Mi desce para Ré e Dó desce para Si."
      }
     }
    ],
    "points": [
     "Direto: mesma direção. Paralelo: direto com o mesmo intervalo. Contrário: direções opostas. Oblíquo: uma voz parada.",
     "Evite 5ªs e 8ªs justas paralelas; 3ªs e 6ªs paralelas são bem-vindas.",
     "Quatro vozes: soprano, contralto, tenor e baixo. Dobre de preferência a fundamental, nunca a sensível.",
     "Posição fechada: as três vozes de cima cabem numa 8ª. Aberta: ocupam mais que uma 8ª.",
     "Mantenha notas comuns, ande por grau conjunto; a sensível sobe e a 7ª desce."
    ],
    "example": "No violão, faça Mi (4ª corda, casa 2), Sol (3ª solta) e Dó (2ª corda, casa 1), que é C/E, e vá para Ré, Sol e Si soltos nas mesmas cordas, que é G/D. O Sol fica parado (movimento oblíquo em relação às outras vozes) e as outras duas descem juntas em 6ªs paralelas."
   },
   "a-tetrades": {
    "intro": "Na música popular, especialmente no samba, na bossa nova e no jazz, o acorde básico não é a tríade, mas a tétrade: quatro notas, com a 7ª somada à tríade. É ela que dá o som característico dessas linguagens e que define com precisão a função de cada acorde. Nesta aula você vai aprender os cinco tipos principais de tétrade, sua cifra, o campo harmônico em tétrades e as inversões.",
    "sections": [
     {
      "title": "Mais uma 3ª em cima",
      "body": [
       "A tétrade é uma tríade com mais uma 3ª empilhada em cima. Essa nova nota está a uma 7ª da fundamental e por isso se chama a 7ª do acorde. Sobre Dó maior com notas naturais, o empilhamento dá Dó, Mi, Sol e Si.",
       "A 7ª pode ser maior (meio tom abaixo da 8ª), menor (um tom abaixo da 8ª) ou diminuta (um tom e meio abaixo da 8ª). O nome da tétrade junta duas informações: o tipo da tríade e o tipo da 7ª.",
       "Uma forma rápida de achar a 7ª é partir da 8ª e descer. Para a 7ª maior de Dó, desça meio tom de Dó: Si. Para a 7ª menor, desça um tom: Si♭. Para a 7ª diminuta, desça um tom e meio: Si♭♭, que soa como Lá."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "E4",
        "G4",
        "B4"
       ],
       "chord": true,
       "labels": [
        "C7M"
       ],
       "caption": "C7M: tríade de Dó maior com a 7ª maior, Si, empilhada em cima."
      }
     },
     {
      "title": "Os cinco tipos principais",
      "body": [
       "Tríade maior com 7ª maior forma o acorde 7M, de som suave e aberto. Tríade maior com 7ª menor forma o acorde 7, chamado dominante, cheio de tensão. Tríade menor com 7ª menor forma o m7, macio e estável. Tríade diminuta com 7ª menor forma o m7(b5), o meio-diminuto. Tríade diminuta com 7ª diminuta forma o diminuto, cifrado com °.",
       "Na 7ª diminuta de C°, a nota escrita é Si dobrado bemol, que soa igual a Lá. Existe ainda o m(7M), tríade menor com 7ª maior, que aparece na harmonia do tom menor."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Cifra",
        "Tríade",
        "7ª",
        "Notas"
       ],
       "rows": [
        [
         "C7M",
         "maior",
         "maior",
         "Dó Mi Sol Si"
        ],
        [
         "C7",
         "maior",
         "menor",
         "Dó Mi Sol Si♭"
        ],
        [
         "Cm7",
         "menor",
         "menor",
         "Dó Mi♭ Sol Si♭"
        ],
        [
         "Cm7(b5)",
         "diminuta",
         "menor",
         "Dó Mi♭ Sol♭ Si♭"
        ],
        [
         "C°",
         "diminuta",
         "diminuta",
         "Dó Mi♭ Sol♭ Si♭♭"
        ]
       ],
       "caption": "As cinco tétrades principais sobre Dó. Si♭♭ soa como Lá."
      }
     },
     {
      "title": "Campo harmônico em tétrades",
      "body": [
       "Empilhando 3ªs com as notas da escala maior sobre cada grau, nasce o campo harmônico em tétrades. Em Dó maior: C7M, Dm7, Em7, F7M, G7, Am7 e Bm7(b5). Em graus, que servem para qualquer tom: I7M, IIm7, IIIm7, IV7M, V7, VIm7 e VIIm7(b5).",
       "Repare que só o V grau forma o acorde 7. Isso faz dele um acorde único no tom: entre sua 3ª e sua 7ª existe um trítono, o intervalo de três tons, que pede resolução na tônica. Em G7, o trítono está entre Si e Fá.",
       "O padrão de tipos é o mesmo em qualquer tom maior. Em Sol maior, por exemplo, o campo fica G7M, Am7, Bm7, C7M, D7, Em7 e F#m7(b5): mudam as letras, mas a sequência 7M, m7, m7, 7M, 7, m7, m7(b5) se repete."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Grau",
        "Acorde",
        "Notas"
       ],
       "rows": [
        [
         "I7M",
         "C7M",
         "Dó Mi Sol Si"
        ],
        [
         "IIm7",
         "Dm7",
         "Ré Fá Lá Dó"
        ],
        [
         "IIIm7",
         "Em7",
         "Mi Sol Si Ré"
        ],
        [
         "IV7M",
         "F7M",
         "Fá Lá Dó Mi"
        ],
        [
         "V7",
         "G7",
         "Sol Si Ré Fá"
        ],
        [
         "VIm7",
         "Am7",
         "Lá Dó Mi Sol"
        ],
        [
         "VIIm7(b5)",
         "Bm7(b5)",
         "Si Ré Fá Lá"
        ]
       ],
       "caption": "Campo harmônico de Dó maior em tétrades."
      }
     },
     {
      "title": "Inversões da tétrade",
      "body": [
       "Com quatro notas, há quatro posições de baixo: estado fundamental e três inversões. Com a 3ª no baixo, 1ª inversão; com a 5ª, 2ª inversão; com a 7ª, 3ª inversão. Para G7: G7/B, G7/D e G7/F.",
       "A 3ª inversão é especial porque coloca a 7ª no baixo, e ela tende a descer. Por isso G7/F costuma resolver em C/E, com o baixo descendo meio tom de Fá para Mi. No baixo cifrado tradicional, as posições aparecem como 7, 6/5, 4/3 e 4/2."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 5,
         "fret": 3,
         "label": "1"
        },
        {
         "string": 4,
         "fret": 2,
         "label": "3"
        },
        {
         "string": 3,
         "fret": 3,
         "label": "b7"
        },
        {
         "string": 2,
         "fret": 1,
         "label": "1"
        },
        {
         "string": 1,
         "fret": 0,
         "label": "3"
        }
       ],
       "caption": "C7 no violão (x32310): a 3ª corda na casa 3 dá a 7ª menor, Si♭."
      }
     }
    ],
    "points": [
     "Tétrade: tríade mais a 7ª. O nome junta o tipo da tríade e o tipo da 7ª.",
     "C7M: Dó Mi Sol Si. C7: Dó Mi Sol Si♭. Cm7: Dó Mi♭ Sol Si♭.",
     "Cm7(b5): Dó Mi♭ Sol♭ Si♭. C°: Dó Mi♭ Sol♭ Si♭♭, que soa como Lá.",
     "Campo maior: I7M, IIm7, IIIm7, IV7M, V7, VIm7, VIIm7(b5). Só o V forma o acorde 7.",
     "Inversões de G7: G7/B, G7/D e G7/F, esta com a 7ª no baixo."
    ],
    "example": "No violão, compare C7M (x32000, da 6ª para a 1ª corda), em que a 2ª corda solta dá o Si, com C7 (x32310), em que a 3ª corda na casa 3 dá o Si♭. A única nota que muda é a 7ª, e o acorde passa de repouso a tensão."
   },
   "a-nona": {
    "intro": "Depois da 7ª, você pode continuar empilhando 3ªs e chegar à 9ª, à 11ª e à 13ª. Na música popular, essas notas se chamam tensões: elas colorem o acorde sem mudar sua função. São as tensões que dão ao samba-jazz, à bossa nova e ao jazz aquele som rico. Nesta aula você vai ver como as tensões se formam, como se cifram, quais combinam com cada tipo de acorde e como tocá-las no violão, onde nem sempre cabem todas as notas.",
    "sections": [
     {
      "title": "Empilhando além da 7ª",
      "body": [
       "Sobre G7 (Sol, Si, Ré, Fá), a próxima 3ª é Lá, a 9ª do acorde. Acima dela vêm Dó, a 11ª, e Mi, a 13ª. Depois disso, a próxima 3ª seria Sol de novo, então a pilha termina na 13ª.",
       "Essas tensões são intervalos compostos, isto é, maiores que uma 8ª. A 9ª é a 2ª uma 8ª acima; a 11ª é a 4ª uma 8ª acima; a 13ª é a 6ª uma 8ª acima. Por isso a 9ª de Dó é Ré, a 11ª é Fá e a 13ª é Lá."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "G4",
        "B4",
        "D5",
        "F5",
        "A5"
       ],
       "chord": true,
       "labels": [
        "G7(9)"
       ],
       "caption": "G7(9): Sol, Si, Ré, Fá e a 9ª, Lá, no topo da pilha de 3ªs."
      }
     },
     {
      "title": "Cifra e escolha das tensões",
      "body": [
       "Na cifra, a tensão fica entre parênteses depois do acorde: C7M(9), Cm7(9), G7(9), G7(13). Alterações usam b e #: G7(b9), G7(#11), G7(b13).",
       "Nem toda tensão combina com todo acorde. Nos acordes de repouso, a regra prática é evitar a tensão que fica meio tom acima de uma nota do acorde, porque o choque soa como erro. No dominante, que já é tenso, esse choque é aceito. A 11ª justa num acorde maior fica meio tom acima da 3ª e soa áspera; por isso o 7M usa a #11. Nos acordes m7, a 11ª justa soa muito bem.",
       "No dominante, a 9ª pode ser maior ou menor. A 9ª maior soa aberta e brilhante. A 9ª menor soa mais tensa e escura e é comum quando o V7 resolve num acorde menor."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Acorde",
        "Tensões comuns",
        "Exemplo"
       ],
       "rows": [
        [
         "7M",
         "9, #11",
         "C7M(9)"
        ],
        [
         "m7",
         "9, 11",
         "Dm7(9)"
        ],
        [
         "7",
         "9, b9, 13, b13",
         "G7(13)"
        ],
        [
         "m7(b5)",
         "11, b13",
         "Bm7(b5) com Mi"
        ]
       ],
       "caption": "Tensões mais usadas em cada tipo de tétrade."
      }
     },
     {
      "title": "Acordes que cabem nos dedos",
      "body": [
       "Com cinco ou seis notas, um acorde não cabe nas seis cordas de forma confortável, e nem precisa. O normal é omitir a 5ª, que pouco acrescenta à cor. Às vezes se omite também a fundamental, já que o baixo costuma tocá-la. A 3ª e a 7ª quase nunca saem, porque são elas que definem o tipo do acorde.",
       "Assim, C7(9) no violão pode ser só Dó, Mi, Si♭ e Ré: a 5ª, Sol, sumiu e o acorde continua claro."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 5,
         "fret": 3,
         "label": "1"
        },
        {
         "string": 4,
         "fret": 2,
         "label": "3"
        },
        {
         "string": 3,
         "fret": 3,
         "label": "b7"
        },
        {
         "string": 2,
         "fret": 3,
         "label": "9"
        }
       ],
       "caption": "C7(9) no violão (x3233x), sem a 5ª."
      }
     },
     {
      "title": "Outros acordes comuns",
      "body": [
       "Nem todo acorde rico tem 7ª. C(9) é a tríade maior com a 9ª acrescentada: Dó, Mi, Sol e Ré. C6 é a tríade maior com a 6ª maior: Dó, Mi, Sol e Lá. Os dois soam estáveis e servem como tônica.",
       "No acorde suspenso, a 3ª é trocada pela 4ª. C7sus4 tem Dó, Fá, Sol e Si♭. Sem a 3ª, o acorde fica neutro e costuma resolver no C7 comum, com o Fá descendo para Mi."
      ]
     },
     {
      "title": "Simetria e enarmonia",
      "body": [
       "O diminuto divide a 8ª em quatro 3ªs menores iguais. Por isso C°, Eb°, F#° e A° têm as mesmas notas, com grafias diferentes: muda apenas qual delas está no baixo. Na prática, existem só três acordes diminutos diferentes.",
       "A tríade aumentada faz o mesmo com 3ªs maiores: C(#5), E(#5) e G#(#5) soam com as mesmas três notas. Notas que soam igual e se escrevem diferente, como Sol♯ e Lá♭, são enarmônicas."
      ],
      "figure": {
       "type": "keyboard",
       "notes": [
        "C4",
        "Eb4",
        "Gb4",
        "A4"
       ],
       "labels": [
        "1",
        "b3",
        "b5",
        "bb7"
       ],
       "caption": "C°: quatro teclas separadas sempre por três semitons."
      }
     }
    ],
    "points": [
     "Tensões são intervalos compostos: 9ª = 2ª, 11ª = 4ª, 13ª = 6ª, uma 8ª acima.",
     "G7(9): Sol, Si, Ré, Fá, Lá. G7(b9): Sol, Si, Ré, Fá, Lá♭.",
     "Uso comum: 9 nos acordes 7M, m7 e 7; 11 nos m7; 13 nos 7.",
     "No violão, omita a 5ª primeiro; mantenha sempre a 3ª e a 7ª.",
     "C(9): Dó Mi Sol Ré. C7sus4: Dó Fá Sol Si♭.",
     "C°, Eb°, F#° e A° têm as mesmas notas."
    ],
    "example": "No violão, toque C7(9) como x3233x: Dó, Mi, Si♭ e Ré, sem a 5ª. Desça o Ré da 2ª corda, casa 3, para o Ré♭ da casa 2 e o acorde vira C7(b9). Alterne os dois e ouça como a 9ª menor escurece o som."
   },
   "h-funcoes": {
    "intro": "Saber as notas dos acordes é metade do caminho. A outra metade é entender o que cada acorde faz dentro do tom. Num tom maior, cada acorde do campo harmônico tem um papel: repousar, afastar-se do repouso ou criar tensão que pede volta. Esse papel é a função harmônica. Com ela, você entende por que uma progressão funciona, consegue trocar um acorde por outro de mesma função e compõe sabendo onde quer levar o ouvinte.",
    "sections": [
     {
      "title": "Três funções",
      "body": [
       "A tônica é o centro do tom, o ponto de repouso. A subdominante afasta o ouvido desse repouso, sem ainda criar urgência de voltar. A dominante gera tensão que pede resolução na tônica.",
       "Em Dó maior, o campo em tétrades é C7M, Dm7, Em7, F7M, G7, Am7 e Bm7(b5). A função principal de cada grau está na tabela. A ordem mais comum de movimento é tônica, subdominante, dominante e de volta à tônica."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Grau",
        "Em Dó",
        "Função"
       ],
       "rows": [
        [
         "I7M",
         "C7M",
         "Tônica"
        ],
        [
         "IIm7",
         "Dm7",
         "Subdominante"
        ],
        [
         "IIIm7",
         "Em7",
         "Tônica"
        ],
        [
         "IV7M",
         "F7M",
         "Subdominante"
        ],
        [
         "V7",
         "G7",
         "Dominante"
        ],
        [
         "VIm7",
         "Am7",
         "Tônica"
        ],
        [
         "VIIm7(b5)",
         "Bm7(b5)",
         "Dominante"
        ]
       ],
       "caption": "Funções dos acordes do campo harmônico de Dó maior."
      }
     },
     {
      "title": "Famílias por notas comuns",
      "body": [
       "Os acordes de mesma função compartilham notas. C7M, Em7 e Am7 têm em comum Dó, Mi ou Sol, as notas da tríade de tônica. F7M e Dm7 têm em comum Fá, Lá e Dó, e o Fá, 4º grau, é a nota que mais afasta da tônica. G7 e Bm7(b5) têm em comum Si, Ré e Fá.",
       "O IIIm7 é uma tônica mais fraca: ele contém o Si, a sensível do tom, que puxa para Dó. Por isso às vezes ele soa como passagem. O VIm7, que contém Dó e Mi, é uma tônica bem convincente e serve para variar o repouso."
      ]
     },
     {
      "title": "O trítono",
      "body": [
       "A força da dominante vem de um intervalo: o trítono, de três tons inteiros. No V7, ele fica entre a 3ª e a 7ª. Em G7, a 3ª é Si e a 7ª é Fá.",
       "Esse intervalo é instável e resolve de modo muito definido. O Si, que é a sensível, sobe meio tom para Dó. O Fá desce meio tom para Mi. Dó e Mi são justamente a fundamental e a 3ª da tônica, então a tensão vira repouso em dois movimentos de meio tom.",
       "O VIIm7(b5) tem o mesmo trítono, Si e Fá, agora entre a fundamental e a 5ª. É por isso que ele também tem função dominante."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "F4",
        "B4",
        "E4",
        "C5"
       ],
       "labels": [
        "Fá",
        "Si",
        "Mi",
        "Dó"
       ],
       "caption": "O trítono Fá–Si de G7 resolve em Mi–Dó: Fá desce, Si sobe, ambos por meio tom."
      }
     },
     {
      "title": "Cadências e substituições",
      "body": [
       "Cadência é a fórmula de chegada de uma frase. V7 para I é a cadência autêntica, a mais conclusiva. IV para I é a cadência plagal, mais suave. Terminar no V7 deixa a frase em suspenso. V7 para VIm7 é a cadência interrompida: o ouvido espera a tônica e recebe outro acorde de tônica.",
       "A progressão IIm7, V7, I7M, ou Dm7, G7, C7M, é a mais comum da música popular brasileira e do jazz, porque percorre as três funções em ordem. Conhecendo as funções, você pode trocar F7M por Dm7 ou C7M por Am7 e manter o sentido da progressão, mudando só a cor.",
       "Ao analisar uma música, escreva o grau e a função embaixo de cada acorde. Logo você começa a ver as mesmas fórmulas se repetindo, e isso facilita tanto decorar quanto compor."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 4,
         "fret": 3,
         "label": "Fá"
        },
        {
         "string": 3,
         "fret": 4,
         "label": "Si"
        },
        {
         "string": 4,
         "fret": 2,
         "label": "Mi"
        },
        {
         "string": 3,
         "fret": 5,
         "label": "Dó"
        }
       ],
       "caption": "No violão: Fá e Si (trítono de G7) vão para Mi e Dó, cada um meio tom."
      }
     }
    ],
    "points": [
     "Tônica: I7M, IIIm7 e VIm7. Subdominante: IV7M e IIm7. Dominante: V7 e VIIm7(b5).",
     "Acordes de mesma função compartilham notas e podem se substituir.",
     "O trítono do V7 fica entre a 3ª e a 7ª; no VIIm7(b5), entre fundamental e 5ª.",
     "Resolução: a 3ª do V7 sobe meio tom até a tônica; a 7ª desce meio tom até a 3ª do I.",
     "O IIIm7 é tônica fraca, porque contém a sensível.",
     "IIm7, V7, I7M percorre as três funções."
    ],
    "example": "No violão, prenda a 4ª corda na casa 3 (Fá) e a 3ª corda na casa 4 (Si): é o trítono de G7. Leve a 4ª corda para a casa 2 (Mi) e a 3ª para a casa 5 (Dó) e ouça a tensão virar o repouso de C. Depois toque Dm7, G7 e C7M e perceba as três funções em sequência."
   },
   "h-menor": {
    "intro": "O tom menor é mais escuro e, harmonicamente, mais rico que o maior, porque não usa uma escala só. Ele mistura três versões da escala menor, e cada uma contribui com acordes diferentes. Entender essa mistura explica por que, em Lá menor, aparece um Mi maior com Sol♯, nota que não pertence à escala natural. Nesta aula você vai montar o campo harmônico menor, ver de onde vem cada acorde e aprender suas funções.",
    "sections": [
     {
      "title": "Três escalas menores",
      "body": [
       "A menor natural de Lá é Lá, Si, Dó, Ré, Mi, Fá, Sol: as mesmas notas de Dó maior, começando do 6º grau. Por isso Lá menor é o relativo de Dó maior, com a mesma armadura, sem acidentes.",
       "A menor harmônica eleva o 7º grau: Sol vira Sol♯. Assim o tom ganha uma sensível, meio tom abaixo da tônica. Entre Fá e Sol♯ fica uma 2ª aumentada, um salto de um tom e meio de som bem característico.",
       "A menor melódica eleva o 6º e o 7º graus: Fá♯ e Sol♯. Ela suaviza a 2ª aumentada e dá à melodia uma subida mais fluida para a tônica."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "A3",
        "B3",
        "C4",
        "D4",
        "E4",
        "F4",
        "G#4",
        "A4"
       ],
       "labels": [
        "Lá",
        "Si",
        "Dó",
        "Ré",
        "Mi",
        "Fá",
        "Sol♯",
        "Lá"
       ],
       "caption": "Lá menor harmônica: o Sol♯ é a sensível, meio tom abaixo do Lá."
      }
     },
     {
      "title": "O campo da menor natural",
      "body": [
       "Empilhando 3ªs na menor natural de Lá, saem Am7, Bm7(b5), C7M, Dm7, Em7, F7M e G7. Em graus: Im7, IIm7(b5), bIII7M, IVm7, Vm7, bVI7M e bVII7. O b antes do número indica que o grau está meio tom abaixo do correspondente na escala maior.",
       "Compare com o campo de Dó maior: os acordes são os mesmos, só que contados a partir do Lá. O Am7, que lá era o VIm7, aqui é o Im7; o C7M, que lá era o I7M, aqui é o bIII7M. Por isso, ao ouvir uma música, a pergunta é qual acorde soa como repouso.",
       "O problema está no Vm7. Sem sensível, Em7 não tem trítono e resolve no Am7 sem força. Para ter uma dominante de verdade, o tom menor busca o Sol♯ na escala harmônica."
      ]
     },
     {
      "title": "Acordes da harmônica e da melódica",
      "body": [
       "Com o Sol♯, o V grau vira E7: Mi, Sol♯, Si e Ré. Agora existe o trítono Sol♯–Ré, que resolve em Lá–Dó, dentro de Am. O VII grau vira G#°: Sol♯, Si, Ré e Fá, também com função dominante. Esses são os dominantes do tom menor.",
       "A menor melódica oferece outras cores. Com Fá♯ e Sol♯, o I grau pode ser Am6 (Lá, Dó, Mi, Fá♯) ou Am(7M) (Lá, Dó, Mi, Sol♯), e o IV grau vira D7 (Ré, Fá♯, Lá, Dó). Am6 é uma tônica menor muito usada na bossa nova."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 6,
         "fret": 0,
         "label": "1"
        },
        {
         "string": 5,
         "fret": 2,
         "label": "5"
        },
        {
         "string": 4,
         "fret": 0,
         "label": "b7"
        },
        {
         "string": 3,
         "fret": 1,
         "label": "3"
        },
        {
         "string": 2,
         "fret": 0,
         "label": "5"
        },
        {
         "string": 1,
         "fret": 0,
         "label": "1"
        }
       ],
       "caption": "E7 aberto, com os graus: a 3ª, Sol♯ na 3ª corda, casa 1, é a sensível de Lá menor."
      }
     },
     {
      "title": "O campo menor na prática",
      "body": [
       "Na prática, o campo menor mistura as três escalas, escolhendo o melhor acorde de cada grau. O resultado mais comum é a tabela abaixo. O bVII7, G7 em Lá menor, também aparece, sobretudo em progressões descendentes no baixo.",
       "O IIm7(b5) e o IVm7 formam a subdominante menor, de som mais escuro que a subdominante do tom maior. Esse som é tão característico que o tom maior o pede emprestado: em Dó maior, Fm6 ou Dm7(b5) antes do G7 trazem uma sombra do tom menor para a progressão."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Grau",
        "Em Lá menor",
        "Função"
       ],
       "rows": [
        [
         "Im7 ou Im6",
         "Am7 ou Am6",
         "Tônica"
        ],
        [
         "IIm7(b5)",
         "Bm7(b5)",
         "Subdominante"
        ],
        [
         "bIII7M",
         "C7M",
         "Tônica"
        ],
        [
         "IVm7",
         "Dm7",
         "Subdominante"
        ],
        [
         "V7",
         "E7",
         "Dominante"
        ],
        [
         "bVI7M",
         "F7M",
         "Subdominante"
        ],
        [
         "VII°",
         "G#°",
         "Dominante"
        ]
       ],
       "caption": "Campo harmônico menor usual, com a função de cada grau."
      }
     }
    ],
    "points": [
     "Lá menor natural: Lá Si Dó Ré Mi Fá Sol. Harmônica: Sol♯. Melódica: Fá♯ e Sol♯.",
     "O V7 e o VII° vêm da menor harmônica e resolvem no Im pela sensível.",
     "Tônica: Im e bIII7M. Subdominante: IIm7(b5), IVm7 e bVI7M. Dominante: V7 e VII°.",
     "A menor melódica traz Im6, Im(7M) e IV7.",
     "Lá menor e Dó maior são relativos: mesma armadura."
    ],
    "example": "No violão, em Lá menor, toque Am, Dm, E7 e Am. No E7, o Sol♯ está na 3ª corda, casa 1; ao mudar para Am, ele sobe meio tom para o Lá da 3ª corda, casa 2. No baixo, toque as fundamentais Lá, Ré, Mi e Lá: 3ª corda solta, 2ª solta, 4ª solta e 3ª solta."
   },
   "h-emprestimo": {
    "intro": "Até aqui, os acordes de uma música em Dó maior saíram todos do campo harmônico de Dó maior. Nesta aula você vai aprender a pegar acordes emprestados do tom menor com a mesma tônica, e de outros modos com a mesma tônica, para mudar a cor da harmonia sem mudar o centro. É um dos recursos mais usados na música popular brasileira, do samba-canção à MPB, e um dos mais fáceis de levar para as suas composições.",
    "sections": [
     {
      "title": "Mesma tônica, outro modo",
      "body": [
       "Dó maior e Dó menor são tons homônimos: têm a mesma tônica, Dó, mas escalas diferentes. A escala de Dó menor natural é Dó, Ré, Mi♭, Fá, Sol, Lá♭, Si♭. Comparada com Dó maior, ela tem três notas abaixadas: a 3ª, a 6ª e a 7ª.",
       "Empréstimo modal é usar, dentro do tom maior, um acorde que vem do campo do homônimo menor ou de outro modo com a mesma tônica. A música continua em Dó maior: o Dó segue sendo o ponto de repouso. O acorde emprestado só troca a luz por um instante, trazendo uma sombra que o campo maior não tem.",
       "Veja os dois campos lado a lado. Os acordes da coluna da direita que não existem na da esquerda são os candidatos a empréstimo."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Grau",
        "Dó maior",
        "Dó menor"
       ],
       "rows": [
        [
         "I",
         "C7M",
         "Cm7"
        ],
        [
         "II",
         "Dm7",
         "Dm7(b5)"
        ],
        [
         "III",
         "Em7",
         "Eb7M"
        ],
        [
         "IV",
         "F7M",
         "Fm7"
        ],
        [
         "V",
         "G7",
         "Gm7"
        ],
        [
         "VI",
         "Am7",
         "Ab7M"
        ],
        [
         "VII",
         "Bm7(b5)",
         "Bb7"
        ]
       ],
       "caption": "Campos de Dó maior e de Dó menor natural. A coluna da direita é a fonte dos empréstimos."
      }
     },
     {
      "title": "O IVm, o empréstimo mais comum",
      "body": [
       "O acorde emprestado mais usado é o IVm. Em Dó maior, o IV é F, com as notas Fá, Lá e Dó. O IVm é Fm, com Fá, Lá♭ e Dó. Só uma nota muda: o Lá desce meio tom para Lá♭, que é a 6ª menor de Dó.",
       "Na sequência C, F, Fm, C, essa nota forma uma linha cromática descendente: Lá no F, Lá♭ no Fm e Sol no C. É esse deslizar de meio em meio tom que dá o efeito melancólico, quase nostálgico, tão comum em baladas e no samba-canção.",
       "O IVm aparece em várias formas: Fm, Fm7 (Fá, Lá♭, Dó, Mi♭) e Fm6 (Fá, Lá♭, Dó, Ré). O Fm6 é muito usado porque o Ré é nota do próprio campo maior, então ele soa menos escuro que o Fm7."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "A4",
        "Ab4",
        "G4"
       ],
       "chord": false,
       "labels": [
        "F",
        "Fm",
        "C"
       ],
       "caption": "A voz que passa por F, Fm e C: Lá, Lá♭ e Sol, descendo de meio em meio tom."
      }
     },
     {
      "title": "Outros acordes do menor",
      "body": [
       "Além do IVm, quatro empréstimos aparecem com frequência. O IIm7(b5), Dm7(b5), tem Ré, Fá, Lá♭ e Dó, e costuma preparar o V7: Dm7(b5) G7 C7M. O bVI7M, Ab7M, tem Lá♭, Dó, Mi♭ e Sol. O bVII7, Bb7, tem Si♭, Ré, Fá e Lá♭. O bIII7M, Eb7M, tem Mi♭, Sol, Si♭ e Ré.",
       "Na cifra analítica, o b antes do numeral avisa que a fundamental do grau está abaixada em relação à escala maior. Sem o b, o VI de Dó é Lá; com ele, o bVI é Lá♭.",
       "Dm7(b5), Ab7M e Bb7 têm função de subdominante menor: preparam a volta à tônica, como o IV, mas com a cor do menor. O Eb7M, bIII7M, tem função de tônica menor. Por isso podem levar direto ao I, sem passar pelo V7. Ab7M Bb7 C7M é uma cadência forte, muito usada em finais.",
       "Cuidado com o bVII7. Ele tem cara de dominante, e de fato Bb7 seria o V7 de Mi♭. Mas aqui ele não resolve em Mi♭: vai para C. Por isso é analisado como empréstimo, não como dominante secundário."
      ]
     },
     {
      "title": "Empréstimos de outros modos",
      "body": [
       "O homônimo menor é a fonte principal, mas qualquer modo com tônica Dó pode emprestar. Dó frígio (Dó, Ré♭, Mi♭, Fá, Sol, Lá♭, Si♭) oferece o bII7M, Db7M, que desce meio tom até o C com um efeito suave e flutuante. Dó mixolídio (Dó, Ré, Mi, Fá, Sol, Lá, Si♭) oferece o Gm7 e o Bb7M, que tiram do caminho a força de sensível do Si.",
       "A regra é sempre a mesma: identifique a nota que o acorde traz de fora do campo maior e ouça como ela se move para uma nota do acorde seguinte. É essa nota que cria o efeito."
      ]
     },
     {
      "title": "No braço e na composição",
      "body": [
       "No violão, o Fm com pestana na casa 1 sai do F mudando um único dedo: o Lá da 3ª corda, casa 2, vira o Lá♭ da casa 1, que a pestana já cobre. Essa proximidade ajuda a ouvir que só uma nota mudou.",
       "No baixo, toque a fundamental Fá e procure a nota de empréstimo na 4ª corda: o Lá♭ fica na casa 4, logo abaixo do Lá da casa 5. Alterne as duas e ouça a diferença.",
       "Para compor, experimente três trocas na sua progressão: o IV pelo IVm antes do I; o IIm7 pelo IIm7(b5) antes do V7; e o V7 pelo bVII7, chegando ao I por um caminho mais macio. Ouça cada versão e escolha pela cor que a melodia pede."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 6,
         "fret": 1,
         "label": "F"
        },
        {
         "string": 5,
         "fret": 3,
         "label": "C"
        },
        {
         "string": 4,
         "fret": 3,
         "label": "F"
        },
        {
         "string": 3,
         "fret": 1,
         "label": "Ab"
        },
        {
         "string": 2,
         "fret": 1,
         "label": "C"
        },
        {
         "string": 1,
         "fret": 1,
         "label": "F"
        }
       ],
       "caption": "Fm com pestana na casa 1. O Lá♭ na 3ª corda é a nota emprestada do menor."
      }
     }
    ],
    "points": [
     "Empréstimo modal: usar no tom maior acordes do homônimo menor ou de outro modo com a mesma tônica.",
     "Em Dó maior, os mais usados são Fm7, Fm6, Dm7(b5), Ab7M e Bb7.",
     "O b antes do grau indica fundamental abaixada: bIII7M, bVI7M, bVII7.",
     "Esses acordes têm função de subdominante menor e podem ir direto ao I.",
     "O bVII7 não é dominante: soaria como V7 de Mi♭, mas resolve no I."
    ],
    "example": "No violão, toque C (x32010), F com pestana na casa 1, Fm com pestana na casa 1 e C, dois tempos cada. Depois troque o F por Ab7M (4x554x) e o Fm por Bb7 (x13131) e compare as duas chegadas ao C."
   },
   "h-secundarias": {
    "intro": "No campo maior só existe um dominante principal: o V7, que leva ao I. Mas você pode fazer qualquer acorde maior ou menor do campo soar, por um instante, como se fosse uma tônica, colocando antes dele o seu próprio dominante. Esse é o dominante secundário, peça central da harmonia popular brasileira. Com ele, e com o II cadencial que o acompanha, uma progressão simples ganha movimento e direção.",
    "sections": [
     {
      "title": "Tônica por um instante",
      "body": [
       "Pense no Dm7 do campo de Dó maior. Se Ré fosse a tônica, o seu V7 seria A7, com as notas Lá, Dó♯, Mi e Sol. Tocando A7 antes de Dm7, o ouvido trata o Ré como destino, mesmo que a música continue em Dó maior. Dar ao acorde esse peso momentâneo se chama tonicizar.",
       "O A7 traz o Dó♯, nota de fora da escala de Dó maior. Ela funciona como sensível passageira: fica meio tom abaixo do Ré e sobe até ele. Ao mesmo tempo, o Sol, 7ª do A7, desce até o Fá, 3ª do Dm7. Dó♯ e Sol formam um trítono, e é a resolução desse trítono que dá a sensação de chegada.",
       "Isso vale para os acordes maiores e menores do campo. O VIIm7(b5) fica de fora: com a 5ª diminuta, ele não consegue soar como tônica, nem por um instante."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C#4",
        "D4",
        "G4",
        "F4"
       ],
       "chord": false,
       "labels": [
        "Dó♯",
        "Ré",
        "Sol",
        "Fá"
       ],
       "caption": "O trítono do A7 resolvendo no Dm7: Dó♯ sobe para Ré e Sol desce para Fá."
      }
     },
     {
      "title": "Os dominantes secundários de Dó maior",
      "body": [
       "Para achar o dominante de qualquer acorde, conte uma 5ª justa acima da fundamental do alvo e monte ali um acorde maior com 7ª menor. O alvo Em7 tem fundamental Mi; uma 5ª acima está Si; logo, B7. O alvo F7M recebe C7, o alvo G7 recebe D7 e o alvo Am7 recebe E7.",
       "Na cifra analítica, escreve-se V7 barra o grau do alvo: A7 é V7/II, B7 é V7/III, e assim por diante. Também se desenha uma seta contínua saindo do dominante e apontando para o acorde onde ele resolve."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Alvo",
        "Dominante",
        "Análise",
        "II cadencial"
       ],
       "rows": [
        [
         "Dm7",
         "A7",
         "V7/II",
         "Em7(b5)"
        ],
        [
         "Em7",
         "B7",
         "V7/III",
         "F#m7(b5)"
        ],
        [
         "F7M",
         "C7",
         "V7/IV",
         "Gm7"
        ],
        [
         "G7",
         "D7",
         "V7/V",
         "Am7"
        ],
        [
         "Am7",
         "E7",
         "V7/VI",
         "Bm7(b5)"
        ]
       ],
       "caption": "Cada acorde de Dó maior com o seu dominante secundário e o II que pode prepará-lo."
      }
     },
     {
      "title": "O II cadencial",
      "body": [
       "Assim como o V7 principal costuma vir precedido do IIm7, formando o II-V, o dominante secundário pode vir com o seu próprio II. É o II cadencial: o II do tom momentâneo, tocado antes do V7 secundário.",
       "A qualidade desse II depende do alvo. Se o alvo é maior, use IIm7: antes de F7M vem Gm7 C7. Se o alvo é menor, use IIm7(b5), que é o II do tom menor: antes de Dm7 vem Em7(b5) A7. O Em7(b5) tem Mi, Sol, Si♭ e Ré; o Si♭ já anuncia o ambiente de Ré menor.",
       "Na análise, o par II-V é marcado com um colchete ligando os dois acordes. A progressão C7M Em7(b5) A7 Dm7 G7 C7M tem dois colchetes: um em Em7(b5) A7 e outro em Dm7 G7."
      ]
     },
     {
      "title": "Dominantes estendidos",
      "body": [
       "Às vezes um dominante não resolve num acorde do campo, mas em outro dominante. Em E7 A7 D7 G7 C7M, cada acorde é o V7 do seguinte, e só o último resolve de fato. São os dominantes estendidos, uma cadeia que anda por 5ªs descendentes e adia a chegada.",
       "O segredo está nas vozes internas. A 3ª de um acorde desce meio tom e vira a 7ª do seguinte, e a 7ª desce meio tom e vira a 3ª. Uma dessas linhas faz Sol♯, Sol, Fá♯, Fá e Mi: um cromatismo contínuo que puxa o ouvido até a tônica.",
       "Cada dominante da cadeia pode ganhar o seu II: Bm7 E7, Em7 A7, Am7 D7, Dm7 G7. Essas cadeias de II-V são o motor de muitos sambas e choros."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "G#4",
        "G4",
        "F#4",
        "F4",
        "E4"
       ],
       "chord": false,
       "labels": [
        "E7",
        "A7",
        "D7",
        "G7",
        "C7M"
       ],
       "caption": "Uma voz interna dos dominantes estendidos: alternando 3ª e 7ª, ela desce cromaticamente até a 3ª de C7M."
      }
     },
     {
      "title": "Tonicizar não é modular",
      "body": [
       "Um dominante secundário dura pouco: logo a música volta ao campo de Dó maior. O tom não mudou; só um acorde ganhou destaque. Modulação, assunto de outra aula, é quando o novo centro se instala e permanece.",
       "Para compor, pegue uma progressão como C7M Am7 Dm7 G7 e insira antes de cada alvo o seu dominante: C7M E7 Am7 A7 Dm7 G7. Depois experimente o II-V completo: C7M Bm7(b5) E7 Am7 Em7(b5) A7 Dm7 G7. A melodia passa a pedir as notas novas: Sol♯ no E7, Dó♯ no A7."
      ]
     }
    ],
    "points": [
     "Dominante secundário: o V7 de um acorde do campo, que o toniciza por um instante.",
     "Em Dó maior: A7 = V7/II, B7 = V7/III, C7 = V7/IV, D7 = V7/V, E7 = V7/VI.",
     "O VIIm7(b5) não recebe dominante secundário, porque não soa como tônica.",
     "II cadencial: IIm7 antes de alvo maior, IIm7(b5) antes de alvo menor.",
     "Seta contínua marca dominante resolvendo; colchete marca o par II-V.",
     "Dominantes estendidos: cada V7 resolve em outro V7, numa cadeia de 5ªs descendentes."
    ],
    "example": "No violão, toque C7M, A7 (x02020), Dm (xx0231), G7 e C7M. Do A7 para o Dm, o Dó♯ da 2ª corda, casa 2, sobe para o Ré na casa 3."
   },
   "h-diminutos": {
    "intro": "Diminutos e SubV7 são os temperos cromáticos da harmonia brasileira. O diminuto liga dois acordes com o baixo andando por meio tom; o SubV7 troca o V7 por um dominante que desce meio tom até a tônica. Os dois nascem da mesma ideia que você já viu nos dominantes secundários: um trítono que pede resolução. Nesta aula você vai entender de onde eles vêm e os três jeitos de usar o diminuto.",
    "sections": [
     {
      "title": "Um acorde simétrico",
      "body": [
       "O acorde diminuto, cifrado com °, empilha três 3ªs menores. C° tem Dó, Mi♭, Sol♭ e Si♭♭. Si♭♭ soa igual a Lá; por isso a 7ª do diminuto é chamada 7ª diminuta, meio tom menor que a 7ª menor.",
       "Cada nota fica a uma 3ª menor da seguinte, e da última até a 8ª da primeira também há uma 3ª menor. O acorde divide a 8ª em quatro partes iguais. Resultado: C°, Eb°, F#° e A° têm as mesmas quatro notas. Na prática existem só três acordes diminutos diferentes, e qualquer nota do acorde pode servir de fundamental.",
       "Essa simetria aparece no braço: no violão, uma forma de diminuto subida três casas continua sendo o mesmo acorde, com as notas em outra ordem."
      ],
      "figure": {
       "type": "keyboard",
       "notes": [
        "C4",
        "Eb4",
        "Gb4",
        "Bbb4"
       ],
       "labels": [
        "1",
        "b3",
        "b5",
        "bb7"
       ],
       "caption": "C°: quatro notas separadas por 3ª menor, que dividem a 8ª em partes iguais. A 7ª diminuta, Si♭♭, é a tecla do Lá."
      }
     },
     {
      "title": "Diminuto ascendente",
      "body": [
       "O uso mais comum é o diminuto ascendente: a fundamental fica meio tom abaixo do acorde de chegada. C#° leva a Dm7. As notas de C#° são Dó♯, Mi, Sol e Si♭. Compare com A7(b9), o V7 de Ré com 9ª menor: Lá, Dó♯, Mi, Sol e Si♭. Tirando o Lá, sobram exatamente as notas do C#°.",
       "Ou seja, o diminuto ascendente é um dominante secundário disfarçado. Ele tem o mesmo trítono, Dó♯ e Sol, e resolve do mesmo jeito: Dó♯ sobe para Ré, Sol desce para Fá. A diferença é o baixo, que sobe meio tom em vez de saltar.",
       "Encadeando vários, o baixo vira uma escada cromática: C7M C#° Dm7 D#° Em7. O D#° (Ré♯, Fá♯, Lá, Dó) é o B7(b9) sem fundamental, preparando o Em7."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C#4",
        "E4",
        "G4",
        "Bb4"
       ],
       "chord": true,
       "labels": [
        "C#°"
       ],
       "caption": "C#°: Dó♯, Mi, Sol e Si♭, as notas de A7(b9) sem o Lá."
      }
     },
     {
      "title": "Descendente e auxiliar",
      "body": [
       "No diminuto descendente, a fundamental fica meio tom acima do acorde de chegada, e o baixo desce. Em Em7 Eb° Dm7 G7, o Eb° (Mi♭, Sol♭, Lá e Dó, na grafia prática; a rigor, Si♭♭ e Ré♭♭) é um acorde de passagem: não funciona como dominante do Dm7, só preenche o caminho cromático do baixo de Mi até Ré.",
       "No diminuto auxiliar, a fundamental é a mesma do acorde que ele enfeita. Em C7M C° C7M, o baixo fica parado em Dó e as vozes de cima se movem: Mi desce a Mi♭, Sol desce a Sol♭ e Si desce a Lá, voltando depois. É um bordado harmônico, comum em introduções e no choro.",
       "Para reconhecer cada tipo, olhe o baixo: subindo meio tom, ascendente; descendo meio tom, descendente; parado, auxiliar."
      ]
     },
     {
      "title": "SubV7: o dominante substituto",
      "body": [
       "Volte ao G7: Sol, Si, Ré e Fá. O trítono dele é Si e Fá. O Db7 tem Ré♭, Fá, Lá♭ e Dó♭, e Dó♭ soa igual a Si. Os dois acordes têm o mesmo trítono, com as notas trocando de papel: no G7, Si é a 3ª e Fá é a 7ª; no Db7, Fá é a 3ª e Dó♭ é a 7ª.",
       "Por isso o Db7 pode substituir o G7. Ele é o SubV7, cuja fundamental fica a um trítono da do V7. Ele resolve com o baixo descendo meio tom, Ré♭ para Dó, o que deixa a linha do baixo muito suave. O II-V-I vira Dm7 Db7 C7M.",
       "Todo dominante secundário tem o seu SubV7. Na cifra analítica, ele é indicado com uma seta tracejada até o acorde de resolução."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Alvo",
        "V7",
        "SubV7"
       ],
       "rows": [
        [
         "C7M",
         "G7",
         "Db7"
        ],
        [
         "Dm7",
         "A7",
         "Eb7"
        ],
        [
         "Em7",
         "B7",
         "F7"
        ],
        [
         "F7M",
         "C7",
         "Gb7"
        ],
        [
         "G7",
         "D7",
         "Ab7"
        ],
        [
         "Am7",
         "E7",
         "Bb7"
        ]
       ],
       "caption": "Cada alvo de Dó maior com o seu V7 e o seu SubV7, que fica sempre meio tom acima do alvo."
      }
     },
     {
      "title": "Acordes 7 que não são dominantes",
      "body": [
       "Nem todo acorde maior com 7ª menor é dominante. Para ter essa função, ele precisa resolver uma 5ª abaixo, ou meio tom abaixo no caso do SubV7. O bVII7 de empréstimo, Bb7 em Dó maior, vai para o I sem resolver o trítono do jeito dominante. No blues, o I7 e o IV7 são acordes de cor, não de tensão.",
       "Na hora de compor, use o diminuto quando quiser que o baixo ande por graus cromáticos, e o SubV7 quando quiser chegar à tônica por cima, meio tom acima dela. Os dois cabem em quase qualquer progressão que já tenha dominantes."
      ]
     }
    ],
    "points": [
     "Diminuto: três 3ªs menores empilhadas; divide a 8ª em partes iguais, então só existem três diferentes.",
     "Ascendente: meio tom abaixo do alvo; é o V7(b9) do alvo sem a fundamental.",
     "Descendente: meio tom acima do alvo, quase sempre como acorde de passagem.",
     "Auxiliar: mesma fundamental do acorde vizinho, saindo dele e voltando a ele.",
     "SubV7: a um trítono do V7, com o mesmo trítono; resolve descendo meio tom.",
     "Nem todo acorde 7 é dominante: o bVII7 de empréstimo e o IV7 do blues não resolvem como dominantes."
    ],
    "example": "No violão, toque C7M (x32000), C#° (xx2323) e Dm7 (xx0211). No C#°, as notas Mi, Si♭, Dó♯ e Sol são o A7(b9) sem o Lá, e o Dó♯ da 2ª corda, casa 2, resolve no Ré que a 4ª corda solta faz soar no Dm7."
   },
   "h-modulacao": {
    "intro": "Uma música pode começar num tom e terminar em outro. Mudar o centro tonal de forma duradoura se chama modulação. Para quem compõe, é uma ferramenta de contraste: um refrão num tom novo ganha brilho, uma parte B em outro centro soa como outra paisagem. Nesta aula você vai ver quais tons são mais próximos e como usar um acorde comum para fazer a passagem sem tranco.",
    "sections": [
     {
      "title": "Tonicizar ou modular",
      "body": [
       "Você já conhece a tonicização: um dominante secundário faz um acorde soar como tônica por um instante, e logo a música volta ao tom. Na modulação, o novo centro fica. A melodia e os acordes passam a girar em torno da nova tônica, e o ouvido aceita esse novo ponto de repouso.",
       "O que confirma a modulação é uma cadência no tom novo, em geral um II-V-I, seguida de alguns compassos que permanecem nele. Sem essa permanência, o que houve foi só uma tonicização."
      ]
     },
     {
      "title": "Tons vizinhos",
      "body": [
       "Alguns tons são mais próximos que outros. Os tons vizinhos de um tom têm armaduras que diferem em no máximo um acidente. Como a escala muda pouco, a maioria dos acordes é igual, e a passagem soa natural.",
       "Dó maior tem cinco vizinhos: o relativo, Lá menor, com a mesma armadura; o tom da dominante, Sol maior, com um sustenido; o tom da subdominante, Fá maior, com um bemol; e os relativos desses dois, Mi menor e Ré menor.",
       "Uma regra prática: as tônicas dos tons vizinhos de um tom maior são os acordes maiores e menores do seu campo. Em Dó maior: Dm, Em, F, G e Am."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Tom",
        "Armadura",
        "Relação com Dó maior"
       ],
       "rows": [
        [
         "Lá menor",
         "nenhum acidente",
         "relativo"
        ],
        [
         "Sol maior",
         "Fá♯",
         "dominante"
        ],
        [
         "Mi menor",
         "Fá♯",
         "relativo da dominante"
        ],
        [
         "Fá maior",
         "Si♭",
         "subdominante"
        ],
        [
         "Ré menor",
         "Si♭",
         "relativo da subdominante"
        ]
       ],
       "caption": "Os cinco tons vizinhos de Dó maior: cada armadura difere em no máximo um acidente."
      }
     },
     {
      "title": "O acorde pivô",
      "body": [
       "O jeito mais suave de modular é pelo acorde comum, também chamado pivô: um acorde que existe nos dois tons. Ele chega com a função que tem no tom antigo e sai com a função que tem no tom novo.",
       "Compare os campos de Dó maior (C7M, Dm7, Em7, F7M, G7, Am7, Bm7(b5)) e de Sol maior (G7M, Am7, Bm7, C7M, D7, Em7, F#m7(b5)). Três tétrades são comuns aos dois: C7M, Em7 e Am7.",
       "Na progressão C7M Am7 D7 G7M, o Am7 chega como VIm7 de Dó e sai como IIm7 de Sol. O D7 traz o Fá♯, a nota que separa os dois tons, e o G7M confirma a nova tônica. Am7, D7 e G7M formam um II-V-I em Sol."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Acorde",
        "Em Dó maior",
        "Em Sol maior"
       ],
       "rows": [
        [
         "C7M",
         "I7M",
         "IV7M"
        ],
        [
         "Em7",
         "IIIm7",
         "VIm7"
        ],
        [
         "Am7",
         "VIm7",
         "IIm7"
        ]
       ],
       "caption": "Tétrades comuns a Dó maior e Sol maior: qualquer uma pode servir de pivô."
      }
     },
     {
      "title": "Indo para um tom menor",
      "body": [
       "O processo é o mesmo para um vizinho menor. De Dó maior para Mi menor, o Am7 serve de pivô: é VIm7 em Dó e IVm7 em Mi menor. Depois dele, o II-V menor, F#m7(b5) B7, leva ao Em7.",
       "O B7 traz o Ré♯, sensível de Mi, que vem da escala menor harmônica. Em tom menor, a cadência que confirma o centro é IIm7(b5) V7 Im, e o V7 tem sempre 3ª maior, mesmo que a escala natural não tenha essa nota."
      ]
     },
     {
      "title": "Modulação direta e o caminho de volta",
      "body": [
       "Nem toda modulação precisa de pivô. Na modulação direta, o tom novo começa de uma vez, quase sempre no início de uma parte nova da música. Subir meio tom ou um tom no último refrão é um recurso comum, que dá energia, mas pode soar previsível se usado sem cuidado.",
       "Para voltar ao tom original, use o mesmo raciocínio. Em Sol maior, o Em7 também é IIIm7 de Dó: siga com Dm7 G7 C7M e o centro volta a ser Dó.",
       "Ao compor, faça a nota nova aparecer logo depois do pivô, na melodia ou no acorde. Para Sol maior, essa nota é o Fá♯, que no violão aparece na 1ª corda, casa 2, dentro do D7."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 4,
         "fret": 0,
         "label": "D"
        },
        {
         "string": 3,
         "fret": 2,
         "label": "A"
        },
        {
         "string": 2,
         "fret": 1,
         "label": "C"
        },
        {
         "string": 1,
         "fret": 2,
         "label": "F#"
        }
       ],
       "caption": "D7 no violão (xx0212). O Fá♯ da 1ª corda é a nota que anuncia Sol maior."
      }
     }
    ],
    "points": [
     "Modular é trocar o centro tonal de forma duradoura; tonicizar é destacar um acorde por um instante.",
     "Tons vizinhos diferem em no máximo um acidente. Vizinhos de Dó maior: Lá menor, Sol maior, Mi menor, Fá maior e Ré menor.",
     "Acorde pivô: pertence aos dois tons e muda de função na passagem.",
     "O novo tom se firma com uma cadência nele, em geral II-V-I, e com permanência.",
     "Modulação direta: o tom novo começa sem pivô, comum entre partes da música."
    ],
    "example": "No violão, toque C, Am, D7 (xx0212) e G, e continue alguns compassos em Sol maior com Em, Am, D7 e G. No D7, o Fá♯ da 1ª corda, casa 2, é a nota nova que anuncia o tom de Sol."
   },
   "h-modal": {
    "intro": "Nem toda música gira em torno de um V7 que resolve na tônica. Muito do baião, do jazz e do rock se firma num modo: um centro que se sustenta pela repetição e por uma nota de cor própria. Nesta aula você vai ver como funciona a harmonia modal, como identificar a nota característica de cada modo e como escolher acordes que façam o modo soar.",
    "sections": [
     {
      "title": "Tonal e modal",
      "body": [
       "Na harmonia tonal, o centro é confirmado pela cadência: o V7, com o trítono entre a 3ª e a 7ª, pede resolução na tônica. Na harmonia modal, o centro se firma de outro jeito: pela insistência no acorde da tônica, por uma nota pedal no baixo e por acordes que realçam a cor do modo.",
       "Um modo é uma escala vista a partir de um ponto de partida. As notas de Dó maior, começando em Ré, formam Ré dórico; começando em Mi, Mi frígio; e assim por diante. Cada modo tem uma combinação própria de intervalos a partir da tônica."
      ]
     },
     {
      "title": "A nota característica",
      "body": [
       "Cada modo tem uma nota característica: a que o distingue da escala maior ou da menor natural mais parecida. O dórico é um menor com 6ª maior. O frígio é um menor com 2ª menor. O lídio é um maior com 4ª aumentada. O mixolídio é um maior com 7ª menor. O eólio é o próprio menor natural, e o lócrio, com 2ª menor e 5ª diminuta, quase nunca funciona como centro.",
       "É essa nota que você precisa fazer soar. Se ela some, o dórico vira um menor qualquer e o mixolídio vira um maior qualquer."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Modo",
        "Tônica",
        "Base",
        "Nota característica"
       ],
       "rows": [
        [
         "Jônio",
         "Dó",
         "maior",
         "referência"
        ],
        [
         "Dórico",
         "Ré",
         "menor",
         "6ª maior (Si)"
        ],
        [
         "Frígio",
         "Mi",
         "menor",
         "2ª menor (Fá)"
        ],
        [
         "Lídio",
         "Fá",
         "maior",
         "4ª aumentada (Si)"
        ],
        [
         "Mixolídio",
         "Sol",
         "maior",
         "7ª menor (Fá)"
        ],
        [
         "Eólio",
         "Lá",
         "menor",
         "6ª menor (Fá)"
        ],
        [
         "Lócrio",
         "Si",
         "diminuto",
         "5ª diminuta (Fá)"
        ]
       ],
       "caption": "Os sete modos a partir das notas de Dó maior, com a nota que dá cor a cada um."
      }
     },
     {
      "title": "Ré dórico na prática",
      "body": [
       "Ré dórico tem as notas Ré, Mi, Fá, Sol, Lá, Si e Dó. Comparado com Ré menor natural, que tem Si♭, a diferença é o Si, a 6ª maior. Ela dá ao dórico um ar menor mais claro, menos triste.",
       "Os acordes que contêm o Si são os que mostram o modo: G (Sol, Si, Ré) e Em7 (Mi, Sol, Si, Ré). A alternância Dm7 G é o desenho dórico mais usado: o Si aparece no G, e o Dm7 volta como repouso.",
       "Evite o G7 ou o Bm7(b5) indo para C. Neles, Si e Fá formam o trítono, que puxa o ouvido para Dó maior e desfaz a sensação de Ré como centro."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "D4",
        "E4",
        "F4",
        "G4",
        "A4",
        "B4",
        "C5",
        "D5"
       ],
       "chord": false,
       "labels": [
        "1",
        "2",
        "b3",
        "4",
        "5",
        "6M",
        "b7",
        "8"
       ],
       "caption": "Ré dórico. O Si, 6ª maior, é a nota que separa o dórico do menor natural."
      }
     },
     {
      "title": "Outros modos, outros acordes",
      "body": [
       "O raciocínio vale para qualquer modo: ache a nota característica e destaque os acordes que a contêm, sem deixar o trítono resolver como dominante.",
       "Mi frígio: alterne Em e F; o F traz o Fá, a 2ª menor. Fá lídio: alterne F7M e G; o G traz o Si, a 4ª aumentada. Sol mixolídio: alterne G e F, ou G e Dm7; ambos trazem o Fá, a 7ª menor. Aqui o G7 pode ser a própria tônica, desde que não resolva em C. Lá eólio: Am, F7M e G, com o Fá como 6ª menor.",
       "Repare que, nos modos de Dó maior, a nota característica é quase sempre Si ou Fá, justamente as notas do trítono. Por isso o trítono pede cuidado: ele é ao mesmo tempo a cor do modo e o caminho de volta ao tonal."
      ]
     },
     {
      "title": "Firmar o centro",
      "body": [
       "Três recursos seguram a tônica modal. A nota pedal: o baixo sustenta a tônica enquanto os acordes mudam por cima. O vamp: dois acordes alternados em loop, como Dm7 G. E a cadência modal: chegar à tônica a partir do acorde que tem a nota característica, como G para Dm7 em Ré dórico ou F para Em em Mi frígio.",
       "No baixo, a escala de Ré dórico cabe nas duas cordas mais agudas, a partir da 2ª corda solta. Use-a para criar linhas que passem pelo Si e voltem ao Ré."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "baixo",
       "dots": [
        {
         "string": 2,
         "fret": 0,
         "label": "1"
        },
        {
         "string": 2,
         "fret": 2,
         "label": "2"
        },
        {
         "string": 2,
         "fret": 3,
         "label": "b3"
        },
        {
         "string": 1,
         "fret": 0,
         "label": "4"
        },
        {
         "string": 1,
         "fret": 2,
         "label": "5"
        },
        {
         "string": 1,
         "fret": 4,
         "label": "6M"
        },
        {
         "string": 1,
         "fret": 5,
         "label": "b7"
        },
        {
         "string": 1,
         "fret": 7,
         "label": "8"
        }
       ],
       "caption": "Ré dórico no baixo, nas 2ª e 1ª cordas. O 6M, Si, é a nota característica."
      }
     }
    ],
    "points": [
     "No modal, o centro se firma por repetição, pedal e nota característica, não pelo V7 resolvendo.",
     "Dórico: menor com 6ª maior. Frígio: menor com 2ª menor. Lídio: maior com 4ª aumentada. Mixolídio: maior com 7ª menor.",
     "A partir de cada grau de Dó maior: Ré dórico, Mi frígio, Fá lídio, Sol mixolídio, Lá eólio, Si lócrio.",
     "Destaque os acordes que contêm a nota característica, como o G em Ré dórico.",
     "Um V7 resolvendo na tônica soa tonal e apaga a cor do modo."
    ],
    "example": "No baixo, sustente um pedal de Ré na 2ª corda solta enquanto o violão alterna Dm7 (xx0211) e G (320003). Ouça o Si da 2ª corda solta do violão colorindo o Ré menor."
   },
   "h-escalas-acorde": {
    "intro": "Improvisar bem não é correr por uma escala: é escolher notas que conversam com o acorde do momento. Nesta aula você vai ver qual escala combina com cada acorde do campo maior, como separar as notas em notas do acorde, tensões e notas evitadas, e como as pentatônicas dão um ponto de partida seguro. O mesmo raciocínio serve para compor melodias sobre uma harmonia.",
    "sections": [
     {
      "title": "Três tipos de nota",
      "body": [
       "A escala de acorde é a escala que soa bem sobre um acorde específico. Ela tem sete notas, e cada uma tem um papel. As notas do acorde, fundamental, 3ª, 5ª e 7ª, são pontos de apoio: você pode parar nelas à vontade. As tensões, 9ª, 11ª e 13ª, colorem o acorde sem brigar com ele. As notas evitadas soam como choque quando você repousa nelas.",
       "A nota evitada costuma ficar meio tom acima de uma nota do acorde. Sobre C7M, o Fá está meio tom acima do Mi, a 3ª; parado ali, ele forma uma 9ª menor com o Mi e parece um erro. Tocado de passagem, entre duas notas do acorde, ele soa normal."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "D4",
        "E4",
        "F4",
        "G4",
        "A4",
        "B4",
        "C5"
       ],
       "chord": false,
       "labels": [
        "1",
        "9",
        "3",
        "ev",
        "5",
        "13",
        "7M",
        "8"
       ],
       "caption": "Dó jônio sobre C7M: notas do acorde, tensões 9 e 13, e o Fá como nota evitada (ev)."
      }
     },
     {
      "title": "Uma escala para cada grau",
      "body": [
       "No campo maior, a escala de cada acorde é o modo que começa no seu grau. Em Dó maior, todas usam as mesmas sete notas; o que muda é qual nota é o centro e quais são apoio, tensão ou evitada.",
       "Por isso, sobre Dm7 G7 C7M você pode tocar as notas de Dó maior o tempo todo. A diferença está em onde você repousa: em cada acorde, mire as notas do próprio acorde nos tempos fortes."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Acorde",
        "Escala",
        "Tensões",
        "Evitadas"
       ],
       "rows": [
        [
         "C7M",
         "Dó jônio",
         "9, 13",
         "11"
        ],
        [
         "Dm7",
         "Ré dórico",
         "9, 11",
         "13, em geral"
        ],
        [
         "Em7",
         "Mi frígio",
         "11",
         "b9, b13"
        ],
        [
         "F7M",
         "Fá lídio",
         "9, #11, 13",
         "nenhuma"
        ],
        [
         "G7",
         "Sol mixolídio",
         "9, 13",
         "11"
        ],
        [
         "Am7",
         "Lá eólio",
         "9, 11",
         "b13"
        ],
        [
         "Bm7(b5)",
         "Si lócrio",
         "11, b13",
         "b9"
        ]
       ],
       "caption": "Escala de cada acorde do campo de Dó maior, com tensões disponíveis e notas evitadas."
      }
     },
     {
      "title": "Dominantes com outras cores",
      "body": [
       "O V7 que resolve num acorde maior usa mixolídio. Quando o dominante resolve num acorde menor, a escala muda para acompanhar o tom de chegada. E7 indo para Am7 pede Mi mixolídio com 9ª menor e 13ª menor: Mi, Fá, Sol♯, Lá, Si, Dó, Ré. São as notas de Lá menor harmônica, começando no Mi.",
       "Os dominantes secundários seguem a mesma lógica: use a escala do tom momentâneo. A7 indo para Dm7 usa Lá, Si♭, Dó♯, Ré, Mi, Fá, Sol. D7 indo para G7 usa Ré mixolídio, com o Fá♯.",
       "O SubV7 pede o lídio com 7ª menor. Sobre Db7 indo para C7M: Ré♭, Mi♭, Fá, Sol, Lá♭, Si♭, Dó♭. O Sol, 4ª aumentada de Ré♭, é a 5ª do C7M de chegada e soa natural."
      ]
     },
     {
      "title": "O caminho das notas-guia",
      "body": [
       "No II-V-I, a 3ª e a 7ª de cada acorde formam linhas que andam pouco. A 7ª do Dm7, Dó, desce meio tom para o Si, 3ª do G7. A 7ª do G7, Fá, desce meio tom para o Mi, 3ª do C7M. Enquanto isso, a 3ª do Dm7, Fá, segue como 7ª do G7, e o Si continua como 7ª do C7M.",
       "Usar essas notas-guia nos tempos fortes faz o improviso desenhar a harmonia mesmo sem acompanhamento. É também um ótimo jeito de criar melodias para uma progressão que você compôs."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "F4",
        "C5",
        "F4",
        "B4",
        "E4",
        "B4"
       ],
       "chord": false,
       "labels": [
        "Dm7 3",
        "Dm7 7",
        "G7 7",
        "G7 3",
        "C7M 3",
        "C7M 7"
       ],
       "caption": "Notas-guia no II-V-I: em cada par, a 3ª e a 7ª do acorde. As mudanças são de meio tom ou nenhuma."
      }
     },
     {
      "title": "Pentatônicas: o ponto de partida",
      "body": [
       "A pentatônica tem cinco notas e nenhum semitom, então não tem nota evitada sobre os acordes certos. A pentatônica maior usa os graus 1, 2, 3, 5 e 6: Dó maior pentatônica é Dó, Ré, Mi, Sol, Lá. A pentatônica menor usa 1, b3, 4, 5 e b7: Lá menor pentatônica é Lá, Dó, Ré, Mi, Sol. São as mesmas cinco notas, com centros diferentes.",
       "Sobre C7M, a pentatônica de Dó maior dá 1, 9, 3, 5 e 13, sem o Fá. Sobre Am7, a de Lá menor dá 1, b3, 11, 5 e b7. Sobre G7, a de Sol maior dá 1, 9, 3, 5 e 13. Sobre Dm7, use a de Ré menor.",
       "No violão, a forma de Lá menor pentatônica na casa 5 é a porta de entrada: duas notas por corda, fácil de memorizar."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 6,
         "fret": 5,
         "label": "A"
        },
        {
         "string": 6,
         "fret": 8,
         "label": "C"
        },
        {
         "string": 5,
         "fret": 5,
         "label": "D"
        },
        {
         "string": 5,
         "fret": 7,
         "label": "E"
        },
        {
         "string": 4,
         "fret": 5,
         "label": "G"
        },
        {
         "string": 4,
         "fret": 7,
         "label": "A"
        },
        {
         "string": 3,
         "fret": 5,
         "label": "C"
        },
        {
         "string": 3,
         "fret": 7,
         "label": "D"
        },
        {
         "string": 2,
         "fret": 5,
         "label": "E"
        },
        {
         "string": 2,
         "fret": 8,
         "label": "G"
        },
        {
         "string": 1,
         "fret": 5,
         "label": "A"
        },
        {
         "string": 1,
         "fret": 8,
         "label": "C"
        }
       ],
       "caption": "Lá menor pentatônica na casa 5. As mesmas notas formam Dó maior pentatônica."
      }
     }
    ],
    "points": [
     "I7M jônio, IIm7 dórico, IIIm7 frígio, IV7M lídio, V7 mixolídio, VIm7 eólio, VIIm7(b5) lócrio.",
     "Nota evitada: meio tom acima de uma nota do acorde. Use de passagem, sem repousar nela.",
     "Dominante que resolve em acorde menor pede mixolídio com 9ª menor e 13ª menor.",
     "Notas-guia: 3ª e 7ª de cada acorde, ligadas por meio tom no II-V-I.",
     "Pentatônica maior: 1, 2, 3, 5, 6. Pentatônica menor: 1, b3, 4, 5, b7."
    ],
    "example": "No violão, sobre G7, toque Sol mixolídio a partir da 6ª corda, casa 3, e mire nos tempos fortes o Si (5ª corda, casa 2) e o Fá (4ª corda, casa 3), as notas do trítono."
   },
   "r-valores": {
    "intro": "Toda nota escrita diz duas coisas: qual som tocar e quanto tempo ele dura. Esta aula trata da segunda parte, os valores rítmicos. Você vai ver como as figuras se dividem, como as pausas medem o silêncio e como o ponto e a ligadura criam durações que nenhuma figura sozinha consegue mostrar. Para quem compõe, isso é a base de escrever uma ideia rítmica de modo que outra pessoa toque exatamente o que você imaginou.",
    "sections": [
     {
      "title": "Cada figura vale metade da anterior",
      "body": [
       "As figuras não têm duração fixa em segundos. Elas valem em relação umas às outras. A maior de uso comum é a semibreve, uma bolinha vazia sem haste. A mínima é a bolinha vazia com haste e vale metade da semibreve. A semínima tem a bolinha cheia e vale metade da mínima. A colcheia ganha uma bandeirola, e a semicolcheia, duas.",
       "Assim: 1 semibreve = 2 mínimas = 4 semínimas = 8 colcheias = 16 semicolcheias. Quando a semínima é o tempo, como em 4/4, a semibreve dura quatro tempos, a mínima dois, a colcheia meio e a semicolcheia um quarto de tempo.",
       "A divisão continua: a fusa tem três bandeirolas e vale metade da semicolcheia, e a semifusa tem quatro e vale metade da fusa. Elas aparecem em trechos rápidos e ornamentos. Colcheias e figuras menores vizinhas costumam ser unidas por barras em vez de bandeirolas, o que deixa ver o tempo de uma só olhada."
      ],
      "figure": {
       "type": "values",
       "levels": 5,
       "rests": true,
       "caption": "Cada linha dura o mesmo que a de cima, com o dobro de figuras. Ao lado, a pausa de cada valor."
      }
     },
     {
      "title": "Pausas: o silêncio também se conta",
      "body": [
       "Cada figura tem uma pausa de mesma duração. A pausa de semibreve é um retângulo pendurado abaixo da 4ª linha; a de mínima é um retângulo apoiado sobre a 3ª linha. Um truque para não confundir: a de semibreve, mais longa, pesa e fica pendurada. A pausa de semínima parece um raio, e as de colcheia e semicolcheia têm um e dois ganchos, como as bandeirolas.",
       "A pausa de semibreve tem um uso especial: no centro de um compasso vazio, ela indica o compasso inteiro em silêncio, seja ele 4/4, 3/4 ou 6/8. Durante a pausa, a contagem não para. É aí que muita gente se perde: o silêncio precisa ser contado com a mesma firmeza que o som."
      ]
     },
     {
      "title": "Ponto de aumento",
      "body": [
       "Um ponto à direita da figura soma a ela metade do seu valor. A mínima pontuada vale mínima mais semínima, ou seja, três semínimas. A semínima pontuada vale semínima mais colcheia, um tempo e meio em 4/4.",
       "A semínima pontuada seguida de colcheia é uma das células mais comuns da música: a nota longa começa no tempo e a colcheia cai na segunda metade do tempo seguinte, logo antes do próximo tempo. O ponto também vale para pausas: a pausa de semínima pontuada é um silêncio de um tempo e meio.",
       "Um segundo ponto soma metade do valor do primeiro. A semínima com dois pontos vale semínima, mais colcheia, mais semicolcheia: um tempo e três quartos. A mínima com dois pontos vale três semínimas e meia."
      ],
      "figure": {
       "type": "rhythm",
       "meter": "4/4",
       "items": [
        "minima.",
        "seminima",
        "|",
        "seminima.",
        "colcheia",
        "seminima.",
        "colcheia"
       ],
       "labels": [
        "1",
        "4",
        "1",
        "2e",
        "3",
        "4e"
       ],
       "caption": "Mínima pontuada dura três tempos. Semínima pontuada dura um tempo e meio; a colcheia entra na metade do tempo."
      }
     },
     {
      "title": "Ligadura de valor",
      "body": [
       "A ligadura é uma linha curva entre duas notas. Quando as duas têm a mesma altura, ela é uma ligadura de valor: você ataca só a primeira e sustenta o som pela soma das durações. Uma semínima ligada a uma colcheia soa igual a uma semínima pontuada.",
       "Se o ponto faz o mesmo, por que ligar? Primeiro, porque a ligadura atravessa a barra de compasso, e o ponto não. Uma nota que começa no tempo 4 e dura até o tempo 1 do compasso seguinte só pode ser escrita com ligadura. Segundo, porque a escrita deve mostrar o meio do compasso: em 4/4, uma nota que começa no 2º tempo e dura dois tempos costuma aparecer como duas semínimas ligadas, para que o leitor veja onde cai o tempo 3."
      ]
     },
     {
      "title": "Ligadura de expressão",
      "body": [
       "Quando a curva une notas de alturas diferentes, ela não soma nada: indica legato, isto é, tocar as notas sem separação entre elas. Muitas vezes ela envolve uma frase inteira.",
       "Cada instrumento resolve o legato de um jeito. Na flauta, só a primeira nota da ligadura é articulada com a língua, e as outras mudam apenas pelos dedos, com o ar contínuo. No violão e no baixo, o recurso mais próximo é o ligado de mão esquerda (martelar ou puxar a corda) ou o deslize, que trocam a nota sem novo ataque da mão direita. Em qualquer caso, olhe as cabeças das notas: mesma altura é valor, altura diferente é expressão."
      ]
     }
    ],
    "points": [
     "1 semibreve = 2 mínimas = 4 semínimas = 8 colcheias = 16 semicolcheias. Fusa e semifusa seguem dividindo por dois.",
     "Cada figura tem uma pausa de mesmo valor; a de semibreve também marca um compasso inteiro de silêncio.",
     "Ponto soma metade do valor: mínima pontuada = 3 semínimas. Duplo ponto soma ainda a metade do primeiro ponto.",
     "Ligadura de valor une notas iguais, soma as durações e pode atravessar a barra de compasso.",
     "Ligadura entre notas diferentes indica legato: tocar sem separar os sons."
    ],
    "example": "No baixo, em 4/4 com metrônomo a 70, toque o Lá da 3ª corda solta em mínima pontuada e semínima, contando 1, 2, 3, 4. No compasso seguinte, toque semínima pontuada e colcheia duas vezes, contando 1 e 2 e 3 e 4 e: a colcheia entra no e do 2 e no e do 4. Depois ligue a semínima do tempo 4 à primeira nota do compasso seguinte e deixe o som atravessar a barra."
   },
   "r-compasso": {
    "intro": "O compasso organiza os tempos em grupos que se repetem e dá à música o seu balanço. Uma valsa, um samba e um blues lento se distinguem, antes de tudo, pela forma como os tempos se agrupam e se dividem. Nesta aula você vai ler a fórmula de compasso, separar compassos simples de compostos e entender por que 3/4 e 6/8, com o mesmo número de colcheias, soam tão diferentes. Escolher o compasso certo é uma das primeiras decisões de quem compõe.",
    "sections": [
     {
      "title": "A fórmula de compasso",
      "body": [
       "No início da pauta aparecem dois números empilhados. Nos compassos simples, o de cima diz quantos tempos há em cada compasso, e o de baixo diz qual figura vale um tempo, pelo número que ela representa: 1 é a semibreve, 2 a mínima, 4 a semínima, 8 a colcheia e 16 a semicolcheia.",
       "Assim, 3/4 tem três tempos de semínima, e 2/2 tem dois tempos de mínima. O 2/2 também aparece como um C cortado por uma linha vertical, e o 4/4 como um C. As barras verticais separam os compassos, e a barra dupla, com o traço da direita mais grosso, marca o fim da peça."
      ]
     },
     {
      "title": "Compasso simples: tempo dividido em dois",
      "body": [
       "No compasso simples, cada tempo se divide naturalmente em duas partes iguais, e a unidade de tempo é uma figura sem ponto. Em 2/4, 3/4 e 4/4, o tempo é a semínima e se divide em duas colcheias. Para contar, use 1 e 2 e: o número no tempo e o e na metade dele.",
       "Pelo número de tempos, o compasso é binário (2), ternário (3) ou quaternário (4). O samba e o choro costumam ser escritos em 2/4, a valsa em 3/4, e o rock e o pop em 4/4."
      ],
      "figure": {
       "type": "rhythm",
       "meter": "3/4",
       "items": [
        "seminima",
        "seminima",
        "seminima",
        "|",
        "colcheia",
        "colcheia",
        "colcheia",
        "colcheia",
        "colcheia",
        "colcheia"
       ],
       "labels": [
        "1",
        "2",
        "3",
        "1",
        "e",
        "2",
        "e",
        "3",
        "e"
       ],
       "caption": "Em 3/4 há três tempos de semínima, e cada um se divide em duas colcheias."
      }
     },
     {
      "title": "Compasso composto: tempo dividido em três",
      "body": [
       "No compasso composto, cada tempo se divide em três partes iguais. A figura que vale um tempo precisa ser pontuada, porque só uma figura pontuada se divide em três: a semínima pontuada vale três colcheias.",
       "Aqui a fórmula engana. Em 6/8, o 6 não conta tempos: conta colcheias, que são as divisões. Para achar os tempos, divida o número de cima por 3. Então 6/8 é binário, com dois tempos de semínima pontuada; 9/8 é ternário e 12/8 é quaternário. O blues lento e muitas baladas em 12/8 vivem desse balanço de três em três."
      ],
      "figure": {
       "type": "meter",
       "meter": "6/8",
       "beats": [
        "forte",
        "fraco",
        "fraco",
        "meio-forte",
        "fraco",
        "fraco"
       ],
       "group": [
        3,
        3
       ],
       "caption": "6/8: seis colcheias em dois grupos de três. São dois tempos, cada um de semínima pontuada."
      }
     },
     {
      "title": "Compassos correspondentes",
      "body": [
       "Para cada compasso simples existe um composto com o mesmo número de tempos: são os compassos correspondentes. A unidade de tempo do composto é a do simples com um ponto.",
       "Para passar do simples ao correspondente composto, multiplique o número de cima por 3 e o de baixo por 2. De 2/4 você chega a 6/8; de 3/4, a 9/8; de 4/4, a 12/8. O caminho inverso divide por 3 e por 2. Na prática, uma levada em 2/4 com tercinas em todos os tempos soa como 6/8, e por isso muitos arranjadores preferem escrever direto no composto."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Tempos",
        "Simples",
        "Composto",
        "Tempo do composto"
       ],
       "rows": [
        [
         "2",
         "2/4",
         "6/8",
         "semínima pontuada"
        ],
        [
         "3",
         "3/4",
         "9/8",
         "semínima pontuada"
        ],
        [
         "4",
         "4/4",
         "12/8",
         "semínima pontuada"
        ],
        [
         "2",
         "2/2",
         "6/4",
         "mínima pontuada"
        ],
        [
         "3",
         "3/8",
         "9/16",
         "colcheia pontuada"
        ]
       ],
       "caption": "Simples e compostos correspondentes: mesmos tempos, divisão em 2 ou em 3."
      }
     },
     {
      "title": "3/4 ou 6/8?",
      "body": [
       "Os dois compassos têm seis colcheias, mas agrupadas de modo diferente. Em 3/4 são três tempos de duas colcheias: o pulso tem três batidas. Em 6/8 são dois tempos de três colcheias: o pulso tem duas batidas, mais largas, cada uma com um balanço interno de três.",
       "A escrita mostra isso pelas barras que unem as colcheias: em 3/4 elas vêm de duas em duas, em 6/8 de três em três. Quando você compõe, pergunte onde o corpo quer marcar o pulso. Se a resposta for em três lugares por compasso, é 3/4; se for em dois, com cada batida dividida em três, é 6/8."
      ],
      "figure": {
       "type": "rhythm",
       "meter": "6/8",
       "items": [
        "colcheia",
        "colcheia",
        "colcheia",
        "colcheia",
        "colcheia",
        "colcheia",
        "|",
        "seminima.",
        "seminima."
       ],
       "labels": [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "1",
        "4"
       ],
       "caption": "Em 6/8, as colcheias formam dois grupos de três. Cada grupo dura uma semínima pontuada."
      }
     }
    ],
    "points": [
     "Simples: tempo dividido em 2, unidade sem ponto. Composto: tempo dividido em 3, unidade pontuada.",
     "Binário, ternário e quaternário: 2, 3 ou 4 tempos, tanto no simples quanto no composto.",
     "No composto, o número de cima conta divisões: divida por 3 para achar os tempos.",
     "Do simples ao composto correspondente: número de cima vezes 3, de baixo vezes 2.",
     "3/4 e 6/8 têm seis colcheias, mas 3/4 tem três tempos e 6/8 tem dois."
    ],
    "example": "No violão, faça o acorde Em e toque seis colcheias seguidas, com metrônomo a 120 na colcheia. Primeiro acentue a 1ª e a 4ª colcheia, com o polegar no Mi da 6ª corda solta e os outros dedos nas cordas de cima: isso é 6/8. Depois acentue a 1ª, a 3ª e a 5ª: isso é 3/4. As notas são as mesmas; o pulso muda."
   },
   "r-metrica": {
    "intro": "Os tempos de um compasso não pesam igual. Alguns puxam o ouvido, outros preparam o próximo apoio. Métrica é essa organização de tempos fortes e fracos, e ela explica por que um mesmo grupo de notas pode soar estável ou cheio de balanço. Quando você entende onde mora o acento natural, entende também a síncope e o contratempo, dois recursos que dão vida ao samba, à bossa nova, ao funk e a quase toda música popular.",
    "sections": [
     {
      "title": "Tempos fortes e fracos",
      "body": [
       "O primeiro tempo de todo compasso é forte: é ele que o ouvido usa para perceber onde o compasso começa. No binário, a sequência é forte, fraco. No ternário, forte, fraco, fraco. No quaternário, forte, fraco, meio-forte, fraco: o 3º tempo tem um apoio secundário, mais leve que o 1º e mais firme que o 2º e o 4º.",
       "Isso não quer dizer que você deva tocar o 1º tempo mais alto sempre. A métrica é uma expectativa do ouvido, e a música pode confirmá-la ou contrariá-la. É justamente ao contrariar que surgem os efeitos mais interessantes."
      ],
      "figure": {
       "type": "meter",
       "meter": "4/4",
       "beats": [
        "forte",
        "fraco",
        "meio-forte",
        "fraco"
       ],
       "caption": "No quaternário, o 1º tempo é forte e o 3º é meio-forte; o 2º e o 4º são fracos."
      }
     },
     {
      "title": "A mesma lógica dentro do tempo",
      "body": [
       "Cada tempo também tem partes fortes e fracas. Dividido em duas colcheias, a primeira, que cai junto com o pulso, é a parte forte, e a segunda é a parte fraca. Dividido em quatro semicolcheias, a primeira é a mais forte, a terceira vem em seguida, e a segunda e a quarta são as mais fracas.",
       "No ternário, o padrão é o mesmo em escala maior: o 1º tempo apoia e os dois seguintes respondem. Pense na métrica como camadas: compasso, tempo e parte de tempo, cada uma com seu ponto de apoio no começo."
      ],
      "figure": {
       "type": "meter",
       "meter": "3/4",
       "beats": [
        "forte",
        "fraco",
        "fraco"
       ],
       "caption": "No ternário, um apoio forte seguido de dois tempos fracos."
      }
     },
     {
      "title": "Síncope",
      "body": [
       "Síncope é um som atacado num tempo ou parte fraca que se prolonga sobre o tempo ou parte forte seguinte. O acento natural cai num momento em que nada novo é atacado, e o ouvido sente o apoio deslocado.",
       "Em 2/4, a sequência colcheia, semínima, colcheia é uma síncope clássica: a semínima começa na metade do 1º tempo e atravessa o início do 2º. Dentro de um único tempo, semicolcheia, colcheia, semicolcheia faz o mesmo em escala menor: a colcheia começa na 2ª semicolcheia e cobre a 3ª, que é a parte mais forte depois do início. Essa célula é a base do samba e do choro.",
       "A síncope pode ser escrita com uma figura mais longa, como nesses exemplos, ou com uma ligadura de valor. Quando as duas porções da nota, antes e depois do apoio, têm a mesma duração, a síncope é chamada regular; quando são diferentes, irregular."
      ],
      "figure": {
       "type": "rhythm",
       "meter": "2/4",
       "items": [
        "colcheia",
        "seminima",
        "colcheia",
        "|",
        "semicolcheia",
        "colcheia",
        "semicolcheia",
        "colcheia",
        "colcheia"
       ],
       "caption": "No 1º compasso, a semínima atravessa o 2º tempo. No 2º compasso, a colcheia do meio atravessa a metade do 1º tempo."
      }
     },
     {
      "title": "Contratempo",
      "body": [
       "Contratempo é um som atacado na parte fraca, com pausa na parte forte. A diferença para a síncope é simples: na síncope o som está soando quando chega o apoio; no contratempo, o apoio fica em silêncio.",
       "Em 2/4, pausa de colcheia e colcheia em cada tempo é o contratempo mais comum, aquele das batidas no ar entre os pulsos. Em semicolcheias, a pausa ocupa a primeira de cada par. Para tocar bem, conte o tempo forte mesmo quando ele está em silêncio: marque o pulso com o pé e deixe a mão atacar entre as marcações."
      ],
      "figure": {
       "type": "rhythm",
       "meter": "2/4",
       "items": [
        "p-colcheia",
        "colcheia",
        "p-colcheia",
        "colcheia",
        "|",
        "p-semicolcheia",
        "semicolcheia",
        "p-semicolcheia",
        "semicolcheia",
        "p-semicolcheia",
        "semicolcheia",
        "p-semicolcheia",
        "semicolcheia"
       ],
       "caption": "Contratempo: a pausa ocupa a parte forte e o som entra na parte fraca."
      }
     },
     {
      "title": "Na composição",
      "body": [
       "Uma melodia só com notas nos tempos fortes soa firme, mas pode ficar rígida. Deslocar algumas notas para a parte fraca, com síncope ou contratempo, cria movimento sem mudar nenhuma altura. Um recurso muito usado é a antecipação: a nota ou o acorde do próximo compasso chega meia batida antes, ligado sobre a barra. No baixo, antecipar a fundamental do acorde seguinte é uma marca de vários estilos brasileiros."
      ]
     }
    ],
    "points": [
     "Binário: forte, fraco. Ternário: forte, fraco, fraco. Quaternário: forte, fraco, meio-forte, fraco.",
     "Dentro do tempo, a primeira parte é a forte e as seguintes são fracas.",
     "Síncope: ataque no fraco, prolongado sobre o forte seguinte por ligadura ou por figura mais longa.",
     "Contratempo: pausa no tempo ou parte forte e som na parte fraca.",
     "Semicolcheia, colcheia, semicolcheia num só tempo é a síncope típica do samba e do choro."
    ],
    "example": "No baixo, em 2/4 com metrônomo a 60, toque o Ré da 2ª corda solta em semicolcheia, colcheia, semicolcheia no 1º tempo e duas colcheias no 2º, marcando o pulso com o pé. A colcheia do meio é a síncope: ela começa logo depois do pé e continua soando na metade do tempo, sem novo ataque. Depois troque por pausa de colcheia e colcheia em cada tempo, o contratempo."
   },
   "r-quialteras": {
    "intro": "Nas figuras comuns, tudo se divide por dois: a semínima em duas colcheias, a colcheia em duas semicolcheias. Mas a música muitas vezes pede três notas onde caberiam duas, ou cinco onde caberiam quatro. A quiáltera resolve isso: é um grupo de notas que divide um valor num número de partes diferente do normal. Saber ler e sentir quiálteras abre espaço para fraseados mais soltos, viradas de bateria, linhas de baixo com balanço e melodias que fogem do quadrado.",
    "sections": [
     {
      "title": "O que é uma quiáltera",
      "body": [
       "A quiáltera aparece como um grupo de figuras com um número em cima ou embaixo, às vezes com um colchete. O número diz quantas notas há no grupo, e o grupo ocupa a duração de um número menor ou maior de figuras iguais. Dentro dele, todas as notas duram o mesmo.",
       "A regra prática: as figuras usadas são as da divisão normal mais próxima. Três notas no lugar de duas colcheias são escritas como colcheias; seis no lugar de quatro semicolcheias, como semicolcheias. O número é que avisa que a conta mudou."
      ]
     },
     {
      "title": "Tercina",
      "body": [
       "A tercina é a quiáltera mais comum: três notas iguais no lugar de duas. A tercina de colcheias ocupa uma semínima; a de semínimas ocupa uma mínima; a de semicolcheias ocupa uma colcheia.",
       "Ela traz a divisão ternária, própria dos compassos compostos, para dentro de um compasso simples. Um 2/4 com tercinas de colcheias em todos os tempos soa exatamente como um 6/8. Por isso a figura ao lado, em 6/8, mostra o som que você deve imaginar: cada tempo partido em três partes iguais. Na tercina, só a primeira nota coincide com o pulso."
      ],
      "figure": {
       "type": "rhythm",
       "meter": "6/8",
       "items": [
        "colcheia",
        "colcheia",
        "colcheia",
        "colcheia",
        "colcheia",
        "colcheia",
        "|",
        "colcheia",
        "colcheia",
        "colcheia",
        "seminima."
       ],
       "labels": [
        "1",
        "·",
        "·",
        "2",
        "·",
        "·",
        "1",
        "·",
        "·",
        "2"
       ],
       "caption": "Seis colcheias em 6/8 soam como duas tercinas de colcheias em 2/4: cada tempo em três partes."
      }
     },
     {
      "title": "Três contra dois",
      "body": [
       "O desafio é alternar duas colcheias e uma tercina sem perder o pulso. Imagine o tempo como uma linha: as colcheias caem no começo e na metade; a tercina cai no começo, a um terço e a dois terços. Só o começo é comum aos dois.",
       "Pratique com metrônomo lento: um tempo com duas notas, o seguinte com três, sem acelerar. O erro típico é apressar a tercina ou fazer a última nota curta demais. Outra armadilha é a tercina de semínimas: três notas em dois tempos, em que a 2ª entra antes do 2º tempo e a 3ª depois dele. Pense nela como seis colcheias de tercina, tocando uma sim e uma não."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Posição no tempo",
        "Duas colcheias",
        "Tercina"
       ],
       "rows": [
        [
         "início (0)",
         "1ª nota",
         "1ª nota"
        ],
        [
         "um terço",
         "-",
         "2ª nota"
        ],
        [
         "metade",
         "2ª nota",
         "-"
        ],
        [
         "dois terços",
         "-",
         "3ª nota"
        ]
       ],
       "caption": "Onde cada nota cai dentro de um tempo de semínima. Só a primeira coincide."
      }
     },
     {
      "title": "Duína, quartina e grupos maiores",
      "body": [
       "No compasso composto, o caminho é o inverso. A duína põe duas notas iguais no lugar de três colcheias, ou seja, no tempo de uma semínima pontuada. A quartina põe quatro no mesmo espaço. As duas levam a divisão binária para dentro de um compasso ternário.",
       "Há também grupos de cinco, seis e sete notas, em geral no espaço de quatro: quintina, sextina e septina. A sextina de semicolcheias soa como duas tercinas seguidas, e o número 6 sobre o grupo ajuda a ler. Dentro de qualquer quiáltera podem aparecer pausas, figuras maiores e ligaduras, desde que a soma interna respeite o grupo."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Grupo",
        "Notas",
        "No lugar de",
        "Ocupa"
       ],
       "rows": [
        [
         "Tercina",
         "3 colcheias",
         "2 colcheias",
         "1 semínima"
        ],
        [
         "Tercina",
         "3 semínimas",
         "2 semínimas",
         "1 mínima"
        ],
        [
         "Duína",
         "2 colcheias",
         "3 colcheias",
         "semínima pont."
        ],
        [
         "Quartina",
         "4 colcheias",
         "3 colcheias",
         "semínima pont."
        ],
        [
         "Quintina",
         "5 semicolcheias",
         "4 semicolcheias",
         "1 semínima"
        ],
        [
         "Sextina",
         "6 semicolcheias",
         "4 semicolcheias",
         "1 semínima"
        ],
        [
         "Septina",
         "7 semicolcheias",
         "4 semicolcheias",
         "1 semínima"
        ]
       ],
       "caption": "As quiálteras mais usadas e o espaço que cada uma ocupa."
      }
     },
     {
      "title": "Quiálteras na composição",
      "body": [
       "Uma tercina no fim de uma frase em 4/4 desacelera ou empurra a melodia de um jeito que colcheias retas não conseguem. Tercinas de semínimas sobre um acompanhamento em colcheias criam uma tensão elegante, muito usada em baladas e no jazz. E o balanço do swing e do blues é, na essência, uma tercina com a nota do meio ligada à primeira: semínima mais colcheia dentro do grupo de três. Muitas partituras escrevem colcheias comuns e apenas indicam esse balanço no início."
      ]
     }
    ],
    "points": [
     "Tercina de colcheias: três colcheias no tempo de uma semínima. Só a primeira cai no pulso.",
     "Tercina de semínimas: três semínimas no tempo de uma mínima.",
     "Duína: 2 no lugar de 3. Quartina: 4 no lugar de 3. Ambas em compasso composto.",
     "Quintina, sextina e septina: 5, 6 ou 7 notas, em geral no lugar de 4.",
     "O número marca o grupo; dentro dele pode haver pausas, figuras maiores e ligaduras."
    ],
    "example": "No violão, com o acorde Em e metrônomo a 60, toque com palheta ou com os dedos alternados: no 1º tempo duas colcheias, no 2º uma tercina, no 3º duas colcheias, no 4º outra tercina. Depois toque uma tercina de semínimas nos tempos 1 e 2, três batidas iguais em dois cliques, e confira que só a primeira coincide com o metrônomo."
   },
   "r-andamento": {
    "intro": "O mesmo trecho tocado devagar ou depressa muda de caráter: um tema calmo pode virar dança, e uma levada agitada pode virar balada. Andamento é a velocidade do pulso, e a partitura tem duas formas de indicá-lo: números de metrônomo e termos italianos. Nesta aula você vai aprender a ler as duas, a seguir as mudanças de andamento e a conhecer a chamada teoria alemã dos compassos, outro modo de explicar onde caem os acentos.",
    "sections": [
     {
      "title": "Pulso e metrônomo",
      "body": [
       "A indicação mais precisa é a de metrônomo: uma figura seguida de um número, como semínima = 90. Ela diz que cabem 90 semínimas num minuto. Quanto maior o número, mais rápido.",
       "A figura escolhida costuma ser a unidade de tempo do compasso. Em 6/8, o comum é semínima pontuada = 60, e não colcheia = 180, embora as duas indiquem a mesma velocidade. Em 2/2, a referência é a mínima. Ao estudar, ajuste o metrônomo para o pulso que você sente; num 6/8 lento, pode ajudar ouvir o clique em cada colcheia."
      ]
     },
     {
      "title": "Os termos italianos",
      "body": [
       "Os termos tradicionais vêm do italiano e indicam, além da velocidade, um caráter. Do mais lento ao mais rápido: Largo, Lento, Adagio, Andante, Moderato, Allegro e Presto. Andante quer dizer andando: um passo tranquilo. Allegro quer dizer alegre e virou sinônimo de rápido.",
       "As faixas de metrônomo são aproximadas e variam entre edições e épocas. Existem formas intermediárias, como Larghetto, um pouco menos lento que Largo, e Allegretto, um pouco menos rápido que Allegro. Modificadores também aparecem: molto (muito), poco (pouco) e ma non troppo (mas não demais), como em Allegro ma non troppo."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Termo",
        "Sentido",
        "Semínima (aprox.)"
       ],
       "rows": [
        [
         "Largo",
         "amplo, muito lento",
         "40 a 60"
        ],
        [
         "Lento",
         "lento",
         "45 a 60"
        ],
        [
         "Adagio",
         "à vontade, lento",
         "65 a 75"
        ],
        [
         "Andante",
         "andando",
         "75 a 105"
        ],
        [
         "Moderato",
         "moderado",
         "105 a 120"
        ],
        [
         "Allegro",
         "alegre, rápido",
         "120 a 160"
        ],
        [
         "Presto",
         "muito rápido",
         "170 a 200"
        ]
       ],
       "caption": "Termos de andamento do mais lento ao mais rápido, com faixas aproximadas."
      }
     },
     {
      "title": "Mudanças de andamento",
      "body": [
       "Accelerando (accel.) acelera aos poucos. Ritardando (rit.) e rallentando (rall.) desaceleram aos poucos, e são comuns no fim de seções e da peça. A tempo devolve o andamento que valia antes da mudança, e Tempo I volta ao andamento do início.",
       "Più mosso pede mais movimento e meno mosso, menos, ambos de forma imediata. Rubato permite flexibilizar o tempo, adiantando e atrasando notas pela expressão, sem perder o pulso geral. Na composição, um rit. bem colocado sinaliza o fim de uma ideia melhor que qualquer pausa."
      ]
     },
     {
      "title": "A teoria alemã dos compassos",
      "body": [
       "Na classificação usual, simples e composto se distinguem pela divisão do tempo: em dois ou em três. A teoria alemã usa outro critério: o número de acentos fortes. Para ela, compasso simples é o que tem um só tempo forte, ou seja, o binário e o ternário. Compasso composto é a soma de simples.",
       "Assim, 4/4 é composto, porque é 2/4 mais 2/4. O início da segunda metade recebe o acento meio-forte: mais fraco que o 1º tempo, mais forte que os outros. A teoria explica, portanto, por que o 3º tempo do quaternário tem aquele apoio secundário."
      ],
      "figure": {
       "type": "meter",
       "meter": "4/4",
       "beats": [
        "forte",
        "fraco",
        "meio-forte",
        "fraco"
       ],
       "group": [
        2,
        2
       ],
       "caption": "Pela teoria alemã, 4/4 é a soma de dois 2/4; o início do segundo grupo é meio-forte."
      }
     },
     {
      "title": "Compostos pela soma",
      "body": [
       "A mesma ideia vale para 6/8, visto como 3/8 mais 3/8: forte na 1ª colcheia e meio-forte na 4ª. O 9/8 soma três grupos de 3/8 e o 12/8 soma quatro. As duas teorias chegam aos mesmos acentos na prática; mudam apenas o nome e a explicação. Ao ler outros textos, confira qual das duas o autor usa, para não estranhar um 4/4 chamado de composto."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Compasso",
        "Classificação usual",
        "Teoria alemã"
       ],
       "rows": [
        [
         "2/4",
         "simples binário",
         "simples"
        ],
        [
         "3/4",
         "simples ternário",
         "simples"
        ],
        [
         "3/8",
         "simples ternário",
         "simples"
        ],
        [
         "4/4",
         "simples quaternário",
         "composto (2+2)"
        ],
        [
         "6/8",
         "composto binário",
         "composto (3+3)"
        ],
        [
         "9/8",
         "composto ternário",
         "composto (3+3+3)"
        ],
        [
         "12/8",
         "composto quaternário",
         "composto (3+3+3+3)"
        ]
       ],
       "caption": "O mesmo compasso pode ter nomes diferentes conforme a teoria."
      }
     }
    ],
    "points": [
     "Semínima = 90 quer dizer 90 semínimas por minuto. Em 6/8, a referência costuma ser a semínima pontuada.",
     "Do mais lento ao mais rápido: Largo, Lento, Adagio, Andante, Moderato, Allegro, Presto.",
     "Accelerando acelera; ritardando e rallentando desaceleram; a tempo volta ao andamento anterior.",
     "Teoria alemã: simples tem um só acento forte; composto soma simples e ganha um meio-forte.",
     "Pela teoria alemã, 4/4 é composto (2/4 + 2/4), embora divida o tempo em 2."
    ],
    "example": "No baixo, toque o Mi da 4ª corda solta em colcheias de 6/8, com metrônomo a 60 na semínima pontuada: acento forte na 1ª colcheia e meio-forte na 4ª. Depois toque o mesmo trecho a semínima pontuada = 80 e compare o caráter. Por fim, faça um rit. nos dois últimos compassos e volte a tempo."
   },
   "r-dinamica": {
    "intro": "Tocar as notas certas no tempo certo é só metade da música. A outra metade é como elas soam: fortes ou suaves, ligadas ou destacadas, calmas ou agitadas. A partitura indica isso com sinais de dinâmica, articulação e expressão. Ela também usa abreviaturas que evitam reescrever trechos repetidos e funcionam como um mapa da peça. Para quem compõe, são essas indicações que transformam uma sequência de notas numa intenção clara.",
    "sections": [
     {
      "title": "Os sinais de intensidade",
      "body": [
       "Dinâmica é a intensidade do som. Os sinais vêm do italiano e ficam abaixo da pauta. Piano (p) é suave e forte (f) é forte. Mezzo, que quer dizer meio, modera cada um: mezzo piano (mp) e mezzo forte (mf). Repetir a letra intensifica: pianissimo (pp) e fortissimo (ff). Há ainda ppp e fff para os extremos.",
       "Os sinais são relativos, não medidas exatas. Um ff de flauta solo é diferente de um ff de banda inteira. O que importa é o contraste entre os níveis e a coerência dentro da peça."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Sinal",
        "Nome",
        "Intensidade"
       ],
       "rows": [
        [
         "pp",
         "pianissimo",
         "muito suave"
        ],
        [
         "p",
         "piano",
         "suave"
        ],
        [
         "mp",
         "mezzo piano",
         "meio suave"
        ],
        [
         "mf",
         "mezzo forte",
         "meio forte"
        ],
        [
         "f",
         "forte",
         "forte"
        ],
        [
         "ff",
         "fortissimo",
         "muito forte"
        ]
       ],
       "caption": "Os seis níveis principais de dinâmica, do mais fraco ao mais forte."
      }
     },
     {
      "title": "Mudanças graduais e súbitas",
      "body": [
       "Crescendo (cresc.) aumenta a intensidade aos poucos; diminuendo (dim.) ou decrescendo (decresc.) diminui. Eles aparecem por extenso ou como cunhas: a cunha que se abre é crescendo, a que se fecha é diminuendo.",
       "Para mudanças repentinas, subito (sub.) pede a troca imediata, como em subito p. Sforzando (sfz) marca um ataque forte e súbito numa única nota. Forte-piano (fp) ataca forte e cai logo para piano. O acento, um sinal em forma de ângulo aberto sobre a nota, dá destaque a ela em relação às vizinhas."
      ],
      "figure": {
       "type": "rhythm",
       "meter": "4/4",
       "items": [
        "seminima",
        "seminima",
        "seminima",
        "seminima",
        "|",
        "seminima",
        "seminima",
        "seminima",
        "seminima"
       ],
       "labels": [
        "p",
        "mp",
        "mf",
        "f",
        "f",
        "mf",
        "mp",
        "p"
       ],
       "caption": "Um crescendo de p a f e um diminuendo de volta, nota a nota. Na partitura, a cunha mostra o caminho."
      }
     },
     {
      "title": "Articulação e expressão",
      "body": [
       "A articulação diz como cada nota começa e termina. O staccato, um ponto sobre ou sob a nota, encurta o som e deixa um respiro até a próxima. O tenuto, um traço curto, pede a nota sustentada pelo valor inteiro. A ligadura de expressão pede legato. A fermata, um arco com um ponto, suspende o tempo e prolonga a nota à vontade de quem toca.",
       "Os termos de expressão indicam o caráter: dolce (doce, suave), espressivo (expressivo), maestoso (majestoso), grazioso (gracioso), leggero (leve), agitato (agitado) e con brio (com vigor). Eles costumam vir junto ao andamento, como em Allegro con brio."
      ]
     },
     {
      "title": "Abreviaturas e o mapa da partitura",
      "body": [
       "O ritornelo, barras com dois pontos voltados para dentro, repete o trecho entre elas. Quando o final da repetição muda, aparecem as casas de 1ª e 2ª vez: na primeira passada você toca a casa 1; na repetição, pula a casa 1 e toca a casa 2.",
       "D.C. (da capo) volta ao início; D.S. (dal segno) volta ao sinal, um S cortado com dois pontos. Fine marca onde a peça termina depois da volta, e a Coda, indicada por um círculo cortado por uma cruz, é o trecho final para onde se salta. Assim, D.C. al Fine pede voltar ao início e parar no Fine; D.S. al Coda pede voltar ao sinal, tocar até o primeiro sinal de Coda e saltar para a Coda.",
       "Outras abreviaturas: simile pede continuar do mesmo modo, um sinal parecido com % num compasso repete o compasso anterior, e 8va sobre as notas pede tocá-las uma 8ª acima."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Sinal",
        "O que fazer"
       ],
       "rows": [
        [
         "Ritornelo",
         "repetir o trecho entre as barras"
        ],
        [
         "Casa 1 e casa 2",
         "na repetição, pular a 1 e tocar a 2"
        ],
        [
         "D.C. al Fine",
         "voltar ao início e parar no Fine"
        ],
        [
         "D.S. al Coda",
         "voltar ao sinal e saltar para a Coda"
        ],
        [
         "Simile",
         "continuar do mesmo modo"
        ],
        [
         "8va",
         "tocar uma 8ª acima"
        ]
       ],
       "caption": "As abreviaturas que mudam a ordem ou o modo de tocar."
      }
     }
    ],
    "points": [
     "Do mais fraco ao mais forte: pp, p, mp, mf, f, ff.",
     "Crescendo aumenta aos poucos; diminuendo ou decrescendo diminui. Subito, sfz e fp marcam mudanças repentinas.",
     "Staccato encurta, tenuto sustenta, acento destaca; a fermata prolonga à vontade do intérprete.",
     "D.C.: volta ao início. D.S.: volta ao sinal. Fine: termina. Coda: salta para o final.",
     "Ritornelo repete o trecho entre as barras; casas de 1ª e 2ª vez trocam o final da repetição."
    ],
    "example": "Na flauta, toque a escala de Sol maior subindo em crescendo de p até f e descendo em diminuendo. Cuide da afinação: a flauta tende a subir no forte e a cair no piano, então ajuste a direção do ar. Depois toque a mesma escala em staccato e em legato e compare."
   },
   "r-leitura": {
    "intro": "Ler partitura de forma contínua é como ler um texto: você não soletra cada letra, reconhece palavras e frases. Na música, as palavras são intervalos, contornos e células rítmicas. Esta aula junta o que você já sabe de notas e valores para ler sem parar, nas claves de Sol e de Fá. Para quem toca violão, baixo e flauta e quer compor, ler com fluência é o caminho mais curto entre a ideia no papel e o som no instrumento.",
    "sections": [
     {
      "title": "Antes da primeira nota",
      "body": [
       "Gaste trinta segundos olhando a partitura antes de tocar. Confira a clave, a armadura, o compasso e o andamento. Procure acidentes, notas fora da pauta, trechos repetidos e as passagens mais difíceis. Escolha um andamento em que você consiga tocar tudo sem parar, mesmo que seja bem lento.",
       "Durante a leitura, mantenha os olhos um pouco à frente do que está tocando. Se errar, siga em frente: manter o pulso vale mais que corrigir uma nota. A correção fica para a segunda passada."
      ]
     },
     {
      "title": "Referências na clave de Sol",
      "body": [
       "Em vez de decorar cada posição, use notas de referência e conte a partir delas. Na clave de Sol, a clave enrola na 2ª linha, que é o Sol. O Dó central fica na linha suplementar logo abaixo da pauta. O Si está na 3ª linha, o Dó seguinte no 3º espaço e o Fá na 5ª linha.",
       "As linhas, de baixo para cima, são Mi, Sol, Si, Ré e Fá. Os espaços formam a palavra FACE em inglês: Fá, Lá, Dó, Mi. A flauta lê nessa clave e soa como está escrito; o violão também, mas soa uma 8ª abaixo."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "G4",
        "B4",
        "C5",
        "F5"
       ],
       "labels": [
        "Dó",
        "Sol",
        "Si",
        "Dó",
        "Fá"
       ],
       "caption": "Referências na clave de Sol: Dó central, Sol na 2ª linha, Si na 3ª, Dó no 3º espaço, Fá na 5ª linha."
      }
     },
     {
      "title": "Referências na clave de Fá",
      "body": [
       "Na clave de Fá, os dois pontos da clave cercam a 4ª linha, que é o Fá abaixo do Dó central. O Dó fica no 2º espaço, o Sol na 1ª linha e o Lá na 5ª linha. O Dó central fica na linha suplementar logo acima da pauta, o mesmo Dó que aparece abaixo da clave de Sol.",
       "As linhas, de baixo para cima, são Sol, Si, Ré, Fá e Lá. Os espaços são Lá, Dó, Mi e Sol. O baixo lê nessa clave e soa uma 8ª abaixo do escrito."
      ],
      "figure": {
       "type": "staff",
       "clef": "fa",
       "notes": [
        "G2",
        "C3",
        "F3",
        "A3",
        "C4"
       ],
       "labels": [
        "Sol",
        "Dó",
        "Fá",
        "Lá",
        "Dó"
       ],
       "caption": "Referências na clave de Fá: Sol na 1ª linha, Dó no 2º espaço, Fá na 4ª linha, Lá na 5ª e o Dó central acima."
      }
     },
     {
      "title": "Leia por intervalos e por células",
      "body": [
       "Da referência em diante, leia a distância. De uma linha para o espaço vizinho, ou de um espaço para a linha vizinha, é uma 2ª. De uma linha para a linha seguinte, ou de um espaço para o seguinte, é uma 3ª. De linha para linha pulando uma, é uma 5ª. Com isso você lê o desenho da melodia sem nomear cada nota.",
       "Faça o mesmo no ritmo. Aprenda a reconhecer de uma vez as células comuns: duas colcheias, semínima pontuada e colcheia, quatro semicolcheias, a síncope colcheia, semínima, colcheia. Lendo células inteiras, você enxerga um tempo por olhada, e não uma nota por vez."
      ],
      "figure": {
       "type": "rhythm",
       "meter": "4/4",
       "items": [
        "seminima",
        "colcheia",
        "colcheia",
        "seminima.",
        "colcheia",
        "|",
        "colcheia",
        "seminima",
        "colcheia",
        "semicolcheia",
        "semicolcheia",
        "semicolcheia",
        "semicolcheia",
        "seminima"
       ],
       "caption": "Células para reconhecer de uma vez: duas colcheias, semínima pontuada e colcheia, a síncope e quatro semicolcheias."
      }
     },
     {
      "title": "Seus instrumentos na pauta",
      "body": [
       "Conhecer as cordas soltas no papel dá âncoras imediatas. No violão, a 5ª corda solta (Lá) fica na 2ª linha suplementar abaixo da clave de Sol, a 4ª (Ré) logo abaixo da 1ª linha, a 3ª (Sol) na 2ª linha, a 2ª (Si) na 3ª linha e a 1ª (Mi) no 4º espaço. A 6ª corda, Mi, fica no espaço abaixo da 3ª linha suplementar inferior.",
       "No baixo, na clave de Fá, a 4ª corda solta (Mi) fica na linha suplementar abaixo da pauta, a 3ª (Lá) no 1º espaço, a 2ª (Ré) na 3ª linha e a 1ª (Sol) no 4º espaço. Lembre: os acidentes da armadura valem para todas as oitavas da nota."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "A3",
        "D4",
        "G4",
        "B4",
        "E5"
       ],
       "labels": [
        "5ª",
        "4ª",
        "3ª",
        "2ª",
        "1ª"
       ],
       "caption": "Cordas soltas do violão escritas na clave de Sol, da 5ª à 1ª corda. O som real é uma 8ª abaixo."
      }
     }
    ],
    "points": [
     "Antes de tocar, confira clave, armadura, compasso, andamento e trechos repetidos.",
     "Clave de Sol: linhas Mi, Sol, Si, Ré, Fá; espaços Fá, Lá, Dó, Mi.",
     "Clave de Fá: linhas Sol, Si, Ré, Fá, Lá; espaços Lá, Dó, Mi, Sol.",
     "Linha para espaço vizinho: 2ª. Linha para linha seguinte, ou espaço para espaço: 3ª.",
     "Mantenha o pulso mesmo errando: seguir em frente vale mais que parar para corrigir."
    ],
    "example": "No baixo, a 3ª corda solta (Lá) é escrita no 1º espaço da clave de Fá e a 2ª corda solta (Ré) na 3ª linha; a 3ª casa da 3ª corda é o Dó do 2º espaço. No violão, a 2ª corda solta (Si) é escrita na 3ª linha da clave de Sol, e a 1ª casa dessa corda é o Dó do 3º espaço."
   },
   "o-altura": {
    "intro": "Antes de nomear intervalos ou acordes, o ouvido precisa dominar uma habilidade mais básica: perceber se um som é mais grave ou mais agudo que outro e seguir o desenho que uma melodia faz no tempo. Essa é a base de tudo o que vem depois no treino de ouvido. Para quem compõe, é também a primeira ferramenta de escrita: antes de escolher notas exatas, você costuma imaginar uma linha que sobe, para e cai.",
    "sections": [
     {
      "title": "Altura não é volume",
      "body": [
       "Altura é a qualidade que faz um som ser grave ou agudo. Fisicamente, ela depende da frequência, isto é, de quantas vezes por segundo a corda ou o ar vibra. A corda mais grossa do violão vibra devagar e soa grave; a mais fina vibra rápido e soa aguda. Quando você aperta uma casa, encurta a parte da corda que vibra e a nota sobe.",
       "Dois outros aspectos do som costumam se misturar com a altura. A intensidade é o volume: uma nota tocada forte não fica mais aguda. O timbre é a cor do instrumento: a mesma nota no violão e na flauta soa muito diferente, mas tem a mesma altura. Treinar o ouvido é aprender a separar essas três coisas e prestar atenção só na altura."
      ]
     },
     {
      "title": "Contorno: o desenho da melodia",
      "body": [
       "Contorno é a sequência de direções de uma melodia, nota a nota: sobe, desce ou repete. Se você ligasse as cabeças das notas na pauta com uma linha, o contorno seria o desenho dessa linha. Ele não diz quanto a melodia andou, só para onde foi.",
       "Muitas melodias têm formas reconhecíveis: o arco, que sobe até um ponto alto e volta; a onda, que alterna pequenas subidas e descidas; a escada, que anda sempre no mesmo sentido; e a nota repetida, que fica parada e cria expectativa. Perceber a forma geral ajuda a lembrar a frase inteira, e não só nota por nota."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "D4",
        "E4",
        "G4",
        "A4",
        "G4",
        "E4",
        "E4"
       ],
       "chord": false,
       "labels": [
        "início",
        "sobe",
        "sobe",
        "sobe",
        "sobe",
        "desce",
        "desce",
        "repete"
       ],
       "caption": "Um arco: a melodia sobe até o Lá, volta e termina com uma nota repetida."
      }
     },
     {
      "title": "Passo ou salto",
      "body": [
       "Depois da direção, o segundo dado é o tamanho do movimento. Grau conjunto é quando a melodia anda para a nota vizinha da escala, um intervalo de 2ª, como de Dó para Ré. Salto é qualquer movimento maior que isso, como de Dó para Sol. No arco da figura, as duas primeiras subidas são graus conjuntos e a de Mi para Sol já é um pequeno salto.",
       "Os passos soam como continuação: a melodia parece caminhar. Os saltos chamam atenção e dão energia; quanto maiores, mais destaque. Uma regra comum de composição aproveita isso: depois de um salto grande, a melodia tende a voltar por grau conjunto no sentido contrário, equilibrando a linha."
      ]
     },
     {
      "title": "Estratégias de escuta",
      "body": [
       "Compare cada nota com a anterior, nunca com a primeira da frase. Numa melodia longa, a memória da primeira nota se apaga e você começa a errar. Pense numa corrente de pares: a segunda contra a primeira, a terceira contra a segunda, e assim por diante.",
       "Anote o contorno com setas enquanto ouve: seta para cima, seta para baixo e um traço para a repetição. Não tente acertar tudo de uma vez. Ouça a frase várias vezes, primeiro só o começo, depois o meio, depois o fim.",
       "Desconfie de duas armadilhas. Nos graves, como no baixo, as notas ficam mais difíceis de comparar; ouça com calma e, se precisar, toque a mesma frase uma 8ª acima para confirmar. E uma nota mais forte ou mais longa não é mais aguda: ela só se destaca."
      ]
     },
     {
      "title": "Prática no violão, no baixo e na flauta",
      "body": [
       "No violão, comece só com a 1ª corda: a mão anda em direção ao corpo do instrumento, a nota sobe; anda em direção à cabeça, a nota desce. Toque as casas 0, 3, 5, 3 e 7 e confira o contorno: sobe, sobe, desce, sobe. Depois invente sequências de cinco notas de olhos fechados e, antes de olhar a mão, escreva as setas.",
       "No baixo, faça o mesmo na 1ª corda (Sol) e depois na 4ª (Mi), onde a percepção é mais difícil. Na flauta, toque frases curtas e anote o contorno de memória logo em seguida. Um bom exercício de composição é o caminho inverso: desenhe primeiro as setas no papel e só então procure notas que sigam esse desenho."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 1,
         "fret": 0,
         "label": "1"
        },
        {
         "string": 1,
         "fret": 3,
         "label": "2/4"
        },
        {
         "string": 1,
         "fret": 5,
         "label": "3"
        },
        {
         "string": 1,
         "fret": 7,
         "label": "5"
        }
       ],
       "caption": "1ª corda do violão: o rótulo é a ordem em que cada nota é tocada; a casa 3 aparece duas vezes."
      }
     }
    ],
    "points": [
     "Altura é grave ou agudo; não confunda com volume nem com timbre.",
     "Contorno é a sequência de direções: sobe, desce ou repete.",
     "Compare cada nota com a anterior, não com a primeira da frase.",
     "Grau conjunto é um passo de 2ª; salto é qualquer intervalo maior.",
     "Formas comuns de contorno: arco, onda, escada e nota repetida."
    ],
    "example": "No violão, toque na 1ª corda as casas 0, 3, 5, 3 e 7 (Mi, Sol, Lá, Sol, Si) e anote: sobe, sobe, desce, sobe. Depois grave cinco notas ao acaso, ouça a gravação e desenhe as setas antes de conferir no braço."
   },
   "o-int-1": {
    "intro": "Intervalo é a distância de altura entre duas notas. Nesta aula você começa a reconhecer três deles pelo ouvido: a 3ª maior, a 5ª justa e a 8ª justa. Não é uma escolha ao acaso: juntos, eles formam o acorde maior, o som mais comum da música ocidental. Quem reconhece esses três intervalos começa a ouvir a estrutura por trás das melodias e dos acordes, e ganha atalhos para compor e tirar música de ouvido.",
    "sections": [
     {
      "title": "Como se mede um intervalo",
      "body": [
       "A menor distância usada na música ocidental é o semitom: no violão e no baixo, uma casa. Contando semitons a partir de Dó, a 3ª maior tem 4 (Mi), a 5ª justa tem 7 (Sol) e a 8ª justa tem 12 (o Dó seguinte, mais agudo).",
       "O número do intervalo conta os nomes de nota envolvidos: de Dó a Mi são três nomes (Dó, Ré, Mi), por isso 3ª. A palavra que vem depois, maior ou justa, diz a qualidade. Nesta aula os intervalos são melódicos e ascendentes: uma nota depois da outra, subindo."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "E4",
        "C4",
        "G4",
        "C4",
        "C5"
       ],
       "chord": false,
       "labels": [
        "Dó",
        "3ªM",
        "Dó",
        "5ªJ",
        "Dó",
        "8ªJ"
       ],
       "caption": "A partir do Dó central: 3ª maior (Mi), 5ª justa (Sol) e 8ª justa (Dó agudo)."
      }
     },
     {
      "title": "A cor de cada um",
      "body": [
       "A 3ª maior soa clara, luminosa e aberta. É a nota que dá ao acorde maior seu brilho. Como é um intervalo pequeno, você ouve as duas notas como vizinhas próximas, mas com um degrau evidente entre elas.",
       "A 5ª justa soa firme, forte e um pouco oca. Ela não tem cor de maior nem de menor; é o esqueleto do acorde, o que dá estabilidade. No rock, guitarras distorcidas tocam muitas vezes só a fundamental e a 5ª justamente por esse som neutro e potente.",
       "A 8ª justa é a mesma nota numa região mais aguda. As duas se fundem tanto que, juntas, parecem uma só. Melodicamente, dá a sensação de chegar ao mesmo lugar, um andar acima."
      ]
     },
     {
      "title": "Estratégias para não confundir",
      "body": [
       "Primeiro pergunte: a segunda nota parece outra nota ou a mesma? Se parece a mesma, é 8ª. Se parece diferente, veja o tamanho: a 3ª maior é um salto curto e colorido; a 5ª é bem mais larga e soa neutra.",
       "A confusão mais comum é entre 5ª e 8ª, porque as duas são estáveis e ocas. Imagine que a primeira nota é a casa onde a melodia mora. Na 8ª você volta para casa, só que no andar de cima. Na 5ª você está a caminho: ainda falta um pedaço.",
       "Outra ajuda é imaginar o acorde maior arpejado, com fundamental, 3ª, 5ª e 8ª tocadas uma depois da outra. Quando ouvir um intervalo, tente encaixá-lo nesse arpejo e veja em qual degrau a segunda nota cai."
      ]
     },
     {
      "title": "Os desenhos no braço",
      "body": [
       "No violão e no baixo, cada intervalo tem um desenho fixo de casas, e associar o desenho ao som ajuda a fixar os dois. Nas cordas do baixo e nas cordas 6ª, 5ª, 4ª e 3ª do violão, que são afinadas em 4ªs, a 3ª maior fica na corda seguinte, uma casa para trás; a 5ª justa fica na corda seguinte, duas casas para a frente; e a 8ª fica duas cordas acima, duas casas para a frente.",
       "Entre a 3ª e a 2ª corda do violão a afinação é uma 3ª maior, e não uma 4ª. Quando o desenho atravessa essa passagem, some uma casa a toda nota que cair na 2ª ou na 1ª corda."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 5,
         "fret": 3,
         "label": "1"
        },
        {
         "string": 4,
         "fret": 2,
         "label": "3M"
        },
        {
         "string": 4,
         "fret": 5,
         "label": "5J"
        },
        {
         "string": 3,
         "fret": 5,
         "label": "8J"
        }
       ],
       "caption": "A partir do Dó da 5ª corda: Mi (3ª maior), Sol (5ª justa) e Dó (8ª) em cordas vizinhas."
      }
     },
     {
      "title": "Prática no violão, no baixo e na flauta",
      "body": [
       "Na mesma corda, o intervalo vira distância. No violão, toque o Lá da 5ª corda solta e depois as casas 4 (Dó♯, 3ª maior), 7 (Mi, 5ª justa) e 12 (Lá, 8ª), voltando sempre ao Lá solto entre um e outro. Faça o mesmo no baixo, na 3ª corda, que também é Lá.",
       "Depois mude a nota de partida. Toque um intervalo sem olhar a mão, só pelo desenho, e diga o nome antes de conferir. Na flauta, toque Dó e Mi, Dó e Sol, Dó e o Dó agudo, e depois repita a partir de Ré (Fá♯, Lá, Ré) e de Fá (Lá, Dó, Fá).",
       "Se tiver um aplicativo de treino ou alguém para tocar, peça intervalos ao acaso só entre esses três. Acertar sempre num conjunto pequeno vale mais do que chutar entre todos."
      ]
     }
    ],
    "points": [
     "3ª maior: 4 semitons. Som claro; é a nota que define o acorde maior.",
     "5ª justa: 7 semitons. Som firme e oco, sem cor de maior ou menor.",
     "8ª justa: 12 semitons. A mesma nota mais aguda, com fusão quase total.",
     "Para separar 5ª de 8ª, pergunte se a nota de chegada parece outra nota ou a mesma.",
     "Juntos formam o arpejo maior: a partir de Dó, Mi, Sol e o Dó agudo."
    ],
    "example": "No baixo, toque o Dó da 3ª corda, casa 3, e depois a 2ª corda na casa 2 (Mi, 3ª maior), a 2ª corda na casa 5 (Sol, 5ª justa) e a 1ª corda na casa 5 (Dó, 8ª)."
   },
   "o-int-2": {
    "intro": "Nesta aula entram três intervalos novos: a 2ª maior, a 3ª menor e a 4ª justa. Eles são vizinhos dos que você já conhece, e por isso o desafio aqui é duplo: reconhecer a cor de cada um e não confundi-los com a 3ª maior e a 5ª justa. Para quem compõe, a 2ª é o tijolo das melodias por grau conjunto, a 3ª menor dá o caráter dos acordes menores e a 4ª aparece em muitas aberturas de frase.",
    "sections": [
     {
      "title": "Medidas e escrita",
      "body": [
       "Contando semitons a partir de Dó, a 2ª maior tem 2 (Ré), a 3ª menor tem 3 (Mi♭) e a 4ª justa tem 5 (Fá). No violão ou no baixo, são duas, três e cinco casas na mesma corda.",
       "Repare que a 3ª menor tem um semitom a menos que a 3ª maior (Mi♭ em vez de Mi) e que a 4ª justa fica dois semitons abaixo da 5ª justa. Os intervalos vizinhos se parecem no tamanho, mas não na cor."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "D4",
        "C4",
        "Eb4",
        "C4",
        "F4"
       ],
       "chord": false,
       "labels": [
        "Dó",
        "2ªM",
        "Dó",
        "3ªm",
        "Dó",
        "4ªJ"
       ],
       "caption": "A partir do Dó central: 2ª maior (Ré), 3ª menor (Mi♭) e 4ª justa (Fá)."
      }
     },
     {
      "title": "A cor de cada um",
      "body": [
       "A 2ª maior é o passo comum da escala. Ela não soa como salto, soa como andar: a melodia simplesmente segue para a nota seguinte. É tão natural que você mal percebe que houve um intervalo.",
       "A 3ª menor tem cor mais escura, mais fechada e melancólica que a 3ª maior. É a nota que define o acorde menor. Também é um salto curto, mas soa mais apertado.",
       "A 4ª justa soa firme e aberta, com sensação de chamado. Subindo, ela costuma fazer a nota de chegada soar como um ponto de apoio, como se a primeira nota fosse só uma preparação. É um som de anúncio, de abertura de frase."
      ]
     },
     {
      "title": "3ª menor ou 3ª maior?",
      "body": [
       "As duas 3ªs têm quase o mesmo tamanho, então não adianta medir só a distância. Ouça a cor: a maior brilha, a menor escurece. Uma boa estratégia é imaginar o acorde que se formaria: se a 3ª ouvida combinaria com um acorde claro, é maior; se combinaria com um acorde mais sombrio, é menor.",
       "Pratique em pares. Toque a nota de baixo, depois a 3ª menor, volte à nota de baixo e toque a 3ª maior. Comparar lado a lado, muitas vezes, cria um contraste que o ouvido passa a reconhecer sozinho."
      ],
      "figure": {
       "type": "keyboard",
       "notes": [
        "C4",
        "Eb4",
        "E4"
       ],
       "labels": [
        "1",
        "3m",
        "3M"
       ],
       "caption": "A partir do Dó, a 3ª menor (Mi♭) e a 3ª maior (Mi) ficam a um semitom uma da outra."
      }
     },
     {
      "title": "4ª justa ou 5ª justa?",
      "body": [
       "As duas soam estáveis e ocas, por isso confundem. A diferença está em onde o ouvido sente o apoio. Subindo uma 5ª, a primeira nota continua soando como base e a segunda parece um degrau acima dela. Subindo uma 4ª, é a nota de chegada que soa como base, como se a primeira tivesse vindo de baixo para chegar até ela.",
       "Elas se completam: 4ª mais 5ª dão uma 8ª. De Dó subindo até Fá há uma 4ª; de Fá subindo até o Dó agudo há uma 5ª. Por isso uma 4ª subindo e uma 5ª descendo, a partir da mesma nota, levam ao mesmo nome de nota em oitavas diferentes."
      ]
     },
     {
      "title": "Prática no violão, no baixo e na flauta",
      "body": [
       "No baixo, todas as cordas são afinadas em 4ªs, então a 4ª justa é sempre a mesma casa na corda de cima. Isso vale também entre as cordas 6ª, 5ª, 4ª e 3ª do violão. Só entre a 3ª e a 2ª corda do violão a afinação é uma 3ª maior.",
       "No violão, toque a 3ª corda solta (Sol) e depois as casas 2 (Lá, 2ª maior), 3 (Si♭, 3ª menor) e 5 (Dó, 4ª justa), sempre voltando ao Sol. Em seguida alterne as casas 3 e 4 para comparar as duas 3ªs.",
       "Na flauta, toque Sol e Lá, Sol e Si♭, Sol e Dó, e depois misture com os intervalos da aula anterior: toque a nota de partida, escolha um intervalo ao acaso e diga qual foi. Treine os seis juntos, para o ouvido aprender a separar vizinhos."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "baixo",
       "dots": [
        {
         "string": 3,
         "fret": 3,
         "label": "1"
        },
        {
         "string": 3,
         "fret": 5,
         "label": "2M"
        },
        {
         "string": 2,
         "fret": 1,
         "label": "3m"
        },
        {
         "string": 2,
         "fret": 3,
         "label": "4J"
        }
       ],
       "caption": "No baixo, a partir do Dó da 3ª corda: Ré (2ª maior), Mi♭ (3ª menor) e Fá (4ª justa, mesma casa na corda de cima)."
      }
     }
    ],
    "points": [
     "2ª maior: 2 semitons. Passo de escala, som de caminhar.",
     "3ª menor: 3 semitons. Cor escura; define o acorde menor.",
     "4ª justa: 5 semitons. Som firme e aberto; subindo, a nota de chegada soa como apoio.",
     "3ª menor e 3ª maior diferem em um semitom: compare pela cor, não pelo tamanho.",
     "4ª e 5ª se completam: somadas, dão uma 8ª."
    ],
    "example": "Na 3ª corda do violão, toque o Sol solto e as casas 2 (Lá), 3 (Si♭) e 5 (Dó). Depois, no baixo, toque o Lá da 3ª corda solta e o Ré da 2ª corda solta: duas cordas soltas vizinhas formam uma 4ª justa."
   },
   "o-int-3": {
    "intro": "Agora todos os intervalos dentro da 8ª entram em jogo, nas duas direções. São doze tamanhos diferentes, de 1 a 12 semitons, e decorar um por um não funciona bem. O caminho é organizar por famílias de som, usar alguns intervalos já firmes como régua e treinar a subida e a descida separadamente. Para quem compõe, isso significa ouvir uma ideia melódica na cabeça e saber escrevê-la sem tentativa e erro.",
    "sections": [
     {
      "title": "Os doze intervalos e suas famílias",
      "body": [
       "Os intervalos se agrupam em três famílias de som. Os justos (4ª, 5ª e 8ª) soam estáveis, abertos e um pouco ocos. As 3ªs e 6ªs são consonantes e cheias de cor: as maiores claras, as menores escuras. As 2ªs e 7ªs são dissonantes: têm atrito, como se as notas se esbarrassem.",
       "O trítono fica à parte. Com 6 semitons, divide a 8ª exatamente ao meio. Pode ser escrito como 4ª aumentada (Dó a Fá♯) ou 5ª diminuta (Dó a Sol♭), e soa suspenso, instável, sem lugar de repouso."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Semitons",
        "Intervalo",
        "Família e cor"
       ],
       "rows": [
        [
         "1",
         "2ª menor",
         "Dissonante, atrito"
        ],
        [
         "2",
         "2ª maior",
         "Dissonante, passo"
        ],
        [
         "3",
         "3ª menor",
         "Consonante, escura"
        ],
        [
         "4",
         "3ª maior",
         "Consonante, clara"
        ],
        [
         "5",
         "4ª justa",
         "Justa, aberta"
        ],
        [
         "6",
         "Trítono",
         "Instável, suspenso"
        ],
        [
         "7",
         "5ª justa",
         "Justa, oca"
        ],
        [
         "8",
         "6ª menor",
         "Consonante, escura"
        ],
        [
         "9",
         "6ª maior",
         "Consonante, clara"
        ],
        [
         "10",
         "7ª menor",
         "Dissonante, branda"
        ],
        [
         "11",
         "7ª maior",
         "Dissonante, quase 8ª"
        ],
        [
         "12",
         "8ª justa",
         "Justa, fusão"
        ]
       ],
       "caption": "Todos os intervalos dentro da 8ª, pelo número de semitons."
      }
     },
     {
      "title": "Estratégias de reconhecimento",
      "body": [
       "Classifique antes de nomear. Ao ouvir um intervalo, pergunte primeiro se ele é pequeno, médio ou grande, e depois em que família cai. Isso reduz doze opções a duas ou três.",
       "Use a 8ª como régua para os saltos grandes, que são os mais difíceis. A 7ª maior soa como quase chegar à 8ª: falta um semitom. A 7ª menor é a 8ª menos um tom: ainda falta um passo inteiro. A 6ª maior é a 8ª menos uma 3ª menor, e a 6ª menor, a 8ª menos uma 3ª maior.",
       "Outra régua é a 5ª justa. A 6ª menor fica um semitom acima dela e soa como uma 5ª que passou do ponto e escureceu. O trítono fica um semitom abaixo e soa como uma 5ª que não chegou."
      ]
     },
     {
      "title": "Descendo, o intervalo muda de cara",
      "body": [
       "Um intervalo descendente tem o mesmo tamanho do ascendente, mas o ouvido o percebe de outro jeito. Subindo, você tende a ouvir a primeira nota como base. Descendo, a nota de chegada é que vira referência, e o intervalo parece outro. Por isso treine as duas direções como se fossem intervalos diferentes.",
       "Uma ajuda útil é a inversão. A 4ª descendente a partir de Dó leva a Sol, a mesma nota a que se chega subindo uma 5ª a partir do Dó uma 8ª abaixo. Intervalo e inversão somam 9: a 2ª vira 7ª, a 3ª vira 6ª e a 4ª vira 5ª. A qualidade também se inverte: maior vira menor, aumentado vira diminuto, e justo continua justo."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C5",
        "A4",
        "C5",
        "G4",
        "C5",
        "Eb4"
       ],
       "chord": false,
       "labels": [
        "Dó",
        "3ªm",
        "Dó",
        "4ªJ",
        "Dó",
        "6ªM"
       ],
       "caption": "Descendo a partir do Dó agudo: 3ª menor (Lá), 4ª justa (Sol) e 6ª maior (Mi♭)."
      }
     },
     {
      "title": "Prática no baixo, no violão e na flauta",
      "body": [
       "No baixo, a partir do Lá solto da 3ª corda, suba casa por casa até a 12ª e diga o nome de cada intervalo em relação ao Lá. Depois faça o caminho inverso: toque o Lá da casa 12 e, em seguida, cada nota abaixo dele, nomeando o intervalo descendente.",
       "No violão, faça o mesmo na 5ª corda, que também é Lá. Depois tire o apoio visual: toque a nota de partida, escolha uma casa ao acaso sem olhar e tente dizer o intervalo antes de conferir. Comece só com intervalos ascendentes e, quando acertar quase sempre, passe aos descendentes.",
       "Na flauta, escolha uma nota de partida e toque intervalos subindo e descendo a partir dela. Ao ouvir uma melodia nova, tente nomear os saltos maiores; os passos de 2ª você já reconhece pelo caminhar."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "baixo",
       "dots": [
        {
         "string": 3,
         "fret": 0,
         "label": "1"
        },
        {
         "string": 3,
         "fret": 1,
         "label": "2m"
        },
        {
         "string": 3,
         "fret": 2,
         "label": "2M"
        },
        {
         "string": 3,
         "fret": 3,
         "label": "3m"
        },
        {
         "string": 3,
         "fret": 4,
         "label": "3M"
        },
        {
         "string": 3,
         "fret": 5,
         "label": "4J"
        },
        {
         "string": 3,
         "fret": 6,
         "label": "TT"
        },
        {
         "string": 3,
         "fret": 7,
         "label": "5J"
        },
        {
         "string": 3,
         "fret": 8,
         "label": "6m"
        },
        {
         "string": 3,
         "fret": 9,
         "label": "6M"
        },
        {
         "string": 3,
         "fret": 10,
         "label": "7m"
        },
        {
         "string": 3,
         "fret": 11,
         "label": "7M"
        },
        {
         "string": 3,
         "fret": 12,
         "label": "8J"
        }
       ],
       "caption": "3ª corda do baixo: cada casa a partir do Lá solto é um intervalo diferente (TT é o trítono)."
      }
     }
    ],
    "points": [
     "Justos (4ª, 5ª, 8ª): estáveis. 3ªs e 6ªs: consonantes e coloridas. 2ªs e 7ªs: dissonantes.",
     "Trítono: 6 semitons, metade da 8ª; é a 4ª aumentada ou a 5ª diminuta.",
     "Nos saltos grandes, use a 8ª como régua: a 7ª maior fica a um semitom dela.",
     "Intervalo e inversão somam 9; maior vira menor e justo continua justo.",
     "Treine subida e descida separadamente: o mesmo intervalo soa diferente em cada direção."
    ],
    "example": "No baixo, toque o Lá da 3ª corda solta e depois a casa 6 (Ré♯, trítono), a casa 10 (Sol, 7ª menor) e a casa 11 (Sol♯, 7ª maior). Compare as duas 7ªs com a casa 12, o Lá da 8ª."
   },
   "o-int-harm": {
    "intro": "Até aqui os intervalos vieram uma nota depois da outra. Agora as duas notas soam ao mesmo tempo, como acontece nos acordes, em duas vozes no violão ou numa linha de baixo sob uma melodia. O que se ouve muda bastante: não há movimento de uma nota para outra, há uma cor só, uma mistura. Reconhecer intervalos harmônicos é o passo que liga o ouvido melódico ao ouvido harmônico, e ajuda a escolher bem as notas quando você escreve duas vozes.",
    "sections": [
     {
      "title": "O que se ouve quando as notas soam juntas",
      "body": [
       "Num intervalo harmônico, o ouvido percebe primeiro o grau de fusão. Algumas combinações se misturam tanto que parecem um único som; outras deixam as duas notas bem separadas e criam atrito. Em duas notas muito próximas, como numa 2ª menor, você chega a ouvir uma ondulação rápida, um tremor no som, chamado batimento.",
       "Na pauta, o intervalo harmônico aparece com as notas empilhadas na mesma vertical. No braço do violão, são duas cordas tocadas juntas."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "G4"
       ],
       "chord": true,
       "labels": [
        "5ªJ"
       ],
       "caption": "Intervalo harmônico: Dó e Sol escritos na mesma vertical e tocados juntos."
      }
     },
     {
      "title": "Três famílias de sonoridade",
      "body": [
       "As consonâncias perfeitas (uníssono, 5ª e 8ª) soam vazias e fundidas. As consonâncias imperfeitas (3ªs e 6ªs) soam doces, cheias e coloridas, como duas vozes que combinam. As dissonâncias (2ªs, 7ªs e trítono) soam ásperas e tensas, e dão vontade de resolver em outro intervalo.",
       "A 4ª justa é um caso especial. Sozinha, soa aberta e quase tão estável quanto a 5ª. Mas na harmonia tradicional, quando a nota de baixo é o baixo do acorde, ela é tratada como dissonância que pede resolução. Por isso, ao ouvir uma 4ª harmônica, preste atenção ao contexto."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Família",
        "Intervalos",
        "Som"
       ],
       "rows": [
        [
         "Consonância perfeita",
         "Uníssono, 5ª, 8ª",
         "Vazio, fundido"
        ],
        [
         "Consonância imperfeita",
         "3ªs e 6ªs",
         "Doce, cheio"
        ],
        [
         "Dissonância",
         "2ªs, 7ªs, trítono",
         "Áspero, tenso"
        ],
        [
         "Caso especial",
         "4ª justa",
         "Aberto, depende do baixo"
        ]
       ],
       "caption": "Classifique o som antes de tentar dar o nome exato."
      }
     },
     {
      "title": "Estratégias de escuta",
      "body": [
       "Classifique antes de nomear. Pergunte primeiro: soa vazio, doce ou áspero? Isso já corta as opções. Se soa vazio, sobram 5ª, 8ª e 4ª. Se soa doce, é uma 3ª ou uma 6ª. Se soa áspero, é uma 2ª, uma 7ª ou o trítono.",
       "Depois separe as notas na imaginação. Tente ouvir a nota de baixo sozinha, depois procure a de cima, e meça a distância como faria com um intervalo melódico. Tocar logo em seguida as duas notas separadas no instrumento ajuda a confirmar.",
       "Dentro de cada família, use o tamanho. Uma 3ª soa compacta, com as notas próximas; uma 6ª soa mais aberta, com espaço entre elas. Uma 2ª tem atrito forte e concentrado; uma 7ª tem atrito mais espalhado. A 7ª maior é a mais áspera das grandes, porque fica a um semitom da 8ª."
      ]
     },
     {
      "title": "Prática no violão, no baixo e na flauta",
      "body": [
       "No violão, toque juntas a 5ª corda solta (Lá) e a 4ª corda nas casas 0 (Ré, 4ª justa), 1 (Ré♯, trítono), 2 (Mi, 5ª justa), 4 (Fá♯, 6ª maior) e 6 (Sol♯, 7ª maior). Antes de olhar a casa, diga se cada par soa vazio, doce ou áspero; depois diga o nome.",
       "No baixo, intervalos harmônicos nos graves embolam, especialmente as 3ªs. Prefira 5ªs e 8ªs nas cordas 2ª e 1ª, entre as casas 5 e 12, e 10ªs (uma 3ª somada a uma 8ª) com a nota grave na 4ª corda e a de cima na 1ª, duas casas adiante, como Sol na 4ª corda, casa 5, e Si na 1ª corda, casa 7. Esses intervalos soam limpos. Perceber que uma 3ª soa turva na 4ª corda e clara na 1ª já é treino de ouvido.",
       "A flauta toca uma nota por vez, então use-a para conferir: depois de ouvir um par de notas juntas no violão, toque na flauta a nota de cima e compare. Se puder gravar o violão, toque a flauta junto com a gravação e forme você mesmo intervalos harmônicos, ouvindo a fusão mudar."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 5,
         "fret": 0,
         "label": "1"
        },
        {
         "string": 4,
         "fret": 0,
         "label": "4J"
        },
        {
         "string": 4,
         "fret": 1,
         "label": "TT"
        },
        {
         "string": 4,
         "fret": 2,
         "label": "5J"
        },
        {
         "string": 4,
         "fret": 4,
         "label": "6M"
        },
        {
         "string": 4,
         "fret": 6,
         "label": "7M"
        }
       ],
       "caption": "Lá solto da 5ª corda tocado junto com uma casa da 4ª corda de cada vez (TT é o trítono)."
      }
     }
    ],
    "points": [
     "Juntas, as duas notas viram uma cor única: ouça a fusão, não o movimento.",
     "Consonâncias perfeitas (uníssono, 5ª, 8ª): som vazio e fundido.",
     "Consonâncias imperfeitas (3ªs e 6ªs): som doce e cheio.",
     "Dissonâncias (2ªs, 7ªs, trítono): atrito e vontade de resolver.",
     "Classifique primeiro (vazio, doce ou áspero), depois separe as notas e meça."
    ],
    "example": "No violão, toque juntas a 3ª corda solta (Sol) e a 2ª corda solta (Si): é uma 3ª maior, doce. Depois toque a 2ª corda na casa 1 (Dó) junto com o Sol solto e ouça a 4ª justa, mais aberta."
   },
   "o-acordes-1": {
    "intro": "Distinguir acorde maior de acorde menor é a primeira habilidade do ouvido harmônico, e talvez a mais usada no dia a dia. Ela permite tirar a harmonia de uma música, entender por que uma progressão soa como soa e escolher acordes com intenção ao compor. A boa notícia é que a diferença está numa única nota, e você já conhece os intervalos que a explicam.",
    "sections": [
     {
      "title": "Uma única nota muda tudo",
      "body": [
       "Um acorde maior e um acorde menor com a mesma fundamental têm duas notas em comum: a fundamental, que dá o nome ao acorde, e a 5ª justa acima dela. Só muda a 3ª. No maior, ela fica 4 semitons acima da fundamental (3ª maior). No menor, fica 3 semitons acima (3ª menor).",
       "Em Dó: C é Dó, Mi e Sol; Cm é Dó, Mi♭ e Sol. Na cifra, a letra sozinha indica acorde maior e o m minúsculo indica menor.",
       "Olhando de outro jeito, o maior é uma 3ª maior com uma 3ª menor em cima, e o menor é o contrário: 3ª menor embaixo e 3ª maior em cima."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "E4",
        "G4",
        "C4",
        "Eb4",
        "G4"
       ],
       "chord": false,
       "labels": [
        "1",
        "3M",
        "5J",
        "1",
        "3m",
        "5J"
       ],
       "caption": "Arpejo de C e de Cm: a fundamental e a 5ª são iguais, só a 3ª muda."
      }
     },
     {
      "title": "A cor de cada um",
      "body": [
       "O acorde maior soa claro, aberto e resolvido. O menor soa mais escuro, mais introspectivo e, muitas vezes, mais sério. Os dois são estáveis: nenhum deles pede para ir a outro acorde, como acontece com acordes de 7ª ou diminutos.",
       "Cuidado com os rótulos alegre e triste. Um acorde menor tocado rápido, com ritmo animado, pode soar enérgico; um maior lento e suave pode soar melancólico. O clima vem do conjunto da música. O ouvido treinado precisa ignorar o clima e ouvir a 3ª."
      ]
     },
     {
      "title": "Estratégias de escuta",
      "body": [
       "Procure a 3ª. Imagine o acorde desmontado, uma nota de cada vez, da mais grave para a mais aguda, e preste atenção ao primeiro degrau acima da fundamental. Se esse degrau soar claro, é maior; se soar fechado, é menor.",
       "Compare as duas versões. Na dúvida, imagine sobre o mesmo baixo o acorde maior e o menor e veja qual dos dois combina com o que soou. Comparar ajuda mais do que julgar um acorde isolado.",
       "Numa música, comece pelo acorde onde a frase repousa, normalmente o primeiro ou o último. Descobrir se a tonalidade é maior ou menor dá contexto para os outros acordes."
      ]
     },
     {
      "title": "Prática no violão, no baixo e na flauta",
      "body": [
       "No violão, toque E e depois Em. Só uma nota muda: a 3ª corda passa da casa 1 (Sol♯) para solta (Sol). Alterne os dois devagar, ouvindo a troca. Faça o mesmo com A e Am: na 2ª corda, a casa 2 (Dó♯) vira casa 1 (Dó).",
       "No baixo, arpeje a partir do Dó da 3ª corda, casa 3: para o maior, use a 2ª corda nas casas 2 (Mi) e 5 (Sol); para o menor, nas casas 1 (Mi♭) e 5. Ouvir a 3ª isolada no arpejo treina o ouvido para achá-la dentro do acorde.",
       "Na flauta, toque os arpejos Dó, Mi, Sol e Dó, Mi♭, Sol, e depois repita a partir de Sol (com Si ou Si♭) e de Ré (com Fá♯ ou Fá). Por fim, use um aplicativo ou uma gravação com acordes ao acaso e diga maior ou menor antes de conferir."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 6,
         "fret": 0,
         "label": "1"
        },
        {
         "string": 5,
         "fret": 2,
         "label": "5"
        },
        {
         "string": 4,
         "fret": 2,
         "label": "1"
        },
        {
         "string": 3,
         "fret": 1,
         "label": "3"
        },
        {
         "string": 2,
         "fret": 0,
         "label": "5"
        },
        {
         "string": 1,
         "fret": 0,
         "label": "1"
        }
       ],
       "caption": "Acorde E: a 3ª (Sol♯) está na 3ª corda, casa 1. Solte essa corda e o acorde vira Em."
      }
     }
    ],
    "points": [
     "Maior: fundamental, 3ª maior e 5ª justa. C = Dó, Mi, Sol.",
     "Menor: fundamental, 3ª menor e 5ª justa. Cm = Dó, Mi♭, Sol.",
     "Só a 3ª muda, e a diferença é de um semitom.",
     "Não julgue pelo clima: ouça a nota logo acima da fundamental.",
     "Na dúvida, imagine as duas versões sobre o mesmo baixo e compare."
    ],
    "example": "No violão, toque A (casa 2 nas cordas 4, 3 e 2, com a 5ª e a 1ª corda soltas) e depois Am, trocando só a 2ª corda para a casa 1. Ouça o Dó♯ virar Dó."
   },
   "o-acordes-2": {
    "intro": "Além do maior e do menor, existem mais duas tríades: a diminuta e a aumentada. Tríade é um acorde de três notas formado por 3ªs empilhadas. Como há só dois tipos de 3ª, maior e menor, existem quatro combinações possíveis, e cada uma tem uma cor própria. Nesta aula você aprende a separar as quatro pelo ouvido, o que prepara o caminho para as tétrades e para usar acordes de tensão ao compor.",
    "sections": [
     {
      "title": "Quatro combinações de 3ªs",
      "body": [
       "A tríade maior empilha uma 3ª maior e uma 3ª menor. A menor faz o contrário: 3ª menor embaixo, maior em cima. Nas duas, a soma é uma 5ª justa, com 7 semitons.",
       "A diminuta empilha duas 3ªs menores. A soma dá 6 semitons, uma 5ª diminuta: a 5ª encolheu um semitom. A aumentada empilha duas 3ªs maiores, somando 8 semitons, uma 5ª aumentada: a 5ª esticou um semitom."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Tríade",
        "3ªs",
        "5ª",
        "Em Dó"
       ],
       "rows": [
        [
         "Maior",
         "M + m",
         "Justa",
         "C: Dó Mi Sol"
        ],
        [
         "Menor",
         "m + M",
         "Justa",
         "Cm: Dó Mi♭ Sol"
        ],
        [
         "Diminuta",
         "m + m",
         "Diminuta",
         "Cm(b5): Dó Mi♭ Sol♭"
        ],
        [
         "Aumentada",
         "M + M",
         "Aumentada",
         "C(#5): Dó Mi Sol♯"
        ]
       ],
       "caption": "As quatro tríades sobre Dó, com as 3ªs empilhadas de baixo para cima."
      }
     },
     {
      "title": "A cor de cada uma",
      "body": [
       "Maior e menor soam estáveis, uma clara e a outra escura. Essa diferença você já conhece.",
       "A diminuta soa apertada, fechada e tensa. Entre a fundamental e a 5ª há um trítono, e é isso que cria a sensação de que o acorde precisa se mover. No tom maior ela aparece no VII grau: em Dó maior, é Si, Ré e Fá, que puxa para a tônica.",
       "A aumentada soa expandida, misteriosa e suspensa, como uma pergunta sem resposta. Ela divide a 8ª em três partes iguais de 4 semitons, por isso não tem um centro claro: Dó, Mi e Sol♯ podem ser ouvidos com qualquer uma das três como fundamental. Na música popular aparece muito como passagem, por exemplo de C para C6, com a 5ª subindo por semitom: Sol, Sol♯, Lá."
      ]
     },
     {
      "title": "Estratégia em duas perguntas",
      "body": [
       "Primeiro pergunte: o acorde repousa ou não? Se repousa, é maior ou menor, e você decide pela 3ª, como na aula anterior. Se não repousa, é diminuta ou aumentada.",
       "Depois, se não repousa, pergunte: soa fechado e escuro, ou aberto e brilhante? A diminuta tem duas 3ªs menores e soa encolhida. A aumentada tem duas 3ªs maiores e soa esticada, com um brilho estranho.",
       "Uma pista extra está na nota mais aguda do arpejo. Compare a 5ª ouvida com a 5ª justa que você esperaria. Se ela parece um pouco baixa, é diminuta; se parece um pouco alta, aumentada."
      ]
     },
     {
      "title": "Prática no violão, no baixo e na flauta",
      "body": [
       "Na 5ª corda do violão, a partir do Lá solto, toque arpejadas as casas 0, 4 e 7 (maior), 0, 3 e 7 (menor), 0, 3 e 6 (diminuta) e 0, 4 e 8 (aumentada). Repita várias vezes, prestando atenção à última nota de cada arpejo.",
       "No baixo, faça o mesmo na 3ª corda, que também é Lá. Depois toque as tríades em ordem aleatória, sem olhar a mão, e diga qual foi. Na flauta, toque os arpejos a partir de Dó: Dó, Mi, Sol; Dó, Mi♭, Sol; Dó, Mi♭, Sol♭; e Dó, Mi, Sol♯.",
       "Para compor, experimente passar de C para F com um C(#5) no meio, ou usar a tríade diminuta como passagem entre dois acordes. Ouvir o efeito num contexto fixa a cor muito mais do que o acorde isolado."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 5,
         "fret": 0,
         "label": "1"
        },
        {
         "string": 5,
         "fret": 3,
         "label": "b3"
        },
        {
         "string": 5,
         "fret": 4,
         "label": "3"
        },
        {
         "string": 5,
         "fret": 6,
         "label": "b5"
        },
        {
         "string": 5,
         "fret": 7,
         "label": "5"
        },
        {
         "string": 5,
         "fret": 8,
         "label": "#5"
        }
       ],
       "caption": "5ª corda do violão a partir do Lá: cada tríade usa a corda solta e duas destas casas."
      }
     }
    ],
    "points": [
     "Maior e menor têm 5ª justa; a diferença está na 3ª.",
     "Diminuta: duas 3ªs menores e 5ª diminuta. Exemplo: Si, Ré, Fá.",
     "Aumentada: duas 3ªs maiores e 5ª aumentada. Exemplo: Dó, Mi, Sol♯.",
     "Primeiro: repousa ou não? Depois: fechado e escuro, ou aberto e brilhante?",
     "Diminuta soa tensa e fechada; aumentada soa expandida e suspensa."
    ],
    "example": "No violão, toque C na posição aberta e troque a 3ª corda solta (Sol) pela casa 1 (Sol♯) para ouvir C(#5). Depois volte a soltar a corda e ouça o acorde repousar."
   },
   "o-tetrades": {
    "intro": "Tétrade é uma tríade com mais uma 3ª empilhada em cima, que forma uma 7ª com a fundamental. Essa nota extra muda muito a cor do acorde e é a base da harmonia de gêneros como bossa nova, jazz, MPB e soul. Nesta aula você aprende a reconhecer os quatro tipos mais comuns: 7M, 7, m7 e m7(b5). São exatamente os acordes do campo harmônico maior, então ouvir bem os quatro é ouvir a maior parte das progressões que você vai tocar e compor.",
    "sections": [
     {
      "title": "Como se formam",
      "body": [
       "Partindo de Dó, os quatro tipos são: C7M, tríade maior com 7ª maior (Dó, Mi, Sol, Si); C7, tríade maior com 7ª menor (Dó, Mi, Sol, Si♭); Cm7, tríade menor com 7ª menor (Dó, Mi♭, Sol, Si♭); e Cm7(b5), tríade diminuta com 7ª menor (Dó, Mi♭, Sol♭, Si♭).",
       "A 7ª maior fica 11 semitons acima da fundamental, um semitom abaixo da 8ª. A 7ª menor fica 10 semitons acima, um tom abaixo da 8ª. Na cifra, 7M indica 7ª maior, e o 7 sozinho indica 7ª menor."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "E4",
        "G4",
        "B4",
        "C4",
        "E4",
        "G4",
        "Bb4"
       ],
       "chord": false,
       "labels": [
        "1",
        "3",
        "5",
        "7M",
        "1",
        "3",
        "5",
        "7"
       ],
       "caption": "Arpejos de C7M (com Si) e de C7 (com Si♭): a mesma tríade, com 7ªs diferentes."
      }
     },
     {
      "title": "A cor de cada tétrade",
      "body": [
       "O 7M soa suave, sonhador e sofisticado. É estável, um acorde de repouso, mas com um brilho a mais por causa da 7ª maior, que fica colada na fundamental uma 8ª acima.",
       "O 7, chamado acorde de 7ª da dominante, soa tenso e com direção. Entre a 3ª e a 7ª há um trítono (no C7, Mi e Si♭), e é ele que faz o acorde pedir resolução, normalmente para um acorde uma 5ª abaixo.",
       "O m7 soa escuro, macio e estável, mais aveludado que a tríade menor. O m7(b5), também chamado meio-diminuto, soa sombrio e instável, com a 5ª encolhida dando uma sensação de aperto."
      ]
     },
     {
      "title": "Estratégia de escuta",
      "body": [
       "Decida em duas etapas. Primeiro ouça a base: a tríade é maior ou menor? Depois, se for maior, pergunte se o acorde repousa (7M) ou empurra para outro (7). Se for menor, ouça se a 5ª está firme (m7) ou encolhida (m7(b5)).",
       "Para separar 7M de 7, ouça a nota mais aguda. No 7M, a 7ª maior fica a um semitom da fundamental e cria um brilho levemente áspero, quase um zumbido doce. No 7, a 7ª menor fica mais longe da 8ª, e o que chama atenção é a tensão do trítono."
      ]
     },
     {
      "title": "As tétrades no campo harmônico",
      "body": [
       "No tom maior, empilhando 3ªs sobre cada nota da escala, aparecem exatamente esses quatro tipos: I7M e IV7M; IIm7, IIIm7 e VIm7; V7; e VIIm7(b5). Isso significa que, sabendo o tom, a cor do acorde já dá uma pista do grau.",
       "Se ouvir um acorde 7 numa música em tom maior, é provável que seja o V grau ou um acorde que prepara outro. Um m7(b5) costuma ser o VII grau ou a preparação de um acorde menor."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Grau",
        "Em Dó",
        "Tipo"
       ],
       "rows": [
        [
         "I7M",
         "C7M",
         "7M"
        ],
        [
         "IIm7",
         "Dm7",
         "m7"
        ],
        [
         "IIIm7",
         "Em7",
         "m7"
        ],
        [
         "IV7M",
         "F7M",
         "7M"
        ],
        [
         "V7",
         "G7",
         "7"
        ],
        [
         "VIm7",
         "Am7",
         "m7"
        ],
        [
         "VIIm7(b5)",
         "Bm7(b5)",
         "m7(b5)"
        ]
       ],
       "caption": "Campo harmônico de Dó maior em tétrades: só aparecem os quatro tipos desta aula."
      }
     },
     {
      "title": "Prática no violão, no baixo e na flauta",
      "body": [
       "No violão, sobre o Lá solto da 5ª corda, toque A7M (cordas 4, 3, 2 e 1 nas casas 2, 1, 2 e 0), A7 (2, 0, 2, 0), Am7 (2, 0, 1, 0) e Am7(b5) (1, 0, 1, sem a 1ª corda). De um para o outro mudam uma ou duas notas, e você ouve cada mudança de cor.",
       "No baixo, arpeje a partir do Dó da 3ª corda, casa 3: Mi na 2ª corda, casa 2; Sol na casa 5 da mesma corda; Si na 1ª corda, casa 4, ou Si♭ na casa 3. Para os menores, use o Mi♭ na 2ª corda, casa 1, e, no m7(b5), o Sol♭ na casa 4.",
       "Na flauta, arpeje o campo harmônico de Dó em tétrades, de C7M até Bm7(b5), ouvindo a cor de cada acorde. Para compor, escreva uma progressão IIm7, V7, I7M e repare como cada tipo cumpre um papel: preparar, tensionar e repousar."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 5,
         "fret": 0,
         "label": "1"
        },
        {
         "string": 4,
         "fret": 2,
         "label": "5"
        },
        {
         "string": 3,
         "fret": 1,
         "label": "7M"
        },
        {
         "string": 2,
         "fret": 2,
         "label": "3"
        },
        {
         "string": 1,
         "fret": 0,
         "label": "5"
        }
       ],
       "caption": "A7M: a 7ª maior (Sol♯) está na 3ª corda, casa 1. Solte essa corda e o acorde vira A7."
      }
     }
    ],
    "points": [
     "7M: tríade maior e 7ª maior. C7M = Dó, Mi, Sol, Si. Suave e estável.",
     "7: tríade maior e 7ª menor. C7 = Dó, Mi, Sol, Si♭. Tenso, quer resolver.",
     "m7: tríade menor e 7ª menor. Cm7 = Dó, Mi♭, Sol, Si♭. Escuro e macio.",
     "m7(b5): tríade diminuta e 7ª menor. Cm7(b5) = Dó, Mi♭, Sol♭, Si♭. Sombrio e instável.",
     "Ouça primeiro a base, maior ou menor; depois a 7ª ou a 5ª."
    ],
    "example": "No violão, toque A7M, A7, Am7 e Am7(b5) com o Lá da 5ª corda solta no baixo e ouça a 3ª, a 5ª e a 7ª mudando de um acorde para o outro."
   },
   "o-inversoes": {
    "intro": "Uma tríade não precisa ter a fundamental como nota mais grave. Qualquer uma das suas três notas pode ficar no baixo, e cada escolha muda o peso e a função do acorde. Reconhecer inversões pelo ouvido é essencial para quem toca baixo, porque é exatamente a nota que você escolhe tocar, e para quem compõe, porque as inversões permitem linhas de baixo que andam por grau em vez de saltar.",
    "sections": [
     {
      "title": "Três posições",
      "body": [
       "Com a fundamental no baixo, o acorde está em estado fundamental. Com a 3ª no baixo, está na 1ª inversão. Com a 5ª no baixo, na 2ª inversão. Na cifra, a inversão aparece com uma barra: C/E é o acorde de Dó maior com Mi no baixo, e C/G, com Sol no baixo.",
       "O que define a inversão é só a nota mais grave. As notas de cima podem estar em qualquer ordem e repetidas à vontade."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Posição",
        "No baixo",
        "Em Dó",
        "Som"
       ],
       "rows": [
        [
         "Estado fundamental",
         "Fundamental",
         "C",
         "Firme"
        ],
        [
         "1ª inversão",
         "3ª",
         "C/E",
         "Leve"
        ],
        [
         "2ª inversão",
         "5ª",
         "C/G",
         "Instável"
        ]
       ],
       "caption": "As três posições da tríade de Dó maior."
      }
     },
     {
      "title": "O que se ouve em cada uma",
      "body": [
       "No estado fundamental, o acorde soa firme, assentado, completo. É a posição de começo e de chegada.",
       "Na 1ª inversão, o acorde soa mais leve e menos conclusivo, como se estivesse a caminho. Ela é ótima para linhas de baixo que andam por grau: em C, G/B, Am, o baixo desce Dó, Si, Lá, bem mais suave do que saltar de Dó para Sol.",
       "Na 2ª inversão, o acorde soa instável, como se flutuasse à espera de outro. Isso acontece porque a fundamental fica uma 4ª justa acima do baixo, e você já viu que a 4ª sobre o baixo é tratada como tensão. É comum no I grau logo antes do V, como C/G seguido de G7, e sobre baixos parados, quando os acordes mudam por cima e o baixo fica na mesma nota."
      ],
      "figure": {
       "type": "staff",
       "clef": "fa",
       "notes": [
        "E3",
        "G3",
        "C4"
       ],
       "chord": true,
       "labels": [
        "C/E"
       ],
       "caption": "C/E na clave de Fá: o Mi é a nota mais grave; Sol e Dó ficam acima."
      }
     },
     {
      "title": "Estratégia de escuta",
      "body": [
       "Ignore o resto e ouça só a nota mais grave. Depois pergunte: essa nota é o nome do acorde? Se for, é estado fundamental. Se não for, ela é a 3ª ou a 5ª?",
       "Uma pista para separar as inversões: na 2ª inversão, o baixo e a nota que dá nome ao acorde formam uma 4ª, com aquele som aberto e suspenso. Na 1ª inversão, eles formam uma 6ª, um som doce e cheio.",
       "Treine também a leitura de cifras com barra. Ao ver C/E numa partitura, imagine primeiro o Mi grave e depois o acorde por cima."
      ]
     },
     {
      "title": "Prática no violão e no baixo",
      "body": [
       "No violão, toque C com o Dó da 5ª corda, casa 3, no baixo. Depois toque também a 6ª corda solta (C/E) e, em seguida, a 6ª corda na casa 3 (C/G), mantendo o resto do acorde. Ouça o peso mudar.",
       "Este é o exercício ideal para o baixo. Grave C, F e G no violão, um compasso cada, e toque por baixo cada uma das três notas de cada acorde. Para C, use Dó na 3ª corda, casa 3, Mi na 4ª corda solta e Sol na 4ª corda, casa 3. Ouça o mesmo acorde parecer firme, leve ou instável conforme a nota que você escolhe.",
       "Para compor, escreva uma progressão I, IV, V, I em Dó e depois reescreva o baixo usando inversões para que ele ande por grau ou fique parado, por exemplo C, F/C, G/B, C. Toque as duas versões e compare."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 6,
         "fret": 0,
         "label": "3"
        },
        {
         "string": 6,
         "fret": 3,
         "label": "5"
        },
        {
         "string": 5,
         "fret": 3,
         "label": "1"
        },
        {
         "string": 4,
         "fret": 2,
         "label": "3"
        },
        {
         "string": 3,
         "fret": 0,
         "label": "5"
        },
        {
         "string": 2,
         "fret": 1,
         "label": "1"
        },
        {
         "string": 1,
         "fret": 0,
         "label": "3"
        }
       ],
       "caption": "C com três baixos possíveis: Dó (5ª corda, casa 3), Mi (6ª corda solta) ou Sol (6ª corda, casa 3)."
      }
     }
    ],
    "points": [
     "Estado fundamental: fundamental no baixo. Som firme e conclusivo.",
     "1ª inversão: 3ª no baixo, como C/E. Som leve, bom para baixos que andam por grau.",
     "2ª inversão: 5ª no baixo, como C/G. Som instável; comum antes do V grau e sobre baixo parado.",
     "Só a nota mais grave define a inversão; a ordem das notas de cima não importa.",
     "Ouça o baixo e pergunte: é o nome do acorde, a 3ª ou a 5ª?"
    ],
    "example": "No baixo, enquanto uma gravação toca C no violão, toque Dó (3ª corda, casa 3), Mi (4ª corda solta) e Sol (4ª corda, casa 3), um de cada vez, e diga a posição que cada um cria."
   },
   "o-escalas-1": {
    "intro": "Antes de reconhecer acordes, graus ou progressões, o ouvido precisa responder a uma pergunta básica: a música está num tom maior ou menor? Essa diferença muda o clima de tudo, e quem compõe escolhe entre as duas o tempo todo. Nesta aula você vai entender o que muda entre a escala maior e a menor natural, quais notas fazem a diferença e como treinar a comparação no instrumento até ela virar reflexo.",
    "sections": [
     {
      "title": "A escala maior",
      "body": [
       "Escala é uma sequência de notas em ordem, da tônica até a tônica seguinte, uma 8ª acima. A tônica é a nota de repouso, a que soa como casa. O que dá a cara de cada escala é a distância entre as notas vizinhas: tom (T), que no violão equivale a duas casas, ou semitom (S), que equivale a uma casa.",
       "A escala maior segue a fórmula T T S T T T S. Em Dó maior isso dá Dó Ré Mi Fá Sol Lá Si Dó, só com teclas brancas no teclado. Os dois semitons ficam entre Mi e Fá e entre Si e Dó, ou seja, entre a 3ª e a 4ª e entre a 7ª e a 8ª."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "D4",
        "E4",
        "F4",
        "G4",
        "A4",
        "B4",
        "C5"
       ],
       "labels": [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8"
       ],
       "caption": "Dó maior: semitons entre 3 e 4 e entre 7 e 8."
      }
     },
     {
      "title": "A escala menor natural",
      "body": [
       "A menor natural segue a fórmula T S T T S T T. Partindo da mesma tônica, ela tem três notas abaixadas em relação à maior: a 3ª, a 6ª e a 7ª. Dó menor natural fica Dó Ré Mi♭ Fá Sol Lá♭ Si♭ Dó.",
       "Repare que as notas 1, 2, 4 e 5 são iguais nas duas escalas. Por isso o começo da subida até a 2ª não ajuda a decidir. Toda a diferença está concentrada em três pontos, e o mais importante deles aparece logo no terceiro som."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "D4",
        "Eb4",
        "F4",
        "G4",
        "Ab4",
        "Bb4",
        "C5"
       ],
       "labels": [
        "1",
        "2",
        "3m",
        "4",
        "5",
        "6m",
        "7m",
        "8"
       ],
       "caption": "Dó menor natural: 3ª, 6ª e 7ª abaixadas."
      }
     },
     {
      "title": "O que o ouvido procura",
      "body": [
       "A pista decisiva é a 3ª. Na maior, a distância da tônica até a 3ª é uma 3ª maior, dois tons; o som é claro, aberto. Na menor, é uma 3ª menor, um tom e meio; o som fica mais escuro e fechado. Os três primeiros sons já resolvem a dúvida na maioria dos casos.",
       "A segunda pista está no topo. Na maior, a 7ª fica um semitom abaixo da tônica. Essa nota se chama sensível porque puxa com força para cima, e a chegada na 8ª soa conclusiva. Na menor natural, a 7ª fica um tom abaixo, não há sensível e a chegada é mais suave, quase como se a escala pousasse sem pressa.",
       "A terceira pista é a 6ª. Na menor ela fica a um semitom da 5ª, o que dá um peso melancólico quando a escala desce de Lá♭ para Sol. Na maior, de Lá para Sol há um tom inteiro, e a descida soa mais leve."
      ]
     },
     {
      "title": "Treino no instrumento",
      "body": [
       "Toque a mesma tônica nas duas escalas, uma logo depois da outra, sempre subindo e descendo. Depois peça a alguém, ou a um aplicativo, para tocar uma das duas sem avisar qual. Ouça só os três primeiros sons e decida. Em seguida confirme pelo topo.",
       "No baixo, Sol maior cabe numa região só, sem trocar de posição. Para transformar em Sol menor natural, você abaixa uma casa em três lugares: o Si da 4ª corda passa da casa 7 para a 6, o Mi da 3ª corda passa da casa 7 para a 6 e o Fá♯ da 2ª corda passa da casa 4 para a 3. Toque as duas versões seguidas e preste atenção ao que muda no ouvido quando o dedo muda de casa."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "baixo",
       "dots": [
        {
         "string": 4,
         "fret": 3,
         "label": "1"
        },
        {
         "string": 4,
         "fret": 5,
         "label": "2"
        },
        {
         "string": 4,
         "fret": 7,
         "label": "3"
        },
        {
         "string": 3,
         "fret": 3,
         "label": "4"
        },
        {
         "string": 3,
         "fret": 5,
         "label": "5"
        },
        {
         "string": 3,
         "fret": 7,
         "label": "6"
        },
        {
         "string": 2,
         "fret": 4,
         "label": "7"
        },
        {
         "string": 2,
         "fret": 5,
         "label": "8"
        }
       ],
       "caption": "Sol maior no baixo. Para a menor natural, recue uma casa nos graus 3, 6 e 7."
      }
     }
    ],
    "points": [
     "Maior: T T S T T T S. Menor natural: T S T T S T T.",
     "Na mesma tônica, a menor natural abaixa a 3ª, a 6ª e a 7ª.",
     "A 3ª decide: clara é maior, escura é menor.",
     "Sensível um semitom abaixo da tônica indica escala maior; sem ela, a chegada fica suave.",
     "Compare sempre as duas escalas a partir da mesma tônica."
    ],
    "example": "Na flauta, toque Sol maior (com Fá♯) subindo e descendo e, logo depois, Sol menor natural (com Si♭, Mi♭ e Fá natural). Compare o terceiro som, Si contra Si♭, e o último passo antes da tônica, Fá♯ contra Fá."
   },
   "o-escalas-2": {
    "intro": "A escala menor não tem uma forma só. Ao longo da história, os músicos foram alterando a 6ª e a 7ª para criar mais tensão no fim da escala e para evitar saltos difíceis. Disso nasceram três formas: natural, harmônica e melódica. Saber distinguir as três pelo ouvido ajuda a reconhecer o clima de uma melodia e dá a você mais cores para compor em tom menor.",
    "sections": [
     {
      "title": "O que as três têm em comum",
      "body": [
       "Todas as formas menores começam igual: tônica, 2ª maior e 3ª menor. Também compartilham a 4ª justa e a 5ª justa. Por isso, se o começo soa escuro, você já sabe que está numa menor; a dúvida passa a ser qual delas.",
       "A resposta está toda no topo, entre a 5ª e a 8ª. É ali que o ouvido deve se concentrar. Se o começo soar claro, com 3ª maior, a escala é maior e nenhuma das três formas menores se aplica.",
       "Nesta aula usamos Lá menor, que não tem acidentes na armadura. Assim, qualquer sustenido que aparecer é uma alteração da forma, e fica fácil ver na pauta o que o ouvido percebe."
      ]
     },
     {
      "title": "Natural e harmônica",
      "body": [
       "A menor natural usa só as notas da armadura. Em Lá menor: Lá Si Dó Ré Mi Fá Sol Lá. A 7ª, Sol, fica um tom abaixo da tônica, então não há sensível. O final soa suave, sem aquele puxão para a 8ª.",
       "A harmônica eleva a 7ª em um semitom: Sol vira Sol♯. Agora existe sensível, e a chegada no Lá fica decidida. O efeito colateral é um salto de um tom e meio entre Fá e Sol♯, uma 2ª aumentada. Esse salto soa exótico, com sabor que lembra o flamenco e a música do Oriente Médio, e é a marca mais fácil de reconhecer entre as três formas."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "A3",
        "B3",
        "C4",
        "D4",
        "E4",
        "F4",
        "G#4",
        "A4"
       ],
       "labels": [
        "1",
        "2",
        "3m",
        "4",
        "5",
        "6m",
        "7M",
        "8"
       ],
       "caption": "Lá menor harmônica: o salto Fá para Sol♯ é uma 2ª aumentada."
      }
     },
     {
      "title": "Melódica",
      "body": [
       "A melódica eleva a 6ª e a 7ª na subida: Lá Si Dó Ré Mi Fá♯ Sol♯ Lá. Com isso o salto estranho desaparece, porque de Fá♯ para Sol♯ há só um tom. A metade de baixo soa menor e a metade de cima soa exatamente como a escala maior.",
       "Na tradição clássica, a melódica desce como a natural, com Sol e Fá naturais. No jazz e em boa parte da música popular, ela costuma ser usada igual nos dois sentidos. Para o ouvido, a pista é um começo escuro seguido de um final brilhante e fluido."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "A3",
        "B3",
        "C4",
        "D4",
        "E4",
        "F#4",
        "G#4",
        "A4"
       ],
       "labels": [
        "1",
        "2",
        "3m",
        "4",
        "5",
        "6M",
        "7M",
        "8"
       ],
       "caption": "Lá menor melódica subindo: 6ª e 7ª elevadas."
      }
     },
     {
      "title": "Roteiro de reconhecimento",
      "body": [
       "Ouça primeiro a 3ª para confirmar que é menor. Depois espere o topo e faça três perguntas em ordem. Houve um salto esquisito perto do fim? Harmônica. O final soou como o de uma escala maior? Melódica. O final pousou sem sensível? Natural.",
       "Quando a escala vier descendo, a ordem inverte: a primeira coisa que você ouve é o topo. Uma descida que começa com um semitom, de Lá para Sol♯, já elimina a natural. Se logo em seguida vier o salto de Sol♯ para Fá, é a harmônica."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Forma",
        "6ª",
        "7ª",
        "Marca no ouvido"
       ],
       "rows": [
        [
         "Natural",
         "menor",
         "menor",
         "final suave"
        ],
        [
         "Harmônica",
         "menor",
         "maior",
         "salto de 2ª aum."
        ],
        [
         "Melódica",
         "maior",
         "maior",
         "final de maior"
        ]
       ],
       "caption": "As três formas menores diferem só na 6ª e na 7ª."
      }
     }
    ],
    "points": [
     "Todas as menores têm 3ª menor; a diferença está na 6ª e na 7ª.",
     "Natural: sem sensível, final suave.",
     "Harmônica: 7ª elevada e salto de 2ª aumentada entre 6ª e 7ª.",
     "Melódica: 6ª e 7ª elevadas na subida; final igual ao da maior.",
     "Lá menor: Fá e Sol na natural, Sol♯ na harmônica, Fá♯ e Sol♯ na melódica."
    ],
    "example": "No violão, toque Lá menor a partir da 5ª corda solta: Si na casa 2 e Dó na casa 3; na 4ª corda, Ré solta, Mi na casa 2 e Fá na casa 3; na 3ª corda, Sol solta e Lá na casa 2. Para a harmônica, troque o Sol solto pelo Sol♯ da casa 1. Para a melódica, troque também o Fá pelo Fá♯ da casa 4 da 4ª corda."
   },
   "o-modos": {
    "intro": "Os modos são escalas de sete notas que nascem do mesmo conjunto de notas da escala maior, só que começando em outro grau. Cada um tem uma cor própria, e essa cor depende de uma ou duas notas que o separam da maior ou da menor natural. Para quem compõe, os modos são um atalho para climas muito específicos: o mistério do frígio, a leveza do lídio, o balanço do mixolídio. Nesta aula você aprende a reconhecê-los pelo ouvido.",
    "sections": [
     {
      "title": "Tônica fixa, cor que muda",
      "body": [
       "Tocar Ré Mi Fá Sol Lá Si Dó é tocar as mesmas notas de Dó maior. O que faz disso o modo dórico de Ré é a tônica: o ouvido precisa sentir o Ré como casa. Por isso modo só existe com a tônica bem firme, normalmente com um bordão, que é uma nota grave mantida soando, ou com um baixo parado.",
       "Para comparar cores, o melhor é manter sempre a mesma tônica. Nesta aula usamos Lá, que no violão é a 5ª corda solta e no baixo é a 3ª corda solta. Assim só a nota característica muda, e o ouvido isola o que importa."
      ]
     },
     {
      "title": "Os dois modos menores",
      "body": [
       "O dórico é uma menor natural com a 6ª maior. Lá dórico: Lá Si Dó Ré Mi Fá♯ Sol. A 3ª menor dá o fundo escuro, mas o Fá♯ acrescenta um brilho que tira o peso triste. Soa melancólico e ao mesmo tempo com balanço, muito usado no funk, no jazz modal e no rock.",
       "O frígio é uma menor natural com a 2ª menor. Lá frígio: Lá Si♭ Dó Ré Mi Fá Sol. O semitom colado logo acima da tônica cria tensão e um ar sombrio. É o som que se associa ao flamenco e ao metal."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "A3",
        "B3",
        "C4",
        "D4",
        "E4",
        "F#4",
        "G4",
        "A4"
       ],
       "labels": [
        "1",
        "2",
        "3m",
        "4",
        "5",
        "6M",
        "7m",
        "8"
       ],
       "caption": "Lá dórico: menor com 6ª maior (Fá♯)."
      }
     },
     {
      "title": "Os dois modos maiores",
      "body": [
       "O lídio é uma escala maior com a 4ª aumentada. Lá lídio: Lá Si Dó♯ Ré♯ Mi Fá♯ Sol♯. A 4ª elevada fica a um trítono da tônica e tira o peso da descida para a 3ª. O resultado é luminoso, suspenso, como se a música flutuasse. É frequente em trilhas de cinema.",
       "O mixolídio é uma escala maior com a 7ª menor. Lá mixolídio: Lá Si Dó♯ Ré Mi Fá♯ Sol. O começo é claro como na maior, mas não há sensível: o Sol fica um tom abaixo do Lá e a chegada é relaxada. Esse som está no rock, no blues, no forró e no baião."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "A3",
        "B3",
        "C#4",
        "D4",
        "E4",
        "F#4",
        "G4",
        "A4"
       ],
       "labels": [
        "1",
        "2",
        "3M",
        "4",
        "5",
        "6M",
        "7m",
        "8"
       ],
       "caption": "Lá mixolídio: maior com 7ª menor (Sol natural)."
      }
     },
     {
      "title": "Roteiro de reconhecimento",
      "body": [
       "Primeiro decida a 3ª. Se for menor, compare com a menor natural e procure a nota diferente: 6ª elevada é dórico, 2ª abaixada é frígio. Se for maior, compare com a escala maior: 4ª elevada é lídio, 7ª abaixada é mixolídio.",
       "Na prática, o frígio se denuncia logo no segundo som, pelo semitom acima da tônica. O lídio aparece quando a melodia passa pela 4ª, que soa estranhamente alta. O dórico e o mixolídio são os mais sutis; ouça com calma a 6ª e a 7ª."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Modo",
        "Base",
        "Nota marcante",
        "Em Lá"
       ],
       "rows": [
        [
         "Dórico",
         "menor",
         "6ª maior",
         "Fá♯"
        ],
        [
         "Frígio",
         "menor",
         "2ª menor",
         "Si♭"
        ],
        [
         "Lídio",
         "maior",
         "4ª aumentada",
         "Ré♯"
        ],
        [
         "Mixolídio",
         "maior",
         "7ª menor",
         "Sol"
        ]
       ],
       "caption": "Cada modo se separa da maior ou da menor natural por uma nota."
      }
     }
    ],
    "points": [
     "Modo só aparece com a tônica fixa: use bordão ou baixo parado.",
     "Dórico: menor com 6ª maior. Frígio: menor com 2ª menor.",
     "Lídio: maior com 4ª aumentada. Mixolídio: maior com 7ª menor.",
     "Primeiro decida a 3ª, depois procure a nota característica.",
     "Em Lá: Fá♯ no dórico, Si♭ no frígio, Ré♯ no lídio, Sol no mixolídio."
    ],
    "example": "No violão, deixe a 5ª corda solta (Lá) soando e toque nas cordas de cima a menor natural com Fá na casa 3 da 4ª corda; depois troque pelo Fá♯ da casa 4 para ouvir o dórico. Em seguida toque Lá maior com Sol♯ na casa 1 da 3ª corda e troque pelo Sol solto para ouvir o mixolídio."
   },
   "o-graus-1": {
    "intro": "Reconhecer intervalos é medir a distância entre duas notas. Reconhecer graus é outra coisa: é sentir o papel que uma nota cumpre dentro do tom. A mesma nota Sol soa como casa em Sol maior e como patamar em Dó maior. Esse tipo de escuta, chamado de escuta funcional, é o que permite tirar melodias de ouvido e escolher notas com intenção ao compor. Comece pelos três graus mais estáveis: 1, 3 e 5.",
    "sections": [
     {
      "title": "Primeiro, fixe a tônica",
      "body": [
       "Um grau só faz sentido em relação à tônica. Por isso, antes de julgar qualquer nota, o ouvido precisa saber onde está a casa. A forma mais segura de fixar o tom é tocar uma cadência curta, como I, IV, V e I. Em Dó maior: C, F, G e C.",
       "Depois da cadência, deixe o último acorde ecoar na memória. Toda nota que vier em seguida será ouvida contra esse fundo. Se você perder a referência, toque a cadência de novo. Isso não é trapaça: é exatamente o que o ouvido treinado faz sem perceber."
      ]
     },
     {
      "title": "Os três graus estáveis",
      "body": [
       "A tônica, grau 1, é repouso total. Uma melodia que para nela soa terminada, sem pedir nada. A 5ª, chamada dominante, também é estável, mas soa aberta, firme e oca, como um patamar de escada: dá para parar, mas fica a sensação de que a história continua.",
       "A 3ª, chamada mediante, é estável e colorida. É ela que carrega o caráter maior ou menor do tom. Uma melodia que termina na 3ª soa doce, resolvida, mas menos definitiva do que na tônica.",
       "Juntos, 1, 3 e 5 formam o acorde de tônica. Em Dó maior, Dó, Mi e Sol; em Sol maior, Sol, Si e Ré. Isso explica a estabilidade: são as notas do próprio acorde de repouso."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "E4",
        "G4",
        "C5"
       ],
       "labels": [
        "1",
        "3",
        "5",
        "1"
       ],
       "caption": "Em Dó maior, os graus estáveis formam o acorde de C."
      }
     },
     {
      "title": "Como decidir",
      "body": [
       "Ouça a nota e faça a primeira pergunta: ela soa como fim? Se sim, é a tônica. Se não, mas ainda parece pertencer ao acorde de repouso, decida entre cor e firmeza. Cor doce e definida aponta para a 3ª. Som aberto e neutro, quase sem cor, aponta para a 5ª.",
       "Para conferir, imagine a escala caminhando da nota até a tônica mais próxima. Da 5ª até a tônica de cima são três passos; da 3ª até a tônica de baixo são dois. Depois toque o caminho no instrumento e veja se a contagem bate.",
       "Atenção à oitava: a 5ª pode estar acima ou abaixo da tônica. Abaixo, ela soa grave e de apoio, como a nota que o baixo toca antes de voltar à casa. A função é a mesma; só o registro muda."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Grau",
        "Nome",
        "Sensação",
        "Em Dó",
        "Em Sol"
       ],
       "rows": [
        [
         "1",
         "Tônica",
         "casa, fim",
         "Dó",
         "Sol"
        ],
        [
         "3",
         "Mediante",
         "cor, doçura",
         "Mi",
         "Si"
        ],
        [
         "5",
         "Dominante",
         "patamar aberto",
         "Sol",
         "Ré"
        ]
       ],
       "caption": "Os três graus estáveis e como cada um soa."
      }
     },
     {
      "title": "Treino no violão",
      "body": [
       "Toque um acorde de G e deixe soar. Depois, só na 1ª corda, toque uma de três notas: Sol na casa 3, Si na casa 7 ou Ré na casa 10. Escolha ao acaso, de olhos fechados se puder, e diga em voz baixa casa, cor ou patamar antes de olhar o dedo.",
       "Quando acertar com frequência, mude o tom. Toque C e use a mesma corda: Sol na casa 3 agora é a 5ª, Mi na casa 12 é a 3ª, Dó na casa 8 é a tônica. Perceber que a mesma casa muda de papel é o centro desta aula."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 1,
         "fret": 3,
         "label": "1"
        },
        {
         "string": 1,
         "fret": 7,
         "label": "3"
        },
        {
         "string": 1,
         "fret": 10,
         "label": "5"
        }
       ],
       "caption": "Tom de Sol: tônica, 3ª e 5ª na 1ª corda."
      }
     }
    ],
    "points": [
     "Grau é a função da nota no tom, não a nota isolada.",
     "Fixe a tônica com uma cadência antes de julgar qualquer nota.",
     "1: repouso total. 3: estável e colorida. 5: estável, aberta, patamar.",
     "1, 3 e 5 formam o acorde de tônica. Em Dó maior: Dó, Mi, Sol.",
     "Confira caminhando pela escala até a tônica mais próxima."
    ],
    "example": "No baixo, em Lá maior, toque a 3ª corda solta (Lá) várias vezes para fixar a casa. Depois toque ao acaso Lá (3ª corda solta), Dó♯ (3ª corda, casa 4) ou Mi (2ª corda, casa 2) e classifique cada uma como casa, cor ou patamar."
   },
   "o-graus-2": {
    "intro": "Com 1, 3 e 5 no ouvido, falta conhecer os graus que se movem: 2, 4, 6 e 7. Eles são instáveis, ou seja, soam como se estivessem a caminho de algum lugar. Cada um tem uma direção preferida, chamada tendência, e é justamente essa tendência que permite reconhecê-los. Para quem compõe, conhecer as tendências é saber onde a melodia cria expectativa e onde ela entrega repouso.",
    "sections": [
     {
      "title": "Estáveis e instáveis",
      "body": [
       "Na escala maior, os graus 1, 3 e 5 pertencem ao acorde de tônica e por isso soam estáveis. Os outros quatro ficam entre eles e pedem resolução, que é o movimento para uma nota estável vizinha. Quase sempre essa resolução é um passo de 2ª, para cima ou para baixo.",
       "Cada grau tem um nome tradicional. Conhecê-los ajuda a ler livros de teoria e a falar sobre música com outros músicos."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Grau",
        "Nome",
        "Tendência",
        "Em Dó"
       ],
       "rows": [
        [
         "1",
         "Tônica",
         "repouso",
         "Dó"
        ],
        [
         "2",
         "Supertônica",
         "desce ao 1 ou sobe ao 3",
         "Ré"
        ],
        [
         "3",
         "Mediante",
         "estável",
         "Mi"
        ],
        [
         "4",
         "Subdominante",
         "desce ao 3",
         "Fá"
        ],
        [
         "5",
         "Dominante",
         "estável",
         "Sol"
        ],
        [
         "6",
         "Superdominante",
         "desce ao 5",
         "Lá"
        ],
        [
         "7",
         "Sensível",
         "sobe ao 1",
         "Si"
        ]
       ],
       "caption": "Os sete graus da escala maior e suas tendências."
      }
     },
     {
      "title": "A sensação de cada grau instável",
      "body": [
       "A 7ª, a sensível, fica um semitom abaixo da tônica. É o grau mais tenso de todos: ao ouvir a sensível parada, o ouvido quase pede a tônica por conta própria. Se a nota parece um degrau que ficou faltando, é ela.",
       "A 4ª fica um semitom acima da 3ª e tende a cair nela. Soa como um peso suspenso, algo que vai descer a qualquer momento. A 6ª soa suave, um pouco melancólica mesmo em tom maior, e tende a descer um tom até a 5ª. A 2ª é a mais leve: soa de passagem, sem drama, e pode ir tanto para a tônica quanto para a 3ª."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "B4",
        "C5",
        "F4",
        "E4",
        "A4",
        "G4",
        "D4",
        "C4"
       ],
       "labels": [
        "7",
        "1",
        "4",
        "3",
        "6",
        "5",
        "2",
        "1"
       ],
       "caption": "Em Dó maior, cada grau instável resolvendo na nota estável vizinha."
      }
     },
     {
      "title": "Resolver na imaginação",
      "body": [
       "A estratégia mais confiável é deixar a nota resolver dentro da sua cabeça. Depois de ouvi-la, imagine para onde ela quer ir e siga pela escala, passo a passo, até a tônica mais próxima. Conte os degraus.",
       "Se a nota resolve subindo um semitom e já chega em casa, era a 7ª. Se desce um semitom e para num som estável e colorido, era a 4ª indo à 3ª. Se desce um tom até um patamar aberto, era a 6ª indo à 5ª. Se um único passo leva direto à tônica, descendo, era a 2ª.",
       "No começo, toque a resolução no instrumento depois de decidir. Com o tempo, a imaginação passa a dar conta sozinha e a resposta vem quase no mesmo instante em que a nota soa."
      ]
     },
     {
      "title": "Treino no baixo",
      "body": [
       "Fixe o tom de Ré maior tocando a 2ª corda solta algumas vezes. A escala inteira cabe em duas cordas: Ré, Mi e Fá♯ na 2ª corda, nas casas 0, 2 e 4; Sol, Lá, Si, Dó♯ e Ré na 1ª corda, nas casas 0, 2, 4, 6 e 7.",
       "Toque um grau instável, segure a nota por dois segundos, observe a tensão e só então resolva. Dó♯ vai ao Ré, Sol desce ao Fá♯, Si desce ao Lá, Mi desce ao Ré. Depois inverta a ordem: alguém toca, você diz o grau, e só então confere."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "baixo",
       "dots": [
        {
         "string": 2,
         "fret": 0,
         "label": "1"
        },
        {
         "string": 2,
         "fret": 2,
         "label": "2"
        },
        {
         "string": 2,
         "fret": 4,
         "label": "3"
        },
        {
         "string": 1,
         "fret": 0,
         "label": "4"
        },
        {
         "string": 1,
         "fret": 2,
         "label": "5"
        },
        {
         "string": 1,
         "fret": 4,
         "label": "6"
        },
        {
         "string": 1,
         "fret": 6,
         "label": "7"
        },
        {
         "string": 1,
         "fret": 7,
         "label": "8"
        }
       ],
       "caption": "Ré maior no baixo, com os graus em cada casa."
      }
     }
    ],
    "points": [
     "Estáveis: 1, 3 e 5. Instáveis: 2, 4, 6 e 7.",
     "7, a sensível: um semitom abaixo da tônica, puxa para cima.",
     "4 desce um semitom até a 3ª; 6 desce um tom até a 5ª.",
     "2 é leve e de passagem; vai ao 1 ou ao 3.",
     "Resolva a nota na imaginação e conte os degraus até a tônica."
    ],
    "example": "Na flauta, em Ré maior, toque Ré, Fá♯ e Lá para firmar o tom. Depois toque Dó♯ e segure; só então suba ao Ré. Repita com Sol descendo ao Fá♯ e com Si descendo ao Lá, comparando o tamanho da tensão de cada um."
   },
   "o-prog-1": {
    "intro": "Uma progressão é uma sequência de acordes. A maior parte da música tonal é construída com poucos encadeamentos que se repetem em milhares de canções, e reconhecer esses padrões pelo ouvido acelera muito tirar música, acompanhar alguém e compor. Nesta aula você vai conhecer a função de cada acorde e quatro progressões básicas: I-V-I, I-IV-V-I, II-V-I e I-VI-IV-V.",
    "sections": [
     {
      "title": "Acordes do tom e suas funções",
      "body": [
       "Empilhando 3ªs sobre cada grau da escala maior, obtemos os acordes do tom, chamados de campo harmônico. Cada um recebe o número romano do grau em que nasce. Em Dó maior: C, Dm, Em, F, G, Am e Bm(b5).",
       "Os acordes se agrupam por função, que é o papel que cumprem na história. A tônica (I) é repouso. A subdominante (IV) afasta da casa e abre espaço. A dominante (V) cria tensão e pede a volta ao I. O IIm faz papel parecido com o IV, e o VIm soa como um I mais escuro, porque divide duas notas com ele."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Grau",
        "Em Dó",
        "Função",
        "Sensação"
       ],
       "rows": [
        [
         "I",
         "C",
         "Tônica",
         "repouso"
        ],
        [
         "IIm",
         "Dm",
         "Subdominante",
         "preparação"
        ],
        [
         "IIIm",
         "Em",
         "Tônica",
         "repouso suave"
        ],
        [
         "IV",
         "F",
         "Subdominante",
         "afastamento"
        ],
        [
         "V",
         "G",
         "Dominante",
         "tensão"
        ],
        [
         "VIm",
         "Am",
         "Tônica",
         "repouso escuro"
        ],
        [
         "VIIm(b5)",
         "Bm(b5)",
         "Dominante",
         "tensão instável"
        ]
       ],
       "caption": "Campo harmônico de Dó maior com as funções."
      }
     },
     {
      "title": "Ouça o baixo",
      "body": [
       "Num acorde em estado fundamental, a nota mais grave é a fundamental, a nota que dá nome ao acorde. Por isso o baixo é o guia mais confiável: se você acompanha a linha do baixo, acompanha a progressão. A parte de cima informa se o acorde é maior ou menor.",
       "Tente ouvir a progressão em duas camadas. Primeiro, o desenho do baixo: sobe, desce, salta, volta. Depois, a cor de cada acorde: claro ou escuro. As duas informações juntas costumam bastar para identificar o grau.",
       "Um bom exercício é ouvir só o momento da troca. O instante em que o acorde muda revela o tamanho do movimento do baixo melhor do que o acorde parado. Troca com sensação de chegada indica V para I; troca com sensação de abertura, I para IV."
      ],
      "figure": {
       "type": "staff",
       "clef": "fa",
       "notes": [
        "C3",
        "A2",
        "F2",
        "G2",
        "C3"
       ],
       "labels": [
        "I",
        "VIm",
        "IV",
        "V",
        "I"
       ],
       "caption": "Linha do baixo de I-VI-IV-V-I em Dó maior."
      }
     },
     {
      "title": "As quatro progressões",
      "body": [
       "I-V-I é ida e volta: repouso, tensão, repouso. O baixo salta da tônica para a 5ª e retorna. É a progressão mais curta que define um tom.",
       "I-IV-V-I é um passeio completo. O IV abre, o V aumenta a tensão como um último degrau e o I fecha. O baixo sobe por Dó, Fá e Sol antes de voltar. Ela é a base do blues, do rock e de muita música folclórica.",
       "II-V-I começa num acorde menor que prepara o V. O baixo sobe uma 4ª duas vezes: Ré, Sol e Dó. A sensação é de queda inevitável em direção à casa, típica do jazz e da bossa nova, onde costuma aparecer com tétrades: Dm7, G7 e C7M.",
       "I-VI-IV-V é cíclica. O VIm escurece, o IV abre, o V devolve ao começo, e a progressão recomeça sem nunca soar terminada. Ela sustenta muito pop e muitas baladas. Para treinar, toque as quatro em ordem aleatória e tente dizer qual é antes do segundo acorde terminar."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Progressão",
        "Em Dó",
        "Baixo",
        "Sensação"
       ],
       "rows": [
        [
         "I-V-I",
         "C G C",
         "Dó Sol Dó",
         "ida e volta"
        ],
        [
         "I-IV-V-I",
         "C F G C",
         "Dó Fá Sol Dó",
         "passeio completo"
        ],
        [
         "II-V-I",
         "Dm G C",
         "Ré Sol Dó",
         "queda para casa"
        ],
        [
         "I-VI-IV-V",
         "C Am F G",
         "Dó Lá Fá Sol",
         "ciclo sem fim"
        ]
       ],
       "caption": "As quatro progressões básicas em Dó maior."
      }
     }
    ],
    "points": [
     "I: repouso. IV: afastamento. V: tensão que resolve no I.",
     "Em Dó maior: I = C, IIm = Dm, IV = F, V = G, VIm = Am.",
     "Siga o baixo: em estado fundamental, ele dá a fundamental do acorde.",
     "No II-V-I, o baixo sobe uma 4ª duas vezes: Ré, Sol, Dó.",
     "I-VIm-IV-V soa como um ciclo que recomeça sem parar."
    ],
    "example": "No violão, em Sol maior, toque G, Em, C, D e volte ao G, ouvindo o baixo de cada acorde: 6ª corda casa 3, 6ª corda solta, 5ª corda casa 3 e 4ª corda solta. Depois toque Am, D7 e G e repare como o Am prepara o D7."
   },
   "o-prog-2": {
    "intro": "Reconhecer uma progressão inteira pelo som é ótimo, mas a habilidade de verdade é dar o número de cada acorde, um por um, mesmo numa sequência que você nunca ouviu. Com isso você tira músicas inteiras, transpõe para qualquer tom e entende por que certos encadeamentos funcionam. Esta aula apresenta um método em três passos: fixar a tônica, seguir o baixo e conferir a qualidade.",
    "sections": [
     {
      "title": "Passo 1: fixe a tônica",
      "body": [
       "Tudo começa pela casa. Ouça a progressão inteira uma vez sem tentar nomear nada, só procurando o acorde que soa como chegada. Ele costuma aparecer no início e no fim, e quase sempre vem logo depois de um acorde tenso.",
       "Quando tiver a tônica, toque a nota dela no instrumento até confirmar que combina com o acorde de repouso. A partir daqui, todo acorde será medido em relação a essa nota."
      ]
     },
     {
      "title": "Passo 2: siga o baixo",
      "body": [
       "Com os acordes em estado fundamental, a nota mais grave é a fundamental, e o grau do acorde é o grau dessa nota na escala. Então o trabalho vira o que você já treinou nas aulas de graus: descobrir que grau o baixo está tocando.",
       "Acompanhe o baixo nota por nota e conte os degraus a partir da tônica. Alguns movimentos se repetem tanto que vale decorar o som deles. Partindo do I, um passo acima leva ao IIm; uma 3ª abaixo leva ao VIm; uma 4ª acima leva ao IV; uma 5ª acima, ou uma 4ª abaixo, leva ao V.",
       "Na dúvida, procure a nota no instrumento: tocar o baixo junto com a gravação é a forma mais rápida de conferir. Quando o acorde não estiver em estado fundamental, por exemplo um C com Mi no baixo, a nota grave engana; a qualidade do acorde e o contexto ajudam a perceber o desvio."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "baixo",
       "dots": [
        {
         "string": 2,
         "fret": 0,
         "label": "I"
        },
        {
         "string": 2,
         "fret": 2,
         "label": "II"
        },
        {
         "string": 2,
         "fret": 4,
         "label": "III"
        },
        {
         "string": 1,
         "fret": 0,
         "label": "IV"
        },
        {
         "string": 1,
         "fret": 2,
         "label": "V"
        },
        {
         "string": 1,
         "fret": 4,
         "label": "VI"
        },
        {
         "string": 1,
         "fret": 6,
         "label": "VII"
        }
       ],
       "caption": "Fundamentais dos acordes de Ré maior no baixo."
      }
     },
     {
      "title": "Passo 3: confira a qualidade",
      "body": [
       "No tom maior, I, IV e V são acordes maiores; IIm, IIIm e VIm são menores; o VII é uma tríade diminuta, m(b5), rara em música popular. Com a 7ª acrescentada, ele vira o meio-diminuto, m7(b5). Depois de achar o baixo, pergunte se o acorde soou claro ou escuro. Se a resposta não bater com o grau, revise.",
       "Os erros mais comuns acontecem entre pares de acordes que dividem duas notas. O IV e o IIm, o I e o VIm, o V e o IIIm soam aparentados, e um ouvido apressado troca um pelo outro. A qualidade desempata: se você achou um IV mas o acorde soou menor, era o IIm."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Par",
        "Em Dó",
        "Notas em comum",
        "Como separar"
       ],
       "rows": [
        [
         "IV e IIm",
         "F e Dm",
         "Fá, Lá",
         "maior x menor"
        ],
        [
         "I e VIm",
         "C e Am",
         "Dó, Mi",
         "maior x menor"
        ],
        [
         "V e IIIm",
         "G e Em",
         "Sol, Si",
         "maior x menor"
        ]
       ],
       "caption": "Pares de acordes que o ouvido costuma confundir."
      }
     },
     {
      "title": "Pistas extras",
      "body": [
       "O V quase sempre leva ao I. Quando você sentir uma tensão forte seguida de alívio, marque V e I e preencha o que falta ao redor. O IV costuma vir antes do V ou logo depois do I; o IIm quase sempre antecede o V.",
       "Escreva os graus no Caderno enquanto ouve, mesmo com lacunas. Na segunda audição, complete as lacunas usando as pistas de vizinhança. Na terceira, toque a progressão inteira junto com a gravação para conferir."
      ]
     }
    ],
    "points": [
     "Fixe a tônica, siga o baixo e confira a qualidade.",
     "Em estado fundamental, o baixo dá o grau do acorde.",
     "Maiores no tom maior: I, IV e V. Menores: IIm, IIIm e VIm.",
     "Pares parecidos: IV e IIm, I e VIm, V e IIIm.",
     "O V quase sempre leva ao I; use isso como âncora."
    ],
    "example": "No violão, em Ré maior, toque D, Bm, G, A e D. Depois repita trocando o G por Em e ouça o baixo mudar de Sol para Mi e o acorde passar de maior para menor: é a troca do IV pelo IIm."
   },
   "o-ditado": {
    "intro": "Ditado melódico é ouvir uma frase curta e reconstruí-la por escrito ou no instrumento. É o treino que junta tudo o que você aprendeu até aqui: contorno, intervalos, graus e tonalidade. Para quem compõe, é também o caminho para registrar uma ideia que aparece na cabeça antes que ela se perca. Esta aula mostra uma estratégia em etapas para frases de quatro notas.",
    "sections": [
     {
      "title": "Não guarde notas soltas",
      "body": [
       "O erro mais comum é tentar memorizar quatro sons isolados. A memória de curto prazo não guarda bem alturas avulsas, mas guarda muito bem formas. Por isso o ditado começa pelo contorno, o desenho da frase: sobe, desce, repete, salta.",
       "Depois do contorno, vem a primeira nota, e por fim os intervalos entre cada nota e a seguinte. Essa ordem do geral para o detalhe evita que um erro no começo contamine a frase toda."
      ]
     },
     {
      "title": "Três audições, três tarefas",
      "body": [
       "Divida o trabalho em audições com um objetivo cada. Não tente resolver tudo de uma vez. Entre uma audição e outra, repita a frase na memória, imaginando o som.",
       "Se a frase for tocada mais vezes do que três, use as extras para conferir os pontos de dúvida, não para recomeçar do zero."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Audição",
        "Foco",
        "O que anotar"
       ],
       "rows": [
        [
         "1ª",
         "contorno",
         "setas: sobe, desce, repete"
        ],
        [
         "2ª",
         "passos e saltos",
         "marque onde há salto"
        ],
        [
         "3ª",
         "graus e saltos",
         "números dos graus"
        ],
        [
         "Extra",
         "conferência",
         "a última nota repousa?"
        ]
       ],
       "caption": "Uma tarefa por audição."
      }
     },
     {
      "title": "A primeira nota e a tônica",
      "body": [
       "A primeira nota é a mais difícil, porque não há nota anterior para medir. A solução é relacioná-la com a tônica, como nas aulas de graus. Antes do ditado, ouça a tônica ou uma cadência e pergunte se a nota inicial soa como casa, cor, patamar ou tensão.",
       "Frases curtas costumam começar e terminar em notas do acorde de tônica: 1, 3 ou 5. Se a sua resposta começa ou termina num grau instável, ouça de novo. Não é proibido, mas é menos comum e merece conferência."
      ]
     },
     {
      "title": "Passos e saltos",
      "body": [
       "Grau conjunto é o passo de 2ª, de uma nota da escala para a vizinha. A maior parte das melodias anda por graus conjuntos, então eles exigem pouca atenção: basta saber a direção. Concentre o esforço nos saltos, intervalos de 3ª ou maiores, e meça cada um com o que você treinou nas aulas de intervalos.",
       "Veja um exemplo em Ré maior: Fá♯, Sol, Lá e Ré. O contorno sobe, sobe e desce. Os dois primeiros movimentos são passos. O último é um salto descendente de 5ª justa, que termina na tônica. Em graus: 3, 4, 5 e 1."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "F#4",
        "G4",
        "A4",
        "D4"
       ],
       "labels": [
        "3",
        "4",
        "5",
        "1"
       ],
       "caption": "Frase em Ré maior: dois passos e um salto de 5ª justa até a tônica."
      }
     },
     {
      "title": "Do papel ao instrumento",
      "body": [
       "Escreva a resposta, em graus ou na pauta, antes de tocar. Só depois confira no instrumento. Se errou, descubra em qual etapa: contorno, primeira nota ou tamanho de um salto. Anote o tipo de erro no Caderno; em poucas semanas aparece um padrão, e você sabe exatamente o que treinar.",
       "Comece com frases em graus conjuntos dentro de uma só tonalidade. Quando acertar com frequência, inclua um salto, depois dois, e por fim troque de tonalidade a cada frase. No violão e no baixo, procure a frase sempre na mesma região do braço no início; isso libera a atenção para o ouvido."
      ]
     }
    ],
    "points": [
     "Ordem: contorno, primeira nota, intervalos.",
     "Relacione a primeira nota com a tônica do tom.",
     "Graus conjuntos são passos de 2ª; meça com atenção só os saltos.",
     "Frases curtas costumam começar e terminar em 1, 3 ou 5.",
     "Escreva antes de tocar e anote o tipo de cada erro."
    ],
    "example": "Na flauta, invente uma frase de quatro notas em Ré maior, como Fá♯, Sol, Lá e Ré, e grave no celular. Espere alguns minutos e tente reconstruí-la só ouvindo a gravação: anote o contorno, os graus e depois toque para conferir."
   },
   "c-som": {
    "intro": "Antes de qualquer nota escrita existe o som, que é um fenômeno físico. Entender como ele funciona explica coisas que você usa todos os dias no instrumento: por que a casa 12 soa uma 8ª acima, por que a flauta salta de registro quando você sopra mais forte e por que um Lá do violão não se confunde com o Lá da flauta. Esta aula mostra o que é o som, quais são as suas quatro propriedades e como a música organiza tudo isso.",
    "sections": [
     {
      "title": "O que é o som",
      "body": [
       "Som é vibração. Uma corda, uma coluna de ar ou uma membrana vibra, empurra o ar em volta e cria ondas de pressão que chegam ao ouvido. Quando a vibração se repete de forma regular, ouvimos uma nota com altura definida. Quando é irregular, como o atrito de uma folha ou o estalo de uma tábua, ouvimos ruído.",
       "Música não usa só notas definidas: a batida no tampo do violão, o ataque da língua na flauta e boa parte da percussão são ruídos organizados. O que transforma sons em música é a organização no tempo, que acontece por três elementos. Melodia é a sucessão de notas, uma depois da outra. Harmonia é a combinação de notas soando ao mesmo tempo. Ritmo é a organização das durações e dos acentos."
      ]
     },
     {
      "title": "Altura e frequência",
      "body": [
       "Altura é o que faz um som ser grave ou agudo. Ela depende da frequência, o número de vibrações por segundo, medido em hertz (Hz). Quanto mais vibrações, mais agudo. O ouvido humano percebe, aproximadamente, de 20 Hz a 20.000 Hz.",
       "A relação mais importante é a da 8ª justa: dobrar a frequência sobe uma 8ª, dividir pela metade desce uma 8ª. A referência de afinação mais usada hoje é o Lá de 440 Hz. O Lá uma 8ª abaixo vibra a 220 Hz, e o seguinte abaixo a 110 Hz, que é justamente a 5ª corda solta do violão. Por isso notas separadas por 8ª soam tão parecidas que recebem o mesmo nome."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "A3",
        "A4",
        "A5"
       ],
       "labels": [
        "220Hz",
        "440Hz",
        "880Hz"
       ],
       "caption": "Três Lás em 8ªs: cada um vibra o dobro do anterior."
      }
     },
     {
      "title": "Duração e intensidade",
      "body": [
       "Duração é quanto tempo o som se mantém. Na partitura ela é escrita com as figuras rítmicas, como semibreve, mínima e semínima, sempre em relação ao pulso. No violão e no baixo a duração também depende de você: a nota pode soar até morrer sozinha ou ser abafada pela mão.",
       "Intensidade é o volume, forte ou fraco. Ela depende da amplitude da vibração, ou seja, do tamanho do movimento, e não da sua velocidade. Uma corda tocada com força vibra com mais amplitude, mas na mesma frequência: o som fica mais forte, sem mudar de nota. Na partitura, a intensidade aparece nos sinais de dinâmica, como p (piano, suave) e f (forte)."
      ]
     },
     {
      "title": "Timbre e harmônicos",
      "body": [
       "Timbre é a cor do som, aquilo que diferencia uma flauta de um violão tocando a mesma nota com o mesmo volume. Ele existe porque quase nenhum som é uma vibração pura. Junto com a frequência principal, chamada fundamental, soam frequências mais fracas em múltiplos inteiros dela: o dobro, o triplo, o quádruplo e assim por diante. São os harmônicos.",
       "Cada instrumento reforça alguns harmônicos e enfraquece outros, e essa mistura, junto com o jeito como o som começa e termina, forma o timbre. Você pode isolar harmônicos no violão: encostando o dedo de leve sobre o traste, sem apertar, a corda vibra dividida em partes iguais e soa só o harmônico. Na 5ª corda, a casa 12 divide a corda em duas, a casa 7 em três, a casa 5 em quatro e a casa 4, aproximadamente, em cinco."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 5,
         "fret": 12,
         "label": "x2"
        },
        {
         "string": 5,
         "fret": 7,
         "label": "x3"
        },
        {
         "string": 5,
         "fret": 5,
         "label": "x4"
        },
        {
         "string": 5,
         "fret": 4,
         "label": "x5"
        }
       ],
       "caption": "Harmônicos na 5ª corda: Lá 220 Hz, Mi 330 Hz, Lá 440 Hz e Dó♯ 550 Hz."
      }
     }
    ],
    "points": [
     "Propriedades do som: altura (frequência), duração, intensidade (amplitude) e timbre (mistura de harmônicos).",
     "Elementos da música: melodia (sucessão), harmonia (simultaneidade) e ritmo (durações e acentos).",
     "Dobrar a frequência sobe uma 8ª justa; dividir pela metade desce uma 8ª.",
     "A referência de afinação mais usada é o Lá de 440 Hz.",
     "Os harmônicos são múltiplos inteiros da fundamental: 2x, 3x, 4x, 5x."
    ],
    "example": "A 5ª corda solta do violão (Lá) vibra a 110 Hz; o harmônico da casa 12 soa 220 Hz, uma 8ª acima, e o da casa 7 soa 330 Hz, um Mi. Na flauta, com o dedilhado do Dó grave, soprando mais rápido você salta para o Dó uma 8ª acima e depois para o Sol logo acima dele: são os harmônicos 2 e 3."
   },
   "c-claves-do": {
    "intro": "A clave é o sinal no começo da pauta que diz qual nota fica em qual linha. Você já conhece a clave de Sol, da flauta e do violão, e a clave de Fá, do baixo. Existe uma terceira família, a clave de Dó, que você vai encontrar em partes de viola, violoncelo, fagote e trombone e em edições de música antiga. Mesmo sem tocar esses instrumentos, saber lê-las ajuda a estudar partituras orquestrais e a escrever para outros músicos.",
    "sections": [
     {
      "title": "Como a clave de Dó funciona",
      "body": [
       "A clave de Dó tem a forma de dois colchetes encostados, como um B estilizado. O ponto onde as duas metades se encontram marca uma linha, e essa linha passa a ser o Dó central, o mesmo Dó que é a 1ª nota da flauta e que soa na casa 1 da 2ª corda do violão (na partitura de violão, ele é escrito uma 8ª acima, no 3º espaço da clave de Sol).",
       "A clave pode ser colocada em qualquer uma das quatro primeiras linhas, contadas de baixo para cima. Cada posição muda a leitura de toda a pauta, porque todas as outras notas são contadas a partir daquele Dó. A lógica é a mesma das claves que você já usa: a clave de Sol fixa o Sol na 2ª linha, e a de Fá fixa o Fá na 4ª linha."
      ]
     },
     {
      "title": "As posições e seus nomes",
      "body": [
       "Os nomes antigos das claves vêm das vozes para as quais elas eram usadas. Dó na 1ª linha é a clave de soprano; na 2ª, de meio-soprano; na 3ª, de contralto; na 4ª, de tenor. A clave de Fá também já foi usada na 3ª linha, com o nome de barítono, além da posição atual na 4ª linha.",
       "A tabela mostra as cinco linhas de cada clave, de baixo para cima. Note como a sequência é sempre de 3ª em 3ª: muda só o ponto de partida. Hoje duas posições de Dó continuam em uso. A de 3ª linha é a clave normal da viola de orquestra. A de 4ª linha aparece nas regiões agudas do violoncelo, do fagote e do trombone, para evitar muitas linhas suplementares na clave de Fá."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Clave",
        "Nome",
        "Linhas (de baixo)",
        "Uso hoje"
       ],
       "rows": [
        [
         "Sol 2ª",
         "Sol",
         "Mi Sol Si Ré Fá",
         "flauta, violão"
        ],
        [
         "Dó 1ª",
         "soprano",
         "Dó Mi Sol Si Ré",
         "edições antigas"
        ],
        [
         "Dó 2ª",
         "meio-soprano",
         "Lá Dó Mi Sol Si",
         "edições antigas"
        ],
        [
         "Dó 3ª",
         "contralto",
         "Fá Lá Dó Mi Sol",
         "viola"
        ],
        [
         "Dó 4ª",
         "tenor",
         "Ré Fá Lá Dó Mi",
         "violoncelo, fagote, trombone"
        ],
        [
         "Fá 3ª",
         "barítono",
         "Si Ré Fá Lá Dó",
         "edições antigas"
        ],
        [
         "Fá 4ª",
         "Fá",
         "Sol Si Ré Fá Lá",
         "baixo, violoncelo"
        ]
       ],
       "caption": "O Dó das linhas centrais é sempre o Dó central."
      }
     },
     {
      "title": "Por que trocar de clave",
      "body": [
       "A clave existe para que a melodia caiba na pauta. A viola toca numa região que fica entre a clave de Sol e a de Fá: na clave de Sol, suas notas graves pedem linhas suplementares abaixo; na de Fá, as agudas pedem linhas acima. A clave de Dó na 3ª linha coloca o Dó central bem no meio e resolve os dois lados.",
       "Compare na pauta abaixo. Lá, Dó, Mi e Sol, em volta do Dó central, do Lá logo abaixo dele ao Sol acima, exigem duas linhas suplementares na clave de Sol. Na clave de Dó na 3ª linha, essas mesmas quatro notas ocupam simplesmente a 2ª, a 3ª, a 4ª e a 5ª linhas."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "A3",
        "C4",
        "E4",
        "G4"
       ],
       "labels": [
        "Lá",
        "Dó",
        "Mi",
        "Sol"
       ],
       "caption": "Na clave de Sol, Lá e Dó saem da pauta; na de Dó na 3ª linha, os quatro são linhas."
      }
     },
     {
      "title": "Como ler sem decorar tudo",
      "body": [
       "O método é sempre o mesmo: ache a linha marcada pela clave, diga Dó central, e conte linhas e espaços dali, subindo ou descendo pela sequência Dó, Ré, Mi, Fá, Sol, Lá, Si. Na clave de Dó na 3ª linha, o espaço logo acima do centro é Ré, a 4ª linha é Mi e o espaço logo abaixo do centro é Si.",
       "Com a clave de tenor acontece algo parecido com a clave de Fá. As três linhas de cima da clave de Fá são Ré, Fá e Lá; na clave de Dó na 4ª linha, essas mesmas notas ficam nas três linhas de baixo, e o Dó central e o Mi, que na clave de Fá ficariam acima da pauta, entram nas duas linhas superiores."
      ],
      "figure": {
       "type": "staff",
       "clef": "fa",
       "notes": [
        "D3",
        "F3",
        "A3",
        "C4",
        "E4"
       ],
       "labels": [
        "Ré",
        "Fá",
        "Lá",
        "Dó",
        "Mi"
       ],
       "caption": "As cinco linhas da clave de tenor vistas na clave de Fá: Dó e Mi saem da pauta."
      }
     }
    ],
    "points": [
     "A linha que passa pelo centro da clave de Dó é sempre o Dó central.",
     "Dó na 1ª linha: soprano. Na 2ª: meio-soprano. Na 3ª: contralto. Na 4ª: tenor.",
     "Clave de Dó na 3ª linha: viola. Na 4ª linha: violoncelo, fagote e trombone no agudo.",
     "Clave de Fá na 3ª linha: barítono, hoje só em edições antigas.",
     "Para ler em qualquer clave, ache a nota fixada pela clave e conte linhas e espaços a partir dela."
    ],
    "example": "Na clave de Dó na 3ª linha, a linha do meio é o Dó central, o mesmo som da casa 1 da 2ª corda do violão e o Dó mais grave da flauta. Se uma parte de viola mostra uma nota na 4ª linha, é Mi: no violão, o som da 1ª corda solta; na flauta, o Mi da 1ª oitava."
   },
   "c-chediak-braco": {
    "intro": "No violão, cada intervalo tem um desenho no braço que não muda de casa para casa. Se você conhece a forma de uma 3ª maior a partir de uma fundamental, encontra essa 3ª a partir de qualquer outra nota só movendo a mão. Esta aula mostra esses desenhos, a exceção entre a 3ª e a 2ª cordas e como montar acordes de quatro sons juntando intervalos.",
    "sections": [
     {
      "title": "Por que os desenhos são fixos",
      "body": [
       "Cada casa sobe um semitom. Entre cordas vizinhas, a afinação padrão do violão é quase toda em 4ª justa: Mi para Lá, Lá para Ré, Ré para Sol e Si para Mi. A única diferença é o par Sol e Si, a 3ª e a 2ª cordas, afinado em 3ª maior.",
       "Como as distâncias se repetem, um intervalo sempre ocupa a mesma posição relativa: mudar a fundamental de casa leva o desenho junto. Por isso vale pensar o braço em formas a partir da fundamental, e não só em nomes de notas. Para compor, isso é poderoso: você ouve uma ideia como 3ª menor ou 7ª maior e já sabe onde ela está."
      ]
     },
     {
      "title": "Intervalos a partir da 5ª corda",
      "body": [
       "Tome como fundamental o Dó na 5ª corda, casa 3. Na corda seguinte, mais aguda, a mesma casa é a 4ª justa (Fá). Duas casas à frente, 5ª justa (Sol). Uma casa atrás, 3ª maior (Mi). Duas casas atrás, 3ª menor (Mi♭).",
       "Duas cordas acima, na 3ª corda, a mesma casa é a 7ª menor (Si♭). Uma casa à frente, 7ª maior (Si); duas à frente, a 8ª justa (Dó). Uma casa atrás, 6ª maior (Lá). Os mesmos desenhos valem a partir da 6ª corda, porque entre a 6ª e a 3ª não há o par Sol e Si."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 5,
         "fret": 3,
         "label": "1"
        },
        {
         "string": 4,
         "fret": 1,
         "label": "3m"
        },
        {
         "string": 4,
         "fret": 2,
         "label": "3M"
        },
        {
         "string": 4,
         "fret": 3,
         "label": "4J"
        },
        {
         "string": 4,
         "fret": 5,
         "label": "5J"
        },
        {
         "string": 3,
         "fret": 2,
         "label": "6M"
        },
        {
         "string": 3,
         "fret": 3,
         "label": "7m"
        },
        {
         "string": 3,
         "fret": 4,
         "label": "7M"
        },
        {
         "string": 3,
         "fret": 5,
         "label": "8J"
        }
       ],
       "caption": "Intervalos a partir do Dó na 5ª corda, casa 3."
      }
     },
     {
      "title": "A exceção da 3ª para a 2ª corda",
      "body": [
       "Como Sol e Si estão a uma 3ª maior, um semitom a menos que a 4ª justa, toda forma que cruza da 3ª para a 2ª corda precisa avançar uma casa para compensar. A partir do Lá na 3ª corda, casa 2, a 4ª justa (Ré) não fica na mesma casa da 2ª corda, e sim uma à frente, na casa 3. A 3ª maior (Dó♯) fica na mesma casa, a 2, e a 5ª justa (Mi), na casa 5.",
       "A regra vale também para saltos maiores: se o desenho atravessa a passagem entre a 3ª e a 2ª cordas, some uma casa. A partir do Sol na 4ª corda, casa 5, a 8ª fica na 2ª corda, casa 8, três casas à frente em vez de duas."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 3,
         "fret": 2,
         "label": "1"
        },
        {
         "string": 2,
         "fret": 2,
         "label": "3M"
        },
        {
         "string": 2,
         "fret": 3,
         "label": "4J"
        },
        {
         "string": 2,
         "fret": 5,
         "label": "5J"
        }
       ],
       "caption": "Da 3ª para a 2ª corda, cada desenho avança uma casa."
      }
     },
     {
      "title": "Acordes como soma de desenhos",
      "body": [
       "Um acorde de quatro sons é fundamental, 3ª, 5ª e 7ª. Com a fundamental na 5ª corda, casa 3, monte C7M assim: Dó na 5ª corda, casa 3; Sol na 4ª corda, casa 5; Si na 3ª corda, casa 4; e Mi na 2ª corda, casa 5. Repare que o Mi, três cordas acima da fundamental, atravessa a passagem entre a 3ª e a 2ª cordas, por isso o desenho conta uma casa a mais.",
       "Com esse desenho, os outros acordes saem abaixando um semitom por vez. Abaixe o Si para a casa 3 e você tem C7. Abaixe também o Mi para a casa 4 e vira Cm7. Abaixe ainda o Sol para a casa 4 e você chega a Cm7(b5). Desloque qualquer desenho duas casas para a frente e ele vira o mesmo acorde a partir de Ré."
      ],
      "figure": {
       "type": "fretboard",
       "inst": "violao",
       "dots": [
        {
         "string": 5,
         "fret": 3,
         "label": "1"
        },
        {
         "string": 4,
         "fret": 5,
         "label": "5"
        },
        {
         "string": 3,
         "fret": 4,
         "label": "7M"
        },
        {
         "string": 2,
         "fret": 5,
         "label": "3"
        }
       ],
       "caption": "C7M com fundamental na 5ª corda."
      }
     }
    ],
    "points": [
     "Corda seguinte, mais aguda: mesma casa é 4ª justa; duas à frente, 5ª justa; uma atrás, 3ª maior; duas atrás, 3ª menor.",
     "Duas cordas acima: mesma casa é 7ª menor; uma à frente, 7ª maior; uma atrás, 6ª maior; duas à frente, 8ª.",
     "Ao cruzar da 3ª para a 2ª corda, some uma casa a qualquer desenho.",
     "Acordes de quatro sons são fundamental, 3ª, 5ª e 7ª montadas com esses desenhos.",
     "Abaixar um semitom a 7ª, a 3ª e a 5ª leva de C7M a C7, Cm7 e Cm7(b5)."
    ],
    "example": "No baixo, todas as cordas estão em 4ª justa, então os desenhos nunca mudam. Com Sol na 4ª corda, casa 3, a 5ª justa (Ré) está na 3ª corda, casa 5, e a 8ª (Sol) na 2ª corda, casa 5. No violão, desloque o C7M da figura duas casas e você tem D7M: Ré na casa 5, Lá na 7, Dó♯ na 6 e Fá♯ na 7."
   },
   "c-apojatura": {
    "intro": "Ornamentos são notas de enfeite que dão expressão a uma melodia. O primeiro e mais importante deles é a apojatura, uma nota que se apoia na nota principal e cria uma pequena tensão antes de resolver. Na flauta ela é parte do dia a dia do repertório, e na composição é um recurso direto para deixar uma melodia mais expressiva sem mudar a harmonia.",
    "sections": [
     {
      "title": "O que é a apojatura",
      "body": [
       "A apojatura é escrita como uma nota pequena, logo antes da nota principal, geralmente ligada a ela. Ela fica quase sempre um grau acima ou abaixo da principal, a uma 2ª maior ou menor, e por isso resolve por grau conjunto, ou seja, passando para a nota vizinha.",
       "O efeito vem da dissonância: a apojatura costuma ser uma nota que não pertence ao acorde do momento. Quando ela cai no tempo e depois cede lugar à principal, o ouvido sente uma tensão que se desfaz. É um gesto de suspiro, típico de finais de frase. Apojaturas de baixo podem vir com acidente, a um semitom da principal, o que deixa a atração ainda mais forte."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "D5",
        "C5",
        "B4",
        "C5"
       ],
       "labels": [
        "apoj.",
        "princ.",
        "apoj.",
        "princ."
       ],
       "caption": "Apojatura superior (Ré sobre Dó) e inferior (Si sobre Dó): notas que soam."
      }
     },
     {
      "title": "Apojatura longa",
      "body": [
       "A apojatura longa é escrita sem traço. No estilo clássico ela não é rápida: ela rouba parte da duração da nota principal e cai exatamente no tempo, no lugar dela.",
       "A regra prática é esta. Se a nota principal é simples, a apojatura fica com metade do valor e a principal com a outra metade. Se a principal é pontuada, a apojatura fica com dois terços e a principal com o terço restante. Assim, uma apojatura de Ré sobre uma mínima de Dó soa como duas semínimas, Ré e Dó. Sobre uma mínima pontuada, soa como mínima de Ré e semínima de Dó.",
       "Muitas vezes a nota pequena já é escrita com a figura que deve durar, o que ajuda. Em edições modernas é comum o editor escrever a apojatura longa por extenso, em notas normais."
      ],
      "figure": {
       "type": "rhythm",
       "meter": "2/4",
       "items": [
        "seminima",
        "seminima",
        "|",
        "minima"
       ],
       "labels": [
        "Ré",
        "Dó",
        "Dó"
       ],
       "caption": "Apojatura longa sobre uma mínima: Ré e Dó dividem o valor; compare com a mínima simples."
      }
     },
     {
      "title": "Apojatura breve",
      "body": [
       "A apojatura breve é escrita como uma colcheia pequena com um traço cortando a haste e a bandeirola. Ela é rapidíssima e quase não tira valor da principal: o que se ouve é um toque leve na nota vizinha, logo engolido pela principal.",
       "Na música clássica, ela também tende a cair no tempo, mas tão rápido que o ouvido percebe a principal como a nota do tempo. Em muita música popular, como o choro e o samba, o enfeite costuma vir um pouco antes do tempo, antecipando a principal. Quando estiver em dúvida, decida pelo estilo e pela clareza do ritmo."
      ]
     },
     {
      "title": "Apojaturas de várias notas",
      "body": [
       "Existem também apojaturas de duas ou mais notas, escritas como um pequeno grupo antes da principal. Elas são tocadas em sequência, rapidamente, e desembocam na principal. Uma forma comum é cercar a nota: uma vizinha de baixo, uma de cima e então a principal.",
       "Quando as notas pequenas aparecem empilhadas, formando um acorde, elas soam juntas com o acorde principal, como um choque passageiro. Na flauta, que toca uma nota por vez, o que importa é o grupo em sequência, sempre ligado."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "B4",
        "D5",
        "C5"
       ],
       "labels": [
        "apoj.",
        "apoj.",
        "princ."
       ],
       "caption": "Apojatura dupla cercando o Dó: Si, Ré e então a principal."
      }
     }
    ],
    "points": [
     "Apojatura longa: nota pequena sem traço; ocupa metade da principal, ou dois terços se a principal for pontuada.",
     "Apojatura breve: nota pequena cortada por um traço, tocada muito rápido.",
     "Na música clássica a apojatura cai no tempo; em muita música popular ela antecipa o tempo.",
     "Geralmente é dissonante e resolve por grau conjunto na nota principal.",
     "Apojaturas de várias notas soam em sequência; empilhadas, soam junto com o acorde."
    ],
    "example": "Na flauta, para uma apojatura breve de Ré sobre Dó, articule só o Ré com a língua e ligue rápido ao Dó mexendo apenas os dedos. No violão, o mesmo efeito sai com um pull-off da casa 3 para a casa 1 da 2ª corda: só o Ré é atacado pela mão direita."
   },
   "c-mordente": {
    "intro": "O mordente e o grupeto são ornamentos curtos que fazem a nota principal girar em torno das suas vizinhas. São sinais pequenos, escritos sobre ou entre as notas, que você precisa traduzir na hora em notas reais. Esta aula mostra o que cada sinal manda tocar, como as vizinhas são escolhidas e como executar esses giros na flauta e no violão.",
    "sections": [
     {
      "title": "Mordente",
      "body": [
       "O mordente é uma oscilação rápida de três notas: a principal, uma vizinha e a principal de novo. O sinal é um pequeno zigue-zague sobre a nota. Ele é tocado no tempo da nota principal, bem rápido, e a principal fica com quase todo o valor.",
       "Sem traço, a vizinha é a nota de cima: mordente superior. Cortado por um traço vertical, a vizinha é a nota de baixo: mordente inferior. Em Dó maior, um mordente superior sobre Sol soa Sol, Lá, Sol; um mordente inferior soa Sol, Fá, Sol. As figuras mostram as notas que soam."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "G4",
        "A4",
        "G4",
        "G4",
        "F4",
        "G4"
       ],
       "labels": [
        "princ.",
        "cima",
        "princ.",
        "princ.",
        "baixo",
        "princ."
       ],
       "caption": "Mordente superior e mordente inferior sobre Sol, em Dó maior."
      }
     },
     {
      "title": "Grupeto",
      "body": [
       "O grupeto é um giro de quatro notas em volta da principal, indicado por um S deitado. Quando o sinal fica exatamente sobre a nota, o giro começa logo: vizinha de cima, principal, vizinha de baixo e principal. Em Dó maior, sobre Sol: Lá, Sol, Fá, Sol.",
       "Quando o sinal fica depois da nota, entre ela e a seguinte, a principal soa primeiro, com a maior parte do valor, e o giro vem no fim, levando à nota seguinte: Sol, Lá, Sol, Fá, Sol. No grupeto invertido, o sinal aparece virado ou cortado por um traço, e o giro começa pela vizinha de baixo: Fá, Sol, Lá, Sol."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "A4",
        "G4",
        "F4",
        "G4",
        "F4",
        "G4",
        "A4",
        "G4"
       ],
       "labels": [
        "cima",
        "princ.",
        "baixo",
        "princ.",
        "baixo",
        "princ.",
        "cima",
        "princ."
       ],
       "caption": "Grupeto sobre Sol e grupeto invertido: as notas que soam."
      }
     },
     {
      "title": "Como escolher as vizinhas",
      "body": [
       "As vizinhas seguem a escala da tonalidade. Em Dó maior, a vizinha de cima de Mi é Fá, a um semitom, e a de cima de Ré é Mi, a um tom. Você não escolhe pela distância, e sim pela nota seguinte da escala.",
       "Quando o compositor quer outra vizinha, escreve um pequeno acidente junto ao sinal. Acidente acima do sinal altera a vizinha de cima; abaixo do sinal, altera a vizinha de baixo. No grupeto, que usa as duas vizinhas, podem aparecer dois acidentes, um em cima e outro embaixo. É comum, por exemplo, a vizinha de baixo ganhar um sustenido para ficar a um semitom da principal."
      ]
     },
     {
      "title": "Ritmo e execução",
      "body": [
       "O mordente é sempre rápido. O grupeto tem mais liberdade: a velocidade depende do andamento e da duração da nota. Em nota longa, o giro pode ser mais calmo; em nota curta, as quatro notas se espremem no espaço disponível. Em ambos, o essencial é que a principal chegue claramente no fim.",
       "Para a composição, esses ornamentos são uma forma de dar movimento a uma nota longa sem mudar a harmonia. Um grupeto antes de uma nota de chegada, por exemplo, cria um pequeno impulso que conduz o ouvido até ela."
      ]
     }
    ],
    "points": [
     "Mordente superior: principal, nota de cima, principal. Inferior, com traço: principal, nota de baixo, principal.",
     "Grupeto: nota de cima, principal, nota de baixo, principal. Invertido: começa pela de baixo.",
     "Grupeto depois da nota: a principal soa primeiro e o giro vem no fim.",
     "As vizinhas seguem a tonalidade, salvo acidente escrito junto ao sinal.",
     "Acidente acima do sinal altera a vizinha de cima; abaixo, a vizinha de baixo."
    ],
    "example": "Na flauta, um grupeto sobre Sol em Dó maior soa Lá, Sol, Fá, Sol: articule só a primeira nota e faça o giro ligado com os dedos. No violão, um mordente superior em Sol na 1ª corda é casa 3, hammer-on na 5 e pull-off de volta à 3."
   },
   "c-trinado": {
    "intro": "Esta aula fecha os ornamentos com os sinais que prolongam, espalham ou ligam os sons: o trinado, o arpejo, o glissando, o portamento e a cadência melódica. São recursos de execução muito presentes na flauta e no violão, e para quem compõe são formas de indicar brilho, movimento ou liberdade sem escrever cada nota.",
    "sections": [
     {
      "title": "Trinado",
      "body": [
       "O trinado é a alternância rápida e contínua entre a nota principal e a vizinha de cima, durante todo o valor da nota. É indicado por tr sobre a nota, muitas vezes seguido de uma linha ondulada que mostra até onde ele vai. A vizinha segue a tonalidade, como nos outros ornamentos; se for outra, um acidente pequeno aparece junto ao tr.",
       "O começo depende do estilo. Na música barroca e clássica, o trinado costuma começar pela nota de cima, que funciona como uma apojatura repetida. A partir do século XIX, o mais comum é começar pela principal. Quando o compositor quer garantir o início, escreve uma pequena nota antes do trinado."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "E5",
        "D5",
        "E5",
        "D5",
        "E5",
        "D5",
        "C5",
        "D5"
       ],
       "labels": [
        "cima",
        "princ.",
        "cima",
        "princ.",
        "cima",
        "princ.",
        "baixo",
        "princ."
       ],
       "caption": "Trinado sobre Ré em Dó maior, começando por cima e com terminação."
      }
     },
     {
      "title": "Terminação e velocidade",
      "body": [
       "Muitos trinados terminam com uma pequena resolução: depois da última alternância, toca-se a vizinha de baixo e a principal, e só então se segue para a próxima nota. Essa terminação pode vir escrita em notas pequenas ou ficar subentendida no estilo.",
       "O número exato de alternâncias não é contado. O que importa é que o trinado seja regular, ocupe o valor inteiro e chegue limpo à terminação. Comece um pouco mais lento e acelere se a passagem pedir brilho."
      ]
     },
     {
      "title": "Arpejo",
      "body": [
       "O arpejo, como ornamento, é indicado por uma linha ondulada vertical antes de um acorde. Ele manda tocar as notas uma após a outra, de baixo para cima, sustentando as que já soaram. Com uma seta para baixo na ponta da linha, a ordem é do agudo para o grave.",
       "No violão isso é natural: é tocar o acorde com o polegar correndo devagar pelas cordas, ou com os dedos em sequência. Na flauta, que toca uma nota por vez, o arpejo aparece já escrito em notas separadas."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "E4",
        "G4",
        "C5"
       ],
       "labels": [
        "1º",
        "2º",
        "3º",
        "4º"
       ],
       "caption": "Acorde de Dó arpejado: ordem em que as notas entram, do grave ao agudo."
      }
     },
     {
      "title": "Glissando, portamento e cadência",
      "body": [
       "O glissando é um deslizamento que passa por todas as alturas entre duas notas. É indicado por uma linha reta ou ondulada entre elas, muitas vezes com a abreviação gliss. No violão e no baixo é o slide: a nota de partida é tocada e o dedo desliza pelo braço sem aliviar a pressão.",
       "O portamento é uma ligação mais breve e expressiva: o som escorrega de uma nota para a outra só no final da primeira. É típico das cordas friccionadas e da voz e aparece abreviado como port.",
       "A cadência melódica é um trecho livre e virtuoso do solista, geralmente perto do fim de um movimento, com o acompanhamento parado. Pode ser escrita pelo compositor ou deixada para o intérprete. Os floreios, pequenos enfeites livres em volta da melodia, seguem o mesmo espírito, em escala menor."
      ]
     }
    ],
    "points": [
     "Trinado: tr e linha ondulada; alterna principal e vizinha de cima, que segue a tonalidade salvo acidente escrito.",
     "Barroco e clássico: o trinado costuma começar por cima; a partir do século XIX, pela principal.",
     "Arpejo: linha ondulada vertical, notas do grave ao agudo; com seta para baixo, do agudo ao grave.",
     "Glissando: linha entre duas notas, muitas vezes com gliss., passando por todas as alturas do caminho.",
     "Portamento: deslize breve e expressivo de uma nota para a outra."
    ],
    "example": "Na flauta, alguns trinados ficam mais fáceis com dedilhados próprios de trinado, que mexem um só dedo. No violão, o trinado sai alternando hammer-on e pull-off, e o glissando é o slide: toque o Dó na 3ª corda, casa 5, e deslize até o Mi na casa 9 sem aliviar a pressão."
   },
   "c-termos": {
    "intro": "Além das notas, dos sinais de andamento e da dinâmica, a partitura traz palavras curtas, quase sempre em italiano, que dizem como executar um trecho ou como o grupo deve se organizar. Elas economizam espaço: em vez de reescrever tudo, o compositor manda repetir um padrão, mudar de oitava ou calar um instrumento. Conhecer esses termos é essencial para ler partes de conjunto e para escrever as suas.",
    "sections": [
     {
      "title": "Termos para o conjunto",
      "body": [
       "Alguns termos organizam quem toca. Tutti significa todos juntos. Solo indica que um só músico toca, e soli, que um pequeno grupo toca em destaque. Tacet manda ficar em silêncio durante todo o trecho, o que evita escrever compassos e compassos de pausa.",
       "Divisi, abreviado div., pede que os músicos de um naipe se dividam entre as notas escritas, em vez de cada um tocar um acorde inteiro. Unisono, abreviado unis., desfaz a divisão: todos voltam à mesma linha. Em partes de sopro, a2 indica que dois instrumentos tocam a mesma linha."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Termo",
        "Significado"
       ],
       "rows": [
        [
         "tutti",
         "todos juntos"
        ],
        [
         "solo / soli",
         "um só / pequeno grupo"
        ],
        [
         "tacet",
         "silêncio no trecho"
        ],
        [
         "divisi (div.)",
         "dividir as notas do naipe"
        ],
        [
         "unisono (unis.)",
         "todos na mesma linha"
        ],
        [
         "a2",
         "dois instrumentos na mesma linha"
        ]
       ],
       "caption": "Termos que dizem quem toca."
      }
     },
     {
      "title": "Termos de execução",
      "body": [
       "Outros termos dizem como continuar. Simile manda continuar do mesmo jeito: depois de um padrão de dedilhado ou de articulação escrito por extenso, o resto segue igual. Segue tem sentido parecido e também pode indicar que se emende o trecho seguinte.",
       "Attacca manda emendar o próximo movimento ou parte sem pausa. V.S., de volti subito, avisa para virar a página depressa, porque a música continua logo. Ad libitum, abreviado ad lib., deixa livre: o andamento, a repetição ou até a presença de uma parte fica a critério de quem toca. Ossia indica um trecho alternativo, quase sempre mais fácil ou em outra região, escrito numa pauta menor acima da principal."
      ]
     },
     {
      "title": "Mudança de oitava",
      "body": [
       "Para não encher a pauta de linhas suplementares, usa-se 8va com uma linha pontilhada sobre as notas: toque uma 8ª acima do escrito. Abaixo das notas, 8vb manda tocar uma 8ª abaixo. Com 15ma, a mudança é de duas oitavas. A palavra loco, ou o fim da linha pontilhada, avisa para voltar à altura escrita.",
       "Na figura, um Dó escrito com 8vb soa como o Dó central. Na flauta, isso é comum em passagens agudas escritas com 8va, para facilitar a leitura."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C5",
        "C4"
       ],
       "labels": [
        "escr.",
        "soa"
       ],
       "caption": "Dó escrito com 8vb e o som real, uma 8ª abaixo."
      }
     },
     {
      "title": "Modificadores",
      "body": [
       "Muitos termos aparecem combinados com palavras que aumentam, diminuem ou graduam o efeito. Molto é muito, poco é pouco e poco a poco é aos poucos. Più é mais e meno é menos. Assai também significa muito, e non troppo, não demais. Sempre é o tempo todo, e subito é de repente.",
       "Com eles, os termos de andamento e dinâmica ganham nuances: più forte é mais forte, meno mosso é menos movido, subito piano é suave de repente, e crescendo poco a poco é crescer aos poucos. Quando você compõe, esses modificadores são a forma mais clara de pedir uma mudança gradual ou brusca."
      ]
     }
    ],
    "points": [
     "8va acima das notas: toque uma 8ª acima. 8vb abaixo: uma 8ª abaixo. Loco: volte à altura escrita.",
     "Tutti é todos, tacet é silêncio no trecho, divisi divide o naipe, unisono reúne.",
     "Attacca: emende a parte seguinte sem pausa. V.S. (volti subito): vire a página depressa.",
     "Ossia: trecho alternativo, geralmente mais fácil, escrito numa pauta menor.",
     "Modificadores: molto (muito), poco (pouco), poco a poco (aos poucos), più (mais), meno (menos), subito (de repente)."
    ],
    "example": "Se uma linha de flauta tem 8va sobre quatro compassos, toque tudo uma 8ª acima até aparecer loco. No violão, simile depois de um padrão de dedilhado escrito significa manter o mesmo padrão nos acordes seguintes."
   },
   "c-escala-geral": {
    "intro": "Dizer Dó não basta quando existem vários Dós, do grave ao agudo. A escala geral é o conjunto de todos os sons usados na música, e a nomenclatura das notas é o sistema de índices que diz exatamente de qual Dó ou Lá se fala. Isso importa para ler livros, ajustar afinadores, usar programas de partitura e escrever para outros instrumentos sem erro de oitava.",
    "sections": [
     {
      "title": "A escala geral",
      "body": [
       "A escala geral vai do som mais grave ao mais agudo que a música usa, aproximadamente a extensão de um piano, que tem 88 teclas. Nenhum instrumento cobre tudo: cada um ocupa uma faixa, chamada de extensão. O baixo fica no grave, o violão no grave e no médio, a flauta no médio e no agudo.",
       "Para localizar cada nota, a escala geral é dividida em oitavas. Cada oitava começa num Dó e termina no Si seguinte, e todas as notas dentro dela recebem o mesmo índice. Quando passa do Si para o Dó, o índice sobe um."
      ]
     },
     {
      "title": "As convenções de índice",
      "body": [
       "O problema é que existe mais de uma convenção. No Brasil, em muitos livros de teoria, o Dó central é Dó3. Na convenção científica, usada em inglês, em afinadores e em programas de música, o mesmo som é C4. A diferença é sempre de um índice: o que é Dó3 num sistema é C4 no outro. O Lá de 440 Hz é Lá3 na convenção brasileira e A4 na científica.",
       "Há ainda a notação alemã antiga, com letras maiúsculas, minúsculas e apóstrofos, em que o Dó central é c', o Dó abaixo dele é c e o de cima é c''. Antes de comparar índices de livros diferentes, confirme qual convenção cada um usa. Neste app, as figuras usam a convenção científica."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Som",
        "Brasil",
        "Científica",
        "Alemã"
       ],
       "rows": [
        [
         "Dó central",
         "Dó3",
         "C4",
         "c'"
        ],
        [
         "Lá de 440 Hz",
         "Lá3",
         "A4",
         "a'"
        ],
        [
         "Dó uma 8ª acima",
         "Dó4",
         "C5",
         "c''"
        ],
        [
         "Dó uma 8ª abaixo",
         "Dó2",
         "C3",
         "c"
        ],
        [
         "Si abaixo do Dó central",
         "Si2",
         "B3",
         "h"
        ]
       ],
       "caption": "O mesmo som em três convenções."
      }
     },
     {
      "title": "O índice muda no Dó",
      "body": [
       "Um erro comum é achar que o índice muda no Lá ou na nota mais grave do instrumento. Ele muda sempre no Dó. O Si logo abaixo do Dó central é Si2 na convenção brasileira, ou B3 na científica, mesmo estando a um semitom do Dó3.",
       "O índice acompanha o nome da nota, não o som. Por isso, na convenção científica, Dó♭4 soa igual a Si3, e Si♯3 soa igual a Dó4. Parece estranho, mas evita confusão ao escrever: a letra e o índice continuam coerentes com a pauta."
      ],
      "figure": {
       "type": "keyboard",
       "notes": [
        "B3",
        "C4",
        "A4",
        "C5"
       ],
       "labels": [
        "B3",
        "C4",
        "A4",
        "C5"
       ],
       "caption": "Índices científicos: o número muda do Si para o Dó."
      }
     },
     {
      "title": "Nomes em letras",
      "body": [
       "Além dos índices, as notas têm nomes em letras, base das cifras: C é Dó, D é Ré, E é Mi, F é Fá, G é Sol, A é Lá e B é Si. Na tradição alemã há uma diferença importante: H é o Si natural e B é o Si♭.",
       "Na pauta, a mesma letra em oitavas diferentes aparece em posições diferentes. Na clave de Fá, os Dós uma e duas oitavas abaixo do central ficam no 2º espaço e abaixo da pauta, e o central fica acima dela."
      ],
      "figure": {
       "type": "staff",
       "clef": "fa",
       "notes": [
        "C2",
        "C3",
        "C4"
       ],
       "labels": [
        "Dó1",
        "Dó2",
        "Dó3"
       ],
       "caption": "Três Dós com índice brasileiro; na científica, C2, C3 e C4."
      }
     }
    ],
    "points": [
     "Dó central: Dó3 na convenção usada no Brasil, C4 na científica.",
     "O Lá de 440 Hz é Lá3 na convenção brasileira e A4 na científica.",
     "O índice muda no Dó: o Si logo abaixo de Dó3 é Si2.",
     "Nomes em letras: C D E F G A B. Em alemão, H é Si natural e B é Si♭.",
     "Antes de comparar índices de fontes diferentes, confirme a convenção."
    ],
    "example": "As cordas soltas do violão soam, da 6ª à 1ª, Mi1, Lá1, Ré2, Sol2, Si2 e Mi3, ou E2, A2, D3, G3, B3 e E4 na convenção científica. O baixo soa Mi0, Lá0, Ré1 e Sol1, ou E1, A1, D2 e G2. A flauta começa no Dó central: Dó3, ou C4."
   },
   "c-transpositores": {
    "intro": "Se você compõe para outros instrumentos, cedo ou tarde vai escrever para um clarinete, um trompete ou um saxofone. Eles são instrumentos transpositores: a nota escrita na parte não é a nota que soa. Entender essa regra evita o erro mais comum de quem escreve para sopros, que é entregar uma parte que soa num tom diferente do resto do grupo.",
    "sections": [
     {
      "title": "O que é transpor",
      "body": [
       "Num instrumento transpositor, o músico lê uma nota e o instrumento produz outra, sempre a mesma distância abaixo ou acima. O nome do instrumento diz qual nota soa quando ele lê Dó. O clarinete em Si♭ lê Dó e soa Si♭, uma 2ª maior abaixo. O sax alto em Mi♭ lê Dó e soa o Mi♭ uma 6ª maior abaixo.",
       "Isso existe por causa das famílias de instrumentos. Com a parte transposta, o mesmo dedilhado escrito vale para todos os saxofones, por exemplo: o músico troca de sax sem reaprender as posições. Quem precisa fazer a conta é quem escreve.",
       "Para escrever a parte, faça o caminho inverso: se o instrumento soa uma 2ª maior abaixo, escreva cada nota uma 2ª maior acima do som que você quer ouvir."
      ]
     },
     {
      "title": "Os transpositores mais comuns",
      "body": [
       "A tabela resume os casos que você mais vai encontrar. A coluna do meio diz o que soa quando o instrumento lê Dó; a última diz o que fazer com o som desejado para chegar à parte escrita.",
       "O sax tenor também está em Si♭, como o clarinete, mas soa uma 9ª maior abaixo, ou seja, uma 8ª a mais. A trompa em Fá soa uma 5ª justa abaixo. O flautim, parente agudo da flauta, soa uma 8ª acima do escrito."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Instrumento",
        "Lê Dó, soa",
        "Para escrever"
       ],
       "rows": [
        [
         "Flauta",
         "Dó (como escrito)",
         "não transpõe"
        ],
        [
         "Flautim",
         "Dó, 8ª acima",
         "8ª abaixo"
        ],
        [
         "Clarinete em Si♭",
         "Si♭, 2ª M abaixo",
         "2ª M acima"
        ],
        [
         "Trompete em Si♭",
         "Si♭, 2ª M abaixo",
         "2ª M acima"
        ],
        [
         "Sax tenor em Si♭",
         "Si♭, 9ª M abaixo",
         "9ª M acima"
        ],
        [
         "Sax alto em Mi♭",
         "Mi♭, 6ª M abaixo",
         "6ª M acima"
        ],
        [
         "Trompa em Fá",
         "Fá, 5ª J abaixo",
         "5ª J acima"
        ],
        [
         "Violão e baixo",
         "Dó, 8ª abaixo",
         "8ª acima"
        ]
       ],
       "caption": "O que soa quando cada instrumento lê Dó."
      }
     },
     {
      "title": "Transpondo uma melodia",
      "body": [
       "Imagine uma melodia de flauta que soa Fá, Sol, Lá, Si♭ e Dó, em Fá maior. Para o clarinete em Si♭ tocar os mesmos sons, suba cada nota uma 2ª maior: a parte escrita fica Sol, Lá, Si, Dó e Ré, em Sol maior.",
       "Para o sax alto, suba uma 6ª maior: Fá vira Ré, Sol vira Mi, Lá vira Fá♯, Si♭ vira Sol e Dó vira Lá. A parte fica em Ré maior."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "F4",
        "A4",
        "C5",
        "G4",
        "B4",
        "D5"
       ],
       "labels": [
        "soa",
        "soa",
        "soa",
        "clar.",
        "clar.",
        "clar."
       ],
       "caption": "Fá, Lá e Dó reais e a parte do clarinete em Si♭: Sol, Si e Ré."
      }
     },
     {
      "title": "A armadura também transpõe",
      "body": [
       "A armadura de clave muda junto. Para instrumentos em Si♭, a parte ganha dois sustenidos, ou perde dois bemóis: a peça em Dó maior vira Ré maior, e a peça em Mi♭ maior vira Fá maior. Para instrumentos em Mi♭, a parte ganha três sustenidos: Dó maior vira Lá maior, e Mi♭ maior vira Dó maior.",
       "A flauta transversal em Dó não transpõe: soa exatamente o que está escrito. O violão e o baixo transpõem só a oitava: são escritos uma 8ª acima do som real, para caber na clave de Sol e na clave de Fá sem muitas linhas suplementares. O nome das notas não muda."
      ]
     }
    ],
    "points": [
     "Clarinete e trompete em Si♭: soam uma 2ª maior abaixo; escreva a parte uma 2ª maior acima.",
     "Sax alto em Mi♭: soa uma 6ª maior abaixo; escreva uma 6ª maior acima.",
     "Flauta transversal em Dó: soa como escrito.",
     "Violão e baixo: soam uma 8ª abaixo do escrito, com o mesmo nome de nota.",
     "Instrumentos em Si♭ ganham dois sustenidos na armadura; em Mi♭, três."
    ],
    "example": "Se você compõe uma melodia de flauta em Fá maior e quer dobrá-la no clarinete em Si♭, a parte do clarinete vai em Sol maior; para o sax alto, a mesma melodia vai em Ré maior. Se a linha de baixo soa o Mi da 4ª corda solta, ela é escrita na 1ª linha suplementar abaixo da clave de Fá, uma 8ª acima do som."
   },
   "c-notacao": {
    "intro": "A notação tradicional foi feita para alturas da escala, durações proporcionais e compassos regulares. A partir do século XX, muitos compositores passaram a pedir sons e liberdades que ela não previa: ruídos do instrumento, alturas entre os semitons, tempo medido em segundos, escolhas deixadas ao intérprete. Esta aula apresenta os principais sinais dessa notação moderna, úteis tanto para ler obras recentes quanto para escrever as suas ideias com precisão.",
    "sections": [
     {
      "title": "Por que surgiu",
      "body": [
       "Quando o compositor quer um som que a pauta comum não descreve, ele tem duas saídas: escrever uma explicação longa ou criar um sinal. A notação moderna é o conjunto desses sinais. Alguns se tornaram quase padrão; outros variam de obra para obra.",
       "Por isso, partituras modernas costumam trazer uma bula, uma página no início que explica cada sinal usado. A primeira regra é sempre a mesma: leia a bula antes de tocar, mesmo que o sinal pareça conhecido."
      ]
     },
     {
      "title": "Novos sons do instrumento",
      "body": [
       "As técnicas estendidas são modos de tocar fora do uso tradicional. A cabeça de nota em forma de x é o sinal mais comum: indica som percussivo ou sem altura definida, como uma corda abafada ou uma batida no instrumento. Uma cabeça em losango costuma indicar harmônico ou, nos sopros, uma chave tocada sem soprar, conforme a bula.",
       "Na flauta, o frullato, abreviado flz., é rolar a língua ou a garganta enquanto sopra, e aparece como traços cortando a haste. Há também os multifônicos, em que um dedilhado especial faz a flauta soar mais de uma nota ao mesmo tempo, e o som de ar, só o sopro, com pouca nota."
      ],
      "figure": {
       "type": "table",
       "head": [
        "Sinal",
        "Significado comum"
       ],
       "rows": [
        [
         "cabeça em x",
         "som percussivo ou sem altura"
        ],
        [
         "cabeça em losango",
         "harmônico ou chave sem sopro"
        ],
        [
         "flz. e traços na haste",
         "frullato na flauta"
        ],
        [
         "faixa cheia entre notas",
         "cluster"
        ],
        [
         "seta para cima na cabeça",
         "nota mais aguda possível"
        ],
        [
         "meio sustenido",
         "um quarto de tom acima"
        ],
        [
         "bemol invertido",
         "um quarto de tom abaixo"
        ]
       ],
       "caption": "Sinais frequentes; a bula de cada obra confirma o sentido."
      }
     },
     {
      "title": "Alturas e blocos",
      "body": [
       "Para alturas menores que o semitom, os quartos de tom, usam-se acidentes próprios: o meio sustenido, desenhado com um só traço vertical, sobe um quarto de tom; o bemol invertido abaixa um quarto de tom. Também há versões de um sustenido e meio e de um bemol e meio.",
       "O cluster é um bloco de notas vizinhas tocadas juntas. Em vez de escrever cada nota, o compositor desenha uma faixa cheia entre a nota mais grave e a mais aguda. Na figura, um cluster de Dó a Sol, escrito nota por nota; na notação moderna, o mesmo bloco viraria uma faixa única."
      ],
      "figure": {
       "type": "staff",
       "clef": "sol",
       "notes": [
        "C4",
        "D4",
        "E4",
        "F4",
        "G4"
       ],
       "chord": true,
       "labels": [
        "Dó-Sol"
       ],
       "caption": "Cluster de Dó a Sol: notas vizinhas soando juntas."
      }
     },
     {
      "title": "Tempo livre e escolhas do intérprete",
      "body": [
       "Na notação proporcional, a duração vem do espaço horizontal na página, e não da figura: notas mais afastadas duram mais. Às vezes há uma régua em segundos acima da pauta. Sem compassos, o músico mede o tempo pelo relógio ou pela sensação.",
       "Na notação aleatória, o compositor deixa escolhas ao intérprete dentro de limites: a ordem de pequenos trechos, as notas de um grupo, o número de repetições de uma caixa. Na notação gráfica, a partitura é feita de desenhos, e o músico traduz formas e cores em som. Para quem compõe, esses recursos permitem escrever texturas que seriam impossíveis de medir nota a nota."
      ]
     }
    ],
    "points": [
     "Leia sempre a bula da obra: os sinais modernos não são totalmente padronizados.",
     "Cabeça de nota em x indica som percussivo ou sem altura definida.",
     "Cluster: bloco de notas vizinhas, desenhado como uma faixa cheia.",
     "Notação proporcional: a duração vem do espaço na página, não da figura.",
     "Há acidentes próprios para quartos de tom, como meio sustenido e meio bemol."
    ],
    "example": "Na flauta, frullato (flz.) é rolar a língua ou a garganta enquanto sopra, marcado com traços cortando a haste. No violão, a cabeça em x costuma indicar nota abafada, sem altura definida; quando pede batida no tampo, a bula ou uma indicação escrita avisa."
   }
  };
  function forUnit(id) { return BY_ID[id] || null; }
  C.lessons = { BY_ID: BY_ID, forUnit: forUnit };
})(typeof window !== 'undefined' ? window : globalThis);
