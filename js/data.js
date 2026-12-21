/* Compasso — conteúdo pedagógico inicial: grades semanais, currículo e repertório. */
(function (g) {
  'use strict';
  var C = (g.Compasso = g.Compasso || {});

  var INSTRUMENTS = {
    violao: 'Violão',
    baixo: 'Baixo',
    flauta: 'Flauta',
    teclado: 'Teclado',
    geral: 'Teoria e complementares'
  };
  var AREAS = {
    teoria: 'Teoria e harmonia',
    percepcao: 'Percepção',
    tecnica: 'Técnica',
    leitura: 'Leitura e ritmo',
    criacao: 'Improviso e composição',
    repertorio: 'Repertório',
    revisao: 'Revisão'
  };
  /* Etiquetas extras usadas nas referências semanais. Não alteram o total de minutos. */
  var TAGS = {
    analise: 'Análise de música',
    ouvido: 'Trecho tirado de ouvido',
    gravacao: 'Gravação',
    composicao: 'Composição',
    improviso: 'Improviso'
  };
  var DAY_NAMES = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
  var DAY_SHORT = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  var DAY_FOCUS = ['Fundamentos', 'Harmonia e baixo', 'Leitura e sopro', 'Harmonia aplicada', 'Ritmo e ouvido', 'Arranjo', 'Revisão'];

  function b(id, slot, instrument, area, minutes, title, how, tags) {
    return { id: id, slot: slot, instrument: instrument, area: area, minutes: minutes, title: title, how: how, tags: tags || [] };
  }

  /* Textos reaproveitados */
  var REV = 'Releia o próximo passo anotado ontem e responda uma pergunta do trajeto. Confira a resposta depois no instrumento.';
  var LEIT_VIOLAO = 'Clave de Sol, com o Sol da segunda linha como referência. Leia dez notas em ordem aleatória, começando por Fá, Sol e Lá. Anote quantas reconheceu sem contar linhas e só então amplie o grupo. Identifique a nota primeiro; tocar no tempo é outro passo.';
  var DIGIT = 'Cinco blocos de três minutos: 1234, 1324, escala subindo e descendo, arpejos, trocas de acordes. Alterne com 1423, 4321, PIMA, ligados e saltos. Comece em 60 BPM, uma nota por pulso. Depois de três repetições limpas e sem tensão, suba de 2 a 5 BPM. Anote andamento e subdivisão.';
  var FLAUTA_EMISSAO = 'Monte a flauta e confira a postura, com ombros soltos. Comece só com o bocal: tentativas curtas de som estável, com descanso entre elas. Os minutos já incluem as pausas.';

  /* Grade inicial, com o teclado indisponível. 0 = segunda ... 6 = domingo. Soma: 600 min. */
  var BASE = {
    0: [
      b('seg-t1', 'rota', 'geral', 'teoria', 15, 'Escalas e intervalos', 'Monte a escala da tonalidade da semana, nota por nota, e diga onde ficam os tons e os semitons. Depois diga o intervalo entre a tônica e cada grau. Para avaliar: acertou sem contar nos dedos?'),
      b('seg-t2', 'rota', 'geral', 'percepcao', 10, 'Escuta de intervalos', 'Ouça uma melodia curta que você conhece. A cada nota, diga se sobe, desce ou repete, e se é um passo (segunda) ou um salto. Não precisa cantar. Confira depois no instrumento.'),
      b('seg-t3', 'rota', 'geral', 'revisao', 5, 'Revisão', REV),
      b('seg-c1', 'casa', 'violao', 'tecnica', 10, 'Digitação', DIGIT),
      b('seg-c2', 'casa', 'violao', 'tecnica', 15, 'Escalas e localização no braço', 'Toque a escala da semana em duas regiões do braço, dizendo o nome de cada nota. Para avaliar: você encontra a tônica em todas as cordas sem procurar?'),
      b('seg-c3', 'casa', 'violao', 'leitura', 10, 'Leitura', LEIT_VIOLAO),
      b('seg-c4', 'casa', 'violao', 'criacao', 10, 'Improviso', 'Sobre o acorde de tônica da semana, improvise frases de dois compassos usando só três notas. Varie o ritmo antes de trocar as notas. Se surgir algo bom, guarde no Caderno.', ['improviso']),
      b('seg-c5', 'casa', 'violao', 'repertorio', 15, 'Recuperar repertório', 'Escolha de quatro a oito compassos de uma música em foco. Toque devagar até sair limpo e diga a função de cada acorde. Melhor um trecho firme do que a música inteira insegura.')
    ],
    1: [
      b('ter-t1', 'rota', 'geral', 'teoria', 15, 'Formação de acordes e campo harmônico', 'Forme as tríades e as tétrades do campo harmônico da tonalidade da semana. Diga as notas de cada acorde e qual é maior, menor ou diminuto.'),
      b('ter-t2', 'rota', 'geral', 'percepcao', 10, 'Maior ou menor', 'Compare C e Cm com a mesma fundamental, numa gravação ou num app de piano. Depois ouça acordes de uma música e diga se cada um é maior ou menor. Anote quantos acertou de dez.'),
      b('ter-t3', 'rota', 'geral', 'revisao', 5, 'Revisão', REV),
      b('ter-c1', 'casa', 'violao', 'tecnica', 10, 'Tríades e tétrades', 'Monte no braço os acordes do campo harmônico da semana. Procure uma forma de cada sem pestana e uma com pestana.'),
      b('ter-c2', 'casa', 'violao', 'teoria', 15, 'Progressões', 'Toque Dm7 | G7 | C7M | C7M, transposta para a tonalidade da semana. Grave devagar e depois procure outra posição com pouco deslocamento entre os acordes.'),
      b('ter-c3', 'casa', 'baixo', 'tecnica', 10, 'Alternância dos dedos', 'Alterne indicador e médio em cordas soltas, em semínimas a 60 BPM. Abafe as cordas que não estão tocando. Para avaliar: os dois dedos soam com o mesmo volume?'),
      b('ter-c4', 'casa', 'baixo', 'tecnica', 10, 'Tônicas, terças e quintas', 'Localize a tônica de cada acorde da progressão e depois a terça e a quinta. Diga o nome da nota ao tocar.'),
      b('ter-c5', 'casa', 'baixo', 'criacao', 15, 'Linha de baixo', 'Sobre a progressão da semana, toque uma tônica por compasso. Isso já é uma linha válida. Quando a pulsação estiver firme, acrescente as quintas. Grave e ouça.')
    ],
    2: [
      b('qua-t1', 'rota', 'geral', 'leitura', 15, 'Figuras rítmicas', 'Leia um ritmo escrito e bata ou fale as sílabas no pulso, sem a altura das notas. Separar ritmo de nota deixa a leitura mais rápida.'),
      b('qua-t2', 'rota', 'geral', 'percepcao', 10, 'Percepção melódica', 'Escolha de dois a quatro segundos de uma melodia. Ouça várias vezes e diga se cada nota sobe, desce ou repete. Em casa, procure a primeira nota no instrumento e compare.'),
      b('qua-t3', 'rota', 'geral', 'revisao', 5, 'Revisão', REV),
      b('qua-c1', 'casa', 'flauta', 'tecnica', 5, 'Postura e emissão', FLAUTA_EMISSAO),
      b('qua-c2', 'casa', 'flauta', 'tecnica', 10, 'Notas longas com pausas', 'Sustente uma nota confortável por quatro a oito pulsos e descanse o mesmo tempo. Para avaliar: o som fica estável do começo ao fim, sem tontura?'),
      b('qua-c3', 'casa', 'flauta', 'repertorio', 10, 'Digitação e melodias possíveis', 'Treine a troca entre duas notas que já saem. Depois toque um fragmento de melodia que use só essas notas. Se ainda não sair som, faça só emissão.'),
      b('qua-c4', 'casa', 'violao', 'leitura', 15, 'Leitura', LEIT_VIOLAO),
      b('qua-c5', 'casa', 'violao', 'leitura', 10, 'Ritmo com metrônomo', 'Palhetada ou dedilhado num acorde só, alternando semínimas, colcheias e semicolcheias a 60 BPM. Anote andamento e subdivisão.'),
      b('qua-c6', 'casa', 'violao', 'repertorio', 10, 'Repertório', 'Retome o trecho da segunda-feira, devagar. Toque duas vezes sem parar.')
    ],
    3: [
      b('qui-t1', 'rota', 'geral', 'teoria', 15, 'Funções harmônicas', 'Classifique os acordes do campo harmônico em tônica, subdominante e dominante. Explique em uma frase por que o V7 pede resolução no I.'),
      b('qui-t2', 'rota', 'geral', 'percepcao', 10, 'Reconhecer progressões', 'Numa música conhecida, perceba quando o baixo muda e quando a harmonia resolve. Marque os momentos de tensão e de repouso.'),
      b('qui-t3', 'rota', 'geral', 'revisao', 5, 'Revisão', REV),
      b('qui-c1', 'casa', 'violao', 'tecnica', 10, 'Arpejos', 'Arpeje os acordes da progressão da semana, nota por nota, dizendo a função de cada uma (tônica, terça, quinta, sétima).'),
      b('qui-c2', 'casa', 'violao', 'tecnica', 10, 'Inversões', 'Toque a mesma tríade em três inversões nas cordas agudas. Procure a inversão mais próxima ao trocar de acorde.'),
      b('qui-c3', 'casa', 'violao', 'teoria', 15, 'II-V-I', 'Toque o II-V-I da tonalidade da semana e de mais uma. Observe o movimento de Si para Dó e de Fá para Mi na resolução de G7 para C7M, ou o equivalente em outro tom.'),
      b('qui-c4', 'casa', 'violao', 'criacao', 10, 'Improvisar ou compor uma frase', 'Sobre o II-V-I, crie uma frase de dois compassos e uma resposta de mais dois. Use notas de apoio como Fá, Fá, Mi, Mi. Salve uma versão e depois varie só o ritmo.', ['composicao']),
      b('qui-c5', 'casa', 'violao', 'teoria', 15, 'Analisar uma música', 'Escolha uma música do repertório. Escreva o grau de cada acorde e marque as resoluções de V para I. Registre o resultado na nota do exercício.', ['analise'])
    ],
    4: [
      b('sex-t1', 'rota', 'geral', 'leitura', 15, 'Ritmos brasileiros e subdivisões', 'Conte em voz baixa as semicolcheias do samba e marque onde caem os acentos. Faça o mesmo com a batida da bossa nova.'),
      b('sex-t2', 'rota', 'geral', 'percepcao', 10, 'Escutar linhas de baixo', 'Ouça uma música prestando atenção só no baixo. Diga quando ele muda de nota e se sobe, desce ou salta.'),
      b('sex-t3', 'rota', 'geral', 'revisao', 5, 'Revisão', REV),
      b('sex-c1', 'casa', 'baixo', 'tecnica', 10, 'Mão direita', 'Alternância dos dedos com troca de corda e abafamento. Sustente as semínimas até o próximo pulso.'),
      b('sex-c2', 'casa', 'baixo', 'leitura', 15, 'Padrões rítmicos com metrônomo', 'Uma nota só, com padrões de semínima, colcheia e antecipação, a 60 BPM. Anote andamento e subdivisão.'),
      b('sex-c3', 'casa', 'baixo', 'percepcao', 10, 'Tirar um trecho de ouvido', 'Escolha de dois a quatro segundos de uma linha de baixo. Encontre a primeira nota, descubra se a próxima sobe, desce ou repete, toque e compare com a gravação.', ['ouvido']),
      b('sex-c4', 'casa', 'violao', 'tecnica', 10, 'Samba e bossa nova', 'Pratique a levada num acorde só e depois na progressão da semana. Comece devagar e mantenha o polegar regular.'),
      b('sex-c5', 'casa', 'violao', 'repertorio', 15, 'Repertório', 'Toque o trecho da semana com a levada correta. Se estiver firme, avance quatro compassos.')
    ],
    5: [
      b('sab-c1', 'casa', 'violao', 'tecnica', 10, 'Aquecer', 'Digitação 1234 e trocas de acordes em andamento confortável.'),
      b('sab-c2', 'casa', 'violao', 'repertorio', 20, 'Acompanhamento', 'Acompanhe a progressão ou o trecho da semana do começo ao fim. Esta é a base das camadas de hoje.'),
      b('sab-c3', 'casa', 'baixo', 'criacao', 15, 'Linha simples', 'Crie uma linha de baixo para o acompanhamento. Uma tônica por compasso já é uma versão válida.'),
      b('sab-c4', 'casa', 'flauta', 'repertorio', 15, 'Trecho acessível', 'Toque o trecho mais confortável da melodia da semana. Se ainda não sair, faça notas longas com pausas.'),
      b('sab-c5', 'casa', 'geral', 'criacao', 10, 'Criar uma frase', 'Crie uma frase sobre o acompanhamento, no instrumento que preferir, e guarde no Caderno.', ['composicao']),
      b('sab-c6', 'casa', 'geral', 'criacao', 10, 'Gravar camadas ou um rascunho', 'Grave as camadas separadamente: violão, baixo e, se der, flauta. Um rascunho no celular já basta.', ['gravacao']),
      b('sab-c7', 'casa', 'geral', 'revisao', 10, 'Escutar e avaliar', 'Ouça a gravação. Anote uma coisa que ficou boa e uma que vai melhorar. Escreva na revisão do dia.')
    ],
    6: [
      b('dom-t1', 'rota', 'geral', 'teoria', 10, 'Teoria', 'Revise o fundamento da semana e responda três perguntas de revisão.'),
      b('dom-t2', 'rota', 'geral', 'percepcao', 10, 'Percepção', 'Repita o exercício de ouvido que foi mais difícil na semana.'),
      b('dom-t3', 'rota', 'geral', 'leitura', 10, 'Leitura', LEIT_VIOLAO),
      b('dom-c1', 'casa', 'flauta', 'tecnica', 15, 'Flauta', 'Emissão, notas longas e as notas novas da semana, com pausas.'),
      b('dom-c2', 'casa', 'violao', 'repertorio', 15, 'Tocar por prazer', 'Toque o que quiser, no violão ou em outro instrumento. Depois anote o que vale repetir na próxima semana.')
    ]
  };

  /* Grade com o teclado, segundo a tabela de redistribuição. Soma: 600 min. */
  var KEYS_ON = {
    0: [
      BASE[0][0], BASE[0][1], BASE[0][2],
      b('kseg-c1', 'casa', 'teclado', 'tecnica', 15, 'Cinco dedos e escalas', 'Exercícios de cinco dedos e a escala da semana, mãos separadas. Passagem do polegar devagar.'),
      b('kseg-c2', 'casa', 'teclado', 'tecnica', 15, 'Tríades e inversões', 'Tríades do campo harmônico na mão direita, com inversões. Procure o menor movimento entre acordes.'),
      b('kseg-c3', 'casa', 'teclado', 'criacao', 10, 'Improviso', 'Mão esquerda segura a tônica e a direita improvisa com três notas. Guarde no Caderno o que valer a pena.', ['improviso']),
      b('kseg-c4', 'casa', 'violao', 'repertorio', 20, 'Recuperar repertório', BASE[0][7].how)
    ],
    1: [
      BASE[1][0], BASE[1][1], BASE[1][2],
      b('kter-c1', 'casa', 'teclado', 'teoria', 15, 'Campo harmônico nas teclas', 'Toque as tétrades do campo harmônico da semana e diga a função de cada uma.'),
      b('kter-c2', 'casa', 'teclado', 'tecnica', 15, 'Baixo à esquerda, acordes à direita', 'Progressão da semana com a tônica na mão esquerda e o acorde na direita. Devagar, sem parar entre os compassos.'),
      b('kter-c3', 'casa', 'baixo', 'tecnica', 10, 'Alternância dos dedos', BASE[1][5].how),
      b('kter-c4', 'casa', 'baixo', 'tecnica', 10, 'Tônicas, terças e quintas', BASE[1][6].how),
      b('kter-c5', 'casa', 'baixo', 'criacao', 10, 'Linha de baixo', BASE[1][7].how)
    ],
    2: [
      BASE[2][0], BASE[2][1], BASE[2][2],
      b('kqua-c1', 'casa', 'teclado', 'leitura', 15, 'Leitura nas duas claves', 'Clave de Sol na mão direita e clave de Fá na esquerda, separadas. Dez notas por vez; anote quantas reconheceu sem contar.'),
      b('kqua-c2', 'casa', 'teclado', 'tecnica', 10, 'Mãos separadas e juntas', 'Trecho curto com mãos separadas. Junte as mãos só quando cada uma estiver segura.'),
      b('kqua-c3', 'casa', 'violao', 'leitura', 10, 'Ritmo com metrônomo', BASE[2][7].how),
      b('kqua-c4', 'casa', 'violao', 'repertorio', 10, 'Repertório', BASE[2][8].how),
      b('kqua-c5', 'casa', 'flauta', 'tecnica', 15, 'Flauta', 'Emissão, notas longas com pausas e as notas que já saem. Os minutos incluem as pausas.')
    ],
    3: [
      BASE[3][0], BASE[3][1], BASE[3][2],
      b('kqui-c1', 'casa', 'teclado', 'teoria', 15, 'II-V-I com inversões', 'II-V-I da semana com inversões. Observe o movimento de Si para Dó e de Fá para Mi na resolução, ou o equivalente em outro tom.'),
      b('kqui-c2', 'casa', 'teclado', 'tecnica', 10, 'Condução de vozes', 'Ligue os acordes mantendo as notas comuns e movendo as outras o mínimo possível.'),
      b('kqui-c3', 'casa', 'teclado', 'criacao', 15, 'Compor uma frase', 'Melodia de dois compassos na direita sobre o II-V-I, e uma resposta. Salve uma versão no Caderno.', ['composicao']),
      b('kqui-c4', 'casa', 'violao', 'teoria', 20, 'Analisar uma música', BASE[3][7].how, ['analise'])
    ],
    4: [
      b('ksex-t1', 'rota', 'geral', 'leitura', 15, 'Ritmos brasileiros e subdivisões', BASE[4][0].how),
      b('ksex-t2', 'rota', 'geral', 'percepcao', 10, 'Escutar linhas de baixo', BASE[4][1].how),
      b('ksex-c1', 'casa', 'baixo', 'tecnica', 10, 'Mão direita', BASE[4][3].how),
      b('ksex-c2', 'casa', 'baixo', 'leitura', 10, 'Padrões rítmicos com metrônomo', BASE[4][4].how),
      b('ksex-c3', 'casa', 'baixo', 'percepcao', 10, 'Tirar um trecho de ouvido', BASE[4][5].how, ['ouvido']),
      b('ksex-c4', 'casa', 'violao', 'tecnica', 10, 'Samba e bossa nova', BASE[4][6].how),
      b('ksex-c5', 'casa', 'violao', 'repertorio', 25, 'Repertório', BASE[4][7].how)
    ],
    5: [
      b('ksab-c1', 'casa', 'teclado', 'tecnica', 10, 'Aquecer', 'Cinco dedos e escala da semana.'),
      b('ksab-c2', 'casa', 'teclado', 'repertorio', 20, 'Melodia com acompanhamento', 'Melodia na direita e acompanhamento simples na esquerda. Esta é a base das camadas de hoje.'),
      b('ksab-c3', 'casa', 'teclado', 'criacao', 15, 'Criar uma frase', 'Crie uma frase sobre o acompanhamento e guarde no Caderno.', ['composicao']),
      b('ksab-c4', 'casa', 'violao', 'repertorio', 15, 'Acompanhamento', 'Grave o acompanhamento no violão como segunda camada.'),
      b('ksab-c5', 'casa', 'flauta', 'repertorio', 15, 'Trecho acessível', BASE[5][3].how),
      b('ksab-c6', 'casa', 'geral', 'criacao', 10, 'Gravar camadas', 'Grave as camadas separadamente e junte num rascunho.', ['gravacao']),
      b('ksab-c7', 'casa', 'geral', 'revisao', 5, 'Escutar e avaliar', BASE[5][6].how)
    ],
    6: [
      BASE[6][0], BASE[6][1],
      b('kdom-c1', 'casa', 'flauta', 'tecnica', 15, 'Flauta', BASE[6][3].how),
      b('kdom-c2', 'casa', 'violao', 'repertorio', 15, 'Tocar por prazer', BASE[6][4].how),
      b('kdom-c3', 'casa', 'violao', 'repertorio', 10, 'Escolher o que repetir', 'Toque de novo o trecho da semana e decida se ele continua em foco na próxima.')
    ]
  };

  /* Tonalidades em ordem pedagógica para as semanas: as quatro primeiras vêm do plano. */
  var WEEK_KEYS = ['C', 'G', 'D', 'F', 'Bb', 'A', 'Eb', 'E', 'Ab', 'B', 'Db', 'F#'];
  var FIRST_WEEKS = [
    { fundamento: 'Notas, tons, semitons e intervalos', ouvido: 'Clave de Sol, direção da melodia e pulsação', pratica: 'Mapear o braço do violão, cordas soltas e oitavas no baixo, emissão na flauta', entrega: 'Motivo com três notas e um título provisório' },
    { fundamento: 'Fórmula da escala maior e Fá sustenido', ouvido: 'Figuras rítmicas, segundas, terças e colcheias', pratica: 'Escala no violão, tônica e quinta no baixo, primeiras notas na flauta', entrega: 'Criar uma resposta para a frase anterior' },
    { fundamento: 'Formação de tríades', ouvido: 'Pausas, compassos, quartas, quintas e semicolcheias', pratica: 'Montar acordes no violão, arpejos no baixo, melodia curta na flauta', entrega: 'Harmonizar quatro compassos' },
    { fundamento: 'Campo harmônico e revisão', ouvido: 'Introdução à clave de Fá, maior ou menor e síncopes', pratica: 'Progressão simples, linha de baixo e trecho melódico possível', entrega: 'Gravar um esboço de oito compassos e escolher o que melhorar' }
  ];
  var MONTHS = [
    { tema: 'Notas, enarmonia, intervalos, escalas maiores, ciclo de quintas e quartas, leitura básica', evidencia: 'Construir uma escala e tocar uma frase em duas tonalidades' },
    { tema: 'Menor natural, harmônica e melódica, tríades, inversões e campos harmônicos', evidencia: 'Comparar versões maiores e menores de uma ideia' },
    { tema: 'Tétrades, funções, cadências e II-V-I', evidencia: 'Explicar e tocar uma resolução em diferentes tons' },
    { tema: 'Aberturas de acordes e condução de vozes', evidencia: 'Gravar duas formas de acompanhar a mesma melodia' },
    { tema: 'Dominantes secundárias, suspensos, diminutos, meio diminutos, 9ª, 11ª e 13ª', evidencia: 'Aplicar uma tensão e explicar sua resolução' },
    { tema: 'MPB, samba, bossa nova, baixos invertidos, empréstimo modal e modulação', evidencia: 'Analisar e adaptar uma seção de uma música' },
    { tema: 'Pentatônicas, blues, arpejos e fraseado', evidencia: 'Criar perguntas e respostas sobre um blues' },
    { tema: 'Modos e relação entre escala e acorde', evidencia: 'Variar um motivo e comparar a sonoridade' },
    { tema: 'Aproximações, cromatismos, II-V-I maior e menor, transcrição e transposição', evidencia: 'Tirar um trecho de ouvido e improvisar sobre os acordes' },
    { tema: 'SubV7, dominantes alteradas, diminutos de passagem e rearmonização', evidencia: 'Comparar duas harmonizações da mesma melodia' },
    { tema: 'Composição, contracanto, introdução ao contraponto, introduções e finais', evidencia: 'Estruturar uma peça autoral com seções contrastantes' },
    { tema: 'Arranjo e gravação', evidencia: 'Finalizar uma peça com os instrumentos disponíveis, respeitando o nível de cada um' }
  ];

  /* Semana n (0 a 47) do currículo. */
  function curriculumWeek(n) {
    var i = ((n % 48) + 48) % 48;
    var month = Math.floor(i / 4);
    var key = WEEK_KEYS[i % WEEK_KEYS.length];
    var m = MONTHS[month];
    var w = i < 4 ? FIRST_WEEKS[i] : {
      fundamento: m.tema,
      ouvido: 'Aplicar o tema do mês no ouvido e na leitura, na tonalidade da semana',
      pratica: 'Levar o tema do mês para cada instrumento, no nível de cada um',
      entrega: (i % 4 === 3) ? 'Evidência do mês: ' + m.evidencia : 'Uma ideia autoral ligada ao tema'
    };
    return {
      index: i, number: i + 1, month: month + 1, weekOfMonth: (i % 4) + 1,
      key: key, monthTheme: m.tema, monthEvidence: m.evidencia,
      fundamento: w.fundamento, ouvido: w.ouvido, pratica: w.pratica, entrega: w.entrega
    };
  }

  var REPERTOIRE = [
    { id: 'rep-asa-branca', title: 'Asa Branca', author: 'Luiz Gonzaga e Humberto Teixeira', focus: 'Melodia, ouvido e transposição', inFocus: true },
    { id: 'rep-a-felicidade', title: 'A Felicidade', author: 'Tom Jobim e Vinicius de Moraes', focus: 'Ritmo e harmonia', inFocus: false },
    { id: 'rep-moinho', title: 'O Mundo É um Moinho', author: 'Cartola', focus: 'Recuperar repertório e analisar acordes', inFocus: true },
    { id: 'rep-uma-nota', title: 'Samba de Uma Nota Só', author: 'Tom Jobim e Newton Mendonça', focus: 'Relação entre melodia e harmonia', inFocus: false },
    { id: 'rep-oceano', title: 'Oceano', author: 'Djavan', focus: 'Tensões e interpretação', inFocus: false },
    { id: 'rep-odeon', title: 'Odeon', author: 'Ernesto Nazareth', focus: 'Recuperar pequenos trechos, coordenação e independência', inFocus: false }
  ];

  C.data = {
    INSTRUMENTS: INSTRUMENTS, AREAS: AREAS, TAGS: TAGS,
    DAY_NAMES: DAY_NAMES, DAY_SHORT: DAY_SHORT, DAY_FOCUS: DAY_FOCUS,
    BASE: BASE, KEYS_ON: KEYS_ON, MONTHS: MONTHS, REPERTOIRE: REPERTOIRE,
    curriculumWeek: curriculumWeek
  };
})(typeof window !== 'undefined' ? window : globalThis);
