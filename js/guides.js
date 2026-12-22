/* Compasso — passo a passo de cada exercício.
   Os minutos de cada passo são pesos: na tela eles se ajustam à duração real do bloco.
   Marcadores entre chaves usam a tonalidade da semana: {tom}, {tonica}, {escala}, {campo},
   {I}, {ii}, {IV}, {V7}, {vi}, {iivi}, {prog}, {terca}, {quinta}, {relativo}, {v7notas},
   {tercaV}, {setimaV}, {proxtom}. */
(function (g) {
  'use strict';
  var C = (g.Compasso = g.Compasso || {});

  function G(goal, steps, check, next) { return { goal: goal, steps: steps, check: check, next: next }; }

  var GUIDES = {
    /* ---------------- Trajeto: teoria ---------------- */
    'escalas': G('Montar a escala de {tom} de cabeça e saber onde ficam os semitons.', [
      [3, 'Diga baixinho a fórmula da escala maior: tom, tom, semitom, tom, tom, tom, semitom.'],
      [4, 'Monte {tom} aplicando a fórmula, nota por nota: {escala}. Os semitons caem entre o 3º e o 4º grau e entre o 7º e a oitava.'],
      [4, 'Diga o intervalo da tônica até cada grau: 2ª maior, 3ª maior, 4ª justa, 5ª justa, 6ª maior, 7ª maior, oitava.'],
      [4, 'Faça o caminho inverso: pense numa nota da escala e diga qual grau ela é. Em {tom}, {quinta} é o 5º grau e {terca} é o 3º.']
    ], 'Você monta a escala inteira em menos de 20 segundos, sem contar nos dedos?',
      'Faça o mesmo com {proxtom} e com a relativa menor, {relativo} menor.'),

    'escuta-intervalos': G('Ouvir a distância entre duas notas sem precisar cantar.', [
      [2, 'Escolha uma melodia que você conhece bem e ouça os dois primeiros compassos.'],
      [4, 'Nota por nota, diga se a melodia sobe, desce ou repete, e se o movimento é um passo (nota vizinha) ou um salto.'],
      [4, 'Guarde referências de intervalo: o início de "Parabéns a você" repete a nota e sobe uma 2ª maior; a Marcha Nupcial começa com uma 4ª justa subindo; o tema de Star Wars abre com uma 5ª justa; "Somewhere Over the Rainbow" começa com uma oitava.']
    ], 'Em casa, confira no instrumento. Quantas direções você acertou?',
      'Passe a dizer o intervalo exato (2ª, 3ª, 4ª, 5ª) com base nas músicas de referência.'),

    'revisao': G('Chegar em casa sabendo exatamente o que tocar.', [
      [1, 'Leia o "próximo passo" que você anotou ontem na revisão do dia.'],
      [2, 'Responda de cabeça a pergunta para o caminho.'],
      [2, 'Escolha qual exercício de casa vai fazer primeiro e qual trecho do repertório vai atacar.']
    ], 'Você sabe o primeiro exercício de casa antes de chegar?', ''),

    'campo-harmonico': G('Formar o campo harmônico de {tom} e saber a qualidade de cada acorde.', [
      [4, 'Empilhe terças sobre cada grau de {tom} e forme as tríades. I, IV e V são maiores; ii, iii e vi são menores; o vii é diminuto.'],
      [5, 'Acrescente a sétima e diga a cifra de cada grau: {campo}.'],
      [3, 'Diga as notas de alguns acordes. O {V7} tem {v7notas}.'],
      [3, 'Compare com o campo da semana passada: quais acordes continuam iguais e quais mudaram?']
    ], 'Escreva o campo harmônico de {tom} de memória e confira com o app.',
      'Monte o campo da relativa menor, {relativo} menor natural, e repare que os acordes são os mesmos, em outra ordem.'),

    'maior-menor': G('Distinguir acorde maior de acorde menor de ouvido.', [
      [3, 'Ouça várias vezes C e Cm (ou qualquer par com a mesma fundamental). Descreva cada um com uma palavra sua: "aberto", "sombrio", o que fizer sentido.'],
      [4, 'Num app de treino de ouvido (procure por "chord quality" ou "qualidade de acordes"), ouça acordes aleatórios e diga se cada um é maior ou menor.'],
      [3, 'Numa música que você conhece, perceba o momento em que aparece um acorde menor.']
    ], 'Anote quantos acertou em dez tentativas, por exemplo "maior/menor 7/10".',
      'Acrescente o acorde com sétima da dominante (C7) como terceira opção.'),

    'figuras-ritmicas': G('Ler ritmo separado da altura das notas.', [
      [3, 'Revise os valores: semibreve, 4 tempos; mínima, 2; semínima, 1; colcheia, meio; semicolcheia, um quarto. Cada uma tem a sua pausa.'],
      [5, 'Pegue um ritmo escrito, como a partitura de Asa Branca, e fale as sílabas batendo o pulso na perna: "tá" para semínima, "ti-ti" para duas colcheias, "ti-ri-ti-ri" para quatro semicolcheias.'],
      [4, 'Repita o mesmo ritmo só batendo, sem falar.'],
      [3, 'Escreva no celular, de memória, o ritmo dos dois primeiros compassos de uma música que você conhece.']
    ], 'Você lê quatro compassos de ritmo sem parar o pulso?',
      'Inclua ligaduras e pausas e depois a síncope: colcheia, semínima, colcheia.'),

    'percepcao-melodica': G('Ouvir o contorno de uma melodia antes de procurar as notas.', [
      [2, 'Escolha de dois a quatro segundos de uma melodia gravada. O começo de Asa Branca funciona bem.'],
      [4, 'Ouça em repetição e desenhe o contorno no ar ou no celular: sobe, desce ou repete, nota por nota.'],
      [4, 'Conte quantas notas tem o trecho e marque qual é a mais aguda e qual é a mais grave.']
    ], 'Em casa, encontre a primeira nota no instrumento e toque o contorno. Ele bate com o desenho?',
      'Use trechos mais longos e depois faça o mesmo com a linha do baixo.'),

    'funcoes': G('Entender por que cada acorde soa como repouso, afastamento ou tensão.', [
      [4, 'Classifique o campo de {tom}: tônica (I, iii, vi), subdominante (ii, IV) e dominante (V, vii).'],
      [4, 'Explique por que {V7} pede resolução: as notas {tercaV} e {setimaV} formam um trítono e resolvem por semitom nas notas de {I}.'],
      [4, 'Diga as cadências em {tom}: autêntica (V para I), plagal (IV para I), deceptiva (V para vi) e meia cadência (para no V).'],
      [3, 'Pense numa música do repertório e encontre nela uma cadência de V para I.']
    ], 'Você explica em uma frase a função de cada acorde do campo?',
      'Procure dominantes secundárias: acordes com sétima que resolvem em outro grau que não o I.'),

    'reconhecer-progressoes': G('Perceber de ouvido onde a harmonia muda e onde ela resolve.', [
      [3, 'Ouça uma bossa nova ou um samba e marque, batendo o dedo, cada vez que o baixo muda.'],
      [4, 'Perceba tensão e repouso: em que momentos a música pede para continuar e em quais ela chega?'],
      [3, 'Tente achar um V-I: o acorde de tensão logo antes de um repouso.']
    ], 'Você apontou pelo menos dois momentos de resolução?',
      'Diga quantos compassos dura cada acorde e procure o II-V-I completo.'),

    'ritmos-brasileiros': G('Sentir as subdivisões do samba e da bossa nova antes de tocar.', [
      [4, 'Samba em 2/4: conte "1 e 2 e" e depois as semicolcheias, "1 e e a 2 e e a". O surdo acentua o segundo tempo.'],
      [4, 'Ouça um samba e bata as semicolcheias na perna, acentuando o 2.'],
      [4, 'Bossa nova: o polegar marca o pulso regular e os acordes caem em síncope por cima. Fale o ritmo dos acordes enquanto o pé marca o pulso.'],
      [3, 'Ouça uma bossa nova e acompanhe só o pulso do polegar com o pé.']
    ], 'Você manteve a subdivisão por um minuto inteiro sem perder o pulso?',
      'Compare o partido-alto e o samba de roda, procurando o que muda nos acentos.'),

    'escutar-baixo': G('Treinar o ouvido para a voz mais grave da música.', [
      [2, 'Escolha uma música com o baixo bem audível: bossa nova, samba ou blues.'],
      [4, 'Ouça só o baixo e conte quantas vezes por compasso ele muda de nota.'],
      [4, 'Ele anda por passos (notas vizinhas) ou por saltos? Repete algum padrão?']
    ], 'Você descreve a linha em uma frase, como "tônica e quinta, duas notas por compasso"?',
      'Na sexta em casa, tire um trecho dessa linha no baixo.'),

    'dom-teoria': G('Fixar o fundamento da semana.', [
      [4, 'Releia o tema da semana na tela Plano e explique-o em voz alta, como se ensinasse alguém.'],
      [6, 'Responda três perguntas para o caminho seguidas, sem olhar a resposta antes.']
    ], 'Quantas das três você acertou de primeira?', ''),

    'dom-percepcao': G('Revisar o ponto mais difícil do ouvido na semana.', [
      [3, 'Escolha o exercício de ouvido em que você mais errou nesta semana.'],
      [7, 'Repita esse exercício com o mesmo material e compare com a primeira vez.']
    ], 'Você melhorou em relação ao início da semana? Anote.', ''),

    /* ---------------- Violão ---------------- */
    'digitacao': G('Independência e precisão dos dedos da mão esquerda, junto com a mão direita.', [
      [2, '1-2-3-4 na 6ª corda, a partir da casa 5: dedo 1 na casa 5, 2 na 6, 3 na 7, 4 na 8. Desça corda por corda até a 1ª e volte. A mão direita alterna i e m.'],
      [2, '1-3-2-4 no mesmo lugar. O cruzamento trabalha a independência entre os dedos 2 e 3.'],
      [2, '1-4-2-3, e depois 4-3-2-1 descendo. Deixe os dedos já usados apoiados na corda.'],
      [2, 'Ligados: na mesma corda, toque a casa 5 com o dedo 1 e martele a casa 7 com o 3 sem tocar com a direita. Depois o contrário: puxe a corda para soar a casa 5.'],
      [2, 'Saltos: 1-4 entre cordas não vizinhas (6ª e 4ª, 5ª e 3ª), sem levantar os dedos para longe.']
    ], 'Metrônomo a 60 BPM, uma nota por clique. Depois de três repetições limpas (sem trastejar, dedos perto das cordas, polegar sem apertar), suba de 2 a 5 BPM. Anote algo como "1324, 66 BPM, semínimas".',
      'Ao passar de 90 BPM em semínimas, volte a 60 tocando colcheias, duas notas por clique.'),

    'escala-braco': G('Encontrar a escala de {tom} em várias regiões do braço, dizendo o nome das notas.', [
      [3, 'Ache todas as notas {tonica} do braço, em cada corda, e diga a casa de cada uma.'],
      [4, 'Toque a escala de {tom} com a tônica na 6ª corda, uma oitava, dizendo as notas: {escala}.'],
      [4, 'Toque a mesma escala com a tônica na 5ª corda. Compare quais dedos mudaram.'],
      [4, 'Toque a escala numa corda só, subindo pelo braço. Fica fácil ver os tons (duas casas) e os semitons (uma casa).']
    ], 'Você toca as duas posições sem consultar nada, dizendo as notas?',
      'Toque a escala em terças ({tonica}-{terca}, e assim por diante). Depois crie uma frase de quatro notas e toque nas duas posições.'),

    'leitura': G('Reconhecer as notas na clave de Sol diretamente, sem contar linhas.', [
      [2, 'Revise a referência: o Sol fica na 2ª linha, onde a clave se enrola. O Fá fica no espaço logo abaixo e o Lá no espaço logo acima.'],
      [3, 'Escreva, ou gere num app de leitura, dez notas aleatórias só entre Fá, Sol e Lá. Leia em voz alta, sem tocar, e anote quantas reconheceu de primeira.'],
      [3, 'Toque as mesmas notas no violão, devagar e sem tempo. Identificar a nota e tocá-la são passos separados.'],
      [2, 'Se acertou 9 ou 10, acrescente uma nota ao grupo (o Mi da 1ª linha ou o Si da 3ª). Se acertou menos de 8, repita o mesmo grupo amanhã.']
    ], 'Anote no registro algo como "Fá-Sol-Lá, 8/10 sem contar". É esse número que o checkpoint compara.',
      'Amplie o grupo para Mi, Fá, Sol, Lá e Si; depois o Dó do 3º espaço e o Ré da 4ª linha. Só então leia no tempo, com metrônomo.'),

    'improviso': G('Improvisar com pouco material, cuidando de começo, fim e respiração.', [
      [2, 'Toque {I} em repetição e grave no celular, ou use uma base em {tom}.'],
      [3, 'Use só três notas: {tonica}, {terca} e {quinta}. Crie frases de dois compassos, com uma pausa entre elas.'],
      [3, 'Mantenha as notas e mude só o ritmo: uma frase com notas longas, outra com colcheias, outra começando no contratempo.'],
      [2, 'Pergunta e resposta: uma frase termina fora da tônica (a pergunta) e a seguinte termina na tônica (a resposta).']
    ], 'Suas frases têm começo e fim claros, com pausas entre elas?',
      'Acrescente a 2ª e a 6ª notas da escala: você terá a pentatônica maior.'),

    'recuperar-repertorio': G('Recuperar uma música por trechos e entender a harmonia que você já toca.', [
      [2, 'Escolha uma música em foco e um trecho de quatro a oito compassos. Anote qual.'],
      [5, 'Toque o trecho na metade da velocidade. Onde travar, isole aquela troca e repita cinco vezes.'],
      [4, 'Escreva o grau de cada acorde do trecho. Em {tom}, {I} é o I e {V7} é o V7. Marque com "?" o acorde que não pertencer ao campo, para analisar na quinta-feira.'],
      [4, 'Toque o trecho inteiro três vezes sem parar, mesmo errando.']
    ], 'Três passagens seguidas sem parar o ritmo. Anote o trecho e o andamento.',
      'Emende o trecho seguinte e toque os dois em sequência.'),

    'triades-tetrades': G('Montar qualquer acorde do campo de {tom} com rapidez.', [
      [3, 'Toque as tríades de {tom} nas cordas 3, 2 e 1, subindo pelo braço na ordem dos graus.'],
      [4, 'Tétrades com o baixo na 6ª corda: as formas de 7M, m7, 7 e m7(b5). Monte {I}, {ii} e {V7}.'],
      [3, 'As mesmas tétrades com o baixo na 5ª corda.']
    ], 'Você monta qualquer acorde do campo de {tom} em menos de três segundos?',
      'Toque o campo inteiro sem parar, um acorde por tempo, a 60 BPM.'),

    'progressoes': G('Trocar de acorde sem quebrar o ritmo e com pouco movimento da mão.', [
      [3, 'Toque {prog}, um acorde por compasso, em semínimas, a 60 BPM.'],
      [4, 'Para cada acorde, procure a forma mais próxima da anterior e repare nas notas que ficam paradas.'],
      [4, 'Grave uma passagem devagar no celular.'],
      [4, 'Ouça a gravação. A chegada em {I} soa como chegada? Toque de novo, melhorando o ponto que mais incomodou.']
    ], 'Você troca os acordes sem interromper a batida a 60 BPM?',
      'Toque I-vi-ii-V ({I}, {vi}, {ii}, {V7}) e compare com a progressão anterior.'),

    'ritmo-metronomo': G('Firmar a subdivisão com o metrônomo.', [
      [2, 'Acorde {I}, metrônomo a 60 BPM. Uma batida por clique (semínimas).'],
      [3, 'Colcheias: para baixo no clique e para cima entre os cliques.'],
      [3, 'Semicolcheias: baixo, cima, baixo, cima a cada clique. Se não couber, desça para 50 BPM.'],
      [2, 'Alterne dois compassos de colcheias com dois de semicolcheias, sem parar.']
    ], 'Anote algo como "semicolcheias limpas a 58 BPM".',
      'Acentue o 2º e o 4º tempo; depois experimente os acentos do samba, que você trabalha na sexta.'),

    'repertorio-retomar': G('Ver o que ficou do trecho estudado na segunda-feira.', [
      [2, 'Toque o trecho de segunda uma vez, sem aquecer, e repare no que você lembrou.'],
      [5, 'Trabalhe só o ponto que mais travou.'],
      [3, 'Toque o trecho duas vezes seguidas, sem parar.']
    ], 'Melhorou desde segunda? Anote em uma linha.', ''),

    'arpejos': G('Ouvir e tocar as notas de cada acorde separadamente.', [
      [3, 'Arpeje {I} nota por nota, da tônica para cima, dizendo: tônica, terça, quinta, sétima.'],
      [4, 'Arpeje todos os acordes de {prog}, um por compasso, em colcheias.'],
      [3, 'Dedilhado p-i-m-a: polegar no baixo e i, m, a nas cordas 3, 2 e 1, em cada acorde.']
    ], 'Os arpejos saem sem notas soando juntas sem querer?',
      'Comece o arpejo pela terça ou pela sétima, em vez da tônica.'),

    'inversoes': G('Trocar de acorde pelo caminho mais curto.', [
      [3, 'Tríade de {tonica} maior nas cordas 3, 2 e 1: posição fundamental, 1ª inversão (terça no baixo) e 2ª inversão (quinta no baixo).'],
      [4, 'Faça o mesmo com os acordes do IV e do V de {tom}.'],
      [3, 'Toque I-IV-V-I escolhendo, a cada troca, a inversão mais próxima, com no máximo duas casas de movimento.']
    ], 'Você toca I-IV-V-I nas cordas agudas sem saltos grandes?',
      'Faça o mesmo nas cordas 4, 3 e 2.'),

    'ii-v-i': G('Tocar e ouvir a resolução mais importante da harmonia tonal.', [
      [4, 'Toque {iivi} com tétrades, alternando o baixo entre a 6ª e a 5ª corda para ficar perto.'],
      [4, 'Observe a resolução: a sétima de {V7} ({setimaV}) desce meio tom para a terça de {I} ({terca}), e a terça de {V7} ({tercaV}) sobe meio tom para a tônica ({tonica}).'],
      [4, 'Toque o II-V-I de {proxtom}.'],
      [3, 'Toque os dois II-V-I em sequência, sem parar.']
    ], 'Você explica e toca a resolução em dois tons?',
      'Estude o II-V-I menor: m7(b5), 7 e m.'),

    'compor-frase': G('Criar uma frase curta sobre a harmonia e guardar uma versão.', [
      [2, 'Base: grave {iivi} e {I} no celular ou toque em repetição.'],
      [3, 'Crie uma frase de dois compassos cujas notas de apoio, nos tempos fortes, levem a sétima de {V7} ({setimaV}) até a terça de {I} ({terca}). Em Dó, é Fá, Fá, Mi, Mi.'],
      [3, 'Crie uma resposta de dois compassos que termine na tônica.'],
      [2, 'Guarde no Caderno, em notas ou como gravação. Depois varie só o ritmo e guarde a variação também.']
    ], 'Você tem uma versão guardada e uma variação?',
      'Harmonize a sua frase com outra sequência de acordes e compare.'),

    'analisar-musica': G('Entender a harmonia de uma música que você toca.', [
      [3, 'Escolha uma música em foco e escreva a cifra de uma seção de oito a dezesseis compassos.'],
      [5, 'Descubra o tom (o acorde de repouso, geralmente o último) e escreva o grau de cada acorde.'],
      [4, 'Marque os V-I e os II-V-I. Para cada acorde fora do campo, tente explicar (dominante secundária? empréstimo?) ou deixe um "?" para depois.'],
      [3, 'Toque a seção pensando nos graus, não nos nomes dos acordes.']
    ], 'Escreva a análise na anotação do exercício, por exemplo "Moinho, em Lá menor: i, iv, V7…".',
      'Transponha a seção para {tom} usando só os graus.'),

    'samba-bossa': G('Tocar a levada com o polegar regular e os dedos em síncope.', [
      [3, 'Bossa nova: o polegar alterna os baixos em semínimas e os dedos i, m e a pinçam o acorde em síncope. Comece num acorde só, {I}.'],
      [3, 'A mesma levada na progressão {prog}.'],
      [4, 'Samba: polegar nos tempos 1 e 2 com os baixos alternados, dedos em semicolcheias com acentos, a 60 BPM.']
    ], 'O polegar continua regular enquanto os dedos fazem a síncope?',
      'Toque a levada numa música do repertório.'),

    'repertorio-levada': G('Levar a levada da semana para uma música real.', [
      [4, 'Toque o trecho da semana com a levada estudada, devagar.'],
      [7, 'Trabalhe as trocas em que a levada se perde.'],
      [4, 'Se estiver firme, avance mais quatro compassos.']
    ], 'O trecho sai inteiro com a levada, sem parar?', ''),

    'aquecer': G('Preparar as mãos para a sessão longa de sábado.', [
      [3, 'Digitação 1-2-3-4 e 1-3-2-4 numa corda, a 60 BPM.'],
      [4, 'Trocas entre os acordes da progressão da semana, quatro tempos cada.'],
      [3, 'Dedilhado p-i-m-a nos acordes.']
    ], 'As mãos estão soltas, sem tensão no polegar?', ''),

    'acompanhamento': G('Gravar a base que vai receber as outras camadas.', [
      [4, 'Escolha o que acompanhar: o trecho da semana ou a progressão {prog}.'],
      [8, 'Toque do começo ao fim três vezes, com a levada certa.'],
      [8, 'Grave com o metrônomo no fone. Ela é a camada 1, e o metrônomo garante que as próximas camadas fiquem alinhadas.']
    ], 'A gravação segue o metrônomo do começo ao fim?', ''),

    'tocar-prazer': G('Tocar pelo prazer de tocar.', [
      [12, 'Toque o que quiser, sem corrigir e sem metrônomo.'],
      [3, 'Anote o que deu vontade de repetir na próxima semana.']
    ], 'Alguma coisa merece entrar em foco?', ''),

    'escolher-repetir': G('Decidir o que continua em foco.', [
      [6, 'Toque o trecho da semana mais uma vez.'],
      [4, 'Decida se ele continua em foco na próxima semana ou se você avança.']
    ], '', ''),

    /* ---------------- Baixo ---------------- */
    'baixo-alternancia': G('Som limpo e regular com dois dedos da mão direita.', [
      [2, 'Postura: apoie o polegar no captador, ou na corda Mi quando tocar as outras. Toque a corda Lá solta com o indicador e deixe o dedo descansar na corda de cima (toque apoiado).'],
      [3, 'Alterne indicador e médio (i, m, i, m) na corda Lá, em semínimas a 60 BPM. Cada nota dura até a próxima.'],
      [3, 'Troque de corda: quatro notas na Mi, quatro na Lá, quatro na Ré, quatro na Sol, sempre alternando. Abafe a corda que acabou de soar com a mão esquerda ou com o polegar.'],
      [2, 'Colcheias, duas notas por clique, na mesma corda.']
    ], 'Grave 20 segundos e ouça: o indicador e o médio soam com o mesmo volume? Alguma corda soa sem querer?',
      'Comece pelo médio em vez do indicador e suba 5 BPM.'),

    'baixo-tonicas': G('Localizar tônica, terça e quinta de qualquer acorde.', [
      [3, 'Ache as tônicas de {prog} nas cordas Mi e Lá e diga o nome de cada uma.'],
      [4, 'A partir de cada tônica: a quinta fica uma corda acima, duas casas à frente; a terça maior, uma corda acima, uma casa atrás; a terça menor, uma corda acima, duas casas atrás.'],
      [3, 'Toque tônica, terça, quinta e terça em cada acorde, uma nota por tempo.']
    ], 'Você acha tônica, terça e quinta de qualquer acorde da progressão sem procurar?',
      'Acrescente a oitava: duas cordas acima, duas casas à frente.'),

    'linha-baixo': G('Construir uma linha de baixo simples e firme.', [
      [3, 'Toque {prog} com uma tônica por compasso, deixando soar até o fim. Essa já é uma linha válida.'],
      [4, 'Duas notas por compasso: a tônica nos tempos 1 e 3.'],
      [4, 'Tônica no tempo 1 e quinta no tempo 3, mantendo a pulsação firme.'],
      [4, 'Grave com o metrônomo e ouça: as notas terminam no lugar certo? Há buracos ou ruídos?']
    ], 'A pulsação fica firme junto ao metrônomo por oito compassos?',
      'Toque tônica e quinta em semínimas (1-5-1-5) e depois coloque uma nota de passagem no tempo 4.'),

    'baixo-mao-direita': G('Controle da mão direita: alternância, troca de corda e duração das notas.', [
      [3, 'Alterne i e m em semínimas nas quatro cordas, abafando a corda de cima com o polegar.'],
      [4, 'Troque de corda sem repetir o mesmo dedo duas vezes seguidas.'],
      [3, 'Notas longas: cada semínima soa o tempo inteiro e é cortada exatamente no clique seguinte.']
    ], 'Grave e ouça: alguma corda soa sem querer?', ''),

    'baixo-ritmo': G('Firmeza rítmica no baixo, incluindo antecipações e a levada do samba.', [
      [3, 'Uma nota só, o Lá. Semínimas a 60 BPM.'],
      [4, 'Colcheias, depois alternando uma semínima com duas colcheias.'],
      [4, 'Antecipação: a nota do compasso seguinte começa no contratempo do 4º tempo do compasso anterior.'],
      [4, 'Levada de samba no baixo: notas nos tempos 1 e 2, com o 2 mais longo, imitando o surdo.']
    ], 'Anote algo como "antecipação limpa a 64 BPM".', ''),

    'tirar-ouvido': G('Tirar de ouvido um trecho curto de linha de baixo.', [
      [2, 'Escolha de dois a quatro segundos de uma linha de baixo bem clara.'],
      [3, 'Encontre a primeira nota testando nas cordas Mi e Lá até soar igual à gravação.'],
      [3, 'Para cada nota seguinte, decida se sobe, desce ou repete e procure no braço.'],
      [2, 'Toque junto com a gravação e compare.']
    ], 'Anote qual trecho tirou e o que ainda faltou.',
      'Use a velocidade 0,75 do YouTube, ou um app que desacelera sem mudar o tom, para trechos mais rápidos.'),

    'baixo-linha-sabado': G('Gravar a segunda camada: o baixo sobre o violão.', [
      [3, 'Ouça a gravação do acompanhamento.'],
      [6, 'Toque uma tônica por compasso junto com a gravação. Quando estiver firme, passe a tônica e quinta.'],
      [6, 'Grave como camada 2, com o metrônomo no fone.']
    ], 'O baixo e o violão estão juntos na gravação?', ''),

    /* ---------------- Flauta ---------------- */
    'flauta-emissao': G('Primeiro som estável, só com o bocal.', [
      [1, 'Postura: em pé ou na ponta da cadeira, costas retas, ombros soltos. Segure só o bocal (a cabeça da flauta) com a mão direita.'],
      [2, 'Encoste o bocal no queixo, logo abaixo do lábio inferior. O orifício fica sob o centro da boca e o lábio inferior cobre cerca de um terço dele. Lábios relaxados, como quem diz "pu" bem suave. Sopre um fio de ar na direção da borda oposta do orifício.'],
      [2, 'Faça tentativas de dois a três segundos, com o mesmo tempo de descanso. Mude um detalhe por vez: gire o bocal um pouco para dentro ou para fora, abra menos os lábios.']
    ], 'Saiu som, mesmo que com ar, em pelo menos metade das tentativas? Se sentir tontura, pare e respire normalmente.',
      'Tampe a ponta do bocal com a palma da mão e tire um som mais grave. Depois monte a flauta inteira.'),

    'flauta-notas-longas': G('Sustentar o som estável do começo ao fim.', [
      [2, 'Monte a flauta alinhando o orifício do bocal com o centro das chaves. Respire pelos cantos da boca, enchendo a barriga, sem subir os ombros.'],
      [6, 'Escolha uma nota confortável: Si, Lá e Sol, só com a mão esquerda, são as mais fáceis para começar. Faça quatro pulsos de som e quatro de descanso, a 60 BPM. Depois seis e seis.'],
      [2, 'Ouça o fim de cada nota: o som desafina para baixo ou some? Mantenha o ar até o fim.']
    ], 'O som fica estável por quatro pulsos inteiros?',
      'Passe a oito pulsos e comece cada nota com a língua, como quem diz "tu", em vez de só soprar.'),

    'flauta-digitacao': G('Trocar de nota sem quebrar o som.', [
      [3, 'Alterne duas notas que já saem, por exemplo Si e Lá, devagar e sem cortar o ar.'],
      [4, 'Acrescente o Sol: Si-Lá-Sol e Sol-Lá-Si, com os dedos perto das chaves.'],
      [3, 'Toque uma melodia só com essas três notas, como "Mary Had a Little Lamb" (Si, Lá, Sol, Lá, Si, Si, Si), ou invente uma.']
    ], 'A troca acontece sem o som falhar entre as notas?',
      'Acrescente Dó e Ré, conferindo a digitação num diagrama de flauta transversal, e toque frases de cinco notas.'),

    'flauta-sessao': G('Manter a flauta em dia com uma sessão curta.', [
      [4, 'Emissão só com o bocal ou com a flauta montada.'],
      [6, 'Notas longas com pausas, nas notas que já saem.'],
      [5, 'Notas novas da semana ou a melodia curta, devagar.']
    ], 'O som saiu mais fácil do que na última sessão?', ''),

    'flauta-trecho': G('Levar a flauta para dentro da música da semana.', [
      [4, 'Escolha o trecho mais confortável da melodia da semana, de duas a quatro notas.'],
      [7, 'Toque bem devagar, respirando nas pausas.'],
      [4, 'Se estiver firme, grave como camada 3. Se ainda não sair, faça notas longas com pausas.']
    ], 'Você tocou o trecho inteiro, mesmo que devagar?', ''),

    /* ---------------- Criação, gravação e revisão ---------------- */
    'criar-frase': G('Criar uma frase sobre o acompanhamento gravado.', [
      [2, 'Ouça a base gravada hoje.'],
      [5, 'Improvise frases curtas, no instrumento que preferir, até uma delas grudar no ouvido.'],
      [3, 'Guarde no Caderno: as notas, ou o link da gravação.']
    ], 'Tem uma ideia nova no Caderno?', ''),

    'gravar-camadas': G('Juntar as camadas num rascunho.', [
      [2, 'Use um app de gravação em várias faixas, como o BandLab, que é gratuito no celular, ou grave em sequência ouvindo a camada anterior no fone.'],
      [6, 'Confira se violão, baixo e, se houver, flauta estão gravados e alinhados.'],
      [2, 'Exporte o rascunho e cole o link no Caderno.']
    ], 'O rascunho está guardado e com link no Caderno?', ''),

    'escutar-avaliar': G('Ouvir o rascunho com atenção e decidir o próximo passo.', [
      [4, 'Ouça o rascunho inteiro sem parar.'],
      [3, 'Anote uma coisa que ficou boa e uma que vai melhorar.'],
      [3, 'Escreva o próximo passo na revisão do dia.']
    ], 'Você sabe o que vai melhorar na próxima semana?', ''),

    /* ---------------- Teclado ---------------- */
    'teclado-cinco-dedos': G('Dedos independentes e passagem do polegar.', [
      [3, 'Mão direita na posição de cinco dedos em {tonica}, com o polegar na tônica. Toque 1-2-3-4-5-4-3-2-1 devagar, dedos curvos e pulso solto.'],
      [3, 'A mesma coisa com a mão esquerda, uma oitava abaixo, com o dedo 5 na tônica.'],
      [5, 'Escala de {tom} com a mão direita, uma oitava, dizendo as notas: {escala}. Em Dó, o dedilhado é 1-2-3, o polegar passa por baixo, 1-2-3-4-5. Em outros tons, confira o dedilhado num livro de escalas.'],
      [4, 'A escala com a mão esquerda. Em Dó: 5-4-3-2-1, o dedo 3 cruza por cima, 3-2-1.']
    ], 'A 60 BPM, uma nota por clique, a passagem do polegar sai sem acento involuntário?',
      'Mãos juntas em movimento paralelo e, depois, em colcheias.'),

    'teclado-triades': G('Tríades e inversões com o menor movimento possível.', [
      [5, 'Toque as tríades de cada grau de {tom} na mão direita, subindo.'],
      [5, 'Toque a tríade de {tonica} nas três posições: fundamental, 1ª inversão e 2ª inversão.'],
      [5, 'Toque I-IV-V-I escolhendo a inversão mais próxima. Em Dó: Dó-Mi-Sol, Dó-Fá-Lá, Si-Ré-Sol, Dó-Mi-Sol.']
    ], 'As trocas saem com no máximo um ou dois dedos se movendo?', ''),

    'teclado-improviso': G('Improvisar com uma mão enquanto a outra segura a harmonia.', [
      [3, 'A mão esquerda segura a tônica, {tonica}, em mínimas.'],
      [5, 'A mão direita improvisa com três notas: {tonica}, {terca} e {quinta}.'],
      [2, 'Guarde no Caderno a frase que valer a pena.']
    ], 'As duas mãos se mantêm independentes?', ''),

    'teclado-campo': G('Ver e ouvir o campo harmônico no teclado.', [
      [6, 'Toque as tétrades do campo de {tom}: {campo}.'],
      [5, 'Diga a função de cada uma (tônica, subdominante ou dominante) enquanto toca.'],
      [4, 'Toque {prog} devagar, ouvindo a resolução.']
    ], 'Você toca o campo inteiro sem parar entre os acordes?', ''),

    'teclado-baixo-acordes': G('A base de todo acompanhamento: baixo na esquerda, acorde na direita.', [
      [5, 'Mão esquerda na tônica de cada acorde de {prog}, uma nota por compasso.'],
      [5, 'Mão direita no acorde, na inversão mais próxima.'],
      [5, 'As duas mãos juntas, devagar, sem parar entre os compassos.']
    ], 'Oito compassos sem parar a 60 BPM?', ''),

    'teclado-leitura': G('Ler nas duas claves.', [
      [3, 'Clave de Fá: o Fá fica na 4ª linha, entre os dois pontinhos da clave. O Dó central fica na linha suplementar entre as duas pautas.'],
      [6, 'Leia dez notas na clave de Sol com a mão direita e anote quantas reconheceu sem contar.'],
      [6, 'Leia dez notas na clave de Fá com a mão esquerda e anote do mesmo jeito.']
    ], 'Anote algo como "Sol 9/10, Fá 6/10".', ''),

    'teclado-maos': G('Coordenação entre as mãos.', [
      [4, 'Toque um trecho curto só com a mão direita até sair limpo.'],
      [3, 'O mesmo trecho só com a mão esquerda.'],
      [3, 'Junte as mãos bem devagar. Se travar, volte uma etapa.']
    ], 'As mãos juntas saem no mesmo tempo que separadas?', ''),

    'teclado-iivi': G('O II-V-I com notas-guia: a condução de vozes mais usada no jazz e na bossa nova.', [
      [5, 'Mão esquerda na tônica de cada acorde de {iivi}; mão direita só com a terça e a sétima de cada acorde.'],
      [5, 'Repare: a cada troca, uma nota da mão direita fica e a outra desce meio tom. Em {V7} para {I}, a sétima {setimaV} desce para {terca}.'],
      [5, 'Toque com inversões completas na mão direita, procurando o menor movimento.']
    ], 'Você toca o II-V-I sem saltos na mão direita?', ''),

    'teclado-conducao': G('Ligar acordes mantendo as notas comuns.', [
      [5, 'Escolha dois acordes de {prog} e encontre as notas que eles têm em comum.'],
      [5, 'Toque a progressão mantendo as notas comuns presas e movendo as outras o mínimo possível.']
    ], 'Nenhuma voz salta mais de um tom?', ''),

    'teclado-compor': G('Compor uma melodia sobre o II-V-I.', [
      [3, 'A mão esquerda toca {iivi} em repetição.'],
      [6, 'A mão direita cria uma melodia de dois compassos e uma resposta.'],
      [6, 'Guarde no Caderno e grave uma versão.']
    ], 'Há uma versão guardada?', ''),

    'teclado-aquecer': G('Aquecer as mãos no teclado.', [
      [5, 'Posição de cinco dedos, mãos separadas.'],
      [5, 'A escala de {tom}, mãos separadas.']
    ], '', ''),

    'teclado-melodia': G('Melodia com acompanhamento.', [
      [5, 'Toque a melodia da semana com a mão direita.'],
      [5, 'Acompanhe com a mão esquerda em notas longas.'],
      [10, 'Junte as mãos e grave como camada 1.']
    ], 'A melodia se destaca sobre o acompanhamento?', '')
  };

  /* Qual guia cada bloco usa. */
  var BY_ID = {
    'seg-t1': 'escalas', 'seg-t2': 'escuta-intervalos', 'seg-t3': 'revisao',
    'seg-c1': 'digitacao', 'seg-c2': 'escala-braco', 'seg-c3': 'leitura', 'seg-c4': 'improviso', 'seg-c5': 'recuperar-repertorio',
    'ter-t1': 'campo-harmonico', 'ter-t2': 'maior-menor', 'ter-t3': 'revisao',
    'ter-c1': 'triades-tetrades', 'ter-c2': 'progressoes', 'ter-c3': 'baixo-alternancia', 'ter-c4': 'baixo-tonicas', 'ter-c5': 'linha-baixo',
    'qua-t1': 'figuras-ritmicas', 'qua-t2': 'percepcao-melodica', 'qua-t3': 'revisao',
    'qua-c1': 'flauta-emissao', 'qua-c2': 'flauta-notas-longas', 'qua-c3': 'flauta-digitacao',
    'qua-c4': 'leitura', 'qua-c5': 'ritmo-metronomo', 'qua-c6': 'repertorio-retomar',
    'qui-t1': 'funcoes', 'qui-t2': 'reconhecer-progressoes', 'qui-t3': 'revisao',
    'qui-c1': 'arpejos', 'qui-c2': 'inversoes', 'qui-c3': 'ii-v-i', 'qui-c4': 'compor-frase', 'qui-c5': 'analisar-musica',
    'sex-t1': 'ritmos-brasileiros', 'sex-t2': 'escutar-baixo', 'sex-t3': 'revisao',
    'sex-c1': 'baixo-mao-direita', 'sex-c2': 'baixo-ritmo', 'sex-c3': 'tirar-ouvido', 'sex-c4': 'samba-bossa', 'sex-c5': 'repertorio-levada',
    'sab-c1': 'aquecer', 'sab-c2': 'acompanhamento', 'sab-c3': 'baixo-linha-sabado', 'sab-c4': 'flauta-trecho',
    'sab-c5': 'criar-frase', 'sab-c6': 'gravar-camadas', 'sab-c7': 'escutar-avaliar',
    'dom-t1': 'dom-teoria', 'dom-t2': 'dom-percepcao', 'dom-t3': 'leitura', 'dom-c1': 'flauta-sessao', 'dom-c2': 'tocar-prazer',
    'kseg-c1': 'teclado-cinco-dedos', 'kseg-c2': 'teclado-triades', 'kseg-c3': 'teclado-improviso', 'kseg-c4': 'recuperar-repertorio',
    'kter-c1': 'teclado-campo', 'kter-c2': 'teclado-baixo-acordes', 'kter-c3': 'baixo-alternancia', 'kter-c4': 'baixo-tonicas', 'kter-c5': 'linha-baixo',
    'kqua-c1': 'teclado-leitura', 'kqua-c2': 'teclado-maos', 'kqua-c3': 'ritmo-metronomo', 'kqua-c4': 'repertorio-retomar', 'kqua-c5': 'flauta-sessao',
    'kqui-c1': 'teclado-iivi', 'kqui-c2': 'teclado-conducao', 'kqui-c3': 'teclado-compor', 'kqui-c4': 'analisar-musica',
    'ksex-t1': 'ritmos-brasileiros', 'ksex-t2': 'escutar-baixo', 'ksex-c1': 'baixo-mao-direita', 'ksex-c2': 'baixo-ritmo',
    'ksex-c3': 'tirar-ouvido', 'ksex-c4': 'samba-bossa', 'ksex-c5': 'repertorio-levada',
    'ksab-c1': 'teclado-aquecer', 'ksab-c2': 'teclado-melodia', 'ksab-c3': 'criar-frase', 'ksab-c4': 'acompanhamento',
    'ksab-c5': 'flauta-trecho', 'ksab-c6': 'gravar-camadas', 'ksab-c7': 'escutar-avaliar',
    'kdom-c1': 'flauta-sessao', 'kdom-c2': 'tocar-prazer', 'kdom-c3': 'escolher-repetir'
  };

  /* Valores da tonalidade usados nos textos. */
  function varsFor(key, nextKey) {
    var T = C.theory;
    var f = T.harmonicField(key), sc = T.majorScale(key);
    var two = T.twoFiveOne(key);
    return {
      tom: T.keyName(key), tonica: T.pt(sc[0]), escala: sc.map(T.pt).join(', '),
      campo: f.map(function (x) { return x.cifra; }).join(', '),
      I: f[0].cifra, ii: f[1].cifra, IV: f[3].cifra, V7: f[4].cifra, vi: f[5].cifra,
      iivi: two.join(' | '), prog: two.concat([f[0].cifra]).join(' | '),
      terca: T.pt(sc[2]), quinta: T.pt(sc[4]), relativo: T.pt(T.relativeMinor(key)),
      v7notas: f[4].notas.join(', '), tercaV: f[4].notas[1], setimaV: f[4].notas[3],
      proxtom: T.keyName(nextKey || key)
    };
  }
  function fill(text, v) {
    return String(text || '').replace(/\{(\w+)\}/g, function (m, k) { return v[k] !== undefined ? v[k] : m; });
  }
  /* Divide `total` minutos proporcionalmente aos pesos, em inteiros que somam o total. */
  function distribute(weights, total) {
    var sum = weights.reduce(function (a, b) { return a + b; }, 0) || 1;
    var raw = weights.map(function (w) { return w * total / sum; });
    var out = raw.map(Math.floor);
    var rest = total - out.reduce(function (a, b) { return a + b; }, 0);
    raw.map(function (r, i) { return { i: i, f: r - Math.floor(r) }; })
      .sort(function (a, b) { return b.f - a.f; })
      .slice(0, rest).forEach(function (x) { out[x.i]++; });
    return out;
  }

  /* Guia pronto para exibir, ou null se o bloco é personalizado. */
  function guideFor(block, theme) {
    if (!block || block.ownHow) return null;
    var key = block.ex || BY_ID[block.id];
    var gd = key && GUIDES[key];
    if (!gd) return null;
    var k = theme ? theme.key : 'C';
    var nk = theme ? C.data.curriculumWeek(theme.index + 1).key : 'G';
    var v = varsFor(k, nk);
    var mins = distribute(gd.steps.map(function (s) { return s[0]; }), Math.max(gd.steps.length, block.minutes || 0));
    return {
      key: key,
      goal: fill(gd.goal, v),
      steps: gd.steps.map(function (s, i) { return { minutes: mins[i], text: fill(s[1], v) }; }),
      check: fill(gd.check, v),
      next: fill(gd.next, v)
    };
  }

  /* Blocos de teoria que passam a seguir a trilha de livros (papel de cada um na semana). */
  var THEORY_ROLE = {
    'seg-t1': 'altura-ler', 'ter-t1': 'altura-livro', 'qui-t1': 'altura-prova',
    'qua-t1': 'ritmo-ler', 'sex-t1': 'ritmo-livro', 'ksex-t1': 'ritmo-livro',
    'dom-t1': 'revisao',
    /* percepção: treino com fone de segunda a quinta, prova na sexta, revisão no domingo */
    'seg-t2': 'ouvido-treino', 'ter-t2': 'ouvido-treino', 'qua-t2': 'ouvido-treino', 'qui-t2': 'ouvido-treino',
    'sex-t2': 'ouvido-prova', 'ksex-t2': 'ouvido-prova', 'dom-t2': 'ouvido-revisao'
  };

  C.guides = { GUIDES: GUIDES, BY_ID: BY_ID, THEORY_ROLE: THEORY_ROLE, guideFor: guideFor, varsFor: varsFor, distribute: distribute, fill: fill };
})(typeof window !== 'undefined' ? window : globalThis);
