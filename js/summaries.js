/* Compasso: resumos das unidades da trilha.
   Texto original do Compasso, escrito a partir de teoria musical de domínio comum.
   Não reproduz texto, exemplos nem exercícios dos livros citados nas unidades; os livros ficam como referência. */
(function (g) {
  'use strict';
  var C = (g.Compasso = g.Compasso || {});
  var BY_ID = {
    "a-pauta": {
      "text": [
        "A pauta tem cinco linhas e quatro espaços, contados de baixo para cima. Quanto mais alta a nota na pauta, mais agudo o som. Sozinha, a pauta não diz que nota é qual: quem decide é a clave, desenhada no começo de cada linha de música.",
        "A clave de Sol fixa o Sol na segunda linha e serve para sons médios e agudos, como violão e flauta. A clave de Fá na quarta linha fixa o Fá nessa linha e serve para sons graves, como o baixo. Notas fora da pauta usam linhas suplementares, pequenos traços acima ou abaixo dela."
      ],
      "points": [
        "As notas seguem a ordem Dó, Ré, Mi, Fá, Sol, Lá, Si e alternam linha e espaço.",
        "Clave de Sol: Sol na 2ª linha. Linhas de baixo para cima: Mi, Sol, Si, Ré, Fá.",
        "Clave de Fá: Fá na 4ª linha. Linhas de baixo para cima: Sol, Si, Ré, Fá, Lá.",
        "O Dó central fica uma linha suplementar abaixo da clave de Sol e uma acima da clave de Fá.",
        "O violão e o baixo soam uma 8ª abaixo do que está escrito."
      ],
      "example": "No violão, a 1ª corda solta (Mi) é escrita no 4º espaço da clave de Sol. No baixo, a 4ª corda solta (Mi) fica na 1ª linha suplementar inferior da clave de Fá."
    },
    "a-semitom": {
      "text": [
        "O semitom é a menor distância usada na música ocidental. No violão e no baixo, é a distância de uma casa para a vizinha. Dois semitons formam um tom. Entre as notas naturais vizinhas quase sempre há um tom; só Mi-Fá e Si-Dó estão a um semitom.",
        "As alterações mudam a altura de uma nota. O sustenido (♯) sobe um semitom, o bemol (♭) desce um semitom e o bequadro (♮) cancela a alteração. Uma alteração escrita no meio do compasso vale para aquela nota, na mesma altura, até o fim do compasso. Quando duas notas de nomes diferentes soam igual, como Fá♯ e Sol♭, elas são enarmônicas."
      ],
      "points": [
        "Semitom = uma casa no braço. Tom = duas casas.",
        "Semitons entre notas naturais: só Mi-Fá e Si-Dó. As demais notas naturais vizinhas estão a um tom.",
        "♯ sobe um semitom, ♭ desce um semitom, ♮ anula. Dobrado sustenido e dobrado bemol alteram dois semitons.",
        "Enarmonia: mesmo som, nomes diferentes. Exemplos: Dó♯ e Ré♭, Mi♯ e Fá, Si e Dó♭.",
        "Semitom diatônico muda o nome da nota (Dó-Ré♭). Semitom cromático mantém o nome (Dó-Dó♯)."
      ],
      "example": "Na 5ª corda do violão, a casa 1 é Lá♯ ou Si♭, a casa 2 é Si e a casa 3 já é Dó, porque Si-Dó é semitom. No baixo, na 4ª corda, a casa 1 já é Fá, porque Mi-Fá também é semitom."
    },
    "a-intervalos": {
      "text": [
        "Intervalo é a distância entre duas notas, e o nome dele tem duas partes. O número vem de contar os nomes das notas, incluindo as duas pontas: de Dó a Mi passam Dó, Ré, Mi, então é uma 3ª. A qualidade vem de contar os semitons: de Dó a Mi há quatro, uma 3ª maior; de Dó a Mi♭ há três, uma 3ª menor.",
        "Uníssono, 4ª, 5ª e 8ª são justos. 2ª, 3ª, 6ª e 7ª são maiores ou menores. Um atalho útil: na escala maior, todo intervalo da tônica para cima é justo ou maior."
      ],
      "points": [
        "Justos: uníssono (0 semitons), 4ª justa (5), 5ª justa (7), 8ª justa (12).",
        "2ª menor (1), 2ª maior (2), 3ª menor (3), 3ª maior (4 semitons).",
        "6ª menor (8), 6ª maior (9), 7ª menor (10), 7ª maior (11 semitons).",
        "Melódico: notas uma depois da outra. Harmônico: notas tocadas juntas.",
        "Conte primeiro os nomes, depois os semitons. Dó-Ré♯ e Dó-Mi♭ têm 3 semitons, mas só Dó-Mi♭ é uma 3ª."
      ],
      "example": "No violão, a partir do Lá da 5ª corda solta: a casa 3 é Dó (3ª menor), a casa 4 é Dó♯ (3ª maior), a casa 5 é Ré (4ª justa) e a casa 7 é Mi (5ª justa). No baixo a conta de casas é a mesma."
    },
    "a-aumdim": {
      "text": [
        "Quando um intervalo justo ou maior ganha mais um semitom, sem mudar o nome das notas, ele vira aumentado. Quando um intervalo justo ou menor perde um semitom, vira diminuto. Por isso Dó-Sol♯ é 5ª aumentada e Dó-Sol♭ é 5ª diminuta: a contagem dos nomes continua dando 5ª.",
        "O mais importante deles é o trítono, três tons inteiros. Ele aparece como 4ª aumentada (Fá-Si) ou como 5ª diminuta (Si-Fá), que soam iguais no instrumento. Na escala maior, só o IV e o VII grau formam esse intervalo, e é ele que dá tensão ao acorde V7."
      ],
      "points": [
        "Justo mais um semitom = aumentado. Justo menos um semitom = diminuto.",
        "Maior mais um semitom = aumentado. Menor menos um semitom = diminuto.",
        "Trítono: 6 semitons. A 4ª aumentada e a 5ª diminuta são enarmônicas.",
        "2ª aumentada (Dó-Ré♯) soa como 3ª menor (Dó-Mi♭), mas tem outro nome e outra função na escrita."
      ],
      "example": "No violão, toque Si na 5ª corda, casa 2, junto com Fá na 4ª corda, casa 3: é a 5ª diminuta Si-Fá, o par de notas do G7 que puxa para o C. No baixo, o mesmo trítono sai com Si na 3ª corda, casa 2, e Fá na 2ª corda, casa 3."
    },
    "a-compostos": {
      "text": [
        "Intervalo composto é o que passa da 8ª. Para achar o nome, some 7 ao intervalo simples: uma 2ª mais uma 8ª vira 9ª, uma 3ª vira 10ª, uma 4ª vira 11ª e uma 6ª vira 13ª. A qualidade não muda: a 9ª maior é uma 2ª maior uma 8ª acima.",
        "Inverter um intervalo é levar a nota de baixo uma 8ª acima, ou a de cima uma 8ª abaixo. Os números somados dão 9: a 3ª vira 6ª, a 2ª vira 7ª, a 4ª vira 5ª. A qualidade se troca: maior vira menor, aumentado vira diminuto, e o justo continua justo."
      ],
      "points": [
        "Composto = simples + 7: 9ª (2ª), 10ª (3ª), 11ª (4ª), 12ª (5ª), 13ª (6ª).",
        "Inversão: os números somam 9. 2ª e 7ª, 3ª e 6ª, 4ª e 5ª.",
        "Qualidade na inversão: maior e menor se trocam, aumentado e diminuto se trocam, justo continua justo.",
        "Os semitons de um intervalo e de sua inversão somam 12. Exemplo: 3ª maior (4) e 6ª menor (8).",
        "9ª, 11ª e 13ª são os nomes das tensões nos acordes, como em C7(9), Dm7(11) e G7(13)."
      ],
      "example": "No violão, toque Dó na 5ª corda, casa 3, junto com Ré na 2ª corda, casa 3: é uma 9ª maior. Troque o Ré pelo Mi da 1ª corda solta e você tem uma 10ª maior."
    },
    "a-serie": {
      "text": [
        "Uma nota tocada num instrumento não é um som puro. Junto com a nota fundamental soam outros sons, mais fracos e mais agudos, os harmônicos. Eles aparecem sempre na mesma ordem, a série harmônica. Sobre um Dó grave, os primeiros são: Dó uma 8ª acima, Sol, Dó, Mi, Sol, um Si♭ um pouco baixo e Dó.",
        "A série ajuda a entender consonância e dissonância. Os intervalos que surgem primeiro, como 8ª, 5ª e 4ª, soam estáveis e fundidos. 3ªs e 6ªs são consonâncias imperfeitas. 2ªs, 7ªs e o trítono soam tensos e pedem resolução. Dissonância não é erro: é o que dá movimento à música."
      ],
      "points": [
        "Fundamental mais harmônicos formam o som do instrumento. A proporção entre os harmônicos é o que dá o timbre.",
        "Série sobre Dó: Dó, Dó, Sol, Dó, Mi, Sol, Si♭, Dó. Intervalos: 8ª, 5ª justa, 4ª justa, 3ª maior, 3ª menor.",
        "Consonâncias perfeitas: uníssono, 8ª, 5ª e 4ª justas. Imperfeitas: 3ªs e 6ªs maiores e menores.",
        "Dissonâncias: 2ªs, 7ªs, trítono e os intervalos aumentados e diminutos em geral.",
        "Na harmonia tradicional, a 4ª justa formada com o baixo é tratada como dissonância."
      ],
      "example": "Na 5ª corda do violão, o harmônico sobre a casa 4 soa Dó♯, a 3ª maior duas 8ªs acima do Lá solto. Na flauta, mantenha o dedilhado do Dó grave e aumente aos poucos a pressão do sopro: saem Dó, Sol, Dó e Mi da série."
    },
    "a-escalas-maiores": {
      "text": [
        "A escala maior segue a fórmula tom, tom, semitom, tom, tom, tom, semitom. Dó maior é a única só com notas naturais. Cada grau tem um nome: I tônica, II supertônica, III mediante, IV subdominante, V dominante, VI superdominante e VII sensível, que fica a um semitom da tônica.",
        "Ao começar a escala em outra nota, alguns graus precisam de acidentes para manter a fórmula. A armadura reúne esses acidentes no começo de cada pauta, e eles valem para a música inteira. Os sustenidos entram sempre na mesma ordem, e os bemóis, na ordem inversa."
      ],
      "points": [
        "Fórmula: T T S T T T S. Os semitons ficam entre os graus III-IV e VII-I.",
        "Ordem dos sustenidos: Fá, Dó, Sol, Ré, Lá, Mi, Si. Ordem dos bemóis: Si, Mi, Lá, Ré, Sol, Dó, Fá.",
        "Sustenidos, subindo de 5ª em 5ª: Sol (1), Ré (2), Lá (3), Mi (4), Si (5), Fá♯ (6), Dó♯ (7).",
        "Bemóis, descendo de 5ª em 5ª: Fá (1), Si♭ (2), Mi♭ (3), Lá♭ (4), Ré♭ (5), Sol♭ (6), Dó♭ (7).",
        "Atalho: com sustenidos, a tônica fica um semitom acima do último sustenido. Com bemóis, a tônica é o penúltimo bemol."
      ],
      "example": "No violão, toque Sol maior a partir da 6ª corda, casa 3: Sol, Lá, Si, Dó, Ré, Mi, Fá♯, Sol. O único sustenido, Fá♯, é a sensível, um semitom abaixo da tônica."
    },
    "a-menores": {
      "text": [
        "A escala menor natural segue a fórmula tom, semitom, tom, tom, semitom, tom, tom. Lá menor tem as mesmas notas de Dó maior, só que parte do Lá. Por isso os dois são tons relativos e usam a mesma armadura. O relativo menor fica uma 3ª menor abaixo da tônica maior.",
        "Na menor natural, o VII grau fica a um tom da tônica e não puxa para ela. A menor harmônica eleva o VII e cria a sensível, mas deixa uma 2ª aumentada entre o VI e o VII. A menor melódica eleva também o VI para suavizar esse salto. Na teoria tradicional ela desce como a natural; na música popular costuma ser usada igual nos dois sentidos."
      ],
      "points": [
        "Natural: T S T T S T T. Em Lá: Lá, Si, Dó, Ré, Mi, Fá, Sol.",
        "Harmônica: VII elevado. Em Lá: Lá, Si, Dó, Ré, Mi, Fá, Sol♯. Entre Fá e Sol♯ há uma 2ª aumentada.",
        "Melódica: VI e VII elevados na subida. Em Lá: Lá, Si, Dó, Ré, Mi, Fá♯, Sol♯.",
        "Relativos: mesma armadura, tônicas a uma 3ª menor de distância, como Dó maior e Lá menor.",
        "Homônimos: mesma tônica e armaduras diferentes, como Dó maior (nenhum acidente) e Dó menor (três bemóis)."
      ],
      "example": "No violão, toque Mi menor natural a partir da 6ª corda solta, aproveitando as cordas soltas onde a escala passa por elas. Depois troque o Ré da 4ª corda solta pelo Ré♯ da casa 1 e ouça a sensível aparecer."
    },
    "a-maior-harm": {
      "text": [
        "A escala maior também tem formas alteradas. A maior harmônica abaixa o VI grau: em Dó, fica Dó, Ré, Mi, Fá, Sol, Lá♭, Si. Entre Lá♭ e Si surge uma 2ª aumentada, o mesmo salto da menor harmônica. É ela que permite usar o acorde menor no IV grau (Fm) e o diminuto no VII (B°) dentro de um tom maior.",
        "A maior melódica sobe como a maior natural e desce com o VII e o VI abaixados: Dó, Si♭, Lá♭, Sol, Fá, Mi, Ré, Dó. A descida soa mais escura, perto do tom menor, mas a 3ª continua maior, e o acorde de tônica também."
      ],
      "points": [
        "Maior harmônica: VI grau abaixado. Fórmula: T T S T S, 2ª aumentada, S.",
        "Em Dó: Dó, Ré, Mi, Fá, Sol, Lá♭, Si. A sensível continua, e o VI fica a um semitom do V.",
        "Maior melódica: sobe igual à maior natural e desce com VII e VI abaixados (Si♭ e Lá♭, em Dó).",
        "A maior harmônica dá ao tom maior o acorde menor no IV (Fm) e o diminuto com 7ª diminuta no VII (B°).",
        "Essas formas explicam o uso de acordes do tom menor homônimo dentro do maior, recurso muito comum para dar cor melancólica."
      ],
      "example": "No violão, a partir do Dó da 5ª corda, casa 3, suba Dó maior natural e desça na forma melódica: Dó (2ª corda, casa 1), Si♭ (3ª corda, casa 3), Lá♭ (3ª corda, casa 1), Sol (3ª corda solta), e siga natural até o Dó."
    },
    "a-vizinhos": {
      "text": [
        "Tons vizinhos são os que têm a armadura igual ou com só um acidente de diferença. Todo tom tem cinco vizinhos: o relativo, o tom da dominante, o da subdominante e os relativos desses dois. Para Dó maior: Lá menor, Sol maior, Mi menor, Fá maior e Ré menor. Como dividem quase todas as notas, a passagem entre eles soa natural.",
        "Modular é trocar o centro tonal durante a música. O novo tom costuma ser confirmado pela dominante dele, que traz a nova sensível. A forma mais suave usa um acorde pivô, comum aos dois tons. Quando a mudança dura pouco e logo volta ao tom original, muitos chamam de tonicização."
      ],
      "points": [
        "Vizinhos de Dó maior: Am, G, Em, F e Dm. Todos diferem de Dó por no máximo um acidente.",
        "Vizinhos de Lá menor: C, Em, G, Dm e F. É o mesmo grupo, visto a partir do relativo.",
        "Atalho: os acordes maiores e menores do campo harmônico (IIm, IIIm, IV, V, VIm) são as tônicas dos tons vizinhos.",
        "Acorde pivô é o que pertence aos dois tons. Am é VIm em Dó maior e IIm em Sol maior.",
        "Sinal de modulação: aparece uma alteração nova que se firma, como o Fá♯ de Sol maior numa música em Dó."
      ],
      "example": "No violão, toque C, Am, D7 e G. O Am funciona como pivô e o D7 traz o Fá♯, que leva a música de Dó maior para Sol maior."
    },
    "a-transporte": {
      "text": [
        "Transportar é passar uma música para outro tom mantendo todos os intervalos. Melodia e acordes sobem ou descem a mesma distância, e a música soa igual, só mais aguda ou mais grave. Serve para ajustar o trecho à extensão de um instrumento, para tocar junto com outro músico ou para facilitar a digitação.",
        "O jeito mais seguro é pensar em graus. Em Dó maior, C, Am, Dm, G7 é I, VIm, IIm, V7. Em Ré maior, os mesmos graus dão D, Bm, Em, A7. Troque também a armadura e transporte os acidentes do meio da música pelo intervalo: um Fá♯ em Dó maior vira Sol♯ em Ré maior."
      ],
      "points": [
        "Transporte = mudar o tom mantendo os intervalos. Todos os sons andam a mesma distância.",
        "Pense em graus: I, IIm, IIIm, IV, V, VIm. A cifra muda, a função de cada acorde continua.",
        "Use a armadura do novo tom e transporte cada acidente pelo intervalo, não pelo nome da nota.",
        "Instrumentos transpositores, como o clarinete em Si♭, leem uma nota e soam outra. A flauta transversal comum soa como está escrito.",
        "No violão, o capotraste faz um transporte mecânico: cada casa sobe tudo um semitom."
      ],
      "example": "Com o capotraste na casa 2, as formas de C, Am, Dm e G soam como D, Bm, Em e A. No baixo, a mesma linha sobe um tom tocando cada nota duas casas acima."
    },
    "a-modos": {
      "text": [
        "Os modos litúrgicos vêm do canto da Igreja medieval. Cada um usa as notas naturais a partir de uma nota diferente, e isso muda o lugar dos semitons. É essa posição dos semitons, e não a nota inicial, que dá a cor de cada modo. A nota em que a melodia repousa se chama final.",
        "Na Idade Média eram quatro modos autênticos: Dórico (Ré), Frígio (Mi), Lídio (Fá) e Mixolídio (Sol), cada um com um modo plagal de mesma final, de prefixo hipo. Depois vieram Eólio (Lá) e Jônio (Dó); o Lócrio (Si) ficou como possibilidade teórica. Para transpor um modo, mantenha os semitons nos mesmos graus."
      ],
      "points": [
        "Semitons por grau: Jônio III-IV e VII-VIII; Dórico II-III e VI-VII; Frígio I-II e V-VI.",
        "Lídio IV-V e VII-VIII; Mixolídio III-IV e VI-VII; Eólio II-III e V-VI; Lócrio I-II e IV-V.",
        "Perto do maior: Lídio tem 4ª aumentada, Mixolídio tem 7ª menor. Perto do menor: Dórico tem 6ª maior, Frígio tem 2ª menor.",
        "Plagais (Hipodórico, Hipofrígio, Hipolídio, Hipomixolídio): mesma final do autêntico, extensão de uma 4ª abaixo até uma 5ª acima dela.",
        "Transposição: Mi dórico é Mi, Fá♯, Sol, Lá, Si, Dó♯, Ré, com os semitons em II-III e VI-VII."
      ],
      "example": "No violão, toque Lá eólio a partir da 5ª corda solta e depois Lá dórico, trocando só o Fá (4ª corda, casa 3) pelo Fá♯ (casa 4). Essa 6ª maior é a cor do dórico."
    },
    "a-artificiais": {
      "text": [
        "Além das escalas maiores, menores e modais, há escalas construídas com outras fórmulas. A cromática usa os doze semitons. A de tons inteiros tem seis notas, todas a um tom de distância: Dó, Ré, Mi, Fá♯, Sol♯, Lá♯. Sem semitons, ela não tem sensível nem tônica clara e soa suspensa.",
        "A pentatônica tem cinco notas e nenhum semitom. A maior de Dó é Dó, Ré, Mi, Sol, Lá; a menor de Lá usa as mesmas notas a partir do Lá. Outras escalas trazem cores de tradições específicas, como a menor húngara, que é a menor harmônica com o IV grau elevado: Lá, Si, Dó, Ré♯, Mi, Fá, Sol♯."
      ],
      "points": [
        "Cromática: 12 semitons. Na escrita, costuma subir com sustenidos e descer com bemóis.",
        "Tons inteiros: 6 notas, só tons. Só existem duas diferentes: a que contém Dó e a que contém Dó♯.",
        "Pentatônica maior: graus I, II, III, V e VI. Pentatônica menor: tônica, 3ª menor, 4ª, 5ª e 7ª menor.",
        "Menor húngara: menor harmônica com o IV elevado. Tem duas 2ªs aumentadas, entre III-IV e entre VI-VII.",
        "Diminuta (octatônica): 8 notas alternando tom e semitom. Só existem três diferentes."
      ],
      "example": "No violão, a pentatônica menor de Lá na casa 5 usa: 6ª corda casas 5 e 8, 5ª e 4ª e 3ª cordas casas 5 e 7, 2ª e 1ª cordas casas 5 e 8. As mesmas casas, com repouso no Dó, viram a pentatônica maior de Dó."
    },
    "a-triades": {
      "text": [
        "Tríade é o acorde de três notas empilhadas em 3ªs: fundamental, 3ª e 5ª. O tipo depende dessas 3ªs. Maior: 3ª maior e 5ª justa (Dó, Mi, Sol). Menor: 3ª menor e 5ª justa (Dó, Mi♭, Sol). Diminuta: 3ª menor e 5ª diminuta (Dó, Mi♭, Sol♭). Aumentada: 3ª maior e 5ª aumentada (Dó, Mi, Sol♯).",
        "O acorde continua o mesmo em qualquer ordem das notas de cima; o que define a inversão é a nota mais grave. Com a fundamental no baixo, está no estado fundamental; com a 3ª, em 1ª inversão; com a 5ª, em 2ª inversão. Na cifra, a nota do baixo vem depois da barra."
      ],
      "points": [
        "Cifras: C (maior), Cm (menor), Cm(b5) (diminuta), C(#5) (aumentada).",
        "Empilhamento: maior = 3ª maior + 3ª menor; menor = 3ª menor + 3ª maior; diminuta = duas menores; aumentada = duas maiores.",
        "Inversões de C: estado fundamental C, 1ª inversão C/E, 2ª inversão C/G.",
        "No baixo cifrado tradicional: estado fundamental 5/3 (ou nada), 1ª inversão 6, 2ª inversão 6/4.",
        "Na escala maior: I, IV e V maiores; IIm, IIIm e VIm menores; VIIm(b5) diminuta."
      ],
      "example": "No violão, toque só as cordas 4, 3 e 2 com Mi (4ª corda, casa 2), Sol (3ª solta) e Dó (2ª corda, casa 1): é C/E, em 1ª inversão. No baixo, tocar Mi sob um C feito no violão produz o mesmo C/E."
    },
    "a-vozes": {
      "text": [
        "Quando duas vozes andam juntas, há três tipos de movimento. No direto, as duas sobem ou descem; se mantêm o mesmo intervalo, ele se chama paralelo. No contrário, uma sobe e a outra desce. No oblíquo, uma fica parada e a outra se move. Na harmonia tradicional, evitam-se 5ªs e 8ªs justas paralelas, porque as vozes perdem a independência.",
        "Escrever uma tríade a quatro vozes (soprano, contralto, tenor e baixo) exige dobrar uma nota, de preferência a fundamental e nunca a sensível. A condução fica mais lisa quando as notas comuns ficam na mesma voz e as outras andam por grau conjunto."
      ],
      "points": [
        "Movimentos: direto (mesma direção), contrário (direções opostas), oblíquo (uma voz parada). Paralelo é o direto com o mesmo intervalo.",
        "Evite 5ªs e 8ªs justas paralelas entre quaisquer duas vozes. 3ªs e 6ªs paralelas são bem-vindas.",
        "Quatro vozes: soprano, contralto, tenor e baixo. Na tríade, dobre de preferência a fundamental; não dobre a sensível.",
        "Posição fechada: as três vozes de cima cabem numa 8ª. Posição aberta: elas ocupam mais que uma 8ª.",
        "A sensível tende a subir para a tônica, e a 7ª de um acorde tende a descer por grau conjunto."
      ],
      "example": "No violão, faça Mi (4ª corda, casa 2), Sol (3ª solta) e Dó (2ª corda, casa 1) e vá para Ré, Sol e Si soltos nas mesmas cordas. O Sol fica parado (movimento oblíquo) e as outras duas vozes descem em 6ªs paralelas."
    },
    "a-tetrades": {
      "text": [
        "Tétrade é a tríade com mais uma 3ª em cima: a 7ª. Na música popular, ela é o acorde básico, e o nome junta o tipo de tríade com o tipo de 7ª. Tríade maior com 7ª maior é C7M; tríade maior com 7ª menor é C7, a dominante; tríade menor com 7ª menor é Cm7; tríade diminuta com 7ª menor é Cm7(b5), o meio-diminuto; tríade diminuta com 7ª diminuta é C°.",
        "Empilhando 3ªs sobre cada grau da escala maior, nasce o campo harmônico em tétrades. Com quatro notas, há três inversões: 3ª, 5ª ou 7ª no baixo."
      ],
      "points": [
        "Campo de Dó maior: C7M, Dm7, Em7, F7M, G7, Am7, Bm7(b5). Graus: I7M, IIm7, IIIm7, IV7M, V7, VIm7, VIIm7(b5).",
        "C7M: Dó, Mi, Sol, Si. C7: Dó, Mi, Sol, Si♭. Cm7: Dó, Mi♭, Sol, Si♭.",
        "Cm7(b5): Dó, Mi♭, Sol♭, Si♭. C°: Dó, Mi♭, Sol♭ e Si dobrado bemol, que soa como Lá.",
        "No tom maior, só o V grau forma o acorde 7. O trítono entre a 3ª e a 7ª dele pede resolução na tônica.",
        "Inversões de G7: G7/B (1ª), G7/D (2ª) e G7/F (3ª, com a 7ª no baixo)."
      ],
      "example": "No violão, compare C7M (x32000, da 6ª para a 1ª corda), em que a 2ª corda solta dá o Si, com C7 (x32310), em que a 3ª corda na casa 3 dá o Si♭."
    },
    "a-nona": {
      "text": [
        "Continuando a empilhar 3ªs sobre a tétrade, chegam a 9ª, a 11ª e a 13ª. Na música popular, essas notas se chamam tensões: enriquecem o acorde sem mudar sua função. Na cifra, ficam entre parênteses, como em C7M(9), Cm7(9), G7(9), G7(b9) e G7(13).",
        "No acorde de dominante, a 9ª pode ser maior ou menor. A 9ª maior soa mais aberta; a 9ª menor soa mais tensa e escura e é comum quando o V7 resolve num acorde menor. No violão raramente cabem todas as notas: o normal é omitir a 5ª e, às vezes, a fundamental, que o baixo já toca."
      ],
      "points": [
        "Tensões são intervalos compostos: 9ª = 2ª, 11ª = 4ª, 13ª = 6ª, uma 8ª acima.",
        "G7(9): Sol, Si, Ré, Fá, Lá. G7(b9): Sol, Si, Ré, Fá, Lá♭.",
        "C(9) é a tríade maior com 9ª e sem 7ª. C7sus4 troca a 3ª pela 4ª: Dó, Fá, Sol, Si♭.",
        "Uso comum: 9 nos acordes 7M, m7 e 7; 11 nos m7; 13 nos 7.",
        "O diminuto divide a 8ª em 3ªs menores iguais, então C°, Eb°, F#° e A° têm as mesmas notas."
      ],
      "example": "No violão, toque C7(9) como x3233x: Dó, Mi, Si♭ e Ré, sem a 5ª. Desça o Ré da 2ª corda, casa 3, para o Ré♭ da casa 2 e o acorde vira C7(b9)."
    },
    "h-funcoes": {
      "text": [
        "Num tom maior, cada acorde do campo harmônico tem um papel. A tônica é repouso, a subdominante afasta do repouso e a dominante cria tensão que pede a volta à tônica. Em Dó maior, o campo em tétrades é C7M, Dm7, Em7, F7M, G7, Am7 e Bm7(b5).",
        "A força do dominante vem do trítono entre a 3ª e a 7ª do V7. Em G7, essas notas são Si e Fá. Na resolução, o Si sobe meio tom para Dó e o Fá desce meio tom para Mi, e as duas caem dentro do acorde de tônica."
      ],
      "points": [
        "Campo maior em tétrades: I7M IIm7 IIIm7 IV7M V7 VIm7 VIIm7(b5).",
        "Tônica: I7M, IIIm7 e VIm7. Subdominante: IV7M e IIm7. Dominante: V7 e VIIm7(b5).",
        "O trítono do V7 está entre a 3ª e a 7ª; o VIIm7(b5) tem o mesmo trítono, entre fundamental e 5ª.",
        "Resolução: a 3ª do V7 sobe meio tom até a tônica e a 7ª desce meio tom até a 3ª do I.",
        "O IIIm7 é uma tônica mais fraca, porque contém a sensível do tom."
      ],
      "example": "No violão, prenda a 4ª corda na casa 3 (Fá) e a 3ª corda na casa 4 (Si): é o trítono de G7. Leve a 4ª corda para a casa 2 (Mi) e a 3ª para a casa 5 (Dó) e ouça a tensão virar o repouso de C."
    },
    "h-menor": {
      "text": [
        "O tom menor trabalha com três escalas. A menor natural dá o campo Im7, IIm7(b5), bIII7M, IVm7, Vm7, bVI7M e bVII7. Só que o Vm7 não tem sensível e resolve sem força. A menor harmônica eleva a 7ª e fornece o V7 e o VII°, os dominantes de verdade.",
        "A menor melódica, com 6ª e 7ª elevadas, traz o Im6, o Im(7M) e o IV7. Na prática, o campo menor mistura as três escalas: Im7 ou Im6, IIm7(b5), bIII7M, IVm7, V7, bVI7M e VII°. O IVm7 e o IIm7(b5) formam a subdominante menor, de som mais escuro."
      ],
      "points": [
        "Lá menor natural: Lá Si Dó Ré Mi Fá Sol. Harmônica: troca Sol por Sol♯. Melódica: Fá♯ e Sol♯.",
        "O V7 e o VII° vêm da menor harmônica e resolvem no Im pela sensível.",
        "Tônica: Im e bIII7M. Subdominante: IIm7(b5), IVm7 e bVI7M. Dominante: V7 e VII°.",
        "Tom relativo: Lá menor e Dó maior têm a mesma armadura e as mesmas notas na escala natural."
      ],
      "example": "No violão, em Lá menor, toque Am, Dm, E7 e Am. No E7, o Sol♯ está na 3ª corda casa 1; ao mudar para Am, ele sobe meio tom para o Lá da 3ª corda casa 2."
    },
    "h-emprestimo": {
      "text": [
        "Empréstimo modal é usar, num tom maior, acordes que pertencem ao tom menor de mesma tônica, ou a outro modo dessa tônica. Em Dó maior, você pode pegar acordes de Dó menor, como Fm7, Ab7M, Bb7 e Dm7(b5). A tônica continua sendo Dó; só muda a cor.",
        "O efeito vem das notas abaixadas, sobretudo a 6ª menor (Lá♭) e a 7ª menor (Si♭). O mais usado é o IVm, que soa melancólico antes de voltar ao I. O bVI7M e o bVII7 também levam ao I sem passar pelo V7. Esses acordes têm função de subdominante menor."
      ],
      "points": [
        "Fonte principal: o modo menor da mesma tônica. Em Dó: Cm7, Dm7(b5), Eb7M, Fm7, Gm7, Ab7M, Bb7.",
        "Mais usados: IVm7 ou IVm6, IIm7(b5), bVI7M e bVII7, todos de subdominante menor.",
        "Na análise, o b antes do grau indica a fundamental abaixada: bIII7M, bVI7M, bVII7.",
        "O bVII7 não é dominante: soaria como V7 de Mi♭, mas aqui resolve no I.",
        "Outros modos da mesma tônica também emprestam acordes, como o bII7M do frígio."
      ],
      "example": "No violão, toque C, F, Fm e C. Na pestana de F na casa 1, a 3ª corda presa na casa 2 é o Lá; solte esse dedo, deixando a pestana fazer Lá♭, e o F vira Fm."
    },
    "h-secundarias": {
      "text": [
        "Qualquer acorde maior ou menor do campo pode ser preparado pelo seu próprio dominante, chamado dominante secundário. Em Dó maior, o Dm7 pode vir precedido de A7, que é o V7 de Ré. O A7 traz um Dó♯, nota de fora da escala, que funciona como sensível passageira de Ré.",
        "Na cifra analítica, escreve-se V7/II, ou se desenha uma seta do dominante até o acorde onde ele resolve. O dominante secundário também pode vir precedido do seu II cadencial: Em7(b5) A7 Dm7. O par II-V é marcado com um colchete. Quando um dominante resolve em outro dominante, como em E7 A7 D7 G7 C7M, eles são chamados de dominantes estendidos."
      ],
      "points": [
        "Em Dó maior: A7 = V7/II, B7 = V7/III, C7 = V7/IV, D7 = V7/V, E7 = V7/VI.",
        "O VIIm7(b5) não recebe dominante secundário, porque, com a 5ª diminuta, não serve de tônica momentânea.",
        "Seta contínua: dominante resolvendo. Colchete: par II-V. Seta tracejada: SubV7 resolvendo.",
        "II cadencial: IIm7 antes de alvo maior e IIm7(b5) antes de alvo menor.",
        "Tonicizar um acorde por um instante não muda o tom da música."
      ],
      "example": "No violão, toque C7M, A7 (x02020), Dm (xx0231), G7 e C7M. Do A7 para o Dm, o Dó♯ da 2ª corda casa 2 sobe para o Ré na casa 3."
    },
    "h-diminutos": {
      "text": [
        "O acorde diminuto empilha 3ªs menores e divide a 8ª em partes iguais. Na harmonia funcional ele aparece de três jeitos. Ascendente: a fundamental fica meio tom abaixo do alvo, como C#° indo para Dm7; ele equivale a um A7(b9) sem fundamental. Descendente: fica meio tom acima, como Eb° descendo para Dm7. Auxiliar: tem a mesma fundamental do acorde que enfeita, como C° entre dois C7M.",
        "O SubV7 é o dominante colocado a um trítono do V7. Db7 substitui G7 porque os dois têm o mesmo trítono, Fá e Dó♭ (igual a Si). Ele resolve com o baixo descendo meio tom: Db7 para C7M."
      ],
      "points": [
        "Diminuto ascendente: meio tom abaixo do alvo; funciona como V7(b9) do alvo sem a fundamental.",
        "Diminuto descendente: meio tom acima do alvo, quase sempre como acorde de passagem.",
        "Diminuto auxiliar: mesma fundamental do acorde vizinho, saindo dele e voltando a ele.",
        "SubV7: a um trítono do V7, mesmo trítono, resolve descendo meio tom. Eb7 vai a Dm7; Ab7 vai a G7.",
        "Nem todo acorde 7 é dominante: o bVII7 de empréstimo e o IV7 do blues não resolvem uma 5ª abaixo."
      ],
      "example": "No violão, toque C7M (x32000), C#° (xx2323) e Dm7 (xx0211). No C#°, as notas Mi, Sol, Si♭ e Dó♯ são o A7(b9) sem o Lá, e o Dó♯ é a sensível do Ré, fundamental do Dm7, que soa na 4ª corda solta."
    },
    "h-modulacao": {
      "text": [
        "Modular é mudar o centro tonal. O jeito mais suave é usar um acorde comum, também chamado pivô: um acorde que pertence aos dois tons e serve de ponte. Am7 é o VIm7 de Dó maior e o IIm7 de Sol maior. Em C7M Am7 D7 G7M, o Am7 chega como VI e sai como II do novo tom.",
        "Tons vizinhos têm armaduras que diferem em no máximo um acidente, por isso dividem muitos acordes e modulam com facilidade. Os vizinhos de Dó maior são o relativo Lá menor, o tom da dominante (Sol maior) e o da subdominante (Fá maior), mais os relativos desses dois: Mi menor e Ré menor."
      ],
      "points": [
        "Acorde pivô: pertence aos dois tons e muda de função na passagem de um para o outro.",
        "Vizinhos de Dó maior: Lá menor, Sol maior, Mi menor, Fá maior e Ré menor.",
        "O novo tom só se firma com uma cadência nele, em geral II-V-I.",
        "Modulação direta: o novo tom começa sem pivô, o que é comum entre partes da música.",
        "Dominante secundário só toniciza de passagem; na modulação o novo centro permanece."
      ],
      "example": "No violão, toque C, Am, D7 (xx0212) e G, e continue em Sol maior. No D7, o Fá♯ da 1ª corda casa 2 é a nota nova que anuncia o tom de Sol."
    },
    "h-modal": {
      "text": [
        "Na harmonia modal, o centro não se firma pelo V7 resolvendo na tônica, mas pela insistência no acorde do modo e pela sua nota característica. Essa é a nota que distingue o modo do maior ou do menor natural: a 6ª maior no dórico, a 2ª menor no frígio, a 4ª aumentada no lídio, a 7ª menor no mixolídio.",
        "Para o modo soar, os acordes que contêm a nota característica ganham destaque. Evite o trítono resolvendo como dominante, pois ele puxa o ouvido de volta para o tonal. Em Ré dórico, alternar Dm7 e a tríade de G funciona: o G traz o Si, a 6ª maior de Ré, sem o Fá que formaria o trítono."
      ],
      "points": [
        "Jônio: maior. Dórico: menor com 6ª maior. Frígio: menor com 2ª menor. Lídio: maior com 4ª aumentada.",
        "Mixolídio: maior com 7ª menor. Eólio: menor natural. Lócrio: 2ª menor e 5ª diminuta, raro como centro.",
        "A partir de cada grau de Dó maior: Ré dórico, Mi frígio, Fá lídio, Sol mixolídio, Lá eólio, Si lócrio.",
        "Firme a tônica com nota pedal ou com dois acordes alternados, destacando a nota característica.",
        "Um V7 resolvendo na tônica soa tonal e apaga a cor do modo."
      ],
      "example": "No baixo, sustente um pedal de Ré na 2ª corda solta enquanto o violão alterna Dm7 (xx0211) e G (320003). Ouça o Si da 2ª corda solta do violão colorindo o Ré menor."
    },
    "h-escalas-acorde": {
      "text": [
        "Cada acorde de uma progressão sugere uma escala para improvisar, a escala de acorde. No campo maior, ela vem do modo do próprio grau: o IIm7 pede dórico, o V7 pede mixolídio, o I7M pede jônio. As notas dessa escala são de três tipos: notas do acorde, tensões disponíveis e notas evitadas.",
        "Nota evitada é a que fica meio tom acima de uma nota do acorde e choca se você parar nela, como o Fá sobre C7M. As tensões, que são 9ª, 11ª e 13ª, colorem sem brigar. As pentatônicas, sem semitons, são um bom começo: a de Dó maior soa bem sobre C7M e Am7."
      ],
      "points": [
        "I7M jônio, IIm7 dórico, IIIm7 frígio, IV7M lídio, V7 mixolídio, VIm7 eólio, VIIm7(b5) lócrio.",
        "Nota evitada: meio tom acima de uma nota do acorde. Use de passagem, sem repousar nela.",
        "Dominante que resolve em acorde menor pede mixolídio com 9ª menor e 13ª menor.",
        "Pentatônica maior: 1, 2, 3, 5, 6. Pentatônica menor: 1, b3, 4, 5, b7.",
        "Lá menor pentatônica e Dó maior pentatônica têm as mesmas cinco notas."
      ],
      "example": "No violão, sobre G7, toque Sol mixolídio a partir da 6ª corda casa 3 e mire nos tempos fortes o Si (5ª corda casa 2) e o Fá (4ª corda casa 3), as notas do trítono."
    },
    "r-valores": {
      "text": [
        "As figuras indicam duração relativa. Partindo da semibreve, cada figura vale metade da anterior: mínima, semínima, colcheia, semicolcheia, fusa e semifusa. Cada figura tem uma pausa de mesmo valor, que mede o silêncio.",
        "O ponto de aumento soma à figura metade do seu valor: a semínima pontuada vale uma semínima mais uma colcheia. Um segundo ponto soma metade do valor do primeiro. A ligadura de valor une duas notas de mesma altura num som só, somando as durações, e permite um som atravessar a barra de compasso. Quando a ligadura une notas diferentes, ela indica legato."
      ],
      "points": [
        "1 semibreve = 2 mínimas = 4 semínimas = 8 colcheias = 16 semicolcheias.",
        "Ponto de aumento: soma metade do valor. Mínima pontuada = 3 semínimas.",
        "Duplo ponto: semínima com dois pontos = semínima + colcheia + semicolcheia.",
        "Ligadura de valor: mesma nota, durações somadas, só o primeiro som é atacado.",
        "Ligadura entre notas diferentes: legato, tocar sem separar os sons."
      ],
      "example": "No baixo, em 4/4, toque o Lá da 3ª corda solta em mínima pontuada, contando 1, 2, 3, e abafe no 4. Depois ligue uma semínima no tempo 4 à primeira nota do compasso seguinte e deixe o som atravessar a barra."
    },
    "r-compasso": {
      "text": [
        "O compasso agrupa os tempos e vem indicado por uma fração no início. No compasso simples, cada tempo se divide em duas partes e a unidade de tempo é uma figura sem ponto: em 2/4, 3/4 e 4/4, o tempo é a semínima. No composto, cada tempo se divide em três e a unidade de tempo é pontuada: 6/8 tem dois tempos de semínima pontuada, cada um com três colcheias.",
        "Compassos correspondentes têm o mesmo número de tempos, um simples e outro composto: 2/4 e 6/8, 3/4 e 9/8, 4/4 e 12/8."
      ],
      "points": [
        "Simples: tempo dividido em 2, unidade sem ponto. Composto: tempo dividido em 3, unidade pontuada.",
        "Binário, ternário e quaternário: 2, 3 ou 4 tempos, tanto no simples quanto no composto.",
        "No composto, o numerador conta divisões, não tempos: 6/8 tem seis colcheias e dois tempos.",
        "Do simples para o correspondente composto: numerador vezes 3, denominador vezes 2.",
        "3/4 e 6/8 têm seis colcheias, mas 3/4 tem três tempos e 6/8 tem dois."
      ],
      "example": "No violão, toque seis colcheias em Em acentuando a 1ª e a 4ª (6/8) e depois a 1ª, a 3ª e a 5ª (3/4). As notas são as mesmas; o pulso muda."
    },
    "r-metrica": {
      "text": [
        "Métrica é a organização dos tempos em fortes e fracos. No binário, o 1º tempo é forte e o 2º fraco. No ternário, forte, fraco, fraco. No quaternário, forte, fraco, meio-forte, fraco. A mesma lógica vale dentro de cada tempo: a primeira parte é mais forte que as seguintes.",
        "Síncope é um som que começa num tempo ou parte fraca e se prolonga sobre o tempo ou parte forte seguinte, deslocando o acento. Contratempo é um som atacado na parte fraca, com pausa na parte forte. A diferença: a síncope sustenta o som sobre o forte; o contratempo deixa o forte em silêncio."
      ],
      "points": [
        "Binário: forte, fraco. Ternário: forte, fraco, fraco. Quaternário: forte, fraco, meio-forte, fraco.",
        "Síncope: ataque no fraco, prolongado sobre o forte seguinte por ligadura ou por figura mais longa.",
        "Contratempo: pausa no tempo ou parte forte e som na parte fraca.",
        "Semicolcheia, colcheia, semicolcheia num só tempo é a síncope típica do samba e do choro.",
        "Conte o tempo forte mesmo quando ele está em silêncio ou ligado."
      ],
      "example": "No baixo, em 2/4, toque o Ré da 2ª corda solta em semicolcheia, colcheia, semicolcheia no 1º tempo e duas colcheias no 2º, contando 1 e 2 e. A colcheia do meio é a síncope."
    },
    "r-quialteras": {
      "text": [
        "Quiáltera é um grupo de notas que divide um valor num número de partes diferente do normal. A mais comum é a tercina: três colcheias no tempo de duas, marcadas com um 3. Ela leva a divisão ternária, própria do composto, para dentro de um compasso simples. O caminho inverso é a duína: duas notas no tempo de três, num compasso composto.",
        "Também existem grupos de cinco, seis ou sete notas. A regra é sempre a mesma: o grupo ocupa a duração indicada, com as notas iguais entre si."
      ],
      "points": [
        "Tercina de colcheias: três colcheias no tempo de uma semínima.",
        "Tercina de semínimas: três semínimas no tempo de uma mínima.",
        "Duína: 2 no lugar de 3. Quartina: 4 no lugar de 3. Ambas em compasso composto.",
        "Quintina e sextina: 5 ou 6 notas no lugar de 4.",
        "O número, às vezes com um colchete, marca o grupo; dentro dele pode haver pausas e ligaduras."
      ],
      "example": "No violão, em 4/4 com o acorde Em, toque uma tercina de semínimas nos tempos 1 e 2: três batidas iguais em dois tempos. Só a primeira cai junto com o pulso."
    },
    "r-andamento": {
      "text": [
        "Andamento é a velocidade do pulso. Pode vir em número de metrônomo, como semínima = 90, ou em termos italianos, do Largo, bem lento, ao Presto, muito rápido. Accelerando acelera aos poucos, ritardando e rallentando desaceleram, e a tempo volta ao andamento anterior.",
        "A teoria alemã olha os acentos pela soma de compassos. Compasso simples é o que tem um só tempo forte: o binário e o ternário. Compasso composto é a junção de simples: 4/4 é 2/4 mais 2/4, e 6/8 é 3/8 mais 3/8. Por isso o começo da segunda metade é meio-forte, mais fraco que o primeiro tempo e mais forte que os outros."
      ],
      "points": [
        "Do mais lento ao mais rápido: Largo, Lento, Adagio, Andante, Moderato, Allegro, Presto.",
        "Accelerando: acelera. Ritardando ou rallentando: desacelera. A tempo: volta ao andamento anterior.",
        "Teoria alemã: simples tem um acento forte; composto soma simples e ganha um meio-forte.",
        "Na classificação usual, simples e composto se distinguem pela divisão do tempo em 2 ou em 3.",
        "Pela teoria alemã, 4/4 é composto (2/4 + 2/4), embora divida o tempo em 2."
      ],
      "example": "No baixo, toque o Mi da 4ª corda solta em colcheias de 6/8, com metrônomo a 60 na semínima pontuada: acento forte na 1ª colcheia e meio-forte na 4ª."
    },
    "r-dinamica": {
      "text": [
        "Dinâmica é a intensidade do som. Os sinais vêm do italiano: pp (pianissimo), p (piano), mp (mezzo piano), mf (mezzo forte), f (forte) e ff (fortissimo). As mudanças graduais usam crescendo e diminuendo, escritos por extenso ou com os sinais em forma de cunha. Sforzando (sfz) marca um ataque forte e súbito numa nota.",
        "Termos de expressão indicam o caráter, como dolce (suave), maestoso (majestoso) e espressivo. As abreviaturas poupam escrita: ritornelo repete um trecho, D.C. volta ao início, D.S. volta ao sinal, Fine marca o fim e Coda é o trecho final para onde se salta."
      ],
      "points": [
        "Do mais fraco ao mais forte: pp, p, mp, mf, f, ff.",
        "Crescendo: aumenta aos poucos. Diminuendo ou decrescendo: diminui aos poucos.",
        "Staccato (ponto sobre a nota) encurta o som; fermata prolonga à vontade do intérprete.",
        "D.C.: volta ao início. D.S.: volta ao sinal. Fine: termina. Coda: salta para o final.",
        "Ritornelo: barras com dois pontos repetem o trecho que fica entre elas."
      ],
      "example": "Na flauta, toque a escala de Sol maior subindo em crescendo de p até f e descendo em diminuendo. Cuide da afinação: a flauta tende a subir no forte e a cair no piano."
    },
    "r-leitura": {
      "text": [
        "Ler de forma contínua é olhar à frente do que você está tocando. Leia por grupos: intervalos, contornos e células rítmicas inteiras, não nota por nota. Antes de começar, confira clave, armadura, compasso e andamento, e procure acidentes e trechos repetidos.",
        "Use notas de referência. Na clave de Sol: Sol na 2ª linha, Dó central na linha suplementar abaixo. Na clave de Fá: Fá na 4ª linha, Dó no 2º espaço. Daí em diante, conte por intervalos: linha para o espaço vizinho é uma 2ª, linha para a linha seguinte é uma 3ª."
      ],
      "points": [
        "Clave de Sol, espaços de baixo para cima: Fá, Lá, Dó, Mi.",
        "Clave de Fá, espaços de baixo para cima: Lá, Dó, Mi, Sol.",
        "Linha para linha seguinte, ou espaço para espaço seguinte: 3ª. Linha para espaço vizinho: 2ª.",
        "Os acidentes da armadura valem para todas as oitavas daquela nota.",
        "Mantenha o pulso mesmo errando: seguir em frente vale mais que parar para corrigir."
      ],
      "example": "No baixo, a 3ª corda solta (Lá) é escrita no 1º espaço da clave de Fá e a 2ª corda solta (Ré) na 3ª linha. No violão, a 2ª corda solta (Si) é escrita na 3ª linha da clave de Sol."
    },
    "o-altura": {
      "text": [
        "Altura é o quanto um som é grave ou agudo. Antes de medir distâncias exatas, o ouvido precisa responder a uma pergunta simples: a nota seguinte subiu, desceu ou ficou igual? Essa sequência de direções forma o contorno da melodia, como o desenho de uma linha no papel.",
        "Ouça cada nota em relação à anterior, não sozinha. Se ficar em dúvida, imagine a nota anterior de novo e compare. Passos pequenos soam como continuação suave; saltos grandes chamam atenção. Nos graves o timbre muda e pode confundir, então foque na sensação de subir ou descer, não no volume."
      ],
      "points": [
        "Contorno é a direção de cada nota: sobe, desce ou repete.",
        "Compare sempre com a nota anterior, não com a primeira da frase.",
        "Grau conjunto é um passo de 2ª; salto é qualquer intervalo maior que isso.",
        "Volume e timbre não mudam a altura: uma nota forte não é mais aguda."
      ],
      "example": "No violão, toque na 1ª corda as casas 0, 3, 5, 3 e 7 e anote o contorno com setas: sobe, sobe, desce, sobe. Depois invente uma sequência de olhos fechados e tente desenhar as setas antes de olhar a mão."
    },
    "o-int-1": {
      "text": [
        "Estes três intervalos formam a base do acorde maior, por isso são os primeiros a fixar. A 3ª maior soa luminosa e aberta; é a nota que dá ao acorde maior seu caráter. A 5ª justa soa firme e oca, sem cor de maior nem de menor, como um pilar. A 8ª justa é a mesma nota mais aguda: as duas se fundem tanto que parecem uma só.",
        "Para separar 5ª de 8ª, pergunte se a segunda nota parece outra nota ou a mesma. Na 8ª você sente chegar ao mesmo lugar; na 5ª ainda falta um pedaço do caminho. A 3ª maior é bem mais curta e tem cor própria."
      ],
      "points": [
        "3ª maior: 4 semitons. Som claro, define o acorde maior.",
        "5ª justa: 7 semitons. Som firme e oco, sem cor de maior ou menor.",
        "8ª justa: 12 semitons. A mesma nota mais aguda, fusão quase total.",
        "A partir de Dó: Mi é a 3ª maior, Sol a 5ª justa e o Dó agudo a 8ª."
      ],
      "example": "No violão, toque o Lá da 5ª corda solta e, na mesma corda, a casa 4 (Dó♯, 3ª maior), a casa 7 (Mi, 5ª justa) e a casa 12 (Lá, 8ª), voltando sempre ao Lá solto entre um intervalo e outro."
    },
    "o-int-2": {
      "text": [
        "A 2ª maior é um passo de escala: soa como andar, a melodia simplesmente segue em frente. A 3ª menor é um pouco maior e tem cor escura, melancólica; é a nota que define o acorde menor. A 4ª justa soa firme e aberta, com sensação de chamado, como se a nota de cima fosse um ponto de chegada.",
        "A dificuldade está em separar 3ª menor de 3ª maior e 4ª de 5ª. A 3ª menor é um semitom mais curta e mais sombria que a maior. Subindo, a 4ª justa costuma fazer a nota de cima soar como tônica; a 5ª justa subindo faz a nota de baixo soar como tônica."
      ],
      "points": [
        "2ª maior: 2 semitons. Um passo de escala, som de caminhar.",
        "3ª menor: 3 semitons. Cor escura, define o acorde menor.",
        "4ª justa: 5 semitons. Som firme; subindo, a nota de cima soa como chegada.",
        "4ª e 5ª se completam: somadas dão uma 8ª."
      ],
      "example": "Na 3ª corda do violão, toque a corda solta (Sol) e depois as casas 2 (Lá, 2ª maior), 3 (Si♭, 3ª menor) e 5 (Dó, 4ª justa). Em seguida alterne as casas 3 e 4 para comparar a 3ª menor com a 3ª maior (Si)."
    },
    "o-int-3": {
      "text": [
        "Com todos os intervalos em jogo, organize por família. Os justos (4ª, 5ª e 8ª) soam estáveis e ocos. As 3ªs e 6ªs são consonantes e cheias de cor: as maiores claras, as menores escuras. As 2ªs e 7ªs são dissonantes: a 2ª menor é um atrito colado, e a 7ª maior quase chega à 8ª, como se faltasse um passo. O trítono divide a 8ª ao meio e soa suspenso, instável.",
        "Descendo, o mesmo intervalo parece outro, então treine as duas direções separadamente. Nos saltos grandes, use a 8ª como régua: a 7ª menor é a 8ª menos um tom, a 6ª maior é a 8ª menos uma 3ª menor."
      ],
      "points": [
        "Justos (4ª, 5ª, 8ª): estáveis. 3ªs e 6ªs: consonantes e coloridas. 2ªs e 7ªs: dissonantes.",
        "Trítono: 6 semitons, metade da 8ª. É a 4ª aumentada ou a 5ª diminuta.",
        "7ª maior: um semitom abaixo da 8ª; soa como quase chegar.",
        "Intervalo e inversão somam 9: 3ª vira 6ª, 2ª vira 7ª, 4ª vira 5ª.",
        "Na inversão, maior vira menor, aumentado vira diminuto e justo continua justo."
      ],
      "example": "No baixo, a partir do Lá solto da 3ª corda, suba casa por casa até a 12ª nomeando cada intervalo. Depois faça o caminho inverso: toque o Lá da casa 12 e, logo em seguida, cada nota abaixo dele."
    },
    "o-int-harm": {
      "text": [
        "Quando as duas notas soam juntas, você não ouve movimento, ouve uma cor única. O ouvido julga primeiro o grau de fusão: 8ª e 5ª se misturam quase totalmente e soam vazias; 3ªs e 6ªs soam doces e cheias; 2ªs e 7ªs se chocam e criam atrito, uma ondulação rápida no som. O trítono soa tenso e ambíguo.",
        "Classifique antes de nomear: vazio, doce ou áspero? Isso já corta as opções pela metade. Depois separe as notas na imaginação: ouça a de baixo, procure a de cima e meça como se fosse um intervalo melódico."
      ],
      "points": [
        "Consonâncias perfeitas: uníssono, 5ª e 8ª. Som vazio e fundido.",
        "Consonâncias imperfeitas: 3ªs e 6ªs. Som doce e cheio.",
        "Dissonâncias: 2ªs, 7ªs e trítono. Atrito e vontade de resolver.",
        "A 4ª justa soa aberta, mas sobre o baixo a harmonia clássica a trata como dissonância.",
        "Classifique primeiro (vazio, doce ou áspero), depois nomeie."
      ],
      "example": "No violão, toque juntas a 5ª corda solta (Lá) e a 4ª corda nas casas 0 (Ré, 4ª justa), 1 (Ré♯, trítono), 2 (Mi, 5ª justa), 4 (Fá♯, 6ª maior) e 6 (Sol♯, 7ª maior). Diga se cada par soa vazio, doce ou áspero antes de olhar a casa."
    },
    "o-acordes-1": {
      "text": [
        "Acorde maior e acorde menor têm a mesma fundamental e a mesma 5ª justa. Só muda a 3ª: no maior ela fica 4 semitons acima da fundamental, no menor fica 3. Esse único semitom troca o caráter inteiro: o maior soa claro e resolvido; o menor soa mais escuro e introspectivo.",
        "Não confie só em alegre ou triste, porque andamento e ritmo enganam. Ouça a nota do meio do acorde e compare com a fundamental. Na dúvida, imagine as duas versões sobre o mesmo baixo e veja qual combina com o que soou."
      ],
      "points": [
        "Maior: fundamental, 3ª maior e 5ª justa. C = Dó, Mi, Sol.",
        "Menor: fundamental, 3ª menor e 5ª justa. Cm = Dó, Mi♭, Sol.",
        "A diferença entre os dois é um semitom na 3ª.",
        "Andamento rápido pode disfarçar um acorde menor; ouça a 3ª, não o clima."
      ],
      "example": "No violão, toque E (casa 2 nas 5ª e 4ª cordas, casa 1 na 3ª corda) e depois Em, soltando a 3ª corda. Só essa nota muda, de Sol♯ para Sol: alterne os dois acordes ouvindo a troca."
    },
    "o-acordes-2": {
      "text": [
        "As quatro tríades nascem do empilhamento de duas 3ªs. Maior: 3ª maior e depois 3ª menor. Menor: 3ª menor e depois 3ª maior. Diminuta: duas 3ªs menores, o que encolhe a 5ª. Aumentada: duas 3ªs maiores, o que estica a 5ª.",
        "A maior e a menor soam estáveis, uma clara e outra escura. A diminuta soa apertada e tensa, querendo se mover; no tom maior ela aparece no VII grau e puxa para a tônica. A aumentada soa expandida e misteriosa, como uma pergunta sem resposta. Primeiro decida se o acorde repousa ou não; depois, se é fechado e escuro ou aberto e brilhante."
      ],
      "points": [
        "Maior e menor têm 5ª justa; a diferença está na 3ª.",
        "Diminuta: duas 3ªs menores, 5ª diminuta. Exemplo: Si, Ré, Fá.",
        "Aumentada: duas 3ªs maiores, 5ª aumentada. Exemplo: Dó, Mi, Sol♯.",
        "Diminuta soa tensa e fechada; aumentada soa aberta e suspensa."
      ],
      "example": "Na 5ª corda do violão, a partir do Lá solto, toque arpejado as casas 0-4-7 (maior), 0-3-7 (menor), 0-3-6 (diminuta) e 0-4-8 (aumentada). Repita várias vezes e preste atenção na última nota de cada arpejo."
    },
    "o-tetrades": {
      "text": [
        "A tétrade é a tríade com uma 7ª em cima, e essa 7ª muda muito a cor. No 7M, a 7ª maior fica um semitom abaixo da 8ª: soa suave e sonhador. No 7, tríade maior com 7ª menor, há um trítono entre a 3ª e a 7ª, e o acorde soa tenso, pedindo resolução. O m7 é escuro, macio e estável. O m7(b5) é sombrio e instável.",
        "Para separar, decida primeiro se a base é maior ou menor. Se for maior, pergunte se ele repousa (7M) ou empurra (7). Se for menor, ouça se a 5ª está firme (m7) ou encolhida (m7(b5))."
      ],
      "points": [
        "7M: tríade maior e 7ª maior. C7M = Dó, Mi, Sol, Si.",
        "7: tríade maior e 7ª menor. C7 = Dó, Mi, Sol, Si♭. Tenso, quer resolver.",
        "m7: tríade menor e 7ª menor. Cm7 = Dó, Mi♭, Sol, Si♭.",
        "m7(b5): tríade diminuta e 7ª menor. Cm7(b5) = Dó, Mi♭, Sol♭, Si♭.",
        "No tom maior: I7M e IV7M, IIm7, IIIm7 e VIm7, V7, VIIm7(b5)."
      ],
      "example": "Sobre o Lá solto da 5ª corda, toque A7M (casas 2, 1, 2, 0 nas cordas 4, 3, 2 e 1), A7 (2, 0, 2, 0), Am7 (2, 0, 1, 0) e Am7(b5) (1, 0, 1, sem a 1ª corda). Ouça a 3ª, a 5ª e a 7ª mudando entre eles."
    },
    "o-inversoes": {
      "text": [
        "Uma tríade pode ter qualquer uma das suas notas no baixo. Com a fundamental embaixo, está em estado fundamental: soa firme e assentada. Com a 3ª no baixo, é a 1ª inversão: mais leve, menos conclusiva, boa para passagens. Com a 5ª no baixo, é a 2ª inversão: soa instável, como se o acorde flutuasse à espera de outro.",
        "A estratégia é ignorar o resto e ouvir só a nota mais grave. Pergunte: essa nota é o nome do acorde? Se não for, ela é a 3ª ou a 5ª dele? Na cifra, a inversão aparece com barra: C/E é Dó maior com Mi no baixo."
      ],
      "points": [
        "Estado fundamental: fundamental no baixo. Som firme.",
        "1ª inversão: 3ª no baixo, como C/E. Som leve, ótimo para linhas de baixo que andam por grau.",
        "2ª inversão: 5ª no baixo, como C/G. Som instável, comum logo antes do acorde de V grau.",
        "As notas de cima podem mudar de ordem; só o baixo define a inversão."
      ],
      "example": "No violão, toque C com o Dó da 5ª corda, casa 3, no baixo. Depois toque também a 6ª corda solta (C/E) e, em seguida, a 6ª corda na casa 3 (C/G), mantendo o resto do acorde. Ouça o peso mudar."
    },
    "o-escalas-1": {
      "text": [
        "A escala maior segue a fórmula tom, tom, semitom, tom, tom, tom, semitom. A menor natural segue tom, semitom, tom, tom, semitom, tom, tom. Partindo da mesma tônica, a menor tem a 3ª, a 6ª e a 7ª abaixadas em relação à maior.",
        "A nota decisiva é a 3ª. Os três primeiros sons da escala já dizem tudo: se o terceiro soa claro, é maior; se soa escuro, é menor. Outra pista está no topo: na maior, a 7ª fica um semitom abaixo da tônica e puxa para ela; na menor natural, fica um tom abaixo e a chegada é mais suave."
      ],
      "points": [
        "Maior: T T S T T T S.",
        "Menor natural: T S T T S T T.",
        "Dó maior: Dó Ré Mi Fá Sol Lá Si. Dó menor: Dó Ré Mi♭ Fá Sol Lá♭ Si♭.",
        "Ouça a 3ª nota: ela decide entre maior e menor."
      ],
      "example": "Na flauta, toque Sol maior (com Fá♯) e logo depois Sol menor natural (com Si♭, Mi♭ e Fá natural), subindo e descendo. Compare o terceiro som e o último passo antes da tônica."
    },
    "o-escalas-2": {
      "text": [
        "A escala menor tem três formas. A natural não tem sensível: a 7ª fica um tom abaixo da tônica e o final é suave. A harmônica eleva a 7ª em um semitom e cria a sensível; entre a 6ª menor e essa 7ª surge uma 2ª aumentada, um salto de um tom e meio com sabor exótico. A melódica eleva a 6ª e a 7ª na subida, deixando o final igual ao da escala maior; tradicionalmente, desce como a natural.",
        "Para reconhecer, foque no topo. Salto estranho entre 6ª e 7ª: harmônica. Começo escuro e final brilhante: melódica. Nenhuma sensível: natural. Começo claro: maior."
      ],
      "points": [
        "Lá menor natural: Lá Si Dó Ré Mi Fá Sol.",
        "Lá menor harmônica: Sol♯ no lugar de Sol. 2ª aumentada entre Fá e Sol♯.",
        "Lá menor melódica: Fá♯ e Sol♯ na subida; desce como a natural.",
        "Todas as menores têm 3ª menor; a diferença está na 6ª e na 7ª."
      ],
      "example": "No baixo, toque Mi menor a partir da 4ª corda solta nas três formas: natural (com Dó e Ré), harmônica (com Dó e Ré♯) e melódica (com Dó♯ e Ré♯ na subida). Repare no salto de Dó para Ré♯ na harmônica."
    },
    "o-modos": {
      "text": [
        "Cada modo tem uma nota característica que o separa da escala maior ou da menor natural. O dórico é menor com 6ª maior: escuro, mas com um brilho que o deixa menos triste. O frígio é menor com 2ª menor: o semitom logo acima da tônica soa tenso e exótico. O lídio é maior com 4ª aumentada: luminoso, flutuante. O mixolídio é maior com 7ª menor: alegre, mas sem sensível, com jeito de rock, blues e baião.",
        "Para reconhecer, decida primeiro se a 3ª é maior ou menor. Depois procure a nota característica: no menor, a 2ª ou a 6ª; no maior, a 4ª ou a 7ª."
      ],
      "points": [
        "Dórico: menor natural com 6ª maior. Ré dórico: Ré Mi Fá Sol Lá Si Dó.",
        "Frígio: menor natural com 2ª menor. Mi frígio: Mi Fá Sol Lá Si Dó Ré.",
        "Lídio: maior com 4ª aumentada. Fá lídio: Fá Sol Lá Si Dó Ré Mi.",
        "Mixolídio: maior com 7ª menor. Sol mixolídio: Sol Lá Si Dó Ré Mi Fá.",
        "O modo só aparece com a tônica fixa: use um bordão ou um baixo parado."
      ],
      "example": "No violão, deixe a 5ª corda solta (Lá) soando e toque nas cordas agudas Lá menor natural (com Fá) e depois Lá dórico (com Fá♯). Em seguida compare Lá maior (com Sol♯) e Lá mixolídio (com Sol)."
    },
    "o-graus-1": {
      "text": [
        "Ouvir um grau é ouvir a função da nota dentro do tom, não a nota isolada. Por isso, antes de julgar, fixe a tônica com o acorde ou a cadência que define o tom. A tônica soa como casa, repouso total. A 5ª também é estável, mas soa aberta, como um patamar, não como fim. A 3ª é estável e colorida: carrega o caráter maior ou menor do tom.",
        "Depois de ouvir a nota, imagine a tônica e caminhe até ela pela escala. Se não há caminho, era a tônica. Se a nota parece parte do acorde de tônica mas não é o chão, decida entre a cor (3ª) e a firmeza oca (5ª)."
      ],
      "points": [
        "1: repouso total, sensação de casa.",
        "3: estável e colorida; define se o tom é maior ou menor.",
        "5: estável e firme, mas aberta; soa como patamar.",
        "Juntos formam o acorde de tônica. Em Dó maior: Dó, Mi, Sol.",
        "Fixe a tônica antes de julgar qualquer nota."
      ],
      "example": "No violão, toque um acorde de G e depois, só na 1ª corda, uma destas notas: Sol (casa 3), Si (casa 7) ou Ré (casa 10). Ouça cada uma contra o eco do acorde e diga se soa como casa, cor ou patamar."
    },
    "o-graus-2": {
      "text": [
        "Cada grau da escala maior tem um peso próprio. 1, 3 e 5 são estáveis; os outros pedem movimento. A 7ª, chamada sensível, fica um semitom abaixo da tônica e puxa forte para ela. A 4ª tende a descer para a 3ª. A 2ª soa leve, de passagem, e tende à tônica ou à 3ª. A 6ª soa suave, um pouco melancólica, e tende a descer para a 5ª.",
        "A estratégia principal é resolver a nota na imaginação: depois de ouvi-la, imagine a escala caminhando até a tônica e conte os degraus. Se a nota resolve subindo um semitom, era a 7ª. Se desce um semitom até a 3ª, era a 4ª."
      ],
      "points": [
        "Estáveis: 1, 3 e 5. Instáveis: 2, 4, 6 e 7.",
        "7 (sensível): um semitom abaixo da tônica, puxa para cima.",
        "4: um semitom acima da 3ª, tende a descer até ela.",
        "6 tende a descer para a 5ª; 2 tende a ir para a 1ª ou a 3ª.",
        "Conte os degraus até a tônica mais próxima para confirmar."
      ],
      "example": "No baixo, firme o tom de Ré tocando a 2ª corda solta algumas vezes. Depois toque Dó♯ (3ª corda, casa 4), segure a nota e só então resolva no Ré. Faça o mesmo com Sol (2ª corda, casa 5) indo para Fá♯ (casa 4)."
    },
    "o-prog-1": {
      "text": [
        "Numa progressão, cada acorde tem uma função. O I é repouso, o IV afasta e abre espaço, o V cria tensão que pede a volta ao I. O IIm e o VIm são acordes menores que fazem papéis parecidos: o IIm prepara o V, e o VIm soa como um I mais escuro.",
        "Ouça principalmente o baixo. I-V-I vai e volta. I-IV-V-I faz um passeio completo, com o IV abrindo e o V como último degrau. II-V-I começa num menor que cai no V e resolve, encadeamento típico do jazz e da bossa nova. I-VI-IV-V é cíclico: o VIm escurece, o IV abre e o V devolve ao começo."
      ],
      "points": [
        "I: repouso. IV: afastamento. V: tensão que resolve no I.",
        "Em Dó maior: I = C, IIm = Dm, IV = F, V = G, VIm = Am.",
        "No II-V-I, o baixo sobe uma 4ª duas vezes: Ré, Sol, Dó.",
        "I-VIm-IV-V soa como um ciclo que recomeça sem parar."
      ],
      "example": "No violão, em Sol maior, toque G, Em, C, D e volte ao G, ouvindo o baixo de cada acorde. Depois toque Am, D7 e G e compare como o Am prepara o D7."
    },
    "o-prog-2": {
      "text": [
        "Aqui a tarefa é nomear o grau de cada acorde. O caminho mais seguro passa pelo baixo: com os acordes em estado fundamental, a nota mais grave é a fundamental, e o grau do acorde é o grau dessa nota na escala. Fixe a tônica, siga o baixo e conte os degraus.",
        "Use a qualidade como conferência. No tom maior, I, IV e V são maiores; IIm, IIIm e VIm são menores. Se você achou um IV mas o acorde soou menor, provavelmente era o IIm, que tem duas notas em comum com o IV. O mesmo vale para VIm e I, e para IIIm e V."
      ],
      "points": [
        "Siga o baixo: em estado fundamental, ele dá o grau do acorde.",
        "Maiores no tom maior: I, IV e V. Menores: IIm, IIIm e VIm.",
        "Pares parecidos, com duas notas em comum: IV e IIm, I e VIm, V e IIIm.",
        "O V quase sempre leva ao I; use isso para se orientar."
      ],
      "example": "No violão, em Ré maior, toque D, Bm, G, A e D. Depois repita trocando o G por Em e ouça o baixo mudar de Sol para Mi e o acorde passar de maior para menor."
    },
    "o-ditado": {
      "text": [
        "No ditado, você ouve uma frase curta e precisa reconstruí-la. Não tente guardar as quatro notas como sons soltos: guarde primeiro o contorno, depois a primeira nota, depois os intervalos. A primeira nota é a mais difícil; relacione-a com a tônica do tom. A partir dela, cada nota seguinte é um passo ou um salto.",
        "Divida o trabalho em audições. Na primeira, só o desenho: sobe, desce, repete. Na segunda, separe graus conjuntos de saltos. Na terceira, nomeie os saltos e confira se a última nota soa como repouso. Repita a frase na memória antes de escrever."
      ],
      "points": [
        "Ordem: contorno, primeira nota, intervalos.",
        "Relacione a primeira nota com a tônica do tom.",
        "Graus conjuntos são passos de 2ª; meça com atenção só os saltos.",
        "Frases curtas costumam terminar na tônica, na 3ª ou na 5ª: use isso para conferir."
      ],
      "example": "Na flauta, invente uma frase de quatro notas em Ré maior e grave no celular. Espere alguns minutos e tente reconstruí-la só ouvindo a gravação, sem lembrar dos dedos."
    },
    "c-som": {
      "text": [
        "Som é vibração que viaja pelo ar até o ouvido. Quando a vibração é regular, ouvimos uma nota definida; quando é irregular, ouvimos ruído. A música organiza sons no tempo usando três elementos: melodia (notas sucessivas), harmonia (notas simultâneas) e ritmo (a organização das durações).",
        "Todo som musical tem quatro propriedades. Altura é grave ou agudo e depende da frequência, medida em hertz. Duração é quanto tempo o som dura. Intensidade é forte ou fraco e depende da amplitude da vibração. Timbre é a cor do som, que permite distinguir uma flauta de um violão na mesma nota, e vem da mistura de harmônicos que cada instrumento produz."
      ],
      "points": [
        "Propriedades do som: altura (frequência), duração, intensidade (amplitude) e timbre (harmônicos).",
        "Elementos da música: melodia, harmonia e ritmo.",
        "Dobrar a frequência sobe uma 8ª justa; dividir pela metade desce uma 8ª.",
        "A referência de afinação mais usada é o Lá de 440 Hz."
      ],
      "example": "A 5ª corda solta do violão (Lá) vibra a 110 Hz; o harmônico da casa 12 soa 220 Hz, uma 8ª acima. Na flauta, soprando mais forte com o mesmo dedilhado, você também salta para o harmônico uma 8ª acima."
    },
    "c-claves-do": {
      "text": [
        "A clave de Dó tem a forma de um colchete duplo e marca a linha onde fica o Dó central. Ela pode ser colocada na 1ª, 2ª, 3ª ou 4ª linha, e cada posição desloca a leitura de toda a pauta. A ideia é sempre a mesma: escolher a clave que deixa a melodia dentro da pauta, sem muitas linhas suplementares.",
        "Hoje duas posições são comuns. A clave de Dó na 3ª linha é a da viola de orquestra. A de Dó na 4ª linha aparece nas regiões agudas do violoncelo, do fagote e do trombone. As outras, e a clave de Fá na 3ª linha, aparecem em partituras antigas e edições históricas."
      ],
      "points": [
        "A linha que passa pelo centro da clave de Dó é sempre o Dó central.",
        "Dó na 1ª linha: soprano. Na 2ª: meio-soprano. Na 3ª: contralto. Na 4ª: tenor.",
        "Clave de Dó na 3ª linha: viola. Na 4ª linha: violoncelo, fagote e trombone no agudo.",
        "Para ler em qualquer clave, ache a nota fixada pela clave e conte linhas e espaços a partir dela."
      ],
      "example": "Na clave de Dó na 3ª linha, a linha do meio é o Dó central, o mesmo som da casa 1 da 2ª corda do violão. Na flauta, é o Dó mais grave."
    },
    "c-chediak-braco": {
      "text": [
        "No violão, cada intervalo tem um desenho fixo no braço. Como a afinação é quase toda em 4ª justa, a mesma forma serve em qualquer casa: muda a fundamental, o desenho continua igual. Por isso vale aprender os intervalos como formas visuais a partir da fundamental, e não só pelos nomes das notas.",
        "A única exceção é o par 3ª e 2ª cordas, afinadas em 3ª maior (Sol e Si). Toda forma que cruza da 3ª para a 2ª corda precisa avançar uma casa. Os acordes são montados do mesmo jeito: fundamental, 3ª, 5ª e 7ª, cada uma no seu desenho."
      ],
      "points": [
        "Na corda seguinte, mais aguda: mesma casa é 4ª justa; duas casas à frente, 5ª justa; uma casa atrás, 3ª maior; duas atrás, 3ª menor.",
        "Duas cordas acima: mesma casa é 7ª menor; uma casa à frente, 7ª maior; uma casa atrás, 6ª maior.",
        "8ª justa: duas cordas acima e duas casas à frente.",
        "Ao cruzar da 3ª para a 2ª corda, some uma casa a qualquer desenho."
      ],
      "example": "C7M com fundamental na 5ª corda: Dó na casa 3, Sol na 4ª corda casa 5, Si na 3ª corda casa 4 e Mi na 2ª corda casa 5. Desloque o desenho duas casas e ele vira D7M."
    },
    "c-apojatura": {
      "text": [
        "A apojatura é uma nota de enfeite que se apoia na nota principal, geralmente um grau acima ou abaixo dela. Ela é escrita em tamanho pequeno antes da nota principal e cria uma pequena tensão que se resolve logo em seguida.",
        "Há dois tipos principais. A apojatura longa, sem traço, rouba parte do valor da principal: na música clássica, metade de uma nota simples e dois terços de uma pontuada. A apojatura breve, cortada por um traço, é rapidíssima e quase não tira tempo da principal. Também existem apojaturas de duas ou mais notas, tocadas em sequência ou juntas."
      ],
      "points": [
        "Apojatura longa: nota pequena sem traço, ocupa metade da principal, ou dois terços se a principal for pontuada.",
        "Apojatura breve: nota pequena cortada por um traço, tocada muito rápido.",
        "Na música clássica a apojatura cai no tempo; em muita música popular ela antecipa o tempo.",
        "Geralmente é dissonante e resolve por grau conjunto na nota principal."
      ],
      "example": "Na flauta, para uma apojatura breve de Ré sobre Dó, articule só o Ré com a língua e ligue rápido ao Dó mexendo apenas os dedos. No violão, o mesmo efeito sai com um pull-off da casa 3 para a casa 1 da 2ª corda."
    },
    "c-mordente": {
      "text": [
        "O mordente é uma oscilação rápida de três notas: a principal, a vizinha e a principal de novo. O sinal é um pequeno zigue-zague sobre a nota. Sem traço, a vizinha é a nota de cima: mordente superior. Cortado por um traço vertical, a vizinha é a de baixo: mordente inferior.",
        "O grupeto é um giro de quatro notas em volta da principal, indicado por um S deitado. Sobre a nota, toca-se a vizinha de cima, a principal, a vizinha de baixo e a principal. Colocado depois da nota, a principal soa primeiro e o giro vem no fim. No grupeto invertido, o giro começa pela vizinha de baixo."
      ],
      "points": [
        "Mordente superior: principal, nota de cima, principal. Inferior: principal, nota de baixo, principal.",
        "Grupeto: nota de cima, principal, nota de baixo, principal. Invertido: começa pela de baixo.",
        "As vizinhas seguem a tonalidade, salvo acidente escrito junto ao sinal.",
        "Acidente acima do sinal altera a vizinha de cima; abaixo, a vizinha de baixo."
      ],
      "example": "Na flauta, um grupeto sobre Sol em Dó maior soa Lá, Sol, Fá, Sol: articule só a primeira nota e faça o giro ligado com os dedos. No violão, um mordente superior em Sol na 1ª corda é casa 3, hammer-on na 5 e pull-off de volta à 3."
    },
    "c-trinado": {
      "text": [
        "O trinado é a alternância rápida e contínua entre a nota principal e a vizinha de cima, indicada por tr, muitas vezes seguido de uma linha ondulada. No período barroco e clássico costuma começar pela nota de cima; a partir do século XIX, pela principal. Muitas vezes termina com uma pequena resolução: a vizinha de baixo e a principal.",
        "Outros ornamentos ligam ou espalham sons. O arpejo, uma linha ondulada vertical antes do acorde, manda tocar as notas uma após a outra, de baixo para cima. O glissando é um deslizamento que passa por todas as alturas entre duas notas. O portamento é uma ligação mais suave e expressiva, típica da voz e das cordas. A cadência melódica é um trecho livre e virtuoso do solista."
      ],
      "points": [
        "Trinado: tr e linha ondulada; alterna principal e vizinha de cima, que segue a tonalidade salvo acidente escrito.",
        "Arpejo: linha ondulada vertical, notas do grave ao agudo; com seta para baixo, do agudo ao grave.",
        "Glissando: linha entre duas notas, muitas vezes com gliss., passando por todas as alturas do caminho.",
        "Portamento: deslize breve e expressivo de uma nota para a outra."
      ],
      "example": "Na flauta, alguns trinados ficam mais fáceis com dedilhados próprios de trinado, que mexem um só dedo. No violão, o glissando é o slide: toque a casa 5 e deslize até a 9 sem aliviar a pressão."
    },
    "c-termos": {
      "text": [
        "Além de andamento e dinâmica, a partitura traz palavras curtas, quase sempre em italiano, que dizem como executar um trecho ou como se organizar no conjunto. Elas economizam espaço: em vez de reescrever tudo, o compositor manda repetir, continuar do mesmo jeito ou mudar de oitava.",
        "Alguns termos falam com o grupo: tutti é todos juntos, solo é um só, tacet é ficar em silêncio no trecho, divisi é dividir as notas entre os músicos de um naipe. Outros falam do modo de tocar: simile é continuar do mesmo jeito, sempre é o tempo todo, subito é de repente, ad libitum deixa livre."
      ],
      "points": [
        "8va acima das notas: toque uma 8ª acima. 8vb abaixo: uma 8ª abaixo. Loco: volte à altura escrita.",
        "Attacca: emende a parte seguinte sem pausa. V.S. (volti subito): vire a página depressa.",
        "Ossia: trecho alternativo, geralmente mais fácil, escrito numa pauta menor.",
        "Modificadores: molto (muito), poco (pouco), poco a poco (aos poucos), più (mais), meno (menos)."
      ],
      "example": "Se uma linha de flauta tem 8va sobre quatro compassos, toque tudo uma 8ª acima até aparecer loco. No violão, simile depois de um padrão de dedilhado escrito significa manter o mesmo padrão nos acordes seguintes."
    },
    "c-escala-geral": {
      "text": [
        "A escala geral é o conjunto de todos os sons usados na música, do mais grave ao mais agudo, aproximadamente a extensão de um piano. Para dizer exatamente de qual Dó ou Lá se fala, cada nota recebe um índice de oitava. Cada oitava começa num Dó e termina no Si seguinte.",
        "Existe mais de uma convenção. No Brasil e em muitos livros, o Dó central é Dó3. Na convenção científica, usada em inglês e em muitos softwares, o mesmo som é C4, sempre um índice acima. Há ainda a notação alemã com letras e apóstrofos, em que o Dó central é c'. Antes de comparar índices, confirme qual convenção o texto usa."
      ],
      "points": [
        "Dó central: Dó3 na convenção usada no Brasil, C4 na científica.",
        "O Lá de 440 Hz é Lá3 na convenção brasileira e A4 na científica.",
        "O índice muda no Dó: o Si logo abaixo de Dó3 é Si2.",
        "Nomes em letras: C D E F G A B. Em alemão, H é Si natural e B é Si♭."
      ],
      "example": "As cordas soltas do violão soam, da 6ª à 1ª, Mi1, Lá1, Ré2, Sol2, Si2 e Mi3, ou E2, A2, D3, G3, B3 e E4 na convenção científica. A flauta começa no Dó central: Dó3, ou C4."
    },
    "c-transpositores": {
      "text": [
        "Instrumento transpositor é aquele em que a nota escrita não é a nota que soa. O nome do instrumento diz o que soa quando ele lê Dó: o clarinete em Si♭ lê Dó e soa Si♭, uma 2ª maior abaixo. O sax alto em Mi♭ lê Dó e soa o Mi♭ uma 6ª maior abaixo. Para escrever a parte dele, faça o caminho inverso e suba o mesmo intervalo.",
        "A flauta transversal em Dó não transpõe: soa exatamente o que está escrito. O violão e o baixo transpõem só a oitava: são escritos uma 8ª acima do som real, para caber na clave de Sol e na clave de Fá sem muitas linhas suplementares."
      ],
      "points": [
        "Clarinete e trompete em Si♭: soam uma 2ª maior abaixo; escreva a parte uma 2ª maior acima.",
        "Sax alto em Mi♭: soa uma 6ª maior abaixo; escreva uma 6ª maior acima.",
        "Flauta transversal em Dó: soa como escrito.",
        "Violão e baixo: soam uma 8ª abaixo do escrito, com o mesmo nome de nota.",
        "A armadura também transpõe: para o clarinete em Si♭, a peça em Dó maior vira Ré maior."
      ],
      "example": "Se você compõe uma melodia de flauta em Fá maior e quer dobrá-la no clarinete em Si♭, a parte do clarinete vai em Sol maior; para o sax alto, a mesma melodia vai em Ré maior."
    },
    "c-notacao": {
      "text": [
        "A partir do século XX, muitos compositores passaram a pedir sons e liberdades que a notação tradicional não previa. Surgiram sinais novos para técnicas estendidas, para alturas menores que o semitom e para trechos em que o tempo não é medido em compassos.",
        "Alguns exemplos: o cluster, um bloco de notas vizinhas tocadas juntas, desenhado como uma faixa cheia; a notação proporcional, em que a distância horizontal entre as notas indica a duração, às vezes medida em segundos; a notação aleatória, em que o músico escolhe a ordem ou as notas dentro de limites; e a notação gráfica, feita de desenhos. Cada obra costuma trazer uma bula explicando seus sinais."
      ],
      "points": [
        "Leia sempre a bula da obra: os sinais modernos não são totalmente padronizados.",
        "Cabeça de nota em x indica som percussivo ou sem altura definida.",
        "Notação proporcional: a duração vem do espaço na página, não da figura.",
        "Há acidentes próprios para quartos de tom, como meio sustenido e meio bemol."
      ],
      "example": "Na flauta, frullato (flz.) é rolar a língua ou a garganta enquanto sopra, marcado com traços cortando a haste. No violão, a cabeça em x costuma indicar nota abafada, sem altura definida; quando pede batida no tampo, a bula ou uma indicação escrita avisa."
    }
  };
  function forUnit(id) { return BY_ID[id] || null; }
  C.summaries = { BY_ID: BY_ID, forUnit: forUnit };
})(typeof window !== 'undefined' ? window : globalThis);
