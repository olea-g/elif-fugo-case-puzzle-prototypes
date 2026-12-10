// Potion Sort — oyun ekranı, animasyonlar, sesler.
// Kurallar engine.js'de, bölümler levels.js'de.
(function () {
  "use strict";
  const E = window.SortEngine;
  const LEVELS = window.LEVELS;
  const SAVE_KEY = "potionsort.v1";

  // ---------- Renkler ----------
  const POTION = {
    R: "#FF4D5E", B: "#3F82FF", Y: "#FFD93B", P: "#FF5FCB", C: "#38D9F5",
    O: "#FF9B2F", G: "#46D66A", V: "#A96BFF", W: "#F2ECFF", T: "#16C8A6",
  };
  const UI = { gold: "#FFC94A", goldLight: "#FFE59A", goldDark: "#B8790F", cream: "#FFF4DC", plum: "#3b1b4d", ink: "#1b0f2e" };
  const BREW = "#7a4bb0";
  const FONT = '"Paytone One", ui-rounded, "SF Pro Rounded", system-ui, sans-serif';

  // ---------- Diller ----------
  const STR = {
    en: {
      level: "Level {n}", hard: "HARD", veryhard: "VERY HARD",
      brewDone: "Brew Complete!", allDone: "All Potions Brewed!", next: "Next", levels: "Levels",
      book: "Potion Book",
      tut1: "Tap a bottle to pick it up.",
      tut2: "Now tap another bottle to pour into it.",
      tut3: "Fill each bottle with a single color!",
      rule: "You can pour only onto the same color, or into an empty bottle.",
    },
    tr: {
      level: "Bölüm {n}", hard: "ZOR", veryhard: "ÇOK ZOR",
      brewDone: "İksir Hazır!", allDone: "Tüm İksirler Hazır!", next: "Devam", levels: "Bölümler",
      book: "İksir Kitabı",
      tut1: "Bir şişeye dokun, eline al.",
      tut2: "Şimdi dökmek için başka bir şişeye dokun.",
      tut3: "Her şişeyi tek bir renkle doldur!",
      rule: "Sadece aynı rengin üstüne ya da boş bir şişeye dökebilirsin.",
    },
  };
  let lang = "en";
  try { lang = localStorage.getItem("potionsort.v1.lang") === "tr" ? "tr" : "en"; } catch (e) {}
  const T = (k, n) => (STR[lang][k] || STR.en[k]).replace("{n}", n);
  function toggleLang() {
    lang = lang === "en" ? "tr" : "en";
    try { localStorage.setItem("potionsort.v1.lang", lang); } catch (e) {}
  }

  const hexRgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const toHex = (c) => "#" + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
  const mix = (a, b, t) => { const x = hexRgb(a), y = hexRgb(b); return toHex([x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t]); };
  const lighten = (h, t) => mix(h, "#ffffff", t);
  const darken = (h, t) => mix(h, "#000000", t);
  const rgba = (h, a) => { const c = hexRgb(h); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = {
    out: (t) => 1 - Math.pow(1 - t, 3),
    inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    in: (t) => t * t * t,
    back: (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
  };
  const rot = (x, y, a) => { const c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, x * s + y * c]; };

  // ---------- Kayıt ----------
  let progress = { unlocked: 1, done: {}, current: 0 };
  try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (s && s.unlocked) progress = Object.assign(progress, s); } catch (e) {}
  if (/[?&]all\b/.test(location.search)) progress.unlocked = LEVELS.length;
  const save = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(progress)); } catch (e) {} };

  // ---------- Görseller (Midjourney gelince art/ klasörüne) ----------
  const ART = {};
  ["wizard", "wizard_happy", "cauldron", "background"].forEach((name) => {
    const img = new Image();
    img.onload = () => { ART[name] = img; };
    img.src = "art/" + name + ".png";
  });

  // ---------- Ses (kodla üretiliyor) ----------
  const Sound = (() => {
    let ac = null, master = null, muted = false, noiseBuf = null;
    try { muted = localStorage.getItem(SAVE_KEY + ".muted") === "1"; } catch (e) {}
    function unlock() {
      if (!ac) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        ac = new AC(); master = ac.createGain(); master.gain.value = muted ? 0 : 0.9; master.connect(ac.destination);
      }
      if (ac.state === "suspended") ac.resume();
    }
    function tone(freq, dur, o) {
      if (!ac || muted) return;
      o = o || {};
      const t0 = ac.currentTime + (o.delay || 0);
      const osc = ac.createOscillator(), g = ac.createGain();
      osc.type = o.type || "sine";
      osc.frequency.setValueAtTime(freq, t0);
      if (o.slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq * o.slide), t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(o.vol || 0.15, t0 + (o.attack || 0.005));
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g); g.connect(master); osc.start(t0); osc.stop(t0 + dur + 0.03);
    }
    function noise(dur, o) {
      if (!ac || muted) return;
      o = o || {};
      if (!noiseBuf) {
        noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
        const d = noiseBuf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      const t0 = ac.currentTime + (o.delay || 0);
      const src = ac.createBufferSource(); src.buffer = noiseBuf;
      const f = ac.createBiquadFilter(); f.type = o.type || "bandpass";
      f.frequency.setValueAtTime(o.freq || 1000, t0);
      if (o.sweep) f.frequency.exponentialRampToValueAtTime((o.freq || 1000) * o.sweep, t0 + dur);
      f.Q.value = o.q || 1;
      const g = ac.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(o.vol || 0.2, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(f); f.connect(g); g.connect(master); src.start(t0); src.stop(t0 + dur + 0.03);
    }
    const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98, 1760, 2093];
    return {
      unlock,
      get muted() { return muted; },
      toggle() {
        muted = !muted;
        try { localStorage.setItem(SAVE_KEY + ".muted", muted ? "1" : "0"); } catch (e) {}
        if (master) master.gain.value = muted ? 0 : 0.9;
      },
      select() { tone(700, 0.09, { vol: 0.12, slide: 1.6 }); tone(1400, 0.07, { vol: 0.04, delay: 0.02 }); },
      deselect() { tone(820, 0.08, { vol: 0.08, slide: 0.7 }); },
      nope() { tone(190, 0.09, { type: "triangle", vol: 0.2, slide: 0.85 }); tone(160, 0.12, { type: "triangle", vol: 0.17, delay: 0.1, slide: 0.8 }); },
      glug(fill) { tone(240 + fill * 420 + Math.random() * 50, 0.075, { vol: 0.11, slide: 1.4 }); },
      pop() { noise(0.05, { freq: 2000, q: 2, vol: 0.4 }); tone(950, 0.07, { vol: 0.2, slide: 0.35 }); },
      puf(step) {
        noise(0.4, { freq: 500, q: 0.7, vol: 0.25, type: "lowpass", sweep: 7 });
        const b = Math.min(step, 6);
        for (let k = 0; k < 4; k++) tone(SCALE[b + k], 0.4, { vol: 0.09, delay: 0.06 + k * 0.055 });
        tone(SCALE[b + 4] * 2, 0.5, { vol: 0.03, delay: 0.28 });
      },
      bubble() { tone(180 + Math.random() * 260, 0.08, { vol: 0.045, slide: 1.9 }); },
      win() {
        [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98].forEach((f, k) => tone(f, 0.55, { vol: 0.12, delay: k * 0.085, type: "triangle" }));
        tone(261.63, 1.1, { vol: 0.1 }); tone(392, 1.1, { vol: 0.06, delay: 0.05 });
        noise(0.9, { freq: 3500, q: 0.5, vol: 0.07, type: "highpass", delay: 0.4 });
      },
      click() { tone(620, 0.05, { vol: 0.08, slide: 1.25 }); },
    };
  })();
  const buzz = (ms) => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} };

  // ---------- Ekran ----------
  const cv = document.getElementById("c");
  const ctx = cv.getContext("2d");
  let W = 0, H = 0, DPR = 1;
  let SAFE = { t: 0, b: 0 };
  let G = {};

  // ---------- Oyun durumu ----------
  let screen = "game";
  let levelIdx = clamp(progress.current || 0, 0, LEVELS.length - 1);
  let level = null, state = null, history = [], views = [], selected = -1;
  let anims = [], particles = [], streams = [];
  let finale = null, winPanel = null, pufCount = 0, time = 0;
  const wizard = { bounceT: -1, happyT: -1 };
  const cauldron = { color: BREW, glow: 0, ripples: [], bubbles: [] };
  let levelsScroll = 0, drag = null;

  function readSafe() {
    const s = getComputedStyle(document.getElementById("safe"));
    SAFE = { t: parseFloat(s.paddingTop) || 0, b: parseFloat(s.paddingBottom) || 0 };
  }

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 3);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    cv.style.width = W + "px"; cv.style.height = H + "px";
    readSafe();
    layout();
  }

  function layout() {
    const gw = Math.min(W, H * 0.62, 540);
    const gx = (W - gw) / 2;
    const top = SAFE.t + 6, bottom = H - SAFE.b - 6;
    const barH = 54;
    const wizH = clamp(H * 0.15, 84, 150);
    const cauldH = clamp(H * 0.15, 86, 140);
    G = Object.assign(G, {
      gw, gx, top, bottom, barH, wizH, cauldH,
      areaTop: top + barH + wizH, areaBot: bottom - cauldH - 6,
      wizCx: gx + gw * 0.25, wizCy: top + barH + wizH * 0.52,
      cauldCx: gx + gw / 2, cauldCy: bottom - cauldH * 0.5,
    });
    G.cw = Math.min(gw * 0.56, cauldH * 1.75);
    G.btn = {
      levels: { x: gx + 32, y: top + barH / 2, r: 21 },
      sound: { x: gx + gw - 84, y: top + barH / 2, r: 21 },
      restart: { x: gx + gw - 32, y: top + barH / 2, r: 21 },
      undo: { x: gx + 40, y: G.cauldCy + 4, r: 26 },
    };
    if (level) layoutBottles();
  }

  function layoutBottles() {
    const n = level.bottles.length;
    const rows = n <= 5 ? 1 : n <= 12 ? 2 : 3;
    const perRow = Math.ceil(n / rows);
    const areaH = G.areaBot - G.areaTop;
    const rowH = areaH / rows;
    let bw = Math.min((G.gw / perRow) * 0.56, 64);
    let bh = bw * 3.0;
    if (bh > rowH * 0.76) { bh = rowH * 0.76; bw = bh / 3.0; }
    G.bw = bw; G.bh = bh;
    G.cell = Math.min(G.gw / perRow, bw * 2.1);
    G.shape = makeShape(bw, bh);
    G.shelves = [];
    let k = 0;
    for (let r = 0; r < rows; r++) {
      const cnt = Math.min(perRow, n - k);
      const cy = G.areaTop + rowH * (r + 0.5) + rowH * 0.03;
      const x0 = G.gx + G.gw / 2 - ((cnt - 1) / 2) * G.cell;
      for (let c = 0; c < cnt; c++, k++) {
        const v = views[k];
        v.hx = x0 + c * G.cell; v.hy = cy;
        if (!v.busy && !finale) { v.x = v.hx; v.y = v.hy; }
      }
      const pad = Math.min(G.cell * 0.5, bw * 0.95);
      G.shelves.push({ x1: x0 - pad, x2: x0 + (cnt - 1) * G.cell + pad, y: cy + bh / 2 });
    }
  }

  // Şişe şekli: dış çizgi ve sıvı alanı aynı fonksiyondan.
  function makeShape(bw, bh) {
    const t = bw * 0.075;
    const S = { t, bw, bh, lipH: bh * 0.055 };
    S.outer = shapeAt(bw, bh, 0);
    S.inner = shapeAt(bw, bh, t);
    const i = S.inner;
    S.poly = [[-i.halfN, i.top], [i.halfN, i.top], [i.halfN, i.ys], [i.halfW, i.yb], [i.halfW, i.bot], [-i.halfW, i.bot], [-i.halfW, i.yb], [-i.halfN, i.ys]];
    const yFull = i.yb + (i.bot - i.yb) * 0.05;
    S.unitArea = (2 * i.halfW * (i.bot - yFull)) / 4;
    return S;
  }
  function shapeAt(bw, bh, inset) {
    const halfW = bw / 2 - inset, halfN = bw * 0.25 - inset * 0.8;
    const top = -bh / 2 + bh * 0.05 + inset * 0.5;
    const ys = -bh / 2 + bh * 0.17;
    const yb = ys + bh * 0.08;
    const bot = bh / 2 - inset;
    const r = Math.min(halfW * 0.62, (bot - yb) * 0.3);
    return { halfW, halfN, top, ys, yb, bot, r };
  }
  function bottlePath(s) {
    ctx.beginPath();
    ctx.moveTo(-s.halfN, s.top);
    ctx.lineTo(s.halfN, s.top);
    ctx.lineTo(s.halfN, s.ys);
    ctx.quadraticCurveTo(s.halfW, s.ys, s.halfW, s.yb);
    ctx.lineTo(s.halfW, s.bot - s.r);
    ctx.quadraticCurveTo(s.halfW, s.bot, s.halfW - s.r, s.bot);
    ctx.lineTo(-s.halfW + s.r, s.bot);
    ctx.quadraticCurveTo(-s.halfW, s.bot, -s.halfW, s.bot - s.r);
    ctx.lineTo(-s.halfW, s.yb);
    ctx.quadraticCurveTo(-s.halfW, s.ys, -s.halfN, s.ys);
    ctx.closePath();
  }

  // Eğik şişede sıvı yüzeyi her zaman yatay kalsın diye: verilen hacmi tutan yatay çizgiyi bul.
  function areaBelow(poly, L) {
    const out = [];
    for (let k = 0; k < poly.length; k++) {
      const a = poly[k], b = poly[(k + 1) % poly.length];
      const ina = a[1] >= L, inb = b[1] >= L;
      if (ina) out.push(a);
      if (ina !== inb) { const t = (L - a[1]) / (b[1] - a[1]); out.push([a[0] + (b[0] - a[0]) * t, L]); }
    }
    let s = 0;
    for (let k = 0; k < out.length; k++) { const a = out[k], b = out[(k + 1) % out.length]; s += a[0] * b[1] - b[0] * a[1]; }
    return Math.abs(s) / 2;
  }
  function levelFor(poly, area, minY, maxY) {
    let lo = minY, hi = maxY;
    for (let k = 0; k < 22; k++) { const m = (lo + hi) / 2; if (areaBelow(poly, m) > area) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  function rotatedPoly(angle) {
    const p = G.shape.poly.map((q) => rot(q[0], q[1], angle));
    let minY = Infinity, maxY = -Infinity;
    for (const q of p) { minY = Math.min(minY, q[1]); maxY = Math.max(maxY, q[1]); }
    return { p, minY, maxY };
  }
  // Şişedeki sıvının üst yüzeyinin dünya koordinatındaki yüksekliği (dik duran şişe için).
  function surfaceY(v) {
    const total = v.vis.reduce((s, l) => s + l.a, 0);
    const rp = rotatedPoly(0);
    const L = total > 0.001 ? levelFor(rp.p, total * G.shape.unitArea, rp.minY, rp.maxY) : rp.maxY;
    return v.y + v.lift + L * v.scale;
  }
  function mouthWorld(v, sign) {
    const lp = rot(sign * G.shape.outer.halfN * 0.85, -G.bh / 2, v.angle);
    return [v.x + lp[0] * v.scale, v.y + v.lift + lp[1] * v.scale];
  }

  // ---------- Animasyon altyapısı ----------
  function anim(dur, update, done, delay) {
    const a = { t: -(delay || 0), dur, update, done };
    anims.push(a);
    return a;
  }
  function stepAnims(ms) {
    const list = anims.slice();
    const finished = [];
    for (const a of list) {
      a.t += ms;
      if (a.t < 0) continue;
      const p = Math.min(1, a.t / a.dur);
      if (a.update) a.update(p);
      if (p >= 1) finished.push(a);
    }
    if (finished.length) {
      anims = anims.filter((a) => finished.indexOf(a) < 0);
      finished.forEach((a) => a.done && a.done());
    }
  }
  function finishAll() {
    let guard = 0;
    while (anims.length && guard++ < 40) {
      const list = anims; anims = [];
      list.forEach((a) => { if (a.update) a.update(1); if (a.done) a.done(); });
    }
    streams = [];
  }

  // ---------- Bölüm ----------
  function newView() {
    return { hx: 0, hy: 0, x: 0, y: 0, angle: 0, scale: 1, lift: 0, alpha: 1, busy: 0, vis: [], cork: 0, corkY: 0, glow: 0, shakeT: -1, bounceT: -1, gone: false };
  }
  function syncVis(i) {
    const arr = state.b[i], out = [];
    for (const c of arr) { if (out.length && out[out.length - 1].c === c) out[out.length - 1].a += 1; else out.push({ c, a: 1 }); }
    views[i].vis = out;
  }

  function startLevel(i) {
    levelIdx = clamp(i, 0, LEVELS.length - 1);
    progress.current = levelIdx; save();
    level = LEVELS[levelIdx];
    state = E.makeState(level);
    history = []; selected = -1; anims = []; particles = []; streams = [];
    finale = null; winPanel = null; pufCount = 0;
    cauldron.color = BREW; cauldron.glow = 0; cauldron.ripples = [];
    views = level.bottles.map(newView);
    layoutBottles();
    views.forEach((v, k) => {
      syncVis(k);
      v.cork = state.corked[k] ? 1 : 0;
      v.glow = v.cork ? 0.35 : 0;
      v.alpha = 0;
      const y0 = v.hy;
      v.busy++;
      anim(380, (p) => { v.alpha = Math.min(1, p * 2); v.y = y0 - (1 - ease.back(p)) * G.bh * 0.25; }, () => { v.busy--; v.y = v.hy; v.alpha = 1; }, 60 + k * 45);
    });
    screen = "game";
  }

  function restart() {
    if (finale) return;
    Sound.click();
    startLevel(levelIdx);
  }

  function undo() {
    if (finale || !history.length || E.isWon(state)) { Sound.nope(); return; }
    finishAll();
    state = history.pop();
    selected = -1;
    views.forEach((v, k) => {
      syncVis(k);
      v.cork = state.corked[k] ? 1 : 0; v.corkY = 0;
      v.glow = v.cork ? 0.35 : 0;
      v.x = v.hx; v.y = v.hy; v.angle = 0; v.busy = 0;
    });
    Sound.deselect();
  }

  // ---------- Hamleler ----------
  function tapBottle(i) {
    if (finale || winPanel) return;
    const v = views[i];
    if (v.busy) return;
    if (selected < 0) {
      if (state.b[i].length && !state.corked[i]) { selected = i; Sound.select(); buzz(8); }
      else { shake(i); Sound.nope(); }
      return;
    }
    if (selected === i) { selected = -1; Sound.deselect(); return; }
    const from = selected;
    selected = -1;
    if (E.canPour(state, from, i)) doPour(from, i);
    else { shake(i); Sound.nope(); buzz(18); }
  }

  function shake(i) { views[i].shakeT = 0; }

  function doPour(i, j) {
    history.push(E.cloneState(state));
    const before = state.b[i].length;
    const res = E.pour(state, i, j);
    animatePour(i, j, res, before);
  }

  function tiltFor(fill) { return 0.95 + (1 - fill) * 0.62; }

  function animatePour(i, j, res, srcBefore) {
    const s = views[i], t = views[j];
    s.busy++; t.busy++;
    let sign = t.hx >= s.hx ? 1 : -1;
    if (Math.abs(t.hx - s.hx) < 2) sign = t.hx > G.gx + G.gw / 2 ? -1 : 1;
    const n = res.n, color = res.color;
    const A0 = tiltFor(srcBefore / 4), A1 = tiltFor((srcBefore - n) / 4);

    // Hedefe yeni katman hazırla.
    let tTop = t.vis[t.vis.length - 1];
    if (!tTop || tTop.c !== color) { tTop = { c: color, a: 0 }; t.vis.push(tTop); }
    const tStart = tTop.a;
    const sTop = s.vis[s.vis.length - 1];
    const sStart = sTop.a;

    const pose = (A) => {
      const lp = rot(sign * G.shape.outer.halfN * 0.85, -G.bh / 2, sign * A);
      const tx = t.hx - sign * G.bw * 0.07;
      const ty = t.hy - G.bh / 2 - G.bh * 0.2;
      return { x: tx - lp[0], y: ty - lp[1] };
    };

    const x0 = s.x, y0 = s.y + s.lift;
    s.y = y0; s.lift = 0;
    const P0 = pose(A0);
    anim(230, (p) => {
      const e = ease.inOut(p);
      const P = pose(A0); // hedef yeniden yerleşirse diye
      s.x = lerp(x0, P.x, e); s.y = lerp(y0, P.y, e); s.angle = sign * A0 * e;
    }, () => {
      const stream = { from: s, to: t, color, sign, head: 0, tail: 0 };
      streams.push(stream);
      const dur = 260 + 105 * n;
      let glugAcc = 0, lastP = 0;
      anim(dur, (p) => {
        const A = lerp(A0, A1, p);
        const P = pose(A);
        s.x = P.x; s.y = P.y; s.angle = sign * A;
        const flow = clamp((p - 0.06) / 0.86, 0, 1);
        sTop.a = sStart - n * flow;
        tTop.a = tStart + n * flow;
        stream.head = clamp(p / 0.12, 0, 1);
        stream.tail = clamp((p - 0.9) / 0.1, 0, 1);
        glugAcc += (p - lastP) * dur; lastP = p;
        if (glugAcc > 95 && p < 0.92) { glugAcc = 0; Sound.glug((t.vis.reduce((q, l) => q + l.a, 0)) / 4); }
        if (Math.random() < 0.35 && p > 0.1 && p < 0.9) spawnDrop(stream);
      }, () => {
        streams = streams.filter((q) => q !== stream);
        const P1 = pose(A1);
        anim(220, (p) => {
          const e = ease.inOut(p);
          s.x = lerp(P1.x, s.hx, e); s.y = lerp(P1.y, s.hy, e); s.angle = sign * A1 * (1 - e);
        }, () => {
          s.busy--; s.angle = 0; s.x = s.hx; s.y = s.hy;
          syncVis(i);
          checkWin();
        });
        t.busy--;
        syncVis(j);
        if (res.corkedNow) corkBottle(j);
        else checkWin();
      });
    });
    Sound.click();
  }

  function corkBottle(j) {
    const v = views[j];
    v.busy++;
    v.cork = 1; v.corkY = -G.bh * 0.5;
    anim(210, (p) => { v.corkY = -G.bh * 0.5 * (1 - ease.in(p)); }, () => {
      v.corkY = 0;
      Sound.pop();
      const c = POTION[state.b[j][0]];
      const top = v.y - G.bh * 0.42;
      spawnPuf(v.x, top, c);
      Sound.puf(pufCount++);
      buzz(25);
      v.bounceT = 0;
      wizard.bounceT = 0;
      anim(500, (p) => { v.glow = lerp(1, 0.35, ease.out(p)); }, null);
      anim(160, null, () => { v.busy--; checkWin(); });
    });
  }

  function checkWin() {
    if (finale || !E.isWon(state)) return;
    if (views.some((v) => v.busy)) return;
    finale = { stage: 0 };
    anim(450, null, startFinale);
  }

  // ---------- Bölüm sonu: tüm şişeler kazana ----------
  function startFinale() {
    const ids = views.map((v, k) => k).filter((k) => state.corked[k]);
    const n = ids.length;
    const sc = Math.min(0.82, (G.cw * 1.1) / (n * G.bw * 1.15));
    const spread = Math.min(G.cw * 0.62 / Math.max(1, n - 1), G.bw * 1.4 * sc);
    const rimY = G.cauldCy - G.cauldH * 0.22;
    const A = 2.15;
    let doneCount = 0;
    views.forEach((v, k) => {
      if (state.corked[k]) return;
      anim(300, (p) => { v.alpha = 1 - p; v.scale = 1 - 0.3 * p; }, () => { v.gone = true; });
    });
    ids.forEach((id, k) => {
      const v = views[id];
      v.busy++;
      const off = k - (n - 1) / 2;
      const sign = off < 0 || (off === 0 && k % 2 === 0) ? 1 : -1;
      const mx = G.cauldCx + off * spread * 0.55;
      const my = rimY - G.bh * 0.32 * sc - Math.abs(off) * 4;
      const lp = rot(sign * G.shape.outer.halfN * 0.85, -G.bh / 2, sign * A);
      const cx = mx - lp[0] * sc, cy = my - lp[1] * sc;
      const x0 = v.x, y0 = v.y, delay = k * 70;
      anim(480, (p) => {
        const e = ease.inOut(p);
        v.x = lerp(x0, cx, e); v.y = lerp(y0, cy, e) - Math.sin(p * Math.PI) * G.bh * 0.35;
        v.scale = lerp(1, sc, e);
      }, () => {
        // tıpa fırlar
        v.cork = 0;
        particles.push({ kind: "cork", x: v.x, y: v.y - G.bh * 0.5 * sc, vx: sign * -60, vy: -260, rot: 0, vr: sign * 9, life: 0, max: 0.8, s: sc });
        Sound.pop();
        anim(260, (p) => { v.angle = sign * A * ease.inOut(p); }, () => {
          const color = state.b[id][0];
          const stream = { from: v, to: null, color, sign, head: 0, tail: 0 };
          streams.push(stream);
          const layer = v.vis[0];
          anim(720, (p) => {
            stream.head = clamp(p / 0.15, 0, 1);
            stream.tail = clamp((p - 0.85) / 0.15, 0, 1);
            layer.a = 4 * (1 - clamp((p - 0.08) / 0.8, 0, 1));
            cauldron.color = mix(cauldron.color, POTION[color], 0.06);
            if (Math.random() < 0.12) Sound.bubble();
          }, () => {
            streams = streams.filter((q) => q !== stream);
            cauldron.ripples.push({ t: 0, color: POTION[color] });
            anim(260, (p) => { v.alpha = 1 - p; v.scale = sc * (1 - 0.4 * p); }, () => {
              v.gone = true; v.busy--;
              if (++doneCount === n) brewComplete();
            });
          });
        });
      }, delay);
    });
  }

  function brewComplete() {
    Sound.win(); buzz(40);
    wizard.happyT = 0; wizard.bounceT = 0;
    anim(700, (p) => { cauldron.color = mix(cauldron.color, UI.gold, 0.08); cauldron.glow = ease.out(p); }, null);
    const x = G.cauldCx, y = G.cauldCy - G.cauldH * 0.22;
    for (let k = 0; k < 46; k++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.6, sp = 220 + Math.random() * 380;
      particles.push({ kind: "spark", x: x + (Math.random() - 0.5) * G.cw * 0.5, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: G.bw * (0.07 + Math.random() * 0.09), life: 0, max: 1.1 + Math.random() * 0.6, color: Math.random() < 0.7 ? UI.gold : "#ffffff", rot: Math.random() * 6, vr: (Math.random() - 0.5) * 8, g: 420 });
    }
    const cols = Object.keys(POTION);
    for (let k = 0; k < 14; k++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2, sp = 60 + Math.random() * 120;
      particles.push({ kind: "smoke", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40, r: G.cw * 0.06, grow: G.cw * 0.25, life: 0, max: 0.9 + Math.random() * 0.4, color: POTION[cols[k % cols.length]] });
    }
    progress.done[levelIdx] = true;
    progress.unlocked = Math.max(progress.unlocked, Math.min(LEVELS.length, levelIdx + 2));
    save();
    anim(900, null, () => { winPanel = { t: 0 }; });
  }

  function nextLevel() {
    Sound.click();
    if (levelIdx + 1 < LEVELS.length) startLevel(levelIdx + 1);
    else { winPanel = null; finale = null; screen = "levels"; }
  }

  // ---------- Parçacıklar ----------
  function spawnPuf(x, y, color) {
    const bw = G.bw;
    for (let k = 0; k < 12; k++) {
      const a = Math.random() * Math.PI * 2, sp = 40 + Math.random() * 90;
      particles.push({ kind: "smoke", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40, r: bw * (0.16 + Math.random() * 0.14), grow: bw * 0.8, life: 0, max: 0.5 + Math.random() * 0.3, color: k % 3 === 0 ? "#ffffff" : lighten(color, 0.25) });
    }
    for (let k = 0; k < 16; k++) {
      const a = Math.random() * Math.PI * 2, sp = 100 + Math.random() * 170;
      particles.push({ kind: "spark", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 90, r: bw * (0.07 + Math.random() * 0.07), life: 0, max: 0.65 + Math.random() * 0.4, color: Math.random() < 0.75 ? UI.gold : "#ffffff", rot: Math.random() * 6, vr: (Math.random() - 0.5) * 8, g: 320 });
    }
    particles.push({ kind: "ring", x, y, r: bw * 0.3, grow: bw * 1.5, life: 0, max: 0.42, color: UI.gold });
  }
  function spawnDrop(stream) {
    const t = stream.to;
    if (!t) return;
    const m = mouthWorld(stream.from, stream.sign);
    const y = surfaceY(t);
    const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.8, sp = 50 + Math.random() * 70;
    particles.push({ kind: "drop", x: m[0], y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: G.bw * (0.035 + Math.random() * 0.03), life: 0, max: 0.35, color: POTION[stream.color], g: 600 });
  }

  // ---------- Güncelleme ----------
  function update(dt) {
    time += dt;
    stepAnims(dt * 1000);
    const k = 1 - Math.exp(-dt * 20);
    views.forEach((v, i) => {
      if (!v.busy) v.lift += ((i === selected ? -G.bh * 0.14 : 0) - v.lift) * k;
      if (v.shakeT >= 0) { v.shakeT += dt; if (v.shakeT > 0.36) v.shakeT = -1; }
      if (v.bounceT >= 0) { v.bounceT += dt; if (v.bounceT > 0.45) v.bounceT = -1; }
    });
    if (wizard.bounceT >= 0) { wizard.bounceT += dt; if (wizard.bounceT > 0.5) wizard.bounceT = -1; }
    if (wizard.happyT >= 0) { wizard.happyT += dt; if (wizard.happyT > 3) wizard.happyT = -1; }
    for (const p of particles) {
      p.life += dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.kind === "smoke") { p.vx *= 1 - 2.4 * dt; p.vy *= 1 - 2.4 * dt; }
      if (p.g) p.vy += p.g * dt;
      if (p.kind === "spark" || p.kind === "cork") { p.rot += (p.vr || 0) * dt; }
      if (p.kind === "cork") p.vy += 700 * dt;
    }
    particles = particles.filter((p) => p.life < p.max);
    cauldron.ripples.forEach((r) => (r.t += dt));
    cauldron.ripples = cauldron.ripples.filter((r) => r.t < 0.8);
    if (Math.random() < dt * (finale ? 9 : 2.2)) cauldron.bubbles.push({ x: (Math.random() - 0.5) * 0.7, t: 0, max: 0.6 + Math.random() * 0.6, r: 0.02 + Math.random() * 0.03 });
    cauldron.bubbles.forEach((b) => (b.t += dt));
    cauldron.bubbles = cauldron.bubbles.filter((b) => b.t < b.max);
    if (winPanel) winPanel.t += dt;
  }

  // ---------- Çizim ----------
  const STARS = Array.from({ length: 70 }, (_, k) => ({ x: (Math.sin(k * 91.7) * 0.5 + 0.5), y: (Math.sin(k * 37.3 + 1) * 0.5 + 0.5) * 0.85, r: 0.6 + (k % 5) * 0.35, ph: k * 1.7 }));
  const MOTES = Array.from({ length: 22 }, (_, k) => ({ x: (Math.sin(k * 12.9) * 0.5 + 0.5), sp: 0.015 + (k % 7) * 0.004, ph: k * 0.37, r: 1 + (k % 3) }));

  function drawBackground() {
    if (ART.background) {
      const img = ART.background, s = Math.max(W / img.width, H / img.height);
      ctx.drawImage(img, (W - img.width * s) / 2, (H - img.height * s) / 2, img.width * s, img.height * s);
      ctx.fillStyle = "rgba(15,12,40,0.25)"; ctx.fillRect(0, 0, W, H);
    } else {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#161c4a"); g.addColorStop(0.55, "#231a52"); g.addColorStop(1, "#3a1a4c");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      const glow = (x, y, r, c) => { const rg = ctx.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, c); rg.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = rg; ctx.fillRect(x - r, y - r, r * 2, r * 2); };
      glow(W * 0.15, H * 0.2, H * 0.45, "rgba(120,80,220,0.18)");
      glow(W * 0.9, H * 0.45, H * 0.4, "rgba(60,120,255,0.12)");
      glow(W * 0.5, H, H * 0.45, "rgba(200,90,200,0.14)");
      for (const s of STARS) {
        const a = 0.35 + 0.35 * Math.sin(time * 1.6 + s.ph);
        ctx.fillStyle = `rgba(255,240,210,${a})`;
        ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2); ctx.fill();
      }
    }
    for (const m of MOTES) {
      const y = H - (((time * m.sp + m.ph) % 1) * H * 1.1);
      const x = m.x * W + Math.sin(time * 0.8 + m.ph * 9) * 14;
      ctx.fillStyle = `rgba(255,214,120,${0.25 + 0.2 * Math.sin(time * 3 + m.ph * 5)})`;
      ctx.beginPath(); ctx.arc(x, y, m.r, 0, Math.PI * 2); ctx.fill();
    }
  }

  function drawWizard() {
    const s = G.wizH;
    let cy = G.wizCy;
    if (wizard.bounceT >= 0) cy -= Math.sin((wizard.bounceT / 0.5) * Math.PI) * s * 0.06;
    cy += Math.sin(time * 1.4) * s * 0.012;
    const happy = wizard.happyT >= 0;
    const img = happy && ART.wizard_happy ? ART.wizard_happy : ART.wizard;
    if (img) {
      const h = s * 1.1, w = (img.width / img.height) * h;
      ctx.drawImage(img, G.wizCx - w / 2, cy - h / 2, w, h);
      return;
    }
    // Yer tutucu büyücü (Midjourney görseli gelene kadar)
    const cx = G.wizCx;
    ctx.save();
    ctx.translate(cx, cy);
    const robe = "#c9c4dc", gold = UI.gold, ink = "#2a1838";
    ctx.lineWidth = Math.max(2, s * 0.022); ctx.strokeStyle = ink; ctx.lineJoin = "round";
    // gövde
    ctx.fillStyle = robe;
    ctx.beginPath(); ctx.ellipse(0, s * 0.42, s * 0.42, s * 0.3, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = gold; ctx.lineWidth = s * 0.03;
    ctx.beginPath(); ctx.moveTo(0, s * 0.14); ctx.lineTo(0, s * 0.42); ctx.stroke();
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.022);
    // kollar (sevinçte yukarı)
    if (happy) {
      ctx.fillStyle = robe;
      for (const sx of [-1, 1]) {
        ctx.beginPath(); ctx.ellipse(sx * s * 0.36, s * 0.05, s * 0.07, s * 0.2, sx * -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    }
    // yüz
    ctx.fillStyle = "#ffd9bd";
    ctx.beginPath(); ctx.arc(0, -s * 0.02, s * 0.17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(255,120,130,0.45)";
    ctx.beginPath(); ctx.arc(-s * 0.1, s * 0.03, s * 0.035, 0, Math.PI * 2); ctx.arc(s * 0.1, s * 0.03, s * 0.035, 0, Math.PI * 2); ctx.fill();
    // sakal
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(-s * 0.16, s * 0.02);
    ctx.quadraticCurveTo(-s * 0.2, s * 0.3, 0, s * 0.42);
    ctx.quadraticCurveTo(s * 0.2, s * 0.3, s * 0.16, s * 0.02);
    ctx.quadraticCurveTo(0, s * 0.12, -s * 0.16, s * 0.02);
    ctx.fill(); ctx.stroke();
    // bıyık
    ctx.beginPath(); ctx.ellipse(-s * 0.05, s * 0.06, s * 0.06, s * 0.03, 0.3, 0, Math.PI * 2); ctx.ellipse(s * 0.05, s * 0.06, s * 0.06, s * 0.03, -0.3, 0, Math.PI * 2); ctx.fill();
    // gözler + gözlük
    ctx.fillStyle = ink;
    const blink = (time % 4) < 0.12;
    for (const sx of [-1, 1]) {
      if (happy || blink) { ctx.beginPath(); ctx.arc(sx * s * 0.065, -s * 0.03, s * 0.025, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
      else { ctx.beginPath(); ctx.arc(sx * s * 0.065, -s * 0.03, s * 0.018, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.strokeStyle = gold; ctx.lineWidth = s * 0.018;
    ctx.beginPath(); ctx.arc(-s * 0.065, -s * 0.03, s * 0.048, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(s * 0.065, -s * 0.03, s * 0.048, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-s * 0.017, -s * 0.03); ctx.lineTo(s * 0.017, -s * 0.03); ctx.stroke();
    // şapka
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(2, s * 0.022);
    ctx.fillStyle = "#b9b3d1";
    ctx.beginPath();
    ctx.moveTo(-s * 0.24, -s * 0.13);
    ctx.quadraticCurveTo(-s * 0.04, -s * 0.3, s * 0.02, -s * 0.52);
    ctx.quadraticCurveTo(s * 0.14, -s * 0.46, s * 0.22, -s * 0.5);
    ctx.quadraticCurveTo(s * 0.1, -s * 0.3, s * 0.24, -s * 0.13);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = gold;
    ctx.beginPath(); ctx.ellipse(0, -s * 0.14, s * 0.26, s * 0.045, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawStar(-s * 0.03, -s * 0.3, s * 0.04, gold, time);
    ctx.restore();
  }

  function drawStar(x, y, r, color, ph) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ph || 0);
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let k = 0; k < 8; k++) { const rr = k % 2 ? r * 0.38 : r; const a = (k * Math.PI) / 4; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function drawCauldron() {
    const cx = G.cauldCx, cy = G.cauldCy, w = G.cw, h = G.cauldH;
    // alttaki büyü ışığı
    const gl = ctx.createRadialGradient(cx, cy + h * 0.3, 0, cx, cy + h * 0.3, w * 0.8);
    gl.addColorStop(0, rgba(cauldron.glow > 0 ? UI.gold : "#b26bff", 0.28 + cauldron.glow * 0.25)); gl.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gl; ctx.fillRect(cx - w, cy - h * 0.6, w * 2, h * 1.4);
    const rimY = cy - h * 0.22;
    if (ART.cauldron) {
      const ih = h * 1.15, iw = (ART.cauldron.width / ART.cauldron.height) * ih;
      ctx.drawImage(ART.cauldron, cx - iw / 2, cy - ih / 2, iw, ih);
    } else {
      ctx.lineWidth = Math.max(2, h * 0.035); ctx.strokeStyle = UI.ink; ctx.lineJoin = "round";
      // ayaklar
      ctx.fillStyle = UI.gold;
      for (const sx of [-0.3, 0, 0.3]) { ctx.beginPath(); ctx.ellipse(cx + sx * w, cy + h * 0.4, w * 0.06, h * 0.07, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
      // gövde
      const bg = ctx.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0);
      bg.addColorStop(0, "#4a2d5e"); bg.addColorStop(0.35, "#33204a"); bg.addColorStop(1, "#1f1330");
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.moveTo(cx - w * 0.46, rimY);
      ctx.bezierCurveTo(cx - w * 0.58, cy + h * 0.12, cx - w * 0.36, cy + h * 0.42, cx, cy + h * 0.42);
      ctx.bezierCurveTo(cx + w * 0.36, cy + h * 0.42, cx + w * 0.58, cy + h * 0.12, cx + w * 0.46, rimY);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // parlama + işaretler
      ctx.strokeStyle = "rgba(255,255,255,0.18)"; ctx.lineWidth = h * 0.04;
      ctx.beginPath(); ctx.arc(cx - w * 0.12, cy + h * 0.02, w * 0.3, Math.PI * 0.85, Math.PI * 1.15); ctx.stroke();
      ctx.fillStyle = rgba(UI.gold, 0.55);
      for (let k = -1; k <= 1; k++) drawStar(cx + k * w * 0.2, cy + h * 0.15, h * 0.05, rgba(UI.gold, 0.6), k);
    }
    // iksir yüzeyi
    const lw = w * 0.42, lh = h * 0.1;
    ctx.save();
    ctx.beginPath(); ctx.ellipse(cx, rimY, lw, lh, 0, 0, Math.PI * 2); ctx.clip();
    const lg = ctx.createRadialGradient(cx - lw * 0.3, rimY - lh * 0.3, 0, cx, rimY, lw);
    lg.addColorStop(0, lighten(cauldron.color, 0.45)); lg.addColorStop(1, cauldron.color);
    ctx.fillStyle = lg; ctx.fillRect(cx - lw, rimY - lh, lw * 2, lh * 2);
    for (const r of cauldron.ripples) {
      const p = r.t / 0.8;
      ctx.strokeStyle = rgba(lighten(r.color, 0.4), 1 - p); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(cx, rimY, lw * p, lh * p, 0, 0, Math.PI * 2); ctx.stroke();
    }
    for (const b of cauldron.bubbles) {
      const p = b.t / b.max;
      ctx.fillStyle = rgba(lighten(cauldron.color, 0.55), 0.8 * (1 - p));
      ctx.beginPath(); ctx.arc(cx + b.x * lw, rimY - p * lh * 0.6, (b.r * w) * (0.6 + p), 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    if (!ART.cauldron) {
      ctx.lineWidth = Math.max(3, h * 0.05); ctx.strokeStyle = UI.ink;
      ctx.beginPath(); ctx.ellipse(cx, rimY, w * 0.47, h * 0.12, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = Math.max(2, h * 0.035); ctx.strokeStyle = UI.gold;
      ctx.beginPath(); ctx.ellipse(cx, rimY, w * 0.47, h * 0.12, 0, 0, Math.PI * 2); ctx.stroke();
    }
    if (cauldron.glow > 0) {
      const rg = ctx.createRadialGradient(cx, rimY, 0, cx, rimY, w * 0.7);
      rg.addColorStop(0, rgba(UI.goldLight, 0.45 * cauldron.glow)); rg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = rg; ctx.fillRect(cx - w, rimY - w, w * 2, w * 2);
    }
  }

  function drawShelves() {
    if (finale) return;
    for (const s of G.shelves) {
      const h = G.bh * 0.075, y = s.y + 1;
      ctx.fillStyle = "rgba(0,0,0,0.25)";
      ctx.beginPath(); ctx.roundRect(s.x1 + 4, y + 4, s.x2 - s.x1, h, h * 0.4); ctx.fill();
      const g = ctx.createLinearGradient(0, y, 0, y + h);
      g.addColorStop(0, "#8a5a3c"); g.addColorStop(1, "#4b2b1f");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.roundRect(s.x1, y, s.x2 - s.x1, h, h * 0.4); ctx.fill();
      ctx.strokeStyle = UI.ink; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = rgba(UI.goldLight, 0.5); ctx.fillRect(s.x1 + h * 0.4, y + 1.5, s.x2 - s.x1 - h * 0.8, 1.5);
      ctx.fillStyle = UI.gold;
      for (const x of [s.x1 + h * 0.9, s.x2 - h * 0.9]) { ctx.beginPath(); ctx.arc(x, y + h / 2, h * 0.22, 0, Math.PI * 2); ctx.fill(); }
    }
  }

  function drawBottle(i) {
    const v = views[i];
    if (v.gone) return;
    const S = G.shape;
    let x = v.x;
    if (v.shakeT >= 0) x += Math.sin(v.shakeT * 55) * G.bw * 0.11 * (1 - v.shakeT / 0.36);
    const y = v.y + v.lift;
    let sc = v.scale;
    if (v.bounceT >= 0) { const p = v.bounceT / 0.45; sc *= 1 + Math.sin(p * Math.PI) * 0.1 * (1 - p * 0.5); }
    ctx.save();
    ctx.globalAlpha = v.alpha;
    // gölge
    if (!finale && !v.busy) {
      const lift = -v.lift / (G.bh * 0.14);
      ctx.fillStyle = `rgba(0,0,0,${0.28 - lift * 0.12})`;
      ctx.beginPath(); ctx.ellipse(v.hx, v.hy + G.bh / 2, G.bw * (0.46 - lift * 0.1), G.bh * 0.025, 0, 0, Math.PI * 2); ctx.fill();
    }
    // arka hale (koyu zeminde mavi/mor kaybolmasın)
    const haloC = v.glow > 0 && state.b[i].length ? POTION[state.b[i][0]] : "#a58cff";
    const ha = v.glow > 0 ? 0.18 + v.glow * 0.3 : 0.13;
    const hg = ctx.createRadialGradient(x, y, 0, x, y, G.bh * 0.62 * sc);
    hg.addColorStop(0, rgba(haloC, ha)); hg.addColorStop(1, rgba(haloC, 0));
    ctx.fillStyle = hg; ctx.fillRect(x - G.bh, y - G.bh, G.bh * 2, G.bh * 2);
    if (i === selected) {
      const sg = ctx.createRadialGradient(x, y, 0, x, y, G.bh * 0.6);
      sg.addColorStop(0, rgba(UI.gold, 0.22)); sg.addColorStop(1, rgba(UI.gold, 0));
      ctx.fillStyle = sg; ctx.fillRect(x - G.bh, y - G.bh, G.bh * 2, G.bh * 2);
    }

    ctx.translate(x, y);
    ctx.rotate(v.angle);
    ctx.scale(sc, sc);

    // cam arka yüz
    bottlePath(S.outer);
    ctx.fillStyle = "rgba(200,185,255,0.12)"; ctx.fill();

    // sıvı
    const rp = rotatedPoly(v.angle);
    ctx.save();
    bottlePath(S.inner); ctx.clip();
    ctx.rotate(-v.angle);
    let cum = 0, prevL = rp.maxY + 2, topL = null, topC = null;
    for (const layer of v.vis) {
      if (layer.a <= 0.002) continue;
      cum += layer.a;
      const L = levelFor(rp.p, cum * S.unitArea, rp.minY, rp.maxY);
      ctx.fillStyle = POTION[layer.c];
      ctx.fillRect(-G.bh, L, G.bh * 2, prevL - L + 0.8);
      prevL = L; topL = L; topC = layer.c;
    }
    if (topL !== null) {
      const g = ctx.createLinearGradient(-G.bw / 2, 0, G.bw / 2, 0);
      g.addColorStop(0, "rgba(255,255,255,0.24)"); g.addColorStop(0.45, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(30,0,60,0.22)");
      ctx.fillStyle = g; ctx.fillRect(-G.bh, topL, G.bh * 2, rp.maxY - topL + 2);
      ctx.fillStyle = lighten(POTION[topC], 0.55);
      ctx.fillRect(-G.bh, topL, G.bh * 2, Math.max(1.5, G.bh * 0.018));
    }
    ctx.restore();

    // cam ön yüz: koyu dış çizgi + açık iç çizgi + parlama
    bottlePath(S.outer);
    ctx.lineJoin = "round";
    ctx.strokeStyle = "rgba(25,12,50,0.85)"; ctx.lineWidth = G.bw * 0.11; ctx.stroke();
    ctx.strokeStyle = "rgba(232,222,255,0.95)"; ctx.lineWidth = G.bw * 0.045; ctx.stroke();
    const o = S.outer;
    ctx.fillStyle = "rgba(255,255,255,0.38)";
    ctx.beginPath(); ctx.roundRect(-o.halfW * 0.62, o.yb + G.bh * 0.03, G.bw * 0.09, (o.bot - o.yb) * 0.55, G.bw * 0.05); ctx.fill();
    ctx.beginPath(); ctx.arc(-o.halfW * 0.58 + G.bw * 0.045, o.yb + (o.bot - o.yb) * 0.7, G.bw * 0.04, 0, Math.PI * 2); ctx.fill();
    // ağız halkası
    const lipW = o.halfN * 2.35, lipY = -G.bh / 2;
    ctx.fillStyle = "rgba(220,208,255,0.9)";
    ctx.beginPath(); ctx.roundRect(-lipW / 2, lipY, lipW, S.lipH, S.lipH * 0.45); ctx.fill();
    ctx.strokeStyle = "rgba(25,12,50,0.85)"; ctx.lineWidth = G.bw * 0.05; ctx.stroke();

    // tıpa
    if (v.cork) {
      const cw = o.halfN * 1.85, ch = G.bh * 0.12;
      const cy0 = lipY - ch * 0.55 + v.corkY;
      ctx.fillStyle = "#c48a52";
      ctx.beginPath(); ctx.roundRect(-cw / 2, cy0, cw, ch, cw * 0.22); ctx.fill();
      ctx.strokeStyle = UI.ink; ctx.lineWidth = G.bw * 0.05; ctx.stroke();
      ctx.fillStyle = "#e0ac72";
      ctx.beginPath(); ctx.roundRect(-cw / 2 + cw * 0.12, cy0 + ch * 0.14, cw * 0.76, ch * 0.22, ch * 0.1); ctx.fill();
      if (v.corkY > -1) {
        ctx.fillStyle = UI.gold;
        ctx.beginPath(); ctx.roundRect(-o.halfN * 1.05, o.ys - G.bh * 0.045, o.halfN * 2.1, G.bh * 0.03, 2); ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawStreams() {
    for (const s of streams) {
      const m = mouthWorld(s.from, s.sign);
      const endY = s.to ? surfaceY(s.to) : G.cauldCy - G.cauldH * 0.22;
      const y0 = lerp(m[1], endY, s.tail), y1 = lerp(m[1], endY, s.head);
      if (y1 - y0 < 1) continue;
      const w = G.bw * 0.13 * (s.to ? 1 : s.from.scale);
      const wob = Math.sin(time * 40) * w * 0.08;
      const col = POTION[s.color];
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.roundRect(m[0] - w / 2 + wob, y0, w, y1 - y0, w / 2); ctx.fill();
      ctx.fillStyle = rgba(lighten(col, 0.6), 0.7);
      ctx.fillRect(m[0] - w * 0.18 + wob, y0 + 2, w * 0.18, Math.max(0, y1 - y0 - 4));
    }
  }

  function drawParticles() {
    for (const p of particles) {
      const q = p.life / p.max;
      if (p.kind === "smoke") {
        ctx.fillStyle = rgba(p.color, 0.5 * (1 - q));
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r + p.grow * Math.sqrt(q), 0, Math.PI * 2); ctx.fill();
      } else if (p.kind === "spark") {
        ctx.globalAlpha = 1 - q * q;
        drawStar(p.x, p.y, p.r * (1 + 0.3 * Math.sin(p.life * 30)), p.color, p.rot);
        ctx.globalAlpha = 1;
      } else if (p.kind === "ring") {
        ctx.strokeStyle = rgba(p.color, 1 - q); ctx.lineWidth = 4 * (1 - q) + 1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r + p.grow * ease.out(q), 0, Math.PI * 2); ctx.stroke();
      } else if (p.kind === "drop") {
        ctx.fillStyle = rgba(p.color, 1 - q);
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      } else if (p.kind === "cork") {
        ctx.save(); ctx.globalAlpha = 1 - q; ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(p.s, p.s);
        const cw = G.shape.outer.halfN * 1.85, ch = G.bh * 0.12;
        ctx.fillStyle = "#c48a52"; ctx.beginPath(); ctx.roundRect(-cw / 2, -ch / 2, cw, ch, cw * 0.22); ctx.fill();
        ctx.strokeStyle = UI.ink; ctx.lineWidth = 2; ctx.stroke();
        ctx.restore();
      }
    }
  }

  function roundButton(b, icon, pressed) {
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    ctx.beginPath(); ctx.arc(0, 3, b.r, 0, Math.PI * 2); ctx.fill();
    const g = ctx.createLinearGradient(0, -b.r, 0, b.r);
    g.addColorStop(0, "#6b3a92"); g.addColorStop(1, "#3a1d57");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, b.r, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = UI.gold; ctx.stroke();
    ctx.strokeStyle = UI.cream; ctx.fillStyle = UI.cream; ctx.lineWidth = b.r * 0.15; ctx.lineCap = "round"; ctx.lineJoin = "round";
    const r = b.r;
    if (pressed) ctx.globalAlpha = 0.4;
    if (icon === "levels") {
      for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { ctx.beginPath(); ctx.roundRect(dx * r * 0.28 - r * 0.18, dy * r * 0.28 - r * 0.18, r * 0.36, r * 0.36, r * 0.08); ctx.fill(); }
    } else if (icon === "restart") {
      ctx.beginPath(); ctx.arc(0, 0, r * 0.42, -Math.PI * 0.35, Math.PI * 1.45); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(r * 0.38, -r * 0.62); ctx.lineTo(r * 0.3, -r * 0.24); ctx.lineTo(r * 0.68, -r * 0.3); ctx.stroke();
    } else if (icon === "undo") {
      ctx.beginPath(); ctx.arc(r * 0.06, r * 0.08, r * 0.38, -Math.PI * 0.9, Math.PI * 0.55); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-r * 0.5, -r * 0.42); ctx.lineTo(-r * 0.34, -r * 0.02); ctx.lineTo(r * 0.02, -r * 0.2); ctx.stroke();
    } else if (icon === "sound") {
      ctx.beginPath(); ctx.moveTo(-r * 0.45, -r * 0.16); ctx.lineTo(-r * 0.22, -r * 0.16); ctx.lineTo(r * 0.05, -r * 0.42); ctx.lineTo(r * 0.05, r * 0.42); ctx.lineTo(-r * 0.22, r * 0.16); ctx.lineTo(-r * 0.45, r * 0.16); ctx.closePath(); ctx.fill();
      if (Sound.muted) { ctx.beginPath(); ctx.moveTo(r * 0.22, -r * 0.2); ctx.lineTo(r * 0.55, r * 0.2); ctx.moveTo(r * 0.55, -r * 0.2); ctx.lineTo(r * 0.22, r * 0.2); ctx.stroke(); }
      else { ctx.beginPath(); ctx.arc(r * 0.08, 0, r * 0.3, -0.8, 0.8); ctx.stroke(); ctx.beginPath(); ctx.arc(r * 0.08, 0, r * 0.52, -0.8, 0.8); ctx.stroke(); }
    }
    ctx.restore();
  }

  function text(str, x, y, size, color, align, weight) {
    ctx.font = `${weight || 400} ${size}px ${FONT}`;
    ctx.textAlign = align || "center"; ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.strokeStyle = UI.ink; ctx.lineWidth = Math.max(3, size * 0.22); ctx.strokeText(str, x, y);
    ctx.fillStyle = color; ctx.fillText(str, x, y);
  }

  const TAGS = { hard: { color: "#FF6B6B" }, veryhard: { color: "#C77DFF" } };

  function drawTopBar() {
    const b = G.btn;
    roundButton(b.levels, "levels");
    roundButton(b.sound, "sound");
    roundButton(b.restart, "restart", !!finale);
    const cy = G.top + G.barH / 2;
    text(T("level", levelIdx + 1), G.gx + G.gw / 2 - 12, cy - (level.tag ? 7 : 0), 24, UI.goldLight);
    if (level.tag) text(T(level.tag), G.gx + G.gw / 2 - 12, cy + 15, 12, TAGS[level.tag].color);
  }

  // Büyücünün konuşma balonu (tanıtım yazıları)
  let bubble = { key: "", t: 0 };
  function wizardMessage() {
    if (finale || winPanel) return "";
    if (levelIdx === 0 && !progress.done[0]) {
      if (selected >= 0) return "tut2";
      return history.length ? "tut3" : "tut1";
    }
    if (levelIdx === 1 && !progress.done[1] && history.length < 2) return "rule";
    return "";
  }
  function wrapLines(str, maxW) {
    const words = str.split(" "), lines = [];
    let cur = "";
    for (const w of words) {
      const test = cur ? cur + " " + w : w;
      if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; } else cur = test;
    }
    if (cur) lines.push(cur);
    return lines;
  }
  function drawBubble(dt) {
    const key = wizardMessage();
    if (key !== bubble.key) bubble = { key, t: 0 };
    bubble.t += dt;
    if (!key) return;
    const p = ease.back(Math.min(1, bubble.t / 0.3));
    const x1 = G.wizCx + G.wizH * 0.5, x2 = G.gx + G.gw - 12;
    const w = x2 - x1, size = clamp(w * 0.075, 13, 17), pad = 12;
    ctx.font = `400 ${size}px ${FONT}`;
    const lines = wrapLines(T(key), w - pad * 2);
    const lh = size * 1.25, h = lines.length * lh + pad * 1.6;
    const cy = G.wizCy - G.wizH * 0.08;
    ctx.save();
    ctx.translate(x1, cy); ctx.scale(p, p);
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    ctx.beginPath(); ctx.roundRect(0, -h / 2 + 4, w, h, 16); ctx.fill();
    ctx.fillStyle = UI.cream; ctx.strokeStyle = UI.ink; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(14, -8); ctx.lineTo(-12, 4); ctx.lineTo(14, 8);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(0, -h / 2, w, h, 16); ctx.fill(); ctx.stroke();
    ctx.fillRect(1, -7, 16, 14);
    ctx.fillStyle = "#3a2150"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
    lines.forEach((ln, k) => ctx.fillText(ln, pad, -h / 2 + pad * 0.8 + lh * (k + 0.5)));
    ctx.restore();
  }

  function drawWinPanel() {
    const p = Math.min(1, winPanel.t / 0.35);
    ctx.fillStyle = `rgba(10,6,30,${0.5 * p})`; ctx.fillRect(0, 0, W, H);
    const w = Math.min(G.gw * 0.8, 340), h = 210;
    const cx = G.gx + G.gw / 2, cy = H * 0.42;
    const s = ease.back(p);
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
    ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2 + 6, w, h, 26); ctx.fill();
    const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, "#5c2f86"); g.addColorStop(1, "#2c1748");
    ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 26); ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = UI.gold; ctx.stroke();
    ctx.lineWidth = 2; ctx.strokeStyle = UI.ink; ctx.beginPath(); ctx.roundRect(-w / 2 - 3, -h / 2 - 3, w + 6, h + 6, 28); ctx.stroke();
    drawStar(0, -h / 2, 30, UI.gold, Math.sin(time * 2) * 0.15);
    drawStar(0, -h / 2, 13, "#ffffff", Math.sin(time * 2) * 0.15);
    text(T(levelIdx + 1 < LEVELS.length ? "brewDone" : "allDone"), 0, -h * 0.14, 27, UI.goldLight);
    // buton
    const bw = w * 0.56, bh = 54, by = h * 0.22;
    const pulse = 1 + Math.sin(time * 4) * 0.03;
    ctx.save(); ctx.translate(0, by); ctx.scale(pulse, pulse);
    ctx.fillStyle = UI.goldDark; ctx.beginPath(); ctx.roundRect(-bw / 2, -bh / 2 + 5, bw, bh, 20); ctx.fill();
    const bg = ctx.createLinearGradient(0, -bh / 2, 0, bh / 2); bg.addColorStop(0, "#FFE27A"); bg.addColorStop(1, "#F5A623");
    ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 20); ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = UI.ink; ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.45)"; ctx.beginPath(); ctx.roundRect(-bw / 2 + 10, -bh / 2 + 5, bw - 20, bh * 0.28, 10); ctx.fill();
    text(T(levelIdx + 1 < LEVELS.length ? "next" : "levels"), 0, 1, 26, "#ffffff");
    ctx.restore();
    ctx.restore();
    winPanel.btn = { x: cx, y: cy + by * s, w: bw * s, h: bh * s };
  }

  // Bölüm 1'de el işareti: çözücünün bir sonraki hamlesini gösterir.
  let hintCache = { key: "", move: null };
  function drawTutorial() {
    if (levelIdx !== 0 || finale || progress.done[0] || views.some((v) => v.busy)) return;
    const k = state.b.map((x) => x.join("")).join("|");
    if (hintCache.key !== k) {
      const sol = E.solve({ bottles: state.b.map((x) => x.join("")), cap: 4 });
      hintCache = { key: k, move: sol.moves && sol.moves[0] };
    }
    const mv = hintCache.move;
    if (!mv) return;
    const target = selected === mv[0] ? mv[1] : selected < 0 ? mv[0] : -1;
    if (target < 0) return;
    const v = views[target];
    const bob = Math.sin(time * 6) * 8;
    ctx.font = `${Math.round(G.bw * 0.9)}px system-ui`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("👇", v.x, v.y + v.lift - G.bh * 0.68 + bob);
  }

  // ---------- Bölüm seçme ekranı ----------
  function levelNodes() {
    const cols = 5, gap = Math.min(G.gw / cols, 78);
    const x0 = G.gx + G.gw / 2 - ((cols - 1) / 2) * gap;
    const y0 = G.top + 120 - levelsScroll;
    return LEVELS.map((lv, i) => ({ i, x: x0 + (i % cols) * gap, y: y0 + Math.floor(i / cols) * gap * 1.12, r: gap * 0.34 }));
  }
  function drawLevels() {
    drawBackground();
    ctx.fillStyle = "rgba(10,6,30,0.35)"; ctx.fillRect(0, 0, W, H);
    for (const n of levelNodes()) {
      if (n.y < -60 || n.y > H + 60) continue;
      const open = n.i < progress.unlocked, done = progress.done[n.i], cur = n.i === levelIdx;
      const lv = LEVELS[n.i];
      ctx.save(); ctx.translate(n.x, n.y);
      if (cur) ctx.scale(1 + Math.sin(time * 4) * 0.05, 1 + Math.sin(time * 4) * 0.05);
      ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.beginPath(); ctx.arc(0, 4, n.r, 0, Math.PI * 2); ctx.fill();
      const g = ctx.createLinearGradient(0, -n.r, 0, n.r);
      if (!open) { g.addColorStop(0, "#3d3352"); g.addColorStop(1, "#272036"); }
      else if (done) { g.addColorStop(0, "#FFE27A"); g.addColorStop(1, "#E89B1C"); }
      else { g.addColorStop(0, "#7a42a8"); g.addColorStop(1, "#43205f"); }
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, n.r, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = lv.tag ? TAGS[lv.tag].color : open ? UI.gold : "#5a4d70"; ctx.stroke();
      if (open) text(String(n.i + 1), 0, 1, n.r * 0.8, done ? "#ffffff" : UI.goldLight);
      else { ctx.fillStyle = "#8c80a6"; ctx.beginPath(); ctx.roundRect(-n.r * 0.28, -n.r * 0.05, n.r * 0.56, n.r * 0.42, 3); ctx.fill(); ctx.strokeStyle = "#8c80a6"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, -n.r * 0.08, n.r * 0.2, Math.PI, 0); ctx.stroke(); }
      ctx.restore();
      if (lv.tag) text(T(lv.tag), n.x, n.y + n.r + 10, 10, TAGS[lv.tag].color);
    }
    ctx.fillStyle = "rgba(21,26,62,0.92)"; ctx.fillRect(0, 0, W, G.top + 70);
    text(T("book"), G.gx + G.gw / 2, G.top + 36, 26, UI.goldLight);
    roundButton({ x: G.gx + 32, y: G.top + 36, r: 21 }, "undo");
    // dil düğmesi
    const lb = langBtn();
    ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.beginPath(); ctx.roundRect(lb.x - lb.w / 2, lb.y - lb.h / 2 + 3, lb.w, lb.h, lb.h / 2); ctx.fill();
    ctx.fillStyle = "#4a2470"; ctx.beginPath(); ctx.roundRect(lb.x - lb.w / 2, lb.y - lb.h / 2, lb.w, lb.h, lb.h / 2); ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = UI.gold; ctx.stroke();
    text(lang === "en" ? "EN" : "TR", lb.x, lb.y + 1, 17, UI.cream);
  }
  function langBtn() { return { x: G.gx + G.gw - 40, y: G.top + 36, w: 54, h: 36 }; }

  function render(dt) {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    if (screen === "levels") { drawLevels(); return; }
    drawBackground();
    drawWizard();
    drawBubble(dt);
    drawCauldron();
    drawShelves();
    const order = views.map((v, k) => k).sort((a, b) => (views[a].busy ? 1 : 0) - (views[b].busy ? 1 : 0) || (a === selected) - (b === selected));
    for (const k of order) drawBottle(k);
    drawStreams();
    drawParticles();
    drawTopBar();
    if (!finale) roundButton(G.btn.undo, "undo", !history.length);
    drawTutorial();
    if (winPanel) drawWinPanel();
  }

  // ---------- Dokunma ----------
  const hit = (b, x, y) => (x - b.x) ** 2 + (y - b.y) ** 2 <= (b.r + 10) ** 2;

  cv.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    Sound.unlock();
    const x = e.clientX, y = e.clientY;
    if (screen === "levels") { drag = { y0: y, s0: levelsScroll, moved: false }; return; }
    if (winPanel) {
      const b = winPanel.btn;
      if (b && winPanel.t > 0.3 && Math.abs(x - b.x) < b.w / 2 + 10 && Math.abs(y - b.y) < b.h / 2 + 10) nextLevel();
      return;
    }
    if (hit(G.btn.levels, x, y)) { Sound.click(); screen = "levels"; levelsScroll = Math.max(0, levelNodes()[levelIdx].y - H * 0.5 + levelsScroll); return; }
    if (hit(G.btn.sound, x, y)) { Sound.toggle(); Sound.click(); return; }
    if (hit(G.btn.restart, x, y)) { restart(); return; }
    if (!finale && hit(G.btn.undo, x, y)) { undo(); return; }
    // en yakın şişe
    let best = -1, bd = Infinity;
    views.forEach((v, k) => {
      const dx = Math.abs(x - v.hx), top = v.hy - G.bh / 2 + Math.min(0, v.lift) - 20, bot = v.hy + G.bh / 2 + 12;
      if (dx < G.cell / 2 && y > top && y < bot && dx < bd) { bd = dx; best = k; }
    });
    if (best >= 0) tapBottle(best);
    else if (selected >= 0) { selected = -1; Sound.deselect(); }
  }, { passive: false });

  cv.addEventListener("pointermove", (e) => {
    if (screen !== "levels" || !drag) return;
    const dy = e.clientY - drag.y0;
    if (Math.abs(dy) > 6) drag.moved = true;
    const nodes = levelNodes();
    const maxS = Math.max(0, nodes[nodes.length - 1].y + levelsScroll - H + 100);
    levelsScroll = clamp(drag.s0 - dy, 0, maxS);
  });

  cv.addEventListener("pointerup", (e) => {
    if (screen !== "levels" || !drag) return;
    const wasDrag = drag.moved; drag = null;
    if (wasDrag) return;
    const x = e.clientX, y = e.clientY;
    if (hit({ x: G.gx + 32, y: G.top + 36, r: 21 }, x, y)) { Sound.click(); screen = "game"; return; }
    const lb = langBtn();
    if (Math.abs(x - lb.x) < lb.w / 2 + 6 && Math.abs(y - lb.y) < lb.h / 2 + 6) { Sound.click(); toggleLang(); return; }
    for (const n of levelNodes()) {
      if ((x - n.x) ** 2 + (y - n.y) ** 2 <= (n.r + 6) ** 2) {
        if (n.i < progress.unlocked) { Sound.click(); startLevel(n.i); }
        else Sound.nope();
        return;
      }
    }
  });

  // ---------- Başlat ----------
  window.addEventListener("resize", resize);
  resize();
  startLevel(levelIdx);
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    render(dt);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // Test kolaylığı için (konsoldan): PotionSort.state()
  window.PotionSort = { state: () => state, views: () => views, tap: tapBottle, start: startLevel };
})();
