/* Testes de aceitação do README e do motor de teoria. Rodar com: node tests/run-tests.js */
'use strict';
require('../js/theory.js');
require('../js/data.js');
require('../js/guides.js');
require('../js/books.js');
require('../js/figures.js');
require('../js/lessons.js');
require('../js/drills.js');
require('../js/demos.js');
require('../js/ear.js');
require('../js/core.js');
require('../js/store.js');
var C = globalThis.Compasso, K = C.core, T = C.theory, GD = C.guides, S = C.store;

var passed = 0, failed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('  ok  ' + name); }
  catch (e) { failed++; console.log('  FALHOU  ' + name + '\n        ' + e.message); }
}
function eq(a, b, msg) { if (a !== b) throw new Error((msg || '') + ' esperado ' + JSON.stringify(b) + ', obtido ' + JSON.stringify(a)); }
function ok(v, msg) { if (!v) throw new Error(msg || 'condição falsa'); }

var TODAY = '2026-12-16'; /* quarta-feira */
var MON = '2026-12-14';

function blockOn(state, date, slot) { return K.planFor(state, date).filter(function (b) { return b.slot === slot; })[0]; }

console.log('\nCenários de aceitação');

test('Primeira abertura mostra plano utilizável e zero minutos', function () {
  var s = K.createState(TODAY);
  var d = K.daySummary(s, TODAY, TODAY);
  ok(d.plan.length > 0, 'plano vazio');
  eq(d.studied, 0); eq(d.planned, 90); eq(s.logs.length, 0); eq(s.ideas.length, 0);
});

test('20 no trajeto + 40 em casa = 60 de 60 e 60 de 90, meta cumprida', function () {
  var s = K.createState(TODAY);
  K.completeBlock(s, TODAY, blockOn(s, TODAY, 'rota'), 20, {}, TODAY);
  var casa = blockOn(s, TODAY, 'casa');
  K.completeBlock(s, TODAY, casa, 40, {}, TODAY);
  var d = K.daySummary(s, TODAY, TODAY);
  eq(d.studied, 60); eq(d.goal, 60); eq(d.planned, 90);
  eq(d.byPlace.trajeto, 20); eq(d.byPlace.casa, 40);
  ok(d.goalMet, 'meta deveria estar cumprida'); eq(d.remainingPlan, 30); eq(d.remainingGoal, 0);
});

test('Corrigir 40 para 35 derruba para 55 e meta volta a andamento', function () {
  var s = K.createState(TODAY);
  K.completeBlock(s, TODAY, blockOn(s, TODAY, 'rota'), 20, {}, TODAY);
  var log = K.completeBlock(s, TODAY, blockOn(s, TODAY, 'casa'), 40, {}, TODAY);
  K.updateLog(s, log.id, { minutes: 35 }, TODAY);
  var d = K.daySummary(s, TODAY, TODAY);
  eq(d.studied, 55); ok(!d.goalMet); eq(d.status, 'andamento');
});

test('Marcar o mesmo bloco duas vezes atualiza, não duplica', function () {
  var s = K.createState(TODAY);
  var b = blockOn(s, TODAY, 'casa');
  K.completeBlock(s, TODAY, b, 10, {}, TODAY);
  K.completeBlock(s, TODAY, b, 15, {}, TODAY);
  eq(s.logs.length, 1); eq(K.daySummary(s, TODAY, TODAY).studied, 15);
});

test('Desfazer um lançamento recalcula o total', function () {
  var s = K.createState(TODAY);
  var log = K.completeBlock(s, TODAY, blockOn(s, TODAY, 'casa'), 25, {}, TODAY);
  K.removeLog(s, log.id);
  eq(K.daySummary(s, TODAY, TODAY).studied, 0);
});

test('Semana: 90 na segunda, 0 na terça, 30 na quarta = 120, 2 dias, 1 meta', function () {
  var s = K.createState(MON);
  K.addFreeLog(s, MON, { title: 'Violão', instrument: 'violao', minutes: 90 }, TODAY);
  K.addFreeLog(s, TODAY, { title: 'Baixo', instrument: 'baixo', minutes: 30 }, TODAY);
  var w = K.weekSummary(s, MON, TODAY);
  eq(w.total, 120); eq(w.studiedDays, 2); eq(w.goalDays, 1);
  eq(w.byInstrument.violao, 90); eq(w.byInstrument.baixo, 30);
});

test('Concluir toda a grade ideal pelos tempos previstos soma 600', function () {
  var s = K.createState(MON);
  var sunday = K.addDays(MON, 6);
  for (var i = 0; i < 7; i++) {
    var d = K.addDays(MON, i);
    K.planFor(s, d).forEach(function (b) { K.completeBlock(s, d, b, b.minutes, {}, sunday); });
  }
  var w = K.weekSummary(s, MON, sunday);
  eq(w.total, 600); eq(w.planned, 600); eq(w.planDays, 7); eq(w.goalDays, 7);
});

test('As duas grades (sem e com teclado) têm 600 minutos e respeitam a redistribuição', function () {
  var s = K.createState(MON);
  eq(K.weekPlanTotal(s, MON), 600);
  K.setKeyboard(s, true, '0000-01-01');
  eq(K.weekPlanTotal(s, MON), 600);
  var by = {};
  for (var i = 0; i < 7; i++) K.planFor(s, K.addDays(MON, i)).forEach(function (b) { by[b.instrument] = (by[b.instrument] || 0) + b.minutes; });
  eq(by.teclado, 180); eq(by.violao, 135); eq(by.baixo, 60); eq(by.flauta, 45); eq(by.geral, 180);
});

test('Grade atual por instrumento confere com o README (4h10, 1h25, 55 min, 3h30)', function () {
  var s = K.createState(MON), by = {};
  for (var i = 0; i < 7; i++) K.planFor(s, K.addDays(MON, i)).forEach(function (b) { by[b.instrument] = (by[b.instrument] || 0) + b.minutes; });
  eq(by.violao, 250); eq(by.baixo, 85); eq(by.flauta, 55); eq(by.geral, 210); eq(by.teclado, undefined);
});

test('Ativar o teclado numa data futura muda só os próximos dias', function () {
  var s = K.createState(MON);
  K.completeBlock(s, MON, K.planFor(s, MON)[3], 10, {}, TODAY);
  var before = JSON.stringify(K.planFor(s, MON));
  K.setKeyboard(s, true, '2026-12-28');
  eq(JSON.stringify(K.planFor(s, MON)), before, 'segunda passada mudou');
  ok(!K.planFor(s, '2026-12-27').some(function (b) { return b.instrument === 'teclado'; }), 'domingo anterior tem teclado');
  ok(K.planFor(s, '2026-12-28').some(function (b) { return b.instrument === 'teclado'; }), 'dia 28 sem teclado');
  eq(K.daySummary(s, MON, TODAY).studied, 10, 'histórico alterado');
});

test('Sessões de 60 e 120 minutos ajustam a grade sem mexer no passado', function () {
  var s = K.createState(MON);
  K.setLevel(s, 60, TODAY);
  eq(K.daySummary(s, MON, TODAY).planned, 90, 'segunda passada mudou');
  for (var i = 2; i < 7; i++) eq(K.daySummary(s, K.addDays(MON, i), TODAY).planned, 60);
  K.setLevel(s, 120, '2026-12-21');
  eq(K.weekPlanTotal(s, '2026-12-21'), 120 * 6 + 90);
});

test('Não registra tempo em data futura', function () {
  var s = K.createState(TODAY);
  var threw = false;
  try { K.addFreeLog(s, '2026-12-17', { minutes: 10 }, TODAY); } catch (e) { threw = true; }
  ok(threw); eq(s.logs.length, 0);
});

test('Bloco com duas etiquetas conta uma vez; ideia não soma minutos', function () {
  var s = K.createState(MON);
  var compor = K.planFor(s, '2026-12-17').filter(function (b) { return b.tags.indexOf('composicao') >= 0; })[0];
  K.completeBlock(s, '2026-12-17', compor, 10, {}, '2026-12-17');
  K.addIdea(s, { notes: 'Frase em Ré' }, '2026-12-17');
  var d = K.daySummary(s, '2026-12-17', '2026-12-17');
  eq(d.studied, 10); eq(d.byInstrument.violao, 10);
});

test('Ideia sobrevive a fechar e reabrir, e continua editável', function () {
  var s = K.createState(TODAY);
  var idea = K.addIdea(s, { notes: 'Motivo Fá Fá Mi Mi' }, TODAY);
  var reopened = JSON.parse(JSON.stringify(s));
  var found = reopened.ideas.filter(function (x) { return x.id === idea.id; })[0];
  ok(found, 'ideia sumiu');
  K.updateIdea(reopened, idea.id, { notes: found.notes + '\nresposta: Sol Lá Sol', status: 'desenvolvimento' });
  eq(reopened.ideas[0].status, 'desenvolvimento'); ok(/resposta/.test(reopened.ideas[0].notes));
});

test('Exportar e restaurar preserva tudo e não duplica', function () {
  var s = K.createState(MON);
  K.completeBlock(s, MON, K.planFor(s, MON)[0], 15, { note: 'Ré maior ok' }, TODAY);
  K.addFreeLog(s, TODAY, { title: 'Odeon', instrument: 'violao', minutes: 25 }, TODAY);
  K.addIdea(s, { title: 'Choro em Ré', chords: 'D7M | B7 | Em7 | A7' }, TODAY);
  s.dayNotes[TODAY] = { good: 'Arpejos limpos', hard: 'Pestana', next: 'Odeon compasso 9' };
  var file = JSON.stringify(K.exportData(s));
  var r = K.validateImport(JSON.parse(file));
  ok(r.ok, r.errors.join(' '));
  eq(JSON.stringify(r.state.logs), JSON.stringify(s.logs));
  eq(JSON.stringify(r.state.ideas), JSON.stringify(s.ideas));
  eq(r.state.dayNotes[TODAY].next, 'Odeon compasso 9');
  var again = K.validateImport(JSON.parse(JSON.stringify(K.exportData(r.state))));
  eq(again.state.logs.length, 2); eq(again.counts.minutes, 40);
});

test('Importação rejeita arquivo inválido e duplicado', function () {
  ok(!K.validateImport({ hello: 1 }).ok);
  var s = K.createState(TODAY);
  var log = K.addFreeLog(s, TODAY, { minutes: 5 }, TODAY);
  var bad = K.exportData(s); bad.data.logs.push(JSON.parse(JSON.stringify(log)));
  ok(!K.validateImport(bad).ok, 'duplicado aceito');
  var future = K.exportData(s); future.formatVersion = 99;
  ok(!K.validateImport(future).ok, 'formato futuro aceito');
});

