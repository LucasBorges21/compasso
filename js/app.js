/* Compasso — interface. Renderiza as telas a partir do estado e grava tudo no navegador. */
(function () {
  'use strict';
  var C = window.Compasso, K = C.core, D = C.data, T = C.theory, S = C.store, GD = C.guides;
  var KEY = S.LOCAL_KEY;
  var view = document.getElementById('view');
  var syncEl = document.getElementById('sync');

  /* ---------- Armazenamento ----------
     Publicado no claude.ai: banco de dados da conta, igual em todos os aparelhos.
     Aberto como arquivo: localStorage deste navegador. */
  var hosted = S.isHosted();
  var mode = hosted ? 'conectando' : 'local';
  var sync = null;
  var state = hosted ? K.createState() : (S.loadLocal() || K.createState());

  function save() {
    if (sync) { sync.save(state); return; }
    if (mode === 'conectando') return;   /* a junção acontece quando o banco responder */
    if (!S.saveLocal(state) && !save.warned) { save.warned = true; toast('Este navegador não deixou salvar. Baixe uma cópia de segurança.'); }
  }
  function commit(msg) { save(); render(); if (msg) toast(msg); }

  var SYNC_TEXT = {
    conectando: 'Carregando seus dados…', carregando: 'Carregando seus dados…', enviando: 'Salvando…',
    sincronizado: 'Salvo na sua conta', offline: 'Sem conexão: salvo quando voltar', erro: 'Falha ao salvar', local: 'Só neste aparelho',
    login: 'Entre para sincronizar'
  };
  function setSync(s) {
    syncEl.textContent = SYNC_TEXT[s] || '';
    syncEl.className = 'sync s-' + s;
  }
  setSync(mode);

  /* Não redesenha a tela enquanto você digita: espera sair do campo. */
  var deferred = false;
  function typing() {
    var a = document.activeElement;
    return a && view.contains(a) && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type !== 'checkbox' && a.type !== 'radio';
  }
  function renderSafe() { if (typing()) deferred = true; else render(); }
  view.addEventListener('focusout', function () { setTimeout(function () { if (deferred && !typing()) { deferred = false; render(); } }, 0); });

  /* ---------- Conta Google (Firebase), na versão do GitHub Pages ---------- */
  var FB = C.firebase, account = null;
  function bootFirebase() {
    FB.init().then(function (ok) {
      if (!ok) {
        mode = 'local'; state = S.loadLocal() || state; setSync('local'); render();
        toast('Não consegui falar com o Firebase. Por enquanto, salvando só neste aparelho.');
        return;
      }
      FB.onUser(function (user) {
        if (sync) { sync.stop(); sync = null; }
        if (!user) {
          account = null; mode = 'login';
          state = S.loadLocal() || K.createState();
          setSync('login'); render();
          return;
        }
        account = { email: user.email || '', name: user.displayName || '' };
        mode = 'nuvem';
        state = K.createState();
        var base = S.toDocs(state);
        sync = S.createSync(FB.collectionFor(user.uid), {
          onState: function (st) { state = st; renderSafe(); },
          onStatus: setSync,
          onError: toast
        }, today(), { workOffline: true });
        sync.start(state, base);
        render();
      });
    });
  }
  /* Registros feitos neste aparelho antes de entrar na conta e que ainda não estão nela. */
  function localOnly() {
    if (!(mode === 'nuvem' && account && sync && sync.isReady())) return null;
    var local = S.loadLocal();
    if (!local) return null;
    var logIds = {}, ideaIds = {};
    state.logs.forEach(function (l) { logIds[l.id] = 1; });
    state.ideas.forEach(function (x) { ideaIds[x.id] = 1; });
    var logs = local.logs.filter(function (l) { return !logIds[l.id]; });
    var ideas = local.ideas.filter(function (x) { return !ideaIds[x.id]; });
    return (logs.length || ideas.length) ? { local: local, logs: logs, ideas: ideas } : null;
  }
  function uploadLocal() {
    var lo = localOnly();
    if (!lo) return;
    lo.logs.forEach(function (l) { state.logs.push(l); });
    lo.ideas.forEach(function (x) { state.ideas.push(x); });
    ['dayNotes', 'weekNotes'].forEach(function (k) {
      Object.keys(lo.local[k] || {}).forEach(function (d) { if (!state[k][d]) state[k][d] = lo.local[k][d]; });
    });
    retireLocal(lo.local);
    commit('Enviado para a sua conta: ' + lo.logs.length + ' registros e ' + lo.ideas.length + ' ideias.');
  }
  function retireLocal(local) {
    try {
      localStorage.setItem(KEY + '.antes-da-conta', JSON.stringify(local));
      localStorage.removeItem(KEY);
    } catch (e) { /* sem acesso */ }
  }
  function accountBanner() {
    if (mode === 'login') {
      return '<section class="banner"><p><strong>Entre com sua conta Google</strong> para salvar na nuvem e ver o mesmo histórico no celular e no computador. Enquanto isso, o que você registrar fica só neste aparelho.</p>' +
        '<div class="actions"><button class="btn primary" data-act="login">Entrar com Google</button></div></section>';
    }
    var lo = localOnly();
    if (lo) {
      return '<section class="banner"><p>Este aparelho tem <strong>' + lo.logs.length + ' registros e ' + lo.ideas.length + ' ideias</strong> feitos antes de você entrar na conta.</p>' +
        '<div class="actions"><button class="btn primary" data-act="upload-local">Enviar para a minha conta</button><button class="btn ghost" data-act="discard-local">Deixar de fora</button></div></section>';
    }
    return '';
  }

  function boot() {
    if (FB && FB.enabled()) { bootFirebase(); return; }
    if (!hosted) return;
    var bootBase = S.toDocs(state);   /* antes de qualquer toque: o que você fizer enquanto carrega é preservado */
    S.connectCloud(15000).then(function (col) {
      if (!col) {
        mode = 'local';
        state = S.loadLocal() || state;
        setSync('local'); render();
        return;
      }
      mode = 'nuvem';
      sync = S.createSync(col, {
        onState: function (st) { state = st; renderSafe(); },
        onStatus: setSync,
        onError: toast
      }, today());
      sync.start(state, bootBase);
    });
  }

  /* ---------- Estado da interface (não é salvo) ---------- */
  var ui = {
    open: {}, completing: null, editingLog: null, question: null, showAnswer: false,
    ideaFilter: 'todas', ideaQuery: '', planDay: null, draft: null, draftFrom: null,
    importPreview: null, summary: null, kbDate: null
  };

  /* ---------- Utilidades ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function today() { return K.todayISO(); }
  function fmt(m) { return K.fmtMin(m); }
  function instrVar(i) { return 'var(--i-' + (i || 'geral') + ')'; }
  function toast(msg) {
    var el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast.t);
    toast.t = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }
  function options(map, selected) {
    return Object.keys(map).map(function (k) {
      return '<option value="' + esc(k) + '"' + (k === selected ? ' selected' : '') + '>' + esc(map[k]) + '</option>';
    }).join('');
  }
  function isUrl(s) { return /^https?:\/\/\S+$/i.test(String(s || '').trim()); }
  function slotLabel(date) {
    var d = K.dow(date);
    return d === 6 ? 'Revisão' : 'No trajeto';
  }
  function download(name, text, type) {
    if (hosted && window.claude && window.claude.use) {
      return window.claude.use('downloads').then(function (dl) {
        if (!dl) { toast('Este aparelho não permite baixar arquivos daqui. Use o botão Copiar.'); return false; }
        return dl.save({ filename: name, data: text }).then(function () { return true; }, function (e) {
          var c = e && e.code;
          if (c === 'declined') toast('Download cancelado.');
          else if (c === 'host_unavailable') toast('O app do Claude neste aparelho não salva arquivos. Abra pelo navegador para baixar.');
          else if (c === 'rate_limited') toast('Já há um download aguardando confirmação.');
          else toast('Não foi possível baixar (' + (c || 'erro') + ').');
          return false;
        });
      });
    }
    var blob = new Blob([text], { type: type });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    return Promise.resolve(true);
  }
  function copy(text) {
    function fallback() {
      var ta = document.getElementById('summary-text');
      if (!ta) return;
      ta.select();
      try { if (document.execCommand('copy')) { toast('Resumo copiado.'); return; } } catch (e) { /* segue */ }
      toast('Texto selecionado: use Copiar do seu aparelho.');
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast('Resumo copiado.'); }, fallback);
    } else fallback();
  }

  /* ---------- Roteamento ---------- */
  /* Endereços simples: #hoje, #dia-2026-12-21, #semana-2026-12-21, #caderno, #ideia-…, #plano, #evolucao */
  function route() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    var m = h.match(/^(dia|semana)-(\d{4}-\d{2}-\d{2})$/);
    if (m) return { name: m[1], arg: m[2] };
    if (/^ideia-/.test(h)) return { name: 'caderno', arg: h };
    return { name: h || 'hoje', arg: null };
  }
  function go(path) { location.hash = '#' + path; }
  window.addEventListener('hashchange', function () {
    ui.completing = null; ui.editingLog = null; ui.summary = null; ui.importPreview = null; ui.confirm = null;
    render(); window.scrollTo(0, 0);
  });

  function render() {
    var r = route();
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      var active = a.getAttribute('data-nav') === r.name || (r.name === 'dia' && a.getAttribute('data-nav') === 'hoje');
      if (active) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var html;
    if (r.name === 'dia' && K.isDate(r.arg)) html = viewDay(r.arg);
    else if (r.name === 'semana') html = viewWeek(K.isDate(r.arg) ? K.monday(r.arg) : K.monday(today()));
    else if (r.name === 'caderno') html = r.arg ? viewIdea(r.arg) : viewNotebook();
    else if (r.name === 'plano') html = viewPlan();
    else if (r.name === 'evolucao') html = viewProgress();
    else html = viewDay(today());
    view.innerHTML = accountBanner() + html;
    var auto = view.querySelector('[data-autofocus]');
    if (auto) auto.focus();
  }

  /* =========================================================
     HOJE / DIA
     ========================================================= */
  function viewDay(date) {
    var t = today(), isToday = date === t, future = date > t;
    var s = K.daySummary(state, date, t);
    var theme = K.themeFor(state, date);
    var dIdx = K.dow(date);
    var extras = K.extrasFor(state, date);
    var free = s.logs.filter(function (l) { return l.source === 'livre'; });
    var out = [];

    out.push('<header class="page-head day-head">');
    out.push('<div class="day-nav">' +
      '<a class="icon-btn" href="#dia-' + K.addDays(date, -1) + '" aria-label="Dia anterior">‹</a>' +
      '<p class="date">' + esc(isToday ? 'Hoje, ' + K.longDate(date).toLowerCase() : K.longDate(date)) + '</p>' +
      '<a class="icon-btn" href="#dia-' + K.addDays(date, 1) + '" aria-label="Próximo dia">›</a>' +
      (isToday ? '' : '<a class="link" href="#hoje">Voltar para hoje</a>') + '</div>');
    out.push('<h1>' + esc(D.DAY_FOCUS[dIdx]) + '</h1>');
    if (theme) {
      out.push('<p class="theme"><span class="key-badge">' + esc(T.pt(T.note(theme.key))) + '</span>Semana ' + theme.number + ' do currículo, em ' + esc(T.keyName(theme.key)) + '. ' + esc(theme.fundamento) + '.</p>');
    }
    out.push('</header>');

    out.push(staffHero(s, future));

    if (future) {
      out.push('<p class="notice">Este dia ainda não chegou. Você pode ver o plano, mas o tempo só é registrado no dia em que o estudo acontecer.</p>');
    } else if (!isToday) {
      out.push('<p class="notice">Você está registrando um dia passado. Os minutos entram em ' + esc(K.longDate(date).toLowerCase()) + '.</p>');
    }

    if (s.next && !future) {
      out.push('<section class="next" aria-label="Próximo exercício">' +
        '<div><p class="next-label">Próximo exercício</p>' +
        '<p class="next-title"><span class="dot" style="--c:' + instrVar(s.next.instrument) + '"></span>' + esc(s.next.title) + '</p>' +
        '<p class="muted">' + esc(D.INSTRUMENTS[s.next.instrument]) + ', ' + s.next.minutes + ' min. ' + esc(summaryOf(s.next, date)) + '</p></div>' +
        '<button class="btn primary" data-act="start" data-id="' + esc(s.next.id) + '">Registrar</button></section>');
    } else if (s.planDone) {
      out.push('<section class="next done-all"><p class="next-title">Plano do dia concluído.</p><p class="muted">Se sobrar tempo, toque por prazer ou guarde uma ideia no Caderno.</p></section>');
    }

    ['rota', 'casa'].forEach(function (slot) {
      var blocks = s.plan.filter(function (b) { return b.slot === slot; });
      if (!blocks.length) return;
      var planned = blocks.reduce(function (a, b) { return a + b.minutes; }, 0);
      out.push('<section class="slot"><div class="slot-head"><h2>' + (slot === 'rota' ? slotLabel(date) : 'Em casa') + '</h2><span class="muted">' + planned + ' min planejados</span></div>');
      if (slot === 'rota' && dIdx < 6) {
        out.push('<p class="hint">Se estiver dirigindo, só escute e pense. Marque depois, com o carro parado. Sem trajeto hoje? Faça em casa e marque “em casa” ao registrar.</p>');
      }
      out.push('<ol class="blocks">' + blocks.map(function (b) { return blockRow(date, b, s, future); }).join('') + '</ol></section>');
    });

    if (extras.length) {
      out.push('<section class="slot"><div class="slot-head"><h2>Reagendados</h2><span class="muted">opcionais, fora do plano do dia</span></div>');
      out.push('<ol class="blocks">' + extras.map(function (b) { return blockRow(date, b, s, future, true); }).join('') + '</ol></section>');
    }

    if (!future) {
      out.push('<section class="slot"><div class="slot-head"><h2>Fora da lista</h2></div>');
      if (free.length) out.push('<ol class="blocks">' + free.map(function (l) { return freeRow(l); }).join('') + '</ol>');
      out.push(freeForm(date));
      out.push('</section>');
    }

    if (isToday) {
      var pend = K.pendingFor(state, t);
      if (pend.length) {
        out.push('<section class="slot"><div class="slot-head"><h2>Para retomar</h2><span class="muted">dos últimos dias</span></div>');
        out.push('<p class="hint">Nada aqui é obrigatório. Escolha o que vale trazer para hoje e dispense o resto.</p><ul class="pending">');
        pend.slice(0, 8).forEach(function (p) {
          out.push('<li><span class="dot" style="--c:' + instrVar(p.block.instrument) + '"></span><span class="p-title">' + esc(p.block.title) + '</span>' +
            '<span class="muted">' + D.DAY_SHORT[K.dow(p.date)] + ', ' + p.block.minutes + ' min</span>' +
            '<button class="btn small" data-act="reschedule" data-date="' + p.date + '" data-id="' + esc(p.block.id) + '">Trazer para hoje</button>' +
            '<button class="btn small ghost" data-act="dismiss" data-date="' + p.date + '" data-id="' + esc(p.block.id) + '">Dispensar</button></li>');
        });
        if (pend.length > 8) out.push('<li class="muted">E mais ' + (pend.length - 8) + '.</li>');
        out.push('</ul></section>');
      }
    }

    if (!future) out.push(questionCard());
    out.push(dayNotes(date));
    out.push(quickIdea(date));
    return out.join('');
  }

  function firstSentence(t) {
    var m = String(t || '').match(/^[^.]*\./);
    return m ? m[0] : t;
  }
  function summaryOf(b, date) {
    var gd = GD.guideFor(b, K.themeFor(state, date));
    return gd ? gd.goal : firstSentence(b.how);
  }
  /* Passo a passo do exercício, com os minutos ajustados à duração do bloco. */
  function guideHtml(b, date) {
    var gd = GD.guideFor(b, K.themeFor(state, date));
    if (!gd) return '<p class="how">' + esc(b.how || 'Sem instruções.') + '</p>';
    return '<div class="guide"><p class="goal">' + esc(gd.goal) + '</p>' +
      '<ol class="steps">' + gd.steps.map(function (st) {
        return '<li><span class="st-min">' + st.minutes + ' min</span><span>' + esc(st.text) + '</span></li>';
      }).join('') + '</ol>' +
      (gd.check ? '<p class="check"><strong>Como avaliar.</strong> ' + esc(gd.check) + '</p>' : '') +
      (gd.next ? '<p class="vary"><strong>Quando ficar fácil.</strong> ' + esc(gd.next) + '</p>' : '') +
      '</div>';
  }

  function staffHero(s, future) {
    var scale = Math.max(s.planned, s.goal, s.studied, 1) * 1.04;
    var acc = 0;
    var segs = s.logs.slice().sort(function (a, b) { return a.createdAt < b.createdAt ? -1 : 1; }).map(function (l) {
      var left = acc / scale * 100, w = l.minutes / scale * 100;
      acc += l.minutes;
      return '<span class="seg" style="left:' + left.toFixed(2) + '%;width:' + w.toFixed(2) + '%;--c:' + instrVar(l.instrument) + '" title="' + esc(l.title + ', ' + l.minutes + ' min') + '"></span>';
    }).join('');
    var gx = s.goal / scale * 100, px = s.planned / scale * 100;
    var same = s.goal === s.planned;
    var edge = function (x) { return x > 82 ? ' edge' : ''; };
    var bars = '<span class="bar goal' + (same ? ' end' : '') + edge(gx) + '" style="left:' + gx.toFixed(2) + '%"><em>' + (same ? 'meta e plano: ' : 'meta ') + s.goal + '</em></span>' +
      (same ? '' : '<span class="bar end' + edge(px) + '" style="left:' + px.toFixed(2) + '%"><em>plano ' + s.planned + '</em></span>');
    var statusText = future ? 'Planejado' : K.STATUS_LABEL[s.status];
    var line2 = s.studied + ' de ' + s.planned + ' planejados' + (s.remainingPlan ? ', faltam ' + s.remainingPlan : '');
    var goalText = s.goalMet ? 'Meta diária cumprida.' : (s.studied ? 'Faltam ' + s.remainingGoal + ' min para a meta.' : 'Nenhum minuto registrado ainda.');
    return '<section class="hero" aria-label="Minutos do dia">' +
      '<div class="hero-numbers"><p class="big"><strong>' + s.studied + '</strong><span> de ' + s.goal + ' min</span></p>' +
      '<div class="hero-side"><p class="status s-' + s.status + '">' + statusText + '</p><p class="muted">' + line2 + '</p></div></div>' +
      '<div class="staff" role="img" aria-label="' + esc(s.studied + ' minutos estudados, meta de ' + s.goal + ', plano de ' + s.planned) + '"><div class="staff-lines">' + segs + bars + '</div></div>' +
      '<div class="hero-foot"><span>' + goalText + '</span><span class="places"><span>Trajeto ' + (s.byPlace.trajeto || 0) + ' min</span><span>Casa ' + (s.byPlace.casa || 0) + ' min</span></span></div>' +
      '</section>';
  }

  function blockRow(date, b, s, future, isExtra) {
    var log = s.logs.filter(function (l) { return l.blockId === b.id; })[0];
    var done = !!(log && log.minutes > 0);
    var open = ui.open[b.id];
    var completing = ui.completing === b.id;
    var cls = 'block' + (done ? ' done' : '') + (open || completing ? ' open' : '');
    var minText = done ? '<strong>' + log.minutes + '</strong> de ' + b.minutes + ' min' : b.minutes + ' min';
    var tags = (b.tags || []).map(function (t) { return D.TAGS[t]; }).filter(Boolean);
    var meta = D.INSTRUMENTS[b.instrument] + ', ' + D.AREAS[b.area].toLowerCase() + (tags.length ? ', ' + tags.join(', ').toLowerCase() : '');
    var h = '<li class="' + cls + '" id="b-' + esc(b.id) + '" style="--c:' + instrVar(b.instrument) + '">';
    h += '<button class="tick" data-act="tick" data-id="' + esc(b.id) + '"' + (future ? ' disabled' : '') + ' aria-label="' + (done ? 'Editar registro de ' : 'Registrar ') + esc(b.title) + '">' +
      (done ? '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10.5l3.2 3L15 6.5"/></svg>' : '') + '</button>';
    h += '<div class="b-body"><button class="b-main" data-act="expand" data-id="' + esc(b.id) + '" aria-expanded="' + (open ? 'true' : 'false') + '">' +
      '<span class="b-title">' + esc(b.title) + '</span><span class="b-min">' + minText + '</span>' +
      '<span class="b-meta">' + esc(meta) + (isExtra ? ', de ' + esc(D.DAY_SHORT[K.dow(b.sourceDate)].toLowerCase()) : '') + '</span></button>';
    if (open || completing) h += guideHtml(b, date);
    if (log && log.note && !completing) h += '<p class="b-note">' + esc(log.note) + '</p>';
    if (completing) h += completeForm(date, b, log, isExtra);
    else if (isExtra && !done) h += '<button class="link small" data-act="remove-extra" data-date="' + date + '" data-id="' + esc(b.id) + '">Tirar de hoje</button>';
    h += '</div></li>';
    return h;
  }

  function completeForm(date, b, log, isExtra) {
    var place = log ? log.place : (b.slot === 'rota' ? 'trajeto' : 'casa');
    return '<form class="complete" data-form="complete" data-id="' + esc(b.id) + '" data-date="' + date + '"' + (isExtra ? ' data-extra="1"' : '') + '>' +
      '<label class="min-field"><span>Minutos reais</span><input type="number" name="minutes" inputmode="numeric" min="0" max="720" value="' + (log ? log.minutes : b.minutes) + '" data-autofocus></label>' +
      '<fieldset class="seg-ctl"><legend>Onde</legend>' +
      '<label><input type="radio" name="place" value="trajeto"' + (place === 'trajeto' ? ' checked' : '') + '><span>Trajeto</span></label>' +
      '<label><input type="radio" name="place" value="casa"' + (place === 'casa' ? ' checked' : '') + '><span>Casa</span></label></fieldset>' +
      '<label class="note-field"><span>Anotação (opcional)</span><input type="text" name="note" value="' + esc(log ? log.note : '') + '" placeholder="BPM, o que saiu, o que travou"></label>' +
      '<div class="actions"><button class="btn primary" type="submit">' + (log ? 'Salvar correção' : 'Salvar') + '</button>' +
      '<button class="btn ghost" type="button" data-act="cancel">Cancelar</button>' +
      (log ? '<button class="btn danger ghost" type="button" data-act="undo" data-log="' + esc(log.id) + '">Desfazer registro</button>' : '') +
      '</div></form>';
  }

  function freeRow(l) {
    var editing = ui.editingLog === l.id;
    var h = '<li class="block done' + (editing ? ' open' : '') + '" style="--c:' + instrVar(l.instrument) + '">' +
      '<button class="tick" data-act="edit-log" data-id="' + esc(l.id) + '" aria-label="Editar ' + esc(l.title) + '"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10.5l3.2 3L15 6.5"/></svg></button>' +
      '<div class="b-body"><button class="b-main" data-act="edit-log" data-id="' + esc(l.id) + '"><span class="b-title">' + esc(l.title) + '</span><span class="b-min"><strong>' + l.minutes + '</strong> min</span>' +
      '<span class="b-meta">' + esc(D.INSTRUMENTS[l.instrument] + ', ' + D.AREAS[l.area].toLowerCase() + ', ' + l.place) + '</span></button>';
    if (l.note && !editing) h += '<p class="b-note">' + esc(l.note) + '</p>';
    if (editing) {
      h += '<form class="complete" data-form="edit-free" data-id="' + esc(l.id) + '">' +
        '<label class="min-field"><span>Minutos</span><input type="number" name="minutes" min="0" max="720" value="' + l.minutes + '" data-autofocus></label>' +
        '<label class="note-field"><span>Anotação</span><input type="text" name="note" value="' + esc(l.note) + '"></label>' +
        '<div class="actions"><button class="btn primary" type="submit">Salvar correção</button><button class="btn ghost" type="button" data-act="cancel">Cancelar</button>' +
        '<button class="btn danger ghost" type="button" data-act="undo" data-log="' + esc(l.id) + '">Apagar registro</button></div></form>';
    }
    return h + '</div></li>';
  }

  function freeForm(date) {
    return '<details class="free"><summary>Registrar prática fora da lista</summary>' +
      '<form data-form="free" data-date="' + date + '" class="grid-form">' +
      '<label class="wide"><span>O que você tocou</span><input type="text" name="title" required placeholder="Ex.: Odeon, primeira parte"></label>' +
      '<label><span>Instrumento</span><select name="instrument">' + options(D.INSTRUMENTS, 'violao') + '</select></label>' +
      '<label><span>Tipo</span><select name="area">' + options(D.AREAS, 'repertorio') + '</select></label>' +
      '<label><span>Minutos</span><input type="number" name="minutes" min="1" max="720" required inputmode="numeric"></label>' +
      '<label><span>Onde</span><select name="place"><option value="casa">Casa</option><option value="trajeto">Trajeto</option></select></label>' +
      '<label class="wide"><span>Também foi (opcional)</span><select name="tag"><option value="">Nada além disso</option>' + options(D.TAGS, '') + '</select></label>' +
      '<label class="wide"><span>Anotação</span><input type="text" name="note"></label>' +
      '<div class="actions wide"><button class="btn primary" type="submit">Registrar prática</button></div></form></details>';
  }

  function questionCard() {
    if (!ui.question) ui.question = T.reviewQuestion();
    return '<section class="question" aria-label="Pergunta de revisão"><p class="q-label">Pergunta para o caminho</p>' +
      '<p class="q">' + esc(ui.question.q) + '</p>' +
      (ui.showAnswer ? '<p class="a">' + esc(ui.question.a) + '</p><p class="muted small">Confira depois no instrumento.</p>' : '') +
      '<div class="actions">' + (ui.showAnswer ? '' : '<button class="btn" data-act="answer">Ver resposta</button>') +
      '<button class="btn ghost" data-act="new-question">Outra pergunta</button></div></section>';
  }

  function dayNotes(date) {
    var n = state.dayNotes[date] || {};
    function ta(field, label, ph) {
      return '<label><span>' + label + '</span><textarea rows="2" data-bind="day" data-date="' + date + '" data-field="' + field + '" placeholder="' + esc(ph) + '">' + esc(n[field] || '') + '</textarea></label>';
    }
    return '<section class="notes"><div class="slot-head"><h2>Revisão do dia</h2><span class="muted">salva sozinha</span></div><div class="notes-grid">' +
      ta('good', 'O que saiu bem', 'Ex.: troca de G7 para C7M sem parar, a 70 BPM') +
      ta('hard', 'Onde travou', 'Ex.: pestana na casa 3') +
      ta('next', 'Próximo passo', 'Ex.: Odeon, compassos 9 a 12') +
      '</div></section>';
  }

  function quickIdea(date) {
    var linked = state.ideas.filter(function (x) { return x.date === date; });
    return '<section class="quick-idea"><div class="slot-head"><h2>Ideia musical</h2><a class="link" href="#caderno">Abrir o Caderno</a></div>' +
      '<form data-form="idea" data-date="' + date + '"><textarea name="notes" rows="2" placeholder="Anote antes que fuja: uma frase, notas, acordes, um ritmo"></textarea>' +
      '<div class="actions"><button class="btn" type="submit">Guardar ideia</button><span class="muted small">Ideias não somam minutos.</span></div></form>' +
      (linked.length ? '<ul class="linked">' + linked.map(function (x) { return '<li><a href="#' + esc(x.id) + '">' + esc(K.ideaTitle(x)) + '</a></li>'; }).join('') + '</ul>' : '') +
      '</section>';
  }

  /* =========================================================
     SEMANA
     ========================================================= */
  function viewWeek(mon) {
    var t = today();
    var w = K.weekSummary(state, mon, t);
    var isCurrent = mon === K.monday(t);
    var out = [];
    var d1 = K.parse(w.monday), d2 = K.parse(w.sunday);
    var range = d1.getMonth() === d2.getMonth()
      ? d1.getDate() + ' a ' + d2.getDate() + ' de ' + K.MONTH_NAMES[d2.getMonth()]
      : d1.getDate() + ' de ' + K.MONTH_NAMES[d1.getMonth()] + ' a ' + d2.getDate() + ' de ' + K.MONTH_NAMES[d2.getMonth()];
    out.push('<header class="page-head"><div class="day-nav">' +
      '<a class="icon-btn" href="#semana-' + K.addDays(mon, -7) + '" aria-label="Semana anterior">‹</a>' +
      '<p class="date">' + esc(range) + '</p>' +
      '<a class="icon-btn" href="#semana-' + K.addDays(mon, 7) + '" aria-label="Próxima semana">›</a>' +
      (isCurrent ? '' : '<a class="link" href="#semana">Esta semana</a>') + '</div>' +
      '<h1>' + (isCurrent ? 'Esta semana' : 'Semana de ' + K.shortDate(mon)) + '</h1>' +
      (w.theme ? '<p class="theme"><span class="key-badge">' + esc(T.pt(T.note(w.theme.key))) + '</span>' + esc(T.keyName(w.theme.key)) + '. ' + esc(w.theme.fundamento) + '. Entrega autoral: ' + esc(w.theme.entrega.toLowerCase()) + '.</p>' : '') +
      '</header>');

    out.push(weekStaff(w, t));

    out.push('<section class="stats">' +
      stat(fmt(w.total), 'de ' + fmt(w.planned) + ' planejados; mínimo ' + fmt(w.minimum)) +
      stat(w.studiedDays + ' de 7', 'dias com estudo') +
      stat(w.goalDays + ' de 7', 'dias com 60 minutos ou mais') +
      stat(w.planDays + ' de 7', 'dias com o plano concluído') + '</section>');
    out.push('<p class="hint">Cada dia conta sozinho: um sábado longo não cobre uma terça sem estudo, e um dia perdido não vira dívida.</p>');

    var instKeys = Object.keys(w.byInstrument).sort(function (a, b) { return w.byInstrument[b] - w.byInstrument[a]; });
    out.push('<section class="slot"><div class="slot-head"><h2>Por instrumento</h2></div>');
    if (w.total) {
      out.push('<div class="dist" role="img" aria-label="Distribuição por instrumento">' + instKeys.map(function (k) {
        return '<span style="flex:' + w.byInstrument[k] + ';--c:' + instrVar(k) + '"></span>';
      }).join('') + '</div><ul class="legend">' + instKeys.map(function (k) {
        return '<li><span class="dot" style="--c:' + instrVar(k) + '"></span>' + esc(D.INSTRUMENTS[k]) + '<strong>' + fmt(w.byInstrument[k]) + '</strong></li>';
      }).join('') + '</ul>');
    } else out.push('<p class="muted">Nenhum minuto registrado nesta semana.</p>');
    out.push('</section>');

    out.push('<section class="slot"><div class="slot-head"><h2>Dias</h2><span class="muted">toque para ver ou corrigir</span></div><ul class="day-list">');
    w.days.forEach(function (d) {
      out.push('<li><a href="#dia-' + d.date + '"><span class="dl-day">' + D.DAY_SHORT[K.dow(d.date)] + ' <span class="muted">' + K.shortDate(d.date) + '</span></span>' +
        '<span class="status s-' + d.status + '">' + K.STATUS_LABEL[d.status] + '</span>' +
        '<span class="dl-min">' + d.studied + '<span class="muted"> / ' + d.planned + ' min</span></span></a></li>');
    });
    out.push('</ul></section>');

    out.push('<section class="slot"><div class="slot-head"><h2>Referências da semana</h2><span class="muted">metas ajustáveis, não cobranças</span></div><ul class="refs">');
    w.refs.forEach(function (r) {
      var okRef = r.have >= r.want;
      out.push('<li class="' + (okRef ? 'ok' : '') + '"><span class="ref-mark" aria-hidden="true"></span><span>' + esc(r.label) + '</span><span class="muted">' +
        (r.unit ? fmt(r.have) + ' de ' + fmt(r.want) : r.have + ' de ' + r.want) + '</span></li>');
    });
    out.push('</ul></section>');

    var n = state.weekNotes[mon] || {};
    function ta(field, label, ph) {
      return '<label><span>' + label + '</span><textarea rows="3" data-bind="week" data-date="' + mon + '" data-field="' + field + '" placeholder="' + esc(ph) + '">' + esc(n[field] || '') + '</textarea></label>';
    }
    out.push('<section class="notes"><div class="slot-head"><h2>Revisão da semana</h2><span class="muted">salva sozinha</span></div><div class="notes-grid">' +
      ta('evidence', 'O que consegui tocar', 'Evidências: o que você já toca e mostraria a alguém') +
      ta('hard', 'Dificuldades', 'O que ainda trava') +
      ta('next', 'O que retomar', 'O primeiro passo da próxima semana') + '</div></section>');

    out.push('<section class="slot ai"><div class="slot-head"><h2>Resumo para outra IA</h2></div>' +
      '<p class="hint">Monta um texto só com os seus registros. O que estiver faltando aparece marcado como [sem registro].</p>');
    if (ui.summary && ui.summary.monday === mon) {
      var r = ui.summary.result;
      if (r.missing.length) out.push('<p class="notice">Faltam informações: ' + esc(r.missing.join('; ')) + '.</p>');
      out.push('<textarea id="summary-text" class="summary" rows="12" readonly>' + esc(r.text) + '</textarea>' +
        '<div class="actions"><button class="btn primary" data-act="copy-summary">Copiar</button><button class="btn" data-act="download-summary" data-date="' + mon + '">Baixar como Markdown</button></div>');
    } else {
      out.push('<button class="btn primary" data-act="summary" data-date="' + mon + '">Gerar resumo</button>');
    }
    out.push('</section>');
    return out.join('');
  }

  function stat(big, small) { return '<div class="stat"><strong>' + esc(big) + '</strong><span>' + esc(small) + '</span></div>'; }

  function weekStaff(w, t) {
    var max = Math.max(120, state.settings.goal * 1.5);
    w.days.forEach(function (d) { max = Math.max(max, d.studied, d.planned); });
    var goalPct = state.settings.goal / max * 100;
    var cols = w.days.map(function (d) {
      var keys = Object.keys(d.byInstrument);
      var stack = keys.map(function (k) {
        return '<span style="height:' + (d.byInstrument[k] / max * 100).toFixed(2) + '%;--c:' + instrVar(k) + '"></span>';
      }).join('');
      var plan = '<span class="plan-mark" style="bottom:' + (d.planned / max * 100).toFixed(2) + '%"></span>';
      return '<a class="measure' + (d.date === t ? ' is-today' : '') + '" href="#dia-' + d.date + '" aria-label="' + esc(K.longDate(d.date) + ': ' + d.studied + ' minutos, ' + K.STATUS_LABEL[d.status]) + '">' +
        '<span class="col">' + plan + stack + '</span></a>';
    }).join('');
    var labels = w.days.map(function (d) {
      return '<span class="' + (d.date === t ? 'is-today' : '') + '"><b>' + D.DAY_SHORT[K.dow(d.date)] + '</b>' + (d.studied ? d.studied : '–') + '</span>';
    }).join('');
    return '<section class="week-staff" aria-label="Minutos por dia"><div class="measures">' + cols +
      '<span class="goal-line" style="bottom:' + goalPct.toFixed(2) + '%"><em>60</em></span></div><div class="measure-labels">' + labels + '</div></section>';
  }

  /* =========================================================
     CADERNO
     ========================================================= */
  function viewNotebook() {
    var counts = { todas: state.ideas.length };
    Object.keys(K.STATUSES).forEach(function (k) { counts[k] = state.ideas.filter(function (x) { return x.status === k; }).length; });
    var q = ui.ideaQuery.trim().toLowerCase();
    var list = state.ideas.filter(function (x) {
      if (ui.ideaFilter !== 'todas' && x.status !== ui.ideaFilter) return false;
      if (!q) return true;
      return ['title', 'notes', 'chords', 'melody', 'lyrics', 'style', 'key', 'next'].some(function (k) { return String(x[k] || '').toLowerCase().indexOf(q) >= 0; });
    }).sort(function (a, b) { return a.updatedAt < b.updatedAt ? 1 : -1; });
    var out = [];
    out.push('<header class="page-head"><h1>Caderno de composição</h1><p class="theme">Guarde a ideia agora. Título, tonalidade e o resto podem vir depois.</p></header>');
    out.push('<form class="capture" data-form="idea" data-date="' + today() + '" data-open="1"><textarea name="notes" rows="3" placeholder="Uma frase, uma sequência de acordes, um ritmo, um título" data-autofocus></textarea>' +
      '<div class="actions"><button class="btn primary" type="submit">Guardar ideia</button></div></form>');
    out.push('<div class="filters" role="group" aria-label="Filtrar por etapa">' +
      [['todas', 'Todas']].concat(Object.keys(K.STATUSES).map(function (k) { return [k, K.STATUSES[k]]; })).map(function (f) {
        return '<button class="chip' + (ui.ideaFilter === f[0] ? ' on' : '') + '" data-act="filter" data-id="' + f[0] + '" aria-pressed="' + (ui.ideaFilter === f[0]) + '">' + esc(f[1]) + ' <span>' + counts[f[0]] + '</span></button>';
      }).join('') + '<input type="search" class="search" data-bind="query" placeholder="Buscar" value="' + esc(ui.ideaQuery) + '" aria-label="Buscar ideias"></div>');
    if (!state.ideas.length) {
      out.push('<p class="empty">Seu caderno está vazio. A primeira entrega autoral da semana 1 é um motivo de três notas com um título provisório: um bom começo.</p>');
    } else if (!list.length) {
      out.push('<p class="empty">Nenhuma ideia com esse filtro.</p>');
    } else {
      out.push('<ul class="ideas">' + list.map(function (x) {
        var bits = [x.key, x.bpm ? x.bpm + ' BPM' : '', x.style].filter(Boolean).join(', ');
        return '<li><a href="#' + esc(x.id) + '"><span class="i-status st-' + x.status + '">' + esc(K.STATUSES[x.status]) + '</span>' +
          '<span class="i-title">' + esc(K.ideaTitle(x)) + '</span>' +
          (x.chords ? '<span class="i-chords">' + esc(x.chords.split('\n')[0]) + '</span>' : '') +
          '<span class="muted small">' + (bits ? esc(bits) + '. ' : '') + 'Criada em ' + K.shortDate(x.date) + (x.next ? '. Próximo passo: ' + esc(x.next) : '') + '</span></a></li>';
      }).join('') + '</ul>');
    }
    return out.join('');
  }

  function viewIdea(id) {
    var x = state.ideas.filter(function (i) { return i.id === id; })[0];
    if (!x) return '<header class="page-head"><h1>Ideia não encontrada</h1></header><p><a class="link" href="#caderno">Voltar ao Caderno</a></p>';
    function f(field, label, ph, type) {
      return '<label><span>' + label + '</span><input type="' + (type || 'text') + '" data-bind="idea" data-id="' + esc(id) + '" data-field="' + field + '" value="' + esc(x[field]) + '" placeholder="' + esc(ph || '') + '"></label>';
    }
    function ta(field, label, ph, rows, mono) {
      return '<label class="wide"><span>' + label + '</span><textarea rows="' + (rows || 3) + '"' + (mono ? ' class="mono"' : '') + ' data-bind="idea" data-id="' + esc(id) + '" data-field="' + field + '" placeholder="' + esc(ph || '') + '">' + esc(x[field]) + '</textarea></label>';
    }
    return '<header class="page-head"><a class="link" href="#caderno">‹ Caderno</a>' +
      '<input class="title-input" data-bind="idea" data-id="' + esc(id) + '" data-field="title" value="' + esc(x.title) + '" placeholder="Ideia sem título" aria-label="Título">' +
      '<p class="theme">Criada em <a class="link" href="#dia-' + x.date + '">' + esc(K.longDate(x.date).toLowerCase()) + '</a>. Tudo é salvo enquanto você escreve.</p></header>' +
      '<form class="idea-form grid-form" onsubmit="return false">' +
      '<label><span>Etapa</span><select data-bind="idea" data-id="' + esc(id) + '" data-field="status">' + options(K.STATUSES, x.status) + '</select></label>' +
      f('key', 'Tonalidade', 'Ré maior') + f('bpm', 'Andamento', '72', 'number') + f('style', 'Estilo', 'Choro, samba, blues…') +
      ta('notes', 'Anotações', 'A ideia em palavras, o que imagina para ela', 4) +
      ta('chords', 'Acordes', 'Dm7 | G7 | C7M | C7M', 3, true) +
      ta('melody', 'Notas da melodia', 'Fá Fá Mi Mi | Sol Lá Sol', 3, true) +
      ta('lyrics', 'Letra (se houver)', '', 3) +
      '<label class="wide"><span>Link do áudio</span><input type="url" data-bind="idea" data-id="' + esc(id) + '" data-field="audio" value="' + esc(x.audio) + '" placeholder="Link do Drive, do WhatsApp ou de onde gravou"></label>' +
      (isUrl(x.audio) ? '<p class="wide"><a class="link" href="' + esc(x.audio) + '" target="_blank" rel="noopener">Ouvir gravação</a></p>' : '') +
      '<label class="wide"><span>Próximo passo</span><input type="text" data-bind="idea" data-id="' + esc(id) + '" data-field="next" value="' + esc(x.next) + '" placeholder="Ex.: criar a resposta dos compassos 3 e 4"></label>' +
      '</form><div class="actions"><a class="btn" href="#caderno">Concluir edição</a>' + (ui.confirm === 'idea:' + id
        ? '<button class="btn danger" data-act="delete-idea" data-id="' + esc(id) + '">Confirmar: apagar para sempre</button><button class="btn ghost" data-act="cancel-confirm">Manter</button>'
        : '<button class="btn danger ghost" data-act="delete-idea" data-id="' + esc(id) + '">Apagar ideia</button>') + '</div>';
  }

  /* =========================================================
     PLANO
     ========================================================= */
  function viewPlan() {
    var t = today();
    var cur = K.versionFor(state, t);
    var mon = K.monday(t);
    var theme = K.themeFor(state, t);
    var out = [];
    out.push('<header class="page-head"><h1>Plano</h1><p class="theme">Mudanças valem da data escolhida em diante. O que já foi registrado fica como estava.</p></header>');

    /* Duração da sessão */
    out.push('<section class="slot"><div class="slot-head"><h2>Duração das sessões</h2></div><div class="seg-ctl levels" role="group" aria-label="Duração">' +
      [60, 90, 120].map(function (l) {
        return '<button class="' + (cur.level === l ? 'on' : '') + '" data-act="level" data-id="' + l + '" aria-pressed="' + (cur.level === l) + '"><strong>' + l + ' min</strong><span>' +
          (l === 60 ? 'mínimo, 7h/semana' : l === 90 ? 'ideal, 10h/semana' : 'ampliado, 13h30/semana') + '</span></button>';
      }).join('') + '</div><p class="hint">A meta diária continua em 60 minutos. A duração muda só o tamanho do plano; os blocos são ajustados em proporção, a partir de hoje. No domingo o plano é menor (60 no ideal, 90 no ampliado).</p></section>');

    /* Teclado */
    var kbVersion = state.planVersions.filter(function (v) { return v.keyboard; }).filter(function (v) { return v.from >= t || v === cur; })[0];
    out.push('<section class="slot"><div class="slot-head"><h2>Teclado</h2></div>');
    if (cur.keyboard) {
      out.push('<p>O teclado está na grade desde ' + esc(K.shortDate(cur.from === '0000-01-01' ? state.settings.startDate : cur.from)) + '.</p>' +
        '<div class="inline-form"><label><span>Tirar da grade a partir de</span><input type="date" id="kb-date" value="' + t + '" min="' + t + '"></label><button class="btn" data-act="keyboard-off">Tirar teclado</button></div>');
    } else {
      if (kbVersion && kbVersion.from > t) out.push('<p>O teclado entra na grade em ' + esc(K.longDate(kbVersion.from).toLowerCase()) + '.</p>');
      out.push('<p class="hint">Quando o teclado voltar, ele vira o instrumento principal: 3h por semana, com violão em 2h15, baixo em 1h e flauta em 45 minutos. O histórico não muda.</p>' +
        '<div class="inline-form"><label><span>Teclado consertado a partir de</span><input type="date" id="kb-date" value="' + (ui.kbDate || t) + '" min="' + t + '"></label><button class="btn primary" data-act="keyboard-on">Ativar teclado</button></div>');
    }
    out.push('<p class="hint">Ativar ou tirar o teclado recria a grade padrão a partir da data, e as edições manuais feitas depois dela são substituídas.</p></section>');

    /* Tema */
    out.push('<section class="slot"><div class="slot-head"><h2>Tema da semana</h2></div>');
    if (theme) {
      out.push('<div class="theme-card"><p class="tc-head"><span class="key-badge">' + esc(T.pt(T.note(theme.key))) + '</span>Semana ' + theme.number + ' de 48, mês ' + theme.month + '</p>' +
        '<dl><dt>Fundamento</dt><dd>' + esc(theme.fundamento) + '</dd><dt>Leitura, ouvido e ritmo</dt><dd>' + esc(theme.ouvido) + '</dd>' +
        '<dt>Aplicação prática</dt><dd>' + esc(theme.pratica) + '</dd><dt>Entrega autoral</dt><dd>' + esc(theme.entrega) + '</dd></dl>' +
        '<p class="muted small">A tonalidade orienta o estudo. Não precisa transpor todo o repertório nem tocar todas as tonalidades na flauta.</p></div>' +
        '<div class="actions"><button class="btn" data-act="repeat-week" data-date="' + mon + '">Repetir este tema na próxima semana</button>' +
        '<label class="inline"><span>Ir para a semana</span><select data-act-change="set-theme" data-date="' + mon + '">' +
        Array.apply(null, { length: 48 }).map(function (_, i) { var w = D.curriculumWeek(i); return '<option value="' + i + '"' + (i === theme.index ? ' selected' : '') + '>' + (i + 1) + ', ' + esc(T.keyName(w.key)) + '</option>'; }).join('') +
        '</select></label></div>');
    }
    out.push('</section>');

    /* Grade */
    var dSel = ui.planDay === null ? K.dow(t) : ui.planDay;
    var dayDate = K.addDays(mon, dSel) < t ? K.addDays(mon, dSel + 7) : K.addDays(mon, dSel);
    var blocks = K.planFor(state, dayDate);
    var weekTotal = K.weekPlanTotal(state, K.monday(dayDate));
    var byI = {};
    for (var i = 0; i < 7; i++) K.planFor(state, K.addDays(K.monday(dayDate), i)).forEach(function (b) { byI[b.instrument] = (byI[b.instrument] || 0) + b.minutes; });
    out.push('<section class="slot"><div class="slot-head"><h2>Grade semanal</h2><span class="muted">' + fmt(weekTotal) + ' por semana</span></div>');
    out.push('<ul class="legend">' + Object.keys(byI).map(function (k) { return '<li><span class="dot" style="--c:' + instrVar(k) + '"></span>' + esc(D.INSTRUMENTS[k]) + '<strong>' + fmt(byI[k]) + '</strong></li>'; }).join('') + '</ul>');
    out.push('<div class="day-tabs" role="tablist">' + D.DAY_SHORT.map(function (n, i) {
      return '<button role="tab" aria-selected="' + (i === dSel) + '" class="' + (i === dSel ? 'on' : '') + '" data-act="plan-day" data-id="' + i + '">' + n + '</button>';
    }).join('') + '</div>');
    if (ui.draft && ui.draft.day === dSel) out.push(planEditor(dSel, t));
    else {
      out.push('<p class="muted small">Mostrando ' + esc(K.longDate(dayDate).toLowerCase()) + ': ' + blocks.reduce(function (a, b) { return a + b.minutes; }, 0) + ' min.</p><ol class="plan-list">' + blocks.map(function (b) {
        return '<li style="--c:' + instrVar(b.instrument) + '"><span class="dot"></span><span class="pl-title">' + esc(b.title) + '</span><span class="muted">' + esc(D.INSTRUMENTS[b.instrument]) + (b.slot === 'rota' ? ', trajeto' : '') + '</span><span class="pl-min">' + b.minutes + '</span></li>';
      }).join('') + '</ol><button class="btn" data-act="edit-day" data-id="' + dSel + '" data-date="' + dayDate + '">Editar ' + esc(D.DAY_NAMES[dSel].toLowerCase()) + '</button>');
    }
    out.push('</section>');

    /* Repertório */
    out.push('<section class="slot"><div class="slot-head"><h2>Repertório</h2><span class="muted">escolha duas para aprofundar no mês</span></div><ul class="rep">');
    state.repertoire.forEach(function (r) {
      out.push('<li><label class="rep-focus"><input type="checkbox" data-bind="rep" data-id="' + esc(r.id) + '" data-field="inFocus"' + (r.inFocus ? ' checked' : '') + '><span class="sr">Em foco</span></label>' +
        '<div><p class="rep-title">' + esc(r.title) + ' <span class="muted">' + esc(r.author) + '</span></p><p class="muted small">' + esc(r.focus) + '</p>' +
        '<div class="rep-row"><select data-bind="rep" data-id="' + esc(r.id) + '" data-field="status" aria-label="Situação">' +
        options({ 'a começar': 'A começar', 'em estudo': 'Em estudo', 'recuperada': 'Recuperada', 'no repertório': 'No repertório' }, r.status) + '</select>' +
        '<input type="text" data-bind="rep" data-id="' + esc(r.id) + '" data-field="notes" value="' + esc(r.notes) + '" placeholder="Onde parei, compassos, tom" aria-label="Notas"></div></div></li>');
    });
    out.push('</ul><form class="inline-form" data-form="rep"><label><span>Música</span><input name="title" required></label><label><span>Autoria</span><input name="author"></label><label><span>Foco</span><input name="focus" placeholder="O que estudar nela"></label><button class="btn" type="submit">Adicionar música</button></form></section>');

    /* Dados */
    out.push(dataSection());

    /* Histórico do plano */
    out.push('<details class="slot history"><summary>Histórico de mudanças do plano</summary><ul>' + state.planVersions.slice().reverse().map(function (v) {
      return '<li><span>' + (v.from === '0000-01-01' ? 'Desde o início' : 'A partir de ' + K.shortDate(v.from) + '/' + v.from.slice(0, 4)) + '</span><span class="muted">' + esc(v.reason) + ', ' + v.level + ' min' + (v.keyboard ? ', com teclado' : '') + '</span></li>';
    }).join('') + '</ul></details>');
    return out.join('');
  }

  function planEditor(dSel, t) {
    var dr = ui.draft;
    var rows = dr.blocks.map(function (b, i) {
      return '<li class="pe-row" style="--c:' + instrVar(b.instrument) + '">' +
        '<label class="wide"><span>Exercício</span><input data-draft="' + i + '" data-field="title" value="' + esc(b.title) + '"></label>' +
        '<label><span>Minutos</span><input type="number" min="1" max="240" data-draft="' + i + '" data-field="minutes" value="' + b.minutes + '"></label>' +
        '<label><span>Instrumento</span><select data-draft="' + i + '" data-field="instrument">' + options(D.INSTRUMENTS, b.instrument) + '</select></label>' +
        '<label><span>Tipo</span><select data-draft="' + i + '" data-field="area">' + options(D.AREAS, b.area) + '</select></label>' +
        '<label><span>Momento</span><select data-draft="' + i + '" data-field="slot">' + options({ rota: 'Trajeto ou revisão', casa: 'Em casa' }, b.slot) + '</select></label>' +
        '<label class="wide"><span>' + (GD.guideFor(b) ? 'Resumo (este exercício tem passo a passo próprio; se você reescrever aqui, seu texto passa a valer no lugar dele)' : 'Como fazer e como avaliar') + '</span><textarea rows="2" data-draft="' + i + '" data-field="how">' + esc(b.how) + '</textarea></label>' +
        '<div class="pe-actions wide"><button class="btn small ghost" data-act="draft-up" data-id="' + i + '"' + (i === 0 ? ' disabled' : '') + '>Subir</button>' +
        '<button class="btn small danger ghost" data-act="draft-remove" data-id="' + i + '">Remover</button></div></li>';
    }).join('');
    var total = dr.blocks.reduce(function (a, b) { return a + (+b.minutes || 0); }, 0);
    return '<div class="plan-editor"><ol>' + rows + '</ol>' +
      '<button class="btn" data-act="draft-add">Adicionar exercício</button>' +
      '<p class="pe-total">Total: <strong id="draft-total">' + total + ' min</strong></p>' +
      '<div class="inline-form"><label><span>Aplicar a partir de</span><input type="date" id="draft-from" value="' + (ui.draftFrom || t) + '" min="' + t + '"></label>' +
      '<button class="btn primary" data-act="draft-save">Salvar ' + esc(D.DAY_NAMES[dSel].toLowerCase()) + '</button><button class="btn ghost" data-act="draft-cancel">Cancelar</button></div></div>';
  }

  function dataSection() {
    var p = ui.importPreview;
    var h = '<section class="slot data"><div class="slot-head"><h2>Seus dados</h2></div>' +
      (mode === 'nuvem' && account
        ? '<p>Seus registros ficam salvos na sua conta Google' + (account.email ? ' (' + esc(account.email) + ')' : '') + ', numa área que só você acessa. Entre com a mesma conta no celular e no computador para ver o mesmo histórico. Se registrar sem internet, o app envia quando a conexão voltar. Mesmo assim, baixe uma cópia de segurança de vez em quando.</p>' +
          '<div class="actions"><button class="btn' + (ui.confirm === 'logout' ? ' danger' : ' ghost') + '" data-act="logout">' + (ui.confirm === 'logout' ? 'Confirmar: sair da conta' : 'Sair da conta') + '</button></div>'
        : mode === 'login'
        ? '<p>Você não entrou na conta: o que registrar fica só neste navegador. Entre com Google para sincronizar.</p>'
        : mode === 'nuvem'
        ? '<p>Seus registros ficam salvos na sua conta do Claude, numa área privada deste app. Abra o mesmo link no celular e no computador, com a mesma conta, e verá o mesmo histórico. Se registrar sem internet, o app envia quando a conexão voltar. Mesmo assim, baixe uma cópia de segurança de vez em quando.</p>'
        : mode === 'conectando'
          ? '<p>Conectando à sua conta…</p>'
          : '<p>Tudo fica guardado neste navegador, neste aparelho, sem sincronização. Para ter o mesmo histórico no celular e no computador, use o link publicado no claude.ai. Limpar os dados do navegador apaga o histórico: faça uma cópia de segurança com frequência.</p>') +
      '<div class="actions"><button class="btn primary" data-act="export">Baixar cópia de segurança</button>' +
      '<label class="btn file-btn">Restaurar de um arquivo<input type="file" accept="application/json,.json" data-act-change="import-file" hidden></label></div>';
    if (p) {
      if (!p.ok) h += '<div class="notice error"><p>Esse arquivo não pode ser restaurado:</p><ul>' + p.errors.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul><p>Nada foi alterado.</p></div>';
      else h += '<div class="notice"><p>Cópia de ' + esc(p.exportedAt ? new Date(p.exportedAt).toLocaleString('pt-BR') : 'data desconhecida') + ': ' + p.counts.logs + ' registros em ' + p.counts.days + ' dias, ' + fmt(p.counts.minutes) + ' de estudo e ' + p.counts.ideas + ' ideias.</p>' +
        '<p>Restaurar substitui tudo o que está neste navegador agora (' + state.logs.length + ' registros e ' + state.ideas.length + ' ideias). Uma cópia dos dados atuais é baixada antes.</p>' +
        '<div class="actions"><button class="btn danger" data-act="import-confirm">Substituir pelos dados do arquivo</button><button class="btn ghost" data-act="import-cancel">Cancelar</button></div></div>';
    }
    return h + '</section>';
  }

  /* =========================================================
     EVOLUÇÃO
     ========================================================= */
  function viewProgress() {
    var t = today(), mon = K.monday(t);
    var tot = K.totals(state);
    var hist = K.historyByWeek(state, mon, 12);
    var max = Math.max(600, Math.max.apply(null, hist.map(function (h) { return h.total; })));
    var theme = K.themeFor(state, t);
    var out = [];
    out.push('<header class="page-head"><h1>Evolução</h1><p class="theme">Tempo praticado e habilidade demonstrada aparecem separados: horas mostram constância, evidências mostram aprendizado.</p></header>');
    out.push('<section class="stats">' + stat(fmt(tot.minutes), 'estudados desde ' + K.shortDate(state.settings.startDate)) + stat(String(tot.studiedDays), 'dias com estudo') + stat(String(tot.goalDays), 'dias com 60 minutos ou mais') + '</section>');

    out.push('<section class="slot"><div class="slot-head"><h2>Últimas 12 semanas</h2><span class="muted">linhas em 7h (mínimo) e 10h (ideal)</span></div><div class="weeks-chart">' +
      '<span class="ref" style="bottom:' + (420 / max * 100) + '%"></span><span class="ref strong" style="bottom:' + (600 / max * 100) + '%"></span>' +
      hist.map(function (h) {
        return '<a href="#semana-' + h.monday + '" class="wk' + (h.monday === mon ? ' is-today' : '') + '" aria-label="Semana de ' + K.shortDate(h.monday) + ': ' + fmt(h.total) + '"><span style="height:' + (h.total / max * 100).toFixed(2) + '%"></span></a>';
      }).join('') + '</div><div class="weeks-labels">' + hist.map(function (h, i) { return '<span>' + (i % 2 === 1 || i === 11 ? K.shortDate(h.monday) : '') + '</span>'; }).join('') + '</div></section>');

    var ik = Object.keys(tot.byInstrument).sort(function (a, b) { return tot.byInstrument[b] - tot.byInstrument[a]; });
    if (ik.length) {
      out.push('<section class="slot"><div class="slot-head"><h2>Tempo por instrumento, desde o início</h2></div><div class="dist">' +
        ik.map(function (k) { return '<span style="flex:' + tot.byInstrument[k] + ';--c:' + instrVar(k) + '"></span>'; }).join('') + '</div><ul class="legend">' +
        ik.map(function (k) { return '<li><span class="dot" style="--c:' + instrVar(k) + '"></span>' + esc(D.INSTRUMENTS[k]) + '<strong>' + fmt(tot.byInstrument[k]) + '</strong></li>'; }).join('') + '</ul></section>');
    }

    /* Checkpoint de 4 semanas */
    var last = state.checkpoints[state.checkpoints.length - 1];
    var due = last ? K.daysBetween(last.date, t) >= 28 : K.daysBetween(state.settings.startDate, t) >= 27;
    out.push('<section class="slot"><div class="slot-head"><h2>Checkpoint de quatro semanas</h2>' + (due ? '<span class="status s-meta">hora de fazer</span>' : '<span class="muted">' + (last ? 'próximo em ' + K.shortDate(K.addDays(last.date, 28)) : 'o primeiro em ' + K.shortDate(K.addDays(state.settings.startDate, 27))) + '</span>') + '</div>' +
      '<p class="hint">Compare a gravação atual com a anterior, leia dez notas e conte quantas reconheceu sem contar linhas, toque o mesmo exercício no mesmo BPM e subdivisão, revise um trecho de ouvido e escolha uma ideia para desenvolver.</p>' +
      '<form class="grid-form" data-form="checkpoint">' +
      '<label><span>Data</span><input type="date" name="date" value="' + t + '" max="' + t + '"></label>' +
      '<label><span>Notas reconhecidas sem contar, de 10</span><input type="number" name="reading" min="0" max="10"></label>' +
      '<label><span>Exercício de referência</span><input name="exercise" placeholder="Digitação 1234"></label>' +
      '<label><span>BPM limpo e subdivisão</span><input name="bpm" placeholder="72, colcheias"></label>' +
      '<label class="wide"><span>Gravação: o que mudou em relação à anterior</span><input name="recording" placeholder="Link e observação"></label>' +
      '<label class="wide"><span>Trecho de ouvido revisado</span><input name="ear"></label>' +
      '<label class="wide"><span>Ideia escolhida para desenvolver</span><select name="idea"><option value="">Nenhuma</option>' + state.ideas.map(function (x) { return '<option value="' + esc(x.id) + '">' + esc(K.ideaTitle(x)) + '</option>'; }).join('') + '</select></label>' +
      '<div class="actions wide"><button class="btn primary" type="submit">Salvar checkpoint</button></div></form>');
    if (state.checkpoints.length) {
      out.push('<div class="table-wrap"><table><thead><tr><th>Data</th><th>Leitura</th><th>Exercício</th><th>BPM</th><th>Gravação</th><th>Ouvido</th><th></th></tr></thead><tbody>' +
        state.checkpoints.slice().reverse().map(function (c) {
          return '<tr><td>' + K.shortDate(c.date) + '</td><td>' + (c.reading === '' ? '–' : esc(c.reading) + '/10') + '</td><td>' + esc(c.exercise) + '</td><td>' + esc(c.bpm) + '</td><td>' + esc(c.recording) + '</td><td>' + esc(c.ear) + '</td>' +
            '<td><button class="link small' + (ui.confirm === 'check:' + c.id ? ' danger-text' : '') + '" data-act="delete-checkpoint" data-id="' + esc(c.id) + '">' + (ui.confirm === 'check:' + c.id ? 'Toque de novo para apagar' : 'Apagar') + '</button></td></tr>';
        }).join('') + '</tbody></table></div>');
    }
    out.push('</section>');

    /* Currículo */
    out.push('<section class="slot"><div class="slot-head"><h2>Currículo de 12 meses</h2><span class="muted">marque quando demonstrar a evidência</span></div><ol class="curriculum">');
    D.MONTHS.forEach(function (m, i) {
      var ev = state.evidences[i + 1] || {};
      var isCur = theme && theme.month === i + 1;
      out.push('<li class="' + (isCur ? 'current' : '') + (ev.done ? ' achieved' : '') + '"><span class="m-num">' + (i + 1) + '</span><div><p class="m-theme">' + esc(m.tema) + '</p>' +
        '<label class="m-ev"><input type="checkbox" data-bind="evidence" data-id="' + (i + 1) + '" data-field="done"' + (ev.done ? ' checked' : '') + '><span>' + esc(m.evidencia) + (ev.date ? ' <span class="muted">(em ' + K.shortDate(ev.date) + ')</span>' : '') + '</span></label>' +
        (ev.done ? '<input type="text" class="m-note" data-bind="evidence" data-id="' + (i + 1) + '" data-field="note" value="' + esc(ev.note || '') + '" placeholder="Como demonstrou: link da gravação, música, tom">' : '') +
        '</div></li>');
    });
    out.push('</ol><p class="hint">Pode repetir ou avançar semanas na tela Plano, conforme conseguir aplicar o conteúdo.</p></section>');
    return out.join('');
  }

  /* =========================================================
     EVENTOS
     ========================================================= */
  function findBlock(date, id) {
    return K.planFor(state, date).concat(K.extrasFor(state, date)).filter(function (b) { return b.id === id; })[0];
  }
  function currentDate() { var r = route(); return r.name === 'dia' && K.isDate(r.arg) ? r.arg : today(); }

  view.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el || el.tagName === 'SELECT' || el.tagName === 'INPUT') return;
    var act = el.getAttribute('data-act'), id = el.getAttribute('data-id'), date = el.getAttribute('data-date');
    try {
      switch (act) {
        case 'tick': case 'start':
          ui.completing = ui.completing === id && act === 'tick' ? null : id; ui.open[id] = true; render();
          var row = document.getElementById('b-' + id);
          if (row && act === 'start') row.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
          break;
        case 'expand': ui.open[id] = !ui.open[id]; render(); break;
        case 'cancel': ui.completing = null; ui.editingLog = null; render(); break;
        case 'undo': K.removeLog(state, el.getAttribute('data-log')); ui.completing = null; ui.editingLog = null; commit('Registro desfeito.'); break;
        case 'edit-log': ui.editingLog = ui.editingLog === id ? null : id; render(); break;
        case 'reschedule': {
          var b = K.planFor(state, date).filter(function (x) { return x.id === id; })[0];
          K.reschedule(state, date, b, today()); commit('Trazido para hoje: ' + b.title + '.'); break;
        }
        case 'dismiss': K.dismiss(state, date, id); commit('Dispensado.'); break;
        case 'remove-extra': K.removeExtra(state, date, id); commit('Tirado de hoje.'); break;
        case 'cancel-confirm': ui.confirm = null; render(); break;
        case 'login':
          FB.signIn().catch(function (err) { toast(err && err.message ? err.message : 'Não foi possível entrar.'); });
          break;
        case 'logout':
          if (ui.confirm === 'logout') { ui.confirm = null; FB.signOut(); toast('Você saiu da conta. Seus dados continuam salvos nela.'); }
          else { ui.confirm = 'logout'; render(); }
          break;
        case 'upload-local': uploadLocal(); break;
        case 'discard-local': {
          var lo0 = localOnly();
          if (lo0) retireLocal(lo0.local);
          render(); toast('Esses registros ficaram de fora. Uma cópia ficou guardada neste navegador.');
          break;
        }
        case 'answer': ui.showAnswer = true; render(); break;
        case 'new-question': ui.question = T.reviewQuestion(); ui.showAnswer = false; render(); break;
        case 'summary': ui.summary = { monday: date, result: K.weeklySummary(state, date, today()) }; render(); break;
        case 'copy-summary': copy(ui.summary.result.text); break;
        case 'download-summary': download('compasso-resumo-' + date + '.md', ui.summary.result.text, 'text/markdown'); break;
        case 'filter': ui.ideaFilter = id; render(); break;
        case 'delete-idea':
          if (ui.confirm === 'idea:' + id) { ui.confirm = null; K.removeIdea(state, id); save(); go('caderno'); toast('Ideia apagada.'); }
          else { ui.confirm = 'idea:' + id; render(); }
          break;
        case 'level':
          K.setLevel(state, +id, today()); commit('Sessões de ' + id + ' minutos a partir de hoje.'); break;
        case 'keyboard-on': case 'keyboard-off': {
          var kd = document.getElementById('kb-date').value;
          if (!K.isDate(kd) || kd < today()) { toast('Escolha hoje ou uma data futura.'); break; }
          K.setKeyboard(state, act === 'keyboard-on', kd);
          commit(act === 'keyboard-on' ? 'Teclado entra na grade em ' + K.shortDate(kd) + '.' : 'Teclado sai da grade em ' + K.shortDate(kd) + '.'); break;
        }
        case 'repeat-week': K.repeatWeek(state, date); commit('A próxima semana repete este tema.'); break;
        case 'plan-day': ui.planDay = +id; ui.draft = null; render(); break;
        case 'edit-day': ui.draft = { day: +id, blocks: K.planFor(state, date) }; ui.draftFrom = date; render(); break;
        case 'draft-add': syncDraft(); ui.draft.blocks.push({ id: K.uid('bloco'), slot: 'casa', instrument: 'violao', area: 'tecnica', minutes: 10, title: 'Novo exercício', how: '', tags: [] }); render(); break;
        case 'draft-remove': syncDraft(); ui.draft.blocks.splice(+id, 1); render(); break;
        case 'draft-up': syncDraft(); var bl = ui.draft.blocks; bl.splice(+id - 1, 0, bl.splice(+id, 1)[0]); render(); break;
        case 'draft-cancel': ui.draft = null; render(); break;
        case 'draft-save': {
          syncDraft();
          var from = document.getElementById('draft-from').value;
          if (!K.isDate(from) || from < today()) { toast('Escolha hoje ou uma data futura.'); break; }
          K.saveDay(state, ui.draft.day, ui.draft.blocks, from);
          ui.draft = null; commit('Plano salvo a partir de ' + K.shortDate(from) + '.'); break;
        }
        case 'export': exportNow('compasso-backup-'); toast('Cópia de segurança baixada.'); break;
        case 'import-confirm':
          exportNow('compasso-antes-de-restaurar-');
          state = ui.importPreview.state; ui.importPreview = null; commit('Dados restaurados.'); break;
        case 'import-cancel': ui.importPreview = null; render(); break;
        case 'delete-checkpoint':
          if (ui.confirm === 'check:' + id) { ui.confirm = null; state.checkpoints = state.checkpoints.filter(function (c) { return c.id !== id; }); commit('Checkpoint apagado.'); }
          else { ui.confirm = 'check:' + id; render(); }
          break;
      }
    } catch (err) { toast(err.message); }
  });

  function syncDraft() {
    view.querySelectorAll('[data-draft]').forEach(function (inp) {
      var b = ui.draft.blocks[+inp.getAttribute('data-draft')];
      if (!b) return;
      var f = inp.getAttribute('data-field');
      if (f === 'how' && inp.value !== (b.how || '')) b.ownHow = true;   /* texto seu substitui o passo a passo */
      b[f] = f === 'minutes' ? Math.max(1, +inp.value || 1) : inp.value;
    });
  }
  function exportNow(prefix) {
    var d = new Date();
    var stamp = K.iso(d) + '-' + String(d.getHours()).padStart(2, '0') + String(d.getMinutes()).padStart(2, '0');
    return download(prefix + stamp + '.json', JSON.stringify(K.exportData(state), null, 2), 'application/json');
  }

  view.addEventListener('submit', function (e) {
    var form = e.target, kind = form.getAttribute('data-form');
    if (!kind) return;
    e.preventDefault();
    var fd = new FormData(form);
    try {
      if (kind === 'complete') {
        var date = form.getAttribute('data-date'), id = form.getAttribute('data-id');
        var b = findBlock(date, id);
        var m = fd.get('minutes');
        if (m === '' || m === null) { toast('Informe os minutos.'); return; }
        var existed = K.logsFor(state, date).some(function (l) { return l.blockId === id; });
        K.completeBlock(state, date, b, m, { place: fd.get('place'), note: String(fd.get('note') || ''), source: form.getAttribute('data-extra') ? 'reagendado' : 'plano' }, today());
        ui.completing = null; ui.open[id] = false;
        commit(existed ? 'Correção salva.' : 'Registrado: ' + m + ' min.');
      } else if (kind === 'edit-free') {
        K.updateLog(state, form.getAttribute('data-id'), { minutes: fd.get('minutes'), note: String(fd.get('note') || '') }, today());
        ui.editingLog = null; commit('Correção salva.');
      } else if (kind === 'free') {
        var tag = fd.get('tag');
        K.addFreeLog(state, form.getAttribute('data-date'), {
          title: fd.get('title'), instrument: fd.get('instrument'), area: fd.get('area'), minutes: fd.get('minutes'),
          place: fd.get('place'), note: fd.get('note'), tags: tag ? [tag] : []
        }, today());
        commit('Prática registrada.');
      } else if (kind === 'idea') {
        var text = String(fd.get('notes') || '').trim();
        if (!text) { toast('Escreva algo antes de guardar.'); return; }
        var idea = K.addIdea(state, { notes: text }, form.getAttribute('data-date'));
        save();
        if (form.getAttribute('data-open')) { toast('Ideia guardada.'); render(); }
        else { toast('Ideia guardada no Caderno.'); render(); }
        void idea;
      } else if (kind === 'rep') {
        var title = String(fd.get('title') || '').trim();
        if (!title) return;
        state.repertoire.push({ id: K.uid('rep'), title: title, author: String(fd.get('author') || ''), focus: String(fd.get('focus') || ''), inFocus: false, status: 'a começar', notes: '' });
        commit('Música adicionada.');
      } else if (kind === 'checkpoint') {
        var cdate = fd.get('date');
        if (!K.isDate(cdate) || cdate > today()) { toast('Escolha uma data até hoje.'); return; }
        state.checkpoints.push({
          id: K.uid('check'), date: cdate, reading: String(fd.get('reading') || ''), exercise: String(fd.get('exercise') || ''),
          bpm: String(fd.get('bpm') || ''), recording: String(fd.get('recording') || ''), ear: String(fd.get('ear') || ''), idea: String(fd.get('idea') || '')
        });
        state.checkpoints.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
        commit('Checkpoint salvo.');
      }
    } catch (err) { toast(err.message); }
  });

  /* Campos que salvam enquanto você escreve, sem redesenhar a tela (o cursor não pula). */
  var saveTimer;
  function saveSoon() { clearTimeout(saveTimer); saveTimer = setTimeout(save, 300); }
  view.addEventListener('input', function (e) {
    var el = e.target, bind = el.getAttribute('data-bind');
    if (el.hasAttribute('data-draft')) {
      if (el.getAttribute('data-field') === 'minutes') {
        var total = 0; view.querySelectorAll('[data-draft][data-field="minutes"]').forEach(function (i) { total += +i.value || 0; });
        var tEl = document.getElementById('draft-total'); if (tEl) tEl.textContent = total + ' min';
      }
      return;
    }
    if (!bind) return;
    var field = el.getAttribute('data-field'), date = el.getAttribute('data-date'), id = el.getAttribute('data-id');
    var value = el.type === 'checkbox' ? el.checked : el.value;
    if (bind === 'day') { (state.dayNotes[date] = state.dayNotes[date] || {})[field] = value; saveSoon(); }
    else if (bind === 'week') { (state.weekNotes[date] = state.weekNotes[date] || {})[field] = value; saveSoon(); }
    else if (bind === 'idea') { K.updateIdea(state, id, (function () { var p = {}; p[field] = value; return p; })()); saveSoon(); }
    else if (bind === 'rep') {
      var r = state.repertoire.filter(function (x) { return x.id === id; })[0];
      if (r) { r[field] = value; saveSoon(); }
      if (field === 'inFocus' && value) {
        var n = state.repertoire.filter(function (x) { return x.inFocus; }).length;
        if (n > 2) toast('Você tem ' + n + ' músicas em foco. A sugestão é aprofundar duas por mês.');
      }
    }
    else if (bind === 'evidence') {
      var ev = state.evidences[id] = state.evidences[id] || {};
      ev[field] = value;
      if (field === 'done') { ev.date = value ? today() : null; save(); render(); }
      else saveSoon();
    }
    else if (bind === 'query') {
      ui.ideaQuery = value;
      var pos = el.selectionStart; render();
      var s = view.querySelector('.search'); if (s) { s.focus(); s.setSelectionRange(pos, pos); }
    }
  });
  view.addEventListener('change', function (e) {
    var el = e.target, act = el.getAttribute('data-act-change');
    if (el.getAttribute('data-bind') === 'idea' && el.tagName === 'SELECT') { save(); return; }
    if (act === 'set-theme') { K.setWeekTheme(state, el.getAttribute('data-date'), +el.value); commit('Tema da semana atualizado.'); }
    else if (act === 'import-file') {
      var file = el.files && el.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        var parsed;
        try { parsed = JSON.parse(reader.result); } catch (err) { ui.importPreview = { ok: false, errors: ['O arquivo não é um JSON válido.'] }; render(); return; }
        ui.importPreview = K.validateImport(parsed); render();
      };
      reader.readAsText(file);
    }
  });
  /* Salva pendências ao sair ou trocar de aba. */
  window.addEventListener('pagehide', save);
  var shownDay = today();
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { save(); return; }
    if (today() !== shownDay) { shownDay = today(); render(); }  /* o app ficou aberto e virou o dia */
  });
  /* Outra aba alterou os dados: recarrega para não sobrescrever. */
  window.addEventListener('storage', function (e) {
    if (mode === 'local' && e.key === KEY && e.newValue) { try { state = K.migrate(JSON.parse(e.newValue)); renderSafe(); } catch (err) { /* ignora */ } }
  });

  render();
  boot();
})();
