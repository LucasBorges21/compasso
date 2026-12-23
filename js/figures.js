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
        var lo = f.clef === 'fa' ? parseNote('C2').midi : parseNote('E3').midi, hi = f.clef === 'fa' ? parseNote('G4').midi : parseNote('C6').midi;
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

  /* ---------- desenho ---------- */
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var FLAGS = { colcheia: 1, semicolcheia: 2 };
  /* Uma figura ou pausa com a cabeça na linha y; k é a escala. */
  function glyph(p, x, y, k) {
    k = k || 1;
    var h = '';
    if (p.rest) {
      if (p.fig === 'semibreve') h += '<rect class="fg-rest" x="' + (x - 7 * k) + '" y="' + (y - 10 * k) + '" width="' + 14 * k + '" height="' + 5 * k + '"/>';
      else if (p.fig === 'minima') h += '<rect class="fg-rest" x="' + (x - 7 * k) + '" y="' + (y - 5 * k) + '" width="' + 14 * k + '" height="' + 5 * k + '"/>';
      else if (p.fig === 'seminima') h += '<path class="fg-rest-line" d="M' + (x - 3 * k) + ' ' + (y - 16 * k) + ' l' + 6 * k + ' ' + 7 * k + ' l' + (-6 * k) + ' ' + 6 * k + ' l' + 6 * k + ' ' + 7 * k + ' q' + (-8 * k) + ' ' + (-3 * k) + ' ' + (-3 * k) + ' ' + 8 * k + '"/>';
      else {
        var nf = FLAGS[p.fig];
        h += '<line class="fg-stem" x1="' + (x + 4 * k) + '" y1="' + (y - 12 * k) + '" x2="' + (x - 2 * k) + '" y2="' + (y + (nf === 2 ? 12 : 8) * k) + '"/>';
        for (var r = 0; r < nf; r++) h += '<circle class="fg-head" cx="' + (x - 2 * k - r * 2 * k) + '" cy="' + (y - 10 * k + r * 7 * k) + '" r="' + 2.6 * k + '"/><line class="fg-stem" x1="' + (x - 2 * k - r * 2 * k) + '" y1="' + (y - 9 * k + r * 7 * k) + '" x2="' + (x + 4 * k - r * 1.2 * k) + '" y2="' + (y - 12 * k + r * 7 * k) + '"/>';
      }
    } else {
      var hollow = p.fig === 'semibreve' || p.fig === 'minima';
      h += '<ellipse class="fg-head' + (hollow ? ' hollow' : '') + '" cx="' + x + '" cy="' + y + '" rx="' + 6.2 * k + '" ry="' + 4.4 * k + '" transform="rotate(-20 ' + x + ' ' + y + ')"/>';
      if (p.fig !== 'semibreve') {
        var sx = x + 5.6 * k, top = y - 30 * k;
        h += '<line class="fg-stem" x1="' + sx + '" y1="' + (y - 1.5 * k) + '" x2="' + sx + '" y2="' + top + '"/>';
        for (var fl = 0; fl < (FLAGS[p.fig] || 0); fl++) h += '<path class="fg-flag" d="M' + sx + ' ' + (top + fl * 7 * k) + ' q' + 2 * k + ' ' + 8 * k + ' ' + 9 * k + ' ' + 11 * k + ' q' + (-3 * k) + ' ' + (-5 * k) + ' ' + (-9 * k) + ' ' + (-7 * k) + '"/>';
      }
    }
    if (p.dot) h += '<circle class="fg-head" cx="' + (x + 11 * k) + '" cy="' + (y - 2 * k) + '" r="' + 1.8 * k + '"/>';
    return h;
  }
  function meterText(m, x, y) {
    var a = String(m).split('/');
    return '<text class="fg-meter" x="' + x + '" y="' + (y - 4) + '">' + esc(a[0]) + '</text><text class="fg-meter" x="' + x + '" y="' + (y + 16) + '">' + esc(a[1]) + '</text>';
  }
  function drawRhythm(f) {
    var items = f.items.map(parseItem), W = 340, x0 = f.meter ? 40 : 18, y = 56, li = 0;
    var units = items.reduce(function (a, p) { return a + (p.bar ? 0.6 : 1); }, 0), step = Math.min(44, (W - x0 - 14) / Math.max(1, units));
    var h = '<svg class="fig-svg rhythm" viewBox="0 0 ' + W + ' 100" role="img" aria-label="Ritmo"><line class="fg-line" x1="8" x2="' + (W - 8) + '" y1="' + y + '" y2="' + y + '"/>';
    if (f.meter) h += meterText(f.meter, 20, y - 4);
    var x = x0 + step / 2;
    items.forEach(function (p) {
      if (p.bar) { h += '<line class="fg-bar" x1="' + (x - step * 0.2) + '" x2="' + (x - step * 0.2) + '" y1="' + (y - 20) + '" y2="' + (y + 20) + '"/>'; x += step * 0.6; return; }
      h += glyph(p, x, y, 1);
      if (f.labels) h += '<text class="fg-lab" x="' + x + '" y="' + (y + 34) + '">' + esc(f.labels[li]) + '</text>';
      li++; x += step;
    });
    return h + '<line class="fg-bar" x1="' + (W - 10) + '" x2="' + (W - 10) + '" y1="' + (y - 20) + '" y2="' + (y + 20) + '"/></svg>';
  }
  var TREE = [['semibreve', 'Semibreve', 1], ['minima', 'Mínimas', 2], ['seminima', 'Semínimas', 4], ['colcheia', 'Colcheias', 8], ['semicolcheia', 'Semicolcheias', 16]];
  function drawValues(f) {
    var rows = TREE.slice(0, f.levels), W = 340, lx = f.rests ? 104 : 92, rowH = 46, H = rows.length * rowH + 8;
    var h = '<svg class="fig-svg values" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Árvore de valores">';
    rows.forEach(function (r, i) {
      var y = i * rowH + 36, n = r[2], cw = (W - lx - 8) / n, k = n >= 16 ? 0.62 : n >= 8 ? 0.8 : 1;
      h += '<text class="fg-row" x="4" y="' + (y - 4) + '">' + n + ' ' + r[1].toLowerCase() + '</text>';
      if (f.rests) h += glyph(parseItem('p-' + r[0]), lx - 14, y - 2, 0.8);
      for (var j = 0; j < n; j++) h += glyph(parseItem(r[0]), lx + cw * (j + 0.5), y, k);
      if (i) h += '<line class="fg-sep" x1="' + lx + '" x2="' + (W - 8) + '" y1="' + (y - rowH + 10) + '" y2="' + (y - rowH + 10) + '"/>';
    });
    return h + '</svg>';
  }
  var BEAT_H = { forte: 46, 'meio-forte': 32, fraco: 18 };
  function drawMeter(f) {
    var n = f.beats.length, W = 340, x0 = 52, gapG = 10, groups = f.group || [n], bw = (W - x0 - 10 - gapG * (groups.length - 1)) / n;
    var h = '<svg class="fig-svg meter" viewBox="0 0 ' + W + ' 92" role="img" aria-label="Compasso ' + esc(f.meter) + '">' + meterText(f.meter, 22, 46);
    var x = x0, g = 0, inG = 0;
    f.beats.forEach(function (b, i) {
      h += '<rect class="fg-beat ' + b.replace('-', '') + '" x="' + (x + 2) + '" y="' + (66 - BEAT_H[b]) + '" width="' + (bw - 4) + '" height="' + BEAT_H[b] + '" rx="4"/>' +
        '<text class="fg-lab" x="' + (x + bw / 2) + '" y="84">' + (i + 1) + '</text>';
      x += bw; inG++;
      if (inG === groups[g]) { g++; inG = 0; x += gapG; }
    });
    return h + '</svg>';
  }
  function drawTable(f) {
    return '<div class="fig-table-wrap"><table class="fig-table"><thead><tr>' + f.head.map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      f.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  /* Desenha os tipos independentes da tela; pauta, braço e teclado ficam com o app (reaproveitam os desenhos dele). */
  function render(f) {
    if (f.type === 'rhythm') return drawRhythm(f);
    if (f.type === 'values') return drawValues(f);
    if (f.type === 'meter') return drawMeter(f);
    if (f.type === 'table') return drawTable(f);
    return '';
  }

  C.figures = { parseNote: parseNote, parseItem: parseItem, meterLen: meterLen, validate: validate, render: render };
})(typeof window !== 'undefined' ? window : globalThis);
