/* Compasso — questões geradas para a trilha teórica.
   Cada gerador devolve {prompt, options, answer, explain, staff?, check?}.
   As respostas saem do motor de teoria (theory.js); nada é copiado dos livros. */
(function (g) {
  'use strict';
  var C = (g.Compasso = g.Compasso || {});
  var T = C.theory;

  /* ---------- utilidades ---------- */
  function pick(arr, rng) { return arr[Math.floor(rng() * arr.length)]; }
  function shuffle(arr, rng) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  /* Monta a questão: até 3 distratores distintos da resposta, opções embaralhadas. */
  function Q(rng, prompt, answer, distractors, explain, extra) {
    var seen = {}; seen[answer] = 1;
    var ds = shuffle(distractors, rng).filter(function (d) {
      if (d == null || d === '' || seen[d]) return false;
      seen[d] = 1; return true;
    }).slice(0, 3);
    var q = { prompt: prompt, answer: answer, options: shuffle([answer].concat(ds), rng), explain: explain };
    if (extra) Object.keys(extra).forEach(function (k) { q[k] = extra[k]; });
    return q;
  }
  var pt = T.pt, N = T.note;
  function notesStr(ns) { return ns.map(pt).join(', '); }
  var NATS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  var ROOTS = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'Bb', 'Eb', 'Ab', 'F#', 'C#', 'Db'];
  var KEYS = ['C', 'G', 'D', 'A', 'E', 'B', 'F', 'Bb', 'Eb', 'Ab', 'Db'];
  var MINOR_KEYS = ['A', 'E', 'B', 'D', 'G', 'C', 'F', 'F#', 'C#'];
  function keyPt(k) { return pt(N(k)); }
  /* Outras grafias próximas de uma nota: mesma letra com outro acidente e nota vizinha. */
  function nearNotes(n) {
    return [{ l: n.l, a: n.a + 1 }, { l: n.l, a: n.a - 1 }, T.up(n, 1, 0), T.up(n, 6, 0), { l: (n.l + 1) % 7, a: n.a }, { l: (n.l + 6) % 7, a: n.a }]
      .filter(function (x) { return Math.abs(x.a) <= 2; }).map(pt);
  }

  /* ---------- pauta ---------- */
  var BASE_POS = { sol: 4 * 7 + 2, fa: 2 * 7 + 4 };   /* Mi4 e Sol2 na 1ª linha */
  function staffPos(clef, n) { return n.oct * 7 + n.l - BASE_POS[clef]; }
  function staffPosText(p) {
    if (p >= 0 && p <= 8) return p % 2 === 0 ? (p / 2 + 1) + 'ª linha' : ((p - 1) / 2 + 1) + 'º espaço';
    if (p === -1) return 'espaço logo abaixo da pauta';
    if (p === 9) return 'espaço logo acima da pauta';
    if (p < 0) return p % 2 === 0 ? (-p / 2) + 'ª linha suplementar inferior' : 'espaço abaixo da ' + ((-p - 1) / 2) + 'ª linha suplementar inferior';
    return p % 2 === 0 ? ((p - 8) / 2) + 'ª linha suplementar superior' : 'espaço acima da ' + ((p - 9) / 2) + 'ª linha suplementar superior';
  }
  function noteOnStaff(clef, rng) {
    var lo = clef === 'sol' ? 4 * 7 + 0 : 2 * 7 + 2;   /* Dó4 ou Mi2 */
    var abs = lo + Math.floor(rng() * 15);
    return { l: abs % 7, a: 0, oct: Math.floor(abs / 7) };
  }
  function readNote(clef) {
    return function (rng) {
      var n = noteOnStaff(clef, rng);
      var p = staffPos(clef, n);
      var ref = clef === 'sol' ? 'o Sol fica na 2ª linha' : 'o Fá fica na 4ª linha';
      return Q(rng, 'Que nota é esta na clave de ' + (clef === 'sol' ? 'Sol' : 'Fá') + '?', pt(n),
        NATS.map(function (l) { return pt(N(l)); }),
        pt(n) + ', na posição: ' + staffPosText(p) + '. Referência: ' + ref + '. Tente reconhecer de olhar, sem contar.',
        { staff: { clef: clef, l: n.l, a: 0, oct: n.oct } });
    };
  }

  /* Leitura em grupo: quatro notas seguidas, como num trecho de partitura. */
  function readGroup(clef) {
    return function (rng) {
      var lo = clef === 'sol' ? 4 * 7 + 0 : 2 * 7 + 2, hi = lo + 14;
      var abs = lo + 2 + Math.floor(rng() * 10), notes = [];
      for (var i = 0; i < 4; i++) {
        if (i > 0) {
          var step;
          do { step = pick([-3, -2, -1, 1, 1, 2, 2, 3, -1, 4, -4], rng); } while (abs + step < lo || abs + step > hi);
          abs += step;
        }
        notes.push({ l: abs % 7, a: 0, oct: Math.floor(abs / 7) });
      }
      var names = function (ns) { return ns.map(function (n) { return pt(n); }).join(', '); };
      var ans = names(notes);
      var mv = function (n, d) { var x = n.oct * 7 + n.l + d; return { l: ((x % 7) + 7) % 7, a: 0, oct: Math.floor(x / 7) }; };
      var shiftUp = notes.map(function (n) { return mv(n, 1); });
      var shiftDown = notes.map(function (n) { return mv(n, -1); });
      var oneWrong = notes.map(function (n, i) { return i === 2 ? mv(n, rng() < 0.5 ? 2 : -2) : n; });
      var swapped = [notes[0], notes[2], notes[1], notes[3]];
      return Q(rng, 'Leia o trecho na clave de ' + (clef === 'sol' ? 'Sol' : 'Fá') + ', da esquerda para a direita.', ans,
        [names(shiftUp), names(shiftDown), names(oneWrong), names(swapped)],
        'As notas são ' + ans + '. Leia pelo desenho: de uma linha para o espaço vizinho é a nota seguinte; de uma linha para a próxima linha, pula uma nota.',
        { staff: { clef: clef, notes: notes } });
    };
  }

  /* ---------- intervalos ---------- */
  var SIMPLE_Q = { 1: ['J'], 2: ['M', 'm'], 3: ['M', 'm'], 4: ['J'], 5: ['J'], 6: ['M', 'm'], 7: ['M', 'm'], 8: ['J'] };
  var ALT_Q = { 2: ['A'], 3: ['d'], 4: ['A', 'd'], 5: ['A', 'd'], 6: ['A'], 7: ['d'] };
  function semis(a, b) { return (T.pc(b) - T.pc(a) + 12) % 12; }
  function labelPool(number) {
    var out = [];
    [number - 1, number, number + 1].forEach(function (n) {
      if (n < 2 || n > 8) return;
      (SIMPLE_Q[n] || []).concat(ALT_Q[n] || []).forEach(function (q) { out.push(T.intervalLabel(n, q)); });
    });
    return out;
  }
  function intervalQuestion(rng, quals) {
    var a = N(pick(['C', 'D', 'E', 'F', 'G', 'A', 'B', 'Bb', 'Eb', 'F#'], rng));
    var number = pick(Object.keys(quals).map(Number), rng);
    var q = pick(quals[number], rng);
    var b = T.intervalUp(a, number, q);
    var octave = number === 8;
    var label = T.intervalName(a, b, octave ? 1 : 0).label;
    return Q(rng, 'Qual é o intervalo de ' + pt(a) + ' até ' + pt(b) + (octave ? ' da oitava seguinte' : '') + ', subindo?', label, labelPool(number),
      'De ' + pt(a) + ' a ' + pt(b) + ' são ' + number + ' nomes de nota e ' + (semis(a, b) + (octave ? 12 : 0)) + ' semitons: ' + label + '.',
      { check: { a: a, b: b, number: number, quality: q, octaves: octave ? 1 : 0 } });
  }
  function buildQuestion(rng, quals) {
    var a = N(pick(['C', 'D', 'E', 'F', 'G', 'A', 'Bb', 'Eb'], rng));
    var number = pick(Object.keys(quals).map(Number), rng);
    var q = pick(quals[number], rng);
    var b = T.intervalUp(a, number, q);
    var label = T.intervalLabel(number, q);
    return Q(rng, 'Qual nota fica uma ' + label + ' acima de ' + pt(a) + '?', pt(b), nearNotes(b),
      'Conte ' + number + ' nomes de nota a partir de ' + pt(a) + ' e ajuste os semitons: ' + semis(a, b) + ' semitons dão ' + pt(b) + '.');
  }
  /* Grafia mais simples do mesmo som (Cb → B, Bbb → A), para cifras que ninguém escreveria. */
  function simplest(n) {
    var c = [n, T.up(n, 1, 0), T.up(n, 6, 0)].filter(function (x) { return Math.abs(x.a) <= 1; });
    c.sort(function (x, y) { return Math.abs(x.a) - Math.abs(y.a) || x.a - y.a; });
    var best = c[0] || n;
    if (best.a === -1 && (best.l === 0 || best.l === 3)) return T.up(best, 6, 0);   /* Cb e Fb viram Si e Mi */
    if (best.a === 1 && (best.l === 2 || best.l === 6)) return T.up(best, 1, 0);    /* E# e B# viram Fá e Dó */
    return best;
  }
  function invertQ(q) { return { J: 'J', M: 'm', m: 'M', A: 'd', d: 'A' }[q]; }

  /* ---------- tons e escalas ---------- */
  var DEGREE_NAMES = ['tônica', 'supertônica', 'mediante', 'subdominante', 'dominante', 'superdominante', 'sensível'];
  function sigText(s) { return s.count ? s.count + s.type + ': ' + s.notes.join(', ') : 'nenhum acidente'; }
  function sigFor(count, type) {
    if (!count) return { count: 0, type: '', notes: [] };
    var k = T.keyFromSignature(count, type).majorKey;
    return T.keySignature(k, 'maior');
  }
  function majorName(k) { return keyPt(k) + ' maior'; }
  function minorName(k) { return keyPt(k) + ' menor'; }

  /* ---------- acordes ---------- */
  var TRIADS = { '': 'maior', 'm': 'menor', '°': 'diminuta', '(#5)': 'aumentada' };
  var TETRADS = ['7M', 'm7', '7', 'm7(b5)', '°7', 'm(7M)'];
  function chordQ(rng, root, quality) {
    return { root: N(root), quality: quality, notes: T.chordNotes(root, quality), symbol: T.chordSymbol(N(root), quality) };
  }
  function field(key) { return T.harmonicField(key); }

  var SKILLS = {
    /* ---------- leitura ---------- */
    'nota-sol': { label: 'Notas na clave de Sol', gen: readNote('sol') },
    'nota-fa': { label: 'Notas na clave de Fá', gen: readNote('fa') },
    'leitura-sol-grupo': { label: 'Leitura de trechos na clave de Sol', gen: readGroup('sol') },
    'leitura-fa-grupo': { label: 'Leitura de trechos na clave de Fá', gen: readGroup('fa') },

    /* ---------- semitom e enarmonia ---------- */
    'semitom': {
      label: 'Tom e semitom', gen: function (rng) {
        if (rng() < 0.5) {
          var a = N(pick(ROOTS, rng));
          var s = rng() < 0.5 ? 1 : 2;
          var b = T.up(a, 1, s);
          if (Math.abs(b.a) > 1) b = T.up(a, 1, s === 1 ? 2 : 1);   /* evita dobrados como Mi♯♯ */
          var real = semis(a, b);
          var ans = real === 1 ? 'Semitom' : real === 2 ? 'Tom' : 'Um tom e meio';
          return Q(rng, 'De ' + pt(a) + ' para ' + pt(b) + ' (subindo) é:', ans, ['Semitom', 'Tom', 'Um tom e meio', 'Uníssono'],
            'Entre ' + pt(a) + ' e ' + pt(b) + ' há ' + real + ' semitom' + (real > 1 ? 's' : '') + '.');
        }
        var n = N(pick(['C', 'D', 'E', 'F', 'G', 'A', 'B', 'Bb', 'Eb'], rng));
        var dia = T.up(n, 1, 1), chrom = { l: n.l, a: n.a + 1 };
        return Q(rng, 'Qual nota fica um semitom diatônico acima de ' + pt(n) + '? (o semitom diatônico muda o nome da nota)', pt(dia),
          [pt(chrom), pt(T.up(n, 1, 2)), pt({ l: (n.l + 1) % 7, a: n.a + 1 })],
          'O semitom diatônico usa a nota seguinte: ' + pt(n) + ' → ' + pt(dia) + '. O cromático manteria o nome: ' + pt(n) + ' → ' + pt(chrom) + '.');
      }
    },
    'enarmonia': {
      label: 'Enarmonia', gen: function (rng) {
        var n = N(pick(['C#', 'Db', 'D#', 'Eb', 'F#', 'Gb', 'G#', 'Ab', 'A#', 'Bb', 'E#', 'Fb', 'B#', 'Cb'], rng));
        var c1 = T.up(n, 1, 0), c2 = T.up(n, 6, 0);
        var ans = Math.abs(c1.a) <= Math.abs(c2.a) ? c1 : c2;
        var ds = [{ l: n.l, a: -n.a }, T.up(n, 1, 1), T.up(n, 6, 11), { l: ans.l, a: ans.a === 0 ? 1 : 0 }]
          .filter(function (x) { return T.pc(x) !== T.pc(n) && Math.abs(x.a) <= 2; }).map(pt);
        return Q(rng, 'Qual é o enarmônico de ' + pt(n) + '?', pt(ans), ds,
          pt(n) + ' e ' + pt(ans) + ' são o mesmo som com nomes diferentes.');
      }
    },

    /* ---------- intervalos ---------- */
    'intervalo-simples': { label: 'Classificar intervalos justos, maiores e menores', gen: function (rng) { var qs = Object.assign({}, SIMPLE_Q); delete qs[1]; return intervalQuestion(rng, qs); } },
    'intervalo-aumdim': {
      label: 'Intervalos aumentados e diminutos', gen: function (rng) {
        return rng() < 0.65 ? intervalQuestion(rng, ALT_Q) : buildQuestion(rng, ALT_Q);
      }
    },
    'intervalo-construir': { label: 'Construir intervalos', gen: function (rng) { var qs = Object.assign({}, SIMPLE_Q); delete qs[1]; delete qs[8]; return buildQuestion(rng, qs); } },
    'intervalo-composto': {
      label: 'Intervalos compostos', gen: function (rng) {
        var simple = pick([2, 3, 4, 5, 6], rng);
        var q = pick(SIMPLE_Q[simple], rng);
        var number = simple + 7;
        if (rng() < 0.5) {
          var a = N(pick(['C', 'D', 'F', 'G', 'A'], rng));
          var b = T.intervalUp(a, simple, q);
          var label = T.intervalLabel(number, q);
          return Q(rng, 'De ' + pt(a) + ' até ' + pt(b) + ' da oitava seguinte, que intervalo se forma?', label,
            [T.intervalLabel(simple, q), T.intervalLabel(number, invertQ(q) === q ? 'A' : invertQ(q)), T.intervalLabel(number + 1, SIMPLE_Q[simple + 1 > 7 ? 1 : simple + 1] ? SIMPLE_Q[simple + 1][0] : 'J'), T.intervalLabel(number - 1, (SIMPLE_Q[simple - 1] || ['J'])[0])],
            'Uma ' + T.intervalLabel(simple, q) + ' mais uma oitava vira ' + label + ' (some 7 ao número).');
        }
        var lab = T.intervalLabel(number, q);
        return Q(rng, 'Qual intervalo simples corresponde a uma ' + lab + '?', T.intervalLabel(simple, q),
          [T.intervalLabel(simple, invertQ(q) === q ? 'A' : invertQ(q)), T.intervalLabel(simple + 1, (SIMPLE_Q[simple + 1] || ['J'])[0]), T.intervalLabel(9 - simple, invertQ(q))],
          'Tire 7 do número: ' + number + ' − 7 = ' + simple + '. A qualidade se mantém.');
      }
    },
    'intervalo-inversao': {
      label: 'Inversão de intervalos', gen: function (rng) {
        var all = [];
        Object.keys(SIMPLE_Q).forEach(function (n) { n = +n; if (n > 1 && n < 8) SIMPLE_Q[n].concat(ALT_Q[n] || []).forEach(function (q) { all.push([n, q]); }); });
        var it = pick(all, rng);
        var inv = [9 - it[0], invertQ(it[1])];
        var ans = T.intervalLabel(inv[0], inv[1]);
        return Q(rng, 'Qual é a inversão de uma ' + T.intervalLabel(it[0], it[1]) + '?', ans,
          [T.intervalLabel(inv[0], it[1] === 'J' ? 'A' : it[1]), T.intervalLabel(it[0], invertQ(it[1]) === it[1] ? 'd' : invertQ(it[1])), T.intervalLabel(Math.min(7, inv[0] + 1), (SIMPLE_Q[Math.min(7, inv[0] + 1)] || ['J'])[0])],
          'Na inversão, os números somam 9 (' + it[0] + ' + ' + inv[0] + ') e a qualidade troca: maior ↔ menor, aumentado ↔ diminuto; justo continua justo.');
      }
    },
    'harmonico': {
      label: 'Série harmônica', gen: function (rng) {
        var root = N(pick(['C', 'G', 'F', 'D', 'A'], rng));
        var h = pick([2, 3, 4, 5, 6, 8], rng);
        var map = { 2: [0, 0, 'uma oitava'], 3: [4, 7, 'uma oitava mais uma 5ª'], 4: [0, 0, 'duas oitavas'], 5: [2, 4, 'duas oitavas mais uma 3ª maior'], 6: [4, 7, 'duas oitavas mais uma 5ª'], 8: [0, 0, 'três oitavas'] };
        var ans = T.up(root, map[h][0], map[h][1]);
        var ds = T.majorScale(T.cifra(root)).map(pt);
        return Q(rng, 'Na série harmônica de ' + pt(root) + ' (contando a fundamental como 1º harmônico), qual nota é o ' + h + 'º harmônico?', pt(ans), ds,
          'O ' + h + 'º harmônico soa ' + map[h][2] + ' acima da fundamental: ' + pt(ans) + '.');
      }
    },
    'consonancia': {
      label: 'Consonância e dissonância', gen: function (rng) {
        var opts = [[8, 'J', 'Consonância perfeita'], [5, 'J', 'Consonância perfeita'], [3, 'M', 'Consonância imperfeita'], [3, 'm', 'Consonância imperfeita'],
          [6, 'M', 'Consonância imperfeita'], [6, 'm', 'Consonância imperfeita'], [2, 'M', 'Dissonância'], [2, 'm', 'Dissonância'], [7, 'M', 'Dissonância'],
          [7, 'm', 'Dissonância'], [4, 'A', 'Dissonância'], [5, 'd', 'Dissonância']];
        var it = pick(opts, rng);
        return Q(rng, 'Como se classifica a ' + T.intervalLabel(it[0], it[1]) + '?', it[2], ['Consonância perfeita', 'Consonância imperfeita', 'Dissonância'],
          'Consonâncias perfeitas: uníssono, 8ª e 5ª justas. Imperfeitas: 3ªs e 6ªs. Dissonâncias: 2ªs, 7ªs e intervalos aumentados e diminutos.');
      }
    },

    /* ---------- graus, escalas e armaduras ---------- */
    'graus-nomes': {
      label: 'Nomes dos graus', gen: function (rng) {
        var i = Math.floor(rng() * 7);
        if (rng() < 0.5) {
          return Q(rng, 'Como se chama o ' + (i + 1) + 'º grau da escala maior?', DEGREE_NAMES[i], DEGREE_NAMES,
            'I tônica, II supertônica, III mediante, IV subdominante, V dominante, VI superdominante, VII sensível.');
        }
        var k = pick(KEYS, rng), sc = T.majorScale(k);
        return Q(rng, 'Qual nota é a ' + DEGREE_NAMES[i] + ' de ' + majorName(k) + '?', pt(sc[i]), sc.map(pt),
          'A ' + DEGREE_NAMES[i] + ' é o ' + (i + 1) + 'º grau. Escala de ' + majorName(k) + ': ' + notesStr(sc) + '.');
      }
    },
    'armadura': {
      label: 'Armaduras', gen: function (rng) {
        var minor = rng() < 0.35;
        var k = minor ? pick(MINOR_KEYS, rng) : pick(KEYS, rng);
        var s = T.keySignature(k, minor ? 'menor' : 'maior');
        var other = s.type === '♭' ? '♯' : '♭';
        var ds = [sigText(sigFor(s.count + 1, s.type || '♯')), sigText(sigFor(Math.max(0, s.count - 1), s.type || '♭')), s.count ? sigText(sigFor(s.count, other)) : sigText(sigFor(1, '♭')), sigText(sigFor(s.count + 2, s.type || '♯'))];
        return Q(rng, 'Qual é a armadura de ' + (minor ? minorName(k) : majorName(k)) + '?', sigText(s), ds,
          (minor ? minorName(k) + ' é relativa de ' + T.keyFromSignature(s.count, s.type).major + ' e usa a mesma armadura. ' : '') +
          'Ordem dos sustenidos: Fá, Dó, Sol, Ré, Lá, Mi, Si. Ordem dos bemóis: Si, Mi, Lá, Ré, Sol, Dó, Fá.');
      }
    },
    'armadura-tom': {
      label: 'Tom pela armadura', gen: function (rng) {
        var type = rng() < 0.5 ? '♯' : '♭', count = 1 + Math.floor(rng() * 6);
        var k = T.keyFromSignature(count, type);
        var ans = k.major + ' ou ' + k.minor;
        function alt(c, t) { var x = T.keyFromSignature(c, t); return x.major + ' ou ' + x.minor; }
        return Q(rng, 'Uma armadura com ' + count + ' ' + (type === '♯' ? (count > 1 ? 'sustenidos' : 'sustenido') : (count > 1 ? 'bemóis' : 'bemol')) + ' indica qual tom?',
          ans, [alt(count, type === '♯' ? '♭' : '♯'), alt(Math.max(1, count - 1), type), alt(Math.min(7, count + 1), type)],
          (type === '♯' ? 'Com sustenidos, o tom maior fica um semitom acima do último sustenido.' : 'Com bemóis, o tom maior é o penúltimo bemol (com um bemol, Fá maior).') + ' A relativa menor fica uma 3ª menor abaixo.');
      }
    },
    'escala-maior': {
      label: 'Notas da escala maior', gen: function (rng) {
        var k = pick(KEYS, rng), sc = T.majorScale(k), i = 1 + Math.floor(rng() * 6);
        return Q(rng, 'Qual é o ' + (i + 1) + 'º grau de ' + majorName(k) + '?', pt(sc[i]), nearNotes(sc[i]).concat(sc.map(pt)),
          'Escala de ' + majorName(k) + ': ' + notesStr(sc) + '.');
      }
    },
    'escala-menor': {
      label: 'Escalas menores', gen: function (rng) {
        var k = pick(MINOR_KEYS, rng), form = pick(['natural', 'harmonica', 'melodica'], rng), i = pick([2, 5, 6], rng);
        var sc = T.minorScale(k, form);
        var others = ['natural', 'harmonica', 'melodica'].map(function (f) { return pt(T.minorScale(k, f)[i]); });
        var formName = { natural: 'natural', harmonica: 'harmônica', melodica: 'melódica (subindo)' }[form];
        return Q(rng, 'Na escala de ' + minorName(k) + ' ' + formName + ', qual é o ' + (i + 1) + 'º grau?', pt(sc[i]), others.concat(nearNotes(sc[i])),
          'Natural: sem alterações além da armadura. Harmônica: 7º grau elevado. Melódica: 6º e 7º elevados na subida. ' + minorName(k) + ' ' + formName + ': ' + notesStr(sc) + '.');
      }
    },
    'relativo-homonimo': {
      label: 'Relativos e homônimos', gen: function (rng) {
        var k = pick(KEYS, rng), rel = T.cifra(T.relativeMinor(k));
        var kind = Math.floor(rng() * 3);
        if (kind === 0) return Q(rng, 'Qual é o relativo menor de ' + majorName(k) + '?', minorName(rel), [minorName(k), minorName(T.cifra(T.up(N(k), 2, 4))), minorName(T.cifra(T.up(N(k), 4, 7)))],
          'O relativo menor fica uma 3ª menor abaixo (ou uma 6ª maior acima) e tem a mesma armadura.');
        if (kind === 1) return Q(rng, 'Qual é o relativo maior de ' + minorName(rel) + '?', majorName(k), [majorName(rel), majorName(T.cifra(T.up(N(rel), 4, 7))), majorName(T.cifra(T.up(N(k), 4, 7)))],
          'O relativo maior fica uma 3ª menor acima.');
        return Q(rng, 'Qual é o homônimo de ' + majorName(k) + '?', minorName(k), [minorName(rel), majorName(rel), minorName(T.cifra(T.up(N(k), 4, 7)))],
          'Homônimos têm a mesma tônica e modos diferentes: ' + majorName(k) + ' e ' + minorName(k) + '.');
      }
    },
    'maior-harmonica': {
      label: 'Escala maior harmônica', gen: function (rng) {
        var k = pick(KEYS.slice(0, 9), rng), r = N(k);
        var sixth = T.up(r, 5, 8);
        return Q(rng, 'Na escala de ' + majorName(k) + ' harmônica, qual grau muda e como fica?', '6º grau: ' + pt(sixth),
          ['7º grau: ' + pt(T.up(r, 6, 10)), '3º grau: ' + pt(T.up(r, 2, 3)), '6º grau: ' + pt(T.up(r, 5, 10)), '4º grau: ' + pt(T.up(r, 3, 6))],
          'A escala maior harmônica abaixa o 6º grau um semitom: em ' + majorName(k) + ', ' + pt(sixth) + '.');
      }
    },
    'tons-vizinhos': {
      label: 'Tons vizinhos', gen: function (rng) {
        var k = pick(KEYS.slice(0, 8), rng), r = N(k);
        var V = T.cifra(T.up(r, 4, 7)), IV = T.cifra(T.up(r, 3, 5));
        var good = [majorName(V), majorName(IV), minorName(T.cifra(T.relativeMinor(k))), minorName(T.cifra(T.relativeMinor(V))), minorName(T.cifra(T.relativeMinor(IV)))];
        var bad = [majorName(T.cifra(T.up(r, 1, 2))), majorName(T.cifra(T.up(r, 6, 10))), majorName(T.cifra(T.up(r, 3, 6))), majorName(T.cifra(T.up(r, 2, 4)))];
        var ans = pick(good, rng);
        return Q(rng, 'Qual destes é tom vizinho direto de ' + majorName(k) + '?', ans, bad,
          'Vizinhos diretos de ' + majorName(k) + ': o relativo e os tons da dominante e da subdominante, com seus relativos: ' + good.join(', ') + '.');
      }
    },
    'transporte': {
      label: 'Transporte', gen: function (rng) {
        var ivs = [[2, 'M', 'um tom acima'], [3, 'm', 'uma 3ª menor acima'], [3, 'M', 'uma 3ª maior acima'], [4, 'J', 'uma 4ª justa acima'], [5, 'J', 'uma 5ª justa acima']];
        var iv = pick(ivs, rng);
        if (rng() < 0.5) {
          var n = N(pick(['C', 'D', 'E', 'F', 'G', 'A', 'Bb', 'Eb'], rng));
          var ans = T.intervalUp(n, iv[0], iv[1]);
          return Q(rng, 'Transportando ' + iv[2] + ', em que nota fica ' + pt(n) + '?', pt(ans), nearNotes(ans),
            'Uma ' + T.intervalLabel(iv[0], iv[1]) + ' acima de ' + pt(n) + ' é ' + pt(ans) + '.');
        }
        var k = pick(['C', 'G', 'F', 'D', 'Bb'], rng);
        var f = field(k), deg = pick([1, 3, 4, 5], rng);
        var nk = T.cifra(T.intervalUp(N(k), iv[0], iv[1]));
        var nf = field(nk);
        return Q(rng, 'Transportando de ' + majorName(k) + ' para ' + majorName(nk) + ', em que acorde vira ' + f[deg].cifra + '?', nf[deg].cifra,
          [nf[(deg + 1) % 7].cifra, nf[(deg + 6) % 7].cifra, f[deg].cifra, nf[(deg + 3) % 7].cifra],
          f[deg].cifra + ' é o grau ' + f[deg].grau + ' de ' + majorName(k) + '; em ' + majorName(nk) + ', o grau ' + nf[deg].grau + ' é ' + nf[deg].cifra + '.');
      }
    },

    /* ---------- modos e outras escalas ---------- */
    'modo-grau': {
      label: 'Modos e graus', gen: function (rng) {
        var i = Math.floor(rng() * 7), names = T.MODES.map(function (m) { return T.MODE_NAMES[m]; });
        if (rng() < 0.5) return Q(rng, 'Qual modo começa no ' + (i + 1) + 'º grau da escala maior?', names[i], names,
          'I jônio, II dórico, III frígio, IV lídio, V mixolídio, VI eólio, VII lócrio.');
        var k = pick(['C', 'G', 'F', 'D', 'Bb'], rng), root = T.majorScale(k)[i];
        return Q(rng, pt(root) + ' ' + names[i] + ' usa as mesmas notas de qual escala maior?', majorName(k),
          [majorName(T.cifra(root)), majorName(T.cifra(T.up(N(k), 4, 7))), majorName(T.cifra(T.up(N(k), 3, 5)))],
          'O modo ' + names[i] + ' começa no ' + (i + 1) + 'º grau: ' + pt(root) + ' é o ' + (i + 1) + 'º grau de ' + majorName(k) + '.');
      }
    },
    'modo-notas': {
      label: 'Notas dos modos', gen: function (rng) {
        var root = pick(['C', 'D', 'E', 'F', 'G', 'A'], rng), m = pick(T.MODES, rng);
        var ans = notesStr(T.modeScale(root, m));
        var ds = T.MODES.filter(function (x) { return x !== m; }).map(function (x) { return notesStr(T.modeScale(root, x)); });
        return Q(rng, 'Quais são as notas de ' + keyPt(root) + ' ' + T.MODE_NAMES[m] + '?', ans, ds,
          keyPt(root) + ' ' + T.MODE_NAMES[m] + ': ' + ans + '.');
      }
    },
    'modo-caracteristica': {
      label: 'Nota característica dos modos', gen: function (rng) {
        var map = { dorico: '6ª maior (num modo menor)', frigio: '2ª menor', lidio: '4ª aumentada', mixolidio: '7ª menor (num modo maior)', eolio: '6ª menor (num modo menor)', locrio: '5ª diminuta' };
        var iv = { dorico: [5, 9], frigio: [1, 1], lidio: [3, 6], mixolidio: [6, 10], eolio: [5, 8], locrio: [4, 6] };
        var m = pick(Object.keys(map), rng);
        var sc = T.modeScale('C', m);
        /* só entram como distratores intervalos que o modo perguntado não tem */
        var ds = Object.keys(map).filter(function (x) { return x !== m && T.pc(sc[iv[x][0]]) !== iv[x][1]; }).map(function (x) { return map[x]; });
        return Q(rng, 'Qual intervalo caracteriza o modo ' + T.MODE_NAMES[m] + '?', map[m], ds,
          'Dórico: 6ª maior. Frígio: 2ª menor. Lídio: 4ª aumentada. Mixolídio: 7ª menor. Eólio: 6ª menor. Lócrio: 5ª diminuta.');
      }
    },
    'pentatonica': {
      label: 'Escalas pentatônicas', gen: function (rng) {
        var k = pick(['C', 'G', 'D', 'A', 'E', 'F', 'Bb'], rng), r = N(k);
        if (rng() < 0.5) {
          var maj = [[0, 0], [1, 2], [2, 4], [4, 7], [5, 9]].map(function (x) { return T.up(r, x[0], x[1]); });
          return Q(rng, 'Quais são as notas da pentatônica maior de ' + keyPt(k) + '?', notesStr(maj),
            [notesStr([[0, 0], [2, 3], [3, 5], [4, 7], [6, 10]].map(function (x) { return T.up(r, x[0], x[1]); })), notesStr(T.majorScale(k).slice(0, 5)),
              notesStr([[0, 0], [1, 2], [2, 4], [3, 5], [4, 7]].map(function (x) { return T.up(r, x[0], x[1]); }).slice(0, 4).concat([T.up(r, 6, 11)]))],
            'Pentatônica maior: graus 1, 2, 3, 5 e 6 da escala maior (sem a 4ª e a 7ª).');
        }
        var min = [[0, 0], [2, 3], [3, 5], [4, 7], [6, 10]].map(function (x) { return T.up(r, x[0], x[1]); });
        return Q(rng, 'Quais são as notas da pentatônica menor de ' + keyPt(k) + '?', notesStr(min),
          [notesStr([[0, 0], [1, 2], [2, 4], [4, 7], [5, 9]].map(function (x) { return T.up(r, x[0], x[1]); })), notesStr(T.minorScale(k, 'natural').slice(0, 5)),
            notesStr([[0, 0], [2, 3], [4, 7], [5, 8], [6, 10]].map(function (x) { return T.up(r, x[0], x[1]); }))],
          'Pentatônica menor: 1, 3ª menor, 4ª, 5ª e 7ª menor.');
      }
    },
    'tons-inteiros': {
      label: 'Escala de tons inteiros', gen: function (rng) {
        if (rng() < 0.4) return Q(rng, 'Quantas notas tem a escala de tons inteiros?', '6', ['5', '7', '8'],
          'São seis notas, todas separadas por um tom: Dó, Ré, Mi, Fá♯, Sol♯, Lá♯.');
        var set = ['Dó', 'Ré', 'Mi', 'Fá♯', 'Sol♯', 'Lá♯'];
        return Q(rng, 'Qual destas notas pertence à escala de tons inteiros que começa em Dó?', pick(set.slice(1), rng), ['Fá', 'Sol', 'Si', 'Lá'],
          'Dó em tons inteiros: ' + set.join(', ') + '.');
      }
    },

    /* ---------- tríades e tétrades ---------- */
    'triade-notas': {
      label: 'Notas das tríades', gen: function (rng) {
        var r = pick(ROOTS, rng), q = pick(Object.keys(TRIADS), rng), c = chordQ(rng, r, q);
        return Q(rng, 'Quais notas formam ' + c.symbol + '?', notesStr(c.notes),
          Object.keys(TRIADS).filter(function (x) { return x !== q; }).map(function (x) { return notesStr(T.chordNotes(r, x)); }),
          c.symbol + ' é a tríade ' + TRIADS[q] + ': ' + notesStr(c.notes) + '.');
      }
    },
    'triade-tipo': {
      label: 'Tipos de tríade', gen: function (rng) {
        var r = pick(ROOTS, rng), q = pick(Object.keys(TRIADS), rng), c = chordQ(rng, r, q);
        var names = Object.keys(TRIADS).map(function (x) { return TRIADS[x]; });
        return Q(rng, notesStr(c.notes) + ' formam uma tríade:', TRIADS[q], names,
          'Maior: 3ª maior + 5ª justa. Menor: 3ª menor + 5ª justa. Diminuta: 3ª menor + 5ª diminuta. Aumentada: 3ª maior + 5ª aumentada.');
      }
    },
    'triade-cifra': {
      label: 'Cifra das tríades', gen: function (rng) {
        var r = pick(ROOTS, rng), q = pick(Object.keys(TRIADS), rng), c = chordQ(rng, r, q);
        return Q(rng, 'Qual é a cifra das notas ' + notesStr(c.notes) + '?', c.symbol,
          Object.keys(TRIADS).filter(function (x) { return x !== q; }).map(function (x) { return T.chordSymbol(N(r), x); }),
          'Tríade ' + TRIADS[q] + ' sobre ' + pt(N(r)) + ': ' + c.symbol + '.', { check: { root: N(r), quality: q } });
      }
    },
    'inversao-acorde': {
      label: 'Inversões de acordes', gen: function (rng) {
        var r = pick(['C', 'D', 'E', 'F', 'G', 'A', 'Bb', 'Eb'], rng);
        var tetra = rng() < 0.4, q = tetra ? pick(['7M', 'm7', '7'], rng) : pick(['', 'm'], rng);
        var ns = T.chordNotes(r, q), i = Math.floor(rng() * ns.length);
        var pos = ['Estado fundamental', '1ª inversão', '2ª inversão', '3ª inversão'];
        var sym = T.chordSymbol(N(r), q);
        if (rng() < 0.5) return Q(rng, sym + ' com ' + pt(ns[i]) + ' no baixo está em:', pos[i], pos.slice(0, tetra ? 4 : 3).concat(tetra ? [] : ['3ª inversão']),
          'Fundamental no baixo: estado fundamental. 3ª no baixo: 1ª inversão. 5ª: 2ª inversão. 7ª: 3ª inversão.');
        var cif = i === 0 ? sym : sym + '/' + T.cifra(ns[i]);
        return Q(rng, 'Como se cifra ' + sym + ' com ' + pt(ns[i]) + ' no baixo?', cif,
          ns.filter(function (_, j) { return j !== i; }).map(function (n) { return sym + '/' + T.cifra(n); }).concat([T.cifra(ns[i]) + q]),
          'A nota do baixo vem depois da barra: ' + cif + '.');
      }
    },
    'movimento-vozes': {
      label: 'Movimento das vozes', gen: function (rng) {
        var names = ['Dó', 'Ré', 'Mi', 'Fá', 'Sol', 'Lá', 'Si'];
        function nm(i) { return names[((i % 7) + 7) % 7]; }
        var kind = pick(['direto', 'contrário', 'oblíquo'], rng);
        var low = Math.floor(rng() * 5), high = low + 2 + Math.floor(rng() * 4);
        var dl, dh;
        if (kind === 'direto') { var dir = rng() < 0.5 ? 1 : -1; dl = dir; dh = dir * 2; }
        else if (kind === 'contrário') { dl = rng() < 0.5 ? 1 : -1; dh = -dl * (1 + Math.floor(rng() * 2)); }
        else { if (rng() < 0.5) { dl = 0; dh = rng() < 0.5 ? 1 : -1; } else { dh = 0; dl = rng() < 0.5 ? 1 : -1; } }
        while (high + dh <= low + dl) high += 2;   /* sem cruzar as vozes */
        var txt = 'Voz de cima: ' + nm(high) + ' → ' + nm(high + dh) + '. Voz de baixo: ' + nm(low) + ' → ' + nm(low + dl) + '.';
        var label = { direto: 'Direto', 'contrário': 'Contrário', 'oblíquo': 'Oblíquo' }[kind];
        return Q(rng, txt + ' Que movimento é esse?', label, ['Direto', 'Contrário', 'Oblíquo', 'Paralelo'],
          'Direto: as duas vozes vão na mesma direção. Contrário: direções opostas. Oblíquo: uma fica parada. Paralelo é o direto que mantém o mesmo intervalo, o que não acontece aqui.',
          { check: { highEnd: high + dh, lowEnd: low + dl } });
      }
    },
    'tetrade-notas': {
      label: 'Notas das tétrades', gen: function (rng) {
        var r = pick(ROOTS, rng), q = pick(TETRADS, rng), c = chordQ(rng, r, q);
        return Q(rng, 'Quais notas formam ' + c.symbol + '?', notesStr(c.notes),
          TETRADS.filter(function (x) { return x !== q; }).map(function (x) { return notesStr(T.chordNotes(r, x)); }),
          c.symbol + ' (' + T.CHORDS[q].name + '): ' + notesStr(c.notes) + '.');
      }
    },
    'tetrade-cifra': {
      label: 'Cifra das tétrades', gen: function (rng) {
        var r = pick(['C', 'D', 'E', 'F', 'G', 'A', 'B', 'Bb', 'Eb', 'Ab'], rng), q = pick(TETRADS, rng), c = chordQ(rng, r, q);
        return Q(rng, 'Qual é a cifra das notas ' + notesStr(c.notes) + '?', c.symbol,
          TETRADS.filter(function (x) { return x !== q; }).map(function (x) { return T.chordSymbol(N(r), x); }),
          'Acorde ' + T.CHORDS[q].name + ' sobre ' + pt(N(r)) + ': ' + c.symbol + '.', { check: { root: N(r), quality: q } });
      }
    },
    'campo-tetrades': {
      label: 'Campo harmônico em tétrades', gen: function (rng) {
        var k = pick(KEYS, rng), f = field(k), i = Math.floor(rng() * 7);
        return Q(rng, 'Em ' + majorName(k) + ', qual é o acorde do grau ' + f[i].grau + '?', f[i].cifra,
          f.filter(function (_, j) { return j !== i; }).map(function (x) { return x.cifra; }).concat([T.chordSymbol(T.majorScale(k)[i], i === 4 ? '7M' : '7')]),
          'Campo de ' + majorName(k) + ': ' + f.map(function (x) { return x.grau + ' ' + x.cifra; }).join(', ') + '.');
      }
    },
    'tensoes': {
      label: 'Tensões dos acordes', gen: function (rng) {
        var r = pick(['C', 'D', 'E', 'F', 'G', 'A', 'Bb', 'Eb'], rng);
        var opts = [['7', 9, 'M', '9ª'], ['7M', 9, 'M', '9ª'], ['m7', 9, 'M', '9ª'], ['m7', 11, 'J', '11ª'], ['7', 13, 'M', '13ª'], ['7M', 11, 'A', '11ª aumentada']];
        var o = pick(opts, rng);
        var ans = T.intervalUp(N(r), o[1], o[2]);
        return Q(rng, 'Qual é a ' + o[3] + ' de ' + T.chordSymbol(N(r), o[0]) + '?', pt(ans), nearNotes(ans).concat(T.chordNotes(r, o[0]).map(pt)),
          'A ' + o[3] + ' é a ' + T.intervalLabel(o[1] - 7, o[2]) + ' uma oitava acima: ' + pt(ans) + '.');
      }
    },

    /* ---------- harmonia funcional ---------- */
    'funcao': {
      label: 'Funções harmônicas', gen: function (rng) {
        var k = pick(KEYS, rng), f = field(k);
        var map = [[0, 'Tônica'], [5, 'Tônica'], [1, 'Subdominante'], [3, 'Subdominante'], [4, 'Dominante'], [6, 'Dominante']];
        var it = pick(map, rng);
        return Q(rng, 'Em ' + majorName(k) + ', qual é a função de ' + f[it[0]].cifra + '?', it[1], ['Tônica', 'Subdominante', 'Dominante'],
          'Tônica: I e VI. Subdominante: II e IV. Dominante: V e VII. ' + f[it[0]].cifra + ' é o grau ' + f[it[0]].grau + '.');
      }
    },
    'tritono': {
      label: 'Trítono e resolução', gen: function (rng) {
        var k = pick(KEYS, rng), f = field(k), v = f[4];
        var third = v.notas[1], seventh = v.notas[3];
        if (rng() < 0.5) return Q(rng, 'Quais notas formam o trítono de ' + v.cifra + '?', third + ' e ' + seventh,
          [v.notas[0] + ' e ' + v.notas[2], v.notas[0] + ' e ' + third, v.notas[2] + ' e ' + seventh],
          'O trítono do dominante está entre a 3ª e a 7ª: ' + third + ' e ' + seventh + '.');
        var I = f[0];
        return Q(rng, 'Em ' + majorName(k) + ', para onde vai a 7ª de ' + v.cifra + ' (' + seventh + ') na resolução?', 'Desce para ' + I.notas[1],
          ['Sobe para ' + I.notas[0], 'Desce para ' + I.notas[0], 'Fica parada', 'Sobe para ' + I.notas[2]],
          'A 7ª do dominante desce meio tom para a 3ª da tônica (' + I.notas[1] + '), e a 3ª do dominante sobe para a tônica (' + I.notas[0] + ').');
      }
    },
    'campo-menor': {
      label: 'Campo harmônico menor', gen: function (rng) {
        var k = pick(MINOR_KEYS, rng), r = N(k);
        var items = [['V7', T.chordSymbol(T.up(r, 4, 7), '7')], ['IVm7', T.chordSymbol(T.up(r, 3, 5), 'm7')], ['IIm7(b5)', T.chordSymbol(T.up(r, 1, 2), 'm7(b5)')],
          ['bVI7M', T.chordSymbol(T.up(r, 5, 8), '7M')], ['bVII7', T.chordSymbol(T.up(r, 6, 10), '7')], ['bIII7M', T.chordSymbol(T.up(r, 2, 3), '7M')]];
        var it = pick(items, rng);
        var ds = items.filter(function (x) { return x !== it; }).map(function (x) { return x[1]; }).concat([T.chordSymbol(T.up(r, 4, 7), 'm7')]);
        return Q(rng, 'Em ' + minorName(k) + ', qual é o acorde ' + it[0] + '?', it[1], ds,
          'No tom menor: IIm7(b5), bIII7M, IVm7, V7 (com a sensível da harmônica), bVI7M e bVII7. Em ' + minorName(k) + ', ' + it[0] + ' é ' + it[1] + '.');
      }
    },
    'emprestimo': {
      label: 'Empréstimo modal', gen: function (rng) {
        var k = pick(['C', 'G', 'D', 'F', 'Bb', 'A', 'Eb'], rng), r = N(k), f = field(k);
        var borrowed = [T.chordSymbol(T.up(r, 3, 5), 'm7'), T.chordSymbol(simplest(T.up(r, 5, 8)), '7M'), T.chordSymbol(simplest(T.up(r, 6, 10)), '7'), T.chordSymbol(simplest(T.up(r, 2, 3)), '7M'), T.chordSymbol(T.up(r, 1, 2), 'm7(b5)')];
        var ans = pick(borrowed, rng);
        return Q(rng, 'Em ' + majorName(k) + ', qual destes acordes é de empréstimo modal (vem de ' + minorName(k) + ')?', ans,
          [f[0].cifra, f[1].cifra, f[3].cifra, f[4].cifra, f[5].cifra],
          'Empréstimos comuns de ' + minorName(k) + ': ' + borrowed.join(', ') + '. Os outros são do próprio campo maior.');
      }
    },
    'dominante-secundaria': {
      label: 'Dominantes secundárias', gen: function (rng) {
        var k = pick(['C', 'G', 'D', 'F', 'Bb', 'A'], rng), f = field(k), sc = T.majorScale(k);
        var i = pick([1, 2, 3, 4, 5], rng);
        var ans = T.chordSymbol(T.up(sc[i], 4, 7), '7');
        return Q(rng, 'Em ' + majorName(k) + ', qual é o dominante (V7) de ' + f[i].cifra + '?', ans,
          [T.chordSymbol(T.up(sc[i], 3, 5), '7'), T.chordSymbol(T.up(sc[i], 1, 1), '7'), T.chordSymbol(T.up(sc[i], 4, 7), 'm7'), f[(i + 4) % 7].cifra],
          'O V7 de um acorde fica uma 5ª justa acima da fundamental dele: ' + ans + ' prepara ' + f[i].cifra + '.');
      }
    },
    'ii-cadencial': {
      label: 'II cadencial', gen: function (rng) {
        var k = pick(['C', 'G', 'D', 'F', 'Bb'], rng), f = field(k), sc = T.majorScale(k);
        var i = pick([1, 2, 3, 4, 5], rng);
        var minor = [1, 2, 5].indexOf(i) >= 0;
        var root = T.up(sc[i], 1, 2);
        var ans = T.chordSymbol(root, minor ? 'm7(b5)' : 'm7');
        var v = T.chordSymbol(T.up(sc[i], 4, 7), '7');
        return Q(rng, 'No II-V que prepara ' + f[i].cifra + ' (' + v + ' é o V), qual é o II?', ans,
          [T.chordSymbol(root, minor ? 'm7' : 'm7(b5)'), T.chordSymbol(root, '7'), v, T.chordSymbol(T.up(sc[i], 3, 5), 'm7')],
          'O II fica um tom acima do alvo. Para acorde alvo menor, usa-se m7(b5); para maior, m7: ' + ans + ' ' + v + ' ' + f[i].cifra + '.');
      }
    },
    'diminuto': {
      label: 'Acordes diminutos', gen: function (rng) {
        if (rng() < 0.5) {
          var r = pick(['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C#', 'F#', 'G#'], rng);
          var c = chordQ(rng, r, '°7');
          return Q(rng, 'Quais notas formam ' + c.symbol + ' (diminuto com sétima)?', notesStr(c.notes),
            [notesStr(T.chordNotes(r, 'm7(b5)')), notesStr(T.chordNotes(r, 'm7')), notesStr(T.chordNotes(r, '°'))],
            'O diminuto empilha 3ªs menores: ' + notesStr(c.notes) + '. A 7ª é diminuta.');
        }
        var k = pick(['C', 'G', 'D', 'F'], rng), f = field(k), sc = T.majorScale(k);
        var i = pick([0, 1, 3, 4], rng);
        var pass = T.chordSymbol({ l: sc[i].l, a: sc[i].a + 1 }, '°7');
        return Q(rng, 'Em ' + majorName(k) + ', qual diminuto de passagem liga ' + f[i].cifra + ' a ' + f[i + 1].cifra + ', subindo?', pass,
          [T.chordSymbol(sc[i + 1], '°7'), T.chordSymbol(T.up(sc[i], 1, 1), '7'), T.chordSymbol({ l: sc[i + 1].l, a: sc[i + 1].a + 1 }, '°7')],
          'O diminuto de passagem ascendente fica meio tom acima do primeiro acorde: ' + pass + ', a caminho de ' + f[i + 1].cifra + '.');
      }
    },
    'subv': {
      label: 'SubV7', gen: function (rng) {
        var k = pick(['C', 'G', 'D', 'F', 'Bb', 'A', 'Eb'], rng), f = field(k), sc = T.majorScale(k);
        var i = pick([0, 1, 3, 5], rng);
        var target = sc[i];
        var ans = T.chordSymbol(simplest(T.up(target, 1, 1)), '7');
        return Q(rng, 'Qual é o SubV7 que resolve em ' + f[i].cifra + '?', ans,
          [T.chordSymbol(T.up(target, 4, 7), '7'), T.chordSymbol(simplest(T.up(target, 6, 11)), '7'), T.chordSymbol(simplest(T.up(target, 3, 6)), '7')],
          'O SubV7 fica meio tom acima do alvo e divide o trítono com o V7: ' + ans + ' substitui ' + T.chordSymbol(T.up(target, 4, 7), '7') + '.');
      }
    },
    'acorde-comum': {
      label: 'Acorde comum entre tons', gen: function (rng) {
        var k = pick(['C', 'G', 'D', 'F', 'A', 'Bb'], rng);
        var k2 = rng() < 0.5 ? T.cifra(T.up(N(k), 4, 7)) : T.cifra(T.up(N(k), 3, 5));
        var a = field(k).map(function (x) { return x.cifra; }), b = field(k2).map(function (x) { return x.cifra; });
        var common = a.filter(function (x) { return b.indexOf(x) >= 0; });
        var only = a.filter(function (x) { return b.indexOf(x) < 0; }).concat(b.filter(function (x) { return a.indexOf(x) < 0; }));
        return Q(rng, 'Qual destes acordes pertence tanto a ' + majorName(k) + ' quanto a ' + majorName(k2) + '?', pick(common, rng), only,
          'Acordes em comum: ' + common.join(', ') + '. Eles servem de pivô para modular.');
      }
    },
    'escala-de-acorde': {
      label: 'Escala de cada acorde', gen: function (rng) {
        var k = pick(['C', 'G', 'D', 'F', 'Bb'], rng), f = field(k), sc = T.majorScale(k), i = Math.floor(rng() * 7);
        var names = T.MODES.map(function (m) { return pt(sc[i]) + ' ' + T.MODE_NAMES[m]; });
        return Q(rng, 'Em ' + majorName(k) + ', que escala combina com ' + f[i].cifra + ' (grau ' + f[i].grau + ')?', names[i], names,
          'Cada grau usa o modo que começa nele: I jônio, II dórico, III frígio, IV lídio, V mixolídio, VI eólio, VII lócrio.');
      }
    },

    /* ---------- ritmo ---------- */
    'valores': {
      label: 'Valores das figuras', gen: function (rng) {
        var figs = [['semibreve', 16], ['mínima', 8], ['semínima', 4], ['colcheia', 2], ['semicolcheia', 1]];
        var big = pick(figs.slice(0, 3), rng), dotted = rng() < 0.5;
        var smalls = figs.filter(function (f) { return f[1] < big[1] && ((dotted ? big[1] * 1.5 : big[1]) % f[1] === 0); });
        var small = pick(smalls, rng);
        var total = dotted ? big[1] * 1.5 : big[1];
        var ans = total / small[1];
        var plural = small[0] === 'mínima' ? 'mínimas' : small[0] + 's';
        return Q(rng, 'Quantas ' + plural + ' cabem numa ' + big[0] + (dotted ? ' pontuada' : '') + '?', String(ans), [String(ans * 2), String(ans / 2), String(ans + 1), String(ans - 1)].filter(function (x) { return +x > 0 && Math.floor(+x) === +x; }),
          (dotted ? 'O ponto aumenta a figura em metade do valor. ' : '') + 'Uma ' + big[0] + (dotted ? ' pontuada' : '') + ' vale ' + ans + ' ' + plural + '.');
      }
    },
    'compasso-tipo': {
      label: 'Classificação dos compassos', gen: function (rng) {
        var list = [['2/4', 'Binário simples'], ['3/4', 'Ternário simples'], ['4/4', 'Quaternário simples'], ['2/2', 'Binário simples'], ['3/8', 'Ternário simples'],
          ['6/8', 'Binário composto'], ['9/8', 'Ternário composto'], ['12/8', 'Quaternário composto'], ['6/4', 'Binário composto']];
        var it = pick(list, rng);
        return Q(rng, 'Como se classifica o compasso ' + it[0] + '?', it[1],
          ['Binário simples', 'Ternário simples', 'Quaternário simples', 'Binário composto', 'Ternário composto', 'Quaternário composto'],
          'Nos compassos compostos o tempo é uma figura pontuada e divide em três: 6/8 tem dois tempos de semínima pontuada.');
      }
    },
    'compasso-composto': {
      label: 'Compassos correspondentes', gen: function (rng) {
        var pairs = [['2/4', '6/8'], ['3/4', '9/8'], ['4/4', '12/8'], ['2/2', '6/4'], ['3/8', '9/16']];
        var p = pick(pairs, rng);
        if (rng() < 0.5) return Q(rng, 'Qual compasso composto corresponde a ' + p[0] + '?', p[1], pairs.map(function (x) { return x[1]; }),
          'Mesmo número de tempos, com o tempo pontuado: ' + p[0] + ' corresponde a ' + p[1] + '.');
        var unit = { '6/8': 'semínima pontuada', '9/8': 'semínima pontuada', '12/8': 'semínima pontuada', '6/4': 'mínima pontuada', '9/16': 'colcheia pontuada' }[p[1]];
        return Q(rng, 'Em ' + p[1] + ', que figura vale um tempo?', unit, ['semínima', 'colcheia', 'semínima pontuada', 'mínima pontuada', 'colcheia pontuada'],
          'Em ' + p[1] + ', três ' + { 4: 'semínimas', 8: 'colcheias', 16: 'semicolcheias' }[p[1].split('/')[1]] + ' formam um tempo: ' + unit + '.');
      }
    },
    'tempos-fortes': {
      label: 'Tempos fortes e fracos', gen: function (rng) {
        var list = [['binário', 'forte, fraco'], ['ternário', 'forte, fraco, fraco'], ['quaternário', 'forte, fraco, meio-forte, fraco']];
        var EXPL = 'Binário: forte, fraco. Ternário: forte, fraco, fraco. Quaternário: forte, fraco, meio-forte, fraco.';
        var extra = [
          ['Em 4/4, qual tempo é meio-forte?', '3º tempo', ['1º tempo', '2º tempo', '4º tempo']],
          ['Em 3/4, qual tempo é o forte?', '1º tempo', ['2º tempo', '3º tempo', 'Nenhum']],
          ['Em 2/4, qual tempo é fraco?', '2º tempo', ['1º tempo', 'Os dois', 'Nenhum']],
          ['Uma valsa (3/4) acentua:', 'o 1º de cada três tempos', ['o 2º de cada três tempos', 'todos os tempos igualmente', 'o 3º de cada três tempos']],
          ['Em 6/8 (binário composto), quantos tempos fortes há por compasso?', '1', ['2', '3', '6']],
          ['O samba em 2/4 costuma ter o surdo mais forte no:', '2º tempo', ['1º tempo', 'contratempo do 1º tempo', 'nenhum tempo']]
        ];
        if (rng() < 0.5) { var e = pick(extra, rng); return Q(rng, e[0], e[1], e[2], EXPL + (/samba/.test(e[0]) ? ' No samba, o surdo de primeira marca o 2º tempo, o que inverte a sensação de peso.' : '')); }
        var it = pick(list, rng);
        return Q(rng, 'Como se acentuam os tempos do compasso ' + it[0] + '?', it[1], list.map(function (x) { return x[1]; }).concat(['forte, forte, fraco, fraco']), EXPL);
      }
    },
    'sincope': {
      label: 'Síncope e contratempo', gen: function (rng) {
        var defs = [['Síncope', 'Som que começa em tempo fraco (ou parte fraca) e se prolonga até o tempo forte seguinte.'],
          ['Contratempo', 'Notas nos tempos fracos ou partes fracas, com pausas nos tempos fortes.'],
          ['Anacruse', 'Notas que vêm antes do primeiro tempo forte da música.'],
          ['Ligadura', 'Sinal que une duas notas de mesma altura, somando seus valores.']];
        defs = defs.concat([
          ['Síncope', 'Em 2/4, uma colcheia, uma semínima e uma colcheia, com a semínima atravessando o meio do compasso.'],
          ['Síncope', 'Uma nota ligada do último tempo de um compasso ao primeiro tempo do seguinte.'],
          ['Contratempo', 'Pausa de colcheia no tempo e colcheia na segunda metade, repetido a cada tempo.'],
          ['Anacruse', 'Uma melodia que começa com uma colcheia antes da primeira barra de compasso.'],
          ['Contratempo', 'Batidas só na parte fraca de cada tempo, como o “tchá” do reggae.']
        ]);
        var it = pick(defs.filter(function (x) { return x[0] !== 'Ligadura'; }), rng);
        return Q(rng, it[1] + ' Como se chama?', it[0], ['Síncope', 'Contratempo', 'Anacruse', 'Ligadura'],
          'Síncope: deslocamento do acento para o tempo fraco, prolongado ao forte. Contratempo: notas no fraco, pausas no forte.');
      }
    },
    'quialteras': {
      label: 'Quiálteras', gen: function (rng) {
        var list = [['uma tercina de colcheias', 'colcheias', '2'], ['uma quintina de semicolcheias', 'semicolcheias', '4'],
          ['uma sextina de semicolcheias', 'semicolcheias', '4'], ['uma tercina de semínimas', 'semínimas', '2'], ['uma duína em 6/8', 'colcheias', '3'],
          ['uma tercina de mínimas', 'mínimas', '2'], ['uma tercina de semicolcheias', 'semicolcheias', '2'], ['uma quartina em 6/8', 'colcheias', '3'],
          ['uma septina de semicolcheias', 'semicolcheias', '4']];
        var it = pick(list, rng);
        return Q(rng, 'Quantas ' + it[1] + ' normais ocupam o mesmo tempo que ' + it[0] + '?', it[2], ['1', '2', '3', '4', '5', '6'],
          'A quiáltera divide o tempo de outro jeito, ocupando o lugar de ' + it[2] + ' figuras normais.');
      }
    },
    'andamento': {
      label: 'Andamentos', gen: function (rng) {
        var order = ['Largo', 'Adagio', 'Andante', 'Moderato', 'Allegro', 'Presto'];
        var set = shuffle(order, rng).slice(0, 4);
        var fast = rng() < 0.5;
        var sorted = set.slice().sort(function (a, b) { return order.indexOf(a) - order.indexOf(b); });
        var ans = fast ? sorted[3] : sorted[0];
        return Q(rng, 'Qual é o mais ' + (fast ? 'rápido' : 'lento') + ': ' + sorted.slice().sort().join(', ') + '?', ans, set,
          'Do mais lento ao mais rápido: ' + order.join(', ') + '.');
      }
    },
    'dinamica': {
      label: 'Dinâmica', gen: function (rng) {
        if (rng() < 0.4) {
          var terms = [['crescendo', 'aumentando a intensidade aos poucos'], ['diminuendo', 'diminuindo a intensidade aos poucos'], ['sforzando (sfz)', 'acento forte e súbito numa nota'], ['subito piano', 'passar de repente para piano']];
          var t = pick(terms, rng);
          return Q(rng, 'O que significa ' + t[0] + '?', t[1], terms.map(function (x) { return x[1]; }), t[0] + ': ' + t[1] + '.');
        }
        var order = ['pp', 'p', 'mp', 'mf', 'f', 'ff'];
        var set = shuffle(order, rng).slice(0, 4);
        var sorted = set.slice().sort(function (a, b) { return order.indexOf(a) - order.indexOf(b); });
        var loud = rng() < 0.5;
        return Q(rng, 'Qual é a indicação mais ' + (loud ? 'forte' : 'suave') + ': ' + sorted.slice().sort().join(', ') + '?', loud ? sorted[3] : sorted[0], set, 'Do mais suave ao mais forte: ' + order.join(', ') + '.');
      }
    }
  };

  function makeQuestion(skill, rng) {
    var s = SKILLS[skill];
    if (!s) throw new Error('Tipo de questão desconhecido: ' + skill);
    var q = s.gen(rng || Math.random);
    q.skill = skill;
    return q;
  }

  /* Identidade de uma questão: o mesmo enunciado, pauta e resposta contam como repetição. */
  function signature(q) {
    var heard = q.audio ? q.audio.map(function (e) { return e.notes.join('.') + '@' + e.at; }).join(' ') : '';
    return q.skill + '|' + q.prompt + '|' + (q.staff ? JSON.stringify(q.staff) : '') + '|' + heard + '|' + q.answer;
  }

  /* Níveis do Ouvido que saíram do catálogo continuam no histórico, mas não aparecem nas listas de acerto. */
  function skillListed(k) { return !!SKILLS[k] || !/^ouvido-n-/.test(k); }
  C.drills = { SKILLS: SKILLS, skillListed: skillListed, makeQuestion: makeQuestion, staffPos: staffPos, staffPosText: staffPosText, signature: signature };
})(typeof window !== 'undefined' ? window : globalThis);
