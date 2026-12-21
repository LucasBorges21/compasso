/* Compasso — sincronização pela conta Google, com Firebase (Auth + Firestore).
   Usado na versão do GitHub Pages. Os dados de cada pessoa ficam em users/<uid>/docs,
   com os mesmos documentos do banco do claude.ai (meta, plan_*, idea_*, w_*). */
(function (g) {
  'use strict';
  var C = (g.Compasso = g.Compasso || {});
  var SDK = 'https://cdn.jsdelivr.net/npm/firebase@10.14.1/';
  var FILES = ['firebase-app-compat.js', 'firebase-auth-compat.js', 'firebase-firestore-compat.js'];

  var settings = g.COMPASSO_FIREBASE || null;
  var auth = null, fs = null, loading = null;

  function enabled() {
    if (!settings || !settings.config || typeof location === 'undefined') return false;
    return (settings.hosts || []).indexOf(location.hostname) >= 0;
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src; s.async = false;
      s.onload = resolve;
      s.onerror = function () { reject(new Error('Não consegui carregar ' + src)); };
      document.head.appendChild(s);
    });
  }

  /* Carrega o SDK e inicia o app. Resolve false se algo falhar (sem internet, por exemplo). */
  function init() {
    if (loading) return loading;
    loading = FILES.reduce(function (p, f) { return p.then(function () { return loadScript(SDK + f); }); }, Promise.resolve())
      .then(function () {
        var fb = g.firebase;
        var app = fb.apps.length ? fb.app() : fb.initializeApp(settings.config);
        auth = app.auth();
        fs = app.firestore();
        /* Cache local: abre e registra mesmo sem internet; envia quando voltar. */
        return fs.enablePersistence({ synchronizeTabs: true }).catch(function () { /* outro navegador ou aba privada: segue sem cache */ });
      })
      .then(function () { return true; }, function (e) { console.error(e); return false; });
    return loading;
  }

  /* Coleção com a interface que o motor de sincronização (store.js) espera. */
  function collectionFor(uid) {
    var col = fs.collection('users').doc(uid).collection('docs');
    function wrapErr(e) { return { code: mapCode(e && e.code), message: e && e.message }; }
    return {
      doc: function (id) {
        var ref = col.doc(id);
        return {
          set: function (body) { return ref.set(body).catch(function (e) { throw wrapErr(e); }); },
          delete: function () { return ref.delete().catch(function (e) { throw wrapErr(e); }); }
        };
      },
      onSnapshot: function (next, error) {
        return col.onSnapshot({ includeMetadataChanges: true }, function (qs) {
          next({
            docs: qs.docs.map(function (d) { return { id: d.id, exists: d.exists, data: function () { return d.data(); } }; }),
            empty: qs.empty, size: qs.size, metadata: qs.metadata,
            docChanges: function () {
              return qs.docChanges().map(function (ch) {
                return { type: ch.type, doc: { id: ch.doc.id, exists: ch.doc.exists, data: function () { return ch.doc.data(); } } };
              });
            }
          });
        }, function (e) { if (error) error(wrapErr(e)); });
      }
    };
  }
  function mapCode(c) {
    if (c === 'resource-exhausted') return 'quota_exceeded';
    if (c === 'unavailable' || c === 'deadline-exceeded') return 'unavailable';
    if (c === 'permission-denied' || c === 'unauthenticated') return 'revoked';
    return c || 'unavailable';
  }

  /* Login com Google: janela (popup); se o navegador bloquear, troca de página e volta. */
  function signIn() {
    var provider = new g.firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    return auth.signInWithPopup(provider).catch(function (e) {
      if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment')) {
        return auth.signInWithRedirect(provider);
      }
      if (e && e.code === 'auth/popup-closed-by-user') return null;
      if (e && e.code === 'auth/unauthorized-domain') throw new Error('Este endereço não está autorizado no Firebase. Veja o passo 4 do FIREBASE.md.');
      throw e;
    });
  }

  C.firebase = {
    enabled: enabled,
    init: init,
    onUser: function (cb) { return auth.onAuthStateChanged(cb); },
    signIn: signIn,
    signOut: function () { return auth.signOut(); },
    collectionFor: collectionFor
  };
})(typeof window !== 'undefined' ? window : globalThis);
