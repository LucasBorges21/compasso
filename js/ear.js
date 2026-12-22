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
  C.ear = { SKILLS: SKILLS, INT: INT, nameIn: nameIn, CATEGORIES: CATEGORIES };
})(typeof window !== 'undefined' ? window : globalThis);
