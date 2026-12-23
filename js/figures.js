/* Compasso: figuras das aulas (pauta, ritmo, árvore de valores, compasso, braço, teclado, tabela).
   As figuras são dados; aqui ficam a validação e o desenho em SVG dos tipos que não dependem da tela.
   Especificação: docs/superpowers/specs/aulas-figuras.md */
(function (g) {
  'use strict';
  var C = (g.Compasso = g.Compasso || {});

  var LETTERS = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };
  var NAT = [0, 2, 4, 5, 7, 9, 11];
  /* "F#3" -> {l, a, oct, midi}; null se inválida */
  function parseNote(s) {
    var m = /^([A-G])(##|#|bb|b)?(-?\d)$/.exec(String(s || ''));
    if (!m) return null;
    var l = LETTERS[m[1]], a = { '': 0, '#': 1, '##': 2, b: -1, bb: -2 }[m[2] || ''], oct = +m[3];
    return { l: l, a: a, oct: oct, midi: 12 * (oct + 1) + NAT[l] + a };
  }
  /* duração em semínimas */
  var DUR = { semibreve: 4, minima: 2, seminima: 1, colcheia: 0.5, semicolcheia: 0.25 };
  function parseItem(it) {
    if (it === '|') return { bar: true };
    var m = /^(p-)?(semibreve|minima|seminima|colcheia|semicolcheia)(\.)?$/.exec(String(it || ''));
    if (!m) return null;
    var d = DUR[m[2]];
    return { rest: !!m[1], fig: m[2], dot: !!m[3], dur: m[3] ? d * 1.5 : d };
  }
  function meterLen(meter) {
    var m = /^(\d+)\/(\d+)$/.exec(String(meter || ''));
    if (!m) return null;
    return +m[1] * (4 / +m[2]);
  }
  var STRENGTH = { forte: 1, 'meio-forte': 1, fraco: 1 };

  /* Lista de problemas (vazia = figura válida). */
  function validate(f) {
    var errs = [];
    function err(m) { errs.push(m); }
    if (!f || typeof f !== 'object') return ['figura vazia'];
    if (typeof f.caption !== 'string' || f.caption.length < 8) err('legenda curta ou ausente');
    if (f.type === 'staff') {
      if (f.clef !== 'sol' && f.clef !== 'fa') err('clave inválida');
      if (!Array.isArray(f.notes) || !f.notes.length || f.notes.length > 8) err('de 1 a 8 notas');
      (f.notes || []).forEach(function (n) {
        var p = parseNote(n);
        if (!p) return err('nota inválida: ' + n);
        var lo = f.clef === 'fa' ? parseNote('C2').midi : parseNote('A3').midi, hi = f.clef === 'fa' ? parseNote('E4').midi : parseNote('C6').midi;
        if (p.midi < lo - 2 || p.midi > hi + 2) err('nota fora da faixa da clave: ' + n);
      });
      if (f.labels && f.labels.length !== (f.chord ? 1 : (f.notes || []).length) && !(f.chord && f.labels.length === (f.notes || []).length)) err('rótulos não batem com as notas');
      (f.labels || []).forEach(function (l) { if (String(l).length > 6) err('rótulo longo: ' + l); });
    } else if (f.type === 'rhythm') {
      if (!Array.isArray(f.items) || !f.items.length || f.items.length > 24) err('de 1 a 24 itens');
      var len = f.meter ? meterLen(f.meter) : null, acc = 0, n = 0;
      if (f.meter && !len) err('compasso inválido: ' + f.meter);
      (f.items || []).forEach(function (it) {
        var p = parseItem(it);
        if (!p) return err('figura inválida: ' + it);
        if (p.bar) { if (len && Math.abs(acc - len) > 1e-9) err('compasso soma ' + acc + ' semínimas, esperado ' + len); acc = 0; return; }
        acc += p.dur; n++;
      });
      if (len && acc > 0 && Math.abs(acc - len) > 1e-9) err('último compasso soma ' + acc + ' semínimas, esperado ' + len);
      if (f.labels && f.labels.length !== n) err('rótulos não batem com as figuras');
    } else if (f.type === 'values') {
      if (!(f.levels >= 2 && f.levels <= 5)) err('levels de 2 a 5');
    } else if (f.type === 'meter') {
      if (!meterLen(f.meter)) err('compasso inválido');
      if (!Array.isArray(f.beats) || !f.beats.length || f.beats.length > 12) err('de 1 a 12 tempos');
      (f.beats || []).forEach(function (b) { if (!STRENGTH[b]) err('tempo inválido: ' + b); });
      if (f.group && f.group.reduce(function (a, b) { return a + b; }, 0) !== (f.beats || []).length) err('grupos não somam os tempos');
    } else if (f.type === 'fretboard') {
      var ns = f.inst === 'baixo' ? 4 : f.inst === 'violao' ? 6 : 0;
      if (!ns) err('instrumento inválido');
      if (!Array.isArray(f.dots) || !f.dots.length) err('sem pontos');
      (f.dots || []).forEach(function (d) {
        if (!(d.string >= 1 && d.string <= ns)) err('corda inválida: ' + d.string);
        if (!(d.fret >= 0 && d.fret <= 15)) err('casa inválida: ' + d.fret);
        if (d.label && String(d.label).length > 3) err('rótulo longo: ' + d.label);
      });
    } else if (f.type === 'keyboard') {
      if (!Array.isArray(f.notes) || !f.notes.length) err('sem notas');
      (f.notes || []).forEach(function (n) { if (!parseNote(n)) err('nota inválida: ' + n); });
      var ms = (f.notes || []).map(parseNote).filter(Boolean).map(function (p) { return p.midi; });
      if (ms.length && Math.max.apply(null, ms) - Math.min.apply(null, ms) > 30) err('teclado largo demais');
      if (f.labels && f.labels.length !== (f.notes || []).length) err('rótulos não batem com as notas');
    } else if (f.type === 'table') {
      if (!Array.isArray(f.head) || !f.head.length || f.head.length > 5) err('de 1 a 5 colunas');
      if (!Array.isArray(f.rows) || !f.rows.length || f.rows.length > 12) err('de 1 a 12 linhas');
      (f.rows || []).forEach(function (r) { if (!Array.isArray(r) || r.length !== (f.head || []).length) err('linha com colunas diferentes'); });
    } else err('tipo desconhecido: ' + f.type);
    return errs;
  }

  C.figures = { parseNote: parseNote, parseItem: parseItem, meterLen: meterLen, validate: validate };
})(typeof window !== 'undefined' ? window : globalThis);