test('Resumo para IA usa registros reais e aponta o que falta', function () {
  var s = K.createState(MON);
  K.addFreeLog(s, MON, { title: 'Escalas', instrument: 'violao', minutes: 60 }, TODAY);
  var r = K.weeklySummary(s, MON, TODAY);
  ok(/estudei 1h em 1 dia e atingi 60 minutos em 1 dia\./.test(r.text), r.text.slice(0, 300));
  ok(/foco atual é violão/.test(r.text));
  ok(/Violão/.test(r.text)); ok(r.missing.length > 0, 'deveria apontar faltas');
  ok(/\[sem registro\]/.test(r.text)); ok(!/canto/i.test(r.text.replace('Não inclua canto', '')));
});

test('Pendências de dias anteriores podem ser reagendadas sem virar dívida', function () {
  var s = K.createState(MON);
  var pend = K.pendingFor(s, TODAY);
  eq(pend.length, K.planFor(s, MON).length + K.planFor(s, '2026-12-15').length);
  K.reschedule(s, pend[0].date, pend[0].block, TODAY);
  eq(K.pendingFor(s, TODAY).length, pend.length - 1);
  eq(K.daySummary(s, TODAY, TODAY).planned, 90, 'reagendado não aumenta o plano');
});

test('Tema da semana avança, repete e começa em Dó maior', function () {
  var s = K.createState(TODAY);
  eq(K.themeFor(s, TODAY).key, 'C');
  eq(K.themeFor(s, '2026-12-21').key, 'G');
  K.repeatWeek(s, MON);
  eq(K.themeFor(s, '2026-12-21').key, 'C');
  eq(K.themeFor(s, '2026-12-28').key, 'G');
});

console.log('\nTeoria');
test('F#m7 = Fá♯ Lá Dó♯ Mi', function () { eq(T.chordNotes('F#', 'm7').map(T.pt).join(' '), 'Fá♯ Lá Dó♯ Mi'); });
test('Terça maior de Mi = Sol♯', function () { eq(T.pt(T.up(T.note('E'), 2, 4)), 'Sol♯'); });
test('Relativo menor de Ré maior = Si', function () { eq(T.pt(T.relativeMinor('D')), 'Si'); });
test('II-V-I de Si♭ maior = Cm7 F7 Bb7M', function () { eq(T.twoFiveOne('Bb').join(' '), 'Cm7 F7 Bb7M'); });
test('Campo harmônico de Dó confere com o README', function () {
  eq(T.harmonicField('C').map(function (x) { return x.cifra; }).join(' '), 'C7M Dm7 Em7 F7M G7 Am7 Bm7(b5)');
  eq(T.harmonicField('C')[4].notas.join(' '), 'Sol Si Ré Fá');
});
test('Escala de Mi♭ maior soletrada sem enarmonia errada', function () {
  eq(T.majorScale('Eb').map(T.pt).join(' '), 'Mi♭ Fá Sol Lá♭ Si♭ Dó Ré');
});
test('Perguntas de revisão sempre têm resposta', function () {
  for (var i = 0; i < 300; i++) { var q = T.reviewQuestion(); ok(q.q && q.a && !/undefined/.test(q.a + q.q), JSON.stringify(q)); }
});

console.log('\nTeoria ampliada');
var N = function (s) { return T.note(s); };
test('Nome de intervalos simples, aumentados, diminutos e compostos', function () {
  eq(T.intervalName(N('C'), N('F#')).label, '4ª aumentada');
  eq(T.intervalName(N('E'), N('C')).label, '6ª menor');
  eq(T.intervalName(N('C'), N('D'), 1).label, '9ª maior');
  eq(T.intervalName(N('C'), N('C')).label, 'uníssono');
  eq(T.intervalName(N('C'), N('C'), 1).label, '8ª justa');
  eq(T.intervalName(N('B'), N('F')).label, '5ª diminuta');
  eq(T.intervalName(N('Eb'), N('C#')).label, '6ª aumentada');
  eq(T.intervalName(N('G'), N('F')).label, '7ª menor');
});
test('Construir intervalo pelo nome', function () {
  eq(T.pt(T.intervalUp(N('D'), 6, 'm')), 'Si♭');
  eq(T.pt(T.intervalUp(N('C'), 4, 'A')), 'Fá♯');
  eq(T.pt(T.intervalUp(N('E'), 3, 'M')), 'Sol♯');
  eq(T.pt(T.intervalUp(N('F'), 5, 'd')), 'Dó♭');
  eq(T.pt(T.intervalUp(N('A'), 2, 'A')), 'Si♯');
});
test('Armaduras nos dois sentidos', function () {
  var s = T.keySignature('E', 'maior');
  eq(s.count, 4); eq(s.type, '♯'); eq(s.notes.join(' '), 'Fá♯ Dó♯ Sol♯ Ré♯');
  eq(T.keySignature('Bb', 'maior').notes.join(' '), 'Si♭ Mi♭');
  eq(T.keySignature('C', 'maior').count, 0);
  eq(T.keySignature('F#', 'menor').notes.join(' '), 'Fá♯ Dó♯ Sol♯');
  var k = T.keyFromSignature(3, '♭');
  eq(k.major, 'Mi♭ maior'); eq(k.minor, 'Dó menor');
  eq(T.keyFromSignature(0, '').minor, 'Lá menor');
});
test('Escalas menores nas três formas', function () {
  eq(T.minorScale('A', 'natural').map(T.pt).join(' '), 'Lá Si Dó Ré Mi Fá Sol');
  eq(T.minorScale('A', 'harmonica').map(T.pt).join(' '), 'Lá Si Dó Ré Mi Fá Sol♯');
  eq(T.minorScale('A', 'melodica').map(T.pt).join(' '), 'Lá Si Dó Ré Mi Fá♯ Sol♯');
  eq(T.minorScale('C', 'harmonica').map(T.pt).join(' '), 'Dó Ré Mi♭ Fá Sol Lá♭ Si');
});
test('Modos', function () {
  eq(T.modeScale('D', 'dorico').map(T.pt).join(' '), 'Ré Mi Fá Sol Lá Si Dó');
  eq(T.modeScale('F', 'lidio').map(T.pt).join(' '), 'Fá Sol Lá Si Dó Ré Mi');
  eq(T.modeScale('G', 'mixolidio').map(T.pt).join(' '), 'Sol Lá Si Dó Ré Mi Fá');
  eq(T.modeScale('E', 'frigio').map(T.pt).join(' '), 'Mi Fá Sol Lá Si Dó Ré');
  eq(T.modeScale('B', 'locrio').map(T.pt).join(' '), 'Si Dó Ré Mi Fá Sol Lá');
});
test('Mais acordes e cifras no padrão Chediak', function () {
  eq(T.chordNotes('C', '°7').map(T.pt).join(' '), 'Dó Mi♭ Sol♭ Si♭♭');
  eq(T.chordNotes('C', '°').map(T.pt).join(' '), 'Dó Mi♭ Sol♭');
  eq(T.chordNotes('C', '(#5)').map(T.pt).join(' '), 'Dó Mi Sol♯');
  eq(T.chordNotes('A', 'm(7M)').map(T.pt).join(' '), 'Lá Dó Mi Sol♯');
  eq(T.chordSymbol(N('F#'), 'm7(b5)'), 'F#m7(b5)');
  eq(T.chordSymbol(N('Bb'), '7M'), 'Bb7M');
  eq(T.chordSymbol(N('C'), '°7'), 'C°');
  eq(T.chordSymbol(N('D'), '(#5)'), 'D(#5)');
});

console.log('\nLivros e unidades');
test('Toda referência aponta para capítulo existente e ids são únicos', function () {
  var B = C.books, seen = {};
  B.UNITS.forEach(function (u) {
    ok(!seen[u.id], 'id repetido: ' + u.id); seen[u.id] = 1;
    ok(['altura', 'ritmo', 'consulta', 'ouvido'].indexOf(u.track) >= 0, u.id);
    if (u.track !== 'ouvido') ok(u.refs.length > 0, 'sem referência: ' + u.id);
    u.refs.forEach(function (r) {
      ok(B.SOURCES[r.src], 'livro inexistente em ' + u.id);
      ok(B.chapter(r.src, r.cap), 'capítulo inexistente: ' + r.src + ' ' + r.cap + ' em ' + u.id);
      if (r.to) ok(B.chapter(r.src, r.to), 'capítulo final inexistente em ' + u.id);
    });
    if (u.track === 'consulta') eq(u.skills.length, 0, u.id);
    else ok(u.skills.length > 0, 'sem questões: ' + u.id);
  });
});
test('Páginas calculadas pelo sumário', function () {
  var B = C.books;
  eq(B.pagesFor({ src: 'med', cap: 'XI' }), '71–74');
  eq(B.pagesFor({ src: 'med', cap: 'LVIII' }), '388–392');
  eq(B.pagesFor({ src: 'med', cap: 'XL', to: 'XLIII' }), '271–292');
  eq(B.pagesFor({ src: 'chediak', cap: 'II.XVI' }), '97');
  eq(B.pagesFor({ src: 'chediak', cap: 'II.XXXV' }), '116–119');
  eq(B.pagesFor({ src: 'guest', cap: 'tom-maior' }), '');
  eq(B.refLabel({ src: 'med', cap: 'XI' }), 'Med, cap. XI, p. 71–74');
  eq(B.refLabel({ src: 'chediak', cap: 'II.VI', to: 'II.IX' }), 'Chediak, parte II, caps. VI a IX, p. 84–93');
  ok(/^Guest, seção “Harmonia no tom maior”$/.test(B.refLabel({ src: 'guest', cap: 'tom-maior' })), B.refLabel({ src: 'guest', cap: 'tom-maior' }));
  eq(B.refLabel({ src: 'med', cap: 'XI' }, { 'med:XI': '70–73' }), 'Med, cap. XI, p. 70–73');
});
test('Trilhas na ordem do nível do usuário', function () {
  var B = C.books;
  eq(B.unitsOf('altura')[0].id, 'a-pauta');
  ok(B.unitsOf('altura').length >= 20);
  eq(B.unitsOf('ritmo')[0].id, 'r-valores');
  ok(B.unitsOf('consulta').length >= 6);
  eq(B.unitById('h-emprestimo').refs[0].src, 'chediak');
});

