/* Compasso — livros de referência e unidades da trilha teórica.
   Só capítulos, seções e páginas: nenhum texto dos livros é reproduzido.
   Para incluir um livro: acrescente em SOURCES e use o id dele nas refs das unidades. */
(function (g) {
  'use strict';
  var C = (g.Compasso = g.Compasso || {});

  function ch(cap, title, page) { return { cap: cap, title: title, page: page || null }; }

  var SOURCES = {
    med: {
      id: 'med', short: 'Med', title: 'Teoria da Música', author: 'Bohumil Med', volume: '', edition: '5ª edição',
      answers: 'Exercícios: respostas, p. 398',
      chapters: [
        ch('INTRO', 'Introdução', 9),
        ch('I', 'Características da música e do som', 11), ch('II', 'Notas, pauta', 13), ch('III', 'Clave de Sol, clave de Fá na quarta linha', 16),
        ch('IV', 'Valores', 20), ch('V', 'Semitom, tom, alterações', 30), ch('VI', 'Ponto de aumento', 39), ch('VII', 'Ponto de diminuição', 44),
        ch('VIII', 'Legato', 47), ch('IX', 'Claves de Dó e clave de Fá na terceira linha', 50), ch('X', 'Intervalos justos, maiores e menores', 60),
        ch('XI', 'Intervalos aumentados e diminutos', 71), ch('XII', 'Intervalos compostos', 75), ch('XIII', 'Inversão de intervalos', 78),
        ch('XIV', 'Enarmonia', 82), ch('XV', 'Escala, grau', 86), ch('XVI', 'Série harmônica', 91), ch('XVII', 'Consonância e dissonância de intervalos', 97),
        ch('XVIII', 'Escalas maiores', 100), ch('XIX', 'Compasso', 114), ch('XX', 'Métrica', 128), ch('XXI', 'Escalas menores', 133),
        ch('XXII', 'Acento métrico, síncope e contratempo', 141), ch('XXIII', 'Escala maior: forma harmônica e melódica', 152), ch('XXIV', 'Tons vizinhos', 158),
        ch('XXV', 'Modulação', 162), ch('XXVI', 'Modos litúrgicos', 165), ch('XXVII', 'Transporte', 176), ch('XXVIII', 'Teoria “alemã” dos compassos', 181),
        ch('XXIX', 'Transposição dos modos litúrgicos', 183), ch('XXX', 'Andamento', 187), ch('XXXI', 'Escalas artificiais', 196), ch('XXXII', 'Quiálteras', 206),
        ch('XXXIII', 'Dinâmica', 213), ch('XXXIV', 'Expressão', 221), ch('XXXV', 'Escalas exóticas', 224), ch('XXXVI', 'Abreviaturas', 237),
        ch('XXXVII', 'Termos especiais', 256), ch('XXXVIII', 'Escala geral', 264), ch('XXXIX', 'Nomenclatura das notas', 269), ch('XL', 'Acordes de quinta', 271),
        ch('XLI', 'Acordes de quinta alterados', 282), ch('XLII', 'Inversão dos acordes de quinta', 284), ch('XLIII', 'Cifragem dos acordes de quinta', 288),
        ch('XLIV', 'Ornamentos: apojatura', 293), ch('XLV', 'Ornamentos: mordente', 306), ch('XLVI', 'Ornamentos: grupeto', 310), ch('XLVII', 'Ornamentos: trinado', 318),
        ch('XLVIII', 'Ornamentos: arpejo, glissando, portamento, floreio e cadência melódica', 324), ch('XLIX', 'Melodia: movimento das vozes', 333),
        ch('L', 'Acordes a quatro vozes', 340), ch('LI', 'Acordes de sétima', 348), ch('LII', 'Acordes de sétima alterados', 357), ch('LIII', 'Inversão dos acordes de sétima', 360),
        ch('LIV', 'Acordes de nona', 366), ch('LV', 'Outros acordes', 372), ch('LVI', 'Origem, afinidade e enarmonia dos acordes', 376),
        ch('LVII', 'Transposição para instrumentos transpositores', 381), ch('LVIII', 'Notação moderna', 388), ch('CODA', 'Coda', 393),
        ch('RESP', 'Exercícios: respostas', 398), ch('BIBL', 'Bibliografia', 411)
      ]
    },
    chediak: {
      id: 'chediak', short: 'Chediak', title: 'Harmonia & Improvisação', author: 'Almir Chediak', volume: 'vol. I', edition: 'páginas da 21ª edição: confira na sua',
      answers: 'respostas no próprio livro (parte III, p. 171; músicas da parte IV no final)',
      chapters: [
        ch('I.I', 'Música', 41), ch('I.II', 'Som', 41), ch('I.III', 'Natureza física do som', 41), ch('I.IV', 'Série harmônica', 42),
        ch('I.V', 'Diagrama do braço do violão', 43), ch('I.VI', 'Pauta, linhas suplementares e clave', 43), ch('I.VII', 'Notação', 46),
        ch('I.VIII', 'Cordas soltas na pauta', 47), ch('I.IX', 'Extensão', 47), ch('I.X', 'Valores', 48), ch('I.XI', 'Ligaduras e pontos', 49),
        ch('I.XII', 'Compasso', 50), ch('I.XIII', 'Identificação do compasso', 52), ch('I.XIV', 'Compasso simples', 53), ch('I.XV', 'Compasso composto', 53),
        ch('I.XVI', 'Compassos correspondentes', 54), ch('I.XVII', 'Barra de compasso', 55), ch('I.XVIII', 'Sinais de repetição', 55),
        ch('I.XIX', 'Intervalo, tom e semitom', 57), ch('I.XX', 'Acidentes', 59), ch('I.XXI', 'Notas do piano na pauta', 60), ch('I.XXII', 'Notas do violão na pauta', 62),
        ch('I.XXIII', 'Escala', 63), ch('I.XXIV', 'Sustenidos, bemóis e ciclo das quintas', 65), ch('I.XXV', 'Armadura de clave', 66),
        ch('I.XXVI', 'Classificação dos intervalos', 67), ch('I.XXVII', 'Escala menor natural', 71),
        ch('II.I', 'Acorde e acorde arpejado', 75), ch('II.II', 'Cifras'), ch('II.III', 'Formação dos acordes', 79), ch('II.IV', 'Posição fundamental', 82),
        ch('II.V', 'Inversões', 82), ch('II.VI', 'Tonalidade, tom e categorias de acordes', 84), ch('II.VII', 'Trítono e resoluções', 87),
        ch('II.VIII', 'Função tonal', 91), ch('II.IX', 'Qualidade funcional', 92), ch('II.X', 'Tríades e tétrades diatônicas no tom maior'),
        ch('II.XI', 'Acordes não diatônicos'), ch('II.XII', 'Acordes diatônicos no tom menor', 94), ch('II.XIII', 'Tabela de funções e graus', 96),
        ch('II.XIV', 'Acordes mais usados', 96), ch('II.XV', 'Subdominante menor', 97), ch('II.XVI', 'Acorde de empréstimo modal', 97),
        ch('II.XVII', 'Preparação do I', 98), ch('II.XVIII', 'Preparação dos outros graus', 99), ch('II.XIX', 'II secundário e auxiliar', 100),
        ch('II.XX', 'Notação analítica', 100), ch('II.XXI', 'Acordes diminutos', 102), ch('II.XXII', 'Diminuto de passagem', 103),
        ch('II.XXIII', 'Resolução deceptiva', 104), ch('II.XXIV', 'Acordes 7(4)', 105), ch('II.XXV', 'Resolução de passagem', 106),
        ch('II.XXVI', 'Tom secundário', 106), ch('II.XXVII', 'Resolução final', 106), ch('II.XXVIII', 'Dominantes estendidos, II-V e SubV', 107),
        ch('II.XXIX', 'Acordes interpolados', 108), ch('II.XXX', 'Figura analítica do II secundário', 108), ch('II.XXXI', 'Quando usar figuras na análise', 109),
        ch('II.XXXII', 'Cadência harmônica', 109), ch('II.XXXIII', 'Resolução direta e indireta do dominante', 111),
        ch('II.XXXIV', 'Sétimas de dominante sem função dominante', 111), ch('II.XXXV', 'Modulação', 116), ch('II.XXXVI', 'Harmonia modal', 120),
        ch('II.XXXVII', 'Exercícios'),
        ch('III.I', 'Intervalos no braço a partir da fundamental', 135), ch('III.II', 'Exercícios de formação e identificação de acordes', 139),
        ch('III.III', 'Respostas', 171),
        ch('IV.I', 'Graus no braço', 181), ch('IV.II', 'Progressões diatônicas e músicas analisadas', 183),
        ch('V.I', 'Escalas modais', 337), ch('V.II', 'Escalas dos acordes'), ch('V.III', 'Dominantes alterados'), ch('V.IV', 'Escalas dos dominantes alterados'),
        ch('V.V', 'Tabela de notação enarmônica'), ch('V.VI', 'Escalas equivalentes', 347), ch('V.VII', 'Escala pentatônica'),
        ch('V.VIII', 'Pentatônica na improvisação', 348), ch('V.IX', 'Notas de cor dos acordes maiores e menores', 349), ch('V.X', 'Preparação', 350),
        ch('V.XI', 'Preparação'), ch('V.XII', 'Tabela geral dos acordes')
      ]
    },
    guest: {
      id: 'guest', short: 'Guest', title: 'Harmonia: Método Prático', author: 'Ian Guest', volume: 'vol. 1', edition: 'citado por seção',
      answers: 'exercícios e áudios do próprio livro',
      chapters: [
        ch('preliminares-a', 'Preliminares: notas, escalas, intervalos e tons'), ch('preliminares-b', 'Acordes: estrutura e cifragem'),
        ch('modal-tonal', 'Modal x tonal'), ch('tom-maior', 'Harmonia no tom maior'), ch('escalas-acordes', 'Escalas de acordes'),
        ch('dominantes', 'Dominantes estendidos'), ch('cifragem', 'Cifragem: compromisso com a simplicidade'), ch('tom-menor', 'Harmonia no tom menor'),
        ch('apendice', 'Apêndice')
      ]
    }
  };

  function chapter(src, cap) {
    var s = SOURCES[src];
    if (!s) return null;
    for (var i = 0; i < s.chapters.length; i++) if (s.chapters[i].cap === cap) return s.chapters[i];
    return null;
  }
  function indexOf(src, cap) {
    var list = SOURCES[src].chapters;
    for (var i = 0; i < list.length; i++) if (list[i].cap === cap) return i;
    return -1;
  }
  /* Páginas de uma referência: do início do capítulo até a véspera do próximo capítulo com página. */
  function pagesFor(ref) {
    var list = SOURCES[ref.src].chapters;
    var a = indexOf(ref.src, ref.cap), b = ref.to ? indexOf(ref.src, ref.to) : a;
    if (a < 0 || b < 0) return '';
    var start = null;
    for (var i = a; i <= b && start === null; i++) if (list[i].page) start = list[i].page;
    if (start === null) return '';
    var end = null;
    for (var j = b + 1; j < list.length; j++) if (list[j].page) { end = list[j].page - 1; break; }
    if (end === null || end <= start) return String(start);
    return start + '–' + end;
  }
  function refKey(ref) { return ref.src + ':' + ref.cap + (ref.to ? '-' + ref.to : ''); }
  function roman(cap) { return cap.indexOf('.') >= 0 ? cap.split('.')[1] : cap; }
  /* "Med, cap. XI, p. 71–74". pageFixes: páginas corrigidas pelo usuário, por refKey. */
  function refLabel(ref, pageFixes) {
    var s = SOURCES[ref.src];
    var fixed = pageFixes && pageFixes[refKey(ref)];
    var pages = fixed || pagesFor(ref);
    var where;
    if (ref.src === 'guest') where = 'seção “' + chapter('guest', ref.cap).title + '”';
    else if (ref.src === 'chediak') {
      var part = ref.cap.split('.')[0];
      where = 'parte ' + part + ', ' + (ref.to ? 'caps. ' + roman(ref.cap) + ' a ' + roman(ref.to) : 'cap. ' + roman(ref.cap));
    } else where = ref.to ? 'caps. ' + ref.cap + ' a ' + ref.to : 'cap. ' + ref.cap;
    return s.short + ', ' + where + (pages ? ', p. ' + pages : '');
  }
  function refTitle(ref) {
    var a = chapter(ref.src, ref.cap);
    if (!ref.to) return a ? a.title : '';
    var b = chapter(ref.src, ref.to);
    return a.title + ' … ' + b.title;
  }

  function R(src, cap, to, main) { return { src: src, cap: cap, to: to || undefined, main: !!main }; }
  var MED_EX = 'Se o capítulo tiver exercícios, faça e confira nas respostas do Med (p. 398).';
  var CHE_EX = 'Faça os exercícios indicados no Chediak e confira nas respostas do próprio livro.';
  function U(id, track, title, refs, skills, bookExercises, apply) {
    return { id: id, track: track, title: title, refs: refs, skills: skills, bookExercises: bookExercises || '', apply: apply || '' };
  }

  var UNITS = [
    /* ---------- Altura: fundamentos (Med) ---------- */
    U('a-pauta', 'altura', 'Notas, pauta e claves de Sol e Fá', [R('med', 'II', 0, 1), R('med', 'III', 0, 1), R('chediak', 'I.VI', 'I.VIII')],
      ['nota-sol', 'nota-fa', 'leitura-sol-grupo', 'leitura-fa-grupo'], MED_EX, 'No baixo, leia as notas na clave de Fá antes de tocar; no violão, na clave de Sol.'),
    U('a-semitom', 'altura', 'Semitom, tom, alterações e enarmonia', [R('med', 'V', 0, 1), R('med', 'XIV', 0, 1), R('chediak', 'I.XIX', 'I.XX')],
      ['semitom', 'enarmonia'], MED_EX, 'Encontre no braço do violão e do baixo os pares enarmônicos: Fá♯ e Sol♭, Dó♯ e Ré♭.'),
    U('a-intervalos', 'altura', 'Intervalos justos, maiores e menores', [R('med', 'X', 0, 1), R('chediak', 'I.XXVI'), R('guest', 'preliminares-a')],
      ['intervalo-simples', 'intervalo-construir'], MED_EX, 'Toque cada intervalo a partir de uma nota no violão e no baixo, dizendo o nome.'),
    U('a-aumdim', 'altura', 'Intervalos aumentados e diminutos', [R('med', 'XI', 0, 1)],
      ['intervalo-aumdim', 'intervalo-construir'], MED_EX, 'Ache o trítono (4ª aumentada e 5ª diminuta) no braço e ouça a tensão.'),
    U('a-compostos', 'altura', 'Intervalos compostos e inversão', [R('med', 'XII', 0, 1), R('med', 'XIII', 0, 1)],
      ['intervalo-composto', 'intervalo-inversao'], MED_EX, 'Toque 9ªs e 10ªs no violão: são as tensões dos acordes que você já toca.'),
    U('a-serie', 'altura', 'Série harmônica, consonância e dissonância', [R('med', 'XVI', 0, 1), R('med', 'XVII', 0, 1), R('chediak', 'I.IV')],
      ['harmonico', 'consonancia'], MED_EX, 'Toque os harmônicos naturais do violão nas casas 12, 7 e 5 e diga que nota soa.'),
    U('a-escalas-maiores', 'altura', 'Graus, escalas maiores e armaduras', [R('med', 'XV', 0, 1), R('med', 'XVIII', 0, 1), R('chediak', 'I.XXIII', 'I.XXV')],
      ['graus-nomes', 'armadura', 'armadura-tom', 'escala-maior'], MED_EX, 'Toque a escala da semana dizendo o nome de cada grau: tônica, supertônica, mediante…'),
    U('a-menores', 'altura', 'Escalas menores: natural, harmônica e melódica', [R('med', 'XXI', 0, 1), R('chediak', 'I.XXVII')],
      ['escala-menor', 'relativo-homonimo'], MED_EX, 'Toque Lá menor nas três formas e ouça o que muda no 6º e no 7º grau.'),
    U('a-maior-harm', 'altura', 'Escala maior harmônica e melódica', [R('med', 'XXIII', 0, 1)],
      ['maior-harmonica', 'escala-menor'], MED_EX, 'Compare no instrumento Dó maior natural e Dó maior harmônica (com Lá♭).'),
    U('a-vizinhos', 'altura', 'Tons vizinhos e modulação', [R('med', 'XXIV', 0, 1), R('med', 'XXV', 0, 1)],
      ['tons-vizinhos', 'relativo-homonimo', 'armadura-tom'], MED_EX, 'Numa música do repertório, encontre um trecho que vai para um tom vizinho.'),
    U('a-transporte', 'altura', 'Transporte', [R('med', 'XXVII', 0, 1)],
      ['transporte'], MED_EX, 'Transporte a progressão da semana para outro tom e toque nos dois.'),
    U('a-modos', 'altura', 'Modos litúrgicos', [R('med', 'XXVI', 0, 1), R('med', 'XXIX', 0, 1)],
      ['modo-grau', 'modo-notas'], MED_EX, 'Toque Ré dórico e Mi frígio só nas teclas brancas, ou no braço, e compare.'),
    U('a-artificiais', 'altura', 'Escalas artificiais e exóticas', [R('med', 'XXXI', 0, 1), R('med', 'XXXV', 0, 1)],
      ['pentatonica', 'tons-inteiros'], MED_EX, 'Improvise com a pentatônica maior da semana e depois com a escala de tons inteiros.'),
    U('a-triades', 'altura', 'Tríades: formação, inversões e cifragem', [R('med', 'XL', 'XLIII', 1), R('chediak', 'II.I', 'II.V', 1), R('guest', 'preliminares-b')],
      ['triade-notas', 'triade-tipo', 'triade-cifra', 'inversao-acorde'], MED_EX + ' ' + CHE_EX, 'Toque cada tríade do campo da semana nas três inversões.'),
    U('a-vozes', 'altura', 'Movimento das vozes e acordes a quatro vozes', [R('med', 'XLIX', 0, 1), R('med', 'L', 0, 1)],
      ['movimento-vozes', 'inversao-acorde'], MED_EX, 'Na progressão da semana, mantenha as notas comuns e mova as outras o mínimo.'),
    U('a-tetrades', 'altura', 'Acordes de sétima', [R('med', 'LI', 'LIII', 1), R('chediak', 'II.X')],
      ['tetrade-notas', 'tetrade-cifra', 'campo-tetrades'], MED_EX, 'Toque o campo harmônico em tétrades e diga as notas de cada acorde.'),
    U('a-nona', 'altura', 'Acordes de nona e outros acordes', [R('med', 'LIV', 'LVI', 1)],
      ['tensoes', 'tetrade-cifra'], MED_EX, 'Acrescente a 9ª aos acordes da progressão e ouça a diferença.'),
    /* ---------- Altura: harmonia funcional (Chediak, com Guest) ---------- */
    U('h-funcoes', 'altura', 'Funções harmônicas e trítono', [R('chediak', 'II.VI', 'II.IX', 1), R('chediak', 'II.XIII', 'II.XIV', 1), R('guest', 'tom-maior')],
      ['funcao', 'tritono', 'campo-tetrades'], CHE_EX, 'Na quinta-feira, analise uma música da parte IV do Chediak e confira nas respostas.'),
    U('h-menor', 'altura', 'Harmonia no tom menor', [R('chediak', 'II.XII', 0, 1), R('chediak', 'II.XV', 0, 1), R('guest', 'tom-menor')],
      ['campo-menor', 'escala-menor'], CHE_EX, 'Toque O Mundo É um Moinho e identifique os acordes do tom menor.'),
    U('h-emprestimo', 'altura', 'Empréstimo modal', [R('chediak', 'II.XVI', 0, 1), R('guest', 'modal-tonal')],
      ['emprestimo'], CHE_EX, 'Troque o IV por um IVm na progressão da semana e ouça o efeito.'),
    U('h-secundarias', 'altura', 'Preparações e dominantes secundárias', [R('chediak', 'II.XVII', 'II.XX', 1), R('chediak', 'II.XXVIII', 0, 1), R('guest', 'dominantes')],
      ['dominante-secundaria', 'ii-cadencial'], CHE_EX, 'Prepare cada acorde da progressão com o seu V7 e depois com o II-V.'),
    U('h-diminutos', 'altura', 'Diminutos, resoluções e SubV', [R('chediak', 'II.XXI', 'II.XXV', 1), R('chediak', 'II.XXXIII', 'II.XXXIV')],
      ['diminuto', 'subv'], CHE_EX, 'Troque um V7 pelo SubV7 e use um diminuto de passagem entre dois acordes.'),
    U('h-modulacao', 'altura', 'Modulação', [R('chediak', 'II.XXXV', 0, 1), R('med', 'XXV')],
      ['acorde-comum', 'tons-vizinhos'], CHE_EX, 'Crie quatro compassos que modulem para um tom vizinho usando um acorde comum.'),
    U('h-modal', 'altura', 'Harmonia modal', [R('chediak', 'II.XXXVI', 0, 1), R('guest', 'modal-tonal'), R('med', 'XXVI')],
      ['modo-caracteristica', 'modo-grau'], CHE_EX, 'Componha uma frase em Ré dórico destacando a 6ª maior.'),
    U('h-escalas-acorde', 'altura', 'Escalas de acordes para improvisar', [R('chediak', 'V.I', 'V.IX', 1), R('guest', 'escalas-acordes')],
      ['escala-de-acorde', 'pentatonica'], CHE_EX, 'Improvise sobre o II-V-I usando a escala de cada acorde.'),

    /* ---------- Ritmo ---------- */
    U('r-valores', 'ritmo', 'Valores, pontos e ligaduras', [R('med', 'IV', 0, 1), R('med', 'VI', 'VIII', 1), R('chediak', 'I.X', 'I.XI')],
      ['valores'], MED_EX, 'Leia o ritmo de uma partitura falando as sílabas e depois toque numa nota só.'),
    U('r-compasso', 'ritmo', 'Compasso simples e composto', [R('med', 'XIX', 0, 1), R('chediak', 'I.XII', 'I.XVI')],
      ['compasso-tipo', 'compasso-composto'], MED_EX, 'Toque a mesma levada em 2/4 e em 6/8 e compare.'),
    U('r-metrica', 'ritmo', 'Métrica, síncope e contratempo', [R('med', 'XX', 0, 1), R('med', 'XXII', 0, 1)],
      ['tempos-fortes', 'sincope'], MED_EX, 'Encontre síncopes no samba e na bossa nova do repertório.'),
    U('r-quialteras', 'ritmo', 'Quiálteras', [R('med', 'XXXII', 0, 1)],
      ['quialteras', 'valores'], MED_EX, 'Alterne colcheias e tercinas com o metrônomo a 60.'),
    U('r-andamento', 'ritmo', 'Andamento e teoria “alemã” dos compassos', [R('med', 'XXX', 0, 1), R('med', 'XXVIII')],
      ['andamento', 'compasso-composto'], MED_EX, 'Toque o mesmo trecho em Andante e em Allegro, com metrônomo.'),
    U('r-dinamica', 'ritmo', 'Dinâmica, expressão e abreviaturas', [R('med', 'XXXIII', 0, 1), R('med', 'XXXIV', 0, 1), R('med', 'XXXVI')],
      ['dinamica'], MED_EX, 'Toque uma frase em pp, mf e ff e grave as três.'),
    U('r-leitura', 'ritmo', 'Leitura contínua nas duas claves', [R('med', 'III', 0, 1)],
      ['leitura-sol-grupo', 'leitura-fa-grupo', 'nota-sol', 'nota-fa', 'valores'], '', 'Leia uma linha nova por dia, alternando violão (Sol) e baixo (Fá).'),

    /* ---------- Percepção (treino de ouvido, com fone) ---------- */
    U('o-altura', 'ouvido', 'Altura e contorno da melodia', [], ['ouvido-altura', 'ouvido-contorno'], '', 'Imagine a melodia e confira no violão: sobe, desce ou repete.'),
    U('o-int-1', 'ouvido', 'Intervalos: 3ª maior, 5ª e oitava', [R('med', 'X')], ['ouvido-int-1'], '', 'Toque os três intervalos no violão a partir de várias notas.'),
    U('o-int-2', 'ouvido', 'Intervalos: 2ª maior, 3ª menor e 4ª', [R('med', 'X')], ['ouvido-int-2'], '', 'Associe cada intervalo a uma música que você conhece.'),
    U('o-int-3', 'ouvido', 'Todos os intervalos, subindo e descendo', [R('med', 'X'), R('med', 'XI')], ['ouvido-int-3'], '', 'Ao ouvir uma melodia, tente nomear os saltos.'),
    U('o-int-harm', 'ouvido', 'Intervalos harmônicos (notas juntas)', [R('med', 'XVII')], ['ouvido-int-harm'], '', 'Toque duas cordas juntas e diga o intervalo antes de conferir.'),
    U('o-acordes-1', 'ouvido', 'Acorde maior ou menor', [R('med', 'XL')], ['ouvido-acorde-1'], '', 'Numa música do repertório, diga se cada acorde é maior ou menor.'),
    U('o-acordes-2', 'ouvido', 'Tríades: maior, menor, diminuta e aumentada', [R('med', 'XL'), R('med', 'XLI')], ['ouvido-acorde-2'], '', 'Toque as quatro tríades sobre a mesma fundamental e compare.'),
    U('o-tetrades', 'ouvido', 'Tétrades: 7M, 7, m7 e m7(b5)', [R('med', 'LI'), R('chediak', 'II.III')], ['ouvido-tetrade'], '', 'Toque o campo harmônico em tétrades ouvindo a cor de cada acorde.'),
    U('o-inversoes', 'ouvido', 'Inversões de tríades', [R('med', 'XLII')], ['ouvido-inversao'], '', 'Toque I, IV e V nas três posições e ouça o baixo.'),
    U('o-escalas-1', 'ouvido', 'Escala maior ou menor', [R('med', 'XVIII'), R('med', 'XXI')], ['ouvido-escala-1'], '', 'Toque Dó maior e Dó menor seguidas.'),
    U('o-escalas-2', 'ouvido', 'Escalas maior e menores', [R('med', 'XXI'), R('med', 'XXIII')], ['ouvido-escala-2'], '', 'Toque Lá menor nas três formas.'),
    U('o-modos', 'ouvido', 'Modos: dórico, frígio, lídio e mixolídio', [R('med', 'XXVI'), R('chediak', 'V.I')], ['ouvido-modos'], '', 'Improvise sobre um acorde fixo trocando o modo.'),
    U('o-graus-1', 'ouvido', 'Graus na tonalidade: 1, 3 e 5', [R('med', 'XV')], ['ouvido-grau-1'], '', 'Numa melodia conhecida, encontre a tônica e a quinta.'),
    U('o-graus-2', 'ouvido', 'Todos os graus na tonalidade', [R('med', 'XV')], ['ouvido-grau-2'], '', 'Imagine a escala a partir da tônica até a nota ouvida e confira no instrumento.'),
    U('o-prog-1', 'ouvido', 'Progressões: I-IV-V-I, I-V-I, II-V-I e I-VI-IV-V', [R('chediak', 'II.VIII'), R('guest', 'tom-maior')], ['ouvido-prog-1'], '', 'Tire de ouvido a progressão de uma música simples.'),
    U('o-prog-2', 'ouvido', 'Grau de cada acorde numa progressão', [R('chediak', 'IV.II')], ['ouvido-prog-2'], '', 'Ouça uma música da parte IV do Chediak e diga os graus antes de conferir.'),
    U('o-ditado', 'ouvido', 'Ditado melódico de 4 notas', [], ['ouvido-ditado'], '', 'Tire uma frase curta de uma música e escreva no Caderno.'),

    /* ---------- Consulta (leitura leve, sem prova) ---------- */
    U('c-som', 'consulta', 'Características da música e do som', [R('med', 'I', 0, 1), R('chediak', 'I.I', 'I.III')], []),
    U('c-claves-do', 'consulta', 'Claves de Dó', [R('med', 'IX', 0, 1)], []),
    U('c-chediak-braco', 'consulta', 'Intervalos e acordes no braço do violão', [R('chediak', 'III.I', 'III.III', 1)], []),
    U('c-apojatura', 'consulta', 'Ornamentos: apojatura (útil na flauta)', [R('med', 'XLIV', 0, 1)], []),
    U('c-mordente', 'consulta', 'Ornamentos: mordente e grupeto', [R('med', 'XLV', 'XLVI', 1)], []),
    U('c-trinado', 'consulta', 'Ornamentos: trinado, arpejo, glissando e portamento', [R('med', 'XLVII', 'XLVIII', 1)], []),
    U('c-termos', 'consulta', 'Termos especiais', [R('med', 'XXXVII', 0, 1)], []),
    U('c-escala-geral', 'consulta', 'Escala geral e nomenclatura das notas', [R('med', 'XXXVIII', 'XXXIX', 1)], []),
    U('c-transpositores', 'consulta', 'Instrumentos transpositores', [R('med', 'LVII', 0, 1)], []),
    U('c-notacao', 'consulta', 'Notação moderna', [R('med', 'LVIII', 0, 1)], [])
  ];

  var byId = {};
  UNITS.forEach(function (u) { byId[u.id] = u; });
  function unitById(id) { return byId[id] || null; }
  function unitsOf(track) { return UNITS.filter(function (u) { return u.track === track; }); }

  C.books = {
    SOURCES: SOURCES, UNITS: UNITS, chapter: chapter, pagesFor: pagesFor, refKey: refKey, refLabel: refLabel, refTitle: refTitle,
    unitById: unitById, unitsOf: unitsOf
  };
})(typeof window !== 'undefined' ? window : globalThis);
