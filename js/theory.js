/* Compasso — motor de teoria: soletração correta de notas, acordes e perguntas de revisão. */
(function (g) {
  'use strict';
  var C = (g.Compasso = g.Compasso || {});

  var LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  var NATURAL = [0, 2, 4, 5, 7, 9, 11];
  var PT = ['Dó', 'Ré', 'Mi', 'Fá', 'Sol', 'Lá', 'Si'];

  function note(str) {
    var l = LETTERS.indexOf(str[0].toUpperCase());
    if (l < 0) throw new Error('Nota inválida: ' + str);
    var rest = str.slice(1), a = 0;
    for (var i = 0; i < rest.length; i++) {
      if (rest[i] === '#' || rest[i] === '♯') a++;
      else if (rest[i] === 'b' || rest[i] === '♭') a--;
    }
    return { l: l, a: a };
  }
  function pc(n) { return (((NATURAL[n.l] + n.a) % 12) + 12) % 12; }
  /* Sobe `steps` letras e `semis` semitons, preservando a grafia correta. */
  function up(n, steps, semis) {
    var l2 = (n.l + steps) % 7;
    var target = (pc(n) + semis) % 12;
    var a = target - NATURAL[l2];
    if (a > 6) a -= 12;
    if (a < -6) a += 12;
    return { l: l2, a: a };
  }
  function acc(a, sharp, flat) {
    if (a > 0) return new Array(a + 1).join(sharp);
    if (a < 0) return new Array(-a + 1).join(flat);
    return '';
  }
  function pt(n) { return PT[n.l] + acc(n.a, '♯', '♭'); }
  function cifra(n) { return LETTERS[n.l] + acc(n.a, '#', 'b'); }

  var CHORDS = {
    '': { name: 'maior', iv: [[0, 0], [2, 4], [4, 7]] },
    'm': { name: 'menor', iv: [[0, 0], [2, 3], [4, 7]] },
    '7M': { name: 'com sétima maior', iv: [[0, 0], [2, 4], [4, 7], [6, 11]] },
    'm7': { name: 'menor com sétima', iv: [[0, 0], [2, 3], [4, 7], [6, 10]] },
    '7': { name: 'dominante', iv: [[0, 0], [2, 4], [4, 7], [6, 10]] },
    'm7(b5)': { name: 'meio diminuto', iv: [[0, 0], [2, 3], [4, 6], [6, 10]] },
    '(#5)': { name: 'aumentado', iv: [[0, 0], [2, 4], [4, 8]] },
    '°': { name: 'diminuto', iv: [[0, 0], [2, 3], [4, 6]] },
    '°7': { name: 'diminuto com sétima', iv: [[0, 0], [2, 3], [4, 6], [6, 9]] },
    'm(7M)': { name: 'menor com sétima maior', iv: [[0, 0], [2, 3], [4, 7], [6, 11]] }
  };
  /* Cifra no padrão do Chediak. A tríade diminuta é escrita m(b5); o diminuto de sétima, °. */
  function chordSymbol(root, quality) {
    var r = typeof root === 'string' ? note(root) : root;
    if (quality === '°') return cifra(r) + 'm(b5)';
    if (quality === '°7') return cifra(r) + '°';
    return cifra(r) + quality;
  }

  /* ---------- Intervalos ---------- */
  var BASE_SEMIS = [0, 2, 4, 5, 7, 9, 11];          /* do uníssono à 7ª, nas formas justa ou maior */
  var PERFECT = [true, false, false, true, true, false, false];
  var Q_NAME = { J: 'justa', M: 'maior', m: 'menor', A: 'aumentada', d: 'diminuta' };
  function qualityOffset(simpleIdx, q) {
    if (PERFECT[simpleIdx]) return { J: 0, A: 1, d: -1 }[q];
    return { M: 0, m: -1, A: 1, d: -2 }[q];
  }
  function intervalLabel(number, q) {
    if (number === 1) return q === 'J' ? 'uníssono' : 'uníssono ' + (q === 'A' ? 'aumentado' : 'diminuto');
    return number + 'ª ' + Q_NAME[q];
  }
  /* Sobe um intervalo pelo nome: número (1 a 15) e qualidade (J, M, m, A, d). */
  function intervalUp(n, number, q) {
    var idx = (number - 1) % 7;
    var off = qualityOffset(idx, q);
    if (off === undefined) throw new Error('Qualidade ' + q + ' não existe para ' + number + 'ª');
    return up(n, idx, ((BASE_SEMIS[idx] + off) % 12 + 12) % 12);
  }
  /* Nome do intervalo de a até b, b acima de a; octaves soma oitavas (intervalos compostos). */
  function intervalName(a, b, octaves) {
    octaves = octaves || 0;
    var steps = (b.l - a.l + 7) % 7;
    var semis = (pc(b) - pc(a) + 12) % 12;
    var off = semis - BASE_SEMIS[steps];
    if (off > 6) off -= 12;
    if (off < -6) off += 12;
    var q = null;
    if (PERFECT[steps]) q = { 0: 'J', 1: 'A', '-1': 'd' }[off];
    else q = { 0: 'M', '-1': 'm', 1: 'A', '-2': 'd' }[off];
    var number = steps + 1 + 7 * octaves;
    return { number: number, quality: q, label: q ? intervalLabel(number, q) : '?' };
  }

  /* ---------- Armaduras ---------- */
  var SHARP_ORDER = ['F', 'C', 'G', 'D', 'A', 'E', 'B'];
  var FLAT_ORDER = ['B', 'E', 'A', 'D', 'G', 'C', 'F'];
  var MAJ_SHARP = ['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'C#'];
  var MAJ_FLAT = ['C', 'F', 'Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb'];
  function keySignature(key, mode) {
    var major = mode === 'menor' ? cifra(up(note(key), 2, 3)) : cifra(note(key));
    var i = MAJ_SHARP.indexOf(major), j = MAJ_FLAT.indexOf(major);
    if (i > 0) return { count: i, type: '♯', notes: SHARP_ORDER.slice(0, i).map(function (l) { return pt(note(l + '#')); }) };
    if (j > 0) return { count: j, type: '♭', notes: FLAT_ORDER.slice(0, j).map(function (l) { return pt(note(l + 'b')); }) };
    return { count: 0, type: '', notes: [] };
  }
  function keyFromSignature(count, type) {
    var maj = count === 0 ? 'C' : (type === '♯' ? MAJ_SHARP : MAJ_FLAT)[count];
    return { major: pt(note(maj)) + ' maior', minor: pt(relativeMinor(maj)) + ' menor', majorKey: maj };
  }

  /* ---------- Escalas menores e modos ---------- */
  var MINOR_SEMIS = { natural: [0, 2, 3, 5, 7, 8, 10], harmonica: [0, 2, 3, 5, 7, 8, 11], melodica: [0, 2, 3, 5, 7, 9, 11] };
  function minorScale(key, form) {
    var r = note(key);
    return MINOR_SEMIS[form || 'natural'].map(function (s, i) { return up(r, i, s); });
  }
  var MODES = ['jonio', 'dorico', 'frigio', 'lidio', 'mixolidio', 'eolio', 'locrio'];
  var MODE_NAMES = { jonio: 'jônio', dorico: 'dórico', frigio: 'frígio', lidio: 'lídio', mixolidio: 'mixolídio', eolio: 'eólio', locrio: 'lócrio' };
  function modeScale(root, mode) {
    var i = MODES.indexOf(mode), r = note(root);
    var major = [0, 2, 4, 5, 7, 9, 11];
    return major.map(function (_, k) {
      var s = (major[(i + k) % 7] - major[i] + 12) % 12;
      return up(r, k, s);
    });
  }
  function chordNotes(root, quality) {
    var r = typeof root === 'string' ? note(root) : root;
    return CHORDS[quality].iv.map(function (x) { return up(r, x[0], x[1]); });
  }

  var MAJOR_STEPS = [[0, 0], [1, 2], [2, 4], [3, 5], [4, 7], [5, 9], [6, 11]];
  function majorScale(key) {
    var r = note(key);
    return MAJOR_STEPS.map(function (x) { return up(r, x[0], x[1]); });
  }
  var FIELD_Q = ['7M', 'm7', 'm7', '7M', '7', 'm7', 'm7(b5)'];
  var ROMAN = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii'];
  function harmonicField(key) {
    return majorScale(key).map(function (n, i) {
      return { grau: ROMAN[i], cifra: cifra(n) + FIELD_Q[i], notas: chordNotes(n, FIELD_Q[i]).map(pt) };
    });
  }
  function relativeMinor(key) { return up(note(key), 5, 9); }
  function twoFiveOne(key) {
    var f = harmonicField(key);
    return [f[1].cifra, f[4].cifra, f[0].cifra];
  }

  var KEYS = ['C', 'G', 'D', 'A', 'E', 'F', 'Bb', 'Eb', 'Ab', 'B', 'Db'];
  var ROOTS = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'Bb', 'Eb', 'F#', 'Ab', 'C#'];
  function keyName(k) { return pt(note(k)) + ' maior'; }

  function pick(arr, rng) { return arr[Math.floor(rng() * arr.length)]; }

  var GENERATORS = [
    function (rng) {
      var k = pick(ROOTS, rng), n = note(k);
      return { q: 'Qual é a terça maior de ' + pt(n) + '?', a: pt(up(n, 2, 4)) };
    },
    function (rng) {
      var k = pick(ROOTS, rng), n = note(k);
      return { q: 'Qual é a quinta justa de ' + pt(n) + '?', a: pt(up(n, 4, 7)) };
    },
    function (rng) {
      var k = pick(ROOTS, rng), qual = pick(['m7', '7', '7M', 'm7(b5)'], rng);
      return { q: 'Quais notas formam ' + cifra(note(k)) + qual + '?', a: chordNotes(k, qual).map(pt).join(', ') };
    },
    function (rng) {
      var k = pick(KEYS, rng);
      return { q: 'Qual é o relativo menor de ' + keyName(k) + '?', a: pt(relativeMinor(k)) + ' menor' };
    },
    function (rng) {
      var k = pick(KEYS, rng);
      return { q: 'Qual é o II-V-I de ' + keyName(k) + '?', a: twoFiveOne(k).join(' | ') };
    },
    function (rng) {
      var k = pick(KEYS, rng), i = Math.floor(rng() * 7);
      var f = harmonicField(k);
      return { q: 'Qual é o acorde do grau ' + f[i].grau + ' em ' + keyName(k) + '?', a: f[i].cifra + ' (' + f[i].notas.join(', ') + ')' };
    },
    function (rng) {
      var k = pick(KEYS, rng);
      var acc = majorScale(k).filter(function (n) { return n.a !== 0; }).map(pt);
      return { q: 'Quais acidentes tem a escala de ' + keyName(k) + '?', a: acc.length ? acc.join(', ') : 'Nenhum' };
    }
  ];
  function reviewQuestion(rng) {
    rng = rng || Math.random;
    return pick(GENERATORS, rng)(rng);
  }

  C.theory = {
    note: note, up: up, pt: pt, cifra: cifra, chordNotes: chordNotes, majorScale: majorScale,
    harmonicField: harmonicField, relativeMinor: relativeMinor, twoFiveOne: twoFiveOne,
    keyName: keyName, reviewQuestion: reviewQuestion,
    pc: pc, CHORDS: CHORDS, chordSymbol: chordSymbol,
    intervalUp: intervalUp, intervalName: intervalName, intervalLabel: intervalLabel,
    keySignature: keySignature, keyFromSignature: keyFromSignature, MAJ_SHARP: MAJ_SHARP, MAJ_FLAT: MAJ_FLAT,
    minorScale: minorScale, modeScale: modeScale, MODES: MODES, MODE_NAMES: MODE_NAMES, ROMAN: ROMAN, FIELD_Q: FIELD_Q
  };
})(typeof window !== 'undefined' ? window : globalThis);