console.log('\nQuestões');
function seeded(seed) { return function () { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }; }
test('Todo tipo de questão das unidades existe', function () {
  C.books.UNITS.forEach(function (u) { u.skills.forEach(function (s) { ok(C.drills.SKILLS[s], 'falta o gerador ' + s + ' (' + u.id + ')'); }); });
});
test('Cada gerador produz questões válidas em 300 sorteios', function () {
  var rng = seeded(42);
  Object.keys(C.drills.SKILLS).filter(function (s) { return !/^ouvido-/.test(s); }).forEach(function (s) {
    for (var i = 0; i < 300; i++) {
      var q = C.drills.makeQuestion(s, rng);
      var all = q.prompt + '|' + q.options.join('|') + '|' + q.answer + '|' + q.explain;
      ok(q.options.length >= 3 && q.options.length <= 4, s + ': ' + q.options.length + ' opções');
      eq(new Set(q.options).size, q.options.length, s + ' opções repetidas: ' + q.options.join(' / '));
      ok(q.options.indexOf(q.answer) >= 0, s + ': resposta fora das opções');
      ok(!/undefined|NaN|null|♯♯♯|♭♭♭/.test(all), s + ': ' + all);
      ok(!q.options.some(function (o) { return /\?/.test(o); }), s + ': opção com ?: ' + q.options.join(' / '));
      ok(q.explain && q.explain.length > 5, s + ': sem explicação');
      if (q.staff) ok(q.staff.clef === 'sol' || q.staff.clef === 'fa', s);
    }
  });
});
test('Questões de intervalo e acorde batem com o motor de teoria', function () {
  var rng = seeded(7);
  for (var i = 0; i < 200; i++) {
    var q = C.drills.makeQuestion('intervalo-aumdim', rng);
    if (q.check) eq(T.intervalName(q.check.a, q.check.b).label, q.answer, q.prompt);
    var t = C.drills.makeQuestion('tetrade-cifra', rng);
    eq(T.chordSymbol(t.check.root, t.check.quality), t.answer, t.prompt);
  }
});
test('Revisão: intervalo pedido é o intervalo cobrado, inclusive a oitava', function () {
  var rng = seeded(99);
  ['intervalo-simples', 'intervalo-aumdim'].forEach(function (sk) {
    for (var i = 0; i < 600; i++) {
      var q = C.drills.makeQuestion(sk, rng);
      if (!q.check || !q.check.number) continue;
      eq(q.answer, T.intervalLabel(q.check.number, q.check.quality), q.prompt);
    }
  });
});
test('Revisão: SubV e empréstimo sem grafias que ninguém escreve', function () {
  var rng = seeded(77);
  for (var i = 0; i < 600; i++) {
    var a = C.drills.makeQuestion('subv', rng).answer, b = C.drills.makeQuestion('emprestimo', rng).answer;
    ok(!/bb|##|^Cb|^Fb|^E#|^B#/.test(a), 'SubV: ' + a);
    ok(!/bb|##|^Cb|^Fb|^E#|^B#/.test(b), 'empréstimo: ' + b);
  }
});
test('Revisão: modo característico sem segunda opção verdadeira', function () {
  var rng = seeded(55);
  var ivs = { '6ª maior (num modo menor)': [5, 9], '2ª menor': [1, 1], '4ª aumentada': [3, 6], '7ª menor (num modo maior)': [6, 10], '6ª menor (num modo menor)': [5, 8], '5ª diminuta': [4, 6] };
  var byName = {}; T.MODES.forEach(function (m) { byName[T.MODE_NAMES[m]] = m; });
  for (var i = 0; i < 300; i++) {
    var q = C.drills.makeQuestion('modo-caracteristica', rng);
    var mode = byName[q.prompt.match(/modo (\S+)\?/)[1]];
    var sc = T.modeScale('C', mode);
    q.options.filter(function (o) { return o !== q.answer; }).forEach(function (o) {
      var iv = ivs[o];
      ok(T.pc(sc[iv[0]]) !== iv[1], q.prompt + ' tem também ' + o);
    });
  }
});
test('Revisão: textos de armadura, vozes e compassos', function () {
  var rng = seeded(31);
  for (var i = 0; i < 300; i++) {
    var a = C.drills.makeQuestion('armadura-tom', rng).prompt;
    ok(!/\d bemol\b(?! indica)|[2-7] bemol /.test(a), a);
    var m = C.drills.makeQuestion('movimento-vozes', rng);
    ok(m.check.highEnd > m.check.lowEnd, 'vozes cruzadas: ' + m.prompt);
    var c = C.drills.makeQuestion('compasso-composto', rng).explain;
    ok(!/figuras de \d/.test(c), c);
  }
});
test('Sessões sem questões repetidas', function () {
  var s = K.createState(TODAY);
  var strict = ['a-pauta', 'r-leitura', 'a-intervalos', 'a-aumdim', 'a-escalas-maiores', 'a-triades', 'a-tetrades'];
  C.books.UNITS.filter(function (u) { return u.skills.length; }).forEach(function (u) {
    ['treino', 'prova'].forEach(function (kind) {
      for (var rep = 0; rep < 5; rep++) {
        var sess = K.buildSession(s, kind, u.id, TODAY, seeded(1000 + rep));
        var seen = {}, dup = 0;
        sess.questions.forEach(function (q) { var k = C.drills.signature(q); if (seen[k]) dup++; seen[k] = 1; });
        if (strict.indexOf(u.id) >= 0) eq(dup, 0, u.id + ' ' + kind + ' repetiu');
        else ok(dup <= 2, u.id + ' ' + kind + ' repetiu ' + dup);
      }
    });
  });
});
test('Leitura em grupo: quatro notas na pauta, sem a mesma nota em seguida', function () {
  var rng = seeded(21);
  ['leitura-sol-grupo', 'leitura-fa-grupo'].forEach(function (sk) {
    for (var i = 0; i < 200; i++) {
      var q = C.drills.makeQuestion(sk, rng);
      eq(q.staff.notes.length, 4, sk);
      eq(q.answer.split(', ').length, 4);
      for (var j = 1; j < 4; j++) ok(q.staff.notes[j].l !== q.staff.notes[j - 1].l || q.staff.notes[j].oct !== q.staff.notes[j - 1].oct, 'nota repetida em seguida');
    }
  });
  ok(C.books.unitById('a-pauta').skills.indexOf('leitura-sol-grupo') >= 0);
  ok(C.books.unitById('r-leitura').skills.indexOf('leitura-fa-grupo') >= 0);
});
test('Nota na pauta: posição certa nas duas claves', function () {
  var D = C.drills;
  eq(D.staffPos('sol', { l: 4, oct: 4 }), 2);   /* Sol4 na 2ª linha */
  eq(D.staffPos('sol', { l: 2, oct: 4 }), 0);   /* Mi4 na 1ª linha */
  eq(D.staffPos('fa', { l: 3, oct: 3 }), 6);    /* Fá3 na 4ª linha */
  eq(D.staffPos('fa', { l: 4, oct: 2 }), 0);    /* Sol2 na 1ª linha */
  eq(D.staffPosText(2), '2ª linha'); eq(D.staffPosText(3), '2º espaço'); eq(D.staffPosText(-2), '1ª linha suplementar inferior');
});

console.log('\nTrilha');
function answerAll(session, right) { return session.questions.map(function (_, i) { return typeof right === 'function' ? right(i) : right; }); }
test('Estado novo começa na primeira unidade de cada trilha', function () {
  var s = K.createState(TODAY);
  eq(s.theory.current.altura, 'a-pauta'); eq(s.theory.current.ritmo, 'r-valores'); eq(s.theory.current.consulta, 'c-som');
  var w = K.weekUnits(s, TODAY, TODAY);
  eq(w.altura.id, 'a-pauta'); eq(w.ritmo.id, 'r-valores'); eq(w.consulta.id, 'c-som');
  eq(s.theory.weeks[MON].altura, 'a-pauta');
});
test('Revisão: abrir uma semana passada não fixa unidade nem pula leitura de consulta', function () {
  var s = K.createState('2026-12-01');
  var before = s.theory.current.consulta;
  var w = K.weekUnits(s, '2026-12-08', TODAY);
  eq(s.theory.weeks['2026-12-07'], undefined, 'fixou semana passada');
  eq(s.theory.current.consulta, before, 'pulou leitura de consulta');
  eq(w.altura.id, 'a-pauta');
});
test('Revisão: junção mantém a data de início mais antiga', function () {
  var base = S.toDocs(K.createState(TODAY));
  var a = S.fromDocs(JSON.parse(JSON.stringify(base)), TODAY), b = S.fromDocs(JSON.parse(JSON.stringify(base)), TODAY);
  a.theory.startedAt = '2026-12-18'; b.theory.startedAt = '2026-12-10';
  eq(S.fromDocs(S.merge3(S.toDocs(a), base, S.toDocs(b)), TODAY).theory.startedAt, '2026-12-10');
});
test('Semana anterior ao início da trilha não recebe unidade', function () {
  var s = K.createState(TODAY);
  var w = K.weekUnits(s, '2026-12-08', TODAY);
  eq(w.altura, null); eq(s.theory.weeks['2026-12-07'], undefined);
});
test('Prova com 14 de 15 domina a unidade e a próxima semana avança', function () {
  var s = K.createState(TODAY);
  K.weekUnits(s, TODAY, TODAY);
  var sess = K.buildSession(s, 'prova', 'a-pauta', TODAY, seeded(1));
  eq(sess.questions.length, 15);
  var r = K.recordAttempt(s, sess, answerAll(sess, function (i) { return i !== 0; }), 90000, TODAY);
  ok(r.mastered, 'não dominou'); eq(s.theory.units['a-pauta'].status, 'dominada');
  eq(s.theory.current.altura, 'a-semitom');
  eq(K.weekUnits(s, TODAY, TODAY).altura.id, 'a-pauta', 'a semana atual mudou sozinha');
  eq(K.weekUnits(s, '2026-12-21', '2026-12-21').altura.id, 'a-semitom');
  eq(s.drills.length, 1); eq(s.drills[0].right, 14); eq(s.drills[0].total, 15);
});
test('Prova com 13 de 15 mantém a unidade', function () {
  var s = K.createState(TODAY);
  var sess = K.buildSession(s, 'prova', 'a-pauta', TODAY, seeded(2));
  var r = K.recordAttempt(s, sess, answerAll(sess, function (i) { return i > 1; }), 60000, TODAY);
  ok(!r.mastered); eq(s.theory.current.altura, 'a-pauta'); eq(s.theory.units['a-pauta'], undefined);
});
test('Prova de unidade que não é a atual não move o ponteiro', function () {
  var s = K.createState(TODAY);
  var sess = K.buildSession(s, 'prova', 'a-aumdim', TODAY, seeded(3));
  K.recordAttempt(s, sess, answerAll(sess, true), 60000, TODAY);
  eq(s.theory.units['a-aumdim'].status, 'dominada'); eq(s.theory.current.altura, 'a-pauta');
});
test('Começar a próxima unidade agora reatribui a semana', function () {
  var s = K.createState(TODAY);
  K.weekUnits(s, TODAY, TODAY);
  var sess = K.buildSession(s, 'prova', 'a-pauta', TODAY, seeded(4));
  K.recordAttempt(s, sess, answerAll(sess, true), 60000, TODAY);
  K.startNextUnit(s, 'altura', TODAY);
  eq(K.weekUnits(s, TODAY, TODAY).altura.id, 'a-semitom');
});
test('Nivelamento sugere dispensar só unidades com 2 de 2', function () {
  var s = K.createState(TODAY);
  var sess = K.buildSession(s, 'nivelamento', null, TODAY, seeded(5));
  ok(sess.questions.length >= 20 && sess.questions.length <= 32, sess.questions.length + ' questões');
  var firstUnit = sess.questions[0].unitId;
  var wrongUnit = sess.questions.filter(function (q) { return q.unitId !== firstUnit; })[0].unitId;
  var answers = sess.questions.map(function (q, i) { return !(q.unitId === wrongUnit && sess.questions.indexOf(q) === sess.questions.map(function (x) { return x.unitId; }).indexOf(wrongUnit)); });
  var r = K.recordAttempt(s, sess, answers, 300000, TODAY);
  ok(r.placement.skip.indexOf(firstUnit) >= 0, 'deveria dispensar ' + firstUnit);
  ok(r.placement.skip.indexOf(wrongUnit) < 0, 'não deveria dispensar ' + wrongUnit);
  var s0 = K.createState(TODAY), sess0 = K.buildSession(s0, 'nivelamento', null, TODAY, seeded(15));
  eq(K.recordAttempt(s0, sess0, sess0.questions.map(function () { return false; }), 1, TODAY).placement.applied, true, 'sem nada a dispensar, já está aplicado');
  eq(s.theory.current.altura, 'a-pauta', 'aplicou sem confirmação');
  K.applyPlacement(s, ['a-pauta', 'a-semitom', 'r-valores'], TODAY);
  eq(s.theory.current.altura, 'a-intervalos'); eq(s.theory.current.ritmo, 'r-compasso');
  eq(s.theory.units['a-pauta'].status, 'dispensada');
  eq(K.weekUnits(s, TODAY, TODAY).altura.id, 'a-intervalos', 'a semana atual não acompanhou o nivelamento');
});
test('Revisão traz 5 questões da unidade atual e o resto de unidades anteriores', function () {
  var s = K.createState(TODAY);
  K.applyPlacement(s, ['a-pauta', 'a-semitom', 'a-intervalos'], TODAY);
  var sess = K.buildSession(s, 'revisao', null, TODAY, seeded(6));
  eq(sess.questions.length, 15);
  ok(sess.questions.filter(function (q) { return q.unitId === 'a-aumdim'; }).length >= 5, 'poucas da unidade atual');
  ok(sess.questions.some(function (q) { return ['a-pauta', 'a-semitom', 'a-intervalos'].indexOf(q.unitId) >= 0; }), 'sem revisão de unidades anteriores');
});
test('Estado antigo ganha a trilha na migração', function () {
  var s = K.createState(TODAY); delete s.theory; delete s.drills;
  var m = K.migrate(JSON.parse(JSON.stringify(s)));
  eq(m.theory.current.altura, 'a-pauta'); ok(Array.isArray(m.drills));
});
test('Contexto para IA e validação de proposta de semana', function () {
  var s = K.createState(TODAY);
  var sess = K.buildSession(s, 'treino', 'a-pauta', TODAY, seeded(8));
  K.recordAttempt(s, sess, answerAll(sess, function (i) { return i % 2 === 0; }), 60000, TODAY);
  var ctx = K.studentContext(s, TODAY);
  eq(ctx.teoria.atual.altura.id, 'a-pauta');
  ok(ctx.teoria.atual.altura.referencias[0].indexOf('Med') === 0);
  ok(ctx.teoria.acertoPorTipo['nota-sol'] || ctx.teoria.acertoPorTipo['nota-fa']);
  ok(ctx.instrumentos.indexOf('violao') >= 0);
  var bad = K.validateWeekProposal({ days: { 0: [{ title: 'Escalas', instrument: 'violao', area: 'tecnica', slot: 'casa' }] } });
  ok(!bad.ok); ok(/minutos/.test(bad.errors[0]), bad.errors[0]);
  var good = K.validateWeekProposal({ days: { 0: [{ title: 'Escalas', instrument: 'violao', area: 'tecnica', slot: 'casa', minutes: 15, how: '...' }] } });
  ok(good.ok, good.errors.join(' '));
});
test('Resumo da semana conta os treinos de teoria', function () {
  var s = K.createState(TODAY);
  var sess = K.buildSession(s, 'treino', 'a-pauta', TODAY, seeded(9));
  K.recordAttempt(s, sess, answerAll(sess, true), 60000, TODAY);
  var ref = K.weekSummary(s, MON, TODAY).refs.filter(function (r) { return r.key === 'teoria'; })[0];
  eq(ref.have, 1); eq(ref.want, 3);
});

console.log('\nDemonstrações');
var DM = C.demos;
function pcset(arr) { return arr.map(function (x) { return ((x % 12) + 12) % 12; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort(function (a, b) { return a - b; }).join(','); }
test('Formas de acorde no violão têm exatamente as notas do acorde', function () {
  ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'Bb', 'Eb', 'Ab', 'F#', 'Db'].forEach(function (r) {
    ['7M', 'm7', '7', 'm7(b5)'].forEach(function (q) {
      [6, 5].forEach(function (st) {
        var sh = DM.chordShape(T.chordSymbol(T.note(r), q), st, 5);
        eq(pcset(sh.map(function (d) { return d.midi; })), pcset(T.chordNotes(r, q).map(T.pc)), r + q + ' corda ' + st);
        sh.forEach(function (d) { ok(d.fret >= 0 && d.fret <= 17, 'casa fora do braço'); });
        eq(sh.filter(function (d) { return d.label === '1'; })[0].string, st, 'fundamental na corda certa');
      });
    });
  });
});
test('Posição de escala: uma oitava, notas da escala, subindo', function () {
  ['C', 'G', 'D', 'A', 'E', 'F', 'Bb', 'Eb'].forEach(function (k) {
    [6, 5].forEach(function (st) {
      var ns = DM.scalePosition(k, st, 5);
      eq(ns.length, 8, k + ' corda ' + st);
      eq(pcset(ns.map(function (n) { return n.midi; })), pcset(T.majorScale(k).map(T.pc)));
      eq(ns[7].midi - ns[0].midi, 12);
      for (var i = 1; i < ns.length; i++) ok(ns[i].midi > ns[i - 1].midi);
    });
  });
});
test('Tríades nas cordas agudas e notas do acorde no baixo', function () {
  ['C', 'F', 'G', 'D', 'Bb'].forEach(function (k) {
    [0, 1, 2].forEach(function (inv) {
      var t = DM.triadTop(k, '', inv, 5);
      eq(pcset(t.map(function (d) { return d.midi; })), pcset(T.chordNotes(k, '').map(T.pc)), k + ' inversão ' + inv);
      eq(t[0].label, ['1', '3', '5'][inv]);
    });
  });
  ['Dm7', 'G7', 'C7M', 'Bm7(b5)', 'Ebm7', 'Ab7M'].forEach(function (sym) {
    var b = DM.bassChordTones(sym), want = T.chordNotes(sym.replace(/(7M|m7\(b5\)|m7|7)$/, ''), sym.match(/(7M|m7\(b5\)|m7|7)$/)[1]).map(T.pc);
    eq(b.map(function (d) { return ((d.midi % 12) + 12) % 12; }).join(','), [want[0], want[1], want[2]].join(','), sym);
  });
});
test('Todas as demonstrações desenham, em várias tonalidades', function () {
  Object.keys(DM.BUILDERS).forEach(function (gk) {
    ['C', 'G', 'D', 'F', 'Bb', 'Eb', 'A', 'E'].forEach(function (k) {
      var d = DM.forGuide(gk, k);
      ok(d.frames.length > 0 && d.title, gk);
      d.frames.forEach(function (f, i) {
        var svg = DM.draw(d, i);
        ok(/^<svg/.test(svg), gk + ' quadro ' + i + ' sem desenho');
        ok(!/NaN|undefined/.test(svg + f.caption), gk + ' ' + k + ' quadro ' + i);
        ok(f.caption && f.beats > 0, gk + ' quadro sem legenda');
        (f.sound || []).forEach(function (sn) { ok(sn.midi > 20 && sn.midi < 110, gk + ' som fora da faixa'); });
      });
    });
  });
});
test('Dedilhado da flauta: Si, Lá e Sol', function () {
  eq(DM.FLUTE.Si.keys.join(' '), 'th L1 R4'); eq(DM.FLUTE['Lá'].keys.join(' '), 'th L1 L2 R4'); eq(DM.FLUTE.Sol.keys.join(' '), 'th L1 L2 L3 R4');
});
test('Exercícios de instrumento importantes têm demonstração', function () {
  ['digitacao', 'escala-braco', 'triades-tetrades', 'progressoes', 'ii-v-i', 'arpejos', 'inversoes', 'samba-bossa', 'ritmo-metronomo',
   'baixo-alternancia', 'baixo-tonicas', 'linha-baixo', 'baixo-ritmo', 'flauta-emissao', 'flauta-notas-longas', 'flauta-digitacao',
   'teclado-cinco-dedos', 'teclado-triades', 'teclado-iivi', 'teclado-baixo-acordes', 'leitura'].forEach(function (k) { ok(DM.BUILDERS[k], 'sem demonstração: ' + k); });
});

console.log('\nMãos animadas');
var KEYS_T = ['C', 'G', 'D', 'A', 'E', 'F', 'Bb', 'Eb', 'Ab'];
test('Braço: toda nota presa tem dedo de 1 a 4, e dedo maior nunca fica atrás de dedo menor', function () {
  ['digitacao', 'escala-braco', 'triades-tetrades', 'progressoes', 'ii-v-i', 'arpejos', 'inversoes', 'improviso', 'baixo-tonicas', 'linha-baixo'].forEach(function (g) {
    KEYS_T.forEach(function (k) {
      DM.forGuide(g, k).frames.forEach(function (f, i) {
        if (f.kind !== 'fretboard') return;
        var on = (f.dots || []).filter(function (d) { return d.state !== 'ghost' && d.fret > 0; });
        on.forEach(function (d) { ok(d.finger >= 1 && d.finger <= 4, g + ' ' + k + ' quadro ' + i + ': sem dedo na casa ' + d.fret); });
        on.forEach(function (a) { on.forEach(function (b) {
          if (a.finger < b.finger) ok(a.fret <= b.fret, g + ' ' + k + ' quadro ' + i + ': dedo ' + b.finger + ' atrás do dedo ' + a.finger);
          if (a !== b && a.finger === b.finger) ok(a.fret === b.fret, g + ' ' + k + ': mesmo dedo em casas diferentes');
        }); });
      });
    });
  });
  DM.forGuide('digitacao', 'C').frames.forEach(function (f) { (f.dots || []).forEach(function (d) { if (d.state === 'on') eq(String(d.finger), d.label); }); });
});
test('Formas de tétrade: digitação fixa e possível (pestana só na mesma casa, abertura de até 4 casas)', function () {
  ['C7M', 'Cm7', 'C7', 'Cm7(b5)', 'F7M', 'Bbm7', 'E7', 'F#m7(b5)'].forEach(function (sym) {
    [6, 5].forEach(function (st) {
      var sh = DM.chordShape(sym, st, 5), frets = sh.map(function (d) { return d.fret; });
      ok(Math.max.apply(null, frets) - Math.min.apply(null, frets) <= 3, sym + ' abertura');
      sh.forEach(function (d) { ok(d.finger >= 1 && d.finger <= 4, sym + ' sem dedo'); });
      sh.forEach(function (a) { sh.forEach(function (b) { if (a !== b && a.finger === b.finger) ok(a.fret === b.fret, sym + ': mesmo dedo em casas diferentes'); }); });
    });
  });
});
test('Mão direita: alternância i-m no baixo e p-i-m-a no arpejo do violão', function () {
  var fr = DM.forGuide('baixo-alternancia', 'C').frames;
  fr.forEach(function (f, i) { ok(f.pluck, 'quadro ' + i + ' sem mão direita'); eq(f.pluck.finger, i % 2 ? 'm' : 'i'); eq(f.pluck.string, f.dots[0].string); });
  DM.forGuide('arpejos', 'C').frames.forEach(function (f) {
    var on = f.dots.filter(function (d) { return d.state === 'on'; })[0];
    ok(f.pluck && f.pluck.string === on.string, 'arpejo sem mão direita');
    eq(f.pluck.finger, on.string >= 4 ? 'p' : { 3: 'i', 2: 'm', 1: 'a' }[on.string]);
  });
});
test('Teclado: toda tecla tocada tem dedo de 1 a 5 e mão definida', function () {
  ['teclado-cinco-dedos', 'teclado-triades', 'teclado-campo', 'teclado-baixo-acordes', 'teclado-iivi'].forEach(function (g) {
    KEYS_T.forEach(function (k) {
      DM.forGuide(g, k).frames.forEach(function (f, i) {
        if (f.kind !== 'keyboard') return;
        var keys = DM.kbFingers(f.keys).filter(function (x) { return x.state === 'on'; });
        keys.forEach(function (x) { ok(x.finger >= 1 && x.finger <= 5 && (x.hand === 'L' || x.hand === 'R'), g + ' ' + k + ' quadro ' + i); });
        ['L', 'R'].forEach(function (h) {
          var hk = keys.filter(function (x) { return x.hand === h; }).sort(function (a, b) { return a.midi - b.midi; });
          for (var j = 1; j < hk.length; j++) ok(h === 'R' ? hk[j].finger > hk[j - 1].finger : hk[j].finger < hk[j - 1].finger, g + ' ' + k + ': dedos fora de ordem');
        });
      });
    });
  });
});
test('Cinco dedos no teclado: o dedo da mão é o número escrito na tecla', function () {
  DM.forGuide('teclado-cinco-dedos', 'D').frames.forEach(function (f) {
    DM.kbFingers(f.keys).forEach(function (k) { if (k.label) eq(String(k.finger), k.label); });
  });
});
test('Braço: o dedo que paira fica sobre a nota que ele vai tocar', function () {
  var d = DM.forGuide('baixo-tonicas', 'C'), f = d.frames[1], svg = DM.draw(d, 1);
  var ghost5 = f.dots.filter(function (x) { return x.label === '5'; })[0];
  ok(ghost5.finger, 'quinta sem dedo');
  ok(DM.leftHandLayout(f, { y: function (s) { return s * 10; }, top: 60, from: 0, to: 12, colX: function (fr) { return fr * 10; } })[ghost5.finger].x === ghost5.fret * 10, 'dedo da quinta não paira sobre ela');
});
test('Desenho: mãos aparecem nos quatro instrumentos e somem quando desligadas', function () {
  [['digitacao', 'hand-l'], ['baixo-alternancia', 'hand-r'], ['teclado-cinco-dedos', 'hand-kb'], ['flauta-digitacao', 'hand-fl']].forEach(function (x) {
    var d = DM.forGuide(x[0], 'C');
    ok(DM.draw(d, 1).indexOf(x[1]) >= 0, x[0] + ' sem mão');
    ok(DM.draw(d, 1, { hands: false }).indexOf(x[1]) < 0, x[0] + ' mão não some');
  });
  var fl = DM.draw(DM.forGuide('flauta-digitacao', 'C'), 0);
  eq((fl.match(/class="fl-finger /g) || []).length, 8, 'flauta: 8 dedos');
});

console.log('\nPercepção');
var EAR_SEMIS = { 'uníssono': 0, '2ª menor': 1, '2ª maior': 2, '3ª menor': 3, '3ª maior': 4, '4ª justa': 5, 'trítono': 6, '5ª justa': 7, '6ª menor': 8, '6ª maior': 9, '7ª menor': 10, '7ª maior': 11, '8ª justa': 12 };
function earSkills() { return Object.keys(C.drills.SKILLS).filter(function (k) { return /^ouvido-/.test(k); }); }
test('Questões de ouvido são válidas e tocáveis', function () {
  var rng = seeded(303), ks = earSkills();
  ok(ks.length >= 17, ks.length + ' tipos de ouvido');
  ks.forEach(function (sk) {
    for (var i = 0; i < 300; i++) {
      var q = C.drills.makeQuestion(sk, rng);
      ok((q.audio && q.audio.length) || q.staff, sk + ' sem áudio nem pauta');
      (q.audio || []).forEach(function (ev) {
        ok(ev.at >= 0 && ev.dur > 0, sk + ' evento sem tempo');
        ev.notes.forEach(function (m) { ok(m >= 36 && m <= 96 && Math.round(m) === m, sk + ' nota fora da faixa: ' + m); });
      });
      if (q.input === 'keyboard') { ok(q.answerSeq.length >= 3 && q.answerSeq.length <= 5, sk); continue; }
      ok(q.options.length >= 2 && q.options.length <= 4, sk + ' opções');
      eq(new Set(q.options).size, q.options.length, sk + ' opções repetidas');
      ok(q.options.indexOf(q.answer) >= 0, sk + ' resposta fora das opções');
      ok(!/undefined|NaN/.test(q.prompt + q.options.join() + q.explain), sk);
    }
  });
});
test('O som tocado corresponde à resposta (intervalos, acordes, graus, progressões)', function () {
  var rng = seeded(404);
  for (var i = 0; i < 300; i++) {
    ['ouvido-int-1', 'ouvido-int-2', 'ouvido-int-3', 'ouvido-int-harm'].forEach(function (sk) {
      var q = C.drills.makeQuestion(sk, rng), ns = q.audio.map(function (e) { return e.notes; });
      var a = ns[0][0], b = ns.length > 1 ? ns[1][0] : ns[0][1];
      eq(Math.abs(b - a), EAR_SEMIS[q.answer], sk + ': ' + q.answer);
    });
    ['ouvido-acorde-1', 'ouvido-acorde-2', 'ouvido-tetrade'].forEach(function (sk) {
      var q = C.drills.makeQuestion(sk, rng), notes = q.audio[q.audio.length - 1].notes;
      var rel = notes.map(function (m) { return (m - q.check.rootMidi + 120) % 12; }).sort(function (x, y) { return x - y; }).join(',');
      eq(rel, q.check.shape, sk + ' ' + q.answer);
    });
    var g = C.drills.makeQuestion('ouvido-grau-2', rng), last = g.audio[g.audio.length - 1].notes[0];
    eq((last - g.check.tonicMidi + 120) % 12, [0, 2, 4, 5, 7, 9, 11][g.check.degree - 1], 'grau ' + g.answer);
    var p = C.drills.makeQuestion('ouvido-prog-2', rng);
    eq(p.answer, p.check.degrees[p.check.ask], 'progressão');
  }
});
test('Ditado: resposta no teclado com a sequência tocada', function () {
  var rng = seeded(505);
  for (var i = 0; i < 100; i++) {
    var q = C.drills.makeQuestion('ouvido-ditado', rng);
    eq(q.input, 'keyboard');
    var melody = q.audio.filter(function (e) { return e.melody; }).map(function (e) { return e.notes[0]; });
    eq(melody.join(','), q.answerSeq.join(','));
    q.answerSeq.forEach(function (m) { ok(m >= q.keyRange[0] && m <= q.keyRange[1], 'nota fora do teclado'); });
  }
});
test('Revisão: referências de música só em intervalos subindo e melódicos', function () {
  var rng = seeded(606);
  for (var i = 0; i < 400; i++) {
    var q = C.drills.makeQuestion('ouvido-int-3', rng);
    if (q.check.down) ok(!/Referência/.test(q.explain), 'referência em intervalo descendente: ' + q.explain);
    var h = C.drills.makeQuestion('ouvido-int-harm', rng);
    ok(!/Referência/.test(h.explain), 'referência em intervalo harmônico');
    ok(/juntas, a \d+ semitons/.test(h.explain), h.explain);
  }
});
test('Revisão: ditado começa na tônica e o teclado vai de tônica a tônica', function () {
  var rng = seeded(707);
  for (var i = 0; i < 100; i++) {
    var q = C.drills.makeQuestion('ouvido-ditado', rng);
    eq(q.answerSeq[0], q.keyRange[0], 'primeira nota não é a tônica de baixo');
    eq(q.keyRange[1] - q.keyRange[0], 12);
    ok(/agudo/.test(q.answer) || q.answerSeq.every(function (m) { return m < q.keyRange[1]; }), 'oitava aguda sem indicação: ' + q.answer);
  }
});
test('Trilha de percepção: unidades, semana, prova e revisão própria', function () {
  var B = C.books, list = B.unitsOf('ouvido');
  ok(list.length >= 17); eq(list[0].id, 'o-altura');
  list.forEach(function (u) { u.skills.forEach(function (sk) { ok(C.drills.SKILLS[sk], sk); }); });
  var s = K.createState(TODAY);
  eq(s.theory.current.ouvido, 'o-altura');
  eq(K.weekUnits(s, TODAY, TODAY).ouvido.id, 'o-altura');
  var sess = K.buildSession(s, 'prova', 'o-altura', TODAY, seeded(9));
  K.recordAttempt(s, sess, sess.questions.map(function () { return true; }), 1, TODAY);
  eq(s.theory.current.ouvido, 'o-int-1');
  var rv = K.buildSession(s, 'revisao-ouvido', null, TODAY, seeded(10));
  eq(rv.questions.length, 15);
  ok(rv.questions.every(function (q) { return /^ouvido-/.test(q.skill); }), 'revisão de ouvido misturou teoria');
  var old = K.createState(TODAY); delete old.theory.current.ouvido;
  eq(K.migrate(JSON.parse(JSON.stringify(old))).theory.current.ouvido, 'o-altura');
});

console.log('\nAba Ouvido');
test('Categorias de treino livre cobrem toda a trilha de percepção', function () {
  var cats = C.ear.CATEGORIES, seen = {};
  ok(Object.keys(cats).length >= 6);
  Object.keys(cats).forEach(function (k) { cats[k].units.forEach(function (u) { ok(C.books.unitById(u), u); seen[u] = 1; }); });
  C.books.unitsOf('ouvido').forEach(function (u) { ok(seen[u.id], 'unidade sem categoria: ' + u.id); });
});
test('Treino livre usa só unidades liberadas (ou a primeira da categoria)', function () {
  var s = K.createState(TODAY);
  var sess = K.buildSession(s, 'livre', 'intervalos', TODAY, seeded(1));
  eq(sess.questions.length, 12);
  ok(sess.questions.every(function (q) { return q.skill === 'ouvido-int-1'; }), 'usou unidade não liberada');
  s.theory.current.ouvido = 'o-int-3';
  var s2 = K.buildSession(s, 'livre', 'intervalos', TODAY, seeded(2));
  ok(s2.questions.some(function (q) { return q.skill === 'ouvido-int-3'; }));
  ok(!s2.questions.some(function (q) { return q.skill === 'ouvido-int-harm'; }), 'harmônico ainda não liberado');
  var r = K.recordAttempt(s, s2, s2.questions.map(function () { return true; }), 60000, TODAY);
  eq(r.attempt.category, 'intervalos'); eq(r.attempt.unitId, null); ok(!r.mastered);
});
test('Treino da unidade da semana marca o bloco de percepção do dia; treino livre não', function () {
  var s = K.createState(MON), tue = '2026-12-15', fri = '2026-12-18', sun = '2026-12-20';
  var unit = K.weekUnits(s, tue, tue).ouvido.id;
  eq(K.earBlockFor(s, tue, 'treino', unit).id, 'ter-t2');
  eq(K.earBlockFor(s, tue, 'treino', 'o-modos'), null, 'outra unidade marcou');
  eq(K.earBlockFor(s, tue, 'livre', null), null, 'treino livre marcou');
  eq(K.earBlockFor(s, fri, 'prova', unit).id, 'sex-t2');
  eq(K.earBlockFor(s, sun, 'revisao-ouvido', null).id, 'dom-t2');
  eq(K.earBlockFor(s, '2026-12-19', 'treino', unit), null, 'sábado não tem bloco de percepção');
});

console.log('\nOuvido por níveis');
test('Catálogo do Ouvido: categorias, tipos e níveis com questões válidas', function () {
  var hub = C.ear.HUB, ids = {};
  ok(hub.length >= 5);
  hub.forEach(function (cat) {
    ok(cat.types.length >= 1, cat.id);
    cat.types.forEach(function (tp) {
      ok(tp.levels.length >= 1, cat.id + '/' + tp.id);
      tp.levels.forEach(function (lv) {
        ok(/^[a-z0-9-]+$/.test(lv.id), 'id inválido para endereço: ' + lv.id);
        ok(!ids[lv.id], 'nível repetido: ' + lv.id); ids[lv.id] = 1;
        ok(C.drills.SKILLS[lv.skill], 'nível sem gerador: ' + lv.id);
        var rng = seeded(lv.id.length * 31);
        for (var i = 0; i < 60; i++) {
          var q = C.drills.makeQuestion(lv.skill, rng);
          if (q.input === 'keyboard') continue;
          ok(q.options.indexOf(q.answer) >= 0 && new Set(q.options).size === q.options.length && q.options.length >= 2, lv.id + ' opções');
          ok((q.audio && q.audio.length) || q.staff, lv.id + ' sem som nem pauta');
        }
      });
    });
  });
  ok(C.ear.levelById('int-set-a-1'));
});
test('Leitura na pauta: intervalo, acorde e escala batem com a teoria', function () {
  var rng = seeded(909);
  for (var i = 0; i < 200; i++) {
    var q = C.drills.makeQuestion(C.ear.levelById('int-read-2').skill, rng), n = q.staff.notes;
    var span = (n[1].oct * 7 + n[1].l) - (n[0].oct * 7 + n[0].l);
    eq(T.intervalName(n[0], n[1], span >= 7 ? 1 : 0).label, q.answer, 'intervalo na pauta');
    ok(n[1].oct * 7 + n[1].l > n[0].oct * 7 + n[0].l, 'segunda nota não está acima');
    ok(n.every(function (x) { return Math.abs(x.a) <= 1; }), 'dobrado na leitura de intervalo');
    var c = C.drills.makeQuestion(C.ear.levelById('acd-read-1').skill, rng);
    eq(c.staff.notes.map(function (x) { return T.pc(x); }).join(','), T.chordNotes(c.check.root, c.check.quality).map(T.pc).join(','), 'acorde na pauta');
    ok(c.staff.stack, 'acorde deve ser desenhado empilhado');
    var e = C.drills.makeQuestion(C.ear.levelById('esc-read-1').skill, rng);
    eq(e.staff.notes.length, 8);
    eq(e.staff.notes.map(function (x) { return T.pt(x); }).join(' '), e.check.notes.join(' '), 'escala na pauta');
  }
});
test('Revisão: textos e opções coerentes com cada nível', function () {
  ok(/I-IV-V-I/.test(C.drills.SKILLS[C.ear.levelById('har-prog-1').skill].label), 'algarismos romanos em minúsculas');
  var rng = seeded(1212), s1one = false;
  for (var i = 0; i < 400; i++) {
    ['int-read-1', 'int-read-3'].forEach(function (id) {
      var q = C.drills.makeQuestion(C.ear.levelById(id).skill, rng);
      ok(!q.options.some(function (o) { return /aumentad|diminut/.test(o); }), id + ': ' + q.options.join(' / '));
    });
    var q2 = C.drills.makeQuestion(C.ear.levelById('int-set-k-1').skill, rng);
    ok(!/\b1 semitons/.test(q2.explain), q2.explain);
    var c = C.drills.makeQuestion(C.ear.levelById('int-cmp-g-1').skill, rng);
    if (c.check.s1 === 1) s1one = true;
  }
  ok(s1one, 'a 2ª menor nunca aparece como primeiro intervalo');
  ok(!/Todos os modos/.test(C.ear.levelById('esc-id-6').title) || C.drills.makeQuestion(C.ear.levelById('esc-id-6').skill, seeded(1)).options, 'título promete todos os modos');
  ok(!/^Todos os modos$/.test(C.ear.levelById('esc-id-6').title), 'título promete todos os modos sem o lócrio');
});
test('Padrão de mercado: intervalos por conjuntos com nome, em três direções', function () {
  var lists = C.ear.HUB.filter(function (c) { return c.id === 'intervalos'; })[0].types;
  var ident = lists.filter(function (t) { return t.id === 'identificacao'; })[0].levels;
  ok(ident.length >= 33, ident.length + ' níveis de identificação');
  var rng = seeded(4242);
  ident.forEach(function (lv) {
    ok(lv.set && lv.set.length >= 2, lv.id + ' sem conjunto');
    for (var i = 0; i < 80; i++) {
      var q = C.drills.makeQuestion(lv.skill, rng);
      ok(lv.set.indexOf(q.check.semis) >= 0, lv.id + ' tocou fora do conjunto: ' + q.check.semis);
      var ev = q.audio;
      if (lv.mode === 'harm') eq(ev.length, 1, lv.id + ' harmônico deveria tocar junto');
      if (lv.mode === 'up') ok(ev[1].notes[0] > ev[0].notes[0], lv.id + ' deveria subir');
      if (lv.mode === 'down') ok(ev[1].notes[0] < ev[0].notes[0], lv.id + ' deveria descer');
      q.options.forEach(function (o) { ok(lv.set.map(function (x) { return C.ear.INT[x]; }).indexOf(o) >= 0, lv.id + ' opção fora do conjunto: ' + o); });
    }
  });
  ok(/^5ª/.test(ident[0].title) && /8ª/.test(ident[0].title), 'primeiro nível deveria ser 5ª e 8ª: ' + ident[0].title);
  var cmp = lists.filter(function (t) { return t.id === 'comparacao'; })[0].levels;
  cmp.forEach(function (lv) {
    for (var i = 0; i < 60; i++) {
      var q = C.drills.makeQuestion(lv.skill, rng);
      ok(lv.set.indexOf(q.check.s1) >= 0 && lv.set.indexOf(q.check.s2) >= 0, lv.id + ' comparação fora do conjunto');
      eq(q.answer, q.check.s1 > q.check.s2 ? 'O primeiro' : q.check.s2 > q.check.s1 ? 'O segundo' : 'Os dois são iguais');
    }
  });
});
test('Níveis novos não reaproveitam ids de níveis antigos com outro conteúdo', function () {
  var old = ['int-id-a-1', 'int-id-a-2', 'int-id-a-3', 'int-id-b-1', 'int-id-b-2', 'int-id-b-3', 'int-id-c-1', 'int-id-c-2', 'int-id-c-3', 'har-grau-1', 'har-grau-2', 'har-grau-3'];
  old.forEach(function (id) { eq(C.ear.levelById(id), null, id + ' reaproveitado'); });
});
test('Pares de progressão: a explicação aponta o acorde que muda', function () {
  var lv = C.ear.levelById('har-prog-0'), rng = seeded(31), seen = {};
  for (var i = 0; i < 300; i++) {
    var q = C.drills.makeQuestion(lv.skill, rng);
    seen[q.answer] = q.explain;
  }
  ok(/1º acorde/.test(seen['II – V – I'] || seen['IV – V – I']), 'II-V-I × IV-V-I difere no 1º acorde');
  ok(/3º acorde/.test(seen['I – VI – IV – V'] || seen['I – VI – II – V']) && !/2º/.test(seen['I – VI – IV – V'] || seen['I – VI – II – V']), 'I-VI-IV-V × I-VI-II-V difere só no 3º');
  ok(/2º e o 3º acordes/.test(seen['I – IV – V – I'] || seen['I – V – IV – I']), 'I-IV-V-I × I-V-IV-I difere no 2º e 3º');
});
test('Leitura de quartas, quintas e oitavas tem 4 opções, e a resposta é sempre justa', function () {
  var lv = C.ear.levelById('int-read-b'), rng = seeded(88);
  for (var i = 0; i < 200; i++) {
    var q = C.drills.makeQuestion(lv.skill, rng);
    eq(q.options.length, 4, 'opções: ' + q.options.join(' / '));
    ok(/justa/.test(q.answer), 'resposta fora do nível: ' + q.answer);
  }
});
test('Níveis antigos do Ouvido saem das listas de acerto; os atuais continuam', function () {
  ok(!C.drills.skillListed('ouvido-n-int-cmp-1'));
  ok(C.drills.skillListed('ouvido-n-int-set-a-1'));
  ok(C.drills.skillListed('ouvido-n-custom-intervalos'));
  ok(C.drills.skillListed('ouvido-altura'));
});
test('Treino personalizado ignora intervalos e direção inválidos', function () {
  var rng = seeded(12);
  for (var i = 0; i < 100; i++) {
    var q = C.ear.customIntervalQ(rng, { intervals: [4, 99, 0, '7', 7], mode: 'xyz' });
    ok([4, 7].indexOf(q.check.semis) >= 0, 'tocou ' + q.check.semis);
    ok(q.options.every(function (o) { return typeof o === 'string' && o; }), 'opção vazia');
    ok(!q.check.down && !q.check.harm, 'direção inválida deveria virar subindo');
    var f = C.ear.customIntervalQ(rng, { intervals: [4, 99] });
    ok([4, 7, 12].indexOf(f.check.semis) >= 0, 'um só intervalo válido deveria voltar ao padrão');
  }
});
test('Padrão de mercado: graus um de cada vez', function () {
  var graus = C.ear.HUB.filter(function (c) { return c.id === 'harmonia'; })[0].types.filter(function (t) { return t.id === 'graus'; })[0].levels;
  eq(graus[0].degrees.join(','), '1,5');
  eq(graus[graus.length - 1].degrees.length, 7);
  for (var k = 1; k < graus.length; k++) eq(graus[k].degrees.length, graus[k - 1].degrees.length + 1, 'deveria acrescentar um grau por nível');
  var rng = seeded(77);
  graus.forEach(function (lv) { for (var i = 0; i < 50; i++) { var q = C.drills.makeQuestion(lv.skill, rng); ok(lv.degrees.indexOf(q.check.degree) >= 0); } });
});
test('Treino personalizado de intervalos: só o que foi escolhido, e fica salvo', function () {
  var s = K.createState(TODAY);
  s.earCustom = { intervals: [3, 4], mode: 'down' };
  var sess = K.buildSession(s, 'custom', 'intervalos', TODAY, seeded(5));
  eq(sess.questions.length, 12);
  sess.questions.forEach(function (q) { ok([3, 4].indexOf(q.check.semis) >= 0); ok(q.check.down); });
  K.recordAttempt(s, sess, sess.questions.map(function () { return true; }), 1, TODAY);
  eq(K.levelBest(s, 'custom-intervalos'), 100);
  var back = S.fromDocs(JSON.parse(JSON.stringify(S.toDocs(s))), TODAY);
  eq(back.earCustom.intervals.join(','), '3,4'); eq(back.earCustom.mode, 'down');
});
test('Treino por nível guarda o melhor resultado de cada nível', function () {
  var s = K.createState(TODAY);
  var sess = K.buildSession(s, 'nivel', 'acd-id-a-3', TODAY, seeded(3));
  eq(sess.questions.length, 12);
  ok(sess.questions.every(function (q) { return q.skill === C.ear.levelById('acd-id-a-3').skill; }));
  K.recordAttempt(s, sess, sess.questions.map(function (q, i) { return i < 6; }), 60000, TODAY);
  var s2 = K.buildSession(s, 'nivel', 'acd-id-a-3', TODAY, seeded(4));
  K.recordAttempt(s, s2, s2.questions.map(function (q, i) { return i < 10; }), 60000, TODAY);
  eq(K.levelBest(s, 'acd-id-a-3'), 83);
  eq(K.levelBest(s, 'int-set-a-1'), null);
  eq(s.drills[1].level, 'acd-id-a-3');
});

console.log('\nAulas das unidades');
function lessonText(L) {
  var out = [L.intro, L.example].concat(L.points);
  L.sections.forEach(function (s) { out.push(s.title); out = out.concat(s.body || []); if (s.figure) out.push(JSON.stringify(s.figure)); });
  return out.join(' ');
}
test('Toda unidade da trilha tem aula, e toda aula é de uma unidade', function () {
  C.books.UNITS.forEach(function (u) { ok(C.lessons.forUnit(u.id), 'sem aula: ' + u.id); });
  Object.keys(C.lessons.BY_ID).forEach(function (k) { ok(C.books.unitById(k), 'aula sem unidade: ' + k); });
});
test('Aulas no formato: 450 a 950 palavras, 3 a 6 seções, figuras válidas', function () {
  Object.keys(C.lessons.BY_ID).forEach(function (k) {
    var L = C.lessons.BY_ID[k], words = [L.intro].concat.apply([L.intro], L.sections.map(function (s) { return s.body || []; })).join(' ').split(/\s+/).length;
    ok(words >= 450 && words <= 950, k + ': ' + words + ' palavras');
    ok(L.sections.length >= 3 && L.sections.length <= 6, k + ': seções');
    ok(L.points.length >= 3 && L.points.length <= 6, k + ': pontos');
    var figs = L.sections.filter(function (s) { return s.figure; });
    ok(figs.length >= 1, k + ': sem figura');
    figs.forEach(function (s) { var e = C.figures.validate(s.figure); ok(!e.length, k + ' / ' + s.title + ': ' + e.join('; ')); });
  });
});
test('Aulas não pedem canto, não citam página e usam a cifra Chediak do menor com 7ª maior', function () {
  Object.keys(C.lessons.BY_ID).forEach(function (k) {
    var all = lessonText(C.lessons.BY_ID[k]);
    ok(!/\bcant(ar|e|a|ando|ou)\b|solfej|entoa/i.test(all), k + ': pede para cantar');
    ok(!/\bp\. ?\d|\bcap\. ?[IVX\d]/.test(all), k + ': cita página ou capítulo');
    ok(!/\b[A-G][#b]?m7M\b/.test(all), k + ': use m(7M), como no Chediak');
  });
});
test('Aulas: no baixo de 4 cordas não existe 5ª nem 6ª corda', function () {
  Object.keys(C.lessons.BY_ID).forEach(function (k) {
    lessonText(C.lessons.BY_ID[k]).split(/(?<=\.)\s+/).forEach(function (fr) {
      if (/\b(no|do|ao) baixo\b/i.test(fr) && !/viol[ãa]o/i.test(fr)) ok(!/[56]ª corda/.test(fr), k + ': ' + fr);   /* "o baixo" também é a voz mais grave */
    });
    C.lessons.BY_ID[k].sections.forEach(function (s) {
      if (s.figure && s.figure.type === 'fretboard' && s.figure.inst === 'baixo') s.figure.dots.forEach(function (d) { ok(d.string <= 4, k + ': corda ' + d.string + ' no baixo'); });
    });
  });
});
test('Figuras: validação pega compasso que não fecha, nota inválida e corda inexistente', function () {
  var F = C.figures;
  ok(F.validate({ type: 'rhythm', meter: '3/4', items: ['minima', 'minima'], caption: 'legenda boa' }).length, 'compasso que não fecha');
  eq(F.validate({ type: 'rhythm', meter: '6/8', items: ['seminima.', 'colcheia', 'colcheia', 'colcheia'], caption: 'legenda boa' }).length, 0);
  ok(F.validate({ type: 'staff', clef: 'sol', notes: ['H4'], caption: 'legenda boa' }).length, 'nota inválida');
  ok(F.validate({ type: 'fretboard', inst: 'baixo', dots: [{ string: 5, fret: 3 }], caption: 'legenda boa' }).length, 'baixo sem 5ª corda');
  eq(F.parseNote('C4').midi, 60); eq(F.parseNote('Bb3').midi, 58); eq(F.parseNote('E#4').midi, 65);
});

console.log('\nPasso a passo dos exercícios');
test('Todo bloco das duas grades tem passo a passo', function () {
  [C.data.BASE, C.data.KEYS_ON].forEach(function (grid) {
    for (var i = 0; i < 7; i++) grid[i].forEach(function (b) { ok(GD.guideFor(b), 'sem guia: ' + b.id); });
  });
});
test('Os minutos dos passos somam a duração do bloco, em qualquer duração', function () {
  var s = K.createState(MON);
  [60, 90, 120].forEach(function (lvl) {
    K.setLevel(s, lvl, MON);
    for (var i = 0; i < 7; i++) K.planFor(s, K.addDays(MON, i)).forEach(function (b) {
      var gd = GD.guideFor(b, K.themeFor(s, MON));
      eq(gd.steps.reduce(function (a, x) { return a + x.minutes; }, 0), b.minutes, b.id + ' em ' + lvl);
      ok(gd.steps.every(function (x) { return x.minutes >= 1; }), b.id + ' tem passo com 0 min');
    });
  });
});
test('Os textos usam a tonalidade da semana e não deixam marcadores', function () {
  var s = K.createState(MON);
  var wk2 = K.addDays(MON, 7);   /* semana 2: Sol maior */
  var b = K.planFor(s, wk2).filter(function (x) { return x.id === 'seg-c2'; })[0];
  var gd = GD.guideFor(b, K.themeFor(s, wk2));
  ok(/Sol maior/.test(gd.goal), gd.goal);
  ok(/Fá♯/.test(gd.steps[1].text), gd.steps[1].text);
  var all = JSON.stringify(GD.GUIDES).match(/\{(\w+)\}/g) || [];
  var vars = GD.varsFor('C', 'G');
  all.forEach(function (m) { ok(vars[m.slice(1, -1)] !== undefined, 'marcador sem valor: ' + m); });
  var iivi = GD.guideFor({ id: 'qui-c3', minutes: 15 }, K.themeFor(s, MON));
  ok(/Fá\) desce meio tom para a terça de C7M \(Mi\)/.test(iivi.steps[1].text), iivi.steps[1].text);
});
test('Texto escrito por você no plano substitui o passo a passo', function () {
  var s = K.createState(MON);
  var blocks = K.planFor(s, MON);
  blocks[3].how = 'Meu exercício'; blocks[3].ownHow = true;
  K.saveDay(s, 0, blocks, MON);
  eq(GD.guideFor(K.planFor(s, MON)[3]), null);
  ok(GD.guideFor(K.planFor(s, MON)[4]), 'os outros continuam com guia');
});

console.log('\nArmazenamento e sincronização');
function sample() {
  var s = K.createState(MON);
  K.completeBlock(s, MON, K.planFor(s, MON)[0], 15, { note: 'ok' }, TODAY);
  K.addFreeLog(s, TODAY, { title: 'Odeon', instrument: 'violao', minutes: 25 }, TODAY);
  K.addIdea(s, { title: 'Choro em Ré' }, TODAY);
  s.dayNotes[TODAY] = { good: 'Arpejos', hard: '', next: 'Odeon' };
  s.weekNotes[MON] = { evidence: 'II-V-I em dois tons' };
  K.reschedule(s, MON, K.planFor(s, MON)[1], TODAY);
  K.setKeyboard(s, true, '2027-01-11');
  return s;
}
test('Estado vira documentos e volta igual', function () {
  var s = sample();
  var docs = S.toDocs(s);
  ok(docs.meta && docs['w_' + MON], 'faltou meta ou semana');
  eq(Object.keys(docs).filter(function (k) { return /^plan_/.test(k); }).length, 2);
  var back = S.fromDocs(JSON.parse(JSON.stringify(docs)), TODAY);
  eq(S.canon(S.toDocs(back)), S.canon(docs));
  eq(K.weekSummary(back, MON, TODAY).total, 40);
});
test('Junção em três vias preserva registros dos dois aparelhos na mesma semana', function () {
  var base = S.toDocs(sample());
  var a = S.fromDocs(JSON.parse(JSON.stringify(base)), TODAY);
  var b = S.fromDocs(JSON.parse(JSON.stringify(base)), TODAY);
  K.addFreeLog(a, TODAY, { title: 'A', minutes: 10 }, TODAY);
  K.addFreeLog(b, TODAY, { title: 'B', minutes: 20 }, TODAY);
  var merged = S.fromDocs(S.merge3(S.toDocs(a), base, S.toDocs(b)), TODAY);
  eq(K.daySummary(merged, TODAY, TODAY).studied, 25 + 10 + 20);
});

test('Trilha e treinos vão para o banco e voltam iguais', function () {
  var s = sample();
  K.weekUnits(s, TODAY, TODAY);
  var sess = K.buildSession(s, 'prova', 'a-pauta', TODAY, seeded(11));
  K.recordAttempt(s, sess, sess.questions.map(function () { return true; }), 50000, TODAY);
  s.theory.pageFixes['med:XI'] = '70–73';
  var docs = S.toDocs(s);
  ok(docs.meta.theory && docs.meta.theory.units['a-pauta'], 'trilha fora do meta');
  eq(Object.keys(docs['w_' + MON].drills).length, 1);
  var back = S.fromDocs(JSON.parse(JSON.stringify(docs)), TODAY);
  eq(S.canon(back.theory), S.canon(s.theory)); eq(S.canon(back.drills), S.canon(s.drills));
});
test('Treinos e trilha de dois aparelhos são juntados', function () {
  var base = S.toDocs(sample());
  var a = S.fromDocs(JSON.parse(JSON.stringify(base)), TODAY), b = S.fromDocs(JSON.parse(JSON.stringify(base)), TODAY);
  var sa = K.buildSession(a, 'prova', 'a-pauta', TODAY, seeded(12));
  K.recordAttempt(a, sa, sa.questions.map(function () { return true; }), 1, TODAY);
  var sb = K.buildSession(b, 'treino', 'a-pauta', TODAY, seeded(13));
  K.recordAttempt(b, sb, sb.questions.map(function () { return false; }), 1, TODAY);
  b.theory.pageFixes['med:II'] = '12–15';
  var m = S.fromDocs(S.merge3(S.toDocs(a), base, S.toDocs(b)), TODAY);
  eq(m.drills.length, 2, 'treinos');
  eq(m.theory.units['a-pauta'].status, 'dominada', 'domínio do aparelho A');
  eq(m.theory.pageFixes['med:II'], '12–15', 'correção de página do aparelho B');
  eq(m.theory.current.altura, 'a-semitom');
});

test('Dados de antes da trilha: ela começa hoje, não na data do primeiro uso', function () {
  var docs = S.toDocs(sample());
  delete docs.meta.theory;
  var s = S.fromDocs(JSON.parse(JSON.stringify(docs)), TODAY);
  eq(s.theory.startedAt, K.todayISO());
  ok(s.theory.startedAt !== s.settings.startDate || s.settings.startDate === K.todayISO());
});

/* Banco simulado com a mesma interface do db do claude.ai */
function FakeDb() {
  var docs = {}, listeners = [];
  function snap(prev, fromCache) {
    var ids = Object.keys(docs).sort();
    var changes = [];
    ids.forEach(function (id) {
      if (!(id in prev)) changes.push({ type: 'added', doc: d(id) });
      else if (prev[id] !== JSON.stringify(docs[id])) changes.push({ type: 'modified', doc: d(id) });
    });
    Object.keys(prev).forEach(function (id) { if (!(id in docs)) changes.push({ type: 'removed', doc: { id: id, exists: true, data: function () { return {}; } } }); });
    return { docs: ids.map(d), empty: !ids.length, size: ids.length, metadata: { fromCache: !!fromCache, hasPendingWrites: false }, docChanges: function () { return changes; } };
  }
  function d(id) { var body = JSON.parse(JSON.stringify(docs[id])); return { id: id, exists: true, data: function () { return body; } }; }
  function notify() {
    listeners.forEach(function (l) {
      var s = snap(l.prev, false);
      l.prev = {}; Object.keys(docs).forEach(function (id) { l.prev[id] = JSON.stringify(docs[id]); });
      if (s.docChanges().length) l.next(s);
    });
  }
  var writes = 0;
  return {
    docs: docs, writes: function () { return writes; },
    col: {
      doc: function (id) {
        return {
          set: function (b) { writes++; return new Promise(function (r) { setTimeout(function () { docs[id] = JSON.parse(JSON.stringify(b)); notify(); r(); }, 5); }); },
          delete: function () { writes++; return new Promise(function (r) { setTimeout(function () { delete docs[id]; notify(); r(); }, 5); }); }
        };
      },
      onSnapshot: function (next) {
        var l = { next: next, prev: {} };
        listeners.push(l);
        setTimeout(function () {
          var s = snap({}, false);
          Object.keys(docs).forEach(function (id) { l.prev[id] = JSON.stringify(docs[id]); });
          next(s);
        }, 20);
        return function () { listeners.splice(listeners.indexOf(l), 1); };
      }
    }
  };
}
function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
function device(db) {
  var dev = { state: K.createState(TODAY), status: '' };
  var base = S.toDocs(dev.state);
  dev.sync = S.createSync(db.col, {
    onState: function (st) { dev.state = st; }, onStatus: function (s) { dev.status = s; }, onError: function (m) { dev.error = m; }
  }, TODAY);
  dev.start = function () { dev.sync.start(dev.state, base); };
  dev.act = function (fn) { fn(dev.state); dev.sync.save(dev.state); };
  return dev;
}

var asyncTests = [
  ['Conta nova: nada é gravado até a primeira ação; depois grava plano, meta e semana', async function () {
    var db = FakeDb(), a = device(db);
    a.start(); await wait(60);
    eq(db.writes(), 0, 'gravou ao abrir');
    a.act(function (s) { K.addFreeLog(s, TODAY, { title: 'Violão', instrument: 'violao', minutes: 30 }, TODAY); });
    await wait(80);
    ok(db.docs.meta, 'sem meta'); ok(db.docs['w_' + MON], 'sem semana');
    ok(Object.keys(db.docs).some(function (k) { return /^plan_/.test(k); }), 'sem plano');
    eq(a.status, 'sincronizado');
  }],
  ['Dois aparelhos: o que um registra aparece no outro, sem perder nada', async function () {
    var db = FakeDb(), a = device(db);
    a.start(); await wait(60);
    a.act(function (s) { K.addFreeLog(s, TODAY, { title: 'A', minutes: 30 }, TODAY); });
    await wait(80);
    var b = device(db); b.start(); await wait(80);
    eq(K.daySummary(b.state, TODAY, TODAY).studied, 30, 'B não recebeu');
    eq(b.state.settings.startDate, a.state.settings.startDate);
    b.act(function (s) { K.addFreeLog(s, TODAY, { title: 'B', minutes: 20 }, TODAY); K.addIdea(s, { title: 'Ideia do celular' }, TODAY); });
    await wait(100);
    eq(K.daySummary(a.state, TODAY, TODAY).studied, 50, 'A não recebeu');
    eq(a.state.ideas.length, 1);
    a.act(function (s) { K.removeIdea(s, s.ideas[0].id); });
    await wait(100);
    eq(b.state.ideas.length, 0, 'exclusão não chegou');
  }],
  ['Registro feito antes do banco responder é juntado, não perdido', async function () {
    var db = FakeDb(), a = device(db);
    a.start(); await wait(60);
    a.act(function (s) { K.addFreeLog(s, TODAY, { title: 'A', minutes: 30 }, TODAY); s.settings.level = 90; });
    await wait(80);
    var c = device(db);
    var before = db.writes();
    c.start();
    c.act(function (s) { K.addFreeLog(s, TODAY, { title: 'Offline', minutes: 15 }, TODAY); });   /* antes do snapshot */
    await wait(10);
    eq(db.writes(), before, 'gravou antes de ler');
    await wait(120);
    eq(K.daySummary(c.state, TODAY, TODAY).studied, 45, 'junção local');
    eq(Object.keys(db.docs['w_' + MON].logs).length, 2, 'junção no banco');
    eq(K.daySummary(a.state, TODAY, TODAY).studied, 45, 'A não recebeu a junção');
    eq(c.state.planVersions.length, a.state.planVersions.length, 'plano duplicado');
  }],
  ['Sem internet, com cópia de visita anterior: registra e envia quando voltar', async function () {
    var db = FakeDb(), a = device(db);
    a.start(); await wait(60);
    a.act(function (s) { K.addFreeLog(s, TODAY, { title: 'A', minutes: 30 }, TODAY); });
    await wait(80);
    /* banco que só entrega a cópia local e guarda as gravações para depois */
    var queued = [];
    var offlineCol = {
      doc: function (id) { return { set: function (b) { return new Promise(function (r) { queued.push(function () { db.col.doc(id).set(b).then(r); }); }); }, delete: function () { return Promise.resolve(); } }; },
      onSnapshot: function (next) {
        var ids = Object.keys(db.docs);
        setTimeout(function () {
          next({ docs: ids.map(function (id) { var b = JSON.parse(JSON.stringify(db.docs[id])); return { id: id, exists: true, data: function () { return b; } }; }),
            empty: !ids.length, metadata: { fromCache: true }, docChanges: function () { return []; } });
        }, 5);
        return function () {};
      }
    };
    var c = { state: K.createState(TODAY) };
    var base = S.toDocs(c.state);
    c.sync = S.createSync(offlineCol, { onState: function (st) { c.state = st; }, onStatus: function (s) { c.status = s; } }, TODAY, { workOffline: true, loadTimeoutMs: 40 });
    c.sync.start(c.state, base);
    await wait(80);
    eq(c.status, 'offline');
    eq(K.daySummary(c.state, TODAY, TODAY).studied, 30, 'não mostrou a cópia');
    K.addFreeLog(c.state, TODAY, { title: 'No ônibus', minutes: 15 }, TODAY);
    c.sync.save(c.state);
    eq(queued.length, 1, 'não guardou para enviar');
    queued.forEach(function (f) { f(); });
    await wait(60);
    eq(Object.keys(db.docs['w_' + MON].logs).length, 2, 'não chegou ao banco');
    eq(K.daySummary(a.state, TODAY, TODAY).studied, 45, 'o outro aparelho não recebeu');
  }],
  ['Restaurar uma cópia substitui o banco sem duplicar', async function () {
    var db = FakeDb(), a = device(db);
    a.start(); await wait(60);
    a.act(function (s) { K.addFreeLog(s, TODAY, { title: 'Antes', minutes: 99 }, TODAY); });
    await wait(80);
    var restored = K.validateImport(K.exportData(sample())).state;
    a.state = restored; a.sync.save(restored);
    await wait(120);
    var b = device(db); b.start(); await wait(80);
    eq(K.weekSummary(b.state, MON, TODAY).total, 40);
    eq(b.state.ideas.length, 1);
  }]
];

(async function () {
  for (var i = 0; i < asyncTests.length; i++) {
    try { await asyncTests[i][1](); passed++; console.log('  ok  ' + asyncTests[i][0]); }
    catch (e) { failed++; console.log('  FALHOU  ' + asyncTests[i][0] + '\n        ' + e.message); }
  }
  console.log('\n' + passed + ' passaram, ' + failed + ' falharam\n');
  process.exit(failed ? 1 : 0);
})();
