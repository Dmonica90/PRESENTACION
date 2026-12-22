/* Pasaporte CLIP · motor de la demo (JS vanilla, sin dependencias) */
(function () {
  'use strict';
  var KEY = 'pasaporteClipDemo.v1';
  var A = 'assets/';
  var face = function (n) { return A + 'mentor/' + n + '.png'; };
  var icon = function (n) { return A + 'icons/' + n + '.png'; };

  function fresh() {
    return { lang: 'es', sound: true, name: '', hub: null, issued: null, screen: 'cold',
      score: 0, streak: 0, best: 0, firstOk: 0, firstTotal: 0, stamped: false,
      myth: { i: 0, ans: [] }, fric: { seen: [], open: null, q: null },
      fly: { placed: {}, sel: null, tried: {} }, mxq: { i: 0, ans: [] } };
  }
  var S = load() || fresh();
  var resumable = !!(S.name && S.hub && S.screen !== 'cold' && S.screen !== 'title');
  if (S.screen !== 'cold') { S.screen = 'title'; }

  function load() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* file:// sin storage */ } }

  var L = function () { return window.I18N[S.lang]; };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function fill(s) { return String(s).replace('{name}', esc(S.name || 'Clipper')).replace('{pts}', S.score); }

  function route() {
    var head = ['cold', 'title', 'checkin', 'passport'];
    var tail = ['flywheel', 'debrief', 'stamp'];
    var mid = S.hub === 'mx' ? ['mxIntro', 'mxStats', 'mxQuiz'] : ['intro', 'myth', 'friction'];
    return head.concat(mid, tail);
  }
  function go(screen) { S.screen = screen; save(); render(); window.scrollTo(0, 0); }
  function next() { var r = route(); go(r[Math.min(r.indexOf(S.screen) + 1, r.length - 1)]); }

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

  function award(ok, first) {
    if (first) { S.firstTotal++; if (ok) S.firstOk++; }
    if (ok) { S.score += 50; S.streak++; S.best = Math.max(S.best, S.streak); sfx.ok(); }
    else { S.score = Math.max(0, S.score - 15); S.streak = 0; sfx.ko(); }
    save();
  }
  function announce(msg) { var el = document.getElementById('live'); if (el) { el.textContent = ''; setTimeout(function () { el.textContent = msg; }, 30); } }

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
    var t = L(), r = route(), idx = r.indexOf(S.screen), start = r.indexOf('passport');
    var pct = Math.round(Math.max(0, idx - start) / (r.length - 1 - start) * 100);
    var pills = t.stations.map(function (s, i) {
      var cls = i === 0 ? (S.stamped ? 'done' : 'on') : '';
      return '<span class="st-pill ' + cls + '" title="' + s.stamp + '">' + (i === 0 && S.stamped ? '✔' : i + 1) + '<b> · ' + s.stamp + '</b></span>';
    }).join('');
    return '<header class="hud"><div class="hud-in">' +
      '<img class="hud-logo" src="' + A + 'logos/logo_mi_clip.png" alt="Mi Clip">' +
      '<div class="hud-title">' + (S.lang === 'es' ? 'Pasaporte CLIP' : 'CLIP Passport') + '<small>' + esc(S.name) + ' · ' + t.hubs[S.hub] + ' · ' + (S.hub === 'mx' ? t.routes.express : t.routes.full) + '</small></div>' +
      '<nav class="stations" aria-label="' + t.ui.station + '">' + pills + '</nav>' +
      '<div class="counters" aria-live="polite">' +
        '<span class="counter" title="' + t.ui.points + '">⚡ <span data-bump id="c-pts">' + S.score + '</span></span>' +
        '<span class="counter" title="' + t.ui.streak + '">🔥 ×<span data-bump id="c-str">' + S.streak + '</span></span>' +
        '<span class="counter" title="' + t.ui.stamps + '">🔏 ' + (S.stamped ? 1 : 0) + '/4</span>' +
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
    return hud() + '<div class="stage screen">' + g + '<main class="main"><div class="main-in' + (wide ? ' wide' : '') + '">' + main + '</div></main></div>';
  }
  function card(eyebrow, h, body) {
    return '<section class="card"><p class="eyebrow">' + eyebrow + '</p><h2>' + h + '</h2>' + body + '</section>';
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
      (resumable ? '<p class="meta" style="margin-top:12px"><button class="link" data-act="resume">' + t.resume + ' · ' + esc(S.name) + ' ➜</button></p>' : '') +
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

  function passportHTML(anim) {
    var t = L(), p = t.passport, issued = new Date(S.issued || Date.now());
    var dateStr = issued.toLocaleDateString(S.lang === 'es' ? 'es-MX' : 'en-US', { day: '2-digit', month: 'short', year: 'numeric' });
    var num = 'CLIP-' + S.hub.toUpperCase() + '-' + String(Math.abs(hash(S.name)) % 9000 + 1000);
    var initials = S.name.trim().split(/\s+/).map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase();
    var stamped = S.stamped && !anim;
    var stns = t.stations.map(function (s, i) {
      var st = i === 0 ? (stamped ? 'done' : 'on') : 'locked';
      var dur = i === 0 && S.hub === 'mx' ? 4 : s.dur;
      var badge = st === 'done' ? '<span class="stn-badge b-done">✔ ' + p.done + '</span>' : st === 'on' ? '<span class="stn-badge b-play">● ' + p.play + '</span>' : '<span class="stn-badge b-lock">🔒 ' + p.lock + '</span>';
      var prio = i === 3 && S.hub === 'cn' ? '<br><span class="stn-badge b-prio">★ ' + p.prio + '</span>' : '';
      var slot = i === 0 ? '<div class="stamp-slot" id="slot">' + (stamped ? stampHTML(dateStr, false) : '') + '</div>' : '';
      return '<div class="stn ' + st + '"><div class="stn-node">' + (st === 'done' ? '✔' : i + 1) + '</div>' +
        '<div class="stn-txt"><small>' + s.stamp + '</small><b>' + s.name + '</b><span>' + dur + ' ' + p.min + (i === 0 && S.hub === 'mx' ? ' · Express' : '') + '</span>' + prio + '</div>' + badge + slot + '</div>';
    }).join('');
    return '<div class="passport">' +
      '<div class="pp-page"><div class="pp-head"><img src="' + A + 'logos/logo_clip_principal.png" alt="Clip"><span class="eyebrow">' + p.side1 + '</span></div>' +
        '<div class="pp-id"><div class="pp-photo" aria-hidden="true">' + esc(initials || 'C') + '</div><div class="pp-fields">' +
          '<div class="pp-f"><small>' + p.fName + '</small><b>' + esc(S.name) + '</b></div>' +
          '<div class="pp-f"><small>' + p.fHub + '</small><b>' + t.hubs[S.hub] + '</b></div>' +
          '<div class="pp-f"><small>' + p.fIssued + '</small><b>' + dateStr + '</b></div>' +
          '<div class="pp-f"><small>' + p.fNo + '</small><b>' + num + '</b></div></div></div>' +
        '<span class="route-tag">✈️ ' + (S.hub === 'mx' ? t.routes.express : t.routes.full) + '</span>' +
        '<p class="pp-mrz">P&lt;CLIP&lt;' + esc(S.name.toUpperCase()).replace(/\s+/g, '&lt;') + '&lt;&lt;MX&lt;CN&lt;AR&lt;&lt;' + num.replace(/-/g, '') + '</p>' +
      '</div>' +
      '<div class="pp-page"><div class="pp-head"><span class="eyebrow">' + p.side2 + ' · MX — CN — AR</span></div>' +
        '<div class="itin"><div class="itin-line"><i id="route-ink" style="height:' + (stamped ? '33%' : '0') + '"></i></div>' + stns + '</div></div>' +
    '</div>';
  }
  function stampHTML(dateStr, hit) {
    return '<div class="stamp' + (hit ? ' hit' : '') + '" role="img" aria-label="' + L().stations[0].stamp + '"><div>' + L().stations[0].stamp.toUpperCase() + '<em>' + dateStr + '</em><em>✔ CLIP</em></div></div>';
  }
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) { h = ((h << 5) - h) + s.charCodeAt(i); h |= 0; } return h; }

  V.passport = function () {
    var p = L().passport;
    return stage(guide('side_happy', fill(p.bubble), p.gtitle),
      passportHTML(false) + '<div class="card-foot" style="justify-content:flex-end"><button class="btn btn-primary" data-next>' + p.cta + '</button></div>', true);
  };

  V.intro = function () {
    var t = L().intro;
    return stage(guide('front_happy', t.bubble, t.gtitle), card(t.eyebrow, t.h, '<p class="lead">' + t.lead + '</p>' +
      '<ul class="goals">' + t.g.map(function (g, i) { return '<li><span class="n">' + (i + 1) + '</span><span>' + g + '</span></li>'; }).join('') + '</ul>' +
      '<button class="btn btn-primary btn-block" data-next>' + t.cta + '</button>'));
  };

  V.myth = function () {
    var t = L().myth, i = S.myth.i, c = t.cards[i], a = S.myth.ans[i], answered = a !== undefined;
    var right = answered && a === c.a;
    var dots = t.cards.map(function (_, k) { var x = S.myth.ans[k]; return '<i class="' + (x === undefined ? (k === i ? 'on' : '') : (x === t.cards[k].a ? 'ok' : 'ko')) + '"></i>'; }).join('');
    var bubble = !answered ? t.bubble : right ? t.bOk : t.bKo;
    var note = answered && i === 1 && t.hubNote[S.hub] ? '<div class="hub-note">' + t.hubNote[S.hub] + '</div>' : '';
    var last = i === t.cards.length - 1;
    var body = '<div class="card-foot" style="margin-top:0"><span class="step-count">' + t.card + ' ' + (i + 1) + ' ' + t.of + ' ' + t.cards.length + '</span><div class="dots" aria-hidden="true">' + dots + '</div></div>' +
      '<div class="flip' + (answered ? ' flipped' : '') + '"><div class="flip-in">' +
        '<div class="face face-front" aria-hidden="' + answered + '"><p class="eyebrow">' + t.myth + ' · ' + t.reality + '?</p><p class="q">' + c.s + '</p></div>' +
        '<div class="face face-back ' + (right ? 'ok' : 'ko') + '" aria-hidden="' + !answered + '">' + (answered ?
          '<div class="verdict"><span class="ic">' + (right ? '✔' : '✕') + '</span>' + (right ? t.ok : t.ko) + '</div>' +
          '<span class="answer-tag">' + t.answer + ': ' + (c.a === 'myth' ? t.myth : t.reality).toUpperCase() + '</span>' +
          '<p>' + (right ? c.ok : c.ko) + '</p>' : '') + '</div>' +
      '</div></div>' +
      (answered ? note + '<div class="card-foot"><span></span><button class="btn btn-primary" data-act="myth-next">' + (last ? t.done : t.nextCard) + '</button></div>'
        : '<div class="choice-row"><button class="choice-big" data-myth="myth"><span class="k">🙅</span>' + t.myth + '</button><button class="choice-big" data-myth="reality"><span class="k">✅</span>' + t.reality + '</button></div>');
    return stage(guide(!answered ? 'side_question' : right ? 'side_gino' : 'front_normal', bubble, t.gtitle), card(t.eyebrow, t.h, body));
  };

  V.friction = function () {
    var t = L().friction, f = S.fric, all = f.seen.length === 3;
    var icons = ['tienda', 'pago_efectivo', 'nfc_tap'];
    var spots = t.spots.map(function (s, i) {
      return '<button class="spot' + (f.seen.indexOf(i) > -1 ? ' seen' : '') + '" data-spot="' + i + '" aria-expanded="' + (f.open === i) + '">' +
        '<span class="tile"><img src="' + icon(icons[i]) + '" alt=""><span class="pin">' + (f.seen.indexOf(i) > -1 ? '✔' : i + 1) + '</span></span><b>' + s.t + '</b></button>';
    }).join('');
    var pop = '';
    if (f.open !== null) {
      var s = t.spots[f.open];
      pop = '<div class="pop' + (s.o ? '' : ' single') + '" aria-live="polite"><div class="fr"><small>✕ ' + t.fr + '</small>' + s.f + '</div>' + (s.o ? '<div class="op"><small>✔ ' + t.op + '</small>' + s.o + '</div>' : '') + '</div>';
    }
    var q = '';
    if (all) {
      q = '<div style="margin-top:var(--space-8)"><p class="eyebrow">' + t.qEyebrow + '</p><p style="font:700 var(--fs-lg)/1.4 var(--font-display);color:var(--text-heading);margin-top:8px">' + t.q + '</p><div class="opts">' +
        t.opts.map(function (o, k) {
          var cls = f.q === null ? '' : k === t.correct ? 'ok' : k === f.q ? 'ko' : '';
          return '<button class="opt ' + cls + '" data-fq="' + k + '" ' + (f.q !== null ? 'disabled' : '') + '><span class="l">' + 'AB'[k] + '</span><span>' + o + '</span></button>';
        }).join('') + '</div>' +
        (f.q !== null ? '<div class="fb ' + (f.q === t.correct ? 'ok' : 'ko') + '" role="status"><b>' + (f.q === t.correct ? '✔' : '✕') + '</b><span>' + t.fb + '</span></div>' +
          '<div class="card-foot"><span></span><button class="btn btn-primary" data-next>' + t.cta + '</button></div>' : '') + '</div>';
    }
    return stage(guide(all ? 'side_question' : 'front_normal', all ? t.bubbleQ : t.bubble, t.gtitle),
      card(t.eyebrow, t.h, '<div class="map"><div class="street" aria-hidden="true"></div><div class="spots">' + spots + '</div><p class="map-hint">' + (all ? t.hintDone : t.hint) + '</p></div>' + pop + q), true);
  };

  V.flywheel = function () {
    var t = L().flywheel, F = S.fly, done = Object.keys(F.placed).length === t.items.length;
    var tray = t.items.map(function (it, i) {
      if (F.placed[i]) return '';
      return '<button class="chip" data-chip="' + i + '" aria-pressed="' + (F.sel === i) + '">' + it.t + '</button>';
    }).join('');
    function partner(id, title, sub, logo) {
      var placed = t.items.map(function (it, i) { return F.placed[i] === id ? '<div class="placed"><span>✔</span><span>' + it.t + '</span></div>' : ''; }).join('');
      return '<button class="partner' + (F.sel !== null ? ' armed' : '') + '" data-partner="' + id + '" id="pt-' + id + '"' + (F.sel === null ? ' aria-disabled="true"' : '') + '>' +
        '<h4>' + logo + '<span>' + title + '<small>' + sub + '</small></span></h4>' + placed + '</button>';
    }
    var board;
    if (!done) {
      board = '<div class="tray">' + tray + '</div><div class="partners">' +
        partner('clip', t.clip, t.clipS, '<img src="' + A + 'logos/logo_clip_principal.png" alt="">') +
        partner('ant', t.ant, t.antS, '<span class="mono" aria-hidden="true">🌐</span>') + '</div>' +
        '<div id="fw-err" aria-live="assertive"></div>' +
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
      card(t.eyebrow, t.h, '<div class="fw">' + board + '</div>' + (done ? '<div class="card-foot"><span></span><button class="btn btn-primary" data-next>' + t.cta + '</button></div>' : '')), true);
  };

  V.debrief = function () {
    var t = L().debrief;
    return stage(guide('side_happy', fill(t.bubble), t.gtitle), card(t.eyebrow, t.h,
      '<ul class="goals">' + t.k.map(function (k, i) { return '<li><span class="n">' + (i + 1) + '</span><span>' + k + '</span></li>'; }).join('') + '</ul>' +
      '<div class="tally"><div><b>' + S.firstOk + '/' + S.firstTotal + '</b><small>' + t.tOk + '</small></div><div><b>' + S.score + '</b><small>' + t.tPts + '</small></div><div><b>×' + S.best + '</b><small>' + t.tStreak + '</small></div></div>' +
      '<button class="btn btn-primary btn-block" data-act="stamp">' + t.cta + '</button>'));
  };

  V.stamp = function () {
    var p = L().passport, t = L().stamp;
    return stage(guide('side_gino', fill(p.bubbleDone), p.gtitle),
      passportHTML(!S.stamped) +
      '<div id="final" hidden><div class="final"><div>' +
        '<div class="time">' + t.finalTime + ' <em>' + t.finalAM + '</em></div><p>' + t.finalP + '</p>' +
        '<h3>' + fill(t.h) + '</h3><p>' + fill(t.score) + '</p>' +
        '<div class="final-actions"><button class="btn btn-white" data-act="reset">' + t.again + '</button><button class="btn btn-ghost" disabled style="background:transparent;color:rgba(255,255,255,.5)">🔒 ' + t.next + '</button></div>' +
      '</div><img class="badge" src="' + icon('trofeo') + '" alt=""></div></div>', true);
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
      t.todo.map(function (s) { return '<div class="stat todo"><div><div class="v">' + s.v + '</div><p>' + s.p + '</p></div></div>'; }).join('');
    return stage(guide('side_happy', t.statsBubble, t.statsGtitle), card(t.statsEyebrow, t.statsH,
      '<div class="stats">' + stats + '</div><p class="src">' + t.src + '</p>' +
      '<div class="card-foot"><span></span><button class="btn btn-primary" data-next>' + t.statsCta + '</button></div>'), true);
  };
  V.mxQuiz = function () {
    var t = L().mx, i = S.mxq.i, q = t.q[i], a = S.mxq.ans[i], answered = a !== undefined, right = a === q.c;
    var dots = t.q.map(function (_, k) { var x = S.mxq.ans[k]; return '<i class="' + (x === undefined ? (k === i ? 'on' : '') : (x === t.q[k].c ? 'ok' : 'ko')) + '"></i>'; }).join('');
    var last = i === t.q.length - 1;
    var body = '<div class="card-foot" style="margin-top:0"><span class="step-count">' + (i + 1) + ' / ' + t.q.length + '</span><div class="dots" aria-hidden="true">' + dots + '</div></div>' +
      '<p style="font:700 var(--fs-xl)/1.35 var(--font-display);color:var(--text-heading);margin-top:var(--space-5)">' + q.q + '</p>' +
      '<div class="opts">' + q.o.map(function (o, k) {
        var cls = !answered ? '' : k === q.c ? 'ok' : k === a ? 'ko' : '';
        return '<button class="opt ' + cls + '" data-mq="' + k + '" ' + (answered ? 'disabled' : '') + '><span class="l">' + 'ABC'[k] + '</span><span style="font-family:var(--font-display);font-weight:700;font-size:var(--fs-lg)">' + o + '</span></button>';
      }).join('') + '</div>' +
      (answered ? '<div class="fb ' + (right ? 'ok' : 'ko') + '" role="status"><b>' + (right ? '✔' : '✕') + '</b><span>' + q.f + '</span></div>' +
        '<div class="card-foot"><span></span><button class="btn btn-primary" data-act="mq-next">' + (last ? t.quizCta : L().myth.nextCard) + '</button></div>' : '');
    return stage(guide(!answered ? 'side_question' : right ? 'side_gino' : 'front_normal', t.quizBubble, t.quizGtitle), card(t.quizEyebrow, t.quizH, body));
  };

  /* ── Render + eventos ────────────────────────────────── */
  var root = document.getElementById('app');
  function render() {
    document.documentElement.lang = S.lang;
    document.title = (S.lang === 'es' ? 'Pasaporte CLIP · Onboarding Consumer Mi Clip' : 'CLIP Passport · Onboarding Consumer Mi Clip');
    document.body.classList.toggle('has-hud', ['cold', 'title', 'checkin'].indexOf(S.screen) < 0);
    root.innerHTML = topbar() + (V[S.screen] || V.title)();
    after();
  }
  function after() {
    var n = document.getElementById('name');
    if (n) {
      n.addEventListener('input', function () { S.name = n.value; save(); document.getElementById('issue').disabled = !(S.name.trim().length >= 2 && S.hub); });
      n.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !document.getElementById('issue').disabled) document.getElementById('issue').click(); });
    }
    if (S.screen === 'mxStats') countUp();
    if (S.screen === 'stamp') {
      if (!S.stamped) setTimeout(doStamp, 650);
      else document.getElementById('final').hidden = false;
    }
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
  function doStamp() {
    var slot = document.getElementById('slot'); if (!slot) return;
    var dateStr = new Date(S.issued || Date.now()).toLocaleDateString(S.lang === 'es' ? 'es-MX' : 'en-US', { day: '2-digit', month: 'short', year: 'numeric' });
    slot.innerHTML = '<div class="ink-burst"></div>' + stampHTML(dateStr, true);
    setTimeout(sfx.stamp, 280);
    S.stamped = true; save();
    setTimeout(function () {
      var stn = slot.closest('.stn'); stn.classList.remove('on'); stn.classList.add('done');
      stn.querySelector('.stn-node').textContent = '✔';
      var b = stn.querySelector('.stn-badge'); b.className = 'stn-badge b-done'; b.textContent = '✔ ' + L().passport.done;
      document.getElementById('route-ink').style.height = '33%';
      var pill = document.querySelector('.st-pill.on'); if (pill) { pill.className = 'st-pill done'; pill.innerHTML = '✔<b> · ' + L().stations[0].stamp + '</b>'; }
      var c = document.querySelectorAll('.counter')[2]; if (c) c.textContent = '🔏 1/4';
    }, 750);
    setTimeout(function () { var f = document.getElementById('final'); f.hidden = false; f.scrollIntoView({ behavior: 'smooth', block: 'center' }); sfx.win(); announce(fill(L().stamp.h)); }, 1700);
  }
  function bump() { ['c-pts', 'c-str'].forEach(function (id) { var e = document.getElementById(id); if (e) { e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); } }); }

  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || b.disabled) return;
    var d = b.dataset;
    if (d.lang) { S.lang = d.lang; save(); render(); return; }
    if (d.go) { sfx.click(); go(d.go); return; }
    if ('next' in d) { sfx.click(); next(); return; }
    if (d.hub) { S.hub = d.hub; save(); sfx.click(); render(); var n = document.getElementById('name'); if (n && !S.name) n.focus(); return; }
    if (d.myth) {
      var t = L().myth, i = S.myth.i, ok = d.myth === t.cards[i].a;
      S.myth.ans[i] = d.myth; award(ok, true); render(); bump(); announce(ok ? t.ok : t.ko); return;
    }
    if (d.spot !== undefined) {
      var k = +d.spot; S.fric.open = k; if (S.fric.seen.indexOf(k) < 0) S.fric.seen.push(k); sfx.click(); save(); render(); return;
    }
    if (d.fq !== undefined) { var fq = +d.fq, okf = fq === L().friction.correct; S.fric.q = fq; award(okf, true); render(); bump(); return; }
    if (d.mq !== undefined) { var mq = +d.mq, okm = mq === L().mx.q[S.mxq.i].c; S.mxq.ans[S.mxq.i] = mq; award(okm, true); render(); bump(); return; }
    if (d.chip !== undefined) { S.fly.sel = S.fly.sel === +d.chip ? null : +d.chip; sfx.click(); render(); return; }
    if (d.partner) {
      var F = S.fly; if (F.sel === null) return;
      var item = L().flywheel.items[F.sel], first = !F.tried[F.sel], okp = item.p === d.partner;
      F.tried[F.sel] = true;
      if (okp) { F.placed[F.sel] = d.partner; F.sel = null; award(true, first); render(); bump(); }
      else {
        award(false, first); bump();
        var el = document.getElementById('pt-' + d.partner); el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
        document.getElementById('fw-err').innerHTML = '<div class="fb ko" style="margin-top:var(--space-4)"><b>✕</b><span>' + L().flywheel.err + '</span></div>';
        document.getElementById('c-pts').textContent = S.score; document.getElementById('c-str').textContent = S.streak;
      }
      return;
    }
    var act = d.act;
    if (act === 'sound') { S.sound = !S.sound; save(); render(); sfx.click(); return; }
    if (act === 'reset') { var lang = S.lang, snd = S.sound; S = fresh(); S.lang = lang; S.sound = snd; resumable = false; go('checkin'); return; }
    if (act === 'resume') { go(S.stamped ? 'stamp' : route()[route().indexOf('passport')]); return; }
    if (act === 'myth-next') { if (S.myth.i < 2) { S.myth.i++; save(); render(); } else next(); return; }
    if (act === 'mq-next') { if (S.mxq.i < 2) { S.mxq.i++; save(); render(); } else next(); return; }
    if (act === 'stamp') { next(); return; }
    if (b.id === 'issue') {
      S.name = S.name.trim(); S.issued = S.issued || Date.now();
      S.score = 0; S.streak = 0; S.best = 0; S.firstOk = 0; S.firstTotal = 0; S.stamped = false;
      S.myth = { i: 0, ans: [] }; S.fric = { seen: [], open: null, q: null }; S.fly = { placed: {}, sel: null, tried: {} }; S.mxq = { i: 0, ans: [] };
      sfx.ok(); go('passport');
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && S.fly.sel !== null && S.screen === 'flywheel') { S.fly.sel = null; render(); }
  });

  render();
})();
