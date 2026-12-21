/* Compasso — regras de negócio. Sem acesso a DOM ou armazenamento: tudo aqui é testável no Node. */
(function (g) {
  'use strict';
  var C = (g.Compasso = g.Compasso || {});
  var D = C.data, T = C.theory;

  var SCHEMA = 1;
  var EXPORT_FORMAT = 'compasso-backup';
  var EXPORT_VERSION = 1;
  var LEVELS = { 60: [60, 60, 60, 60, 60, 60, 60], 90: [90, 90, 90, 90, 90, 90, 60], 120: [120, 120, 120, 120, 120, 120, 90] };
  var STATUSES = { ideia: 'Ideia', desenvolvimento: 'Em desenvolvimento', arranjo: 'Arranjo', finalizada: 'Finalizada' };

  /* ---------- Datas (sempre locais, formato AAAA-MM-DD) ---------- */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parse(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function todayISO() { return iso(new Date()); }
  function addDays(s, n) { var d = parse(s); d.setDate(d.getDate() + n); return iso(d); }
  function dow(s) { return (parse(s).getDay() + 6) % 7; } /* 0 = segunda */
  function monday(s) { return addDays(s, -dow(s)); }
  function daysBetween(a, b) { return Math.round((parse(b) - parse(a)) / 86400000); }
  function isDate(s) { return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && iso(parse(s)) === s; }
  var MONTH_NAMES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  function longDate(s) { var d = parse(s); return D.DAY_NAMES[dow(s)] + ', ' + d.getDate() + ' de ' + MONTH_NAMES[d.getMonth()]; }
  function shortDate(s) { var d = parse(s); return pad(d.getDate()) + '/' + pad(d.getMonth() + 1); }

  function uid(prefix) {
    return (prefix || 'id') + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  }
  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function sum(arr, f) { return arr.reduce(function (a, x) { return a + (f ? f(x) : x); }, 0); }

  /* ---------- Plano ---------- */
  function round5(x) { return Math.max(5, Math.round(x / 5) * 5); }
  /* Redistribui os minutos de um dia para chegar ao alvo, mantendo proporções e múltiplos de 5. */
  function scaleDay(blocks, target) {
    var out = clone(blocks);
    var total = sum(out, function (b) { return b.minutes; });
    if (!out.length || total === target) return out;
    var f = target / total;
    out.forEach(function (b) { b.minutes = round5(b.minutes * f); });
    var diff = target - sum(out, function (b) { return b.minutes; });
    var guard = 0;
    while (diff !== 0 && guard++ < 200) {
      var sorted = out.slice().sort(function (a, b) { return b.minutes - a.minutes; });
      var step = diff > 0 ? 5 : -5;
      var target2 = diff > 0 ? sorted[0] : sorted.filter(function (b) { return b.minutes > 5; })[0];
      if (!target2) break;
      target2.minutes += step;
      diff -= step;
    }
    return out;
  }
  function buildDays(keyboard, level) {
    var src = keyboard ? D.KEYS_ON : D.BASE;
    var days = {};
    for (var i = 0; i < 7; i++) days[i] = scaleDay(src[i], LEVELS[level][i]);
    return days;
  }
  function addVersion(state, from, level, keyboard, days, reason) {
    state.planVersions = state.planVersions.filter(function (v) { return v.from !== from; });
    var v = { id: uid('plano'), from: from, level: level, keyboard: keyboard, reason: reason || '', days: days, createdAt: new Date().toISOString() };
    state.planVersions.push(v);
    state.planVersions.sort(function (a, b) { return a.from < b.from ? -1 : a.from > b.from ? 1 : 0; });
    return v;
  }
  function versionFor(state, date) {
    var v = null;
    for (var i = 0; i < state.planVersions.length; i++) if (state.planVersions[i].from <= date) v = state.planVersions[i];
    return v || state.planVersions[0];
  }
  function planFor(state, date) {
    var v = versionFor(state, date);
    return clone(v.days[dow(date)] || []);
  }
  function setLevel(state, level, from) {
    var cur = versionFor(state, from);
    var days = {};
    for (var i = 0; i < 7; i++) days[i] = scaleDay(cur.days[i], LEVELS[level][i]);
    state.settings.level = level;
    return addVersion(state, from, level, cur.keyboard, days, 'Sessões de ' + level + ' minutos');
  }
  function setKeyboard(state, on, from) {
    var level = versionFor(state, from).level;
    state.settings.keyboardFrom = on ? from : null;
    return addVersion(state, from, level, on, buildDays(on, level), on ? 'Teclado ativado' : 'Teclado desativado');
  }
  function saveDay(state, dayIndex, blocks, from) {
    var cur = versionFor(state, from);
    var days = clone(cur.days);
    days[dayIndex] = blocks.map(function (b) {
      return {
        id: b.id || uid('bloco'), slot: b.slot === 'rota' ? 'rota' : 'casa',
        instrument: D.INSTRUMENTS[b.instrument] ? b.instrument : 'geral',
        area: D.AREAS[b.area] ? b.area : 'tecnica',
        minutes: Math.max(1, Math.round(+b.minutes || 0)), title: String(b.title || 'Exercício'),
        how: String(b.how || ''), tags: Array.isArray(b.tags) ? b.tags.slice() : [],
        ex: b.ex || undefined, ownHow: b.ownHow ? true : undefined
      };
    });
    return addVersion(state, from, cur.level, cur.keyboard, days, 'Edição de ' + D.DAY_NAMES[dayIndex].toLowerCase());
  }
  function weekPlanTotal(state, mondayDate) {
    var t = 0;
    for (var i = 0; i < 7; i++) t += sum(planFor(state, addDays(mondayDate, i)), function (b) { return b.minutes; });
    return t;
  }

  /* ---------- Estado inicial ---------- */
  function createState(today) {
    today = today || todayISO();
    var s = {
      schema: SCHEMA,
      createdAt: new Date().toISOString(),
      settings: { goal: 60, level: 90, startDate: today, themeStart: monday(today), keyboardFrom: null, commute: true },
      planVersions: [],
      logs: [], ideas: [], dayNotes: {}, weekNotes: {}, themeOverrides: {},
      extras: {}, dismissed: {}, repertoire: clone(D.REPERTOIRE).map(function (r) { r.status = 'a começar'; r.notes = ''; return r; }),
      checkpoints: [], evidences: {}
    };
    /* A primeira versão vale para todo o passado: registros antigos podem ser lançados. */
    addVersion(s, '0000-01-01', 90, false, buildDays(false, 90), 'Grade inicial');
    return s;
  }

  /* ---------- Tema da semana ---------- */
  function themeIndex(state, mondayDate) {
    var start = state.settings.themeStart;
    mondayDate = monday(mondayDate);
    if (mondayDate < start) return null;
    var idx = 0, w = start, guard = 0;
    while (guard++ < 5000) {
      if (state.themeOverrides[w] !== undefined) idx = state.themeOverrides[w];
      if (w === mondayDate) return idx;
      w = addDays(w, 7); idx++;
    }
    return null;
  }
  function themeFor(state, date) {
    var m = monday(date);
    var i = themeIndex(state, m);
    if (i === null) return null;
    return D.curriculumWeek(i);
  }
  function repeatWeek(state, mondayDate) {
    var cur = themeIndex(state, mondayDate);
    if (cur === null) return;
    state.themeOverrides[addDays(mondayDate, 7)] = cur;
  }
  function setWeekTheme(state, mondayDate, idx) {
    state.themeOverrides[mondayDate] = Math.max(0, Math.min(47, idx));
    delete state.themeOverrides[addDays(mondayDate, 7)];
  }

  /* ---------- Registros ---------- */
  function logsFor(state, date) { return state.logs.filter(function (l) { return l.date === date; }); }
  function checkDate(date, today) {
    if (!isDate(date)) throw new Error('Data inválida.');
    if (date > (today || todayISO())) throw new Error('Não é possível registrar estudo em data futura.');
  }
  function cleanMinutes(m) {
    var n = Math.round(Number(m));
    if (!isFinite(n) || n < 0) throw new Error('Informe os minutos como um número positivo.');
    if (n > 720) throw new Error('Mais de 12 horas num registro? Confira o valor.');
    return n;
  }
  /* Marca um bloco do plano (ou um reagendado) como feito. Se já existir registro, atualiza: nunca duplica. */
  function completeBlock(state, date, block, minutes, opts, today) {
    opts = opts || {};
    checkDate(date, today);
    var min = cleanMinutes(minutes);
    var existing = state.logs.filter(function (l) { return l.date === date && l.blockId === block.id; })[0];
    var now = new Date().toISOString();
    if (existing) {
      existing.minutes = min;
      if (opts.place) existing.place = opts.place;
      if (opts.note !== undefined) existing.note = opts.note;
      existing.updatedAt = now;
      return existing;
    }
    var log = {
      id: uid('reg'), date: date, blockId: block.id, source: opts.source || 'plano',
      place: opts.place || (block.slot === 'rota' ? 'trajeto' : 'casa'),
      title: block.title, instrument: block.instrument, area: block.area, tags: (block.tags || []).slice(),
      plannedMinutes: block.minutes, minutes: min, note: opts.note || '', createdAt: now, updatedAt: now
    };
    state.logs.push(log);
    return log;
  }
  function addFreeLog(state, date, entry, today) {
    checkDate(date, today);
    var now = new Date().toISOString();
    var log = {
      id: uid('reg'), date: date, blockId: null, source: 'livre',
      place: entry.place === 'trajeto' ? 'trajeto' : 'casa',
      title: String(entry.title || 'Prática livre').trim() || 'Prática livre',
      instrument: D.INSTRUMENTS[entry.instrument] ? entry.instrument : 'geral',
      area: D.AREAS[entry.area] ? entry.area : 'repertorio',
      tags: Array.isArray(entry.tags) ? entry.tags.slice() : [],
      plannedMinutes: 0, minutes: cleanMinutes(entry.minutes), note: entry.note || '', createdAt: now, updatedAt: now
    };
    state.logs.push(log);
    return log;
  }
  function updateLog(state, id, patch, today) {
    var log = state.logs.filter(function (l) { return l.id === id; })[0];
    if (!log) throw new Error('Registro não encontrado.');
    if (patch.date !== undefined) { checkDate(patch.date, today); log.date = patch.date; }
    if (patch.minutes !== undefined) log.minutes = cleanMinutes(patch.minutes);
    ['place', 'note', 'title', 'instrument', 'area'].forEach(function (k) { if (patch[k] !== undefined) log[k] = patch[k]; });
    log.updatedAt = new Date().toISOString();
    return log;
  }
  function removeLog(state, id) {
    var n = state.logs.length;
    state.logs = state.logs.filter(function (l) { return l.id !== id; });
    return state.logs.length < n;
  }

  /* ---------- Reagendar e retomar ---------- */
  function extrasFor(state, date) { return state.extras[date] || []; }
  function pendingFor(state, today, days) {
    today = today || todayISO();
    days = days || 6;
    var out = [];
    for (var i = days; i >= 1; i--) {
      var d = addDays(today, -i);
      if (d < state.settings.startDate) continue;
      var done = logsFor(state, d).map(function (l) { return l.blockId; });
      var dismissed = state.dismissed[d] || [];
      planFor(state, d).forEach(function (b) {
        if (done.indexOf(b.id) >= 0 || dismissed.indexOf(b.id) >= 0) return;
        if (isRescheduled(state, d, b.id)) return;
        out.push({ date: d, block: b });
      });
    }
    return out;
  }
  function isRescheduled(state, sourceDate, blockId) {
    return Object.keys(state.extras).some(function (k) {
      return state.extras[k].some(function (x) { return x.sourceDate === sourceDate && x.sourceBlockId === blockId; });
    });
  }
  function reschedule(state, sourceDate, block, toDate) {
    var x = clone(block);
    x.sourceBlockId = block.id; x.sourceDate = sourceDate;
    x.id = uid('reag');
    (state.extras[toDate] = state.extras[toDate] || []).push(x);
    return x;
  }
  function dismiss(state, date, blockId) {
    (state.dismissed[date] = state.dismissed[date] || []).push(blockId);
  }
  function removeExtra(state, date, id) {
    state.extras[date] = extrasFor(state, date).filter(function (x) { return x.id !== id; });
    state.logs = state.logs.filter(function (l) { return !(l.date === date && l.blockId === id); });
  }

  /* ---------- Resumos ---------- */
  function daySummary(state, date, today) {
    today = today || todayISO();
    var plan = planFor(state, date);
    var logs = logsFor(state, date);
    var goal = state.settings.goal;
    var studied = sum(logs, function (l) { return l.minutes; });
    var planned = sum(plan, function (b) { return b.minutes; });
    var doneIds = logs.filter(function (l) { return l.minutes > 0; }).map(function (l) { return l.blockId; });
    var byPlace = { trajeto: 0, casa: 0 };
    logs.forEach(function (l) { byPlace[l.place] = (byPlace[l.place] || 0) + l.minutes; });
    var byInstrument = {};
    logs.forEach(function (l) { byInstrument[l.instrument] = (byInstrument[l.instrument] || 0) + l.minutes; });
    var next = plan.filter(function (b) { return doneIds.indexOf(b.id) < 0; })[0] || null;
    var studiedDay = studied >= 1, goalMet = studied >= goal;
    var planDone = plan.length > 0 && plan.every(function (b) { return doneIds.indexOf(b.id) >= 0; });
    var status = date > today ? 'futuro' : planDone ? 'plano' : goalMet ? 'meta' : studiedDay ? 'andamento'
      : date < state.settings.startDate ? 'antes' : 'vazio';
    return {
      date: date, plan: plan, logs: logs, goal: goal, studied: studied, planned: planned,
      remainingGoal: Math.max(0, goal - studied), remainingPlan: Math.max(0, planned - studied),
      byPlace: byPlace, byInstrument: byInstrument, next: next, doneIds: doneIds,
      studiedDay: studiedDay, goalMet: goalMet, planDone: planDone, status: status
    };
  }
  var STATUS_LABEL = { antes: 'Antes do início', futuro: 'Planejado', plano: 'Plano concluído', meta: 'Meta cumprida', andamento: 'Em andamento', vazio: 'Sem estudo' };

  function weekSummary(state, mondayDate, today) {
    var days = [];
    for (var i = 0; i < 7; i++) days.push(daySummary(state, addDays(mondayDate, i), today));
    var logs = [].concat.apply([], days.map(function (d) { return d.logs; }));
    var byInstrument = {}, byArea = {};
    logs.forEach(function (l) {
      byInstrument[l.instrument] = (byInstrument[l.instrument] || 0) + l.minutes;
      byArea[l.area] = (byArea[l.area] || 0) + l.minutes;
    });
    function daysWith(pred) { return days.filter(function (d) { return d.logs.some(function (l) { return l.minutes > 0 && pred(l); }); }).length; }
    function countTag(tag) { return logs.filter(function (l) { return l.minutes > 0 && l.tags && l.tags.indexOf(tag) >= 0; }).length; }
    var sunday = addDays(mondayDate, 6);
    var ideas = state.ideas.filter(function (x) { var d = (x.createdAt || '').slice(0, 10); return x.date >= mondayDate && x.date <= sunday || (d >= mondayDate && d <= sunday); });
    var note = state.weekNotes[mondayDate] || {};
    var refs = [
      { key: 'tempo', label: 'Tempo de estudo', have: sum(logs, function (l) { return l.minutes; }), want: weekPlanTotal(state, mondayDate), unit: 'min' },
      { key: 'percepcao', label: 'Sessões de percepção', have: daysWith(function (l) { return l.area === 'percepcao'; }), want: 5 },
      { key: 'leitura', label: 'Sessões de leitura', have: daysWith(function (l) { return l.area === 'leitura'; }), want: 4 },
      { key: 'analise', label: 'Música analisada', have: countTag('analise'), want: 1 },
      { key: 'ouvido', label: 'Trecho tirado de ouvido', have: countTag('ouvido'), want: 1 },
      { key: 'gravacao', label: 'Gravação', have: countTag('gravacao'), want: 1 },
      { key: 'revisao', label: 'Revisão da semana escrita', have: (note.evidence || note.hard || note.next) ? 1 : 0, want: 1 },
      { key: 'ideia', label: 'Ideia autoral no Caderno', have: ideas.length, want: 1 }
    ];
    return {
      monday: mondayDate, sunday: sunday, days: days, logs: logs,
      total: sum(logs, function (l) { return l.minutes; }),
      planned: weekPlanTotal(state, mondayDate),
      minimum: state.settings.goal * 7,
      studiedDays: days.filter(function (d) { return d.studiedDay; }).length,
      goalDays: days.filter(function (d) { return d.goalMet; }).length,
      planDays: days.filter(function (d) { return d.planDone; }).length,
      byInstrument: byInstrument, byArea: byArea, refs: refs, ideas: ideas, theme: themeFor(state, mondayDate)
    };
  }

  function historyByWeek(state, endMonday, count) {
    var out = [];
    for (var i = count - 1; i >= 0; i--) {
      var m = addDays(endMonday, -7 * i);
      var s = addDays(m, 6);
      var logs = state.logs.filter(function (l) { return l.date >= m && l.date <= s; });
      out.push({ monday: m, total: sum(logs, function (l) { return l.minutes; }) });
    }
    return out;
  }
  function totals(state) {
    var byInstrument = {}, dates = {};
    state.logs.forEach(function (l) {
      byInstrument[l.instrument] = (byInstrument[l.instrument] || 0) + l.minutes;
      if (l.minutes > 0) dates[l.date] = (dates[l.date] || 0) + l.minutes;
    });
    var goalDays = Object.keys(dates).filter(function (d) { return dates[d] >= state.settings.goal; }).length;
    return { minutes: sum(state.logs, function (l) { return l.minutes; }), byInstrument: byInstrument, studiedDays: Object.keys(dates).length, goalDays: goalDays };
  }

  /* ---------- Caderno ---------- */
  function addIdea(state, fields, date) {
    var now = new Date().toISOString();
    var idea = {
      id: uid('ideia'), title: '', status: 'ideia', key: '', bpm: '', style: '', chords: '', melody: '',
      lyrics: '', audio: '', next: '', notes: '', date: date || todayISO(), createdAt: now, updatedAt: now
    };
    Object.keys(fields || {}).forEach(function (k) { if (k in idea && k !== 'id') idea[k] = fields[k]; });
    state.ideas.unshift(idea);
    return idea;
  }
  function updateIdea(state, id, patch) {
    var idea = state.ideas.filter(function (x) { return x.id === id; })[0];
    if (!idea) throw new Error('Ideia não encontrada.');
    Object.keys(patch).forEach(function (k) { if (k in idea && k !== 'id' && k !== 'createdAt') idea[k] = patch[k]; });
    idea.updatedAt = new Date().toISOString();
    return idea;
  }
  function removeIdea(state, id) { state.ideas = state.ideas.filter(function (x) { return x.id !== id; }); }
  function ideaTitle(idea) {
    if (idea.title && idea.title.trim()) return idea.title.trim();
    var t = (idea.notes || idea.melody || idea.chords || '').trim().split('\n')[0];
    return t ? (t.length > 48 ? t.slice(0, 48) + '…' : t) : 'Ideia sem título';
  }

  /* ---------- Exportar e restaurar ---------- */
  function exportData(state) {
    return { format: EXPORT_FORMAT, formatVersion: EXPORT_VERSION, app: 'Compasso', exportedAt: new Date().toISOString(), data: clone(state) };
  }
  /* Valida e normaliza um arquivo de backup. Nunca altera o estado atual. */
  function validateImport(obj) {
    var errors = [];
    if (!obj || typeof obj !== 'object') return { ok: false, errors: ['O arquivo não contém JSON válido.'] };
    if (obj.format !== EXPORT_FORMAT) errors.push('Este arquivo não é uma cópia de segurança do Compasso.');
    if (typeof obj.formatVersion !== 'number') errors.push('Versão do formato ausente.');
    else if (obj.formatVersion > EXPORT_VERSION) errors.push('A cópia foi feita por uma versão mais nova do app (formato ' + obj.formatVersion + ').');
    var d = obj.data;
    if (!d || typeof d !== 'object') errors.push('Dados ausentes.');
    if (errors.length) return { ok: false, errors: errors };
    if (!Array.isArray(d.planVersions) || !d.planVersions.length) errors.push('Plano ausente.');
    if (!Array.isArray(d.logs)) errors.push('Registros de estudo ausentes.');
    if (!Array.isArray(d.ideas)) errors.push('Caderno de composição ausente.');
    if (!d.settings || typeof d.settings !== 'object') errors.push('Configurações ausentes.');
    if (errors.length) return { ok: false, errors: errors };
    var ids = {};
    d.logs.forEach(function (l, i) {
      if (!l || typeof l.id !== 'string') errors.push('Registro ' + (i + 1) + ' sem identificador.');
      else if (ids[l.id]) errors.push('Registro duplicado: ' + l.id + '.');
      else ids[l.id] = true;
      if (l && !isDate(l.date)) errors.push('Registro ' + (i + 1) + ' com data inválida.');
      if (l && !(typeof l.minutes === 'number' && l.minutes >= 0)) errors.push('Registro ' + (i + 1) + ' com minutos inválidos.');
    });
    d.ideas.forEach(function (x, i) { if (!x || typeof x.id !== 'string') errors.push('Ideia ' + (i + 1) + ' sem identificador.'); });
    if (errors.length) return { ok: false, errors: errors.slice(0, 8) };
    var state = migrate(clone(d));
    return {
      ok: true, errors: [], state: state,
      counts: { logs: state.logs.length, minutes: sum(state.logs, function (l) { return l.minutes; }), ideas: state.ideas.length, days: Object.keys(state.logs.reduce(function (a, l) { a[l.date] = 1; return a; }, {})).length },
      exportedAt: obj.exportedAt
    };
  }
  /* Completa campos que versões antigas não tinham. */
  function migrate(s) {
    var base = createState(s.settings && s.settings.startDate);
    Object.keys(base).forEach(function (k) { if (s[k] === undefined) s[k] = base[k]; });
    Object.keys(base.settings).forEach(function (k) { if (s.settings[k] === undefined) s.settings[k] = base.settings[k]; });
    s.logs.forEach(function (l) { if (!Array.isArray(l.tags)) l.tags = []; if (!l.place) l.place = 'casa'; });
    s.schema = SCHEMA;
    return s;
  }

  /* ---------- Resumo semanal em Markdown ---------- */
  function fmtMin(m) {
    if (m < 60) return m + ' min';
    var h = Math.floor(m / 60), r = m % 60;
    return h + 'h' + (r ? pad(r) : '');
  }
  function weeklySummary(state, mondayDate, today) {
    var w = weekSummary(state, mondayDate, today);
    var note = state.weekNotes[mondayDate] || {};
    var missing = [];
    function or(v, label) { if (v && String(v).trim()) return String(v).trim(); missing.push(label); return '[sem registro]'; }

    var instr = Object.keys(w.byInstrument).filter(function (k) { return k !== 'geral'; }).sort(function (a, b) { return w.byInstrument[b] - w.byInstrument[a]; });
    var focus = instr.length ? D.INSTRUMENTS[instr[0]].toLowerCase() : or('', 'instrumento em foco (nenhum minuto em instrumento)');
    var byInstr = Object.keys(w.byInstrument).map(function (k) {
      var acts = {};
      w.logs.filter(function (l) { return l.instrument === k && l.minutes > 0; }).forEach(function (l) { acts[l.title] = (acts[l.title] || 0) + l.minutes; });
      return D.INSTRUMENTS[k] + ' (' + fmtMin(w.byInstrument[k]) + '): ' + Object.keys(acts).map(function (a) { return a.toLowerCase(); }).join(', ');
    });
    var dayNotes = w.days.map(function (d) { return state.dayNotes[d.date]; }).filter(Boolean);
    var goods = dayNotes.map(function (n) { return n.good; }).filter(function (x) { return x && x.trim(); });
    var hards = dayNotes.map(function (n) { return n.hard; }).filter(function (x) { return x && x.trim(); });
    var nexts = dayNotes.map(function (n) { return n.next; }).filter(function (x) { return x && x.trim(); });
    var evidence = [note.evidence].concat(goods).filter(function (x) { return x && x.trim(); }).join('; ');
    var hard = [note.hard].concat(hards).filter(function (x) { return x && x.trim(); }).join('; ');
    var next = note.next && note.next.trim() ? note.next : nexts[nexts.length - 1];
    var activeIdeas = state.ideas.filter(function (x) { return x.status !== 'finalizada'; });
    var STAGE = { ideia: 'fase de ideia', desenvolvimento: 'desenvolvimento', arranjo: 'arranjo', finalizada: 'finalização' };
    var stage = activeIdeas.length ? Object.keys(STAGE).filter(function (k) { return activeIdeas.some(function (x) { return x.status === k; }); }).map(function (k) { return STAGE[k]; }).join(' e ') : '';
    function days(n) { return n + (n === 1 ? ' dia' : ' dias'); }
    var ideaList = activeIdeas.slice(0, 5).map(function (x) { return '"' + ideaTitle(x) + '"' + (x.next ? ' (próximo passo: ' + x.next + ')' : ''); }).join(', ');
    var theme = w.theme ? 'semana ' + w.theme.number + ' do currículo, ' + T.keyName(w.theme.key) + ', ' + w.theme.fundamento.toLowerCase() : '';
    var keyboard = versionFor(state, mondayDate).keyboard;

    var lines = [];
    lines.push('Sou músico autodidata. Meu objetivo principal é compor e desenvolver autonomia nos instrumentos. Meu foco atual é ' + focus + '. ' +
      'Nesta semana, de ' + shortDate(w.monday) + ' a ' + shortDate(w.sunday) + ', estudei ' + fmtMin(w.total) + ' em ' + days(w.studiedDays) + ' e atingi 60 minutos em ' + days(w.goalDays) + '. ' +
      'Meu tema foi ' + or(theme, 'tema da semana') + '. ' +
      'Pratiquei: ' + (byInstr.length ? byInstr.join('; ') : or('', 'atividades praticadas')) + '. ' +
      'Consegui ' + or(evidence, 'evidências (o que consegui tocar)') + '. ' +
      'Tive dificuldade em ' + or(hard, 'dificuldades') + '. ' +
      'Minha composição está em ' + or(stage, 'etapa da composição') + ', com ' + or(ideaList, 'ideias no Caderno') + '. ' +
      'Quero retomar ' + or(next, 'próximo passo') + '. ' +
      'Instrumentos disponíveis: violão, contrabaixo de quatro cordas' + (keyboard ? ', teclado' : '') + ' e flauta transversal (iniciante)' + (keyboard ? '' : '; o teclado está quebrado') + '. ' +
      'Sugira uma próxima semana de exercícios concretos, respeitando os instrumentos disponíveis, meu tempo (' + fmtMin(weekPlanTotal(state, addDays(mondayDate, 7))) + ' planejados por semana, mínimo de 60 minutos por dia) e meu nível em cada um. Não inclua canto. Diferencie o que devo revisar do que posso avançar.');
    lines.push('');
    lines.push('## Dados da semana');
    w.days.forEach(function (d) { lines.push('- ' + D.DAY_SHORT[dow(d.date)] + ' ' + shortDate(d.date) + ': ' + d.studied + ' min, ' + STATUS_LABEL[d.status].toLowerCase()); });
    lines.push('');
    lines.push('Referências da semana: ' + w.refs.map(function (r) { return r.label.toLowerCase() + ' ' + r.have + '/' + r.want + (r.unit ? ' ' + r.unit : ''); }).join('; ') + '.');
    if (missing.length) {
      lines.push('');
      lines.push('> Informações que faltam nos registros: ' + missing.join('; ') + '. Complete antes de enviar, se puder.');
    }
    return { text: lines.join('\n'), missing: missing };
  }

  C.core = {
    SCHEMA: SCHEMA, LEVELS: LEVELS, STATUSES: STATUSES, STATUS_LABEL: STATUS_LABEL,
    iso: iso, parse: parse, todayISO: todayISO, addDays: addDays, dow: dow, monday: monday, daysBetween: daysBetween,
    isDate: isDate, longDate: longDate, shortDate: shortDate, fmtMin: fmtMin, uid: uid, clone: clone, MONTH_NAMES: MONTH_NAMES,
    createState: createState, planFor: planFor, versionFor: versionFor, setLevel: setLevel, setKeyboard: setKeyboard, saveDay: saveDay,
    weekPlanTotal: weekPlanTotal, scaleDay: scaleDay,
    themeFor: themeFor, themeIndex: themeIndex, repeatWeek: repeatWeek, setWeekTheme: setWeekTheme,
    logsFor: logsFor, completeBlock: completeBlock, addFreeLog: addFreeLog, updateLog: updateLog, removeLog: removeLog,
    extrasFor: extrasFor, pendingFor: pendingFor, reschedule: reschedule, dismiss: dismiss, removeExtra: removeExtra,
    daySummary: daySummary, weekSummary: weekSummary, historyByWeek: historyByWeek, totals: totals,
    addIdea: addIdea, updateIdea: updateIdea, removeIdea: removeIdea, ideaTitle: ideaTitle,
    exportData: exportData, validateImport: validateImport, migrate: migrate, weeklySummary: weeklySummary
  };
})(typeof window !== 'undefined' ? window : globalThis);
