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
    var drillIds = {};
    state.drills.forEach(function (a) { drillIds[a.id] = 1; });
    var drills = (local.drills || []).filter(function (a) { return !drillIds[a.id]; });
    return (logs.length || ideas.length || drills.length) ? { local: local, logs: logs, ideas: ideas, drills: drills } : null;
  }
  function uploadLocal() {
    var lo = localOnly();
    if (!lo) return;
    lo.logs.forEach(function (l) { state.logs.push(l); });
    lo.ideas.forEach(function (x) { state.ideas.push(x); });
    lo.drills.forEach(function (a) { state.drills.push(a); });
    /* progresso da trilha feito antes do login: soma unidades concluídas e páginas corrigidas */
    var lt = lo.local.theory || {};
    Object.keys(lt.units || {}).forEach(function (id) { if (!state.theory.units[id]) state.theory.units[id] = lt.units[id]; });
    Object.keys(lt.pageFixes || {}).forEach(function (k) { if (!state.theory.pageFixes[k]) state.theory.pageFixes[k] = lt.pageFixes[k]; });
    ['altura', 'ritmo'].forEach(function (tr) { if (K.isDone(state, state.theory.current[tr])) state.theory.current[tr] = K.nextUnit(state, tr, state.theory.current[tr]); });
    ['dayNotes', 'weekNotes'].forEach(function (k) {
      Object.keys(lo.local[k] || {}).forEach(function (d) { if (!state[k][d]) state[k][d] = lo.local[k][d]; });
    });
    retireLocal(lo.local);
    commit('Enviado para a sua conta: ' + lo.logs.length + ' registros, ' + lo.ideas.length + ' ideias e ' + lo.drills.length + ' treinos.');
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
      return '<section class="banner"><p>Este aparelho tem <strong>' + lo.logs.length + ' registros, ' + lo.ideas.length + ' ideias e ' + lo.drills.length + ' treinos</strong> feitos antes de você entrar na conta.</p>' +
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
  function copy(text, msg, targetId) {
    msg = msg || 'Resumo copiado.';
    function fallback() {
      var ta = document.getElementById(targetId || 'summary-text');
      if (!ta) return;
      ta.select();
      try { if (document.execCommand('copy')) { toast(msg); return; } } catch (e) { /* segue */ }
      toast('Texto selecionado: use Copiar do seu aparelho.');
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(msg); }, fallback);
    } else fallback();
  }

  /* ---------- Roteamento ---------- */
  /* Endereços simples: #hoje, #dia-2026-12-21, #semana-2026-12-21, #caderno, #ideia-…, #plano, #evolucao */
  function route() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    var m = h.match(/^(dia|semana)-(\d{4}-\d{2}-\d{2})$/);
    if (m) return { name: m[1], arg: m[2] };
    if (/^ideia-/.test(h)) return { name: 'caderno', arg: h };
    if (/^treino-/.test(h)) return { name: 'treino', arg: h.slice(7) };
    if (/^aula-/.test(h)) return { name: 'aula', arg: h.slice(5) };
    if (/^resumo-/.test(h)) return { name: 'aula', arg: h.slice(7) };   /* endereço antigo dos resumos */
    var ou = h.match(/^ouvido(?:-([a-z]+))?(?:-([a-z]+))?$/);
    if (ou) return { name: 'ouvido', arg: { cat: ou[1] || null, type: ou[2] || null } };
    return { name: h || 'hoje', arg: null };
  }
  function go(path) { location.hash = '#' + path; }
  /* Celular: o áudio só pode começar dentro de um toque; libera no primeiro toque em qualquer lugar e de novo em cada toque que toca som. */
  var audioUnlocked = false;
  ['touchend', 'click'].forEach(function (ev) {
    document.addEventListener(ev, function (e) {
      var sounding = e.target.closest && e.target.closest('a[href^="#treino-"], [data-act="next-q"], [data-act="hear"], [data-act="restart-session"], [data-act="demo-open"], [data-act="demo-toggle"], [data-act="demo-next"], [data-act="demo-prev"], [data-act="demo-sound"]');
      if (!audioUnlocked || sounding) { audioUnlocked = true; unlockAudio(); }
    }, true);
  });
  window.addEventListener('hashchange', function () {
    ui.completing = null; ui.editingLog = null; ui.summary = null; ui.importPreview = null; ui.confirm = null; ui.fixRef = null; ui.context = null;
    if (route().name !== 'treino') { ui.session = null; stopVoices(); }   /* sair do treino descarta a sessão e para o som */
    demoStop(); ui.demo = null;
    render(); window.scrollTo(0, 0);
  });

  function render() {
    var r = route();
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      var navName = r.name === 'dia' ? 'hoje' : r.name === 'treino' ? (isEarTreino(r.arg) ? 'ouvido' : 'hoje') : r.name === 'aula' ? 'plano' : r.name;
      var active = a.getAttribute('data-nav') === navName;
      if (active) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var html;
    if (r.name === 'dia' && K.isDate(r.arg)) html = viewDay(r.arg);
    else if (r.name === 'semana') html = viewWeek(K.isDate(r.arg) ? K.monday(r.arg) : K.monday(today()));
    else if (r.name === 'caderno') html = r.arg ? viewIdea(r.arg) : viewNotebook();
    else if (r.name === 'plano') html = viewPlan();
    else if (r.name === 'evolucao') html = viewProgress();
    else if (r.name === 'treino') html = viewTreino(r.arg);
    else if (r.name === 'aula') html = viewLesson(r.arg);
    else if (r.name === 'ouvido') html = r.arg.cat === 'trilha' ? viewEar() : r.arg.cat && r.arg.type ? viewEarLevels(r.arg.cat, r.arg.type) : r.arg.cat ? viewEarCategory(r.arg.cat) : viewEarHome();
    else html = viewDay(today());
    view.innerHTML = accountBanner() + html;
    if (r.name === 'treino') setTimeout(autoPlay, 60);
    var auto = view.querySelector('[data-autofocus]');
    if (auto) auto.focus();
  }

  /* =========================================================
     HOJE / DIA
     ========================================================= */
  function viewDay(date) {
    var t = today(), isToday = date === t, future = date > t;
    var s = K.daySummary(state, date, t);
    s.plan = s.plan.map(function (b) { return withTheory(b, date); });
    s.next = withTheory(s.next, date);
    var theme = K.themeFor(state, date);
    var wkU = weekUnitsFor(date);
    var dIdx = K.dow(date);
    var extras = K.extrasFor(state, date);
    var free = s.logs.filter(function (l) { return l.source === 'livre'; });
    var out = [];

    out.push('<header class="page-head day-head hero-panel">');
    out.push('<div class="day-nav">' +
      '<a class="icon-btn" href="#dia-' + K.addDays(date, -1) + '" aria-label="Dia anterior">‹</a>' +
      '<p class="date">' + esc(isToday ? 'Hoje, ' + K.longDate(date).toLowerCase() : K.longDate(date)) + '</p>' +
      '<a class="icon-btn" href="#dia-' + K.addDays(date, 1) + '" aria-label="Próximo dia">›</a>' +
      (isToday ? '' : '<a class="link" href="#hoje">Voltar para hoje</a>') + '</div>');
    out.push('<h1>' + esc(D.DAY_FOCUS[dIdx]) + '</h1>');
    if (theme) {
      out.push('<p class="theme"><span class="key-badge">' + esc(T.pt(T.note(theme.key))) + '</span>Tonalidade da semana: ' + esc(T.keyName(theme.key)) + '.' +
        (wkU.altura ? ' Teoria: ' + esc(wkU.altura.title) + '.' : '') + '</p>');
    }
    out.push(staffHero(s, future));
    out.push('</header>');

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
    if (b.theory) return { revisao: 'Revisão espaçada no app, com 15 questões.', 'revisao-ouvido': 'Revisão de percepção no app, com fone.', ouvido: 'Treino de ouvido no app, com fone.' }[b.theory.track] || 'Unidade da semana, com leitura no livro e treino no app.';
    var gd = GD.guideFor(b, K.themeFor(state, date));
    return gd ? gd.goal : firstSentence(b.how);
  }

  /* =========================================================
     TRILHA TEÓRICA
     ========================================================= */
  var BK = C.books, DR = C.drills, LS = C.lessons, FG = C.figures;
  /* Unidades da semana; se a semana foi fixada agora, salva. */
  function weekUnitsFor(date) {
    var before = JSON.stringify(state.theory.weeks);
    var w = K.weekUnits(state, date, today());
    if (JSON.stringify(state.theory.weeks) !== before) saveSoon();
    return w;
  }
  function theoryOf(block, date) {
    var role = GD.THEORY_ROLE[block.id];
    if (!role || block.ownHow) return null;
    var w = weekUnitsFor(date);
    if (role === 'revisao') return (w.altura || w.ritmo) ? { role: role, track: 'revisao', unit: w.altura || w.ritmo } : null;
    if (role === 'ouvido-revisao') return w.ouvido ? { role: role, track: 'revisao-ouvido', unit: w.ouvido } : null;
    var track = role.split('-')[0];
    return w[track] ? { role: role, track: track, unit: w[track] } : null;
  }
  /* O bloco de teoria da grade recebe o título e o roteiro da unidade da semana. */
  function withTheory(block, date) {
    if (!block) return block;
    var th = theoryOf(block, date);
    if (!th) return block;
    var b = K.clone(block);
    b.title = { altura: 'Teoria: ', ritmo: 'Ritmo: ', ouvido: 'Ouvido: ' }[th.track] ? { altura: 'Teoria: ', ritmo: 'Ritmo: ', ouvido: 'Ouvido: ' }[th.track] + th.unit.title
      : th.track === 'revisao-ouvido' ? 'Revisão de percepção' : 'Revisão de teoria';
    b.theory = th;
    return b;
  }
  function lastAttempt(unitId, kind) {
    for (var i = state.drills.length - 1; i >= 0; i--) {
      var a = state.drills[i];
      if ((!unitId || a.unitId === unitId) && (!kind || a.kind === kind)) return a;
    }
    return null;
  }
  function fmtMs(ms) { var s = Math.round(ms / 1000); return Math.floor(s / 60) + 'min' + String(s % 60).padStart(2, '0'); }
  function refsHtml(unit) {
    return '<ul class="book-refs">' + unit.refs.map(function (r) {
      var key = BK.refKey(r);
      var fixing = ui.fixRef === key;
      return '<li><span class="ref-main">' + esc(BK.refLabel(r, state.theory.pageFixes)) + (r.main ? '' : ' <span class="muted">(complementar)</span>') + '</span>' +
        '<span class="muted small">' + esc(BK.refTitle(r)) + '</span>' +
        (fixing
          ? '<form class="inline-form page-fix" data-form="page-fix" data-key="' + esc(key) + '"><label><span>Páginas na sua edição</span><input name="pages" value="' + esc(state.theory.pageFixes[key] || BK.pagesFor(r)) + '" placeholder="ex.: 71–74" data-autofocus></label><button class="btn small" type="submit">Salvar</button><button class="btn small ghost" type="button" data-act="fix-ref" data-id="">Cancelar</button></form>'
          : '<button class="link small" data-act="fix-ref" data-id="' + esc(key) + '">' + (r.src === 'guest' ? 'anotar a página' : 'corrigir a página') + '</button>') +
        '</li>';
    }).join('') + '</ul>';
  }
  function summaryLink(u, small) {
    if (!LS.forUnit(u.id)) return '';
    return small ? '<a class="link small" href="#aula-' + esc(u.id) + '">Ler a aula</a>'
      : '<a class="btn small primary lesson-btn" href="#aula-' + esc(u.id) + '">Ler a aula</a>';
  }
  var TRACK_LABEL = { altura: 'Teoria e harmonia', ritmo: 'Ritmo', ouvido: 'Percepção', consulta: 'Leitura de consulta' };
  /* Figura da aula: pauta, braço e teclado reaproveitam os desenhos do app; o resto vem de C.figures. */
  function figureHtml(f) {
    var body = '';
    if (f.type === 'staff') {
      var ns = f.notes.map(FG.parseNote);
      body = staffSvg({ clef: f.clef, notes: ns, stack: !!f.chord, labels: f.labels });
    } else if (f.type === 'fretboard') {
      body = DMO.draw({ frames: [{ kind: 'fretboard', inst: f.inst, dots: f.dots.map(function (d) { return { string: d.string, fret: d.fret, label: d.label || '', state: 'on' }; }) }] }, 0, { hands: false });
    } else if (f.type === 'keyboard') {
      body = DMO.draw({ frames: [{ kind: 'keyboard', keys: f.notes.map(function (n, i) { return { midi: FG.parseNote(n).midi, label: f.labels ? f.labels[i] : '', state: 'on' }; }) }] }, 0, { hands: false });
    } else body = FG.render(f);
    return '<figure class="lesson-fig fig-' + esc(f.type) + '">' + body + '<figcaption>' + esc(f.caption) + '</figcaption></figure>';
  }
  var TRACK_LABEL = { altura: 'Teoria e harmonia', ritmo: 'Ritmo', ouvido: 'Percepção', consulta: 'Leitura de consulta' };
  /* Aula da unidade: texto original do Compasso; o livro fica como referência para aprofundar. */
  function viewLesson(id) {
    var u = BK.unitById(id), L = u && LS.forUnit(id);
    if (!u || !L) return '<header class="page-head"><h1>Aula não encontrada</h1></header><p><a class="link" href="#plano">Ver a trilha no Plano</a></p>';
    var h = '<header class="page-head lesson-head"><p class="date"><a class="link" href="#plano">Trilha de teoria</a></p><h1>' + esc(u.title) + '</h1>' +
      '<p class="muted">' + esc(TRACK_LABEL[u.track] || '') + ' ' + unitChip(u.id) + '</p></header>';
    h += '<article class="slot lesson"><p class="lesson-intro">' + esc(L.intro) + '</p>';
    if (L.sections.length > 3) h += '<nav class="lesson-toc" aria-label="Nesta aula"><ol>' + L.sections.map(function (s, i) { return '<li><a class="link" href="#aula-' + esc(id) + '" data-act="lesson-jump" data-id="sec-' + i + '">' + esc(s.title) + '</a></li>'; }).join('') + '</ol></nav>';
    L.sections.forEach(function (s, i) {
      h += '<section class="lesson-sec" id="sec-' + i + '"><h2>' + esc(s.title) + '</h2>' + (s.body || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
        (s.figure ? figureHtml(s.figure) : '') + '</section>';
    });
    h += '<section class="lesson-sec"><h2>O essencial</h2><ul class="sum-points">' + L.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' +
      '<p class="check"><strong>No instrumento.</strong> ' + esc(L.example) + '</p>' +
      (u.apply ? '<p class="check"><strong>Para praticar.</strong> ' + esc(u.apply) + '</p>' : '') + '</section>' +
      (u.refs.length ? '<section class="lesson-sec"><h2>Para aprofundar no livro</h2>' + refsHtml(u) + '</section>' : '') +
      (u.skills.length ? '<div class="actions"><a class="btn primary" href="#treino-treino-' + esc(u.id) + '">Treinar esta unidade</a></div>' : '') +
      '<p class="hint">Aula escrita para o Compasso com teoria musical de domínio comum. Os exemplos e exercícios do livro continuam sendo a leitura principal.</p></article>';
    return h;
  }
  function theoryGuideHtml(b, date) {
    var th = b.theory, u = th.unit, isToday = date === today();
    if (th.track === 'revisao' || th.track === 'revisao-ouvido') {
      var earRev = th.track === 'revisao-ouvido';
      var lr = lastAttempt(null, earRev ? 'revisao-ouvido' : 'revisao');
      return '<div class="guide"><p class="goal">' + (earRev ? 'Revisão de percepção, com fone: ' : 'Revisão espaçada: ') + '15 questões, 5 da unidade da semana e 10 das unidades anteriores, com mais peso no que você tem errado.</p>' +
        (lr ? '<p class="muted small">Última revisão: ' + lr.right + ' de ' + lr.total + ', em ' + K.shortDate(lr.date) + '.</p>' : '') +
        '<div class="actions"><a class="btn primary" href="#treino-' + (earRev ? 'revisao-ouvido' : 'revisao') + '">Começar a revisão</a></div></div>';
    }
    var mains = u.refs.filter(function (r) { return r.main; }).map(function (r) { return BK.refLabel(r, state.theory.pageFixes); });
    var comps = u.refs.filter(function (r) { return !r.main; }).map(function (r) { return BK.refLabel(r, state.theory.pageFixes); });
    var LER = 'Leia ' + mains.join(' e ') + ', com o instrumento ao lado para tocar os exemplos.';
    var LIVRO = (u.bookExercises || 'Releia o trecho principal e toque os exemplos.') + (comps.length ? ' Leitura complementar: ' + comps.join('; ') + '.' : '');
    var TREINO = 'Treine no app: 12 questões com correção na hora. Repita até errar pouco.';
    var PROVA = 'Faça a prova da unidade: 15 questões. Com 14 acertos ou mais (90%), a unidade está dominada e a próxima entra na semana seguinte.';
    var FONE = 'Ponha o fone. Cada questão toca sozinha; use “Ouvir de novo” quantas vezes precisar.';
    var steps = { 'altura-ler': [[8, LER], [7, TREINO]], 'altura-livro': [[8, LIVRO], [7, TREINO]], 'altura-prova': [[6, TREINO], [9, PROVA]],
      'ritmo-ler': [[8, LER], [7, TREINO]], 'ritmo-livro': [[7, LIVRO], [8, PROVA]],
      'ouvido-treino': [[1, FONE], [9, 'Treine no app: 12 questões de ouvido. Antes de responder, imagine o som na cabeça.']],
      'ouvido-prova': [[3, 'Aqueça com um treino curto.'], [7, 'Faça a prova de percepção: 15 questões. Com 14 acertos, a unidade está dominada e a próxima entra na semana seguinte.']] }[th.role];
    var mins = GD.distribute(steps.map(function (x) { return x[0]; }), Math.max(steps.length, b.minutes));
    var st = state.theory.units[u.id];
    var la = lastAttempt(u.id);
    var cur = state.theory.current[th.track];
    var h = '<div class="guide"><p class="goal goal-unit"><span>Unidade da semana: <strong>' + esc(u.title) + '</strong>.</span>' + summaryLink(u) + '</p>' + (u.refs.length ? (th.track === 'ouvido' ? '<p class="muted small">Para entender o que você está ouvindo:</p>' : '') + refsHtml(u) : '') +
      '<ol class="steps">' + steps.map(function (s, i) { return '<li><span class="st-min">' + mins[i] + ' min</span><span>' + esc(s[1]) + '</span></li>'; }).join('') + '</ol>' +
      (u.apply ? '<p class="check"><strong>No instrumento.</strong> ' + esc(u.apply) + '</p>' : '') +
      (la ? '<p class="muted small">Último ' + (la.kind === 'prova' ? 'resultado na prova' : 'treino') + ': ' + la.right + ' de ' + la.total + ', em ' + fmtMs(la.ms) + '.</p>' : '');
    if (st && st.status === 'dominada') {
      h += '<p class="mastered">Unidade dominada em ' + K.shortDate(st.date) + '.</p>';
      if (isToday && cur && cur !== u.id) h += '<div class="actions"><button class="btn primary" data-act="start-next" data-id="' + th.track + '">Começar agora: ' + esc(BK.unitById(cur).title) + '</button></div>';
    }
    var provaDay = th.role === 'altura-prova' || th.role === 'ritmo-livro' || th.role === 'ouvido-prova';
    h += '<div class="actions"><a class="btn' + (provaDay ? '' : ' primary') + '" href="#treino-treino-' + esc(u.id) + '">Treinar</a>' +
      '<a class="btn' + (provaDay ? ' primary' : '') + '" href="#treino-prova-' + esc(u.id) + '">Fazer a prova</a></div>';
    return h + '</div>';
  }

  /* =========================================================
     ABA OUVIDO
     ========================================================= */
  function isEarTreino(arg) {
    var p = parseTreino(arg);
    if (!p) return false;
    if (p.kind === 'livre' || p.kind === 'revisao-ouvido' || p.kind === 'nivel' || p.kind === 'custom') return true;
    var u = p.unitId ? BK.unitById(p.unitId) : null;
    return !!(u && u.track === 'ouvido');
  }
  /* Ao terminar o treino do dia, o bloco de percepção de hoje fica concluído com o tempo real. */
  function autoMarkEar(se) {
    var t = today(), blk = K.earBlockFor(state, t, se.kind, se.unitId);
    if (!blk) return;
    var b = withTheory(blk, t), mins = Math.max(1, Math.round(se.result.attempt.ms / 60000));
    var prev = K.logsFor(state, t).filter(function (l) { return l.blockId === blk.id; })[0];
    try {
      K.completeBlock(state, t, b, (prev ? prev.minutes : 0) + mins, { note: prev ? prev.note : 'Treino no Ouvido' }, t);
      se.logged = true;
      se.autoLogged = { title: b.title, mins: (prev ? prev.minutes : 0) + mins };
      save();
    } catch (e) { /* data inválida: segue sem marcar */ }
  }
  function earAccuracy(att) {
    var r = 0, n = 0;
    att.forEach(function (a) { Object.keys(a.skills || {}).forEach(function (k) { if (/^ouvido-/.test(k)) { r += a.skills[k].right; n += a.skills[k].total; } }); });
    return n ? Math.round(100 * r / n) : null;
  }
  function earBackLink(se) {
    if (se && se.level && /^custom-/.test(se.level)) return '#ouvido-intervalos-identificacao';
    if (se && se.level) { var lv = C.ear.levelById(se.level); if (lv) return '#ouvido-' + lv.cat + '-' + lv.type; }
    if (se && se.kind === 'livre') return '#ouvido';
    return '#ouvido-trilha';
  }
  var EAR_ICON = {
    int: '<path d="M7 17V7l10-2v10"/><circle cx="5" cy="17" r="2.2"/><circle cx="15" cy="15" r="2.2"/>',
    chord: '<circle cx="12" cy="7" r="2.3"/><circle cx="12" cy="12" r="2.3"/><circle cx="12" cy="17" r="2.3"/><path d="M14.3 17V5"/>',
    scale: '<circle cx="5" cy="18" r="1.8"/><circle cx="9" cy="15" r="1.8"/><circle cx="13" cy="12" r="1.8"/><circle cx="17" cy="9" r="1.8"/><circle cx="20" cy="6" r="1.5"/>',
    harm: '<path d="M4 18h16M6 18V9M12 18V5M18 18v-7"/>',
    mel: '<path d="M3 15c3-6 5-6 8 0s5 6 10-4"/>',
    cmp: '<path d="M8 6l6 6-6 6"/><path d="M14 6l6 6-6 6" opacity=".45"/>',
    id: '<path d="M9 17V6l8-2v11"/><circle cx="7" cy="17" r="2.3"/><circle cx="15" cy="15" r="2.3"/>',
    read: '<path d="M3 7h18M3 11h18M3 15h18M3 19h18"/><circle cx="10" cy="15" r="2.4"/><circle cx="15" cy="11" r="2.4"/>',
    inv: '<path d="M7 4v16M7 4l-3 3M7 4l3 3M17 20V4M17 20l-3-3M17 20l3-3"/>',
    deg: '<path d="M4 18l4-8 4 5 4-9 4 6"/>',
    prog: '<rect x="3" y="7" width="4" height="10" rx="1"/><rect x="10" y="5" width="4" height="12" rx="1"/><rect x="17" y="9" width="4" height="8" rx="1"/>',
    cont: '<path d="M3 15c3-6 5-6 8 0s5 6 10-4"/>',
    dict: '<path d="M3 6h18M3 10h18M3 14h18"/><circle cx="7" cy="14" r="2"/><circle cx="12" cy="10" r="2"/><circle cx="17" cy="14" r="2"/>'
  };
  function earIcon(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (EAR_ICON[k] || EAR_ICON.int) + '</svg>'; }
  function ring(pct, label, small) {
    var R = small ? 20 : 30, c = 2 * Math.PI * R, sz = small ? 50 : 76, mid = sz / 2;
    return '<svg class="ring' + (small ? ' small' : '') + '" viewBox="0 0 ' + sz + ' ' + sz + '" aria-hidden="true">' +
      '<circle class="ring-track" cx="' + mid + '" cy="' + mid + '" r="' + R + '"/>' +
      (pct ? '<circle class="ring-fill" cx="' + mid + '" cy="' + mid + '" r="' + R + '" stroke-dasharray="' + (c * Math.min(100, pct) / 100).toFixed(1) + ' ' + c.toFixed(1) + '" transform="rotate(-90 ' + mid + ' ' + mid + ')"/>' : '') +
      '<text x="' + mid + '" y="' + (mid + (small ? 4.5 : 6)) + '">' + esc(label) + '</text></svg>';
  }
  function earToday() {
    var t = today(), att = state.drills.filter(function (a) { return a.date === t && Object.keys(a.skills || {}).some(function (k) { return /^ouvido-/.test(k); }); });
    return { acc: earAccuracy(att), n: att.length, mins: Math.round(att.reduce(function (s, a) { return s + (a.ms || 0); }, 0) / 60000) };
  }
  function viewEarHome() {
    var t = today(), td = earToday(), w = weekUnitsFor(t), u = w.ouvido || BK.unitById(state.theory.current.ouvido);
    var blk = K.planFor(state, t).map(function (b) { return withTheory(b, t); }).filter(function (b) { return b.theory && /ouvido/.test(b.theory.track); })[0];
    var blkDone = blk && K.logsFor(state, t).some(function (l) { return l.blockId === blk.id && l.minutes > 0; });
    var h = '<header class="page-head hero-panel ear-home"><h1>Ouvido</h1><p class="theme">Treino de percepção, com fone.</p>' +
      '<div class="rings"><div>' + ring(td.acc || 0, td.acc == null ? '–' : td.acc + '%') + '<span>acerto hoje</span></div>' +
      '<div>' + ring(Math.min(100, td.n * 20), String(td.n)) + '<span>exercícios</span></div>' +
      '<div>' + ring(Math.min(100, td.mins * 10), String(td.mins)) + '<span>minutos</span></div></div></header>';
    h += '<a class="ear-row guided" href="#ouvido-trilha"><span class="ear-ico">' + earIcon('deg') + '</span><span class="ear-row-text"><strong>Trilha guiada</strong>' +
      '<span class="muted small">' + esc(u.title) + (blk ? (blkDone ? '. Bloco de hoje concluído.' : '. Treino de hoje a fazer.') : '') + '</span></span><span class="chev">›</span></a>';
    h += '<h2 class="ear-h2">Exercícios</h2><div class="ear-list">';
    C.ear.HUB.forEach(function (cat) {
      var all = [], done = 0;
      cat.types.forEach(function (tp) { tp.levels.forEach(function (lv) { all.push(lv); var b = K.levelBest(state, lv.id); if (b != null && b >= 90) done++; }); });
      h += '<a class="ear-row" href="#ouvido-' + cat.id + '"><span class="ear-ico">' + earIcon(cat.icon) + '</span><span class="ear-row-text"><strong>' + esc(cat.label) + '</strong>' +
        '<span class="muted small">' + done + ' de ' + all.length + ' níveis com 90% ou mais</span></span><span class="chev">›</span></a>';
    });
    return h + '</div>';
  }
  function viewEarCategory(catId) {
    var cat = C.ear.HUB.filter(function (c) { return c.id === catId; })[0];
    if (!cat) return '<p><a class="link" href="#ouvido">‹ Ouvido</a></p>';
    var h = '<header class="page-head"><a class="link" href="#ouvido">‹ Ouvido</a><h1>' + esc(cat.label) + '</h1></header><div class="ear-grid">';
    cat.types.forEach(function (tp) {
      var bests = tp.levels.map(function (lv) { return K.levelBest(state, lv.id); }).filter(function (b) { return b != null; });
      h += '<a class="ear-tile" href="#ouvido-' + cat.id + '-' + tp.id + '"><span class="ear-circle">' + earIcon(tp.icon) + '</span><strong>' + esc(tp.label) + '</strong>' +
        '<span class="muted small">' + tp.levels.length + ' níve' + (tp.levels.length === 1 ? 'l' : 'is') + (bests.length ? ', ' + bests.length + ' treinado' + (bests.length === 1 ? '' : 's') : '') + '</span></a>';
    });
    return h + '</div>';
  }
  /* Treino personalizado: o usuário escolhe os intervalos e a direção. */
  function customPanel() {
    var cfg = state.earCustom || { intervals: [4, 7, 12], mode: 'up' }, best = K.levelBest(state, 'custom-intervalos');
    var h = '<section class="custom-panel"><div class="custom-head">' + (best == null ? '<span class="lv-empty">' + earIcon('id') + '</span>' : ring(best, String(best), true)) +
      '<div><strong>Seu treino</strong><p class="muted small">Marque pelo menos dois intervalos. A escolha fica salva na sua conta.</p></div></div>' +
      '<p class="custom-label">Intervalos</p><div class="chip-grid">';
    for (var x = 1; x <= 12; x++) {
      var on = cfg.intervals.indexOf(x) >= 0;
      h += '<button class="chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-act="ear-custom-int" data-id="' + x + '">' + esc(C.ear.INT[x]) + '</button>';
    }
    h += '</div><p class="custom-label">Direção</p><div class="chip-grid">';
    ['up', 'down', 'harm', 'mixed'].forEach(function (m) {
      h += '<button class="chip' + (cfg.mode === m ? ' on' : '') + '" aria-pressed="' + (cfg.mode === m) + '" data-act="ear-custom-mode" data-id="' + m + '">' + esc(C.ear.MODE_SUB[m]) + '</button>';
    });
    var ready = cfg.intervals.length >= 2;
    return h + '</div><div class="actions">' + (ready ? '<a class="btn primary" href="#treino-custom-intervalos">Treinar ' + cfg.intervals.length + ' intervalos</a>' : '<span class="muted">Escolha mais um intervalo para treinar.</span>') + '</div></section>';
  }
  function viewEarLevels(catId, typeId) {
    var cat = C.ear.HUB.filter(function (c) { return c.id === catId; })[0];
    var tp = cat && cat.types.filter(function (x) { return x.id === typeId; })[0];
    if (!tp) return '<p><a class="link" href="#ouvido">‹ Ouvido</a></p>';
    var h = '<header class="page-head"><a class="link" href="#ouvido-' + cat.id + '">‹ ' + esc(cat.label) + '</a><h1>' + esc(tp.label) + '</h1>' +
      '<p class="theme">Cada nível tem 12 questões. O anel mostra seu melhor resultado.</p></header>';
    if (tp.custom) {
      var tab = ui.earTab || 'padrao';
      h += '<div class="seg-tabs" role="tablist"><button role="tab" aria-selected="' + (tab === 'padrao') + '" class="' + (tab === 'padrao' ? 'on' : '') + '" data-act="ear-tab" data-id="padrao">Padrão</button>' +
        '<button role="tab" aria-selected="' + (tab === 'personalizado') + '" class="' + (tab === 'personalizado' ? 'on' : '') + '" data-act="ear-tab" data-id="personalizado">Personalizado</button></div>';
      if (tab === 'personalizado') return h + customPanel();
    }
    h += '<ul class="level-list">';
    tp.levels.forEach(function (lv) {
      var b = K.levelBest(state, lv.id);
      h += '<li><a href="#treino-nivel-' + lv.id + '">' + (b == null ? '<span class="lv-empty">' + earIcon('id') + '</span>' : ring(b, String(b), true)) +
        '<span class="lv-text"><strong>' + esc(lv.title) + '</strong><span class="muted">' + esc(lv.sub) + '</span></span></a></li>';
    });
    return h + '</ul>';
  }
  function viewEar() {
    var t = today(), mon = K.monday(t), w = weekUnitsFor(t), u = w.ouvido || BK.unitById(state.theory.current.ouvido);
    var blk = K.planFor(state, t).map(function (b) { return withTheory(b, t); }).filter(function (b) { return b.theory && /ouvido/.test(b.theory.track); })[0];
    var log = blk && K.logsFor(state, t).filter(function (l) { return l.blockId === blk.id; })[0];
    var weekAtt = state.drills.filter(function (a) { return a.date >= mon && a.date <= K.addDays(mon, 6) && Object.keys(a.skills || {}).some(function (k) { return /^ouvido-/.test(k); }); });
    var acc = earAccuracy(weekAtt);
    var list = BK.unitsOf('ouvido'), done = list.filter(function (x) { return K.isDone(state, x.id); }).length;
    var h = '<header class="page-head hero-panel"><a class="link" href="#ouvido">‹ Ouvido</a><h1>Trilha guiada</h1><p class="theme">Unidade da semana: ' + esc(u.title) + '.</p>' +
      '<div class="ear-stats"><div><strong>' + (acc == null ? '–' : acc + '%') + '</strong><span>de acerto nesta semana</span></div>' +
      '<div><strong>' + weekAtt.length + '</strong><span>treino' + (weekAtt.length === 1 ? '' : 's') + ' nesta semana</span></div>' +
      '<div><strong>' + done + ' de ' + list.length + '</strong><span>unidades concluídas</span></div></div></header>';
    /* cartão do dia */
    if (blk) {
      var role = blk.theory.role, link = role === 'ouvido-revisao' ? '#treino-revisao-ouvido' : role === 'ouvido-prova' ? '#treino-prova-' + u.id : '#treino-treino-' + u.id;
      var what = role === 'ouvido-revisao' ? 'Revisão de percepção' : role === 'ouvido-prova' ? 'Prova da unidade' : 'Treino do dia';
      h += '<section class="next ear-today"><div><p class="next-label">Hoje</p><p class="next-title">' + what + '</p>' +
        '<p class="muted">' + (log && log.minutes > 0 ? 'Concluído no Hoje, ' + log.minutes + ' min. Pode treinar de novo à vontade.' : blk.minutes + ' min no plano. Ao terminar, o bloco “' + esc(blk.title) + '” fica concluído no Hoje.') + '</p></div>' +
        '<a class="btn primary" href="' + link + '">' + (log && log.minutes > 0 ? 'Treinar de novo' : 'Começar') + '</a></section>';
    } else {
      h += '<section class="next ear-today"><div><p class="next-label">Hoje</p><p class="next-title">Sem bloco de percepção no plano</p><p class="muted">Treine a unidade da semana ou escolha uma categoria abaixo.</p></div>' +
        '<a class="btn primary" href="#treino-treino-' + esc(u.id) + '">Treinar a unidade</a></section>';
    }
    h += '<div class="actions ear-unit-actions"><a class="btn" href="#treino-treino-' + esc(u.id) + '">Treino da unidade</a><a class="btn" href="#treino-prova-' + esc(u.id) + '">Prova da unidade</a><a class="btn" href="#treino-revisao-ouvido">Revisão</a></div>';
    /* trilha */
    var curIdx = list.map(function (x) { return x.id; }).indexOf(state.theory.current.ouvido);
    h += '<section class="slot"><div class="slot-head"><h2>Trilha de percepção</h2><a class="link small" href="#plano">Ver no Plano</a></div>' +
      '<div class="dist track-bar"><span style="flex:' + done + ';--c:var(--ok)"></span><span style="flex:' + (list.length - done) + ';--c:var(--rule)"></span></div>' +
      '<ol class="unit-list">' + list.slice(Math.max(0, curIdx - 1), curIdx + 3).map(function (x) {
        return '<li class="' + (x.id === state.theory.current.ouvido ? 'is-cur' : '') + '"><div><span class="u-title">' + esc(x.title) + '</span> ' + unitChip(x.id) + '</div>' +
          '<a class="link small" href="#treino-treino-' + esc(x.id) + '">Treinar</a></li>';
      }).join('') + '</ol></section>';
    return h;
  }

  /* ---------- Tela de treino ---------- */
  var KIND_TITLE = { treino: 'Treino', prova: 'Prova da unidade', revisao: 'Revisão de teoria', 'revisao-ouvido': 'Revisão de percepção', nivelamento: 'Teste de nivelamento', livre: 'Treino livre', custom: 'Treino personalizado' };
  function parseTreino(arg) {
    if (arg === 'nivelamento' || arg === 'revisao' || arg === 'revisao-ouvido') return { kind: arg, unitId: null };
    if (arg === 'custom-intervalos') return { kind: 'custom', unitId: null, level: 'custom-intervalos' };
    var nv = String(arg || '').match(/^nivel-(.+)$/);
    if (nv && C.ear.levelById(nv[1])) return { kind: 'nivel', unitId: null, level: nv[1] };
    var lv = String(arg || '').match(/^livre-(.+)$/);
    if (lv && C.ear.CATEGORIES[lv[1]]) return { kind: 'livre', unitId: null, category: lv[1] };
    var m = String(arg || '').match(/^(treino|prova)-(.+)$/);
    if (m && BK.unitById(m[2]) && BK.unitById(m[2]).skills.length) return { kind: m[1], unitId: m[2] };
    return null;
  }
  function staffSvg(sf) {
    var notes = sf.notes || [{ l: sf.l, a: sf.a, oct: sf.oct }];
    var many = notes.length > 1 && !sf.stack;
    var W = many ? 340 : 240, y = function (pos) { return 110 - pos * 7; };
    var gap = many ? Math.min(52, (W - 130) / (notes.length - 1)) : 0;
    var ACC = { '-2': '♭\uFE0E♭\uFE0E', '-1': '♭\uFE0E', '1': '♯\uFE0E', '2': '♯\uFE0E♯\uFE0E' };   /* FE0E: símbolo de texto, não emoji */
    var lines = '';
    for (var i = 0; i < 5; i++) lines += '<line x1="10" x2="' + (W - 10) + '" y1="' + y(i * 2) + '" y2="' + y(i * 2) + '"/>';
    var heads = '';
    notes.forEach(function (n, k) {
      var p = DR.staffPos(sf.clef, n), cx = many ? 112 + k * gap : 150;
      for (var lp = -2; lp >= p; lp -= 2) heads += '<line class="ledger" x1="' + (cx - 17) + '" x2="' + (cx + 17) + '" y1="' + y(lp) + '" y2="' + y(lp) + '"/>';
      for (var hp = 10; hp <= p; hp += 2) heads += '<line class="ledger" x1="' + (cx - 17) + '" x2="' + (cx + 17) + '" y1="' + y(hp) + '" y2="' + y(hp) + '"/>';
      /* em acordes empilhados, acidentes alternam de coluna para não se sobrepor */
      var accX = cx - 14 - (sf.stack ? (notes.filter(function (m, j) { return j < k && m.a; }).length % 2) * 13 : 0);
      if (n.a) heads += '<text class="acc" x="' + accX + '" y="' + (y(p) + 6) + '" text-anchor="end">' + ACC[n.a] + '</text>';
      heads += '<ellipse cx="' + cx + '" cy="' + y(p) + '" rx="8.5" ry="6.2" transform="rotate(-20 ' + cx + ' ' + y(p) + ')"/>';
      var lab = sf.labels && (sf.stack ? (k === 0 ? sf.labels.join(' ') : null) : sf.labels[k]);
      if (lab) heads += '<text class="st-lab" x="' + cx + '" y="146">' + esc(lab) + '</text>';
    });
    var clef = sf.clef === 'sol'
      ? '<text class="clef" x="14" y="' + (y(2) + 16) + '" font-size="66">𝄞</text>'
      : '<text class="clef" x="16" y="' + (y(6) + 13) + '" font-size="44">𝄢</text>';
    return '<svg class="staff-svg' + (many ? ' wide' : '') + '" viewBox="0 0 ' + W + ' ' + (sf.labels ? 156 : 150) + '" role="img" aria-label="' + (notes.length > 1 ? notes.length + ' notas' : 'Nota') + ' na clave de ' + (sf.clef === 'sol' ? 'Sol' : 'Fá') + '">' +
      lines + clef + heads + '</svg>' +
      '<p class="muted small center">Clave de ' + (sf.clef === 'sol' ? 'Sol' : 'Fá') + '</p>';
  }
  function viewTreino(arg) {
    var p = parseTreino(arg);
    if (!p) return '<header class="page-head"><h1>Treino não encontrado</h1></header><p><a class="link" href="#hoje">Voltar para hoje</a></p>';
    var key = location.hash;
    if (!ui.session || ui.session.key !== key) {
      var sess = K.buildSession(state, p.kind, p.kind === 'livre' ? p.category : p.kind === 'nivel' ? p.level : p.kind === 'custom' ? 'intervalos' : p.unitId, today());
      ui.session = { key: key, kind: p.kind, unitId: p.unitId, category: p.category || null, level: p.level || null, questions: sess.questions, i: 0, answers: [], chosen: null, start: Date.now(), result: null, entry: [], played: -1 };
    }
    var se = ui.session, unit = se.unitId ? BK.unitById(se.unitId) : null;
    var lvl = se.level ? C.ear.levelById(se.level) : null;
    var title = lvl ? lvl.title + ' (' + C.ear.subText(lvl.sub) + ')' : KIND_TITLE[se.kind] + (unit ? ': ' + unit.title : se.category ? ': ' + C.ear.CATEGORIES[se.category].label : '');
    var back = earBackLink(se);
    if (se.result) return treinoResult(se, unit, title);
    var q = se.questions[se.i], n = se.questions.length;
    var h = '<header class="page-head hero-panel"><a class="link" href="' + back + '">‹ Sair</a><h1 class="drill-title">' + esc(title) + '</h1>' +
      '<div class="q-progress" aria-label="Questão ' + (se.i + 1) + ' de ' + n + '"><span style="width:' + ((se.i) / n * 100).toFixed(1) + '%"></span></div>' +
      '<p class="muted small">Questão ' + (se.i + 1) + ' de ' + n + (se.kind === 'prova' ? '. Para dominar: 14 acertos.' : '') + '</p></header>';
    h += '<section class="drill">' + (q.staff ? staffSvg(q.staff) : '') +
      (q.audio ? '<div class="hear"><button class="btn hear-btn" data-act="hear"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>Ouvir de novo</button></div>' : '') +
      '<p class="q-prompt">' + esc(q.prompt) + '</p>';
    if (q.input === 'keyboard') return h + keyboardAnswer(se, q, n) + '</section>';
    h += '<div class="q-options">';
    q.options.forEach(function (o, i) {
      var cls = 'q-opt';
      if (se.chosen !== null) {
        if (o === q.answer) cls += ' right';
        else if (i === se.chosen) cls += ' wrong';
      }
      h += '<button class="' + cls + '" data-act="choose" data-id="' + i + '"' + (se.chosen !== null ? ' disabled' : '') + '>' + esc(o) + '</button>';
    });
    h += '</div>';
    if (se.chosen !== null) {
      var okA = se.answers[se.i];
      h += '<div class="q-feedback ' + (okA ? 'ok' : 'no') + '"><p><strong>' + (okA ? 'Certo.' : 'A resposta é ' + esc(q.answer) + '.') + '</strong> ' + esc(q.explain) + '</p>' +
        '<button class="btn primary" data-act="next-q" data-autofocus>' + (se.i < n - 1 ? 'Próxima' : 'Ver resultado') + '</button></div>';
    }
    return h + '</section>';
  }
  /* Ditado: teclado na tela, a resposta é a sequência tocada. */
  var PT12 = ['Dó', 'Dó♯', 'Ré', 'Mi♭', 'Mi', 'Fá', 'Fá♯', 'Sol', 'Lá♭', 'Lá', 'Si♭', 'Si'];
  function keyboardAnswer(se, q, n) {
    var BL = { 1: 1, 3: 1, 6: 1, 8: 1, 10: 1 }, top = q.keyRange[0];
    if (!se.entry.length) se.entry = [q.answerSeq[0]];   /* a primeira nota (a tônica) já vem marcada */
    var lo = q.keyRange[0], hi = q.keyRange[1];
    if (BL[lo % 12]) lo--;   /* o teclado começa e termina em teclas brancas */
    if (BL[hi % 12]) hi++;
    var whites = [], blacks = [];
    for (var m = lo; m <= hi; m++) (BL[m % 12] ? blacks : whites).push(m);
    var scalePcs = T.majorScale(q.key).map(T.pc);
    var full = function (mm) { return C.ear.nameIn(mm, q.key) + (mm >= top + 12 ? ' agudo' : ''); };
    var label = function (mm) { return scalePcs.indexOf(mm % 12) >= 0 ? C.ear.nameIn(mm, q.key) + (mm >= top + 12 ? '′' : '') : ''; };
    var ww = 100 / whites.length, done = se.chosen !== null;
    var h = '<div class="ear-kb' + (done ? ' done' : '') + '" role="group" aria-label="Teclado de resposta">';
    whites.forEach(function (mm, i) {
      h += '<button class="ek-w' + (mm === q.answerSeq[0] ? ' start' : '') + '" style="left:' + (i * ww).toFixed(3) + '%;width:' + ww.toFixed(3) + '%" data-act="key-tap" data-id="' + mm + '"' + (done ? ' disabled' : '') +
        ' aria-label="' + esc(full(mm)) + '"><span>' + esc(label(mm)) + '</span></button>';
    });
    blacks.forEach(function (mm) {
      var left = whites.indexOf(mm - 1);
      h += '<button class="ek-b' + (mm === q.answerSeq[0] ? ' start' : '') + '" style="left:' + ((left + 0.68) * ww).toFixed(3) + '%;width:' + (ww * 0.64).toFixed(3) + '%" data-act="key-tap" data-id="' + mm + '"' + (done ? ' disabled' : '') +
        ' aria-label="' + esc(full(mm)) + '">' + (label(mm) ? '<span>' + esc(label(mm)) + '</span>' : '') + '</button>';
    });
    h += '</div>';
    var names = function (seq) { return seq.map(full).join(', '); };
    h += '<p class="ek-entry" aria-live="polite">Sua resposta: <strong>' + esc(names(se.entry)) + '</strong> <span class="muted">(' + se.entry.length + ' de ' + q.answerSeq.length + ')</span></p>';
    if (!done) return h + '<p class="muted small">A tônica já está marcada. Toque as outras ' + (q.answerSeq.length - 1) + ' notas; ′ indica a oitava de cima.</p>' +
      (se.entry.length > 1 ? '<div class="actions"><button class="btn small" data-act="key-undo">Apagar a última</button></div>' : '');
    var okA = se.answers[se.i];
    return h + '<div class="q-feedback ' + (okA ? 'ok' : 'no') + '"><p><strong>' + (okA ? 'Certo.' : 'A melodia era ' + esc(names(q.answerSeq)) + '.') + '</strong> ' + (okA ? '' : 'Compare nota a nota e ouça de novo.') + '</p>' +
      '<button class="btn primary" data-act="next-q" data-autofocus>' + (se.i < n - 1 ? 'Próxima' : 'Ver resultado') + '</button></div>';
  }
  /* Bloco de teoria de hoje que corresponde ao treino, para somar os minutos. */
  function todaysTheoryBlock(se, unit) {
    var t = today();
    var want = se.kind === 'revisao' ? 'revisao' : se.kind === 'revisao-ouvido' ? 'revisao-ouvido' : se.kind === 'nivelamento' ? 'altura' : (se.kind === 'livre' || se.kind === 'nivel' || se.kind === 'custom') ? 'ouvido' : unit.track;
    return K.planFor(state, t).map(function (b) { return withTheory(b, t); }).filter(function (b) { return b.theory && b.theory.track === want; })[0] || null;
  }
  function treinoResult(se, unit, title) {
    var r = se.result, a = r.attempt;
    var pct = Math.round(100 * r.pct);
    var earBack = isEarTreino(location.hash.replace(/^#treino-/, ''));
    var h = '<header class="page-head hero-panel"><a class="link" href="' + (earBack ? earBackLink(se) : '#hoje') + '">‹ ' + (earBack ? 'Ouvido' : 'Hoje') + '</a><h1 class="drill-title">' + esc(title) + '</h1></header>' +
      '<section class="drill-result"><p class="big"><strong>' + a.right + '</strong><span> de ' + a.total + '</span></p>' +
      '<p class="muted">' + pct + '% de acerto, em ' + fmtMs(a.ms) + '.</p>';
    if (se.kind === 'prova') {
      if (r.mastered) {
        var cur = state.theory.current[unit.track];
        h += '<p class="mastered">Unidade dominada. ' + (cur && cur !== unit.id ? 'A próxima, ' + esc(BK.unitById(cur).title) + ', entra na semana que vem.' : '') + '</p>';
        if (cur && cur !== unit.id) h += '<div class="actions"><button class="btn" data-act="start-next" data-id="' + unit.track + '">Começar a próxima agora</button></div>';
      } else {
        h += '<p class="notice">Faltaram ' + (Math.ceil(0.9 * a.total) - a.right) + ' acertos para os 90%. A unidade continua na próxima semana; treine os tipos com mais erros abaixo.</p>';
      }
    }
    if (se.kind === 'nivelamento') {
      var skip = r.placement.skip;
      if (state.theory.placement && state.theory.placement.applied) h += '<p class="mastered">Nivelamento aplicado.</p>';
      else if (skip.length) {
        h += '<p>Você acertou as duas questões destas unidades. Marque as que quer dispensar:</p><ul class="skip-list">' + skip.map(function (id) {
          return '<li><label><input type="checkbox" data-skip="' + esc(id) + '" checked> ' + esc(BK.unitById(id).title) + '</label></li>';
        }).join('') + '</ul><div class="actions"><button class="btn primary" data-act="apply-placement">Aplicar nivelamento</button></div>';
      } else h += '<p>Nenhuma unidade dispensada: a trilha começa do início, o que é ótimo para firmar a base.</p>';
    }
    var sk = Object.keys(a.skills).filter(DR.skillListed).sort(function (x, y) { return a.skills[x].right / a.skills[x].total - a.skills[y].right / a.skills[y].total; });
    h += '<h2 class="sub">Por tipo de questão</h2><ul class="skill-rows">' + sk.map(function (k) {
      var s = a.skills[k], p2 = Math.round(100 * s.right / s.total);
      return '<li><span>' + esc(DR.SKILLS[k] ? DR.SKILLS[k].label : k) + '</span><span class="skill-bar"><span style="width:' + p2 + '%"></span></span><span class="muted">' + esc(s.right) + '/' + esc(s.total) + '</span></li>';
    }).join('') + '</ul>';
    var mins = Math.max(1, Math.round(a.ms / 60000));
    if (se.autoLogged) {
      h += '<p class="mastered">Concluído no Hoje: “' + esc(se.autoLogged.title) + '”, ' + se.autoLogged.mins + ' min. <a class="link" href="#hoje">Ver ou corrigir</a></p>';
    } else if (!se.logged) {
      var blk = todaysTheoryBlock(se, unit);
      h += '<div class="actions">' + (blk
        ? '<button class="btn primary" data-act="log-drill">Somar ' + mins + ' min ao bloco “' + esc(blk.title) + '” de hoje</button>'
        : '<button class="btn primary" data-act="log-drill">Registrar ' + mins + ' min de ' + (/^(livre|revisao-ouvido|nivel|custom)$/.test(se.kind) ? 'percepção' : 'teoria') + ' hoje</button>') + '</div>';
    } else h += '<p class="muted">Minutos registrados.</p>';
    h += '<div class="actions"><button class="btn" data-act="restart-session">' + (se.kind === 'nivelamento' ? 'Refazer o teste' : 'Treinar de novo') + '</button>' +
      (earBack ? '<a class="btn ghost" href="' + earBackLink(se) + '">Voltar ao Ouvido</a>' : '<a class="btn ghost" href="#hoje">Voltar para hoje</a>') + '</div></section>';
    return h;
  }

  /* =========================================================
     DEMONSTRAÇÕES ANIMADAS
     ========================================================= */
  var DMO = C.demos, demoTimer = null, audio = null;
  var REDUCED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function demoHtml(b, guideKey, date) {
    if (!DMO.BUILDERS[guideKey]) return '';
    var d = ui.demo;
    if (!d || d.blockId !== b.id || d.date !== date) {
      return '<button class="btn demo-open" data-act="demo-open" data-id="' + esc(b.id) + '" data-date="' + date + '" data-guide="' + esc(guideKey) + '">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>Ver demonstração</button>';
    }
    var f = d.demo.frames[d.i];
    return '<div class="demo" id="demo-box"><div class="demo-head"><strong>' + esc(d.demo.title) + '</strong>' +
      '<button class="link small" data-act="demo-close">Fechar</button></div>' +
      '<div class="demo-stage" id="demo-stage">' + DMO.draw(d.demo, d.i, { hands: d.hands }) + '</div>' +
      '<p class="demo-cap" id="demo-cap" aria-live="polite">' + esc(f.caption) + '</p>' +
      '<div class="demo-ctl">' +
      '<button class="btn small" data-act="demo-prev" aria-label="Passo anterior">‹</button>' +
      '<button class="btn primary small demo-play" data-act="demo-toggle" id="demo-toggle">' + (d.playing ? 'Pausar' : 'Tocar') + '</button>' +
      '<button class="btn small" data-act="demo-next" aria-label="Próximo passo">›</button>' +
      '<span class="muted small" id="demo-pos">' + (d.i + 1) + ' de ' + d.demo.frames.length + '</span>' +
      '<span class="demo-tempo"><button class="btn small" data-act="demo-slower" aria-label="Mais devagar">−</button><span id="demo-bpm">' + d.bpm + ' BPM</span>' +
      '<button class="btn small" data-act="demo-faster" aria-label="Mais rápido">+</button></span>' +
      '<button class="btn small ghost" data-act="demo-sound" aria-pressed="' + d.sound + '" id="demo-sound">' + (d.sound ? 'Som ligado' : 'Som desligado') + '</button>' +
      '<button class="btn small ghost" data-act="demo-hands" aria-pressed="' + d.hands + '" id="demo-hands">' + (d.hands ? 'Mãos visíveis' : 'Mãos ocultas') + '</button>' +
      '</div></div>';
  }
  var master = null;
  function audioCtx() {
    if (!audio) {
      var Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return null;
      try { audio = new Ctor(); } catch (e) { return null; }
      /* canal geral: volume moderado e limitador, para acordes não distorcerem */
      var comp = audio.createDynamicsCompressor();
      comp.threshold.value = -14; comp.knee.value = 10; comp.ratio.value = 6; comp.attack.value = 0.004; comp.release.value = 0.2;
      master = audio.createGain(); master.gain.value = 0.7;
      master.connect(comp); comp.connect(audio.destination);
    }
    if (audio.state === 'suspended') audio.resume();
    return audio;
  }
  /* iPhone: com a chave lateral no silencioso, o Web Audio fica mudo. Pedir a sessão de reprodução
     (Safari 17+) e manter um áudio HTML silencioso tocando faz o som sair como num player de mídia. */
  var silentEl = null;
  function silentWavUrl() {
    var n = 4410, b = new DataView(new ArrayBuffer(44 + n * 2)), w = function (o, t) { for (var i = 0; i < t.length; i++) b.setUint8(o + i, t.charCodeAt(i)); };
    w(0, 'RIFF'); b.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
    b.setUint32(24, 44100, true); b.setUint32(28, 88200, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); w(36, 'data'); b.setUint32(40, n * 2, true);
    return URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
  }
  function unlockAudio() {
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    var a = audioCtx();
    if (!a) return;
    try {   /* um quadro mudo tocado dentro do toque destrava o contexto no iOS antigo */
      var src = a.createBufferSource(); src.buffer = a.createBuffer(1, 1, 22050); src.connect(a.destination); src.start(0);
    } catch (e) {}
    if (/iP(hone|ad|od)|Macintosh/.test(navigator.userAgent) && 'ontouchend' in document) {
      try {
        if (!silentEl) { silentEl = document.createElement('audio'); silentEl.src = silentWavUrl(); silentEl.loop = true; silentEl.setAttribute('playsinline', ''); silentEl.preload = 'auto'; }
        if (silentEl.paused) { var pr = silentEl.play(); if (pr && pr.catch) pr.catch(function () {}); }
      } catch (e) {}
    }
  }
  document.addEventListener('visibilitychange', function () {
    if (!silentEl) return;
    if (document.hidden) silentEl.pause();
    else if (audio && audio.state !== 'closed') { var pr = silentEl.play(); if (pr && pr.catch) pr.catch(function () {}); }
  });
  /* ---------- Piano gravado (Salamander Grand Piano, CC BY 3.0) ----------
     17 amostras de Dó2 a Dó6, uma a cada 3 semitons; as notas do meio ajustam a velocidade. */
  var PIANO = {}, pianoLoading = null, voices = [];
  var SAMPLE_NAMES = { 0: 'C', 3: 'Ds', 6: 'Fs', 9: 'A' };
  function loadPiano() {
    if (pianoLoading) return pianoLoading;
    var a = audioCtx();
    if (!a || !window.fetch) return (pianoLoading = Promise.resolve(false));
    var jobs = [];
    for (var m = 36; m <= 84; m += 3) {
      (function (midi) {
        var file = 'audio/piano/' + SAMPLE_NAMES[midi % 12] + (Math.floor(midi / 12) - 1) + '.mp3';
        jobs.push(fetch(file).then(function (r) { if (!r.ok) throw new Error(file); return r.arrayBuffer(); })
          .then(function (buf) { return new Promise(function (res, rej) { a.decodeAudioData(buf, res, rej); }); })
          .then(function (ab) { PIANO[midi] = ab; }));
      })(m);
    }
    pianoLoading = Promise.all(jobs).then(function () { return true; }, function (e) {
      console.warn('Piano indisponível, usando som sintetizado', e);
      pianoLoading = null;   /* tenta de novo na próxima questão */
      return false;
    });
    return pianoLoading;
  }
  function playPiano(midi, when, dur, vol) {
    var a = audioCtx();
    if (!a) return;
    var base = Math.max(36, Math.min(84, Math.round((midi - 36) / 3) * 3 + 36)), buf = PIANO[base];
    if (!buf) { playSound({ midi: midi, dur: dur, kind: 'synth-piano', vol: vol, delay: Math.max(0, when - a.currentTime) }); return; }
    var src = a.createBufferSource(), gn = a.createGain();
    src.buffer = buf; src.playbackRate.value = Math.pow(2, (midi - base) / 12);
    src.connect(gn); gn.connect(master);
    var v = (vol == null ? 0.7 : vol);
    gn.gain.setValueAtTime(v, when);
    gn.gain.setValueAtTime(v, when + dur);
    gn.gain.exponentialRampToValueAtTime(0.0001, when + dur + 0.35);
    src.start(when); src.stop(when + dur + 0.4);
    var voice = { src: src, gn: gn };
    voices.push(voice);
    src.onended = function () { voices = voices.filter(function (x) { return x !== voice; }); };
  }
  /* Para o que está soando com um corte suave (sem estalo). */
  function stopVoices() {
    var a = audio;
    voices.forEach(function (v) {
      try {
        if (a) { v.gn.gain.cancelScheduledValues(a.currentTime); v.gn.gain.setTargetAtTime(0.0001, a.currentTime, 0.015); v.src.stop(a.currentTime + 0.08); }
        else v.src.stop();
      } catch (e) { /* já parou */ }
    });
    voices = [];
  }
  /* Toca os eventos de uma questão de ouvido. */
  function playQuestion(q) {
    if (!q || !q.audio) return;
    loadPiano().then(function () {
      var a = audioCtx();
      if (!a) return;
      stopVoices();
      var t0 = a.currentTime + 0.08;
      q.audio.forEach(function (e) { var v = 0.75 / Math.sqrt(e.notes.length); e.notes.forEach(function (m) { playPiano(m, t0 + e.at, e.dur, v); }); });
    });
  }
  function autoPlay() {
    var se = ui.session;
    if (!se || se.result || route().name !== 'treino') return;
    var q = se.questions[se.i];
    if (q && q.audio && se.played !== se.i && se.chosen === null) { se.played = se.i; playQuestion(q); }
  }

  /* Sintetizador simples: corda dedilhada, piano, flauta e clique de metrônomo. */
  function playSound(sn) {
    if (sn.kind === 'piano' && Object.keys(PIANO).length) { var ac0 = audioCtx(); if (ac0) playPiano(sn.midi, ac0.currentTime + (sn.delay || 0), sn.dur || 0.6, (sn.vol == null ? 0.7 : sn.vol) * 0.35); return; }
    if (sn.kind === 'synth-piano') sn = { midi: sn.midi, dur: sn.dur, kind: 'piano', vol: sn.vol, delay: sn.delay };
    var a = audioCtx();
    if (!a) return;
    var t = a.currentTime + (sn.delay || 0), vol = (sn.vol == null ? 0.7 : sn.vol) * 0.22, dur = sn.dur || 0.6;
    var freq = 440 * Math.pow(2, (sn.midi - 69) / 12);
    var gn = a.createGain(), o = a.createOscillator();
    o.connect(gn); gn.connect(master);
    if (sn.kind === 'click') {
      o.type = 'square'; o.frequency.value = vol > 0.08 ? 1500 : 1000;
      gn.gain.setValueAtTime(vol * 0.6, t); gn.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
      o.start(t); o.stop(t + 0.05); return;
    }
    if (sn.kind === 'flute') {
      o.type = 'sine'; o.frequency.value = freq;
      var lfo = a.createOscillator(), lg = a.createGain();
      lfo.frequency.value = 5; lg.gain.value = freq * 0.006; lfo.connect(lg); lg.connect(o.frequency); lfo.start(t); lfo.stop(t + dur + 0.2);
      gn.gain.setValueAtTime(0.0001, t); gn.gain.linearRampToValueAtTime(vol, t + 0.09);
      gn.gain.setValueAtTime(vol, t + dur); gn.gain.linearRampToValueAtTime(0.0001, t + dur + 0.15);
      o.start(t); o.stop(t + dur + 0.2); return;
    }
    o.type = sn.kind === 'piano' ? 'sine' : 'triangle'; o.frequency.value = freq;
    var o2 = a.createOscillator(), g2 = a.createGain();
    o2.type = sn.kind === 'piano' ? 'triangle' : 'sawtooth'; o2.frequency.value = freq * (sn.kind === 'piano' ? 2 : 1);
    g2.gain.value = sn.kind === 'piano' ? 0.18 : 0.08; o2.connect(g2); g2.connect(gn);
    gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(vol, t + 0.006);
    gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.start(t); o.stop(t + dur + 0.05); o2.start(t); o2.stop(t + dur + 0.05);
  }
  function demoSoundNow() {
    var d = ui.demo;
    if (!d || !d.sound) return;
    (d.demo.frames[d.i].sound || []).forEach(playSound);
  }
  function demoUpdate() {
    var d = ui.demo, st = document.getElementById('demo-stage');
    if (!d || !st) { demoStop(); return false; }
    st.innerHTML = DMO.draw(d.demo, d.i, { hands: d.hands });
    var hb = document.getElementById('demo-hands');
    if (hb) { hb.textContent = d.hands ? 'Mãos visíveis' : 'Mãos ocultas'; hb.setAttribute('aria-pressed', String(d.hands)); }
    document.getElementById('demo-cap').textContent = d.demo.frames[d.i].caption;
    document.getElementById('demo-pos').textContent = (d.i + 1) + ' de ' + d.demo.frames.length;
    document.getElementById('demo-bpm').textContent = d.bpm + ' BPM';
    document.getElementById('demo-toggle').textContent = d.playing ? 'Pausar' : 'Tocar';
    var sb = document.getElementById('demo-sound');
    sb.textContent = d.sound ? 'Som ligado' : 'Som desligado'; sb.setAttribute('aria-pressed', String(d.sound));
    return true;
  }
  function demoStop() { clearTimeout(demoTimer); demoTimer = null; }
  function demoSchedule() {
    demoStop();
    var d = ui.demo;
    if (!d || !d.playing) return;
    var f = d.demo.frames[d.i];
    demoTimer = setTimeout(function () {
      if (!ui.demo) return;
      ui.demo.i = (ui.demo.i + 1) % ui.demo.demo.frames.length;
      if (!demoUpdate()) return;
      demoSoundNow();
      demoSchedule();
    }, f.beats * 60000 / d.bpm);
  }
  function demoAction(act, el) {
    var d = ui.demo;
    if (act === 'demo-open') {
      var date = el.getAttribute('data-date'), th = K.themeFor(state, date);
      var demo = DMO.forGuide(el.getAttribute('data-guide'), th ? th.key : 'C');
      ui.demo = { blockId: el.getAttribute('data-id'), date: date, demo: demo, i: 0, playing: !REDUCED, bpm: demo.bpm, sound: true, hands: true };
      render();
      var box = document.getElementById('demo-box');
      if (box) box.scrollIntoView({ block: 'nearest', behavior: REDUCED ? 'auto' : 'smooth' });
      demoSoundNow(); demoSchedule();
      return;
    }
    if (!d) return;
    if (act === 'demo-close') { demoStop(); ui.demo = null; render(); return; }
    if (act === 'demo-toggle') { d.playing = !d.playing; if (d.playing) { demoSoundNow(); demoSchedule(); } else demoStop(); demoUpdate(); return; }
    if (act === 'demo-prev' || act === 'demo-next') {
      var n = d.demo.frames.length;
      d.i = (d.i + (act === 'demo-next' ? 1 : n - 1)) % n;
      demoUpdate(); demoSoundNow(); if (d.playing) demoSchedule(); return;
    }
    if (act === 'demo-slower' || act === 'demo-faster') {
      d.bpm = Math.max(30, Math.min(200, d.bpm + (act === 'demo-faster' ? 4 : -4)));
      demoUpdate(); return;
    }
    if (act === 'demo-sound') { d.sound = !d.sound; demoUpdate(); }
    if (act === 'demo-hands') { d.hands = !d.hands; demoUpdate(); }
  }

  /* Passo a passo do exercício, com os minutos ajustados à duração do bloco. */
  function guideHtml(b, date) {
    if (b.theory) return theoryGuideHtml(b, date);
    var gd = GD.guideFor(b, K.themeFor(state, date));
    if (!gd) return '<p class="how">' + esc(b.how || 'Sem instruções.') + '</p>';
    return '<div class="guide"><p class="goal">' + esc(gd.goal) + '</p>' + demoHtml(b, gd.key, date) +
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
    var toEar = b.theory && /ouvido/.test(b.theory.track) && date === today();
    h += '<div class="b-body">' + (toEar ? '<a class="b-main" href="#ouvido-trilha">' : '<button class="b-main" data-act="expand" data-id="' + esc(b.id) + '" aria-expanded="' + (open ? 'true' : 'false') + '">') +
      '<span class="b-title">' + esc(b.title) + '</span><span class="b-min">' + minText + '</span>' +
      '<span class="b-meta">' + (toEar ? 'Abrir a trilha guiada ›' : esc(meta) + (isExtra ? ', de ' + esc(D.DAY_SHORT[K.dow(b.sourceDate)].toLowerCase()) : '')) + '</span>' + (toEar ? '</a>' : '</button>');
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
    var wkT = weekUnitsFor(mon);
    out.push('<header class="page-head hero-panel"><div class="day-nav">' +
      '<a class="icon-btn" href="#semana-' + K.addDays(mon, -7) + '" aria-label="Semana anterior">‹</a>' +
      '<p class="date">' + esc(range) + '</p>' +
      '<a class="icon-btn" href="#semana-' + K.addDays(mon, 7) + '" aria-label="Próxima semana">›</a>' +
      (isCurrent ? '' : '<a class="link" href="#semana">Esta semana</a>') + '</div>' +
      '<h1>' + (isCurrent ? 'Esta semana' : 'Semana de ' + K.shortDate(mon)) + '</h1>' +
      (w.theme ? '<p class="theme"><span class="key-badge">' + esc(T.pt(T.note(w.theme.key))) + '</span>' + esc(T.keyName(w.theme.key)) + '.' +
        (wkT.altura ? ' Teoria: ' + esc(wkT.altura.title) + '.' : '') + ' Entrega autoral: ' + esc(w.theme.entrega.toLowerCase()) + '.</p>' : '') +
      weekStaff(w, t) + '</header>');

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
    out.push(weekTheoryHtml(mon));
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
    out.push('<details class="context"' + (ui.context ? ' open' : '') + '><summary>Contexto completo para IA (JSON)</summary>' +
      '<p class="hint">Tudo o que uma IA precisa para montar a próxima semana: perfil, instrumentos, unidades da trilha, acertos por tipo de questão, minutos das últimas semanas e ideias. Inclui o formato em que a proposta de semana deve voltar.</p>' +
      (ui.context
        ? '<textarea id="context-text" class="summary" rows="10" readonly>' + esc(ui.context) + '</textarea><div class="actions"><button class="btn primary" data-act="copy-context">Copiar contexto</button></div>'
        : '<button class="btn" data-act="make-context">Gerar contexto</button>') + '</details>');
    out.push('</section>');
    return out.join('');
  }

  function unitChip(id) {
    var st = state.theory.units[id], cur = state.theory.current;
    if (st && st.status === 'dominada') return '<span class="chip-st st-done">dominada</span>';
    if (st && st.status === 'dispensada') return '<span class="chip-st st-skip">dispensada</span>';
    if (cur.altura === id || cur.ritmo === id || cur.ouvido === id) return '<span class="chip-st st-cur">atual</span>';
    return '';
  }
  function weekTheoryHtml(mon) {
    var w = weekUnitsFor(mon);
    if (!w.altura && !w.ritmo) return '';
    var att = state.drills.filter(function (a) { return a.date >= mon && a.date <= K.addDays(mon, 6) && a.kind !== 'nivelamento'; });
    function row(label, u) {
      if (!u) return '';
      return '<li><span class="muted small">' + label + '</span><strong>' + esc(u.title) + '</strong> ' + unitChip(u.id) +
        '<span class="muted small">' + u.refs.filter(function (r) { return r.main; }).map(function (r) { return esc(BK.refLabel(r, state.theory.pageFixes)); }).join('; ') + '</span>' + summaryLink(u, true) + '</li>';
    }
    return '<section class="slot"><div class="slot-head"><h2>Teoria da semana</h2><span class="muted">' + att.length + ' treino' + (att.length === 1 ? '' : 's') + '</span></div>' +
      '<ul class="week-units">' + row('Teoria e harmonia', w.altura) + row('Ritmo', w.ritmo) + row('Percepção, com fone', w.ouvido) + row('Leitura de consulta, sem prova', w.consulta) + '</ul></section>';
  }
  function theoryPlanHtml() {
    var th = state.theory, t = today();
    var h = '<section class="slot"><div class="slot-head"><h2>Trilha de teoria</h2><span class="muted">Med, Chediak e Guest</span></div>';
    if (!th.placement) {
      h += '<div class="banner"><p><strong>Teste de nivelamento.</strong> 28 questões, umas 10 a 15 minutos. As unidades em que você acertar tudo podem ser dispensadas, e a trilha começa no ponto certo para você.</p>' +
        '<div class="actions"><a class="btn primary" href="#treino-nivelamento">Fazer o teste</a></div></div>';
    } else {
      var nd = Object.keys(th.units).filter(function (k) { return th.units[k].status === 'dispensada'; }).length;
      h += '<p class="muted small">Nivelamento feito em ' + K.shortDate(th.placement.date) + (th.placement.applied ? ': ' + nd + ' unidade' + (nd === 1 ? '' : 's') + ' dispensada' + (nd === 1 ? '' : 's') : ', ainda não aplicado') + '. <a class="link" href="#treino-nivelamento">Refazer</a></p>';
    }
    [['altura', 'Teoria e harmonia'], ['ritmo', 'Ritmo'], ['ouvido', 'Percepção']].forEach(function (tr) {
      var list = BK.unitsOf(tr[0]);
      var done = list.filter(function (u) { return K.isDone(state, u.id); }).length;
      h += '<h3 class="track-title">' + tr[1] + ' <span class="muted small">' + done + ' de ' + list.length + ' concluídas</span></h3>' +
        '<div class="dist track-bar"><span style="flex:' + done + ';--c:var(--ok)"></span><span style="flex:' + (list.length - done) + ';--c:var(--rule)"></span></div>' +
        '<details class="units"><summary>Ver as ' + list.length + ' unidades</summary><ol class="unit-list">' + list.map(function (u) {
          return '<li class="' + (th.current[tr[0]] === u.id ? 'is-cur' : '') + '"><div><span class="u-title">' + esc(u.title) + '</span> ' + unitChip(u.id) +
            '<span class="muted small">' + u.refs.map(function (r) { return esc(BK.refLabel(r, th.pageFixes)); }).join('; ') + '</span></div>' +
            '<span class="u-links">' + (LS.forUnit(u.id) ? '<a class="link small" href="#aula-' + esc(u.id) + '">Aula</a>' : '') +
            (u.skills.length ? '<a class="link small" href="#treino-treino-' + esc(u.id) + '">Treinar</a>' : '') + '</span></li>';
        }).join('') + '</ol></details>' +
        '<label class="inline"><span>Unidade atual</span><select data-act-change="set-unit" data-id="' + tr[0] + '">' + list.map(function (u) {
          return '<option value="' + esc(u.id) + '"' + (th.current[tr[0]] === u.id ? ' selected' : '') + '>' + esc(u.title) + '</option>';
        }).join('') + '</select></label>';
    });
    var cons = BK.unitsOf('consulta');
    h += '<h3 class="track-title">Leitura de consulta <span class="muted small">sem prova, para ler quando precisar</span></h3>' +
      '<details class="units"><summary>Ver as ' + cons.length + ' unidades</summary><ol class="unit-list">' + cons.map(function (u) {
        return '<li><div><span class="u-title">' + esc(u.title) + '</span><span class="muted small">' + u.refs.map(function (r) { return esc(BK.refLabel(r, th.pageFixes)); }).join('; ') + '</span></div>' +
          (LS.forUnit(u.id) ? '<span class="u-links"><a class="link small" href="#resumo-' + esc(u.id) + '">Resumo</a></span>' : '') + '</li>';
      }).join('') + '</ol></details>';
    h += '<p class="hint">Percepção usa piano gravado: Salamander Grand Piano, de Alexander Holm, licença CC BY 3.0.</p>';
    h += '<details class="history"><summary>Livros de referência</summary><ul>' + Object.keys(BK.SOURCES).map(function (k) {
      var so = BK.SOURCES[k];
      return '<li><span>' + esc(so.author + ', ' + so.title + (so.volume ? ', ' + so.volume : '')) + '</span><span class="muted">' + esc(so.edition) + '</span></li>';
    }).join('') + '</ul><p class="hint">Páginas do Chediak seguem a 21ª edição; o Guest é citado por seção. Em cada referência você pode corrigir ou anotar a página da sua edição.</p></details>';
    return h + '</section>';
  }
  function theoryProgressHtml() {
    var t = today(), stats = K.skillStats(state, t, 30);
    var keys = Object.keys(stats).filter(DR.skillListed).sort(function (a, b) { return stats[a].right / stats[a].total - stats[b].right / stats[b].total; });
    var alt = BK.unitsOf('altura'), rit = BK.unitsOf('ritmo'), earU = BK.unitsOf('ouvido');
    var dEar = earU.filter(function (u) { return K.isDone(state, u.id); }).length;
    var dAlt = alt.filter(function (u) { return K.isDone(state, u.id); }).length, dRit = rit.filter(function (u) { return K.isDone(state, u.id); }).length;
    var recent = state.drills.slice(-6).reverse();
    var h = '<section class="slot"><div class="slot-head"><h2>Teoria</h2><span class="muted">habilidade demonstrada</span></div>' +
      '<div class="stats">' + stat(dAlt + ' de ' + alt.length, 'unidades de teoria e harmonia') + stat(dRit + ' de ' + rit.length, 'unidades de ritmo') +
      stat(dEar + ' de ' + earU.length, 'unidades de percepção') + stat(String(state.drills.length), 'treinos feitos') + '</div>';
    if (keys.length) {
      h += '<h3 class="track-title">Acerto por tipo de questão <span class="muted small">últimos 30 dias, do mais fraco ao mais forte</span></h3><ul class="skill-rows">' + keys.map(function (k) {
        var p = Math.round(100 * stats[k].right / stats[k].total);
        return '<li><span>' + esc(DR.SKILLS[k] ? DR.SKILLS[k].label : k) + '</span><span class="skill-bar"><span style="width:' + p + '%"></span></span><span class="muted">' + p + '%</span></li>';
      }).join('') + '</ul>';
    } else h += '<p class="muted">Nenhum treino ainda. Comece pelo teste de nivelamento, na tela Plano.</p>';
    if (recent.length) {
      h += '<h3 class="track-title">Últimos treinos</h3><ul class="day-list plain">' + recent.map(function (a) {
        var u = a.unitId ? BK.unitById(a.unitId) : null;
        return '<li><span>' + esc(K.shortDate(a.date)) + ', ' + esc((KIND_TITLE[a.kind] || 'Treino') + (u ? ': ' + u.title : '')) + '</span><strong>' + esc(a.right) + '/' + esc(a.total) + '</strong></li>';
      }).join('') + '</ul>';
    }
    return h + '</section>';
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
    out.push(theoryPlanHtml());
    out.push('<section class="slot"><div class="slot-head"><h2>Tonalidade e entrega autoral da semana</h2></div>');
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

    out.push(theoryProgressHtml());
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
    return withTheory(K.planFor(state, date).concat(K.extrasFor(state, date)).filter(function (b) { return b.id === id; })[0], date);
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
        case 'ear-tab': ui.earTab = id; render(); break;
        case 'ear-custom-int': {
          var cfgI = state.earCustom = state.earCustom || { intervals: [4, 7, 12], mode: 'up' }, xi = +id, at = cfgI.intervals.indexOf(xi);
          if (at >= 0) cfgI.intervals.splice(at, 1); else cfgI.intervals.push(xi);
          cfgI.intervals.sort(function (a, b) { return a - b; });
          save(); render(); break;
        }
        case 'ear-custom-mode': { (state.earCustom = state.earCustom || { intervals: [4, 7, 12], mode: 'up' }).mode = id; save(); render(); break; }
        case 'hear': if (ui.session) playQuestion(ui.session.questions[ui.session.i]); break;
        case 'key-tap': {
          var sk = ui.session;
          if (!sk || sk.chosen !== null) break;
          var qk = sk.questions[sk.i], mk = +id;
          loadPiano().then(function () { var a2 = audioCtx(); if (a2) playPiano(mk, a2.currentTime + 0.01, 0.6, 0.8); });
          sk.entry.push(mk);
          if (sk.entry.length >= qk.answerSeq.length) {
            sk.answers[sk.i] = sk.entry.join(',') === qk.answerSeq.join(',');
            sk.chosen = 0;
          }
          render();
          var again = view.querySelector('[data-act="key-tap"][data-id="' + mk + '"]');   /* foco volta à tecla tocada */
          if (again && !again.disabled) again.focus();
          break;
        }
        case 'key-undo': if (ui.session && ui.session.entry.length > 1) { ui.session.entry.pop(); render(); } break;
        case 'demo-open': case 'demo-close': case 'demo-toggle': case 'demo-prev': case 'demo-next':
        case 'demo-slower': case 'demo-faster': case 'demo-sound': case 'demo-hands':
          demoAction(act, el); break;
        case 'choose': {
          var se = ui.session;
          if (!se || se.chosen !== null) break;
          var q = se.questions[se.i];
          se.chosen = +id; se.answers[se.i] = q.options[+id] === q.answer;
          render(); break;
        }
        case 'next-q': {
          var se2 = ui.session;
          if (!se2) break;
          if (se2.i < se2.questions.length - 1) { se2.i++; se2.chosen = null; se2.entry = []; render(); window.scrollTo(0, 0); break; }
          se2.result = K.recordAttempt(state, { kind: se2.kind, unitId: se2.unitId, category: se2.category, level: se2.level, questions: se2.questions }, se2.answers, Date.now() - se2.start, today());
          autoMarkEar(se2);
          save(); render(); window.scrollTo(0, 0); break;
        }
        case 'restart-session': ui.session = null; render(); window.scrollTo(0, 0); break;
        case 'lesson-jump': {
          e.preventDefault();
          var sec = document.getElementById(id);
          if (sec) sec.scrollIntoView({ block: 'start', behavior: REDUCED ? 'auto' : 'smooth' });
          break;
        }
        case 'apply-placement': {
          var ids = Array.prototype.map.call(view.querySelectorAll('[data-skip]:checked'), function (c) { return c.getAttribute('data-skip'); });
          K.applyPlacement(state, ids, today());
          commit(ids.length ? 'Nivelamento aplicado: ' + ids.length + ' unidade' + (ids.length > 1 ? 's dispensadas.' : ' dispensada.') : 'Nivelamento aplicado.');
          break;
        }
        case 'log-drill': {
          var s3 = ui.session;
          if (!s3 || !s3.result || s3.logged) break;
          var t3 = today(), mins3 = Math.max(1, Math.round(s3.result.attempt.ms / 60000));
          var u3 = s3.unitId ? BK.unitById(s3.unitId) : null;
          var blk3 = todaysTheoryBlock(s3, u3);
          if (blk3) {
            var prev = K.logsFor(state, t3).filter(function (l) { return l.blockId === blk3.id; })[0];
            K.completeBlock(state, t3, blk3, (prev ? prev.minutes : 0) + mins3, { note: prev ? prev.note : 'Treino no app' }, t3);
          } else {
            K.addFreeLog(state, t3, { title: (KIND_TITLE[s3.kind] + (u3 ? ': ' + u3.title : '')), instrument: 'geral', area: u3 && u3.track === 'ritmo' ? 'leitura' : 'teoria', minutes: mins3, place: 'casa' }, t3);
          }
          s3.logged = true;
          commit('Registrado: ' + mins3 + ' min.');
          break;
        }
        case 'start-next': K.startNextUnit(state, id, today()); commit('Nova unidade nesta semana: ' + BK.unitById(state.theory.current[id]).title + '.'); break;
        case 'fix-ref': ui.fixRef = id || null; render(); break;
        case 'copy-context': copy(ui.context || '', 'Contexto copiado.', 'context-text'); break;
        case 'make-context': ui.context = JSON.stringify(K.studentContext(state, today()), null, 2); render(); break;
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
      } else if (kind === 'page-fix') {
        var pk = form.getAttribute('data-key'), pv = String(fd.get('pages') || '').trim();
        if (pv) state.theory.pageFixes[pk] = pv; else delete state.theory.pageFixes[pk];
        ui.fixRef = null; commit('Página salva.');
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
    if (act === 'set-unit') { K.setCurrentUnit(state, el.getAttribute('data-id'), el.value, today()); commit('Unidade atual: ' + BK.unitById(el.value).title + '.'); return; }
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
