/* Pasaporte CLIP · motor de la demo (JS vanilla, sin dependencias)
   Mapa de itinerario no lineal: 4 estaciones (L1–L4 del Plan Maestro), cada una con sus bloques. */
(function () {
  'use strict';
  var KEY = 'pasaporteClipDemo.v2';
  var A = 'assets/';
  var face = function (n) { return A + 'mentor/' + n + '.png'; };
  var icon = function (n) { return A + 'icons/' + n + '.png'; };
  var shot = function (n) { return A + 'product/' + n + '.jpg'; };
  var VIDEOS = ['fUKoPcL42QU', 'A4Xu2r4VNpU'];

  function blocks() {
    return { prof: { seen: [], open: null }, myth: { i: 0, ans: [] }, fric: { seen: [], open: null, q: null },
      fly: { placed: {}, sel: null, tried: {} }, mxq: { i: 0, ans: [] },
      cls: { placed: {}, sel: null, tried: {} }, dil: { i: 0, ans: [] },
      tour: { seen: [], open: null, pay: -1 }, mis: { i: 0, tries: [], solved: [] },
      who: { i: 0, ans: [] }, ev: { i: 0, ans: [] }, perf: { show: false }, plan: { on: [] } };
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
    if (st === 1) return ['l2Value', 'l2Sort', 'l2Dil', 'debrief'];
    if (st === 2) return ['l3Tour', 'l3Mis', 'debrief'];
    return ['l4Who', 'l4Perf', 'l4Eval', 'l4Plan'];
  }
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
    return '<section class="card"><p class="eyebrow">' + eyebrow + '</p><h2>' + h + '</h2>' + body + '</section>';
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
  var PINS = [ // % sobre el mapa (desktop)
    { x: 15, y: 50, c: 'MX' }, { x: 38.5, y: 9 }, { x: 62, y: 50, c: 'CN' }, { x: 85.5, y: 9, c: 'AR' }];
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
      '<p class="pp-mrz">P&lt;CLIP&lt;' + esc(S.name.toUpperCase()).replace(/\s+/g, '&lt;') + '&lt;&lt;MX&lt;CN&lt;AR&lt;&lt;' + num.replace(/-/g, '') + '</p></div>';
  }
  function itinerary(hold) {
    var t = L(), m = t.map, rec = S.stamps.indexOf(null);
    var segs = [0, 1, 2].map(function (i) {
      var a = PINS[i], b = PINS[i + 1], mx = (a.x + b.x) / 2, my = Math.min(a.y, b.y) - 4;
      var d = 'M' + a.x * 6 + ' ' + a.y * 3.6 + ' Q' + mx * 6 + ' ' + my * 3.6 + ' ' + b.x * 6 + ' ' + b.y * 3.6;
      var inked = S.stamps[i] && hold !== i;
      return '<path class="seg-base" d="' + d + '"/><path class="seg-ink' + (inked ? ' on' : '') + '" id="seg-' + i + '" d="' + d + '" pathLength="100"/>';
    }).join('');
    var pins = t.stations.map(function (s, i) {
      var p = PINS[i], done = S.stamps[i] && hold !== i, isRec = i === rec;
      var dur = i === 0 && S.hub === 'mx' ? 4 : s.dur;
      var badge = done ? '<span class="stn-badge b-done">✔ ' + m.done + '</span>' : isRec ? '<span class="stn-badge b-play">● ' + m.rec + '</span>' : '<span class="stn-badge b-open">' + m.play + '</span>';
      var prio = i === 3 && S.hub === 'cn' ? '<span class="stn-badge b-prio">★ ' + t.passport.prio + '</span>' : '';
      return '<button class="pin' + (done ? ' done' : '') + (isRec ? ' rec' : '') + '" id="pin-' + i + '" data-station="' + i + '" style="left:' + p.x + '%;top:' + p.y + '%">' +
        '<span class="pin-node">' + (done ? '✔' : i + 1) + '</span>' +
        '<span class="pin-card"><small>' + (p.c ? '<i class="cc">' + p.c + '</i> ' : '') + s.stamp + '</small><b>' + s.name.split(' · ')[0] + '</b><span class="pin-long">' + s.name.split(' · ').slice(1).join(' · ') + '</span><span class="pin-meta">' + dur + ' ' + t.passport.min + (i === 0 && S.hub === 'mx' ? ' · Express' : '') + '</span>' + badge + prio + '</span>' +
        '<span class="pin-stamp" id="slot-' + i + '">' + (done ? stampHTML(i, S.stamps[i], false) : '') + '</span></button>';
    }).join('');
    return '<div class="pp-page pp-map"><div class="pp-head"><span class="eyebrow">' + t.passport.side2 + ' · MX — CN — AR</span><span class="legend">' + m.legend + '</span></div>' +
      '<div class="itinerary"><svg class="itin-svg" viewBox="0 0 600 360" preserveAspectRatio="none" aria-hidden="true">' +
        '<defs><linearGradient id="ink" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ce0058"/><stop offset="1" stop-color="#fc4c02"/></linearGradient></defs>' +
        '<ellipse class="land" cx="90" cy="230" rx="85" ry="95"/><ellipse class="land" cx="372" cy="215" rx="95" ry="85"/><ellipse class="land" cx="515" cy="95" rx="75" ry="70"/>' +
        segs + '</svg>' + pins + '</div></div>';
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
    return stage(guide('front_happy', t.bubble, t.gtitle), card(t.eyebrow, t.h, '<p class="lead">' + t.lead + '</p>' +
      '<ul class="goals">' + t.g.map(function (g, i) { return '<li><span class="n">' + (i + 1) + '</span><span>' + g + '</span></li>'; }).join('') + '</ul>' +
      '<button class="btn btn-primary btn-block" data-next>' + t.cta + '</button>'));
  };

  function ytVids(t) {
    return VIDEOS.map(function (id, i) {
      return '<figure class="vid"><div class="vid-frame" id="vf-' + i + '">' +
        '<button class="vid-play" data-vid="' + i + '" aria-label="' + t.play + ': ' + t.v[i].t + '" style="background-image:url(https://i.ytimg.com/vi/' + id + '/hqdefault.jpg)"><span class="vid-btn">▶</span></button></div>' +
        '<figcaption><b>' + t.v[i].t + '</b><small>' + t.v[i].s + '</small><a href="https://www.youtube.com/watch?v=' + id + '" target="_blank" rel="noopener">' + t.open + '</a></figcaption></figure>';
    }).join('');
  }
  V.mxData = function () {
    var t = L().ctx;
    var stats = '<div class="stat hero"><img src="' + icon('pago_efectivo') + '" alt=""><div><div class="v">' + t.hero.v + '</div><p>' + t.hero.p + '</p></div></div>' +
      t.s.map(function (x) { return '<div class="stat"><img src="' + icon(x.i) + '" alt=""><div><div class="v">' + x.v + '</div><p>' + x.p + '</p></div></div>'; }).join('');
    var why = t.why.map(function (w) { return '<div class="why"><img src="' + icon(w.i) + '" alt=""><div><b>' + w.h + '</b><p>' + w.p + '</p></div></div>'; }).join('');
    return stage(guide('side_question', t.dBubble, t.dGtitle), card(t.dEyebrow, t.dH,
      '<p class="lead">' + t.dLead + '</p><div class="stats">' + stats + '</div><p class="src">' + t.src + '</p>' +
      '<h3 class="sub-h">' + t.whyH + '</h3><div class="whys">' + why + '</div>' + foot(t.dCta)), true);
  };
  V.mxClip = function () {
    var t = L().ctx, P = S.b.prof, all = P.seen.length === t.prof.length;
    var cards = t.prof.map(function (p, i) {
      var open = P.open === i, seen = P.seen.indexOf(i) > -1;
      return '<button class="prof' + (open ? ' open' : '') + (seen ? ' seen' : '') + '" data-prof="' + i + '" aria-expanded="' + open + '" style="--pc:' + p.c + '"><span class="prof-n">' + (seen ? '✓ ' : '+ ') + p.n + '</span></button>';
    }).join('');
    var det = P.open === null ? '<div class="prof-det hint"><p>' + t.profHint + '</p></div>' :
      '<div class="prof-det" style="--pc:' + t.prof[P.open].c + '"><h4>' + t.prof[P.open].n + '</h4><dl>' +
      t.prof[P.open].d.map(function (d, k) { return '<dt>' + t.lab[k] + '</dt><dd>' + d + '</dd>'; }).join('') + '</dl></div>';
    var flow = all ? '<div class="flow-box"><b>' + t.flowH + '</b><p>' + t.flow + '</p><ul>' + t.flowK.map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul></div>' : '';
    return stage(guide(all ? 'side_happy' : 'front_normal', all ? t.pBubbleDone : t.pBubble, t.pGtitle), card(t.pEyebrow, t.pH,
      '<p class="lead">' + t.pLead + '</p><div class="value-pills offer">' + t.offer.map(function (o) { return '<span>' + o + '</span>'; }).join('') + '</div>' +
      '<h3 class="sub-h">' + t.profH + ' <small class="prof-count">' + P.seen.length + '/' + t.prof.length + ' ' + t.profOf + '</small></h3>' +
      '<div class="profs">' + cards + '</div>' + det + flow +
      '<h3 class="sub-h">' + t.vidH + '</h3><div class="vids two">' + ytVids(t) + '</div><p class="src">' + t.pSrc + '</p>' +
      foot(t.pCta, 'data-next' + (all ? '' : ' disabled'))), true);
  };

  V.myth = function () {
    var t = L().myth, M = S.b.myth, i = M.i, c = t.cards[i], a = M.ans[i], answered = a !== undefined;
    var right = answered && a === c.a;
    var bubble = !answered ? t.bubble : right ? t.bOk : t.bKo;
    var note = answered && i === 1 && t.hubNote[S.hub] ? '<div class="hub-note">' + t.hubNote[S.hub] + '</div>' : '';
    var last = i === t.cards.length - 1;
    var body = '<div class="card-foot" style="margin-top:0"><span class="step-count">' + t.card + ' ' + (i + 1) + ' ' + t.of + ' ' + t.cards.length + '</span>' +
      dotsOf(t.cards, M.ans, i, function (k, x) { return x === t.cards[k].a; }) + '</div>' +
      '<div class="flip' + (answered ? ' flipped' : '') + '"><div class="flip-in">' +
        '<div class="face face-front" aria-hidden="' + answered + '"><p class="eyebrow">' + t.myth + ' · ' + t.reality + '?</p><p class="q">' + c.s + '</p></div>' +
        '<div class="face face-back ' + (right ? 'ok' : 'ko') + '" aria-hidden="' + !answered + '">' + (answered ?
          '<div class="verdict"><span class="ic">' + (right ? '✔' : '✕') + '</span>' + (right ? t.ok : t.ko) + '</div>' +
          '<span class="answer-tag">' + t.answer + ': ' + (c.a === 'myth' ? t.myth : t.reality).toUpperCase() + '</span>' +
          '<p>' + (right ? c.ok : c.ko) + '</p>' : '') + '</div>' +
      '</div></div>' +
      (answered ? note + foot(last ? t.done : t.nextCard, 'data-act="myth-next"')
        : '<div class="choice-row"><button class="choice-big" data-myth="myth"><span class="k">🙅</span>' + t.myth + '</button><button class="choice-big" data-myth="reality"><span class="k">✅</span>' + t.reality + '</button></div>');
    return stage(guide(!answered ? 'side_question' : right ? 'side_gino' : 'front_normal', bubble, t.gtitle), card(t.eyebrow, t.h, body));
  };

  V.friction = function () {
    var t = L().friction, f = S.b.fric, all = f.seen.length === 3;
    var icons = ['tienda', 'pago_efectivo', 'nfc_tap'];
    var spots = t.spots.map(function (s, i) {
      return '<button class="spot' + (f.seen.indexOf(i) > -1 ? ' seen' : '') + '" data-spot="' + i + '" aria-expanded="' + (f.open === i) + '">' +
        '<span class="tile"><img src="' + icon(icons[i]) + '" alt=""><span class="pin-n">' + (f.seen.indexOf(i) > -1 ? '✔' : i + 1) + '</span></span><b>' + s.t + '</b></button>';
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
      card(t.eyebrow, t.h, '<div class="map"><div class="street" aria-hidden="true"></div><div class="spots">' + spots + '</div><p class="map-hint">' + (all ? t.hintDone : t.hint) + '</p></div>' + pop + q), true);
  };

  V.flywheel = function () {
    var t = L().flywheel, F = S.b.fly, done = Object.keys(F.placed).length === t.items.length;
    var tray = t.items.map(function (it, i) {
      if (F.placed[i]) return '';
      return '<button class="chip" data-chip="fly" data-i="' + i + '" aria-pressed="' + (F.sel === i) + '">' + it.t + '</button>';
    }).join('');
    function partner(id, title, sub, logo) {
      var placed = t.items.map(function (it, i) { return F.placed[i] === id ? '<div class="placed"><span>✔</span><span>' + it.t + '</span></div>' : ''; }).join('');
      return '<button class="partner' + (F.sel !== null ? ' armed' : '') + '" data-drop="fly" data-side="' + id + '" id="drop-fly-' + id + '"' + (F.sel === null ? ' aria-disabled="true"' : '') + '>' +
        '<h4>' + logo + '<span>' + title + '<small>' + sub + '</small></span></h4>' + placed + '</button>';
    }
    var board;
    if (!done) {
      board = '<div class="tray">' + tray + '</div><div class="partners">' +
        partner('clip', t.clip, t.clipS, '<img src="' + A + 'logos/logo_clip_principal.png" alt="">') +
        partner('ant', t.ant, t.antS, '<span class="mono" aria-hidden="true">🌐</span>') + '</div>' +
        '<div id="err-fly" aria-live="assertive"></div>' +
        '<p class="term">' + (F.sel === null ? t.pick : t.arm) + '</p>';
    } else {
      board = '<div class="wheel"><svg viewBox="-70 0 440 300" role="img" aria-label="' + t.finalH + ': ' + [t.w1, t.w2, t.w3, t.w4].join(' → ') + '">' +
        '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ce0058"/><stop offset="1" stop-color="#fc4c02"/></linearGradient></defs>' +
        '<g class="spin"><circle cx="150" cy="150" r="96" fill="none" stroke="url(#g)" stroke-width="8" stroke-dasharray="130 21" stroke-linecap="round"/>' +
          [0, 90, 180, 270].map(function (a) { return '<path d="M150 46 l10 8 l-10 8z" fill="#fc4c02" transform="rotate(' + (a + 30) + ' 150 150)"/>'; }).join('') + '</g>' +
        '<circle cx="150" cy="150" r="58" fill="#0f172a" stroke="#334155" stroke-width="2"/>' +
        '<text x="150" y="146" text-anchor="middle" fill="#fff" font-family="Poppins" font-weight="800" font-size="16">Merchant</text>' +
        '<text x="150" y="166" text-anchor="middle" fill="#4ade80" font-family="Poppins" font-weight="800" font-size="16">⇄ Consumer</text>' +
        [[t.w1, 150, 30], [t.w2, 258, 154], [t.w3, 150, 286], [t.w4, 42, 154]].map(function (w, k) {
          var anchor = k === 1 ? 'start' : k === 3 ? 'end' : 'middle';
          return '<text x="' + w[1] + '" y="' + w[2] + '" text-anchor="' + anchor + '" fill="#fdba74" font-family="Poppins" font-weight="700" font-size="12.5" paint-order="stroke" stroke="#0f172a" stroke-width="5">' + w[0] + '</text>';
        }).join('') + '</svg>' +
        '<div class="wheel-txt"><p class="eyebrow" style="color:var(--success-bright)">✔ Clip + Ant International</p><h3>' + t.finalH + '</h3><p>' + t.final + '</p></div></div>' +
        '<p class="term">' + t.on + '</p>';
    }
    return stage(guide(done ? 'side_gino' : 'side_question', done ? t.bubbleDone : t.bubble, t.gtitle),
      card(t.eyebrow, t.h, '<div class="fw">' + board + '</div>' + (done ? foot(t.cta) : '')), true);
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
    return stage(guide('front_happy', fill(t.introBubble), i.gtitle), card(t.introEyebrow, t.introH,
      '<ul class="goals">' + t.g.map(function (g, k) { return '<li><span class="n">' + (k + 1) + '</span><span>' + g + '</span></li>'; }).join('') + '</ul>' +
      '<button class="btn btn-primary btn-block" data-next>' + i.cta + '</button>'));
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
      foot(t.vCta)), true);
  };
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
    return stage(guide(done ? 'side_gino' : 'side_question', done ? t.sDone : t.sBubble, t.gtitle), card(t.sEyebrow, t.sH,
      '<p class="lead">' + t.sInstr + '</p>' +
      (done ? '' : '<div class="tray">' + tray + '</div>') +
      '<div class="partners">' + col('c', t.cons, 'cartera') + col('m', t.merch, 'tienda') + '</div>' +
      '<div id="err-cls" aria-live="assertive"></div>' +
      (done ? foot(t.sCta) : '<p class="term dark">' + (C.sel === null ? t.pick : t.arm) + '</p>')), true);
  };
  V.l2Dil = function () {
    var t = L().l2, r = quiz('dil', t.dil, { cta: L().flywheel.cta, label: S.lang === 'es' ? 'Dilema' : 'Dilemma' });
    var vals = '<div class="values-row">' + t.values.map(function (v) { return '<span>' + v + '</span>'; }).join('') + '</div>';
    return stage(guide(!r.answered ? 'side_duda' : r.right ? 'side_gino' : 'front_normal', t.dBubble, t.gtitle), card(t.dEyebrow, t.dH, vals + r.body), true);
  };

  /* ── Estación 3 · Aplica (simulador Mi Clip) ──────────── */
  var HOT = [{ x: 10, y: 9 }, { x: 38, y: 29.5 }, { x: 50, y: 89 }, { x: 61, y: 29.5 }];
  var PAY = ['consumer_2_pagar', 'consumer_3_escanear', 'consumer_4_metodo', 'consumer_5_exitoso'];
  function phone(img, inner) {
    return '<div class="phone"><div class="phone-screen"><img src="' + shot(img) + '" alt="Mi Clip">' + (inner || '') + '</div></div>';
  }
  V.l3Tour = function () {
    var t = L().l3, T = S.b.tour, all = T.seen.length === 4, inPay = T.pay > -1;
    var hots = inPay ? '' : HOT.map(function (h, i) {
      return '<button class="hotspot' + (T.seen.indexOf(i) > -1 ? ' seen' : '') + (T.open === i ? ' open' : '') + '" data-hot="' + i + '" style="left:' + h.x + '%;top:' + h.y + '%" aria-label="' + t.flows[i].t + '"><span>' + (T.seen.indexOf(i) > -1 ? '✔' : i + 1) + '</span></button>';
    }).join('');
    var side;
    if (inPay) {
      var p = t.pay[T.pay];
      side = '<div class="flow-card"><p class="eyebrow">' + t.flows[2].t + ' · ' + t.step + ' ' + (T.pay + 1) + ' ' + t.of + ' ' + PAY.length + '</p><h3>' + p.t + '</h3><p>' + p.d + '</p>' +
        '<div class="pay-pills">' + t.pay.map(function (x, k) { return '<button class="pp' + (k === T.pay ? ' on' : '') + '" data-pay="' + k + '">' + x.t + '</button>'; }).join('') + '</div>' +
        '<div class="flow-nav"><button class="btn btn-outline" data-pay="-1">' + t.back + '</button>' + (T.pay < PAY.length - 1 ? '<button class="btn btn-primary" data-pay="' + (T.pay + 1) + '">' + L().ui.next + '</button>' : '') + '</div></div>';
    } else if (T.open !== null) {
      var f = t.flows[T.open];
      side = '<div class="flow-card"><p class="eyebrow">' + (T.open + 1) + ' / 4</p><h3>' + f.t + '</h3><p>' + f.d + '</p>' +
        (T.open === 2 ? '<button class="btn btn-primary" data-pay="0">' + t.seeFlow + '</button>' : '') + '</div>';
    } else {
      side = '<div class="flow-card hint"><p>👆 ' + t.tHint + '</p></div>';
    }
    var list = '<ol class="flow-list">' + t.flows.map(function (f, i) { return '<li class="' + (T.seen.indexOf(i) > -1 ? 'seen' : '') + '"><span>' + (T.seen.indexOf(i) > -1 ? '✔' : i + 1) + '</span>' + f.t + '</li>'; }).join('') + '</ol>';
    return stage(guide(all ? 'side_happy' : 'front_normal', all ? t.tDone : t.tBubble, t.gtitle), card(t.tEyebrow, t.tH,
      '<div class="sim">' + phone(inPay ? PAY[T.pay] : 'consumer_1_home', hots) + '<div class="sim-side">' + side + list + '</div></div>' +
      '<p class="src">' + t.capNote + '</p>' + (all ? foot(t.tCta) : '')), true);
  };
  V.l3Mis = function () {
    var t = L().l3, M = S.b.mis, i = M.i, m = t.mis[i], solved = M.solved[i], tries = M.tries[i] || [], last = i === t.mis.length - 1;
    var lastTry = tries[tries.length - 1], wrong = !solved && lastTry !== undefined;
    var sheet = '<div class="sheet' + (solved ? ' gone' : '') + '"><p>' + t.ask + '</p>' + t.opts.map(function (o, k) {
      var cls = tries.indexOf(k) > -1 && k !== m.c ? ' ko' : '';
      return '<button class="sheet-opt' + cls + '" data-mis="' + k + '" ' + (solved || cls ? 'disabled' : '') + '>' + o + '</button>';
    }).join('') + '</div>';
    var success = solved ? '<div class="ok-overlay"><span>✔</span><b>' + t.done + '</b></div>' : '';
    var screen = solved && m.c === 0 ? 'consumer_5_exitoso' : 'consumer_1_home';
    var dots = t.mis.map(function (_, k) { return '<i class="' + (M.solved[k] ? 'ok' : k === i ? 'on' : '') + '"></i>'; }).join('');
    var side = '<div class="persona"><span class="av" aria-hidden="true">' + m.av + '</span><div><p class="eyebrow">' + t.mission + ' ' + (i + 1) + ' · ' + m.who + '</p><p class="qtext">' + m.q + '</p></div></div>' +
      (solved ? '<div class="fb ok" role="status"><b>✔</b><span>' + m.ok + '</span></div>' + foot(last ? t.mCta : t.nextMis, 'data-act="mis-next"')
        : wrong ? '<div class="fb ko" role="status"><b>✕</b><span>' + m.ko + '</span></div>' : '');
    return stage(guide(solved ? 'side_gino' : wrong ? 'front_normal' : 'side_question', t.mBubble, t.gtitle), card(t.mEyebrow, t.mH,
      '<div class="card-foot" style="margin-top:0"><span class="step-count">' + (i + 1) + ' / ' + t.mis.length + '</span><div class="dots" aria-hidden="true">' + dots + '</div></div>' +
      '<div class="sim">' + phone(screen, (solved && m.c === 0 ? '' : success) + sheet) + '<div class="sim-side" id="mis-side">' + side + '</div></div>'), true);
  };

  /* ── Estación 4 · Valida y actúa ──────────────────────── */
  V.l4Who = function () {
    var t = L().l4, r = quiz('who', t.who, { cta: t.pCta.replace(/.*/, L().ui.next) });
    return stage(guide(!r.answered ? 'side_question' : r.right ? 'side_gino' : 'front_normal', t.wBubble, t.gtitle), card(t.wEyebrow, t.wH, r.body));
  };
  V.l4Perf = function () {
    var t = L().l4, cn = S.hub === 'cn', show = cn || S.b.perf.show;
    var block = '<div class="reserved' + (cn ? ' mine' : '') + '"><span class="stn-badge b-prio">★ ' + t.pTag + '</span><p>' + t.pText + '</p><div class="slot">' + t.pSlot + '</div></div>';
    var body = show ? block + (cn ? '' : '<p class="src">' + t.pBridge + '</p>')
      : '<div class="bridge"><p>' + t.pBridge + '</p><button class="btn btn-outline" data-act="perf-show">' + t.pShow + '</button></div>';
    return stage(guide(cn ? 'side_happy' : 'front_normal', cn ? t.pBubbleCn : t.pBubble, t.gtitle), card(t.pEyebrow, t.pH, body + foot(t.pCta)));
  };
  V.l4Eval = function () {
    var t = L().l4, r = quiz('ev', t.ev, { cta: L().ui.next, label: t.case });
    return stage(guide(!r.answered ? 'side_duda' : r.right ? 'side_gino' : 'front_normal', t.eBubble, t.gtitle), card(t.eEyebrow, t.eH, r.body));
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
    root.innerHTML = topbar() + v();
    after();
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
      var pin = document.getElementById('pin-' + i); pin.classList.add('done'); pin.classList.remove('rec');
      pin.querySelector('.pin-node').textContent = '✔';
      var b = pin.querySelector('.stn-badge'); b.className = 'stn-badge b-done'; b.textContent = '✔ ' + L().map.done;
      var seg = document.getElementById('seg-' + i); if (seg) seg.classList.add('on');
      var nx = S.stamps.indexOf(null); if (nx > -1) { var np = document.getElementById('pin-' + nx); if (np) { np.classList.add('rec'); var nb = np.querySelector('.stn-badge'); nb.className = 'stn-badge b-play'; nb.textContent = '● ' + L().map.rec; } }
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
    if (act === 'mis-next') { if (S.b.mis.i < 2) { S.b.mis.i++; save(); render(); } else next(); return; }
    if (act === 'perf-show') { S.b.perf.show = true; save(); render(); return; }
    if (act === 'download') { download(); sfx.ok(); return; }
    if (b.id === 'issue') {
      var lg = S.lang, sd = S.sound, nm = S.name.trim(), hb = S.hub;
      S = fresh(); S.lang = lg; S.sound = sd; S.name = nm; S.hub = hb; S.issued = Date.now();
      sfx.ok(); go('map'); return;
    }
    if (d.vid !== undefined) {
      var id = VIDEOS[+d.vid], fr = document.getElementById('vf-' + d.vid);
      fr.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0" title="' + L().ctx.v[+d.vid].t + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || S.screen !== 'st') return;
    ['fly', 'cls'].forEach(function (k) { if (S.b[k].sel !== null) { S.b[k].sel = null; render(); } });
  });

  render();
})();
