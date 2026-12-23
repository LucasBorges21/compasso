/* Compasso — armazenamento.
   No claude.ai: banco de dados privado da conta (data/users/<id>), sincronizado entre aparelhos.
   Fora dele (arquivo aberto direto no navegador): localStorage.

   Documentos no banco:
     meta            configurações, repertório, temas, checkpoints, evidências
     plan_<id>       uma versão do plano
     idea_<id>       uma ideia do Caderno
     w_<segunda>     a semana: registros, revisões dos dias e da semana, reagendados, dispensados
   Agrupar por semana mantém os documentos pequenos e em número limitado ao longo dos anos. */
(function (g) {
  'use strict';
  var C = (g.Compasso = g.Compasso || {});
  var K = C.core;
  var LOCAL_KEY = 'compasso.v1';

  /* ---------- Conversão estado <-> documentos ---------- */
  function canon(x) {
    if (Array.isArray(x)) return '[' + x.map(canon).join(',') + ']';
    if (x && typeof x === 'object') {
      return '{' + Object.keys(x).filter(function (k) { return x[k] !== undefined; }).sort().map(function (k) { return JSON.stringify(k) + ':' + canon(x[k]); }).join(',') + '}';
    }
    return JSON.stringify(x === undefined ? null : x);
  }
  function plain(x) { return JSON.parse(JSON.stringify(x)); }
  function hasText(o) { return o && Object.keys(o).some(function (k) { return o[k] !== '' && o[k] != null && o[k] !== false; }); }

  function toDocs(state) {
    var docs = {};
    docs.meta = plain({
      kind: 'meta', schema: state.schema, createdAt: state.createdAt, settings: state.settings,
      themeOverrides: state.themeOverrides, repertoire: state.repertoire, checkpoints: state.checkpoints, evidences: state.evidences,
      theory: state.theory, earCustom: state.earCustom
    });
    state.planVersions.forEach(function (v) { docs['plan_' + v.id] = plain(Object.assign({ kind: 'plan' }, v)); });
    state.ideas.forEach(function (x) { docs['idea_' + x.id] = plain(Object.assign({ kind: 'idea' }, x)); });
    function week(date) {
      var m = K.monday(date), id = 'w_' + m;
      return docs[id] || (docs[id] = { kind: 'week', monday: m, logs: {}, dayNotes: {}, weekNote: null, extras: {}, dismissed: {}, drills: {} });
    }
    (state.drills || []).forEach(function (a) { week(a.date).drills[a.id] = plain(a); });
    state.logs.forEach(function (l) { week(l.date).logs[l.id] = plain(l); });
    Object.keys(state.dayNotes).forEach(function (d) { if (hasText(state.dayNotes[d])) week(d).dayNotes[d] = plain(state.dayNotes[d]); });
    Object.keys(state.weekNotes).forEach(function (m) { if (hasText(state.weekNotes[m])) week(m).weekNote = plain(state.weekNotes[m]); });
    Object.keys(state.extras).forEach(function (d) { if (state.extras[d].length) week(d).extras[d] = plain(state.extras[d]); });
    Object.keys(state.dismissed).forEach(function (d) { if (state.dismissed[d].length) week(d).dismissed[d] = plain(state.dismissed[d]); });
    return docs;
  }

  function fromDocs(docs, today) {
    var meta = docs.meta;
    var s = K.createState(meta && meta.settings ? meta.settings.startDate : today);
    if (meta) {
      ['schema', 'createdAt', 'settings', 'themeOverrides', 'repertoire', 'checkpoints', 'evidences', 'theory', 'earCustom'].forEach(function (k) {
        if (meta[k] !== undefined) s[k] = plain(meta[k]);
      });
      if (!meta.theory) delete s.theory;   /* dados de antes da trilha: ela começa hoje, sem semanas retroativas */
    }
    var plans = [], ideas = [];
    Object.keys(docs).forEach(function (id) {
      var d = docs[id];
      if (!d) return;
      if (d.kind === 'plan') { var v = plain(d); delete v.kind; plans.push(v); }
      else if (d.kind === 'idea') { var x = plain(d); delete x.kind; ideas.push(x); }
      else if (d.kind === 'week') {
        Object.keys(d.logs || {}).forEach(function (k) { s.logs.push(plain(d.logs[k])); });
        Object.keys(d.dayNotes || {}).forEach(function (k) { s.dayNotes[k] = plain(d.dayNotes[k]); });
        if (d.weekNote) s.weekNotes[d.monday] = plain(d.weekNote);
        Object.keys(d.extras || {}).forEach(function (k) { s.extras[k] = plain(d.extras[k]); });
        Object.keys(d.dismissed || {}).forEach(function (k) { s.dismissed[k] = plain(d.dismissed[k]); });
        Object.keys(d.drills || {}).forEach(function (k) { s.drills.push(plain(d.drills[k])); });
      }
    });
    if (plans.length) s.planVersions = plans.sort(function (a, b) { return a.from < b.from ? -1 : a.from > b.from ? 1 : 0; });
    s.ideas = ideas.sort(function (a, b) { return a.createdAt < b.createdAt ? 1 : -1; });
    s.logs.sort(function (a, b) { return a.createdAt < b.createdAt ? -1 : 1; });
    s.drills.sort(function (a, b) { return a.createdAt < b.createdAt ? -1 : 1; });
    return K.migrate(s);
  }

  /* Junção em três vias: base = o que este aparelho tinha visto do banco.
     O que mudou aqui ganha; o resto vem do banco. Nas semanas, junta item por item,
     para dois aparelhos que registraram na mesma semana não se apagarem. */
  function merge3(local, base, remote) {
    var out = {};
    var ids = {};
    [local, base, remote].forEach(function (m) { Object.keys(m).forEach(function (k) { ids[k] = 1; }); });
    Object.keys(ids).forEach(function (id) {
      var l = local[id], b = base[id], r = remote[id];
      var lc = canon(l), bc = canon(b), rc = canon(r);
      var v;
      if (lc === bc) v = r;                 /* não mexi aqui: vale o banco */
      else if (rc === bc) v = l;            /* só eu mexi */
      else if (l && r && l.kind === 'week' && r.kind === 'week') v = mergeWeek(l, b || {}, r);
      else if (l && r && l.kind === 'meta' && r.kind === 'meta') v = mergeMeta(l, b || {}, r);
      else v = l;                            /* os dois mexeram: vale este aparelho */
      if (v !== undefined && v !== null) out[id] = v;
    });
    return out;
  }
  function mergeMap(l, b, r) {
    l = l || {}; b = b || {}; r = r || {};
    var out = {}, keys = {};
    [l, b, r].forEach(function (m) { Object.keys(m).forEach(function (k) { keys[k] = 1; }); });
    Object.keys(keys).forEach(function (k) {
      var v = canon(l[k]) === canon(b[k]) ? r[k] : l[k];
      if (v !== undefined) out[k] = v;
    });
    return out;
  }
  function mergeWeek(l, b, r) {
    return {
      kind: 'week', monday: l.monday,
      logs: mergeMap(l.logs, b.logs, r.logs),
      dayNotes: mergeMap(l.dayNotes, b.dayNotes, r.dayNotes),
      weekNote: canon(l.weekNote) === canon(b.weekNote) ? r.weekNote : l.weekNote,
      extras: mergeMap(l.extras, b.extras, r.extras),
      dismissed: mergeMap(l.dismissed, b.dismissed, r.dismissed),
      drills: mergeMap(l.drills, b.drills, r.drills)
    };
  }
  function pick3(l, b, r) { return canon(l) === canon(b) ? r : l; }
  /* Meta: campo a campo; na trilha, unidade a unidade, semana a semana e página a página. */
  function mergeMeta(l, b, r) {
    var out = {}, keys = {};
    [l, b, r].forEach(function (m) { Object.keys(m).forEach(function (k) { keys[k] = 1; }); });
    Object.keys(keys).forEach(function (k) { if (k !== 'theory') { var v = pick3(l[k], b[k], r[k]); if (v !== undefined) out[k] = v; } });
    var lt = l.theory || {}, bt = b.theory || {}, rt = r.theory || {};
    if (l.theory || r.theory) {
      var units = mergeMap(lt.units, bt.units, rt.units);
      out.theory = {
        startedAt: [lt.startedAt, rt.startedAt].filter(Boolean).sort()[0] || bt.startedAt,   /* a mais antiga */
        units: units,
        weeks: mergeMap(lt.weeks, bt.weeks, rt.weeks),
        pageFixes: mergeMap(lt.pageFixes, bt.pageFixes, rt.pageFixes),
        placement: pick3(lt.placement, bt.placement, rt.placement),
        current: mergeMap(lt.current, bt.current, rt.current)
      };
    }
    return out;
  }

  /* ---------- Motor de sincronização ----------
     col: uma coleção do db (ou um simulador com a mesma interface).
     hooks.onState(state, motivo)   novo estado vindo do banco
     hooks.onStatus(status)         'carregando' | 'sincronizado' | 'enviando' | 'offline' | 'erro'
     hooks.onError(mensagem) */
  function createSync(col, hooks, today, opts) {
    opts = opts || {};   /* workOffline: o banco guarda gravações sem internet (Firestore) */
    var known = {};      /* id -> canon do que o banco tem, até onde sabemos */
    var knownDocs = {};  /* id -> corpo */
    var pending = {};    /* id -> corpo a gravar (ou DEL) */
    var inflight = {};
    var retried = {};
    var DEL = { del: true };
    var ready = false, seed = false, base = null, state = null, unsub = null, timer = null;
    var self = {};

    function status(s) { if (hooks.onStatus) hooks.onStatus(s); }
    function busy() { return Object.keys(pending).length || Object.keys(inflight).length; }

    function pump(id) {
      if (inflight[id]) return;
      inflight[id] = true;
      status('enviando');
      (function next() {
        if (!(id in pending)) { delete inflight[id]; if (!busy()) status('sincronizado'); return; }
        var body = pending[id]; delete pending[id];
        var ref = col.doc(id);
        var p = body === DEL ? ref.delete() : ref.set(body);
        Promise.resolve(p).then(function () { delete retried[id]; next(); }, function (e) {
          var code = e && e.code;
          if (code === 'unavailable' && !retried[id]) {
            retried[id] = true;
            setTimeout(function () { if (!(id in pending)) pending[id] = body; next(); }, 800 + Math.random() * 1200);
            return;
          }
          delete retried[id];
          delete known[id];   /* tenta de novo no próximo salvamento */
          delete inflight[id];
          status('erro');
          if (hooks.onError) hooks.onError(code === 'quota_exceeded'
            ? 'O espaço do banco de dados acabou. Baixe uma cópia de segurança e me avise.'
            : 'Não consegui salvar na nuvem (' + (code || 'erro') + '). Seus dados continuam nesta tela; tente de novo em instantes.');
        });
      })();
    }

    /* Grava só os documentos que mudaram. */
    self.save = function (st) {
      state = st;
      if (!ready) return;   /* antes da primeira leitura confirmada, nada é gravado */
      var want = toDocs(st);
      if (seed) {
        var anyChange = Object.keys(want).some(function (id) { return known[id] !== canon(want[id]); }) ||
          Object.keys(known).some(function (id) { return !(id in want); });
        if (!anyChange) return;
        seed = false;
        known = {};   /* primeira ação: grava tudo, plano inicial incluído */
      }
      Object.keys(want).forEach(function (id) {
        var c = canon(want[id]);
        if (known[id] !== c) { known[id] = c; knownDocs[id] = want[id]; pending[id] = want[id]; pump(id); }
      });
      Object.keys(known).forEach(function (id) {
        if (!(id in want)) { delete known[id]; delete knownDocs[id]; pending[id] = DEL; pump(id); }
      });
    };

    function snapshotMap(qs) {
      var m = {};
      qs.docs.forEach(function (d) { if (d.exists !== false) m[d.id] = plain(d.data()); });
      return m;
    }

    /* baseDocs: os documentos do estado inicial, antes de qualquer edição feita enquanto carregava. */
    self.start = function (initialState, baseDocs) {
      state = initialState;
      base = baseDocs || toDocs(initialState);
      status('carregando');
      var cached = null;
      timer = setTimeout(function () {
        if (ready) return;
        if (cached && opts.workOffline) {
          /* sem resposta do banco, mas há cópia de uma visita anterior: trabalha sobre ela */
          becomeReady(cached);
          status('offline');
        } else status('offline');
      }, opts.loadTimeoutMs || 10000);
      unsub = col.onSnapshot(function (qs) {
        var remote = snapshotMap(qs);
        if (!ready) {
          if (qs.metadata && qs.metadata.fromCache) {
            /* cópia guardada de uma visita anterior: mostra, mas ainda não grava */
            if (!qs.empty) {
              cached = remote;
              var localNow = toDocs(state);
              var merged0 = merge3(localNow, base, remote);
              base = remote;
              state = fromDocs(merged0, today);
              hooks.onState(state, 'cache');
            }
            return;
          }
          /* primeira leitura confirmada pelo banco */
          clearTimeout(timer);
          becomeReady(remote);
          return;
        }
        handleRemote(qs);
      }, function (e) {
        clearTimeout(timer);
        status('offline');
        if (hooks.onError) hooks.onError('A conexão com a nuvem caiu (' + (e && e.code || 'erro') + '). Recarregue a página para voltar a sincronizar.');
      });
    };

    function becomeReady(remote) {
      var local = toDocs(state);
      var merged = merge3(local, base, remote);
      Object.keys(remote).forEach(function (id) { known[id] = canon(remote[id]); knownDocs[id] = remote[id]; });
      ready = true;
      if (!Object.keys(merged).length) {
        /* conta nova e nada feito ainda: o plano inicial só é gravado junto com a primeira ação */
        state = fromDocs({}, today);
        var fresh = toDocs(state);
        Object.keys(fresh).forEach(function (id) { known[id] = canon(fresh[id]); });
        seed = true;
      } else {
        state = fromDocs(merged, today);
      }
      hooks.onState(state, 'nuvem');
      self.save(state);
      if (!busy()) status('sincronizado');
    }

    /* Mudanças vindas de outro aparelho. */
    function handleRemote(qs) {
        var changed = false;
        var current = toDocs(state);
        qs.docChanges().forEach(function (ch) {
          var id = ch.doc.id;
          if (id in pending || inflight[id]) return;   /* gravação deste aparelho a caminho */
          if (ch.type === 'removed') {
            if (id in known) { delete known[id]; delete knownDocs[id]; delete current[id]; changed = true; }
            return;
          }
          var body = plain(ch.doc.data()), c = canon(body);
          if (known[id] !== c) {
            var mine = current[id];
            var b = knownDocs[id];
            current[id] = (mine && mine.kind === 'week' && body.kind === 'week' && b) ? mergeWeek(mine, b, body) : body;
            known[id] = c; knownDocs[id] = body;
            changed = true;
          }
        });
        if (changed) {
          state = fromDocs(current, today);
          hooks.onState(state, 'remoto');
          self.save(state);   /* se a junção criou algo novo, envia */
        }
        /* o banco confirmou: se estava sem conexão, volta ao normal */
        if (qs.metadata && !qs.metadata.fromCache && !busy()) status('sincronizado');
    }
    self.isReady = function () { return ready; };
    self.stop = function () { if (unsub) unsub(); clearTimeout(timer); };
    return self;
  }

  /* ---------- Escolha do modo ---------- */
  function loadLocal() {
    try { var raw = localStorage.getItem(LOCAL_KEY); if (raw) return K.migrate(JSON.parse(raw)); } catch (e) { /* sem acesso */ }
    return null;
  }
  function saveLocal(state) {
    try { localStorage.setItem(LOCAL_KEY, JSON.stringify(state)); return true; } catch (e) { return false; }
  }

  /* Tenta conectar ao banco do claude.ai. Resolve null fora dele, sem sessão ou sem resposta. */
  function waitForBridge(ms) {
    return new Promise(function (resolve) {
      var t0 = Date.now();
      (function check() {
        if (g.claude && typeof g.claude.use === 'function') return resolve(true);
        if (Date.now() - t0 > ms) return resolve(false);
        setTimeout(check, 100);
      })();
    });
  }
  function connectCloud(waitMs) {
    if (typeof location !== 'undefined' && location.protocol === 'file:') return Promise.resolve(null);
    var timeout = new Promise(function (r) { setTimeout(function () { r(null); }, waitMs || 15000); });
    var attempt = waitForBridge(3000).then(function (ok) {
      if (!ok) return null;
      return Promise.all([g.claude.use('db'), g.claude.use('user')]);
    }).then(function (r) {
      if (!r) return null;
      var db = r[0], user = r[1];
      if (!db || !user) return null;
      return Promise.resolve(user.id()).then(function (id) { return id ? db.collection('data/users/' + id) : null; });
    }).catch(function () { return null; });
    return Promise.race([attempt, timeout]);
  }

  C.store = {
    LOCAL_KEY: LOCAL_KEY, canon: canon, toDocs: toDocs, fromDocs: fromDocs, merge3: merge3, mergeWeek: mergeWeek,
    createSync: createSync, loadLocal: loadLocal, saveLocal: saveLocal, connectCloud: connectCloud,
    isHosted: function () { return typeof location !== 'undefined' && location.protocol !== 'file:'; }
  };
})(typeof window !== 'undefined' ? window : globalThis);
