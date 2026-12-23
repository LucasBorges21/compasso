/* Compasso — percepção (treino de ouvido).
   Cada questão traz `audio`: eventos {notes: [midi], at: segundos, dur: segundos} que o app toca com piano.
   `check` guarda o que foi tocado, para os testes conferirem que o som corresponde à resposta. */
(function (g) {
  'use strict';
  var C = (g.Compasso = g.Compasso || {});
  var T = C.theory;

  function pick(arr, rng) { return arr[Math.floor(rng() * arr.length)]; }
  function shuffle(arr, rng) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  /* Opções: a resposta e até `n - 1` distratores distintos, embaralhadas. */
  function opts(rng, answer, pool, n) {
    var ds = shuffle(pool.filter(function (x, i, a) { return x !== answer && a.indexOf(x) === i; }), rng).slice(0, (n || 4) - 1);
    return shuffle([answer].concat(ds), rng);
  }
  function Q(rng, prompt, answer, options, explain, audio, extra) {
    var q = { prompt: prompt, answer: answer, options: options, explain: explain, audio: audio };
    Object.keys(extra || {}).forEach(function (k) { q[k] = extra[k]; });
    return q;
  }
  function ev(notes, at, dur, extra) { var e = { notes: notes, at: at, dur: dur }; Object.keys(extra || {}).forEach(function (k) { e[k] = extra[k]; }); return e; }

  /* ---------- intervalos ---------- */
  var INT = { 1: '2ª menor', 2: '2ª maior', 3: '3ª menor', 4: '3ª maior', 5: '4ª justa', 6: 'trítono', 7: '5ª justa', 8: '6ª menor', 9: '6ª maior', 10: '7ª menor', 11: '7ª maior', 12: '8ª justa' };
  var TIP = {
    2: 'Referência: em “Parabéns a você”, depois da nota repetida, a melodia sobe uma 2ª maior.',
    3: 'Referência: “Greensleeves” começa subindo uma 3ª menor.',
    4: 'Referência: “When the Saints Go Marching In” começa subindo uma 3ª maior.',
    5: 'Referência: a marcha nupcial de Wagner (“Lá vem a noiva”) começa com uma 4ª justa.',
    6: 'Referência: “Maria”, de West Side Story, começa com o trítono.',
    7: 'Referência: o tema de Star Wars abre com uma 5ª justa.',
    9: 'Referência: “My Bonnie” começa subindo uma 6ª maior.',
    12: 'Referência: “Somewhere Over the Rainbow” começa com uma oitava.'
  };
  function intervalQ(rng, set, allowDown, harmonic) {
    var semis = pick(set, rng), down = allowDown && rng() < 0.5;
    var a = 52 + Math.floor(rng() * 14), b = down ? a - semis : a + semis;
    var label = INT[semis];
    var pool = set.map(function (s) { return INT[s]; });
    var near = [semis - 2, semis - 1, semis + 1, semis + 2].filter(function (s) { return INT[s] && set.indexOf(s) >= 0; }).map(function (s) { return INT[s]; });
    var options = opts(rng, label, near.length >= 3 ? near : pool, Math.min(4, set.length));
    var audio = harmonic ? [ev([a, b].sort(function (x, y) { return x - y; }), 0, 1.6)] : [ev([a], 0, 0.9), ev([b], 0.9, 1.1)];
    var how = harmonic ? 'As duas notas soaram juntas, a' : (down ? 'Desceu' : 'Subiu');
    /* referências de música só valem para intervalos subindo, nota depois de nota */
    var tip = (!down && !harmonic && TIP[semis]) || 'Compare com o intervalo vizinho: meio tom de diferença muda a cor.';
    return Q(rng, harmonic ? 'Que intervalo soou (as duas notas juntas)?' : 'Que intervalo você ouviu?' + (allowDown ? '' : ' (subindo)'), label, options,
      how + ' ' + semis + ' semitons: ' + label + '. ' + tip, audio,
      { check: { semis: semis, down: down } });
  }

  /* ---------- acordes ---------- */
  var CHORD = {
    'Maior': [0, 4, 7], 'Menor': [0, 3, 7], 'Diminuto': [0, 3, 6], 'Aumentado': [0, 4, 8],
    'Maior com 7ª maior (7M)': [0, 4, 7, 11], 'Dominante (7)': [0, 4, 7, 10], 'Menor com 7ª (m7)': [0, 3, 7, 10], 'Meio-diminuto (m7(b5))': [0, 3, 6, 10]
  };
  var CHORD_TIP = {
    'Maior': 'Maior: claro, estável.', 'Menor': 'Menor: mais escuro; só a 3ª muda em relação ao maior.',
    'Diminuto': 'Diminuto: tenso e fechado, duas 3ªs menores.', 'Aumentado': 'Aumentado: suspenso, “de sonho”, duas 3ªs maiores.',
    'Maior com 7ª maior (7M)': '7M: maior com brilho suave, típico da bossa nova.', 'Dominante (7)': '7: maior com tensão que pede resolução.',
    'Menor com 7ª (m7)': 'm7: menor macio, sem tensão forte.', 'Meio-diminuto (m7(b5))': 'm7(b5): menor com a 5ª abaixada, o II do tom menor.'
  };
  function chordQ(rng, names) {
    var name = pick(names, rng), shape = CHORD[name], r = 48 + Math.floor(rng() * 12);
    var notes = shape.map(function (s) { return r + s; });
    var audio = notes.map(function (m, i) { return ev([m], i * 0.45, 0.5); }).concat([ev(notes, notes.length * 0.45 + 0.15, 1.8)]);
    return Q(rng, 'Que tipo de acorde é este? (primeiro arpejado, depois junto)', name, opts(rng, name, names, Math.min(4, names.length)),
      CHORD_TIP[name], audio, { check: { rootMidi: r, shape: shape.join(',') } });
  }

  /* ---------- tonalidade, escalas e graus ---------- */
  var MAJOR = [0, 2, 4, 5, 7, 9, 11];
  var KEYS = ['C', 'D', 'Eb', 'F', 'G', 'A', 'Bb'];
  function tonicMidi(key) { return 48 + T.pc(T.note(key)); }
  function nameIn(midi, key) {
    var sc = T.majorScale(key);
    for (var i = 0; i < 7; i++) if (T.pc(sc[i]) === ((midi % 12) + 12) % 12) return T.pt(sc[i]);
    return ['Dó', 'Dó♯', 'Ré', 'Mi♭', 'Mi', 'Fá', 'Fá♯', 'Sol', 'Lá♭', 'Lá', 'Si♭', 'Si'][((midi % 12) + 12) % 12];
  }
  /* Tríade diatônica do grau (0 a 6) em posição fechada, com baixo. */
  function triad(t, deg) {
    var root = t + MAJOR[deg];
    var third = t + MAJOR[(deg + 2) % 7] + ((deg + 2) > 6 ? 12 : 0), fifth = t + MAJOR[(deg + 4) % 7] + ((deg + 4) > 6 ? 12 : 0);
    var upper = [root, third, fifth].map(function (m) { var x = m; while (x < 55) x += 12; while (x > 67) x -= 12; return x; }).sort(function (a, b) { return a - b; });
    var bass = root; while (bass >= 48) bass -= 12; while (bass < 36) bass += 12;
    return [bass].concat(upper);
  }
  function cadence(t, start) {
    return [0, 3, 4, 0].map(function (d, i) { return ev(triad(t, d), start + i * 0.75, 0.8); });
  }
  var SCALES = {
    'Maior': [0, 2, 4, 5, 7, 9, 11, 12], 'Menor natural': [0, 2, 3, 5, 7, 8, 10, 12],
    'Menor harmônica': [0, 2, 3, 5, 7, 8, 11, 12], 'Menor melódica': [0, 2, 3, 5, 7, 9, 11, 12],
    'Dórico': [0, 2, 3, 5, 7, 9, 10, 12], 'Frígio': [0, 1, 3, 5, 7, 8, 10, 12], 'Lídio': [0, 2, 4, 6, 7, 9, 11, 12], 'Mixolídio': [0, 2, 4, 5, 7, 9, 10, 12]
  };
  var SCALE_TIP = {
    'Maior': 'Maior: a escala do Dó-Ré-Mi.', 'Menor natural': 'Menor natural: 3ª, 6ª e 7ª menores.',
    'Menor harmônica': 'Harmônica: o salto de 1 tom e meio entre o 6º e o 7º grau, som “árabe”.', 'Menor melódica': 'Melódica: começa menor e termina como a maior.',
    'Dórico': 'Dórico: menor com 6ª maior, cor de jazz e de baião.', 'Frígio': 'Frígio: menor com 2ª menor, cor flamenca.',
    'Lídio': 'Lídio: maior com 4ª aumentada, som flutuante.', 'Mixolídio': 'Mixolídio: maior com 7ª menor, cor de blues e de forró.'
  };
  function scaleQ(rng, names) {
    var name = pick(names, rng), r = 55 + Math.floor(rng() * 8);
    var up = SCALES[name].map(function (s) { return r + s; });
    var audio = [ev([r - 12, r], 0, 0.6)].concat(up.map(function (m, i) { return ev([m], 0.7 + i * 0.32, 0.36); }));
    return Q(rng, 'Que escala é esta?', name, opts(rng, name, names, Math.min(4, names.length)), SCALE_TIP[name], audio, { check: { root: r, name: name } });
  }
  var DEG_LABEL = ['1 (tônica)', '2', '3', '4', '5', '6', '7 (sensível)'];
  function degreeQ(rng, degrees) {
    var key = pick(KEYS, rng), t = tonicMidi(key), deg = pick(degrees, rng);
    var note = t + 12 + MAJOR[deg - 1];
    var audio = cadence(t, 0).concat([ev([note], 3.4, 1.2)]);
    var label = DEG_LABEL[deg - 1];
    return Q(rng, 'Depois da cadência em ' + T.keyName(key) + ', que grau é a última nota?', label,
      opts(rng, label, degrees.map(function (d) { return DEG_LABEL[d - 1]; }), Math.min(4, degrees.length)),
      'Era ' + nameIn(note, key) + ', o grau ' + deg + '. Imagine essa nota caminhando até a tônica para conferir.', audio,
      { check: { tonicMidi: t, degree: deg, key: key } });
  }

  /* ---------- progressões ---------- */
  var ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
  var PROGS = { 'I – IV – V – I': [0, 3, 4, 0], 'I – V – I': [0, 4, 0], 'II – V – I': [1, 4, 0], 'I – VI – IV – V': [0, 5, 3, 4] };
  function progQ1(rng) {
    var key = pick(KEYS, rng), t = tonicMidi(key), name = pick(Object.keys(PROGS), rng);
    var audio = PROGS[name].map(function (d, i) { return ev(triad(t, d), i * 1.0, 1.05); });
    return Q(rng, 'Que progressão é esta? (em ' + T.keyName(key) + ')', name, opts(rng, name, Object.keys(PROGS), 4),
      'Ouça o baixo: ele mostra o caminho dos graus. ' + name + '.', audio, { check: { degrees: PROGS[name] } });
  }
  function progQ2(rng) {
    var key = pick(KEYS, rng), t = tonicMidi(key), seq = [0];
    for (var i = 0; i < 3; i++) seq.push(pick([1, 3, 4, 5].filter(function (d) { return d !== seq[seq.length - 1]; }), rng));
    var ask = 1 + Math.floor(rng() * 3), degrees = seq.map(function (d) { return ROMAN[d]; });
    var audio = cadence(t, 0).concat(seq.map(function (d, j) { return ev(triad(t, d), 3.5 + j * 1.0, 1.05); }));
    return Q(rng, 'Depois da cadência, quatro acordes começando no I. Qual é o grau do ' + (ask + 1) + 'º acorde?', degrees[ask], opts(rng, degrees[ask], ['II', 'IV', 'V', 'VI'], 4),
      'A sequência foi ' + degrees.join(' – ') + '. Dica: o V pede resolução; o IV soa como “afastar-se”; o VI é o relativo menor.', audio,
      { check: { degrees: degrees, ask: ask } });
  }

  /* ---------- altura e contorno ---------- */
  function alturaQ(rng) {
    var a = 55 + Math.floor(rng() * 12), d = rng() < 0.15 ? 0 : (1 + Math.floor(rng() * 6)) * (rng() < 0.5 ? -1 : 1), b = a + d;
    var ans = d === 0 ? 'As duas são iguais' : d > 0 ? 'A segunda' : 'A primeira';
    return Q(rng, 'Qual nota é mais aguda?', ans, shuffle(['A primeira', 'A segunda', 'As duas são iguais'], rng),
      d === 0 ? 'As duas notas eram a mesma.' : 'A ' + (d > 0 ? 'segunda' : 'primeira') + ' era ' + Math.abs(d) + ' semitom' + (Math.abs(d) > 1 ? 's' : '') + ' mais aguda.',
      [ev([a], 0, 0.8), ev([b], 0.9, 0.9)]);
  }
  function contornoQ(rng) {
    var a = 57 + Math.floor(rng() * 8), steps = [], ns = [a];
    for (var i = 0; i < 2; i++) { var s = pick([-4, -3, -2, -1, 0, 1, 2, 3, 4], rng); steps.push(s); ns.push(ns[ns.length - 1] + s); }
    var word = function (s) { return s > 0 ? 'sobe' : s < 0 ? 'desce' : 'repete'; };
    var ans = steps.map(word).join(', ');
    var all = [];
    ['sobe', 'desce', 'repete'].forEach(function (x) { ['sobe', 'desce', 'repete'].forEach(function (y) { all.push(x + ', ' + y); }); });
    return Q(rng, 'Três notas: como a melodia se move?', ans, opts(rng, ans, all, 4),
      'Foi: ' + ans + '.', ns.map(function (m, j) { return ev([m], j * 0.75, 0.75); }));
  }

  /* ---------- ditado melódico ---------- */
  function ditadoQ(rng) {
    var key = pick(KEYS, rng), t = tonicMidi(key), top = t + 12, degs = [0];
    for (var i = 0; i < 3; i++) {
      var prev = degs[degs.length - 1], next;
      do { next = prev + pick([-2, -1, -1, 1, 1, 2, 3, -3], rng); } while (next < 0 || next > 7);
      degs.push(next);
    }
    var seq = degs.map(function (d) { return top + (d === 7 ? 12 : MAJOR[d]); });
    var names = seq.map(function (m) { return nameIn(m, key) + (m >= top + 12 ? ' agudo' : ''); });
    var audio = cadence(t, 0).concat(seq.map(function (m, j) { return ev([m], 3.5 + j * 0.8, 0.8, { melody: true }); }));
    return Q(rng, 'Ouça a cadência e a melodia de 4 notas em ' + T.keyName(key) + '. A primeira é a tônica, ' + nameIn(top, key) + '. Toque a melodia no teclado.',
      names.join(', '), [names.join(', ')], 'A melodia era ' + names.join(', ') + '.', audio,
      { input: 'keyboard', answerSeq: seq, keyRange: [top, top + 12], key: key });
  }

  var SKILLS = {
    'ouvido-altura': { label: 'Mais agudo ou mais grave', gen: alturaQ },
    'ouvido-contorno': { label: 'Contorno da melodia', gen: contornoQ },
    'ouvido-int-1': { label: 'Intervalos: 3ª maior, 5ª e 8ª', gen: function (r) { return intervalQ(r, [4, 7, 12], false, false); } },
    'ouvido-int-2': { label: 'Intervalos: seis básicos', gen: function (r) { return intervalQ(r, [2, 3, 4, 5, 7, 12], false, false); } },
    'ouvido-int-3': { label: 'Todos os intervalos, subindo e descendo', gen: function (r) { return intervalQ(r, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], true, false); } },
    'ouvido-int-harm': { label: 'Intervalos harmônicos', gen: function (r) { return intervalQ(r, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], false, true); } },
    'ouvido-acorde-1': { label: 'Acorde maior ou menor', gen: function (r) { return chordQ(r, ['Maior', 'Menor']); } },
    'ouvido-acorde-2': { label: 'Tríades: maior, menor, diminuta e aumentada', gen: function (r) { return chordQ(r, ['Maior', 'Menor', 'Diminuto', 'Aumentado']); } },
    'ouvido-tetrade': { label: 'Tétrades', gen: function (r) { return chordQ(r, ['Maior com 7ª maior (7M)', 'Dominante (7)', 'Menor com 7ª (m7)', 'Meio-diminuto (m7(b5))']); } },
    'ouvido-inversao': {
      label: 'Inversões de tríades', gen: function (rng) {
        var r = 52 + Math.floor(rng() * 8), inv = Math.floor(rng() * 3);
        var shapes = [[0, 4, 7], [4, 7, 12], [7, 12, 16]], names = ['Estado fundamental', '1ª inversão', '2ª inversão'];
        var notes = shapes[inv].map(function (s) { return r + s; });
        return Q(rng, 'Acorde maior: em que posição está? (ouça a nota mais grave)', names[inv], shuffle(names, rng),
          ['Fundamental no baixo: som mais firme.', '3ª no baixo: mais leve, “em movimento”.', '5ª no baixo: soa suspenso, pede continuação.'][inv],
          notes.map(function (m, i) { return ev([m], i * 0.45, 0.5); }).concat([ev(notes, 1.5, 1.8)]), { check: { inversion: inv } });
      }
    },
    'ouvido-escala-1': { label: 'Escala maior ou menor', gen: function (r) { return scaleQ(r, ['Maior', 'Menor natural']); } },
    'ouvido-escala-2': { label: 'Escalas maior e menores', gen: function (r) { return scaleQ(r, ['Maior', 'Menor natural', 'Menor harmônica', 'Menor melódica']); } },
    'ouvido-modos': { label: 'Modos', gen: function (r) { return scaleQ(r, ['Dórico', 'Frígio', 'Lídio', 'Mixolídio']); } },
    'ouvido-grau-1': { label: 'Graus 1, 3 e 5 na tonalidade', gen: function (r) { return degreeQ(r, [1, 3, 5]); } },
    'ouvido-grau-2': { label: 'Todos os graus na tonalidade', gen: function (r) { return degreeQ(r, [1, 2, 3, 4, 5, 6, 7]); } },
    'ouvido-prog-1': { label: 'Progressões conhecidas', gen: progQ1 },
    'ouvido-prog-2': { label: 'Grau de cada acorde', gen: progQ2 },
    'ouvido-ditado': { label: 'Ditado melódico', gen: ditadoQ }
  };
  Object.keys(SKILLS).forEach(function (k) { C.drills.SKILLS[k] = SKILLS[k]; });

  /* Categorias da aba Ouvido para treinar à vontade (cada uma junta unidades da trilha). */
  var CATEGORIES = {
    altura: { label: 'Altura e contorno', units: ['o-altura'] },
    intervalos: { label: 'Intervalos', units: ['o-int-1', 'o-int-2', 'o-int-3', 'o-int-harm'] },
    acordes: { label: 'Acordes', units: ['o-acordes-1', 'o-acordes-2', 'o-tetrades', 'o-inversoes'] },
    escalas: { label: 'Escalas e modos', units: ['o-escalas-1', 'o-escalas-2', 'o-modos'] },
    graus: { label: 'Graus na tonalidade', units: ['o-graus-1', 'o-graus-2'] },
    progressoes: { label: 'Progressões', units: ['o-prog-1', 'o-prog-2'] },
    ditado: { label: 'Ditado melódico', units: ['o-ditado'] }
  };

  /* =========================================================
     OUVIDO POR NÍVEIS (catálogo da aba Ouvido)
     ========================================================= */
  var MODE_SUB = { up: 'Subindo', down: 'Descendo', harm: 'Harmônico', mixed: 'Subindo e descendo' };
  function intervalModeQ(rng, set, mode) {
    var semis = pick(set, rng), m = mode === 'mixed' ? (rng() < 0.5 ? 'up' : 'down') : mode;
    var a = m === 'down' ? 64 + Math.floor(rng() * 10) : 52 + Math.floor(rng() * 12), b = m === 'down' ? a - semis : a + semis;
    var label = INT[semis];
    var near = [semis - 2, semis - 1, semis + 1, semis + 2].filter(function (x) { return set.indexOf(x) >= 0; }).map(function (x) { return INT[x]; });
    var audio = m === 'harm' ? [ev([Math.min(a, b), Math.max(a, b)], 0, 1.6)] : [ev([a], 0, 0.9), ev([b], 0.9, 1.1)];
    var tip = (m === 'up' && TIP[semis]) || 'Compare com o intervalo vizinho: meio tom de diferença muda a cor.';
    return Q(rng, m === 'harm' ? 'Que intervalo soou (as duas notas juntas)?' : 'Que intervalo você ouviu?', label,
      opts(rng, label, near.length >= 3 ? near : set.map(function (x) { return INT[x]; }), Math.min(4, set.length)),
      (m === 'harm' ? 'As duas notas soaram juntas, a uma distância de ' : m === 'down' ? 'Desceu ' : 'Subiu ') + semis + (semis === 1 ? ' semitom: ' : ' semitons: ') + label + '. ' + tip, audio,
      { check: { semis: semis, down: m === 'down', harm: m === 'harm' } });
  }
  /* Comparação: dois intervalos seguidos; qual é maior? */
  function compareQ(rng, minD, maxD, mode) {
    var s1, s2, tries = 0, equal = rng() < 0.12;
    do { s1 = 1 + Math.floor(rng() * 12); s2 = equal ? s1 : s1 + (rng() < 0.5 ? -1 : 1) * (minD + Math.floor(rng() * (maxD - minD + 1))); } while ((s2 < 1 || s2 > 12) && ++tries < 50);
    if (s2 < 1 || s2 > 12) { s1 = 5; s2 = 5 + minD; }
    var r1 = 52 + Math.floor(rng() * 8), r2 = 52 + Math.floor(rng() * 8);
    var pair = function (r, x, t0) { return mode === 'harm' ? [ev([r, r + x], t0, 1.2)] : [ev([r], t0, 0.7), ev([r + x], t0 + 0.7, 0.8)]; };
    var audio = pair(r1, s1, 0).concat(pair(r2, s2, 2.2));
    var ans = s1 > s2 ? 'O primeiro' : s2 > s1 ? 'O segundo' : 'Os dois são iguais';
    return Q(rng, 'Dois intervalos' + (mode === 'harm' ? ', com as notas juntas' : '') + '. Qual é o maior?', ans, shuffle(['O primeiro', 'O segundo', 'Os dois são iguais'], rng),
      'O primeiro foi ' + INT[s1] + ' e o segundo, ' + INT[s2] + '.', audio, { check: { s1: s1, s2: s2 } });
  }
  function compareSetQ(rng, set, mode) {
    var s1 = pick(set, rng), s2;
    if (rng() < 0.15) s2 = s1; else { do { s2 = pick(set, rng); } while (s2 === s1); }
    var r1 = 52 + Math.floor(rng() * 8), r2 = 52 + Math.floor(rng() * 8);
    var pair = function (r, x, t0) { return mode === 'harm' ? [ev([r, r + x], t0, 1.2)] : [ev([r], t0, 0.7), ev([r + x], t0 + 0.7, 0.8)]; };
    var ans = s1 > s2 ? 'O primeiro' : s2 > s1 ? 'O segundo' : 'Os dois são iguais';
    return Q(rng, 'Dois intervalos' + (mode === 'harm' ? ', com as notas juntas' : '') + '. Qual é o maior?', ans, shuffle(['O primeiro', 'O segundo', 'Os dois são iguais'], rng),
      'O primeiro foi ' + INT[s1] + ' e o segundo, ' + INT[s2] + '.', pair(r1, s1, 0).concat(pair(r2, s2, 2.2)), { check: { s1: s1, s2: s2 } });
  }
  CHORD['Sus2'] = [0, 2, 7]; CHORD['Sus4'] = [0, 5, 7];
  CHORD_TIP['Sus2'] = 'Sus2: sem terça, com a 2ª no lugar; som aberto e neutro. A nota mais grave é a fundamental.';
  CHORD_TIP['Sus4'] = 'Sus4: sem terça, com a 4ª no lugar; pede para resolver na terça.';
  function chordModeQ(rng, names, mode) {
    var name = pick(names, rng), shape = CHORD[name], r = 48 + Math.floor(rng() * 12);
    var notes = shape.map(function (x) { return r + x; });
    var seq = mode === 'down' ? notes.slice().reverse() : notes;
    var audio = mode === 'harm' ? [ev(notes, 0, 1.9)] : seq.map(function (m, i) { return ev([m], i * 0.5, 0.55); });
    var how = { up: 'arpejado subindo', down: 'arpejado descendo', harm: 'com as notas juntas' }[mode];
    return Q(rng, 'Que acorde é este? (' + how + ')', name, opts(rng, name, names, Math.min(4, names.length)), CHORD_TIP[name], audio,
      { check: { rootMidi: r, shape: shape.join(',') } });
  }
  function scaleDirQ(rng, names, dir) {
    var name = pick(names, rng), r = 55 + Math.floor(rng() * 8);
    var notes = SCALES[name].map(function (x) { return r + x; });
    if (dir === 'down') notes = notes.slice().reverse();
    var audio = [ev([r - 12, r], 0, 0.6)].concat(notes.map(function (m, i) { return ev([m], 0.7 + i * 0.32, 0.36); }));
    return Q(rng, 'Que escala é esta? (' + (dir === 'down' ? 'descendo' : 'subindo') + ')', name, opts(rng, name, names, Math.min(4, names.length)), SCALE_TIP[name], audio,
      { check: { root: r, name: name } });
  }
  function ditadoN(rng, n) {
    var q = ditadoQ(rng);
    if (n === 4) return q;
    var key = q.key, t = tonicMidi(key), top = t + 12, degs = [0];
    for (var i = 0; i < n - 1; i++) {
      var prev = degs[degs.length - 1], next;
      do { next = prev + pick([-2, -1, -1, 1, 1, 2, 3, -3], rng); } while (next < 0 || next > 7);
      degs.push(next);
    }
    var seq = degs.map(function (d) { return top + (d === 7 ? 12 : MAJOR[d]); });
    var names = seq.map(function (m) { return nameIn(m, key) + (m >= top + 12 ? ' agudo' : ''); });
    var audio = cadence(t, 0).concat(seq.map(function (m, j) { return ev([m], 3.5 + j * 0.8, 0.8, { melody: true }); }));
    return Q(rng, 'Ouça a cadência e a melodia de ' + n + ' notas em ' + T.keyName(key) + '. A primeira é a tônica, ' + nameIn(top, key) + '. Toque a melodia no teclado.',
      names.join(', '), [names.join(', ')], 'A melodia era ' + names.join(', ') + '.', audio,
      { input: 'keyboard', answerSeq: seq, keyRange: [top, top + 12], key: key });
  }

  /* ---------- leitura na pauta (sem som) ---------- */
  var READ_ROOTS = { sol: ['C', 'D', 'E', 'F', 'G', 'A', 'Bb', 'Eb'], fa: ['C', 'D', 'E', 'F', 'G', 'A', 'Bb'] };
  function readIntervalQ(rng, clef, withAlt, numbers) {
    var root = T.note(pick(READ_ROOTS[clef], rng)), base = clef === 'sol' ? 4 * 7 + 1 : 2 * 7 + 4;   /* Ré4 ou Sol2 */
    var abs1 = base + ((root.l - base % 7) + 7) % 7;
    var nums = numbers || [2, 3, 4, 5, 6, 7, 8], number = pick(nums, rng), quals = { 2: ['M', 'm'], 3: ['M', 'm'], 4: ['J'], 5: ['J'], 6: ['M', 'm'], 7: ['M', 'm'], 8: ['J'] }[number];
    if (withAlt) quals = quals.concat({ 2: ['A'], 3: ['d'], 4: ['A', 'd'], 5: ['A', 'd'], 6: ['A'], 7: ['d'], 8: [] }[number]);
    var q, top, tries = 0;
    do { q = pick(quals, rng); top = T.intervalUp(root, number, q); } while (Math.abs(top.a) > 1 && ++tries < 30);   /* sem dobrados */
    if (Math.abs(top.a) > 1) { q = quals[0]; top = T.intervalUp(root, number, q); }
    var n1 = { l: root.l, a: root.a, oct: Math.floor(abs1 / 7) }, abs2 = abs1 + number - 1, n2 = { l: top.l, a: top.a, oct: Math.floor(abs2 / 7) };
    var label = T.intervalName(n1, n2, number === 8 ? 1 : 0).label;
    var pool = [];
    var PERF = { 4: 1, 5: 1, 8: 1 };
    (numbers ? numbers : [number - 1, number, number + 1]).forEach(function (x) {
      if (x < 2 || x > 8) return;
      var qs2 = PERF[x] ? ['J'] : ['M', 'm'];
      if (withAlt) qs2 = qs2.concat(x === 8 ? ['d'] : x === 7 ? ['d'] : x === 2 ? ['A'] : ['A', 'd']);   /* sem 7ª aumentada e 2ª diminuta */
      qs2.forEach(function (qq) { pool.push(T.intervalLabel(x, qq)); });
    });
    /* só justas (4ª, 5ª e 8ª) dão 3 opções: o trítono entra como distrator, nunca como resposta */
    if (numbers && pool.length < 4) pool.push(T.intervalLabel(4, 'A'), T.intervalLabel(5, 'd'));
    return Q(rng, 'Que intervalo está escrito na pauta?', label, opts(rng, label, pool, 4),
      'Conte as linhas e espaços: ' + number + ' notas de ' + T.pt(n1) + ' até ' + T.pt(n2) + '. Os acidentes definem a qualidade: ' + label + '.',
      null, { staff: { clef: clef, notes: [n1, n2] } });
  }
  var READ_CHORDS = { 'Maior': '', 'Menor': 'm', 'Diminuto': '°', 'Aumentado': '(#5)', 'Maior com 7ª maior (7M)': '7M', 'Dominante (7)': '7', 'Menor com 7ª (m7)': 'm7', 'Meio-diminuto (m7(b5))': 'm7(b5)' };
  function readChordQ(rng, names) {
    var name = pick(names, rng), quality = READ_CHORDS[name], rootName = pick(['C', 'D', 'E', 'F', 'G', 'A', 'Bb'], rng), root = T.note(rootName);
    var base = 4 * 7 + 0, abs = base + root.l;
    var ns = T.chordNotes(rootName, quality).map(function (n, i) { var a = abs + 2 * i; return { l: n.l, a: n.a, oct: Math.floor(a / 7) }; });
    return Q(rng, 'Que acorde está escrito na pauta?', name, opts(rng, name, names, Math.min(4, names.length)),
      'Notas de baixo para cima: ' + ns.map(T.pt).join(', ') + '. ' + (CHORD_TIP[name] || ''), null,
      { staff: { clef: 'sol', notes: ns, stack: true }, check: { root: rootName, quality: quality } });
  }
  var READ_SCALES = { 'Maior': ['maior'], 'Menor natural': ['menor', 'natural'], 'Menor harmônica': ['menor', 'harmonica'], 'Menor melódica': ['menor', 'melodica'] };
  function readScaleQ(rng, names) {
    var name = pick(names, rng), rootName = pick(['C', 'D', 'E', 'F', 'G', 'A'], rng), spec = READ_SCALES[name];
    var sc = spec[0] === 'maior' ? T.majorScale(rootName) : T.minorScale(rootName, spec[1]);
    sc = sc.concat([sc[0]]);
    var abs = 4 * 7 + T.note(rootName).l;
    var ns = sc.map(function (n, i) { var a = abs + i; return { l: n.l, a: n.a, oct: Math.floor(a / 7) }; });
    return Q(rng, 'Que escala está escrita na pauta?', name, opts(rng, name, names, 4),
      'Olhe o 3º, o 6º e o 7º grau: ' + ns.map(T.pt).join(', ') + '.', null,
      { staff: { clef: 'sol', notes: ns }, check: { notes: ns.map(T.pt) } });
  }

  /* ---------- catálogo ---------- */
  function L(id, title, sub, gen) { return { id: id, title: title, sub: sub, gen: gen }; }
  var I3 = [4, 7, 12], I6 = [2, 3, 4, 5, 7, 12], IALL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  /* Conjuntos com nome, na ordem usada pelos treinadores de ouvido: poucos intervalos de cada vez,
     começando por quintas, oitavas, quartas e terças, depois segundas, trítono, sextas e sétimas. */
  var INT_SETS = [
    ['a', '5ª e 8ª', [7, 12]],
    ['b', '4ª, 5ª e 8ª', [5, 7, 12]],
    ['c', '3ª maior e 3ª menor', [3, 4]],
    ['d', 'Terças, 4ª e 5ª', [3, 4, 5, 7]],
    ['e', '2ª maior e 2ª menor', [1, 2]],
    ['f', 'Segundas e terças', [1, 2, 3, 4]],
    ['g', '4ª, trítono e 5ª', [5, 6, 7]],
    ['h', '6ª maior e 6ª menor', [8, 9]],
    ['i', '7ª maior e 7ª menor', [10, 11]],
    ['j', 'Sextas e sétimas', [8, 9, 10, 11]],
    ['k', 'Todos os intervalos', IALL]
  ];
  function identLevels() {
    var out = [];
    INT_SETS.forEach(function (st) {
      ['up', 'down', 'harm'].forEach(function (m, i) {
        var lv = L('int-set-' + st[0] + '-' + (i + 1), st[1], MODE_SUB[m], function (r) { return intervalModeQ(r, st[2], m); });
        lv.set = st[2]; lv.mode = m; out.push(lv);
      });
    });
    var mix = L('int-set-k-4', 'Todos os intervalos', 'Subindo e descendo', function (r) { return intervalModeQ(r, IALL, 'mixed'); });
    mix.set = IALL; mix.mode = 'mixed'; out.push(mix);
    return out;
  }
  var CMP_SETS = [
    ['a', '3ª maior, 5ª e 8ª', [4, 7, 12]],
    ['b', '2ª maior, terças e 4ª', [2, 3, 4, 5]],
    ['c', '4ª, trítono e 5ª', [5, 6, 7]],
    ['d', 'Sextas e sétimas', [8, 9, 10, 11]],
    ['g', 'Todos os intervalos', IALL]
  ];
  function compareLevels() {
    var out = [];
    CMP_SETS.forEach(function (st) {
      [['up', 1], ['harm', 2]].forEach(function (m) {
        var lv = L('int-cmp-' + st[0] + '-' + m[1], st[1], MODE_SUB[m[0]], function (r) { return compareSetQ(r, st[2], m[0]); });
        lv.set = st[2]; lv.mode = m[0]; out.push(lv);
      });
    });
    return out;
  }
  function modes3(prefix, title, fn) {
    return ['up', 'down', 'harm'].map(function (m, i) { return L(prefix + '-' + (i + 1), title, MODE_SUB[m], function (r) { return fn(r, m); }); });
  }
  /* Método funcional: cadência, depois uma nota; um grau novo por nível. */
  var DEG_STEPS = [[1, 5], [1, 3, 5], [1, 2, 3, 5], [1, 2, 3, 4, 5], [1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5, 6, 7]];
  function degreeLevels() {
    return DEG_STEPS.map(function (ds, i) {
      var lv = L('har-graus-' + (i + 1), i === DEG_STEPS.length - 1 ? 'Todos os graus' : 'Graus ' + ds.join(', ').replace(/, (\d)$/, ' e $1'), 'Depois da cadência',
        function (r) { return degreeQ(r, ds); });
      lv.degrees = ds; return lv;
    });
  }
  /* Progressões parecidas, duas a duas (padrão dos treinadores de harmonia). */
  var PROG_PAIRS = [['I – IV – V – I', [0, 3, 4, 0], 'I – V – IV – I', [0, 4, 3, 0]], ['II – V – I', [1, 4, 0], 'IV – V – I', [3, 4, 0]], ['I – VI – IV – V', [0, 5, 3, 4], 'I – VI – II – V', [0, 5, 1, 4]]];
  function diffText(a, b) {
    var pos = a.map(function (d, i) { return d !== b[i] ? (i + 1) + 'º' : null; }).filter(Boolean);
    return pos.length === 1 ? 'Preste atenção no ' + pos[0] + ' acorde: é só nele que as duas diferem.'
      : 'Compare o ' + pos.join(' e o ') + ' acordes: é onde as duas diferem.';
  }
  function progPairQ(rng) {
    var pr = pick(PROG_PAIRS, rng), first = rng() < 0.5, name = first ? pr[0] : pr[2], degs = first ? pr[1] : pr[3];
    var key = pick(KEYS, rng), t = tonicMidi(key);
    return Q(rng, 'Qual das duas progressões tocou? (em ' + T.keyName(key) + ')', name, shuffle([pr[0], pr[2]], rng),
      'Tocou ' + name + '. ' + diffText(pr[1], pr[3]), degs.map(function (d, i) { return ev(triad(t, d), i * 1.0, 1.05); }),
      { check: { degrees: degs } });
  }
  var TRIADS = ['Maior', 'Menor', 'Diminuto', 'Aumentado', 'Sus2', 'Sus4'];
  var TETRADS = ['Maior com 7ª maior (7M)', 'Dominante (7)', 'Menor com 7ª (m7)', 'Meio-diminuto (m7(b5))'];
  var HUB = [
    { id: 'intervalos', label: 'Intervalos', icon: 'int', types: [
      { id: 'comparacao', label: 'Comparação de intervalos', icon: 'cmp', levels: compareLevels() },
      { id: 'identificacao', label: 'Identificação de intervalos', icon: 'id', custom: true, levels: identLevels() },
      { id: 'leitura', label: 'Leitura de intervalo', icon: 'read', levels: [
        L('int-read-a', 'Segundas e terças', 'Clave de Sol', function (r) { return readIntervalQ(r, 'sol', false, [2, 3]); }),
        L('int-read-b', 'Quartas, quintas e oitavas', 'Clave de Sol', function (r) { return readIntervalQ(r, 'sol', false, [4, 5, 8]); }),
        L('int-read-c', 'Sextas e sétimas', 'Clave de Sol', function (r) { return readIntervalQ(r, 'sol', false, [6, 7]); }),
        L('int-read-1', 'Justos, maiores e menores', 'Clave de Sol', function (r) { return readIntervalQ(r, 'sol', false); }),
        L('int-read-2', 'Com aumentados e diminutos', 'Clave de Sol', function (r) { return readIntervalQ(r, 'sol', true); }),
        L('int-read-3', 'Justos, maiores e menores', 'Clave de Fá', function (r) { return readIntervalQ(r, 'fa', false); })] }] },
    { id: 'acordes', label: 'Acordes', icon: 'chord', types: [
      { id: 'identificacao', label: 'Identificação de acordes', icon: 'id', levels: []
        .concat(modes3('acd-id-a', 'Tríades maiores e menores', function (r, m) { return chordModeQ(r, ['Maior', 'Menor'], m); }))
        .concat(modes3('acd-id-b', 'Tríades aumentadas e diminutas', function (r, m) { return chordModeQ(r, ['Aumentado', 'Diminuto'], m); }))
        .concat(modes3('acd-id-c', 'Tríades sus2 e sus4', function (r, m) { return chordModeQ(r, ['Sus2', 'Sus4'], m); }))
        .concat(modes3('acd-id-d', 'Todas as tríades', function (r, m) { return chordModeQ(r, TRIADS, m); }))
        .concat(modes3('acd-id-e', 'Tétrades', function (r, m) { return chordModeQ(r, TETRADS, m); })) },
      { id: 'inversoes', label: 'Inversões', icon: 'inv', levels: [
        L('acd-inv-1', 'Tríades maiores', 'Arpejo e junto', function (r) { return SKILLS['ouvido-inversao'].gen(r); })] },
      { id: 'leitura', label: 'Leitura de acordes', icon: 'read', levels: [
        L('acd-read-1', 'Tríades', 'Clave de Sol', function (r) { return readChordQ(r, ['Maior', 'Menor', 'Diminuto', 'Aumentado']); }),
        L('acd-read-2', 'Tétrades', 'Clave de Sol', function (r) { return readChordQ(r, TETRADS); })] }] },
    { id: 'escalas', label: 'Escalas e modos', icon: 'scale', types: [
      { id: 'identificacao', label: 'Identificação de escalas', icon: 'id', levels: [
        L('esc-id-1', 'Maior e menor natural', 'Subindo', function (r) { return scaleDirQ(r, ['Maior', 'Menor natural'], 'up'); }),
        L('esc-id-2', 'Maior e menor natural', 'Descendo', function (r) { return scaleDirQ(r, ['Maior', 'Menor natural'], 'down'); }),
        L('esc-id-3', 'Maior e as três menores', 'Subindo', function (r) { return scaleDirQ(r, ['Maior', 'Menor natural', 'Menor harmônica', 'Menor melódica'], 'up'); }),
        L('esc-id-4', 'Modos maiores', 'Subindo', function (r) { return scaleDirQ(r, ['Maior', 'Lídio', 'Mixolídio'], 'up'); }),
        L('esc-id-5', 'Modos menores', 'Subindo', function (r) { return scaleDirQ(r, ['Menor natural', 'Dórico', 'Frígio'], 'up'); }),
        L('esc-id-6', 'Modos (sem o lócrio)', 'Subindo', function (r) { return scaleDirQ(r, ['Maior', 'Dórico', 'Frígio', 'Lídio', 'Mixolídio', 'Menor natural'], 'up'); })] },
      { id: 'leitura', label: 'Leitura de escala', icon: 'read', levels: [
        L('esc-read-1', 'Maior e as três menores', 'Clave de Sol', function (r) { return readScaleQ(r, ['Maior', 'Menor natural', 'Menor harmônica', 'Menor melódica']); })] }] },
    { id: 'harmonia', label: 'Harmonia', icon: 'harm', types: [
      { id: 'graus', label: 'Graus na tonalidade', icon: 'deg', levels: [
      ].concat(degreeLevels()) },
      { id: 'progressoes', label: 'Progressões', icon: 'prog', levels: [
        L('har-prog-0', 'Progressões parecidas, duas a duas', 'I-IV-V-I × I-V-IV-I…', progPairQ),
        L('har-prog-1', 'Progressões conhecidas', 'I-IV-V-I, II-V-I…', progQ1),
        L('har-prog-2', 'Grau de cada acorde', 'Quatro acordes', progQ2)] }] },
    { id: 'melodia', label: 'Melodia', icon: 'mel', types: [
      { id: 'contorno', label: 'Altura e contorno', icon: 'cont', levels: [
        L('mel-alt-1', 'Mais agudo ou mais grave', 'Duas notas', alturaQ),
        L('mel-alt-2', 'Contorno', 'Três notas', contornoQ)] },
      { id: 'ditado', label: 'Ditado melódico', icon: 'dict', levels: [
        L('mel-dit-3', 'Ditado de 3 notas', 'Com cadência', function (r) { return ditadoN(r, 3); }),
        L('mel-dit-4', 'Ditado de 4 notas', 'Com cadência', function (r) { return ditadoN(r, 4); }),
        L('mel-dit-5', 'Ditado de 5 notas', 'Com cadência', function (r) { return ditadoN(r, 5); })] }] }
  ];
  /* Subtítulo em minúsculas, exceto algarismos romanos (minúsculo indicaria acorde menor). */
  function subText(sub) { return /^[IV]/.test(sub) ? sub : sub.charAt(0).toLowerCase() + sub.slice(1); }
  var LEVELS = {};
  HUB.forEach(function (cat) {
    cat.types.forEach(function (tp) {
      tp.levels.forEach(function (lv) {
        lv.skill = 'ouvido-n-' + lv.id; lv.cat = cat.id; lv.type = tp.id;
        LEVELS[lv.id] = lv;
        C.drills.SKILLS[lv.skill] = { label: tp.label + ': ' + lv.title + ' (' + subText(lv.sub) + ')', gen: lv.gen };
      });
    });
  });
  function levelById(id) { return LEVELS[id] || null; }
  /* Treino personalizado de intervalos: o conjunto e a direção vêm das escolhas do usuário. */
  function customIntervalQ(rng, cfg) {
    /* aceita só intervalos de 1 a 12 sem repetir e uma direção conhecida (o estado pode vir de um arquivo importado) */
    var valid = ((cfg && cfg.intervals) || []).filter(function (x, i, arr) { return typeof x === 'number' && INT[x] && arr.indexOf(x) === i; });
    var set = valid.length >= 2 ? valid : I3, mode = cfg && MODE_SUB[cfg.mode] ? cfg.mode : 'up';
    var q = intervalModeQ(rng, set, mode);
    q.skill = 'ouvido-n-custom-intervalos';
    return q;
  }
  C.drills.SKILLS['ouvido-n-custom-intervalos'] = { label: 'Intervalos personalizados', gen: function (r) { return intervalModeQ(r, I3, 'up'); } };

  C.ear = { SKILLS: SKILLS, INT: INT, nameIn: nameIn, CATEGORIES: CATEGORIES, HUB: HUB, levelById: levelById, subText: subText, customIntervalQ: customIntervalQ, MODE_SUB: MODE_SUB };
})(typeof window !== 'undefined' ? window : globalThis);
