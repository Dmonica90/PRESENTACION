/* Pasaporte CLIP · motor de la demo (JS vanilla, sin dependencias)
   Mapa de itinerario no lineal: 4 estaciones (L1–L4 del Plan Maestro), cada una con sus bloques. */
(function () {
  'use strict';
  var KEY = 'pasaporteClipDemo.v5';
  var A = 'assets/';
  var face = function (n) { return A + 'mentor/' + n + '.png'; };
  var icon = function (n) { return A + 'icons/' + n + '.png'; };
  var shot = function (n) { return A + 'product/' + n + '.jpg'; };
  var VIDEOS = ['fUKoPcL42QU', 'A4Xu2r4VNpU'];

  function blocks() {
    return { prof: { seen: [], open: null }, myth: { i: 0, ans: [] }, fric: { seen: [], open: null, q: null },
      fly: { n: 0, err: false }, mxq: { i: 0, ans: [] },
      cls: { placed: {}, sel: null, tried: {} }, dil: { i: 0, ans: [] },
      tour: { seen: [], open: null, pay: -1 }, mis: { i: 0, tries: [], solved: [] }, store: { open: null, solved: [], tries: {} },
      xapp: { seen: [], open: null }, xflow: { tab: 0, i: [0, 0], end: [false, false], done: false }, xcob: { sel: null, placed: {}, tried: {} }, xcirc: { step: 0, err: null },
      who: { i: 0, ans: [] }, ev: { i: 0, ans: [] }, gm: {}, perf: { show: false }, plan: { on: [] } };
  }
  function fresh() {
    var s = { lang: 'es', sound: true, name: '', hub: null, issued: null, screen: 'cold',
      st: null, step: 0, stamps: [null, null, null, null], just: null, replay: false,
      score: 0, streak: 0, best: 0, firstOk: 0, firstTotal: 0 };
    s.b = blocks(); return s;
  }
  var S = load() || fresh();
  var resumable = !!(S.name && S.hub && ['cold', 'title', 'checkin'].indexOf(S.screen) < 0);
  if (S.screen !== 'cold') { S.screen = 'title'; }

  function load() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* file:// sin storage */ } }

  var L = function () { return window.I18N[S.lang]; };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function fill(s) { return String(s).replace(/\{name\}/g, esc(S.name || 'Clipper')).replace('{pts}', S.score).replace('{n}', (S.st || 0) + 1); }
  function stampCount() { return S.stamps.filter(Boolean).length; }
  function fmtDate(ts) { return new Date(ts || Date.now()).toLocaleDateString(S.lang === 'es' ? 'es-MX' : 'en-US', { day: '2-digit', month: 'short', year: 'numeric' }); }

  /* Pasos de cada estación (L1 se adapta al Hub) */
  function steps(st) {
    if (st === 0) return S.hub === 'mx' ? ['mxIntro', 'mxStats', 'mxQuiz', 'flywheel', 'debrief'] : ['intro', 'mxData', 'mxClip', 'myth', 'friction', 'flywheel', 'debrief'];
    if (st === 1) return ext() ? ['l2Value', 'l2Eco', 'l2App', 'l2Flow', 'l2Cobro', 'l2Bono', 'l2Sort', 'l2Dil', 'debrief'] : ['l2Value', 'l2Sort', 'l2Dil', 'debrief'];
    if (st === 2) return ['l3Store', 'debrief'];
    return ['l4Case', 'l4Perf', 'l4Launch', 'l4Plan'];
  }
  /* China y Argentina recorren el producto completo del Innovation Lab en la Estación 2 */
  function ext() { return S.hub === 'cn' || S.hub === 'ar'; }
  function cur() { return S.screen === 'st' ? steps(S.st)[S.step] : S.screen; }
  function go(screen) { S.screen = screen; save(); render(); window.scrollTo(0, 0); }
  function enter(st) { S.st = st; S.step = 0; S.replay = !!S.stamps[st]; S.b = blocks(); go('st'); }
  function next() {
    if (S.screen !== 'st') return;
    if (S.step < steps(S.st).length - 1) { S.step++; go('st'); }
    else stampStation();
  }
  function stampStation() {
    if (!S.stamps[S.st]) { S.stamps[S.st] = Date.now(); S.just = S.st; }
    S.st = null; S.step = 0; go('map');
  }

  /* ── Sonido (WebAudio, sin archivos) ─────────────────── */
  var ctx;
  function tone(freq, dur, type, when, vol) {
    if (!S.sound) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      var t = ctx.currentTime + (when || 0), o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(vol || 0.18, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + dur);
    } catch (e) { /* sin audio */ }
  }
  var sfx = {
    ok: function () { tone(660, 0.12, 'triangle'); tone(990, 0.18, 'triangle', 0.1); },
    ko: function () { tone(180, 0.22, 'sawtooth', 0, 0.08); },
    click: function () { tone(520, 0.05, 'sine', 0, 0.08); },
    stamp: function () {
      if (!S.sound) return;
      try {
        ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
        var len = ctx.sampleRate * 0.25, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
        for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 4);
        var src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
        f.type = 'lowpass'; f.frequency.value = 900; g.gain.value = 0.9;
        src.buffer = buf; src.connect(f); f.connect(g); g.connect(ctx.destination); src.start();
        tone(90, 0.25, 'sine', 0, 0.35);
      } catch (e) { /* sin audio */ }
    },
    win: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.25, 'triangle', i * 0.11, 0.14); }); }
  };

  /* Puntaje: en una estación repetida no se vuelve a sumar */
  function award(ok, first) {
    if (ok) sfx.ok(); else sfx.ko();
    if (S.replay) { save(); return; }
    if (first) { S.firstTotal++; if (ok) S.firstOk++; }
    if (ok) { S.score += 50; S.streak++; S.best = Math.max(S.best, S.streak); }
    else { S.score = Math.max(0, S.score - 15); S.streak = 0; }
    save();
  }
  function announce(msg) { var el = document.getElementById('live'); if (el) { el.textContent = ''; setTimeout(function () { el.textContent = msg.replace(/<[^>]+>/g, ''); }, 30); } }
  function bump() { ['c-pts', 'c-str'].forEach(function (id) { var e = document.getElementById(id); if (e) { e.textContent = id === 'c-pts' ? S.score : S.streak; e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); } }); }
  function shake(el) { if (!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }

  /* ── Piezas de layout ────────────────────────────────── */
  function topbar() {
    var t = L().ui;
    return '<div class="topbar" role="toolbar" aria-label="Opciones">' +
      '<div class="seg" role="group" aria-label="Idioma / Language">' +
        '<button data-lang="es" aria-pressed="' + (S.lang === 'es') + '">ES</button>' +
        '<button data-lang="en" aria-pressed="' + (S.lang === 'en') + '">EN</button></div>' +
      '<div class="seg"><button data-act="sound" aria-pressed="' + S.sound + '" aria-label="' + t.sound + '">' + (S.sound ? '🔊' : '🔇') + ' ' + t.sound + '</button></div>' +
      (S.name ? '<div class="seg"><button data-act="reset" title="' + t.reset + '" aria-label="' + t.reset + '">↺</button></div>' : '') +
    '</div>';
  }
  function hud() {
    var t = L(), inSt = S.screen === 'st';
    var pct = Math.round((stampCount() + (inSt && !S.stamps[S.st] ? S.step / steps(S.st).length : 0)) / 4 * 100);
    var pills = t.stations.map(function (s, i) {
      var cls = S.stamps[i] ? 'done' : '';
      if (inSt && S.st === i) cls += ' on';
      return '<button class="st-pill ' + cls + '" data-station="' + i + '" title="' + s.stamp + '" aria-label="' + t.ui.station + ' ' + (i + 1) + ': ' + s.stamp + '">' + (S.stamps[i] ? '✔' : i + 1) + '<b> · ' + s.stamp + '</b></button>';
    }).join('');
    return '<header class="hud"><div class="hud-in">' +
      '<img class="hud-logo" src="' + A + 'logos/logo_mi_clip.png" alt="Mi Clip">' +
      '<div class="hud-title">' + (S.lang === 'es' ? 'Pasaporte CLIP' : 'CLIP Passport') + '<small>' + esc(S.name) + ' · ' + t.hubs[S.hub] + '</small></div>' +
      '<nav class="stations" aria-label="' + t.ui.station + '">' +
        '<button class="st-pill map-pill' + (S.screen === 'map' ? ' on' : '') + '" data-go="map">🗺<b> · ' + (S.lang === 'es' ? 'Mapa' : 'Map') + '</b></button>' + pills + '</nav>' +
      '<div class="counters" aria-live="polite">' +
        '<span class="counter" title="' + t.ui.points + '">⚡ <span data-bump id="c-pts">' + S.score + '</span></span>' +
        '<span class="counter" title="' + t.ui.streak + '">🔥 ×<span data-bump id="c-str">' + S.streak + '</span></span>' +
        '<span class="counter" id="c-stamps" title="' + t.ui.stamps + '">🔏 ' + stampCount() + '/4</span>' +
      '</div></div><div class="hud-progress"><i style="width:' + pct + '%"></i></div></header>';
  }
  function guide(img, bubble, gtitle) {
    return '<aside class="guide">' +
      '<img class="guide-logo" src="' + A + 'logos/logo_clip_principal.png" alt="Clip">' +
      '<img class="guide-mentor" src="' + face(img) + '" alt="Mentor C.L.I.P.">' +
      '<div class="guide-shadow"></div>' +
      '<div class="bubble" aria-live="polite"><span class="who">C.L.I.P.</span>' + bubble + '</div>' +
      '<h2 class="guide-title">' + gtitle + '</h2></aside>';
  }
  function stage(g, main, wide) {
    return hud() + '<div class="stage screen">' + g + '<main class="main"><div class="main-in' + (wide === 'x' ? ' wide xwide' : wide ? ' wide' : '') + '">' + main + '</div></main></div>';
  }
  function card(eyebrow, h, body) {
    var back = S.screen === 'st' ? '<button class="back-btn" data-back>' + L().ui.prev + '</button>' : '';
    return '<section class="card">' + back + '<p class="eyebrow">' + eyebrow + '</p><h2>' + h + '</h2>' + body + '</section>';
  }
  function foot(label, attr) { return '<div class="card-foot"><span></span><button class="btn btn-primary" ' + (attr || 'data-next') + '>' + label + '</button></div>'; }
  function dotsOf(items, ans, i, isOk) {
    return '<div class="dots" aria-hidden="true">' + items.map(function (_, k) { var x = ans[k]; return '<i class="' + (x === undefined || x === null ? (k === i ? 'on' : '') : (isOk(k, x) ? 'ok' : 'ko')) + '"></i>'; }).join('') + '</div>';
  }

  /* Cuestionario genérico (opciones A/B/C, una respuesta, feedback) */
  function quiz(key, items, opt) {
    var Q = S.b[key], i = Q.i, q = items[i], a = Q.ans[i], answered = a !== undefined, right = a === q.c, last = i === items.length - 1;
    var fb = answered ? (q.f || (right ? q.ok : q.ko)) : '';
    var body = '<div class="card-foot" style="margin-top:0"><span class="step-count">' + (opt.label ? opt.label + ' ' : '') + (i + 1) + ' / ' + items.length + (q.tag ? ' · <b class="qtag">' + q.tag + '</b>' : '') + '</span>' +
      dotsOf(items, Q.ans, i, function (k, x) { return x === items[k].c; }) + '</div>' +
      '<p class="qtext">' + q.q + '</p>' +
      '<div class="opts">' + q.o.map(function (o, k) {
        var cls = !answered ? '' : k === q.c ? 'ok' : k === a ? 'ko' : '';
        return '<button class="opt ' + cls + '" data-q="' + key + '" data-k="' + k + '" ' + (answered ? 'disabled' : '') + '><span class="l">' + 'ABC'[k] + '</span><span' + (opt.big ? ' class="big"' : '') + '>' + o + '</span></button>';
      }).join('') + '</div>' +
      (answered ? '<div class="fb ' + (right ? 'ok' : 'ko') + '" role="status"><b>' + (right ? '✔' : '✕') + '</b><span>' + fb + '</span></div>' +
        foot(last ? opt.cta : L().myth.nextCard, 'data-qnext="' + key + '"') : '');
    return { body: body, answered: answered, right: right };
  }

  /* ── Pantallas ───────────────────────────────────────── */
  var V = {};

  V.cold = function () {
    var t = L().cold, d = 0.5, p = function (txt, cls) { d += 0.9; return '<p class="' + (cls || '') + '" style="animation-delay:' + d + 's">' + txt + '</p>'; };
    return '<section class="cold screen"><div class="cold-card">' +
      '<p class="eyebrow" style="color:var(--orange-300)">' + t.eyebrow + '</p>' +
      '<div class="cold-time" aria-label="8:15 AM">8:15 <em>AM</em></div>' +
      p(t.t1) + p(t.t2, 'muted') + p(t.t3, 'muted') + p(t.t4, 'punch') +
      '<div class="cold-actions" style="animation-delay:' + (d + 0.8) + 's">' +
        '<button class="btn btn-primary" data-go="title">' + t.start + '</button>' +
        '<button class="btn btn-ghost" data-go="title">' + t.skip + '</button></div>' +
      '</div></section>';
  };

  V.title = function () {
    var t = L().title;
    return '<section class="title screen"><div>' +
      '<p class="eyebrow">' + t.eyebrow + '</p>' +
      '<h1>' + t.h1a + '<br>' + t.h1b + '<span class="dot" aria-hidden="true"></span></h1>' +
      '<p class="sub">' + t.sub + '</p>' +
      '<div class="title-actions"><button class="btn btn-white" data-go="checkin">' + t.cta + '</button>' +
        '<button class="btn btn-ghost" data-act="sound">' + (S.sound ? '🔊' : '🔇') + ' ' + L().ui.sound + ' ' + (S.sound ? L().ui.on : L().ui.off) + '</button></div>' +
      '<p class="meta">' + t.meta + '</p>' +
      (resumable ? '<p class="meta" style="margin-top:12px"><button class="link" data-go="map">' + t.resume + ' · ' + esc(S.name) + ' ➜</button></p>' : '') +
      '</div><div class="title-art">' +
        '<img class="mentor" src="' + face('front_happy') + '" alt="Mentor C.L.I.P.">' +
        '<div class="passport-mini"><img src="' + A + 'logos/logo_mi_clip.png" alt=""><div><small>' + t.mini.toUpperCase() + '</small>MX · CN · AR</div></div>' +
      '</div><p class="footnote">' + t.foot + '</p></section>';
  };

  V.checkin = function () {
    var t = L().checkin, ok = S.name.trim().length >= 2 && S.hub;
    var hubs = [['mx', '🇲🇽', t.mx, t.mxS], ['cn', '🇨🇳', t.cn, t.cnS], ['ar', '🇦🇷', t.ar, t.arS]].map(function (h) {
      return '<button class="hub" role="radio" aria-checked="' + (S.hub === h[0]) + '" data-hub="' + h[0] + '">' +
        '<span class="flag" aria-hidden="true">' + h[1] + '</span><span><b>' + h[2] + '</b><small>' + h[3] + '</small></span><span class="go" aria-hidden="true">→</span></button>';
    }).join('');
    return '<div class="stage full screen">' + guide('front_happy', t.bubble, t.gtitle) +
      '<main class="main" style="align-items:center"><div class="main-in" style="max-width:36rem">' +
      card(t.eyebrow, t.h, '<p class="lead">' + t.lead + '</p>' +
        '<label class="field"><span>' + t.name + '</span><input class="input" id="name" maxlength="30" autocomplete="given-name" placeholder="' + t.namePh + '" value="' + esc(S.name) + '"></label>' +
        '<div class="field"><span id="hub-l">' + t.hub + '</span><div class="hubs" role="radiogroup" aria-labelledby="hub-l">' + hubs + '</div></div>' +
        '<button class="btn btn-primary btn-block" id="issue" ' + (ok ? '' : 'disabled') + '>' + t.cta + '</button>') +
      '</div></main></div>';
  };

  /* ── MAPA · pasaporte abierto con itinerario ─────────── */
  var PINS = [ // % sobre assets/world.svg (Natural Earth, recortado)
    { x: 19.7, y: 39, c: 'MX' }, { x: 30.6, y: 82.3, c: 'AR' }, { x: 48, y: 20.8, c: 'EU' }, { x: 74.6, y: 29.9, c: 'CN' }];
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) { h = ((h << 5) - h) + s.charCodeAt(i); h |= 0; } return h; }
  function stampHTML(i, ts, hit) {
    var name = L().stations[i].stamp.toUpperCase();
    return '<div class="stamp' + (hit ? ' hit' : '') + '" role="img" aria-label="' + name + '"><div>' + name + '<em>' + fmtDate(ts) + '</em><em>✔ CLIP</em></div></div>';
  }
  function credential() {
    var t = L(), p = t.passport, num = 'CLIP-' + S.hub.toUpperCase() + '-' + String(Math.abs(hash(S.name)) % 9000 + 1000);
    var initials = S.name.trim().split(/\s+/).map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase();
    return '<div class="pp-page pp-cred"><div class="pp-head"><img src="' + A + 'logos/logo_clip_principal.png" alt="Clip"><span class="eyebrow">' + p.side1 + '</span></div>' +
      '<div class="pp-id"><div class="pp-photo" aria-hidden="true">' + esc(initials || 'C') + '</div><div class="pp-fields">' +
        '<div class="pp-f"><small>' + p.fName + '</small><b>' + esc(S.name) + '</b></div>' +
        '<div class="pp-f"><small>' + p.fHub + '</small><b>' + t.hubs[S.hub] + '</b></div>' +
        '<div class="pp-f"><small>' + p.fIssued + '</small><b>' + fmtDate(S.issued) + '</b></div>' +
        '<div class="pp-f"><small>' + p.fNo + '</small><b>' + num + '</b></div></div></div>' +
      '<div class="pp-score"><div><b>' + S.score + '</b><small>' + t.debrief.tPts + '</small></div><div><b id="pp-stamps">' + stampCount() + '/4</b><small>' + t.map.stampsOf + '</small></div><div><b>×' + S.best + '</b><small>' + t.debrief.tStreak + '</small></div></div>' +
      '<p class="pp-mrz">P&lt;CLIP&lt;' + esc(S.name.toUpperCase()).replace(/\s+/g, '&lt;') + '&lt;&lt;MX&lt;AR&lt;EU&lt;CN&lt;&lt;' + num.replace(/-/g, '') + '</p></div>';
  }
  function itinerary(hold) {
    var t = L(), m = t.map, rec = S.stamps.indexOf(null);
    var segs = [0, 1, 2].map(function (i) {
      var a = PINS[i], b = PINS[i + 1], mx = (a.x + b.x) / 2, my = Math.min(a.y, b.y) - 14;
      var d = 'M' + a.x * 10 + ' ' + a.y * 4.25 + ' Q' + mx * 10 + ' ' + my * 4.25 + ' ' + b.x * 10 + ' ' + b.y * 4.25;
      var inked = S.stamps[i] && hold !== i;
      return '<path class="seg-base" d="' + d + '"/><path class="seg-ink' + (inked ? ' on' : '') + '" id="seg-' + i + '" d="' + d + '" pathLength="100"/>';
    }).join('');
    var pins = PINS.map(function (p, i) {
      var done = S.stamps[i] && hold !== i, isRec = i === rec;
      return '<button class="pin' + (done ? ' done' : '') + (isRec ? ' rec' : '') + '" id="pin-' + i + '" data-station="' + i + '" style="--x:' + p.x + '%;--y:' + p.y + '%" aria-label="' + (i + 1) + ' · ' + t.cc[p.c] + ' · ' + t.stations[i].name + '">' +
        '<span class="pin-node">' + (done ? '✔' : i + 1) + '</span><span class="pin-cc">' + t.cc[p.c] + '</span></button>';
    }).join('');
    var rows = t.stations.map(function (s, i) {
      var done = S.stamps[i] && hold !== i, isRec = i === rec;
      var dur = i === 0 && S.hub === 'mx' ? 4 : i === 1 && ext() ? 14 : s.dur;
      var badge = done ? '<span class="stn-badge b-done">✔ ' + m.done + '</span>' : isRec ? '<span class="stn-badge b-play">● ' + m.rec + '</span>' : '<span class="stn-badge b-open">' + m.play + '</span>';
      var prio = i === 3 && S.hub === 'cn' ? '<span class="stn-badge b-prio">★ ' + t.passport.prio + '</span>' : '';
      return '<button class="stn-row' + (done ? ' done' : '') + (isRec ? ' rec' : '') + '" id="row-' + i + '" data-station="' + i + '">' +
        '<span class="stn-n">' + (done ? '✔' : i + 1) + '</span><span class="stn-txt"><small><i class="cc">' + PINS[i].c + '</i> ' + s.stamp + ' · ' + dur + ' ' + t.passport.min + (i === 0 && S.hub === 'mx' ? ' · Express' : '') + '</small><b>' + s.name.split(' · ')[0] + ' <span class="pin-long">· ' + s.name.split(' · ').slice(1).join(' · ') + '</span></b></span>' +
        '<span class="stn-badges">' + badge + prio + '</span><span class="pin-stamp" id="slot-' + i + '">' + (done ? stampHTML(i, S.stamps[i], false) : '') + '</span></button>';
    }).join('');
    return '<div class="pp-page pp-map"><div class="pp-head"><span class="eyebrow">' + t.passport.side2 + '</span><span class="legend">' + m.legend + '</span></div>' +
      '<div class="itinerary"><svg class="itin-svg" viewBox="0 0 1000 425" preserveAspectRatio="none" aria-hidden="true">' +
        '<defs><linearGradient id="ink" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ce0058"/><stop offset="1" stop-color="#fc4c02"/></linearGradient></defs>' +
        segs + '</svg>' + pins + '</div><div class="stn-list">' + rows + '</div></div>';
  }
  V.map = function () {
    var m = L().map, all = stampCount() === 4, hold = S.just;
    var bubble = all ? fill(m.bubbleAll) : hold !== null ? m.bubbleOne : fill(m.bubble);
    return stage(guide(all || hold !== null ? 'side_gino' : 'side_happy', bubble, m.gtitle),
      '<div class="passport">' + credential() + itinerary(hold) + '</div>' +
      '<div class="card-foot" id="map-foot"' + (all && hold === null ? '' : ' hidden') + ' style="justify-content:flex-end"><button class="btn btn-primary" data-go="complete">' + m.complete + '</button></div>', 'x');
  };

  /* ── Estación 1 · Conecta ─────────────────────────────── */
  V.intro = function () {
    var t = L().intro;
    return stage(guide('front_happy', t.bubble, t.gtitle), card(t.eyebrow, t.h, introBody(t.g, t.cta, t.lead)), true);
  };

  var THUMBS = ['yt_hecho', 'yt_taco'];
  function photo(n) { return A + 'photos/' + n + '.jpg'; }
  function ytVid(i) {
    var t = L().ctx, id = VIDEOS[i];
    return '<figure class="vid"><div class="vid-frame" id="vf-' + i + '">' +
      '<button class="vid-play" data-vid="' + i + '" aria-label="' + t.play + ': ' + t.v[i].t + '" style="background-image:url(' + photo(THUMBS[i]) + ')"><span class="vid-btn">▶</span></button></div>' +
      '<figcaption><b>' + t.v[i].t + '</b><small>' + t.v[i].s + ' · <a href="https://www.youtube.com/watch?v=' + id + '" target="_blank" rel="noopener">' + t.open + '</a></small><button class="vid-big" data-vbig="' + i + '">' + t.big + '</button></figcaption></figure>';
  }
  function introBody(goals, cta, lead) {
    return '<div class="intro-vid big"><p class="eyebrow">' + L().ctx.vidStart + '</p>' + ytVid(0) + '</div>' +
      (lead ? '<p class="lead">' + lead + '</p>' : '') + '<ul class="goals">' + goals.map(function (g, i) { return '<li><span class="n">' + (i + 1) + '</span><span>' + g + '</span></li>'; }).join('') + '</ul>' +
      '<div class="card-foot"><span></span><button class="btn btn-primary" data-next>' + cta + '</button></div>';
  }
  V.mxData = function () {
    var t = L().ctx;
    var figs = t.s.map(function (x) { return '<div class="fig"><b class="grad">' + x.v + '</b><p>' + x.p + '</p></div>'; }).join('');
    var why = t.why.map(function (w) { return '<div class="why"><img src="' + icon(w.i) + '" alt=""><div><b>' + w.h + '</b><p>' + w.p + '</p></div></div>'; }).join('');
    return stage(guide('side_question', t.dBubble, t.dGtitle), card(t.dEyebrow, t.dH,
      '<p class="lead">' + t.dLead + '</p>' +
      '<div class="hero-split"><figure class="hero-ph" style="background-image:url(' + photo('mercado') + ')"><figcaption><b>' + t.hero.v + '</b><span>' + t.hero.p + '</span></figcaption></figure>' +
      '<div class="figs">' + figs + '</div></div><p class="src">' + t.src + '</p>' +
      '<h3 class="sub-h">' + t.whyH + '</h3><div class="whys">' + why + '</div>' + foot(t.dCta)), true);
  };
  var PROF_PH = ['prof_digital', 'prof_influencer', 'prof_barrio', 'prof_consolidado'];
  V.mxClip = function () {
    var t = L().ctx, P = S.b.prof, all = P.seen.length === t.prof.length;
    var cards = t.prof.map(function (p, i) {
      var open = P.open === i, seen = P.seen.indexOf(i) > -1;
      return '<button class="prof' + (open ? ' open' : '') + (seen ? ' seen' : '') + '" data-prof="' + i + '" aria-expanded="' + open + '" style="--pc:' + p.c + '">' +
        '<span class="prof-ph" style="background-image:url(' + photo(PROF_PH[i]) + ')">' + (seen ? '<i class="prof-ok">✔</i>' : '<i class="prof-plus">+</i>') + '</span><span class="prof-n">' + p.n + '</span></button>';
    }).join('');
    var det = P.open === null ? '<div class="prof-det hint"><p>' + t.profHint + '</p></div>' :
      '<div class="prof-det" style="--pc:' + t.prof[P.open].c + '"><h4>' + t.prof[P.open].n + '</h4><dl>' +
      t.prof[P.open].d.map(function (d, k) { return '<dt>' + t.lab[k] + '</dt><dd>' + d + '</dd>'; }).join('') + '</dl></div>';
    var flow = all ? '<div class="flow-box"><b>' + t.flowH + '</b><p>' + t.flow + '</p><ul>' + t.flowK.map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul></div>' : '';
    return stage(guide(all ? 'side_happy' : 'front_normal', all ? t.pBubbleDone : t.pBubble, t.pGtitle), card(t.pEyebrow, t.pH,
      '<div class="clip-hero"><div><p class="lead">' + t.pLead + '</p><div class="value-pills offer">' + t.offer.map(function (o) { return '<span>' + o + '</span>'; }).join('') + '</div></div>' +
      '<figure class="clip-hero-ph" style="background-image:url(' + photo('cafe') + ')"></figure></div>' +
      '<h3 class="sub-h">' + t.profH + ' <small class="prof-count">' + P.seen.length + '/' + t.prof.length + ' ' + t.profOf + '</small></h3>' +
      '<div class="profs">' + cards + '</div>' + det + flow +
      '<h3 class="sub-h">' + t.vidH + '</h3><div class="vids one">' + ytVid(1) + '</div><p class="src">' + t.pSrc + '</p>' +
      foot(t.pCta, 'data-next' + (all ? '' : ' disabled'))), true);
  };

  V.myth = function () {
    var t = L().myth, M = S.b.myth, i = M.i, c = t.cards[i], a = M.ans[i], answered = a !== undefined;
    var right = answered && a === c.a;
    var bubble = !answered ? t.bubble : right ? t.bOk : t.bKo;
    var note = answered && i === 1 && t.hubNote[S.hub] ? '<div class="hub-note">' + t.hubNote[S.hub] + '</div>' : '';
    var last = i === t.cards.length - 1;
    var say = !answered ? '<small>' + t.says + '</small>' + c.s :
      '<small>' + (right ? t.vOk : t.vKo) + '</small><span class="answer-tag ' + (right ? 'ok' : 'ko') + '">' + t.answer + ': ' + (c.a === 'myth' ? t.myth : t.reality).toUpperCase() + '</span>';
    var scene = '<div class="shop-scene' + (answered ? (right ? ' is-ok' : ' is-ko') : '') + '" style="background-image:url(' + photo('tienda_dueno') + ')">' +
      '<div class="shop-top"><span class="shop-tag">🏪 ' + t.vendor + '</span><span class="step-count">' + t.card + ' ' + (i + 1) + ' ' + t.of + ' ' + t.cards.length + '</span>' +
        dotsOf(t.cards, M.ans, i, function (k, x) { return x === t.cards[k].a; }) + '</div>' +
      '<div class="speech" aria-live="polite">' + say + '</div>' +
      (answered ? '<span class="react">' + (right ? '😄' : '😮') + '</span>' : '') + '</div>';
    var body = scene + (answered ?
      '<div class="verdict-box ' + (right ? 'ok' : 'ko') + '"><div class="verdict"><span class="ic">' + (right ? '✔' : '✕') + '</span>' + (right ? t.ok : t.ko) + '</div><p>' + (right ? c.ok : c.ko) + '</p></div>' + note + foot(last ? t.done : t.nextCard, 'data-act="myth-next"')
      : '<div class="choice-row shop-choices"><button class="choice-big myth" data-myth="myth"><span class="k">🙅</span>' + t.deny + '</button><button class="choice-big real" data-myth="reality"><span class="k">👍</span>' + t.affirm + '</button></div>');
    return stage(guide(!answered ? 'side_question' : right ? 'side_gino' : 'front_normal', bubble, t.gtitle), card(t.eyebrow, t.h, body), true);
  };

  V.friction = function () {
    var t = L().friction, f = S.b.fric, all = f.seen.length === 3;
    var phs = ['pan_cel', 'taqueria', 'casa_cel'];
    var spots = t.spots.map(function (s, i) {
      var seen = f.seen.indexOf(i) > -1, open = f.open === i;
      return '<button class="spot-ph' + (seen ? ' seen' : '') + (open ? ' open' : '') + '" data-spot="' + i + '" aria-expanded="' + open + '" style="background-image:url(' + photo(phs[i]) + ')">' +
        '<span class="pin-n">' + (seen ? '✔' : i + 1) + '</span><b>' + s.t + '</b></button>';
    }).join('');
    var pop = '';
    if (f.open !== null) {
      var s = t.spots[f.open];
      pop = '<div class="pop' + (s.o ? '' : ' single') + '" aria-live="polite"><div class="fr"><small>✕ ' + t.fr + '</small>' + s.f + '</div>' + (s.o ? '<div class="op"><small>✔ ' + t.op + '</small>' + s.o + '</div>' : '') + '</div>';
    }
    var q = '';
    if (all) {
      q = '<div style="margin-top:var(--space-8)"><p class="eyebrow">' + t.qEyebrow + '</p><p class="qtext" style="margin-top:8px">' + t.q + '</p><div class="opts">' +
        t.opts.map(function (o, k) {
          var cls = f.q === null ? '' : k === t.correct ? 'ok' : k === f.q ? 'ko' : '';
          return '<button class="opt ' + cls + '" data-fq="' + k + '" ' + (f.q !== null ? 'disabled' : '') + '><span class="l">' + 'AB'[k] + '</span><span>' + o + '</span></button>';
        }).join('') + '</div>' +
        (f.q !== null ? '<div class="fb ' + (f.q === t.correct ? 'ok' : 'ko') + '" role="status"><b>' + (f.q === t.correct ? '✔' : '✕') + '</b><span>' + t.fb + '</span></div>' + foot(t.cta) : '') + '</div>';
    }
    return stage(guide(all ? 'side_question' : 'front_normal', all ? t.bubbleQ : t.bubble, t.gtitle),
      card(t.eyebrow, t.h, '<div class="spot-grid">' + spots + '</div><p class="map-hint">' + (all ? t.hintDone : t.hint) + '</p>' + pop + q), true);
  };

  var FLY_PH = ['florista', 'clienta_cel', 'pago_cel', 'cobro_terminal'];
  var FLY_ORDER = [2, 0, 3, 1]; // orden de la bandeja (barajado fijo)
  V.flywheel = function () {
    var t = L().flywheel, F = S.b.fly, done = F.n === 4, W = [t.w1, t.w2, t.w3, t.w4];
    var POS = [[50, 6], [94, 50], [50, 94], [6, 50]];
    var slots = W.map(function (w, k) {
      var on = k < F.n;
      return '<div class="fw-slot' + (on ? ' on' : '') + (k === F.n && !done ? ' next' : '') + '" style="left:' + POS[k][0] + '%;top:' + POS[k][1] + '%">' +
        (on ? '<span class="fw-ph" style="background-image:url(' + photo(FLY_PH[k]) + ')"></span><b>' + w + '</b>' : '<span class="fw-ph empty">' + (k + 1) + '</span>') + '</div>';
    }).join('');
    var arcs = [0, 1, 2, 3].map(function (k) {
      return '<path class="fw-arc' + (k < F.n - 1 || done ? ' on' : '') + '" d="' + ['M175 40 A135 135 0 0 1 310 175', 'M310 175 A135 135 0 0 1 175 310', 'M175 310 A135 135 0 0 1 40 175', 'M40 175 A135 135 0 0 1 175 40'][k] + '" pathLength="100"/>';
    }).join('');
    var wheel = '<div class="fw-wheel' + (done ? ' spinning' : '') + '"><svg viewBox="0 0 350 350" aria-hidden="true"><defs><linearGradient id="fwg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ce0058"/><stop offset="1" stop-color="#fc4c02"/></linearGradient></defs>' +
      '<circle cx="175" cy="175" r="135" class="fw-track"/>' + arcs + '</svg>' +
      '<div class="fw-hub"><b>Merchant</b><span>⇄</span><b class="c">Consumer</b></div>' + slots + '</div>';
    var tray = done ? '' : '<div class="fw-tray">' + FLY_ORDER.map(function (k) {
      if (k < F.n) return '';
      return '<button class="fw-chip" data-fw="' + k + '"><span class="fw-ph" style="background-image:url(' + photo(FLY_PH[k]) + ')"></span><b>' + W[k] + '</b></button>';
    }).join('') + '</div><div id="err-fly" aria-live="assertive">' + (F.err ? '<div class="fb ko" role="status"><b>✕</b><span>' + t.errW + '</span></div>' : '') + '</div><p class="term">' + (F.n === 0 ? t.pick0 : t.pickN) + '</p>';
    var after = !done ? '' : '<div class="fw-final"><h3>' + t.finalH + '</h3><p>' + t.final + '</p></div>' +
      '<h3 class="sub-h">' + t.allyH + '</h3><div class="allies">' +
      [['clip', t.clip, t.clipS, '<img src="' + A + 'logos/logo_clip_principal.png" alt="">'], ['ant', t.ant, t.antS, '<span class="mono" aria-hidden="true">🌐</span>']].map(function (p) {
        return '<div class="ally"><h4>' + p[3] + '<span>' + p[1] + '<small>' + p[2] + '</small></span></h4><ul>' + t.items.filter(function (it) { return it.p === p[0]; }).map(function (it) { return '<li>' + it.t + '</li>'; }).join('') + '</ul></div>';
      }).join('') + '</div><p class="term">' + t.on + '</p>' + foot(t.cta);
    return stage(guide(done ? 'side_gino' : 'side_question', done ? t.bubbleDone : t.bubble, t.gtitle),
      card(t.eyebrow, t.h, '<div class="fw-stage">' + wheel + tray + '</div>' + after), true);
  };

  V.debrief = function () {
    var t = L().debrief, k = L().deb[S.st].k;
    return stage(guide('side_happy', fill(t.bubble), fill(t.gtitle)), card(t.eyebrow, t.h,
      '<ul class="goals">' + k.map(function (x, i) { return '<li><span class="n">' + (i + 1) + '</span><span>' + x + '</span></li>'; }).join('') + '</ul>' +
      '<div class="tally"><div><b>' + S.firstOk + '/' + S.firstTotal + '</b><small>' + t.tOk + '</small></div><div><b>' + S.score + '</b><small>' + t.tPts + '</small></div><div><b>×' + S.best + '</b><small>' + t.tStreak + '</small></div></div>' +
      '<button class="btn btn-primary btn-block" data-next>' + t.cta + '</button>'));
  };

  /* MX · Ruta Express */
  V.mxIntro = function () {
    var t = L().mx, i = L().intro;
    return stage(guide('front_happy', fill(t.introBubble), i.gtitle), card(t.introEyebrow, t.introH, introBody(t.g, i.cta)), true);
  };
  V.mxStats = function () {
    var t = L().mx;
    var stats = '<div class="stat hero"><img src="' + icon('pago_efectivo') + '" alt=""><div><div class="v" style="font-size:var(--fs-2xl);line-height:1.25">' + t.hero + '</div></div></div>' +
      t.s.map(function (s) {
        return '<div class="stat"><img src="' + icon(s.i) + '" alt=""><div><div class="v"><span data-count="' + esc(s.v) + '">' + esc(s.v) + '</span>' + (s.u ? '<small>' + s.u + '</small>' : '') + '</div><p>' + s.p + '</p></div></div>';
      }).join('') +
      t.todo.map(function (s) { var todo = s.v.charAt(0) === '['; return '<div class="stat' + (todo ? ' todo' : '') + '">' + (todo ? '' : '<img src="' + icon('pago_efectivo') + '" alt="">') + '<div><div class="v">' + s.v + '</div><p>' + s.p + '</p></div></div>'; }).join('');
    return stage(guide('side_happy', t.statsBubble, t.statsGtitle), card(t.statsEyebrow, t.statsH,
      '<div class="stats">' + stats + '</div><p class="src">' + t.src + '</p>' + foot(t.statsCta)), true);
  };
  V.mxQuiz = function () {
    var t = L().mx, items = t.q.map(function (q) { return { q: q.q, o: q.o, c: q.c, f: q.f }; });
    var r = quiz('mxq', items, { cta: t.quizCta, big: true });
    return stage(guide(!r.answered ? 'side_question' : r.right ? 'side_gino' : 'front_normal', t.quizBubble, t.quizGtitle), card(t.quizEyebrow, t.quizH, r.body));
  };

  /* ── Estación 2 · Comprende ───────────────────────────── */
  V.l2Value = function () {
    var t = L().l2;
    return stage(guide('front_happy', t.vBubble, t.gtitle), card(t.vEyebrow, t.vH,
      '<div class="value"><img src="' + A + 'logos/logo_mi_clip.png" alt="Mi Clip"><p>' + t.value + '</p></div>' +
      '<div class="value-pills"><span><img src="' + icon('nfc_tap') + '" alt="">' + (S.lang === 'es' ? 'Pagar' : 'Pay') + '</span><span><img src="' + icon('cartera') + '" alt="">' + (S.lang === 'es' ? 'Transferir' : 'Transfer') + '</span><span><img src="' + icon('calendario') + '" alt="">' + (S.lang === 'es' ? 'Recargas' : 'Top-ups') + '</span><span><img src="' + icon('ticket') + '" alt="">' + (S.lang === 'es' ? 'Servicios' : 'Bills') + '</span></div>' +
      (ext() ? xValue() : '') + realStrip() +
      foot(ext() ? L().l2x.vCta : t.vCta)), true);
  };
  /* ═══ Estación 2 ampliada (CN / AR): producto completo del Innovation Lab ═══ */
  /* [x, y, ancho %, alto %] del anillo sobre el home; pantallas reales que se muestran al abrir cada punto */
  var XSPOT = [[50, 19.5, 64, 10.5], [15, 32, 17, 8], [38.3, 32, 17, 8], [61.7, 32, 17, 8], [85, 32, 17, 8], [27, 75.5, 46, 9.5], [50, 89, 17, 8], [89, 93, 16, 7], [18, 87.6, 16, 7]];
  var XSHOT = [['feat_tarjeta'], ['consumer_3_escanear'], ['feat_depositar'], [], [], [], ['feat_pagar_nfc'], [], ['feat_recarga', 'feat_servicios']];
  var XFLOW = [['consumer_1_home', 'consumer_2_pagar', 'consumer_3_escanear', 'consumer_4_metodo', 'consumer_5_exitoso'],
    ['merchant_1_home', 'merchant_2_cobrar', 'merchant_3_monto', 'merchant_4_opciones', 'merchant_5_qr', 'merchant_6_completo']];
  var XORDER = [2, 0, 1];
  function xValue() {
    var x = L().l2x, pi = ['tienda', 'cartera', 'qr', 'nfc_tap'];
    return '<p class="x-what">' + x.whatIs + '</p>' +
      '<div class="x-pills">' + x.pills.map(function (p, i) { return '<span class="' + (i % 2 ? 'c' : 'm') + '"><img src="' + icon(pi[i]) + '" alt="">' + p + '</span>'; }).join('') + '</div>' +
      '<div class="x-stats">' + x.stats.map(function (s) { return '<div><b>' + s[0] + '</b><small>' + s[1] + '</small></div>'; }).join('') + '</div>';
  }
  var REAL = ['clip_taqueria_terminal', 'clip_tacos', 'clip_chocolateria', 'clip_pizzeria', 'clip_cliente_tacos', 'clip_clienta_cashback', 'clip_clienta_mercado', 'clip_tap'];
  function realStrip() {
    var r = L().real;
    function fig(i) { return '<figure><img src="' + photo(REAL[i]) + '" alt="' + r.caps[i] + '" loading="lazy"><figcaption>' + r.caps[i] + '</figcaption></figure>'; }
    return '<h3 class="sub-h">' + r.h + '</h3><div class="real-strip"><p class="real-lbl m">' + r.m + '</p><div class="real-row">' + [0, 1, 2, 3].map(fig).join('') + '</div>' +
      '<p class="real-lbl c">' + r.c + '</p><div class="real-row">' + [4, 5, 6, 7].map(fig).join('') + '</div></div><p class="src">' + r.src + '</p>';
  }
  function xSrc() { return '<p class="src">' + L().l2x.src + '</p>'; }
  V.l2Eco = function () {
    var t = L().l2, x = L().l2x;
    function panel(side, logo, img, title, desc, items) {
      return '<div class="x-eco x-' + side + '"><div class="x-eco-ph" style="background-image:url(' + photo(side === 'c' ? 'clip_cliente_tacos' : 'clip_taqueria_terminal') + ')"></div><div class="x-eco-h"><img class="x-logo" src="' + A + 'logos/' + logo + '" alt=""><b>' + title + '</b></div>' +
        '<div class="x-eco-b">' + (side === 'c' ? '<div class="phone mini x-eco-phone"><div class="phone-screen"><img src="' + img + '" alt=""></div></div>' : '<img class="x-eco-img" src="' + img + '" alt="">') + '<div><p>' + desc + '</p><ul>' + items.map(function (it) { return '<li>' + it + '</li>'; }).join('') + '</ul></div></div></div>';
    }
    return stage(guide('side_question', x.eBubble, t.gtitle), card(x.eEyebrow, x.eH,
      '<div class="x-eco-row">' + panel('c', 'logo_mi_clip.png', shot('app_home'), x.cTitle, x.cDesc, x.cItems) +
      panel('m', 'logo_clip_principal.png', A + 'product/terminal_clip_total_2_front.webp', x.mTitle, x.mDesc, x.mItems) + '</div>' +
      '<p class="x-note">' + x.eNote + '</p>' +
      '<div class="x-stats dark">' + x.eStats.map(function (s) { return '<div><small class="lbl">' + s[0] + '</small><b>' + s[1] + (s[2] ? ' <i>' + s[2] + '</i>' : '') + '</b><small>' + s[3] + '</small></div>'; }).join('') + '</div>' +
      xSrc() + foot(x.eCta)), 'x');
  };
  V.l2App = function () {
    var t = L().l2, x = L().l2x, X = S.b.xapp, done = X.seen.length === XSPOT.length;
    var spots = XSPOT.map(function (p, i) {
      var seen = X.seen.indexOf(i) > -1;
      return '<button class="x-spot' + (seen ? ' seen' : '') + (X.open === i ? ' on' : '') + (p[2] > 30 ? ' wide' : '') + '" style="left:' + p[0] + '%;top:' + p[1] + '%;width:' + p[2] + '%;height:' + p[3] + '%" data-xspot="' + i + '" aria-label="' + x.spots[i][0] + '"><span>' + (seen ? '✔' : i + 1) + '</span></button>';
    }).join('');
    var info = X.open === null ? '<p class="term dark">' + x.aHint + '</p>' :
      '<div class="x-info"><span class="x-num">' + (X.open + 1) + '</span><div><b>' + x.spots[X.open][0] + '</b><p>' + x.spots[X.open][1] + '</p>' +
      (XSHOT[X.open].length ? '<div class="x-info-shots">' + XSHOT[X.open].map(function (n) { return '<div class="phone mini"><div class="phone-screen"><img src="' + shot(n) + '" alt="' + x.spots[X.open][0] + '"></div></div>'; }).join('') + '</div>' : '') + '</div></div>';
    var list = '<ul class="x-found">' + x.spots.map(function (s, i) { return '<li class="' + (X.seen.indexOf(i) > -1 ? 'ok' : '') + '">' + (X.seen.indexOf(i) > -1 ? '✔ ' + s[0] : '· · ·') + '</li>'; }).join('') + '</ul>';
    return stage(guide(done ? 'side_gino' : 'side_question', done ? x.aDone : x.aBubble, t.gtitle), card(x.aEyebrow, x.aH,
      '<div class="x-app"><div class="x-shot"><div class="x-shot-in"><img src="' + shot('app_home') + '" alt="Mi Clip">' + spots + '</div></div>' +
      '<div class="x-side"><p class="x-count">' + x.aFound.replace('{n}', X.seen.length).replace('{t}', XSPOT.length) + '</p>' + info + list + '</div></div>' +
      xSrc() + (done ? foot(x.aCta) : '')), 'x');
  };
  V.l2Flow = function () {
    var t = L().l2, x = L().l2x, F = S.b.xflow, k = F.tab, i = F.i[k], steps = x.flows[k], st = steps[i];
    var tabs = '<div class="x-tabs">' + x.tabs.map(function (tb, n) { return '<button class="x-tab' + (n === k ? ' on' : '') + (F.end[n] ? ' ok' : '') + '" data-xtab="' + n + '">' + (F.end[n] ? '✔ ' : '') + tb + '</button>'; }).join('') + '</div>';
    var chips = '<div class="x-chips">' + steps.map(function (s, n) { return '<button class="x-chip' + (n === i ? ' on' : '') + '" data-xdot="' + n + '">' + s[0] + '</button>'; }).join('') + '</div>';
    return stage(guide(F.done ? 'side_gino' : 'front_normal', F.done ? x.fDone : x.fBubble, t.gtitle), card(x.fEyebrow, x.fH,
      tabs + '<div class="x-flow x-' + (k ? 'm' : 'c') + '"><div class="x-phone"><img src="' + shot(XFLOW[k][i]) + '" alt="' + st[0] + '"></div>' +
      '<div class="x-flow-txt"><p class="eyebrow">' + x.stepOf.replace('{i}', i + 1).replace('{n}', steps.length) + '</p><h3>' + st[0] + '</h3><p class="lead">' + st[1] + '</p>' + chips +
      '<div class="x-nav"><button class="btn btn-ghost" data-xmove="-1"' + (i === 0 ? ' disabled' : '') + '>' + x.back + '</button><button class="btn btn-primary" data-xmove="1"' + (i === steps.length - 1 ? ' disabled' : '') + '>' + x.fwd + '</button></div></div></div>' +
      (F.done ? foot(x.fCta) : '<p class="term dark">' + x.fNeed + '</p>')), 'x');
  };
  V.l2Cobro = function () {
    var t = L().l2, x = L().l2x, K = S.b.xcob, done = Object.keys(K.placed).length === 3;
    var tray = XORDER.map(function (w) { return K.placed[w] !== undefined ? '' : '<button class="chip chip-light x-flowchip" data-xk="' + w + '" aria-pressed="' + (K.sel === w) + '">' + x.ways[w][2] + '</button>'; }).join('');
    var cards = x.ways.map(function (w, n) {
      var ok = K.placed[n] !== undefined;
      return '<button class="x-way' + (ok ? ' ok' : '') + (K.sel !== null && !ok ? ' armed' : '') + '" data-xw="' + n + '" id="x-way-' + n + '"><img src="' + icon(w[3]) + '" alt=""><b>' + w[0] + '</b><p>' + w[1] + '</p>' +
        (ok ? '<code>' + w[2] + '</code>' : '') + '</button>';
    }).join('');
    return stage(guide(done ? 'side_gino' : 'front_normal', done ? x.kDone : x.kBubble, t.gtitle), card(x.kEyebrow, x.kH,
      (done ? '' : '<div class="tray">' + tray + '</div>') + '<div class="x-ways">' + cards + '</div><div id="err-x" aria-live="assertive"></div>' +
      (done ? foot(x.kCta) : '<p class="term dark">' + (K.sel === null ? x.kPick : x.kArm) + '</p>')), 'x');
  };
  V.l2Bono = function () {
    var t = L().l2, x = L().l2x, Cc = S.b.xcirc, done = Cc.step === 3;
    var steps = '<div class="x-bsteps">' + x.bSteps.map(function (s, n) { return '<div class="x-bstep' + (n === 2 ? ' reward' : '') + '"><span class="x-num">' + (n + 1) + '</span><img src="' + icon(s[2]) + '" alt=""><b>' + s[0] + '</b><small>' + s[1] + '</small></div>'; }).join('<span class="x-arrow">➜</span>') + '</div>';
    var nodeIc = ['billete', 'calendario', 'trofeo'];
    var nodes = x.nodes.map(function (nm, n) {
      var cls = n < Cc.step ? 'done' : n === Cc.step ? 'pulse' : '';
      if (Cc.err === n) cls += ' err';
      return '<button class="x-node ' + cls + '" data-xnode="' + n + '" id="x-node-' + n + '"><span class="x-node-c"><img src="' + icon(nodeIc[n]) + '" alt=""><i>' + (n + 1) + '</i></span><b>' + nm + '</b></button>';
    }).join('');
    var lines = '<svg class="x-lines" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="xg" x1="0" x2="1"><stop offset="0" stop-color="#ce0058"/><stop offset="1" stop-color="#fc4c02"/></linearGradient></defs>' +
      (Cc.step >= 2 ? '<line x1="20" y1="20" x2="50" y2="20"/>' : '') + (Cc.step >= 3 ? '<line x1="50" y1="20" x2="80" y2="20"/>' : '') + '</svg>';
    return stage(guide(done ? 'side_gino' : 'side_happy', done ? x.bDone : x.bBubble, t.gtitle), card(x.bEyebrow, x.bH,
      steps + '<p class="x-note">' + x.bNote + '</p>' +
      '<h3 class="x-ch">' + x.cH + '</h3><p class="lead">' + x.cInstr + '</p>' +
      '<div class="x-circuit">' + lines + nodes + '<p class="x-term">' + (done ? x.cOn : x.cOff) + '</p></div>' +
      xSrc() + (done ? foot(x.bCta) : '')), 'x');
  };
  function xAct(d, b) {
    if (d.xspot !== undefined) { var X = S.b.xapp, i = +d.xspot; X.open = i; if (X.seen.indexOf(i) < 0) { X.seen.push(i); if (X.seen.length === XSPOT.length) { award(true, false); } else sfx.click(); } save(); render(); bump(); return true; }
    if (d.xtab !== undefined) { S.b.xflow.tab = +d.xtab; sfx.click(); save(); render(); return true; }
    if (d.xmove !== undefined || d.xdot !== undefined) {
      var F = S.b.xflow, k = F.tab, n = XFLOW[k].length;
      F.i[k] = d.xdot !== undefined ? +d.xdot : Math.max(0, Math.min(n - 1, F.i[k] + +d.xmove));
      if (F.i[k] === n - 1 && !F.end[k]) { F.end[k] = true; if (!F.end[1 - k]) { F.tab = 1 - k; F.i[1 - k] = F.i[1 - k] || 0; } }
      if (F.end[0] && F.end[1] && !F.done) { F.done = true; award(true, false); } else sfx.click();
      save(); render(); bump(); return true;
    }
    if (d.xk !== undefined) { var K = S.b.xcob; K.sel = K.sel === +d.xk ? null : +d.xk; sfx.click(); render(); return true; }
    if (d.xw !== undefined) {
      var K2 = S.b.xcob, w = +d.xw; if (K2.sel === null || K2.placed[w] !== undefined) return true;
      var ok = K2.sel === w, first = !K2.tried[K2.sel]; K2.tried[K2.sel] = true;
      award(ok, first);
      if (ok) { K2.placed[w] = true; K2.sel = null; render(); }
      else { K2.sel = null; render(); shake(document.getElementById('x-way-' + w)); var e = document.getElementById('err-x'); if (e) e.innerHTML = '<div class="fb ko" style="margin-top:var(--space-4)"><b>✕</b><span>' + L().l2x.kErr + '</span></div>'; }
      bump(); return true;
    }
    if (d.xnode !== undefined) {
      var Cc = S.b.xcirc, n2 = +d.xnode; if (Cc.step === 3) return true;
      if (n2 === Cc.step) { Cc.step++; Cc.err = null; if (Cc.step > 1) award(true, false); else sfx.click(); save(); render(); }
      else if (n2 > Cc.step) { Cc.err = n2; award(false, false); render(); shake(document.getElementById('x-node-' + n2)); Cc.err = null; }
      bump(); return true;
    }
    return false;
  }
  V.l2Sort = function () {
    var t = L().l2, C = S.b.cls, done = Object.keys(C.placed).length === t.items.length;
    var tray = t.items.map(function (it, i) {
      if (C.placed[i]) return '';
      return '<button class="chip chip-light" data-chip="cls" data-i="' + i + '" aria-pressed="' + (C.sel === i) + '">' + it.t + '</button>';
    }).join('');
    function col(id, title, img) {
      var placed = t.items.map(function (it, i) { return C.placed[i] === id ? '<div class="placed light"><span>✔</span><span>' + it.t + '</span></div>' : ''; }).join('');
      return '<button class="partner light side-' + id + (C.sel !== null ? ' armed' : '') + '" data-drop="cls" data-side="' + id + '" id="drop-cls-' + id + '"' + (C.sel === null ? ' aria-disabled="true"' : '') + '>' +
        '<h4><img src="' + icon(img) + '" alt=""><span>' + title + '</span></h4>' + placed + '</button>';
    }
    return stage(guide(done ? 'side_gino' : 'side_question', done ? t.sDone : t.sBubble, t.gtitle), card(ext() ? t.sEyebrow.replace('2.1', '2.6') : t.sEyebrow, t.sH,
      '<p class="lead">' + t.sInstr + '</p>' +
      (done ? '' : '<div class="tray">' + tray + '</div>') +
      '<div class="partners">' + col('c', t.cons, 'cartera') + col('m', t.merch, 'tienda') + '</div>' +
      '<div id="err-cls" aria-live="assertive"></div>' +
      (done ? foot(t.sCta) : '<p class="term dark">' + (C.sel === null ? t.pick : t.arm) + '</p>')), true);
  };
  V.l2Dil = function () {
    var t = L().l2, r = quiz('dil', t.dil, { cta: L().flywheel.cta, label: S.lang === 'es' ? 'Dilema' : 'Dilemma' });
    var vals = '<div class="values-row">' + t.values.map(function (v) { return '<span>' + v + '</span>'; }).join('') + '</div>';
    return stage(guide(!r.answered ? 'side_duda' : r.right ? 'side_gino' : 'front_normal', t.dBubble, t.gtitle), card(ext() ? t.dEyebrow.replace('2.2', '2.7') : t.dEyebrow, t.dH, vals + r.body), true);
  };

  /* ── Motor de escena con personajes (estilo Paper Trail) ──
     cfg: { key, free, cases:[{ scene, place, tool, client, q, o, c, ok, ko, f, note:{t,d}, npcs:[{id, x, b, h, line}] }],
            times, eyebrow, h, intro, done, doneHtml, guide } */
  var SC = function (n) { return A + 'scenes/' + n; };
  var GCFG = null;
  function gState(key) { S.b.gm = S.b.gm || {}; var g = S.b.gm[key]; if (!g) g = S.b.gm[key] = { i: 0, open: null, tool: false, nb: false, talked: [], tries: {}, solved: [], log: [] }; return g; }
  function gFill(s, o) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return o[k] !== undefined ? o[k] : m; }); }
  function npcName(id) { var c = L().l4.cast[id]; if (c) return c; var m = L().l3.mis, ix = ['sofia', 'carlos', 'ana', 'beto'].indexOf(id); return ix > -1 ? [m[ix].who, ''] : [id, '']; }
  function gNpcs(cfg, G) {
    if (!cfg.free) return cfg.cases[G.i].npcs.map(function (n, j) { return { n: n, k: G.i + ':' + j, cs: G.i }; });
    return cfg.cases.map(function (c, k) { return { n: c.npcs[0], k: k + ':0', cs: k }; });
  }
  function gameView(cfg) {
    GCFG = cfg;
    var T = L().game, G = gState(cfg.key), C = cfg.cases[G.i], N = cfg.cases.length, n = G.solved.length, all = n === N;
    var solvedC = G.solved.indexOf(G.i) > -1, list = gNpcs(cfg, G);
    var clientKey = cfg.free ? G.i + ':0' : G.i + ':' + C.npcs.map(function (x) { return x.id; }).indexOf(C.client);
    var talkedClient = G.talked.indexOf(clientKey) > -1;
    var untalked = list.filter(function (it) { return G.talked.indexOf(it.k) < 0 && !(cfg.free && G.solved.indexOf(it.cs) > -1); });
    var clues = cfg.free ? [] : untalked;
    var cName = npcName(C.client)[0], toolName = T.tools[C.tool], place = C.place;
    var nextC = !cfg.free && G.i < N - 1 ? cfg.cases[G.i + 1] : null;
    /* Escena */
    var npcs = list.map(function (it, j) {
      var nm = npcName(it.n.id), done = cfg.free ? G.solved.indexOf(it.cs) > -1 : G.talked.indexOf(it.k) > -1;
      var isOpen = G.open === j;
      return '<button class="npc' + (done ? ' done' : '') + (isOpen ? ' on' : '') + '" data-npc="' + j + '" style="left:' + it.n.x + '%;bottom:' + it.n.b + '%;height:' + it.n.h + '%" aria-label="' + nm[0] + '">' +
        '<img src="' + SC('npc_' + it.n.id + '.webp') + '" alt="" draggable="false">' +
        '<span class="npc-tag">' + (done ? '✔ ' : '') + nm[0] + '</span>' + (done || G.talked.indexOf(it.k) > -1 ? '' : '<span class="npc-dots" aria-hidden="true">•••</span>') + '</button>';
    }).join('');
    var say = '';
    if (G.open !== null && list[G.open]) {
      var it = list[G.open], nm = npcName(it.n.id), isClient = it.n.id === (cfg.cases[it.cs].client), cs = cfg.cases[it.cs];
      var line = isClient ? cs.q : it.n.line, csSolved = G.solved.indexOf(it.cs) > -1;
      say = '<div class="g-say" role="dialog" aria-label="' + nm[0] + '"><span class="g-av" style="background-image:url(' + SC('npc_' + it.n.id + '.webp') + ')"></span>' +
        '<div class="g-say-t"><b>' + nm[0] + (nm[1] ? ' <small>' + nm[1] + '</small>' : '') + '</b><p>' + line + '</p>' +
        '<div class="g-say-a">' + (isClient && !csSolved ? '<button class="btn btn-primary btn-sm" data-gact="tool">' + gFill(T.open, { tool: T.tools[cs.tool] }) + '</button>' : '') +
        '<button class="btn btn-outline btn-sm" data-gact="close">' + T.close + '</button></div></div></div>';
    }
    /* Herramienta */
    var tool = '';
    if (G.tool) {
      var tries = G.tries[G.i] || [], wrong = !solvedC && tries.length > 0;
      var fb = solvedC ? '<div class="fb ok" role="status"><b>✔</b><span>' + (C.f || C.ok) + '</span></div>' + (C.note && C.note.d !== C.f ? '<div class="flow-learn"><p class="eyebrow">' + T.learned + '</p><b>' + C.note.t + '</b><p>' + C.note.d + '</p></div>' : '') +
          '<div class="card-foot" style="margin-top:var(--space-4)"><span></span><button class="btn btn-primary" data-gact="close">' + T.cont + '</button></div>'
        : wrong ? '<div class="fb ko" role="status"><b>✕</b><span>' + (C.f ? T.wrongLog : C.ko) + '</span></div>' : '';
      var opts = C.o.map(function (o, k) {
        var cls = tries.indexOf(k) > -1 ? (k === C.c ? ' ok' : ' ko') : '';
        return '<button class="g-opt' + cls + '" data-gpick="' + k + '" ' + (solvedC || cls ? 'disabled' : '') + '>' + (C.tool === 'reply' || C.tool === 'msg' ? '💬 ' : '') + o + '</button>';
      }).join('');
      var inner = C.tool === 'phone'
        ? '<div class="g-tool-phone">' + phone(solvedC && C.c === 0 ? 'consumer_5_exitoso' : 'consumer_1_home', '<div class="sheet' + (solvedC ? ' gone' : '') + '"><p>' + L().l3.ask + '</p>' + opts.replace(/g-opt/g, 'sheet-opt g-opt') + '</div>') + '<div class="g-tool-fb">' + (solvedC || wrong ? fb : '<p class="term">' + L().l3.sPick + '</p>') + '</div></div>'
        : '<p class="g-tool-q"><span class="g-av sm" style="background-image:url(' + SC('npc_' + C.client + '.webp') + ')"></span>' + C.q + '</p><p class="eyebrow">' + T.pick + '</p><div class="g-opts">' + opts + '</div>' + fb;
      tool = '<div class="g-tool" role="dialog" aria-label="' + toolName + '"><div class="g-tool-h"><b>' + TOOLICON[C.tool] + ' ' + toolName + '</b><button class="g-x" data-gact="close" aria-label="' + T.close + '">✕</button></div>' + inner + '</div>';
    }
    /* Libreta */
    var notes = G.solved.map(function (k) { return cfg.cases[k].note; }).filter(Boolean);
    var nb = G.nb ? '<div class="g-tool g-nb"><div class="g-tool-h"><b>📒 ' + T.nbH + '</b><button class="g-x" data-gact="nb" aria-label="' + T.close + '">✕</button></div>' +
      (notes.length ? '<ol>' + notes.map(function (x) { return '<li><b>' + x.t + '</b><span>' + x.d + '</span></li>'; }).join('') + '</ol>' : '<p>' + T.nbEmpty + '</p>') + '</div>' : '';
    /* Panel lateral */
    var times = cfg.times, hrs = (N - n) * 2;
    var segs = ''; for (var s = 0; s < N * 2; s++) segs += '<i class="' + (s < hrs ? 'on' : '') + '"></i>';
    if (cfg.free && !talkedClient && !solvedC) cName = untalked.length ? npcName(untalked[0].n.id)[0] : cName;
    var msg = all ? T.allDone : solvedC ? (nextC ? gFill(T.goNext, { place: nextC.place }) : T.nextHere)
      : !talkedClient ? gFill(T.talkTo, { who: cName }) : clues.length ? gFill(T.clue, { tool: toolName }) : gFill(T.useTool, { who: cName, tool: toolName });
    if (G.log.length === 0 && !all) msg = cfg.intro + '<br><br>' + msg;
    var side = '<aside class="g-side">' +
      '<div class="g-clock"><b>' + times[Math.min(n, times.length - 1)] + '</b><span>' + gFill(T.hours, { n: hrs }) + '</span><div class="g-hrs">' + segs + '</div></div>' +
      '<div class="g-case"><span class="g-av" style="background-image:url(' + SC('npc_' + C.client + '.webp') + ')"></span><div><b>' + cName + '</b><small>' + gFill(T.caseN, { n: G.i + 1, t: N }) + ' · ' + place + '</small></div></div>' +
      '<div class="g-mentor"><img src="' + face(all ? 'side_gino' : solvedC ? 'front_happy' : 'side_question') + '" alt=""><p><span class="who">' + T.mentor + '</span>' + msg + '</p></div>' +
      (G.log.length ? '<div class="g-log"><p class="eyebrow">' + T.log + '</p>' + G.log.slice(-4).map(function (l) { return '<p>' + logLine(cfg, l) + '</p>'; }).join('') + '</div>' : '') +
      '</aside>';
    /* Barra de acciones */
    var canTool = talkedClient && !solvedC, canTravel = solvedC && nextC;
    var bar = '<nav class="g-bar">' +
      '<button class="g-act" data-gact="ask" ' + (untalked.length ? '' : 'disabled') + '><span>🔎</span><b>' + T.ask + '<small>' + (untalked.length ? gFill(T.askS, { n: untalked.length }) : T.askNone) + '</small></b></button>' +
      (cfg.free ? '' : '<button class="g-act' + (canTravel ? ' hot' : '') + '" data-gact="travel" ' + (canTravel ? '' : 'disabled') + '><span>🧭</span><b>' + T.travel + '<small>' + (canTravel ? gFill(T.travelS, { place: nextC.place }) : all ? T.travelDone : T.travelLock) + '</small></b></button>') +
      '<button class="g-act' + (canTool ? ' hot' : '') + '" data-gact="tool" ' + (canTool ? '' : 'disabled') + '><span>' + TOOLICON[C.tool] + '</span><b>' + toolName + '<small>' + (canTool ? T.tool : solvedC ? '✔' : T.toolLock) + '</small></b></button>' +
      '<button class="g-act" data-gact="nb"><span>📒</span><b>' + T.nb + '<small>' + gFill(T.nbS, { n: notes.length }) + '</small></b></button></nav>';
    var back = '<button class="back-btn" data-back>' + L().ui.prev + '</button>';
    var html = hud() + '<div class="game screen"><div class="game-in">' + back + '<p class="eyebrow">' + cfg.eyebrow + '</p><h2 class="g-h">' + cfg.h + '</h2>' +
      '<div class="g-main"><div class="g-scene" style="background-image:url(' + SC(C.scene) + ')"><span class="g-place">' + place + '</span>' + npcs + say + tool + nb + '</div>' + side + '</div>' + bar +
      (all ? '<div class="g-done">' + (cfg.doneHtml || '') + '<div class="g-done-bar"><div><b>✔ ' + T.doneH + '</b><span>' + gFill(T.doneP, { n: notes.length }) + '</span></div><button class="btn btn-primary" data-next>' + cfg.cta + '</button></div></div>' : '') +
      '<p class="src">' + T.note + '</p></div></div>';
    return html;
  }
  /* La bitácora guarda datos y se escribe al pintar, en el idioma activo */
  function logLine(cfg, l) {
    var T = L().game;
    if (typeof l !== 'object' || !l) return '';
    if (l.t === 'open') return gFill(T.opened, { place: cfg.cases[l.cs].place });
    if (l.t === 'travel') return '🧭 ' + gFill(T.traveled, { place: cfg.cases[l.cs].place });
    if (l.t === 'ok') return '✔ ' + gFill(T.solvedLog, { who: npcName(cfg.cases[l.cs].client)[0] });
    if (l.t === 'ko') return '✕ ' + T.wrongLog;
    var pr = String(l.k).split(':'), cs = cfg.cases[+pr[0]], n = cs && cs.npcs[+pr[1]]; if (!n) return '';
    return '<b>' + npcName(n.id)[0] + ':</b> ' + String(n.id === cs.client ? cs.q : n.line).replace(/<[^>]+>/g, '').slice(0, 90) + '…';
  }
  var TOOLICON = { phone: '📱', dir: '🗂️', agenda: '🗓️', msg: '✉️', reply: '💬' };
  function gameAct(d, b) {
    var cfg = GCFG; if (!cfg) return false;
    var T = L().game, G = gState(cfg.key), list = gNpcs(cfg, G);
    if (d.npc !== undefined) {
      var j = +d.npc, it = list[j]; if (!it) return true;
      if (cfg.free) { G.i = it.cs; G.tool = false; }
      G.open = j; G.nb = false;
      if (G.talked.indexOf(it.k) < 0) { G.talked.push(it.k); var nm = npcName(it.n.id)[0], cs = cfg.cases[it.cs]; if (!G.log.length) G.log.push({ t: 'open', cs: it.cs }); G.log.push({ t: 'talk', k: it.k }); }
      sfx.click(); save(); render(); return true;
    }
    if (d.gpick !== undefined) {
      var C = cfg.cases[G.i], k = +d.gpick, tr = (G.tries[G.i] = G.tries[G.i] || []);
      if (tr.indexOf(k) > -1 || G.solved.indexOf(G.i) > -1) return true;
      tr.push(k);
      if (k === C.c) { G.solved.push(G.i); award(true, tr.length === 1); G.log.push({ t: 'ok', cs: G.i }); if (G.solved.length === cfg.cases.length) sfx.win(); }
      else { award(false, tr.length === 1); G.log.push({ t: 'ko' }); }
      save(); render(); bump(); if (k !== C.c) shake(document.querySelector('.g-tool')); return true;
    }
    var a = d.gact; if (!a) return false;
    if (a === 'close') { G.open = null; G.tool = false; }
    else if (a === 'tool') { G.tool = true; G.open = null; G.nb = false; }
    else if (a === 'nb') { G.nb = !G.nb; G.tool = false; G.open = null; }
    else if (a === 'travel') { G.i = Math.min(G.i + 1, cfg.cases.length - 1); G.open = null; G.tool = false; G.log.push({ t: 'travel', cs: G.i }); }
    else if (a === 'ask') {
      var nx = -1; list.some(function (it, j) { if (G.talked.indexOf(it.k) < 0 && !(cfg.free && G.solved.indexOf(it.cs) > -1)) { nx = j; return true; } return false; });
      if (nx > -1) return gameAct({ npc: nx }, b);
    }
    sfx.click(); save(); render(); return true;
  }

  /* ── Estación 3 · La tiendita con el motor de escena ── */
  var FLOWOF = [2, 3, 3, 1]; // opción del teléfono -> l3.flows
  var PAY = ['consumer_2_pagar', 'consumer_3_escanear', 'consumer_4_metodo', 'consumer_5_exitoso'];
  function phone(img, inner) {
    return '<div class="phone"><div class="phone-screen"><img src="' + shot(img) + '" alt="Mi Clip">' + (inner || '') + '</div></div>';
  }
  var L3POS = [{ id: 'sofia', x: 40, b: 3, h: 66 }, { id: 'carlos', x: 61, b: 2, h: 68 }, { id: 'ana', x: 83, b: 3, h: 66 }, { id: 'beto', x: 18, b: 5, h: 68 }];
  V.l3Store = function () {
    var t = L().l3;
    var cases = t.mis.map(function (m, i) {
      return { scene: 'abarrotes.jpg', place: t.place, tool: 'phone', client: L3POS[i].id, q: m.q, o: t.opts, c: m.c, ok: m.ok, ko: m.ko, note: { t: t.flows[FLOWOF[m.c]].t, d: m.who + ' · ' + t.flows[FLOWOF[m.c]].d }, npcs: [L3POS[i]] };
    });
    var doneHtml = '<h3 class="sub-h">' + t.payH + '</h3><div class="pay-strip">' + PAY.map(function (p, k) { return '<figure><div class="phone mini"><div class="phone-screen"><img src="' + shot(p) + '" alt=""></div></div><figcaption><b>' + t.pay[k].t + '</b>' + t.pay[k].d + '</figcaption></figure>'; }).join('') + '</div><p class="src">' + t.capNote + '</p>';
    return gameView({ key: 'store', free: true, cases: cases, times: t.times, eyebrow: t.sEyebrow, h: t.sH, intro: t.sBubble, doneHtml: doneHtml, cta: t.mCta });
  };

  /* ── Estación 4 · Casos en las tiendas ── */
  function l4Cases(items, plan) {
    var t = L().l4;
    return items.map(function (q, i) {
      var p = plan[i];
      return { scene: p.scene, place: t.places[p.pl], tool: p.tool, client: p.client, q: q.q, o: q.o, c: q.c, f: q.f, note: { t: q.tag, d: q.f },
        npcs: p.npcs.map(function (n) { return { id: n[0], x: n[1], b: n[2], h: n[3], line: n[4] ? t.clues[n[4]] : '' }; }) };
    });
  }
  var WHO_PLAN = [
    { scene: 'papeleria.jpg', pl: 0, tool: 'dir', client: 'lucia', npcs: [['lucia', 22, 3, 66], ['wei', 52, 6, 64, 'c0wei'], ['pablo', 80, 3, 67, 'c0pablo']] },
    { scene: 'cafe.jpg', pl: 1, tool: 'agenda', client: 'vale', npcs: [['vale', 30, 3, 66], ['wei', 58, 4, 64, 'c1wei'], ['lucia', 84, 3, 66, 'c1lucia']] },
    { scene: 'taqueria.jpg', pl: 2, tool: 'msg', client: 'pablo', npcs: [['taquero', 20, 8, 64, 'c2taquero'], ['pablo', 52, 3, 67], ['wei', 80, 3, 64, 'c2wei']] }];
  var EV_PLAN = [
    { scene: 'abarrotes.jpg', pl: 3, tool: 'reply', client: 'vale', npcs: [['beto', 18, 5, 68, 'e0beto'], ['vale', 60, 3, 66]] },
    { scene: 'taqueria.jpg', pl: 2, tool: 'reply', client: 'lucia', npcs: [['taquero', 20, 8, 64, 'e1taquero'], ['lucia', 62, 3, 66]] },
    { scene: 'cafe.jpg', pl: 1, tool: 'reply', client: 'wei', npcs: [['wei', 36, 4, 64], ['pablo', 74, 3, 67, 'e2pablo']] }];
  V.l4Case = function () {
    var t = L().l4;
    return gameView({ key: 'who', cases: l4Cases(t.who, WHO_PLAN), times: ['9:00 AM', '11:00 AM', '1:00 PM', '3:00 PM'], eyebrow: t.wEyebrow, h: t.wH, intro: t.wBubble, cta: t.pCta.replace(/.*/, L().ui.next) });
  };
  V.l4Launch = function () {
    var t = L().l4;
    return gameView({ key: 'ev', cases: l4Cases(t.ev, EV_PLAN), times: ['4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM'], eyebrow: t.eEyebrow, h: t.eH, intro: t.eBubble, cta: L().ui.next });
  };
  V.l4Perf = function () {
    var t = L().l4, cn = S.hub === 'cn', show = cn || S.b.perf.show;
    var block = '<div class="reserved' + (cn ? ' mine' : '') + '"><span class="stn-badge b-prio">★ ' + t.pTag + '</span><p>' + t.pText + '</p><div class="slot">' + t.pSlot + '</div></div>';
    var body = show ? block + (cn ? '' : '<p class="src">' + t.pBridge + '</p>')
      : '<div class="bridge"><p>' + t.pBridge + '</p><button class="btn btn-outline" data-act="perf-show">' + t.pShow + '</button></div>';
    return stage(guide(cn ? 'side_happy' : 'front_normal', cn ? t.pBubbleCn : t.pBubble, t.gtitle), card(t.pEyebrow, t.pH, body + foot(t.pCta)));
  };
  V.l4Plan = function () {
    var t = L().l4, P = S.b.plan;
    var reqOk = t.steps.every(function (s, i) { return !s.r || P.on.indexOf(i) > -1; });
    var list = '<div class="checklist">' + t.steps.map(function (s, i) {
      var on = P.on.indexOf(i) > -1;
      return '<button class="check' + (on ? ' on' : '') + '" role="checkbox" aria-checked="' + on + '" data-check="' + i + '"><span class="box">' + (on ? '✔' : '') + '</span><span>' + s.t + '</span><em class="' + (s.r ? 'req' : 'rec') + '">' + (s.r ? t.req : t.recm) + '</em></button>';
    }).join('') + '</div>';
    return stage(guide('side_happy', fill(t.kBubble), t.gtitle), card(t.kEyebrow, t.kH,
      '<h3 class="sub-h">' + t.kTitle + '</h3><ul class="goals">' + t.k.map(function (x, i) { return '<li><span class="n">' + (i + 1) + '</span><span>' + x + '</span></li>'; }).join('') + '</ul>' +
      '<h3 class="sub-h">' + t.nTitle + '</h3>' + list +
      '<div class="card-foot"><button class="btn btn-outline" data-act="download">' + t.dl + '</button>' +
        '<button class="btn btn-primary" data-next ' + (reqOk ? '' : 'disabled title="' + t.kNeed + '"') + '>' + t.kCta + '</button></div>' +
      (reqOk ? '' : '<p class="src" style="text-align:right">' + t.kNeed + '</p>')), true);
  };

  /* ── Pasaporte completo ───────────────────────────────── */
  V.complete = function () {
    var t = L().done, s = L().stamp, pct = S.firstTotal ? Math.round(S.firstOk / S.firstTotal * 100) : 0, pass = pct >= 80;
    var stamps = '<div class="stamp-grid">' + L().stations.map(function (st, i) {
      return '<div class="sg">' + (S.stamps[i] ? stampHTML(i, S.stamps[i], false) : '<div class="stamp empty">' + (i + 1) + '</div>') + '<small>' + st.name + '</small></div>';
    }).join('') + '</div>';
    return stage(guide('side_gino', fill(t.bubble), t.gtitle), card(t.eyebrow, fill(t.h),
      '<p class="lead">' + t.lead + '</p>' + stamps +
      '<div class="tally"><div><b>' + S.score + '</b><small>' + L().debrief.tPts + '</small></div><div><b>' + pct + '%</b><small>' + L().debrief.tOk + ' (' + S.firstOk + '/' + S.firstTotal + ')</small></div><div><b>×' + S.best + '</b><small>' + L().debrief.tStreak + '</small></div></div>' +
      '<div class="result"><span class="stn-badge ' + (pass ? 'b-done' : 'b-play') + '">' + (pass ? '✔ ' + t.pass : '↻ ' + t.fail) + '</span><small>' + t.min + '</small></div>' +
      '<div class="final"><div><div class="time">' + s.finalTime + ' <em>' + s.finalAM + '</em></div><p>' + s.finalP + '</p>' +
        '<div class="final-actions"><button class="btn btn-white" data-go="map">' + t.map + '</button><button class="btn btn-ghost" data-act="reset">' + t.again + '</button></div></div>' +
        '<img class="badge" src="' + A + 'imagery/golden_star_badge.png" alt=""></div>'), true);
  };

  /* ── Render + eventos ────────────────────────────────── */
  var root = document.getElementById('app');
  function render() {
    document.documentElement.lang = S.lang;
    document.title = (S.lang === 'es' ? 'Pasaporte CLIP · Onboarding Consumer Mi Clip' : 'CLIP Passport · Onboarding Consumer Mi Clip');
    document.body.classList.toggle('has-hud', ['cold', 'title', 'checkin'].indexOf(S.screen) < 0);
    var v = V[cur()] || V.title;
    var vk = S.screen + '|' + S.st + '|' + S.step, same = vk === lastView; lastView = vk;
    var had = same ? ['.g-say', '.g-tool', '.x-info', '.fb'].filter(function (q) { return root.querySelector(q); }) : [];
    root.innerHTML = topbar() + v();
    if (same) {
      root.querySelectorAll('.screen').forEach(function (e) { e.classList.add('still'); });
      ['.g-say', '.g-tool', '.x-info', '.fb'].forEach(function (q) { if (had.indexOf(q) < 0) root.querySelectorAll(q).forEach(function (e) { e.classList.add('fresh'); }); });
    }
    /* las animaciones continuas siguen su fase en lugar de reiniciarse en cada clic */
    var ph = Date.now();
    root.querySelectorAll('.npc img').forEach(function (e) { e.style.animationDelay = '-' + (ph % 3200) + 'ms'; });
    root.querySelectorAll('.x-spot:not(.seen), .g-act.hot, .x-node.pulse .x-node-c').forEach(function (e) { e.style.animationDelay = '-' + (ph % 1600) + 'ms'; });
    typeBubble();
    after();
  }
  /* El globo del robot se escribe letra por letra cuando cambia su texto (clic para completarlo) */
  var lastBubble = '', lastView = '';
  function typeBubble() {
    var bb = document.querySelector('.guide .bubble'); if (!bb) return;
    var txt = bb.textContent; if (txt === lastBubble) { bb.classList.add('typed'); return; } lastBubble = txt; bb.classList.add('fresh');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { bb.classList.add('typed'); return; }
    var nodes = [], w = document.createTreeWalker(bb, NodeFilter.SHOW_TEXT); while (w.nextNode()) nodes.push(w.currentNode);
    var total = 0; nodes.forEach(function (n) { if (!n.parentNode.classList || !n.parentNode.classList.contains('who')) total += n.nodeValue.length; });
    var step = Math.min(28, 1400 / Math.max(1, total)), i = 0;
    nodes.forEach(function (n) {
      if (n.parentNode.classList && n.parentNode.classList.contains('who')) return;
      var frag = document.createDocumentFragment();
      n.nodeValue.split('').forEach(function (ch) { var sp = document.createElement('span'); sp.className = 'tw'; sp.style.animationDelay = (250 + i++ * step) + 'ms'; sp.textContent = ch; frag.appendChild(sp); });
      n.parentNode.replaceChild(frag, n);
    });
    bb.addEventListener('click', function () { bb.classList.add('typed'); });
  }
  function after() {
    var n = document.getElementById('name');
    if (n) {
      n.addEventListener('input', function () { S.name = n.value; save(); document.getElementById('issue').disabled = !(S.name.trim().length >= 2 && S.hub); });
      n.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !document.getElementById('issue').disabled) document.getElementById('issue').click(); });
    }
    if (cur() === 'mxStats') countUp();
    if (S.screen === 'map' && S.just !== null) setTimeout(doStamp, 500);
  }
  function countUp() {
    document.querySelectorAll('[data-count]').forEach(function (el) {
      var raw = el.getAttribute('data-count'), m = raw.match(/^(\D*)([\d,\.]+)(\D*)$/);
      if (!m || raw === '2012' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      var target = parseFloat(m[2].replace(/,/g, '')), dec = (m[2].split('.')[1] || '').length, t0 = performance.now();
      (function step(now) {
        var k = Math.min(1, (now - t0) / 1100), v = target * (1 - Math.pow(1 - k, 3));
        el.textContent = m[1] + v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + m[3];
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
  }
  /* Sello de viajero: timbre naranja + sonido + fecha, el pin se tiñe y se traza la ruta */
  function doStamp() {
    var i = S.just; S.just = null; save();
    var slot = document.getElementById('slot-' + i); if (!slot) return;
    slot.innerHTML = '<div class="ink-burst"></div>' + stampHTML(i, S.stamps[i], true);
    setTimeout(sfx.stamp, 280);
    setTimeout(function () {
      ['pin-', 'row-'].forEach(function (pre) { var el = document.getElementById(pre + i); if (!el) return; el.classList.add('done'); el.classList.remove('rec'); var n = el.querySelector('.pin-node,.stn-n'); if (n) n.textContent = '✔'; });
      var b = document.querySelector('#row-' + i + ' .stn-badge'); if (b) { b.className = 'stn-badge b-done'; b.textContent = '✔ ' + L().map.done; }
      var seg = document.getElementById('seg-' + i); if (seg) seg.classList.add('on');
      var nx = S.stamps.indexOf(null); if (nx > -1) { ['pin-', 'row-'].forEach(function (pre) { var el = document.getElementById(pre + nx); if (el) el.classList.add('rec'); }); var nb = document.querySelector('#row-' + nx + ' .stn-badge'); if (nb) { nb.className = 'stn-badge b-play'; nb.textContent = '● ' + L().map.rec; } }
      var pp = document.getElementById('pp-stamps'); if (pp) pp.textContent = stampCount() + '/4';
      announce(L().stations[i].stamp + ' ✔');
    }, 750);
    if (stampCount() === 4) setTimeout(function () { var f = document.getElementById('map-foot'); if (f) { f.hidden = false; f.scrollIntoView({ behavior: 'smooth', block: 'center' }); } sfx.win(); }, 1500);
  }
  function download() {
    var t = L().l4, P = S.b.plan, lines = [t.dlHead, esc(S.name) + ' · ' + L().hubs[S.hub] + ' · ' + fmtDate(Date.now()), '', t.kTitle + ':'];
    t.k.forEach(function (k, i) { lines.push((i + 1) + '. ' + k); });
    lines.push('', t.nTitle + ':');
    t.steps.forEach(function (s, i) { lines.push('[' + (P.on.indexOf(i) > -1 ? 'x' : ' ') + '] ' + s.t + ' (' + (s.r ? t.req : t.recm) + ')'); });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([lines.join('\n').replace(/&amp;/g, '&')], { type: 'text/plain;charset=utf-8' }));
    a.download = t.dlName; document.body.appendChild(a); a.click(); a.remove();
  }

  /* Tap-to-classify compartido (Flywheel y Clasificador de Valor) */
  function drop(key, side) {
    var C = S.b[key]; if (C.sel === null) return;
    var items = key === 'fly' ? L().flywheel.items : L().l2.items;
    var item = items[C.sel], first = !C.tried[C.sel], ok = (item.p || item.a) === side;
    C.tried[C.sel] = true;
    if (ok) { C.placed[C.sel] = side; C.sel = null; award(true, first); render(); bump(); }
    else {
      award(false, first); bump();
      shake(document.getElementById('drop-' + key + '-' + side));
      document.getElementById('err-' + key).innerHTML = '<div class="fb ko" style="margin-top:var(--space-4)"><b>✕</b><span>' + (key === 'fly' ? L().flywheel.err : L().l2.sErr) + '</span></div>';
    }
  }

  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || b.disabled) return;
    var d = b.dataset;
    if (d.lang) { S.lang = d.lang; save(); render(); return; }
    if (d.go) { sfx.click(); if (d.go === 'map') { S.st = null; } go(d.go); return; }
    if (d.station !== undefined) { sfx.click(); enter(+d.station); return; }
    if ('next' in d) { sfx.click(); next(); return; }
    if (S.screen === 'st' && (d.npc !== undefined || d.gpick !== undefined || d.gact) && gameAct(d, b)) return;
    if (S.screen === 'st' && S.st === 1 && xAct(d, b)) return;
    if (d.fw !== undefined) {
      var F1 = S.b.fly, k1 = +d.fw;
      if (k1 === F1.n) { F1.n++; F1.err = false; award(true, true); if (F1.n === 4) sfx.win(); } else { F1.err = true; award(false, true); var el = b; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
      save(); if (k1 === F1.n - 1 || F1.n === 4) render(); else { var eb = document.getElementById('err-fly'); if (eb) eb.innerHTML = '<div class="fb ko" role="status"><b>✕</b><span>' + L().flywheel.errW + '</span></div>'; }
      bump(); return;
    }
    if (d.cust !== undefined) { S.b.store.open = +d.cust; sfx.click(); save(); render(); window.scrollTo(0, 0); return; }
    if (d.sto !== undefined) {
      var Z0 = S.b.store, ci = Z0.open, mm = L().l3.mis[ci], ko = +d.sto;
      (Z0.tries[ci] = Z0.tries[ci] || []).push(ko);
      if (ko === mm.c) { Z0.solved.push(ci); award(true, Z0.tries[ci].length === 1); if (Z0.solved.length === 4) sfx.win(); }
      else { award(false, Z0.tries[ci].length === 1); }
      save(); render(); bump(); return;
    }
    if ('back' in d) { sfx.click(); if (S.step > 0) { S.step--; go('st'); } else { S.st = null; go('map'); } return; }
    if (d.hub) { S.hub = d.hub; save(); sfx.click(); render(); var n = document.getElementById('name'); if (n && !S.name) n.focus(); return; }
    if (d.myth) {
      var t = L().myth, i = S.b.myth.i, ok = d.myth === t.cards[i].a;
      S.b.myth.ans[i] = d.myth; award(ok, true); render(); bump(); announce(ok ? t.ok : t.ko); return;
    }
    if (d.prof !== undefined) {
      var pk = +d.prof, P0 = S.b.prof; P0.open = pk; if (P0.seen.indexOf(pk) < 0) { P0.seen.push(pk); if (P0.seen.length === L().ctx.prof.length) sfx.win ? sfx.win() : sfx.ok(); else sfx.click(); } else sfx.click(); save(); render(); return;
    }
    if (d.spot !== undefined) {
      var k = +d.spot, F0 = S.b.fric; F0.open = k; if (F0.seen.indexOf(k) < 0) F0.seen.push(k); sfx.click(); save(); render(); return;
    }
    if (d.fq !== undefined) { var fq = +d.fq, okf = fq === L().friction.correct; S.b.fric.q = fq; award(okf, true); render(); bump(); return; }
    if (d.q) {
      var Q = S.b[d.q], items = d.q === 'mxq' ? L().mx.q : d.q === 'dil' ? L().l2.dil : d.q === 'who' ? L().l4.who : L().l4.ev;
      var okq = +d.k === items[Q.i].c; Q.ans[Q.i] = +d.k; award(okq, true); render(); bump(); return;
    }
    if (d.qnext) { var Qn = S.b[d.qnext], len = d.qnext === 'mxq' ? 3 : d.qnext === 'dil' ? 2 : 3; if (Qn.i < len - 1) { Qn.i++; save(); render(); } else next(); return; }
    if (d.chip) { var C = S.b[d.chip]; C.sel = C.sel === +d.i ? null : +d.i; sfx.click(); render(); return; }
    if (d.drop) { drop(d.drop, d.side); return; }
    if (d.hot !== undefined) { var T = S.b.tour, h = +d.hot; T.open = h; if (T.seen.indexOf(h) < 0) T.seen.push(h); sfx.click(); save(); render(); return; }
    if (d.pay !== undefined) { S.b.tour.pay = +d.pay; sfx.click(); save(); render(); return; }
    if (d.mis !== undefined) {
      var M = S.b.mis, mi = M.i, pick = +d.mis, okm = pick === L().l3.mis[mi].c;
      M.tries[mi] = (M.tries[mi] || []).concat(pick);
      award(okm, M.tries[mi].length === 1);
      if (okm) M.solved[mi] = true;
      save(); render(); bump();
      if (!okm) shake(document.querySelector('.phone'));
      return;
    }
    if (d.check !== undefined) { var P = S.b.plan, c = +d.check, at = P.on.indexOf(c); if (at > -1) P.on.splice(at, 1); else P.on.push(c); sfx.click(); save(); render(); return; }
    var act = d.act;
    if (act === 'sound') { S.sound = !S.sound; save(); render(); sfx.click(); return; }
    if (act === 'reset') { var lang = S.lang, snd = S.sound; S = fresh(); S.lang = lang; S.sound = snd; resumable = false; go('checkin'); return; }
    if (act === 'myth-next') { if (S.b.myth.i < 2) { S.b.myth.i++; save(); render(); } else next(); return; }
    if (act === 'store-back') { S.b.store.open = null; sfx.click(); save(); render(); return; }
    if (act === 'mis-next') { if (S.b.mis.i < 2) { S.b.mis.i++; save(); render(); } else next(); return; }
    if (act === 'perf-show') { S.b.perf.show = true; save(); render(); return; }
    if (act === 'download') { download(); sfx.ok(); return; }
    if (b.id === 'issue') {
      var lg = S.lang, sd = S.sound, nm = S.name.trim(), hb = S.hub;
      S = fresh(); S.lang = lg; S.sound = sd; S.name = nm; S.hub = hb; S.issued = Date.now();
      sfx.ok(); go('map'); return;
    }
    if (d.vbig !== undefined) {
      var bi = +d.vbig, lb = document.createElement('div');
      lb.className = 'vid-lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-label', L().ctx.v[bi].t);
      lb.innerHTML = '<div class="vid-lb-in"><button class="vid-lb-x" data-vclose aria-label="' + L().ctx.closeV + '">' + L().ctx.closeV + '</button><div class="vid-frame"><iframe src="https://www.youtube-nocookie.com/embed/' + VIDEOS[bi] + '?autoplay=1&rel=0&cc_load_policy=1&cc_lang_pref=en&hl=en" title="' + L().ctx.v[bi].t + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div></div>';
      lb.addEventListener('click', function (ev) { if (ev.target === lb || ev.target.closest('[data-vclose]')) lb.remove(); });
      document.body.appendChild(lb); lb.querySelector('[data-vclose]').focus(); return;
    }
    if (d.vid !== undefined) {
      var id = VIDEOS[+d.vid], fr = document.getElementById('vf-' + d.vid);
      fr.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&cc_load_policy=1&cc_lang_pref=en&hl=en" title="' + L().ctx.v[+d.vid].t + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { var lbx = document.querySelector('.vid-lb'); if (lbx) { lbx.remove(); return; } }
    if (e.key !== 'Escape' || S.screen !== 'st') return;
    ['fly', 'cls'].forEach(function (k) { if (S.b[k].sel !== null) { S.b[k].sel = null; render(); } });
  });

  render();
})();
