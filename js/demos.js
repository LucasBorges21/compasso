/* Compasso — demonstrações animadas dos exercícios.
   Cada demonstração é uma lista de quadros calculados pelo motor de teoria (posições no braço,
   formas de acorde, dedilhados), desenhados em SVG e tocados pelo player em app.js.
   Quadro: {caption, beats, sound: [{midi, dur, kind}], ...dados do desenho}. */
(function (g) {
  'use strict';
  var C = (g.Compasso = g.Compasso || {});
  var T = C.theory;

  /* ---------- instrumentos ---------- */
  var GUITAR = { 1: 64, 2: 59, 3: 55, 4: 50, 5: 45, 6: 40 };   /* MIDI das cordas soltas, 1 = Mi agudo */
  var BASS = { 1: 43, 2: 38, 3: 33, 4: 28 };                    /* Sol, Ré, Lá, Mi */
  var OPEN_NAME = { violao: { 1: 'Mi', 2: 'Si', 3: 'Sol', 4: 'Ré', 5: 'Lá', 6: 'Mi' }, baixo: { 1: 'Sol', 2: 'Ré', 3: 'Lá', 4: 'Mi' } };
  function tuning(inst) { return inst === 'baixo' ? BASS : GUITAR; }

  /* Casa onde a nota (classe de altura) cai na corda, a mais próxima da casa-alvo. */
  function fretFor(pcv, openMidi, target) {
    var f0 = ((pcv - openMidi % 12) % 12 + 12) % 12, best = f0;
    [f0, f0 + 12].forEach(function (f) { if (f <= 17 && Math.abs(f - target) < Math.abs(best - target)) best = f; });
    return best;
  }
  var ROLE = { 0: '1', 1: 'b9', 2: '9', 3: 'b3', 4: '3', 5: '4', 6: 'b5', 7: '5', 8: '#5', 9: '6', 10: '7', 11: '7M' };
  function role(rootPc, midi) { return ROLE[((midi - rootPc) % 12 + 12) % 12]; }
  function namePt(midi, rootKey) {
    /* nome da nota com a grafia da tonalidade quando ela pertence à escala */
    var pcv = midi % 12, sc = rootKey ? T.majorScale(rootKey) : null;
    if (sc) for (var i = 0; i < sc.length; i++) if (T.pc(sc[i]) === pcv) return T.pt(sc[i]);
    return ['Dó', 'Dó♯', 'Ré', 'Mi♭', 'Mi', 'Fá', 'Fá♯', 'Sol', 'Lá♭', 'Lá', 'Si♭', 'Si'][pcv];
  }

  /* Formas móveis de tétrades (deslocamento de casa por corda a partir da fundamental). */
  var SHAPES = {
    6: { '7M': { 6: 0, 4: 1, 3: 1, 2: 0 }, 'm7': { 6: 0, 4: 0, 3: 0, 2: 0 }, '7': { 6: 0, 4: 0, 3: 1, 2: 0 }, 'm7(b5)': { 6: 0, 4: 0, 3: 0, 2: -1 } },
    5: { '7M': { 5: 0, 4: 2, 3: 1, 2: 2 }, 'm7': { 5: 0, 4: 2, 3: 0, 2: 1 }, '7': { 5: 0, 4: 2, 3: 0, 2: 2 }, 'm7(b5)': { 5: 0, 4: 1, 3: 0, 2: 1 } }
  };
  /* Digitação da mão esquerda em cada forma (corda -> dedo). Na corda 5, o dedo 1 faz pestana quando aparece duas vezes. */
  var SHAPE_FINGERS = {
    6: { '7M': { 6: 2, 4: 3, 3: 4, 2: 1 }, 'm7': { 6: 2, 4: 3, 3: 4, 2: 1 }, '7': { 6: 2, 4: 3, 3: 4, 2: 1 }, 'm7(b5)': { 6: 2, 4: 3, 3: 4, 2: 1 } },
    5: { '7M': { 5: 1, 4: 3, 3: 2, 2: 4 }, 'm7': { 5: 1, 4: 3, 3: 1, 2: 2 }, '7': { 5: 1, 4: 3, 3: 1, 2: 4 }, 'm7(b5)': { 5: 1, 4: 3, 3: 2, 2: 4 } }
  };
  /* Um dedo por casa a partir da casa mais baixa (para desenhos sem digitação própria). */
  function fingerByFrets(dots) {
    var fr = dots.filter(function (d) { return d.fret > 0; }).map(function (d) { return d.fret; });
    if (!fr.length) return dots;
    var lo = Math.min.apply(null, fr);
    dots.forEach(function (d) { if (d.fret > 0 && !d.finger) d.finger = Math.min(4, d.fret - lo + 1); });
    return dots;
  }
  function qualityOf(sym) { var m = sym.match(/(7M|m7\(b5\)|m7|7)$/); return m ? m[1] : null; }
  function rootOf(sym) { return T.note(sym.replace(/(7M|m7\(b5\)|m7|7)$/, '')); }
  /* Acorde na forma com fundamental na corda 6 ou 5, perto da casa-alvo. */
  function chordShape(sym, rootString, target) {
    var q = qualityOf(sym), r = rootOf(sym), rp = T.pc(r);
    var rf = fretFor(rp, GUITAR[rootString], target || 5);
    if (rf < 1) rf += 12;
    var sh = SHAPES[rootString][q];
    return Object.keys(sh).map(function (s) {
      var f = rf + sh[s], midi = GUITAR[s] + f;
      return { string: +s, fret: f, midi: midi, label: role(rp, midi), finger: SHAPE_FINGERS[rootString][q][s] };
    });
  }
  function shapeFor(sym, target) {
    var a = chordShape(sym, 6, target), b = chordShape(sym, 5, target);
    var ca = Math.abs(a[0].fret - target), cb = Math.abs(b[0].fret - target);
    return ca <= cb ? a : b;
  }

  /* Escala maior numa posição de cinco casas, com a fundamental na corda indicada. */
  function scalePosition(key, rootString, target) {
    var sc = T.majorScale(key).map(T.pc), rp = sc[0];
    var r = fretFor(rp, GUITAR[rootString], target || 5);
    if (r < 2) r += 12;
    var lo = r - 1, hi = r + 3, rootMidi = GUITAR[rootString] + r, out = [], seen = {};
    for (var s = rootString; s >= 1; s--) {
      for (var f = lo; f <= hi; f++) {
        var midi = GUITAR[s] + f;
        if (sc.indexOf(midi % 12) < 0 || midi < rootMidi || midi > rootMidi + 12 || seen[midi]) continue;
        seen[midi] = 1;
        out.push({ string: s, fret: f, midi: midi, finger: Math.min(4, Math.max(1, f - lo + 1)) });
      }
    }
    return out.sort(function (a, b) { return a.midi - b.midi; });
  }
  /* Tríade nas cordas 3, 2 e 1 numa inversão (0, 1 ou 2), perto da casa-alvo. */
  function triadTop(rootKey, quality, inversion, target) {
    var ns = T.chordNotes(rootKey, quality).map(T.pc), rp = ns[0];
    var order = [ns[(0 + inversion) % 3], ns[(1 + inversion) % 3], ns[(2 + inversion) % 3]];
    var f3 = fretFor(order[0], GUITAR[3], target);
    var f2 = fretFor(order[1], GUITAR[2], f3);
    var f1 = fretFor(order[2], GUITAR[1], f3);
    return fingerByFrets([{ string: 3, fret: f3 }, { string: 2, fret: f2 }, { string: 1, fret: f1 }].map(function (d) {
      d.midi = GUITAR[d.string] + d.fret; d.label = role(rp, d.midi); return d;
    }));
  }

  /* ---------- quadros ---------- */
  function pluck(midi, dur) { return { midi: midi, dur: dur || 0.9, kind: 'pluck' }; }
  function fb(inst, dots, caption, beats, sound) { return { kind: 'fretboard', inst: inst, dots: dots, caption: caption, beats: beats || 1, sound: sound || [] }; }
  /* Sequência nota a nota: a atual acesa, as anteriores apagadas. */
  function sequence(inst, notes, captionFor, labelFor) {
    return notes.map(function (n, i) {
      var dots = notes.slice(0, i + 1).map(function (m, j) {
        return { string: m.string, fret: m.fret, label: labelFor ? labelFor(m) : (m.label || ''), state: j === i ? 'on' : 'ghost', finger: m.finger };
      });
      return fb(inst, dots, captionFor(n, i), 1, [pluck(n.midi)]);
    });
  }
  function chordFrame(inst, shape, caption, beats) {
    return fb(inst, shape.map(function (d) { return { string: d.string, fret: d.fret, label: d.label, state: 'on', finger: d.finger }; }), caption, beats || 2,
      shape.slice().sort(function (a, b) { return a.midi - b.midi; }).map(function (d, i) { return { midi: d.midi, dur: 1.6, kind: 'pluck', delay: i * 0.045 }; }));
  }

  var B = {};   /* construtores por chave de guia */

  B['digitacao'] = function () {
    var frames = [];
    [['1234', '1-2-3-4'], ['1324', '1-3-2-4'], ['1423', '1-4-2-3'], ['4321', '4-3-2-1']].forEach(function (p) {
      [6, 5].forEach(function (s) {
        var notes = p[0].split('').map(function (d) { var f = 4 + (+d); return { string: s, fret: f, midi: GUITAR[s] + f, finger: +d }; });
        frames = frames.concat(sequence('violao', notes, function (n) {
          return 'Padrão ' + p[1] + ' na ' + s + 'ª corda: dedo ' + n.finger + ' na casa ' + n.fret + '. Dedos curvos, perto das cordas.';
        }, function (m) { return String(m.finger); }));
      });
    });
    frames.push(fb('violao', [], 'Continue corda por corda até a 1ª e volte. Uma nota por clique do metrônomo.', 2));
    return { title: 'Digitação no braço', bpm: 60, frames: frames };
  };
  B['aquecer'] = function (k) { var d = B['digitacao'](k); d.frames = d.frames.slice(0, 9); d.title = 'Aquecimento'; return d; };

  B['escala-braco'] = function (k) {
    var name = T.keyName(k), frames = [];
    [[6, 'na 6ª corda'], [5, 'na 5ª corda']].forEach(function (rs) {
      var notes = scalePosition(k, rs[0], rs[0] === 6 ? 5 : 4);
      frames = frames.concat(sequence('violao', notes, function (n, i) {
        return name + ', tônica ' + rs[1] + ': ' + namePt(n.midi, k) + ' (dedo ' + n.finger + ', casa ' + n.fret + ')' + (i === 0 ? '. Diga o nome de cada nota.' : '');
      }, function (m) { return namePt(m.midi, k); }).map(function (f) { f.group = rs[0]; return f; }));
    });
    return { title: 'Escala de ' + name + ' em duas posições', bpm: 72, frames: frames };
  };

  B['triades-tetrades'] = function (k) {
    var f = T.harmonicField(k), frames = [], target = 5;
    f.forEach(function (c) {
      var sh = shapeFor(c.cifra, target);
      target = sh[0].fret;
      frames.push(chordFrame('violao', sh, c.grau + ': ' + c.cifra + ' (' + c.notas.join(', ') + '). Os números mostram o papel de cada nota.', 3));
    });
    return { title: 'Campo harmônico de ' + T.keyName(k) + ' em tétrades', bpm: 60, frames: frames };
  };

  function twoFiveOneFrames(k, withExtraI) {
    var f = T.harmonicField(k);
    var ii = chordShape(f[1].cifra, 5, 5), V = chordShape(f[4].cifra, 6, ii[0].fret - 2), I = chordShape(f[0].cifra, 5, V[0].fret);
    var frames = [
      chordFrame('violao', ii, f[1].cifra + ' (II). Fundamental na 5ª corda.', 4),
      chordFrame('violao', V, f[4].cifra + ' (V). A mão quase não se move: a fundamental passa para a 6ª corda.', 4),
      chordFrame('violao', I, f[0].cifra + ' (I). A 7ª de ' + f[4].cifra + ' desceu meio tom para a 3ª de ' + f[0].cifra + ': é a resolução.', 4)
    ];
    if (withExtraI) frames.push(chordFrame('violao', I, f[0].cifra + ' (I) mais um compasso. Repita sem parar a batida.', 4));
    return frames;
  }
  B['progressoes'] = function (k) { return { title: 'Progressão ' + T.twoFiveOne(k).join(' | '), bpm: 60, frames: twoFiveOneFrames(k, true) }; };
  B['ii-v-i'] = function (k) { return { title: 'II-V-I em ' + T.keyName(k), bpm: 60, frames: twoFiveOneFrames(k, false) }; };

  var PIMA = { 6: 'p', 5: 'p', 4: 'p', 3: 'i', 2: 'm', 1: 'a' };   /* dedilhado clássico: polegar nos bordões */
  B['arpejos'] = function (k) {
    var f = T.harmonicField(k), sh = chordShape(f[0].cifra, 5, 4).sort(function (a, b) { return a.midi - b.midi; });
    var up = sequence('violao', sh, function (n) { return 'Arpejo de ' + f[0].cifra + ': ' + namePt(n.midi, k) + ', a nota ' + n.label + ' do acorde, dedo ' + PIMA[n.string] + ' da mão direita.'; });
    var down = sh.slice(0, -1).reverse();
    var all = sh.concat(down);
    var frames = up.concat(down.map(function (n) {
      return fb('violao', all.map(function (d) { return { string: d.string, fret: d.fret, label: d.label, state: d === n ? 'on' : 'ghost', finger: d.finger }; }),
        'Descendo: ' + namePt(n.midi, k) + ' (' + n.label + '), dedo ' + PIMA[n.string] + ' da mão direita.', 1, [pluck(n.midi)]);
    }));
    frames.forEach(function (fr) { var on = fr.dots.filter(function (d) { return d.state === 'on'; })[0]; fr.pluck = { finger: PIMA[on.string], string: on.string }; });
    return { title: 'Arpejo de ' + f[0].cifra, bpm: 72, frames: frames };
  };

  B['inversoes'] = function (k) {
    var sc = T.majorScale(k), frames = [];
    [[0, 'I'], [3, 'IV'], [4, 'V']].forEach(function (d) {
      var root = T.cifra(sc[d[0]]), target = fretFor(T.pc(sc[0]), GUITAR[3], 5);
      ['Estado fundamental', '1ª inversão (3ª no baixo)', '2ª inversão (5ª no baixo)'].forEach(function (nm, inv) {
        var sh = triadTop(root, '', inv, target);
        frames.push(chordFrame('violao', sh, d[1] + ' (' + root + '), ' + nm + ', nas cordas 3, 2 e 1.', 2));
      });
    });
    return { title: 'Tríades e inversões nas cordas agudas', bpm: 60, frames: frames };
  };

  B['improviso'] = function (k) {
    var sc = scalePosition(k, 6, 5), keep = sc.filter(function (n) { return ['1', '3', '5'].indexOf(role(T.pc(T.note(k)), n.midi)) >= 0; });
    return { title: 'Três notas para improvisar', bpm: 66, frames: sequence('violao', keep, function (n) {
      return namePt(n.midi, k) + ': ' + ({ '1': 'tônica', '3': 'terça', '5': 'quinta' })[role(T.pc(T.note(k)), n.midi)] + '. Crie frases só com estas notas e respire entre elas.';
    }, function (m) { return namePt(m.midi, k); }) };
  };

  B['leitura'] = function () {
    var seq = [3, 4, 5, 4, 3, 5, 4, 2, 6, 4], frames = [];   /* posições: Fá(1º esp)... em relação ao Mi4 */
    seq.forEach(function (p) {
      var abs = 4 * 7 + 2 + p, n = { l: abs % 7, a: 0, oct: Math.floor(abs / 7) };
      frames.push({ kind: 'staff', clef: 'sol', note: n, reveal: false, caption: 'Que nota é esta? Diga antes de aparecer.', beats: 2, sound: [] });
      frames.push({ kind: 'staff', clef: 'sol', note: n, reveal: true, caption: T.pt(n) + '.', beats: 1, sound: [{ midi: 12 * (n.oct + 1) + [0, 2, 4, 5, 7, 9, 11][n.l], dur: 0.8, kind: 'pluck' }] });
    });
    return { title: 'Leitura relâmpago: Fá, Sol e Lá', bpm: 60, frames: frames };
  };

  /* ---------- ritmo ---------- */
  function rhythm(title, rows, bpm, caption, steps, beatsPerBar, extraCaptions) {
    var frames = [];
    for (var s = 0; s < steps; s++) {
      var sound = [];
      if (s % 4 === 0) sound.push({ midi: 96, dur: 0.05, kind: 'click', vol: s % (4 * beatsPerBar) === 0 ? 0.5 : 0.25 });
      rows.forEach(function (r) {
        if (r.hits.indexOf(s) >= 0) sound.push({ midi: r.midi, dur: r.dur || 0.25, kind: 'pluck', vol: (r.accent || []).indexOf(s) >= 0 ? 1 : 0.6 });
      });
      frames.push({ kind: 'rhythm', rows: rows, steps: steps, step: s, beatsPerBar: beatsPerBar, caption: (extraCaptions && extraCaptions[s]) || caption, beats: 0.25, sound: sound });
    }
    return { title: title, bpm: bpm, frames: frames };
  }
  B['samba-bossa'] = function () {
    var bossa = rhythm('Bossa nova', [
      { label: 'Polegar', hits: [0, 4, 8, 12], midi: 40, dur: 0.5 },
      { label: 'Dedos (i m a)', hits: [0, 3, 6, 10, 13], midi: 64, dur: 0.3 }
    ], 70, 'Bossa nova em 2/4: polegar regular nos tempos; dedos na clave da bossa. Dois compassos.', 16, 2);
    var samba = rhythm('Samba', [
      { label: 'Polegar', hits: [0, 4, 8, 12], accent: [4, 12], midi: 40, dur: 0.4 },
      { label: 'Dedos', hits: [2, 3, 6, 7, 10, 11, 14, 15], accent: [3, 7, 11, 15], midi: 64, dur: 0.2 }
    ], 70, 'Samba (padrão de estudo): polegar nos tempos, mais forte no 2º; dedos nas duas últimas semicolcheias de cada tempo.', 16, 2);
    return { title: 'Levadas: bossa nova e samba', bpm: 70, frames: bossa.frames.concat(bossa.frames, samba.frames, samba.frames) };
  };
  B['ritmo-metronomo'] = function () {
    return rhythm('Subdivisões com metrônomo', [
      { label: 'Semínimas', hits: [0, 4, 8, 12], midi: 52 },
      { label: 'Colcheias', hits: [0, 2, 4, 6, 8, 10, 12, 14], midi: 59 },
      { label: 'Semicolcheias', hits: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], midi: 64, dur: 0.12 }
    ], 60, 'Toque uma linha por vez junto com o clique. Para baixo no tempo, para cima entre os tempos.', 16, 4);
  };
  B['baixo-ritmo'] = function () {
    return rhythm('Antecipação no baixo', [
      { label: 'Baixo', hits: [0, 4, 7, 12], accent: [0, 7], midi: 33, dur: 0.5 }
    ], 70, 'Dois compassos em 2/4 (semicolcheias). A nota do 2º compasso chega antes, na última colcheia do 1º.', 16, 2,
      { 7: 'Antecipação: a nota do compasso seguinte começa aqui e se prolonga.' });
  };

  /* ---------- baixo ---------- */
  B['baixo-alternancia'] = function () {
    var frames = [];
    for (var i = 0; i < 8; i++) frames.push(fb('baixo', [{ string: 3, fret: 0, label: i % 2 ? 'm' : 'i', state: 'on' }],
      'Corda Lá solta, dedo ' + (i % 2 ? 'médio (m)' : 'indicador (i)') + '. Depois de tocar, o dedo descansa na corda Mi.', 1, [pluck(33, 1)]));
    [[4, 'Mi'], [3, 'Lá'], [2, 'Ré'], [1, 'Sol']].forEach(function (s, si) {
      for (var j = 0; j < 4; j++) frames.push(fb('baixo', [{ string: s[0], fret: 0, label: (si * 4 + j) % 2 ? 'm' : 'i', state: 'on' }],
        'Corda ' + s[1] + ': continue alternando i e m. Abafe a corda que acabou de soar.', 1, [pluck(BASS[s[0]], 1)]));
    });
    frames.forEach(function (f, i) { f.pluck = { finger: i % 2 ? 'm' : 'i', string: f.dots[0].string }; });
    return { title: 'Alternância de dedos no baixo', bpm: 60, frames: frames };
  };
  B['baixo-mao-direita'] = B['baixo-alternancia'];

  function bassChordTones(sym) {
    var q = qualityOf(sym), r = rootOf(sym), rp = T.pc(r);
    var onE = fretFor(rp, BASS[4], 4), onA = fretFor(rp, BASS[3], 4);
    var s = onE >= 1 && onE <= 7 ? 4 : 3, rf = s === 4 ? onE : onA;
    if (rf < 2) rf += 12;
    var minor = q === 'm7' || q === 'm7(b5)';
    var third = { string: s - 1, fret: rf - (minor ? 2 : 1) }, fifth = { string: s - 1, fret: rf + (q === 'm7(b5)' ? 1 : 2) };
    return fingerByFrets([{ string: s, fret: rf, label: '1' }, { string: third.string, fret: third.fret, label: minor ? 'b3' : '3' }, { string: fifth.string, fret: fifth.fret, label: q === 'm7(b5)' ? 'b5' : '5' }]
      .map(function (d) { d.midi = BASS[d.string] + d.fret; return d; }));
  }
  B['baixo-tonicas'] = function (k) {
    var prog = T.twoFiveOne(k), frames = [];
    prog.forEach(function (sym) {
      var t = bassChordTones(sym), order = [t[0], t[1], t[2], t[1]];
      order.forEach(function (n, i) {
        frames.push(fb('baixo', t.map(function (d) { return { string: d.string, fret: d.fret, label: d.label, state: d === n ? 'on' : 'ghost', finger: d.finger }; }),
          sym + ': ' + ['tônica', 'terça', 'quinta', 'terça'][i] + ' (' + n.label + '). Mesmo desenho para qualquer acorde: só muda a casa.', 1, [pluck(n.midi, 0.9)]));
      });
    });
    return { title: 'Tônica, terça e quinta no baixo', bpm: 66, frames: frames };
  };
  B['linha-baixo'] = function (k) {
    var prog = T.twoFiveOne(k).concat([T.harmonicField(k)[0].cifra]), frames = [];
    prog.forEach(function (sym) {
      var t = bassChordTones(sym);
      frames.push(fb('baixo', [{ string: t[0].string, fret: t[0].fret, label: '1', state: 'on', finger: t[0].finger }], sym + ': uma tônica por compasso, deixando soar.', 4, [pluck(t[0].midi, 2.4)]));
    });
    prog.forEach(function (sym) {
      var t = bassChordTones(sym);
      frames.push(fb('baixo', [{ string: t[0].string, fret: t[0].fret, label: '1', state: 'on', finger: t[0].finger }, { string: t[2].string, fret: t[2].fret, label: '5', state: 'ghost', finger: t[2].finger }], sym + ': tônica no tempo 1…', 2, [pluck(t[0].midi, 1.2)]));
      frames.push(fb('baixo', [{ string: t[0].string, fret: t[0].fret, label: '1', state: 'ghost', finger: t[0].finger }, { string: t[2].string, fret: t[2].fret, label: '5', state: 'on', finger: t[2].finger }], '…e quinta no tempo 3.', 2, [pluck(t[2].midi, 1.2)]));
    });
    return { title: 'Linha de baixo: ' + prog.join(' | '), bpm: 66, frames: frames };
  };
  B['baixo-linha-sabado'] = B['linha-baixo'];

  /* ---------- flauta ---------- */
  var FLUTE = {   /* chaves pressionadas: polegar, L1, L2, L3, R1, R2, R3, R4 (Ré♯) */
    Si: { keys: ['th', 'L1', 'R4'], midi: 71 },
    'Lá': { keys: ['th', 'L1', 'L2', 'R4'], midi: 69 },
    Sol: { keys: ['th', 'L1', 'L2', 'L3', 'R4'], midi: 67 }
  };
  function fluteFrame(name, caption, beats) {
    return { kind: 'flute', note: name, keys: FLUTE[name].keys, caption: caption, beats: beats || 1, sound: [{ midi: FLUTE[name].midi, dur: (beats || 1) * 0.9, kind: 'flute' }] };
  }
  B['flauta-digitacao'] = function () {
    var mel = ['Si', 'Lá', 'Sol', 'Lá', 'Si', 'Si', 'Si'];
    return { title: 'Si, Lá e Sol na flauta', bpm: 60, frames: [
      fluteFrame('Si', 'Si: polegar esquerdo e indicador esquerdo. O mindinho direito fica na chave de Ré♯.', 2),
      fluteFrame('Lá', 'Lá: acrescente o dedo médio esquerdo.', 2),
      fluteFrame('Sol', 'Sol: acrescente o anelar esquerdo.', 2)
    ].concat(mel.map(function (n, i) { return fluteFrame(n, 'Melodia: ' + mel.map(function (x, j) { return j === i ? '[' + x + ']' : x; }).join(' '), i >= 4 ? 1 : 1); })) };
  };
  B['flauta-sessao'] = B['flauta-digitacao'];
  B['flauta-trecho'] = B['flauta-digitacao'];
  B['flauta-notas-longas'] = function () {
    var frames = [];
    for (var b = 1; b <= 8; b++) {
      var som = b <= 4;
      frames.push({ kind: 'breath', phase: som ? 'som' : 'pausa', count: som ? b : b - 4, total: 4, note: 'Si',
        caption: som ? 'Som: sustente o Si por 4 tempos, com o ar firme até o fim (' + b + ')' : 'Descanso: respire pelos cantos da boca, enchendo a barriga (' + (b - 4) + ')',
        beats: 1, sound: b === 1 ? [{ midi: 71, dur: 3.8, kind: 'flute' }] : [{ midi: 96, dur: 0.04, kind: 'click', vol: 0.2 }] });
    }
    return { title: 'Notas longas: 4 tempos de som, 4 de descanso', bpm: 60, frames: frames };
  };
  B['flauta-emissao'] = function () {
    var cap = [
      'O bocal encosta no queixo, logo abaixo do lábio inferior. O orifício fica sob o centro da boca.',
      'O lábio inferior cobre cerca de um terço do orifício.',
      'Lábios soltos, como quem diz “pu”. Sopre um fio de ar na borda do outro lado do orifício.',
      'Sem som? Gire o bocal um pouco para dentro…',
      '…ou um pouco para fora, até o som ficar limpo. Tentativas curtas, com descanso.'
    ];
    return { title: 'Emissão só com o bocal', bpm: 30, frames: cap.map(function (c, i) {
      return { kind: 'embouchure', stage: i, caption: c, beats: 1.5, sound: i === 2 ? [{ midi: 69, dur: 1.4, kind: 'flute' }] : [] };
    }) };
  };

  /* ---------- teclado ---------- */
  function kb(keys, caption, beats, sound) { return { kind: 'keyboard', keys: keys, caption: caption, beats: beats || 1, sound: sound || [] }; }
  function kbSeq(notes, captionFor) {
    return notes.map(function (n, i) {
      return kb(notes.slice(0, i + 1).map(function (m, j) { return { midi: m.midi, label: m.finger ? String(m.finger) : '', finger: m.finger, state: j === i ? 'on' : 'ghost', hand: m.hand }; }),
        captionFor(n, i), 1, [{ midi: n.midi, dur: 0.7, kind: 'piano' }]);
    });
  }
  B['teclado-cinco-dedos'] = function (k) {
    var sc = T.majorScale(k).map(T.pc), base = 60 + sc[0] - (sc[0] > 6 ? 12 : 0);
    var five = [0, 1, 2, 3, 4].map(function (i) { return { midi: base + ((sc[i] - sc[0] + 12) % 12), finger: i + 1 }; });
    var frames = kbSeq(five.concat(five.slice(0, 4).reverse()), function (n) { return 'Mão direita, posição de cinco dedos em ' + T.keyName(k) + ': dedo ' + n.finger + '.'; });
    var cScale = [[60, 1], [62, 2], [64, 3], [65, 1], [67, 2], [69, 3], [71, 4], [72, 5]].map(function (x) { return { midi: x[0], finger: x[1] }; });
    frames = frames.concat(kbSeq(cScale, function (n, i) {
      return i === 3 ? 'Passagem do polegar: o dedo 1 passa por baixo para tocar o Fá.' : 'Escala de Dó maior, mão direita: dedo ' + n.finger + '. (Dedilhado de Dó; nos outros tons, confira num livro de escalas.)';
    }));
    return { title: 'Cinco dedos e passagem do polegar', bpm: 66, frames: frames };
  };
  B['teclado-aquecer'] = B['teclado-cinco-dedos'];
  function nearestVoicing(pcs, prev) {
    /* escolhe a inversão (em torno do Dó central) com o menor movimento em relação ao acorde anterior */
    var best = null;
    for (var inv = 0; inv < pcs.length; inv++) {
      var order = pcs.slice(inv).concat(pcs.slice(0, inv)), notes = [], last = 52;
      order.forEach(function (p) { var m = last + ((p - last % 12) + 12) % 12; if (notes.length && m <= notes[notes.length - 1]) m += 12; notes.push(m); last = m; });
      for (var shift = -12; shift <= 12; shift += 12) {
        var cand = notes.map(function (m) { return m + shift; });
        if (cand[0] < 55 || cand[cand.length - 1] > 79) continue;
        var cost = prev ? cand.reduce(function (a, m, i) { return a + Math.abs(m - (prev[i] || prev[prev.length - 1])); }, 0) : Math.abs(cand[0] - 60);
        if (!best || cost < best.cost) best = { notes: cand, cost: cost };
      }
    }
    return best.notes;
  }
  B['teclado-triades'] = function (k) {
    var sc = T.majorScale(k), prev = null, frames = [];
    [[0, 'I'], [3, 'IV'], [4, 'V'], [0, 'I']].forEach(function (d) {
      var root = T.cifra(sc[d[1] === 'IV' ? 3 : d[0]]);
      var pcs = T.chordNotes(root, '').map(T.pc), v = nearestVoicing(pcs, prev);
      prev = v;
      frames.push(kb(v.map(function (m) { return { midi: m, label: role(pcs[0], m), state: 'on' }; }),
        d[1] + ' (' + root + '): inversão mais próxima do acorde anterior. Repare quais notas ficam paradas.', 3,
        v.map(function (m) { return { midi: m, dur: 1.6, kind: 'piano' }; })));
    });
    return { title: 'I-IV-V-I com inversões próximas', bpm: 60, frames: frames };
  };
  B['teclado-campo'] = function (k) {
    var f = T.harmonicField(k), prev = null;
    return { title: 'Campo harmônico no teclado', bpm: 60, frames: f.map(function (c) {
      var pcs = T.chordNotes(rootOf(c.cifra), qualityOf(c.cifra)).map(T.pc), v = nearestVoicing(pcs, prev);
      prev = v;
      return kb(v.map(function (m) { return { midi: m, label: role(pcs[0], m), state: 'on' }; }), c.grau + ': ' + c.cifra + '.', 2, v.map(function (m) { return { midi: m, dur: 1.4, kind: 'piano' }; }));
    }) };
  };
  B['teclado-baixo-acordes'] = function (k) {
    var f = T.harmonicField(k), prog = [f[1], f[4], f[0], f[0]], prev = null;
    return { title: 'Baixo na esquerda, acorde na direita', bpm: 60, frames: prog.map(function (c) {
      var r = rootOf(c.cifra), pcs = T.chordNotes(r, qualityOf(c.cifra)).map(T.pc), v = nearestVoicing(pcs.slice(1), prev), bass = 36 + T.pc(r) + (T.pc(r) < 5 ? 12 : 0);
      prev = v;
      var keys = [{ midi: bass, label: '1', state: 'on', hand: 'e' }].concat(v.map(function (m) { return { midi: m, label: role(pcs[0], m), state: 'on' }; }));
      return kb(keys, c.cifra + ': fundamental na mão esquerda, o resto do acorde na direita.', 4, keys.map(function (x) { return { midi: x.midi, dur: 2, kind: 'piano' }; }));
    }) };
  };
  B['teclado-iivi'] = function (k) {
    var f = T.harmonicField(k), prog = [f[1], f[4], f[0]], prev = null;
    return { title: 'II-V-I com notas-guia', bpm: 60, frames: prog.map(function (c, i) {
      var r = rootOf(c.cifra), q = qualityOf(c.cifra), ns = T.chordNotes(r, q).map(T.pc);
      var guide = nearestVoicing([ns[1], ns[3]], prev), bass = 36 + T.pc(r) + (T.pc(r) < 5 ? 12 : 0);
      prev = guide;
      var keys = [{ midi: bass, label: '1', state: 'on', hand: 'e' }].concat(guide.map(function (m) { return { midi: m, label: role(ns[0], m), state: 'on' }; }));
      return kb(keys, c.cifra + ': mão direita só com 3ª e 7ª.' + (i ? ' Uma nota ficou, a outra desceu meio tom.' : ''), 4, keys.map(function (x) { return { midi: x.midi, dur: 2, kind: 'piano' }; }));
    }) };
  };

  /* ---------- desenho ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* Recorte de casas: calculado por grupo de quadros (cada posição de escala tem o seu). */
  /* ---------- mãos ---------- */
  /* Cada dedo é um grupo SVG; ao trocar de quadro ele parte da posição do quadro anterior (--dx, --dy) e chega à atual. */
  function finger(cls, x, tip, base, label, from, width) {
    var dx = from ? from.x - x : 0, dy = from ? from.tip - tip : 0, w = width || 13;
    var st = (dx || dy) ? ' style="--dx:' + dx.toFixed(1) + 'px;--dy:' + dy.toFixed(1) + 'px"' : '';
    return '<g class="' + cls + (dx || dy ? ' hand-anim' : '') + '"' + st + '>' +
      '<line class="hf-edge" x1="' + x + '" y1="' + base + '" x2="' + x + '" y2="' + tip + '" style="stroke-width:' + (w + 2.5) + 'px"/>' +
      '<line class="hf-skin" x1="' + x + '" y1="' + base + '" x2="' + x + '" y2="' + tip + '" style="stroke-width:' + w + 'px"/>' +
      (label ? '<text class="hf-num" x="' + x + '" y="' + (base < tip ? Math.max(base, tip - 16) : Math.min(base, tip + 20)) + '">' + esc(label) + '</text>' : '') + '</g>';
  }
  /* Mão esquerda no braço: posição a partir do dedo que pressiona; os outros pairam nas casas seguintes. */
  function leftHandLayout(f, geo) {
    var on = (f.dots || []).filter(function (d) { return d.state !== 'ghost' && d.fret > 0 && d.finger; });
    if (!on.length) return null;
    var pos = Math.min.apply(null, on.map(function (d) { return d.fret - d.finger + 1; })), out = {};
    for (var n = 1; n <= 4; n++) {
      var p = on.filter(function (d) { return d.finger === n; });
      if (p.length) {
        var far = p.reduce(function (a, d) { return d.string > a.string ? d : a; });   /* pestana: a ponta vai até a corda mais grave */
        out[n] = { x: geo.colX(far.fret), tip: geo.y(far.string) + 4, press: true, barre: p.length > 1 ? geo.y(Math.min.apply(null, p.map(function (d) { return d.string; }))) : null };
      } else {
        /* paira sobre a nota que vai tocar (pontos apagados com o mesmo dedo); senão, na casa da posição */
        var nxt = (f.dots || []).filter(function (d) { return d.finger === n && d.fret > 0; })[0];
        out[n] = { x: geo.colX(nxt ? nxt.fret : Math.max(geo.from + (geo.from === 0 ? 1 : 0), Math.min(geo.to, pos + n - 1))), tip: geo.top - 14, press: false };
      }
    }
    return out;
  }
  function drawLeftHand(cur, prev, geo) {
    var h = '<g class="hand hand-l" aria-hidden="true">', xs = [1, 2, 3, 4].map(function (n) { return cur[n].x; });
    [4, 3, 2, 1].forEach(function (n) {
      h += finger('hf' + (cur[n].press ? ' press' : ''), cur[n].x, cur[n].tip, -220, String(n), prev && prev[n]);
    });
    var px = Math.min.apply(null, xs) - 16, pw = Math.max.apply(null, xs) - Math.min.apply(null, xs) + 32;
    var pdx = prev ? (prev[1].x + prev[4].x) / 2 - (cur[1].x + cur[4].x) / 2 : 0;
    h += '<rect class="hand-palm' + (pdx ? ' hand-anim' : '') + '"' + (pdx ? ' style="--dx:' + pdx.toFixed(1) + 'px;--dy:0px"' : '') + ' x="' + px + '" y="-20" width="' + pw + '" height="' + (geo.top - 26) + '" rx="14"/>';
    return h + '</g>';
  }
  /* Mão direita: i, m (e a, p no violão). O dedo ativo puxa a corda; no baixo, apoia na corda de baixo. */
  function rightHandLayout(f, geo) {
    if (!f.pluck) return null;
    var bass = f.inst === 'baixo', n = bass ? 4 : 6, names = bass ? ['i', 'm'] : ['p', 'i', 'm', 'a'];
    var home = bass ? { i: 1, m: 1 } : { p: 5, i: 3, m: 2, a: 1 }, out = {};
    names.forEach(function (nm, k) {
      var x = geo.rx + 14 + (bass ? k * 22 : (nm === 'p' ? 8 : (k - 1) * 18 + 6)), act = f.pluck.finger === nm;
      var s = act ? f.pluck.string : (bass && f.pluck.finger !== nm ? Math.max(1, f.pluck.string - 1) : home[nm]);
      var fromBelow = nm === 'p';
      var tip = act ? (bass ? geo.y(Math.min(n, s + 1)) - 3 : geo.y(s) + (fromBelow ? 12 : -12)) : geo.y(s) + (fromBelow ? 14 : -12);
      out[nm] = { x: x, tip: tip, act: act, below: fromBelow, start: act ? geo.y(s) : null };
    });
    return out;
  }
  function drawRightHand(cur, prev, geo) {
    var h = '<g class="hand hand-r" aria-hidden="true">';
    Object.keys(cur).forEach(function (nm) {
      var c = cur[nm], from = prev && prev[nm] ? prev[nm] : null;
      if (c.act) from = { x: from ? from.x : c.x, tip: c.start };   /* o dedo ativo parte da corda tocada */
      h += finger('hf' + (c.act ? ' press' : ''), c.x, c.tip, c.below ? geo.H + 220 : -220, nm, from, 11);
    });
    var xs = Object.keys(cur).filter(function (nm) { return !cur[nm].below; }).map(function (nm) { return cur[nm].x; });
    h += '<rect class="hand-palm" x="' + (Math.min.apply(null, xs) - 14) + '" y="-20" width="' + (Math.max.apply(null, xs) - Math.min.apply(null, xs) + 28) + '" height="' + (geo.top - 26) + '" rx="12"/>';
    return h + '</g>';
  }

  /* Teclado: dedos 1 a 5 em cada tecla tocada; mão esquerda ('e' ou 'L') e direita. */
  function kbFingers(keys) {
    var out = (keys || []).map(function (k) { var c = {}; for (var x in k) c[x] = k[x]; c.hand = (k.hand === 'e' || k.hand === 'L') ? 'L' : 'R'; return c; });
    ['L', 'R'].forEach(function (h) {
      var hk = out.filter(function (k) { return k.hand === h && !k.finger && k.state === 'on'; }).sort(function (a, b) { return a.midi - b.midi; });
      if (!hk.length) return;
      var lo = hk[0].midi, hi = hk[hk.length - 1].midi, n = hk.length, last = 0;
      var fs = hk.map(function (k) {
        var r = n >= 3 ? Math.round(4 * (k.midi - lo) / Math.max(1, hi - lo)) : Math.min(4, Math.round((k.midi - lo) / 2));
        return 1 + r;
      });
      for (var i = 0; i < n; i++) { if (fs[i] <= last) fs[i] = last + 1; last = fs[i]; }
      for (var j = n - 1; j >= 0; j--) if (fs[j] > 5 - (n - 1 - j)) fs[j] = 5 - (n - 1 - j);
      /* contados como se fosse a mão direita (1 no grave); na esquerda o 5 fica no grave */
      hk.forEach(function (k, i) { k.finger = h === 'L' ? 6 - fs[i] : fs[i]; });
    });
    return out;
  }

  function fretWindow(demo, group) {
    var frets = [];
    demo.frames.forEach(function (f) { if ((f.group || 0) === group) (f.dots || []).forEach(function (d) { frets.push(d.fret); }); });
    var lo = frets.length ? Math.min.apply(null, frets) : 0, hi = frets.length ? Math.max.apply(null, frets) : 4;
    var from = Math.max(0, lo - 1), to = Math.max(from + 4, hi + 1);
    if (from <= 1) from = 0;
    return { from: from, to: to };
  }
  function demoHands(demo) {
    if (!demo._hands) demo._hands = {
      lh: demo.frames.some(function (fr) { return (fr.dots || []).some(function (d) { return d.finger && d.fret > 0; }); }),
      rh: demo.frames.some(function (fr) { return !!fr.pluck; })
    };
    return demo._hands;
  }
  function drawFretboard(demo, f, prev, opts) {
    var inst = f.inst, n = inst === 'baixo' ? 4 : 6, grp = f.group || 0;
    demo._win = demo._win || {};
    var win = demo._win[grp] || (demo._win[grp] = fretWindow(demo, grp));
    var hd = demoHands(demo), show = !(opts && opts.hands === false) && (hd.lh || hd.rh);
    var rz = show && hd.rh ? 74 : 0;
    var cols = win.to - win.from + 1, BW = 340, W = BW + rz, left = 34, right = 10, top = show ? 62 : 16, gap = 27, H = top + 16 + gap * (n - 1) + 18;
    var cw = (BW - left - right) / cols;
    var y = function (s) { return top + (s - 1) * gap; };
    var h = '<svg class="demo-svg fretboard' + (show ? ' with-hands' : '') + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Braço do ' + (inst === 'baixo' ? 'baixo' : 'violão') + '">';
    h += '<rect class="fb-wood" x="' + left + '" y="' + (top - 6) + '" width="' + (W - left - right) + '" height="' + (gap * (n - 1) + 12) + '" rx="4"/>';
    for (var c = 0; c <= cols; c++) {
      var fx = left + c * cw, isNut = win.from === 0 && c === 0;
      h += '<line class="' + (isNut ? 'fb-nut' : 'fb-fret') + '" x1="' + fx + '" x2="' + fx + '" y1="' + (top - 6) + '" y2="' + (top + gap * (n - 1) + 6) + '"/>';
    }
    for (var fr = win.from + (win.from === 0 ? 1 : 0); fr <= win.to; fr++) {
      var cx = left + (fr - win.from + (win.from === 0 ? -0.5 : 0.5)) * cw;
      if ([3, 5, 7, 9, 15, 17].indexOf(fr) >= 0) h += '<circle class="fb-mark" cx="' + cx + '" cy="' + (top + gap * (n - 1) / 2) + '" r="4"/>';
      if (fr === 12) h += '<circle class="fb-mark" cx="' + cx + '" cy="' + (top + gap * 1.5) + '" r="4"/><circle class="fb-mark" cx="' + cx + '" cy="' + (top + gap * (n - 2.5)) + '" r="4"/>';
      h += '<text class="fb-num" x="' + cx + '" y="' + (H - 3) + '">' + fr + '</text>';
    }
    for (var s = 1; s <= n; s++) {
      h += '<line class="fb-string" style="stroke-width:' + (0.8 + (s - 1) * (inst === 'baixo' ? 0.55 : 0.28)) + '" x1="' + left + '" x2="' + (W - right) + '" y1="' + y(s) + '" y2="' + y(s) + '"/>';
      if (rz && f.pluck && f.pluck.string === s) h += '<line class="fb-string plucked" x1="' + (BW - right) + '" x2="' + (W - right) + '" y1="' + y(s) + '" y2="' + y(s) + '"/>';
      h += '<text class="fb-open" x="4" y="' + (y(s) + 4) + '">' + OPEN_NAME[inst][s] + '</text>';
    }
    (f.dots || []).forEach(function (d) {
      var cx = d.fret === 0 ? left - 12 : left + (d.fret - win.from + (win.from === 0 ? -0.5 : 0.5)) * cw;
      h += '<g class="fb-dot ' + (d.state || 'on') + '"><circle cx="' + cx + '" cy="' + y(d.string) + '" r="' + (d.state === 'ghost' ? 10 : 12.5) + '"/>' +
        (d.label ? '<text x="' + cx + '" y="' + (y(d.string) + 4.2) + '">' + esc(d.label) + '</text>' : '') + '</g>';
    });
    if (show) {
      var geo = { y: y, top: top, H: H, from: win.from, to: win.to, rx: BW - right + 2,
        colX: function (fr) { return left + (fr - win.from + (win.from === 0 ? -0.5 : 0.5)) * cw; } };
      var samePlace = prev && prev.kind === 'fretboard' && (prev.group || 0) === grp;
      var lh = leftHandLayout(f, geo);
      if (lh) h += drawLeftHand(lh, samePlace ? leftHandLayout(prev, geo) : null, geo);
      var rh = rz ? rightHandLayout(f, geo) : null;
      if (rh) h += drawRightHand(rh, samePlace ? rightHandLayout(prev, geo) : null, geo);
    }
    return h + '</svg>';
  }
  var BLACK = { 1: 1, 3: 1, 6: 1, 8: 1, 10: 1 };
  function drawKeyboard(demo, f, prev, opts) {
    if (!demo._kw) {
      var all = [];
      demo.frames.forEach(function (fr) { (fr.keys || []).forEach(function (k) { all.push(k.midi); }); });
      var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
      lo = lo - ((lo % 12) + 12) % 12; hi = hi + (11 - hi % 12);
      if (hi - lo < 23) hi = lo + 23;
      demo._kw = { lo: lo, hi: hi };
    }
    var lo2 = demo._kw.lo, hi2 = demo._kw.hi, whites = [];
    for (var m = lo2; m <= hi2; m++) if (!BLACK[m % 12]) whites.push(m);
    var W = 340, ww = W / whites.length, H = 118, wx = {};
    whites.forEach(function (mm, i) { wx[mm] = i * ww; });
    var lit = {};
    (f.keys || []).forEach(function (k) { lit[k.midi] = k; });
    var show = !(opts && opts.hands === false), HT = show ? H + 58 : H;
    var h = '<svg class="demo-svg keyboard' + (show ? ' with-hands' : '') + '" viewBox="0 0 ' + W + ' ' + HT + '" role="img" aria-label="Teclado">';
    whites.forEach(function (mm) {
      var k = lit[mm];
      h += '<rect class="kb-white ' + (k ? k.state + (k.hand ? ' left' : '') : '') + '" x="' + wx[mm] + '" y="2" width="' + (ww - 1.5) + '" height="' + (H - 4) + '" rx="3"/>';
      if (k && k.label) h += '<text class="kb-label" x="' + (wx[mm] + ww / 2 - 0.75) + '" y="' + (H - 12) + '">' + esc(k.label) + '</text>';
      if (mm % 12 === 0) h += '<text class="kb-c" x="' + (wx[mm] + ww / 2) + '" y="' + (H - 30) + '">Dó' + (mm / 12 - 1) + '</text>';
    });
    for (var b = lo2; b <= hi2; b++) {
      if (!BLACK[b % 12]) continue;
      var k2 = lit[b], bx = wx[b - 1] + ww * 0.66;
      h += '<rect class="kb-black ' + (k2 ? k2.state + (k2.hand ? ' left' : '') : '') + '" x="' + bx + '" y="2" width="' + (ww * 0.62) + '" height="' + (H * 0.6) + '" rx="2"/>';
      if (k2 && k2.label) h += '<text class="kb-label on-black" x="' + (bx + ww * 0.31) + '" y="' + (H * 0.6 - 8) + '">' + esc(k2.label) + '</text>';
    }
    if (show) {
      var keyX = function (m) { return BLACK[m % 12] ? wx[m - 1] + ww * 0.97 : wx[m] + ww / 2 - 0.75; };
      var cur = kbHandsLayout(f, keyX, ww, H), old = prev && prev.kind === 'keyboard' ? kbHandsLayout(prev, keyX, ww, H) : {};
      ['L', 'R'].forEach(function (hn) {
        var c = cur[hn];
        if (!c) return;
        var o = old[hn], xs = [];
        h += '<g class="hand hand-kb" aria-hidden="true">';
        [1, 2, 3, 4, 5].forEach(function (n) {
          xs.push(c[n].x);
          h += finger('hf' + (c[n].press ? ' press' : ''), c[n].x, c[n].tip, H + 260, String(n), o && o[n], n === 1 ? 14 : 12);
        });
        var pdx = o ? (o[1].x + o[5].x) / 2 - (c[1].x + c[5].x) / 2 : 0;
        h += '<rect class="hand-palm' + (pdx ? ' hand-anim' : '') + '"' + (pdx ? ' style="--dx:' + pdx.toFixed(1) + 'px;--dy:0px"' : '') + ' x="' + (Math.min.apply(null, xs) - 14) + '" y="' + (H + 34) + '" width="' + (Math.max.apply(null, xs) - Math.min.apply(null, xs) + 28) + '" height="60" rx="14"/></g>';
      });
    }
    return h + '</svg>';
  }
  /* Posição de cada mão no teclado: os dedos que tocam afundam na tecla; os outros pairam nas teclas vizinhas. */
  function kbHandsLayout(f, keyX, ww, H) {
    var keys = kbFingers(f.keys).filter(function (k) { return k.state === 'on'; }), out = {};
    ['L', 'R'].forEach(function (hn) {
      var hk = keys.filter(function (k) { return k.hand === hn; });
      if (!hk.length) return;
      var ref = hk[0], thumbX = hn === 'R' ? keyX(ref.midi) - (ref.finger - 1) * ww : keyX(ref.midi) + (ref.finger - 1) * ww, o = {};
      for (var n = 1; n <= 5; n++) {
        var p = hk.filter(function (k) { return k.finger === n; })[0];
        o[n] = p ? { x: keyX(p.midi), tip: BLACK[p.midi % 12] ? H * 0.6 - 16 : H - 26, press: true }
          : { x: thumbX + (hn === 'R' ? 1 : -1) * (n - 1) * ww, tip: H + 12, press: false };
      }
      out[hn] = o;
    });
    return out;
  }
  function drawFlute(f, prev, opts) {
    var order = [['th', 'Polegar'], ['L1', '1'], ['L2', '2'], ['L3', '3'], ['R1', '1'], ['R2', '2'], ['R3', '3'], ['R4', 'Ré♯']];
    var show = !(opts && opts.hands === false);
    var h = '<svg class="demo-svg flute' + (show ? ' with-hands' : '') + '" viewBox="0 0 340 ' + (show ? 132 : 120) + '" role="img" aria-label="Dedilhado da flauta: ' + esc(f.note) + '">';
    h += '<rect class="fl-body" x="8" y="48" width="324" height="22" rx="11"/>';
    if (!show) h += '<text class="fl-hand" x="70" y="24">mão esquerda</text><text class="fl-hand" x="236" y="24">mão direita</text>';
    var xs = [36, 78, 112, 146, 206, 240, 274, 312], labs = '';
    order.forEach(function (o, i) {
      var on = f.keys.indexOf(o[0]) >= 0;
      h += '<circle class="fl-key ' + (on ? 'on' : '') + '" cx="' + xs[i] + '" cy="59" r="' + (o[0] === 'th' || o[0] === 'R4' ? 9 : 12) + '"/>';
      labs += '<text class="fl-lab' + (show ? ' halo' : '') + '" x="' + xs[i] + '" y="' + (show ? 104 : 96) + '">' + o[1] + '</text>';
    });
    if (!show) h += labs;
    if (show) {
      /* dedos: os que fecham a chave descem até ela; os outros ficam levantados. O polegar vem por baixo. */
      h += '<g class="hand hand-fl" aria-hidden="true">';
      order.forEach(function (o, i) {
        var thumb = o[0] === 'th', on = f.keys.indexOf(o[0]) >= 0, was = prev ? prev.keys.indexOf(o[0]) >= 0 : on;
        var tipOf = function (pressed) { return thumb ? (pressed ? 62 : 86) : (pressed ? 56 : 34); };
        var tip = tipOf(on), from = was !== on ? { x: xs[i], tip: tipOf(was) } : null;
        h += finger('fl-finger ' + (on ? 'press' : 'up'), xs[i], tip, thumb ? 160 : -40, '', from, thumb || o[0] === 'R4' ? 10 : 13);
      });
      h += '</g>' + labs + '<text class="fl-hand" x="92" y="124">mão esquerda</text><text class="fl-hand" x="258" y="124">mão direita</text>';
      return h + '<text class="fl-note" x="176" y="24">' + esc(f.note) + '</text></svg>';
    }
    return h + '<text class="fl-note" x="170" y="116">' + esc(f.note) + '</text></svg>';
  }
  function drawEmbouchure(f) {
    var tilt = f.stage === 3 ? -9 : f.stage === 4 ? 9 : 0;
    var h = '<svg class="demo-svg emb" viewBox="0 0 340 170" role="img" aria-label="Embocadura da flauta, vista de lado">';
    h += '<path class="emb-face" d="M40 10 C 80 10 118 30 126 62 L 132 74 C 128 80 120 82 122 88 C 126 96 124 104 116 108 C 112 120 100 150 60 160 L 40 160 Z"/>';
    h += '<path class="emb-lip" d="M126 66 C 136 68 138 74 132 77 C 126 78 122 75 122 72 Z"/><path class="emb-lip" d="M122 82 C 132 82 136 88 130 92 C 124 94 118 90 118 86 Z"/>';
    h += '<g transform="rotate(' + tilt + ' 150 118)"><rect class="emb-tube" x="110" y="104" width="220" height="30" rx="14"/>';
    h += '<ellipse class="emb-hole" cx="150" cy="104" rx="16" ry="5"/>';
    if (f.stage >= 1) h += '<path class="emb-cover" d="M134 104 A16 5 0 0 1 140 100 L 140 108 A16 5 0 0 1 134 104 Z"/>';
    h += '</g>';
    if (f.stage >= 2) h += '<path class="emb-air' + (f.stage === 2 ? ' flow' : '') + '" d="M134 78 C 146 84 156 94 164 102"/>';
    h += '<text class="emb-lab" x="236" y="96">bocal</text><text class="emb-lab" x="168" y="34">lábios soltos</text>';
    return h + '</svg>';
  }
  function drawRhythm(f) {
    var rows = f.rows, steps = f.steps, W = 340, left = 92, cw = (W - left - 6) / steps, rh = 38, H = rows.length * rh + 26;
    var h = '<svg class="demo-svg rhythm" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Linha do tempo do ritmo">';
    for (var s = 0; s < steps; s++) {
      var x = left + s * cw;
      if (s % 4 === 0) h += '<line class="rh-beat' + (s % (4 * f.beatsPerBar) === 0 ? ' bar' : '') + '" x1="' + x + '" x2="' + x + '" y1="2" y2="' + (H - 18) + '"/>';
      if (s % 4 === 0) h += '<text class="rh-num" x="' + (x + cw / 2) + '" y="' + (H - 4) + '">' + ((s / 4) % f.beatsPerBar + 1) + '</text>';
    }
    h += '<rect class="rh-head" x="' + (left + f.step * cw) + '" y="2" width="' + cw + '" height="' + (H - 20) + '" rx="3"/>';
    rows.forEach(function (r, i) {
      var cy = 4 + i * rh + rh / 2;
      h += '<text class="rh-lab" x="4" y="' + (cy + 4) + '">' + esc(r.label) + '</text>';
      for (var s2 = 0; s2 < steps; s2++) {
        var hit = r.hits.indexOf(s2) >= 0, acc = (r.accent || []).indexOf(s2) >= 0;
        if (hit) h += '<circle class="rh-hit' + (acc ? ' acc' : '') + (s2 === f.step ? ' now' : '') + '" cx="' + (left + s2 * cw + cw / 2) + '" cy="' + cy + '" r="' + (acc ? 7.5 : 6.2) + '"/>';
        else h += '<circle class="rh-off" cx="' + (left + s2 * cw + cw / 2) + '" cy="' + cy + '" r="1.6"/>';
      }
    });
    return h + '</svg>';
  }
  function drawBreath(f) {
    var R = 46, circ = 2 * Math.PI * R, frac = f.count / f.total;
    return '<svg class="demo-svg breath ' + f.phase + '" viewBox="0 0 340 130" role="img" aria-label="' + (f.phase === 'som' ? 'Som' : 'Descanso') + '">' +
      '<circle class="br-track" cx="170" cy="64" r="' + R + '"/>' +
      '<circle class="br-fill" cx="170" cy="64" r="' + R + '" stroke-dasharray="' + (circ * frac).toFixed(1) + ' ' + circ.toFixed(1) + '" transform="rotate(-90 170 64)"/>' +
      '<text class="br-count" x="170" y="72">' + f.count + '</text><text class="br-phase" x="170" y="126">' + (f.phase === 'som' ? 'som' : 'descanso') + '</text></svg>';
  }
  function drawStaffCard(f) {
    var y = function (pos) { return 104 - pos * 7; };
    var p = C.drills.staffPos('sol', f.note);
    var h = '<svg class="demo-svg staffcard" viewBox="0 0 340 140" role="img" aria-label="Nota na clave de Sol">';
    for (var i = 0; i < 5; i++) h += '<line class="st-line" x1="20" x2="320" y1="' + y(i * 2) + '" y2="' + y(i * 2) + '"/>';
    h += '<text class="clef" x="22" y="' + (y(2) + 16) + '" font-size="66">𝄞</text>';
    for (var lp = -2; lp >= p; lp -= 2) h += '<line class="st-line" x1="152" x2="188" y1="' + y(lp) + '" y2="' + y(lp) + '"/>';
    h += '<ellipse class="st-head" cx="170" cy="' + y(p) + '" rx="9" ry="6.5" transform="rotate(-20 170 ' + y(p) + ')"/>';
    if (f.reveal) h += '<text class="st-name" x="250" y="' + (y(p) + 6) + '">' + esc(T.pt(f.note)) + '</text>';
    return h + '</svg>';
  }
  function draw(demo, i, opts) {
    var f = demo.frames[i], prev = i > 0 ? demo.frames[i - 1] : null;
    if (f.kind === 'fretboard') return drawFretboard(demo, f, prev, opts);
    if (f.kind === 'keyboard') return drawKeyboard(demo, f, prev, opts);
    if (f.kind === 'flute') return drawFlute(f, prev && prev.kind === 'flute' ? prev : null, opts);
    if (f.kind === 'embouchure') return drawEmbouchure(f);
    if (f.kind === 'rhythm') return drawRhythm(f);
    if (f.kind === 'breath') return drawBreath(f);
    if (f.kind === 'staff') return drawStaffCard(f);
    return '';
  }

  /* Demonstração do bloco, na tonalidade da semana; null quando não há. */
  function forGuide(guideKey, key) {
    var b = B[guideKey];
    if (!b) return null;
    var d = b(key || 'C');
    d.key = guideKey;
    return d;
  }

  C.demos = {
    BUILDERS: B, forGuide: forGuide, draw: draw,
    fretFor: fretFor, chordShape: chordShape, scalePosition: scalePosition, triadTop: triadTop, bassChordTones: bassChordTones, nearestVoicing: nearestVoicing,
    kbFingers: kbFingers, leftHandLayout: leftHandLayout, GUITAR: GUITAR, BASS: BASS, FLUTE: FLUTE
  };
})(typeof window !== 'undefined' ? window : globalThis);
