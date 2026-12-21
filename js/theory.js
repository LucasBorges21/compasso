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
    'm7(b5)': { name: 'meio diminuto', iv: [[0, 0], [2, 3], [4, 6], [6, 10]] }
  };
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
    keyName: keyName, reviewQuestion: reviewQuestion
  };
})(typeof window !== 'undefined' ? window : globalThis);
