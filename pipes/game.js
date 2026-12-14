// Pipe Quest (boru oyunu) — oyun ekranı, animasyonlar, sesler.
// Kurallar engine.js'de, bölümler levels.js'de. Ana ekran, ayarlar ve pencereler Potion Sort ile aynı yapıda.
(function () {
  "use strict";
  const E = window.PipeEngine;
  const LEVELS = window.LEVELS;
  const SAVE_KEY = "pipequest.v1";

  // ---------- Renkler (güneşli dünya: gök mavisi, çimen yeşili, turuncu, sarı; borular bakır) ----------
  const UI = { gold: "#FFC94A", goldLight: "#FFE59A", goldDark: "#B8790F", cream: "#FFF8E8", plum: "#1b3a66", ink: "#16365f" };
  const FONT = '"Paytone One", ui-rounded, "SF Pro Rounded", system-ui, sans-serif';

  // ---------- Diller ----------
  const STR = {
    en: {
      level: "Level {n}", levelShort: "Level", loading: "Loading...", hard: "HARD", veryhard: "VERY HARD", moves: "Moves",
      found: "Treasure Found!", levelDone: "Level Complete!", allDone: "All Treasures Found!", next: "Next", home: "Home",
      play: "Play", comingSoon: "New adventures coming soon!",
      tut1: "The squirrel wants the treasure, but the way is blocked! Tap the pipe to turn it.", tut2: "Bends turn the path. Keep tapping!", tut3: "Lead the squirrel to the treasure!", tut4: "Some pipes lead nowhere!", tutMoves: "Watch out, moves are limited now!", intro_key: "The exit is locked! Lead the path through the key first.", needKey: "Get the key first!",
      settings: "Settings", music: "Music", sound: "Sound", vibration: "Vibration", notifications: "Notifications",
      on: "ON", off: "OFF", support: "Support", restore: "Restore Purchases", changeName: "Change Name", privacy: "Privacy",
      language: "Language: English", deleteProgress: "Delete Progress", soon: "Coming soon!",
      sureTitle: "Are you sure?", sureBody: "All your progress and coins will be deleted.", cancel: "Cancel", delete: "Delete",
      profile: "Profile", defaultName: "Explorer", namePrompt: "Your name:", levelsDone: "Treasures Found", coins: "Coins",
      homeBtn: "Home", quitTitle: "Leave the level?", quitBody: "If you leave now, you will lose a life.", keepPlaying: "Keep Playing", quitBtn: "Leave", lives: "Lives full!", levelList: "Levels",
      stuckTitle: "Out of Moves!", stuckBody: "The path isn't finished yet.",
      continueGold: "+5 Moves for {n}", shopTitle: "Get Coins", testBuy: "Prototype: no real payment",
      giveUp: "Give Up", navHome: "Home", leagueLocked: "League unlocks at level {n}", welcomeTitle: "Welcome Pack", welcomeLives: "1 hour", welcomeEnds: "Ends in {n}", welcomeValue: "x5 VALUE", welcomeBought: "Welcome Pack: +6,000 coins, 1 hour unlimited lives!", noLives: "No lives left! Next life in {n} min.", nextLife: "Next life in {n} min.", extraMoves: "+5 moves!",
    },
    tr: {
      level: "Bölüm {n}", levelShort: "Bölüm", loading: "Yükleniyor...", hard: "ZOR", veryhard: "ÇOK ZOR", moves: "Hamle",
      found: "Hazine Bulundu!", levelDone: "Bölüm Tamam!", allDone: "Tüm Hazineler Bulundu!", next: "Devam", home: "Ana Ekran",
      play: "Oyna", comingSoon: "Yeni maceralar yakında!",
      tut1: "Sincap hazineye gitmek istiyor ama yol kapalı! Boruya dokun, döndür.", tut2: "Dirsek yolu döndürür. Dokunmaya devam et!", tut3: "Sincabı hazineye ulaştır!", tut4: "Bazı borular hiçbir yere gitmiyor!", tutMoves: "Dikkat, artık hamlen sınırlı!", intro_key: "Çıkış kilitli! Yolu önce anahtardan geçir.", needKey: "Önce anahtarı al!",
      settings: "Ayarlar", music: "Müzik", sound: "Ses", vibration: "Titreşim", notifications: "Bildirimler",
      on: "AÇIK", off: "KAPALI", support: "Destek", restore: "Satın Alımları Geri Yükle", changeName: "İsim Değiştir", privacy: "Gizlilik",
      language: "Dil: Türkçe", deleteProgress: "İlerlemeyi Sil", soon: "Yakında!",
      sureTitle: "Emin misin?", sureBody: "Tüm ilerlemen ve altınların silinecek.", cancel: "Vazgeç", delete: "Sil",
      profile: "Profil", defaultName: "Kaşif", namePrompt: "Adın:", levelsDone: "Bulunan Hazine", coins: "Altın",
      homeBtn: "Ana Ekran", quitTitle: "Bölümden çıkılsın mı?", quitBody: "Şimdi çıkarsan 1 can kaybedersin.", keepPlaying: "Devam Et", quitBtn: "Çık", lives: "Canların dolu!", levelList: "Bölümler",
      stuckTitle: "Hamlen Bitti!", stuckBody: "Yol daha tamamlanmadı.",
      continueGold: "{n} Altınla +5 Hamle", shopTitle: "Altın Al", testBuy: "Prototip: gerçek ödeme yok",
      giveUp: "Vazgeç", navHome: "Ana Ekran", leagueLocked: "Lig {n}. bölümde açılır", welcomeTitle: "Hoş Geldin Paketi", welcomeLives: "1 saat", welcomeEnds: "Bitmesine {n}", welcomeValue: "x5 DEĞER", welcomeBought: "Hoş Geldin Paketi: +6.000 altın, 1 saat sınırsız can!", noLives: "Canın kalmadı! Yeni can {n} dk sonra.", nextLife: "Yeni can {n} dk sonra.", extraMoves: "+5 hamle!",
    },
  };
  // Dil telefonun diline göre seçilir (Türkçe değilse İngilizce). Deneme için: ?lang=tr / ?lang=en
  // Ayarlar (Cropi'deki ayarlar ekranıyla aynı anahtarlar)
  const SETTINGS_KEY = "pipequest.v1.settings";
  const settings = { music: true, vibration: true, notifications: true, lang: null, name: "" };
  try { Object.assign(settings, JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {}); } catch (e) {}
  const saveSettings = () => { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) {} };
  const qLang = (location.search.match(/[?&]lang=(en|tr)/) || [])[1];
  let lang = qLang || settings.lang || ((navigator.language || "en").toLowerCase().startsWith("tr") ? "tr" : "en");
  const T = (k, n) => (STR[lang][k] || STR.en[k]).replace("{n}", n);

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
  // Bölümler sırayla, her biri bir kez oynanır. progress.current = sıradaki bölüm (LEVELS.length = hepsi bitti).
  // Ekonomi Cropi ile aynı: başlangıç 2000 altın, bölüm ödülü 20 (zor 100, çok zor 150), tıkanınca devam 900 → 1900 → 2900
  const STARTER_COINS = 2000, STUCK_PRICES = [900, 1900, 2900];
  const levelReward = (tag) => (tag === "hard" ? 100 : tag === "veryhard" ? 150 : 20);
  // Altın paketleri (Cropi'deki altın kutucukları ve fiyatları)
  const COIN_PACKS = [
    { coins: 1000, tr: "₺99,99", en: "$1.99", pile: 1 },
    { coins: 4000, tr: "₺399,99", en: "$7.99", pile: 2 },
    { coins: 8000, tr: "₺599,99", en: "$12.99", pile: 3 },
    { coins: 20000, tr: "₺1.399,99", en: "$29.99", pile: 4 },
  ];
  let progress = { done: {}, current: 0, coins: STARTER_COINS };
  try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (s && typeof s.current === "number") progress = Object.assign(progress, s); } catch (e) {}
  if (!progress.econV2) { progress.coins = Math.max(progress.coins || 0, STARTER_COINS); progress.econV2 = true; }
  const qLevel = (location.search.match(/[?&]level=(\d+)/) || [])[1];
  if (qLevel) progress.current = Math.max(0, Math.min(LEVELS.length - 1, +qLevel - 1));
  // Canlar: en fazla 5, eksikse 10 dakikada bir 1 can dolar (Cropi ile aynı)
  const LIVES_KEY = "pipequest.v1.lives", LIVES_MAX = 5, REGEN_MS = 10 * 60 * 1000;
  let livesData = { n: LIVES_MAX, next: 0 };
  try { Object.assign(livesData, JSON.parse(localStorage.getItem(LIVES_KEY)) || {}); } catch (e) {}
  const saveLives = () => { try { localStorage.setItem(LIVES_KEY, JSON.stringify(livesData)); } catch (e) {} };
  // Sınırsız can (hoş geldin paketi): bu zamana kadar can azalmaz
  const livesInfinite = () => (livesData.infUntil || 0) > Date.now();
  function livesTick() {
    if (livesInfinite()) return LIVES_MAX;
    if (livesData.n >= LIVES_MAX) { livesData.next = 0; return livesData.n; }
    const now = Date.now();
    if (!livesData.next) livesData.next = now + REGEN_MS;
    let changed = false;
    while (livesData.n < LIVES_MAX && now >= livesData.next) { livesData.n++; livesData.next += REGEN_MS; changed = true; }
    if (livesData.n >= LIVES_MAX) livesData.next = 0;
    if (changed) saveLives();
    return livesData.n;
  }
  function loseLife() { if (livesInfinite()) return; livesTick(); livesData.n = Math.max(0, livesData.n - 1); if (!livesData.next) livesData.next = Date.now() + REGEN_MS; saveLives(); }
  const minsToNextLife = () => Math.max(1, Math.ceil((livesData.next - Date.now()) / 60000));
  const save = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(progress)); } catch (e) {} };
  // Hoş geldin paketi (Cropi'deki gibi): markettekilerden 5 kat değerli, bir kez alınır, 72 saat ana ekranda.
  // Cropi'de 8. bölümden sonra çıkıyordu; prototip kısa olduğu için 6. bölümden sonra.
  const WELCOME = { coins: 6000, lifeMin: 60, tr: "₺99,99", en: "$1.99", hours: 72, afterLevel: 6 };
  function welcomeActive() {
    const w = progress.welcome || (progress.welcome = {});
    if (w.done || (progress.current || 0) < WELCOME.afterLevel) return false;
    if (!w.start) { w.start = Date.now(); save(); }
    return Date.now() < w.start + WELCOME.hours * 3600000;
  }
  function welcomeLeft() {
    const ms = Math.max(0, progress.welcome.start + WELCOME.hours * 3600000 - Date.now());
    const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, sec = Math.floor(ms / 1000) % 60;
    return h + ":" + String(m).padStart(2, "0") + ":" + String(sec).padStart(2, "0");
  }
  function buyWelcome() {
    Sound.click(); buzz(30);
    progress.coins = (progress.coins || 0) + WELCOME.coins;
    progress.welcome.done = true; save();
    livesData.infUntil = Date.now() + WELCOME.lifeMin * 60000; livesData.n = LIVES_MAX; livesData.next = 0; saveLives();
    showToast(T("welcomeBought") + "  (" + T("testBuy") + ")");
    closeOverlay();
  }

  // ---------- Görseller (Midjourney gelince art/ klasörüne) ----------
  const ART = {};
  const artLoad = { total: 0, done: 0 };
  ["splash.jpg", "hero.png", "hero_happy.png", "hero_happy2.png", "hero_run.png", "hero_run2.png", "hero_full.png", "chest.png", "chest_open.png", "background.jpg", "background_home.jpg", "burrow.png", "hero_sad.png", "portrait.png", "portrait_happy.png", "portrait_sad.png", "pipe_body.png", "pipe_body_dim.png", "pipe_flange.png", "pipe_flange_dim.png", "pipe_bend.png", "pipe_bend_dim.png"].forEach((file) => {
    const name = file.replace(/\.\w+$/, "");
    const img = new Image();
    artLoad.total++;
    img.onload = () => { ART[name] = img; artLoad.done++; };
    img.onerror = () => { artLoad.done++; }; // eksik görsel yüklemeyi durdurmasın
    img.src = "art/" + file;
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
      if (ac.state !== "running") {
        ac.resume();
        // 14 Ara: iPhone sesi ancak dokunuş içinde gerçekten bir ses başlatılınca açıyor; sessiz, çok kısa bir ses çal
        try { const b = ac.createBuffer(1, 1, 22050), src = ac.createBufferSource(); src.buffer = b; src.connect(ac.destination); src.start(0); } catch (e) {}
      }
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
      get ac() { return ac; },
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

  // ---------- Müzik (13 Ara, kodla üretiliyor) ----------
  // Kısa bir döngü: akor sırası + arpej + bas (+ Pipe Quest'te hafif çalkalama). Ses efektlerinden ayrı kanal; ayarlardaki
  // Müzik anahtarı açıp kapatır. Daha kaliteli bir müzik sonraya kaldı (write-up'a not).
  const Music = (() => {
    const N = (m) => 440 * Math.pow(2, (m - 69) / 12); // MIDI nota → frekans
    let gain = null, timer = null, next = 0, step = 0, started = false;
    const S = { bpm: 104, beats: 4, vol: 0.5, pluck: 0.065, pad: 0.012, bass: 0.075, bright: 4, bassBeat: 4, shaker: 0.025, chords: [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]], arp: [0, null, 2, 1, null, 2, 4, null], melody: [79, null, 76, null, 74, null, 76, null, null, null, 72, null, 74, null, null, null, 76, null, 72, null, 69, null, 72, null, null, null, 74, null, 72, null, null, null, 69, null, 72, null, 74, null, 76, null, 79, null, null, null, 76, null, null, null, 74, null, 72, null, 74, null, 76, null, 74, null, null, null, null, null, null, null] };
    let hooked = false;
    function ensure() {
      const ac = Sound.ac;
      if (!ac) return null;
      if (!hooked) { hooked = true; ac.addEventListener("statechange", () => update()); } // ses sonradan açılırsa müzik de başlasın
      if (!gain) { gain = ac.createGain(); gain.gain.value = 0; gain.connect(ac.destination); }
      return ac;
    }
    function voice(ac, t, freq, dur, kind, vol) {
      const o = ac.createOscillator(), g = ac.createGain();
      g.connect(gain);
      if (kind === "pluck") { // çelesta / marimba: kısa, parlak
        o.type = "sine"; o.frequency.setValueAtTime(freq, t);
        const o2 = ac.createOscillator(), g2 = ac.createGain();
        o2.type = "sine"; o2.frequency.setValueAtTime(freq * (S.bright || 4), t);
        g2.gain.setValueAtTime(vol * 0.25, t); g2.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.35);
        o2.connect(g2); g2.connect(gain); o2.start(t); o2.stop(t + dur);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      } else if (kind === "pad") { // yumuşak arka akor
        o.type = "triangle"; o.frequency.setValueAtTime(freq, t); o.detune.value = (Math.random() - 0.5) * 12;
        g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + dur * 0.3); g.gain.linearRampToValueAtTime(0.0001, t + dur);
      } else { // bas
        o.type = "sine"; o.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      }
      o.connect(g); o.start(t); o.stop(t + dur + 0.05);
    }
    function shaker(ac, t, vol) {
      const len = Math.floor(ac.sampleRate * 0.06), buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      src.buffer = buf; f.type = "highpass"; f.frequency.value = 6000; g.gain.value = vol;
      src.connect(f); f.connect(g); g.connect(gain); src.start(t);
    }
    function schedule() {
      const ac = ensure();
      if (!ac) return;
      const spb = 60 / S.bpm / 2; // sekizlik süresi
      if (next < ac.currentTime) next = ac.currentTime + 0.05; // ses bir süre kapalı kaldıysa birikmiş notları çalma
      while (next < ac.currentTime + 0.35) {
        const perBar = S.beats * 2, bar = Math.floor(step / perBar) % S.chords.length, k = step % perBar;
        const ch = S.chords[bar];
        if (k === 0) {
          voice(ac, next, N(ch[0] - 12), spb * perBar, "bass", S.bass);
          for (const m of ch) voice(ac, next, N(m), spb * perBar * 1.05, "pad", S.pad);
        }
        if (S.bassBeat && k === S.bassBeat) voice(ac, next, N(ch[0] - 12 + 7), spb * 3, "bass", S.bass * 0.7);
        const pat = S.arp[k];
        if (pat != null) voice(ac, next, N(ch[pat % ch.length] + 12 * (Math.floor(pat / ch.length) + 1)), spb * 3.2, "pluck", S.pluck * (k === 0 ? 1.2 : 1));
        const mel = S.melody && S.melody[(step) % S.melody.length];
        if (mel != null) voice(ac, next + 0.002, N(mel), spb * 4, "pluck", S.pluck * 0.9);
        if (S.shaker) shaker(ac, next, k % 2 ? S.shaker * 0.6 : S.shaker);
        next += spb; step++;
      }
    }
    function on() { return !!settings.music; }
    function update() {
      const ac = ensure();
      if (!ac) return;
      const want = on() && !document.hidden && ac.state === "running";
      gain.gain.cancelScheduledValues(ac.currentTime);
      gain.gain.setTargetAtTime(want ? S.vol : 0, ac.currentTime, 0.4);
      if (want && !timer) { if (!started) { next = ac.currentTime + 0.1; started = true; } else next = Math.max(next, ac.currentTime + 0.05); timer = setInterval(schedule, 90); schedule(); }
      if (!want && timer) { clearInterval(timer); timer = null; }
    }
    document.addEventListener("visibilitychange", update);
    return { update };
  })();
  const buzz = (ms) => { if (!settings.vibration) return; try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} };

  // ---------- Ekran ----------
  const cv = document.getElementById("c");
  const ctx = cv.getContext("2d");
  let W = 0, H = 0, DPR = 1;
  let SAFE = { t: 0, b: 0 };
  let G = {};

  // ---------- Oyun durumu ----------
  let screen = "home";
  let levelIdx = clamp(progress.current || 0, 0, LEVELS.length - 1);
  let level = null, state = null, history = [], tiles = [];
  let anims = [], particles = [];
  let finale = null, winPanel = null, time = 0;
  let homeT = 0, stuckCount = 0;
  let net = { connected: new Set(), reached: false, route: [] };
  let limit = 0, extraMoves = 0, minTaps = 0;
  const hero = { on: false, x: 0, y: 0, dir: 1, happyT: -1, bob: 0, cheerT: 0 };
  const chest = { open: 0, glow: 0 };
  // Anahtar (13 Ara): got = sincap aldı; lock = kilidin açılma oranı; shake = anahtarsız çıkışa bağlanınca kilit sallanır
  const keyFx = { got: false, lock: 0, shake: 0, fly: null };

  function readSafe() {
    const s = getComputedStyle(document.getElementById("safe"));
    SAFE = { t: parseFloat(s.paddingTop) || 0, b: parseFloat(s.paddingBottom) || 0 };
  }

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 3);
    const vv = window.visualViewport, de = document.documentElement;
    W = window.innerWidth;
    H = Math.max(window.innerHeight, de.clientHeight || 0, vv ? Math.round(vv.height) : 0);
    // Not: iPhone ana ekran uygulamasında saydam durum çubuğu ayarı sayfayı üst çubuk kadar kısaltıp altta boş şerit
    // bırakıyordu ve bu boşluğa çizim yapılamıyor; bu yüzden durum çubuğu düz siyah (index.html). Yükseklik = görünen alan.
    // "screen" adı oyunda ekran durumunu tutuyor; cihaz ekranı için window.screen kullanılmalı.
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    cv.style.width = W + "px"; cv.style.height = H + "px";
    readSafe();
    layout();
  }

  function layout() {
    const gw = Math.min(W, H * 0.62, 540);
    const gx = (W - gw) / 2;
    const top = SAFE.t + 6, bottom = H - SAFE.b - 6;
    // Üst panel Royal Match gibi: solda bölüm, ortada sincap (izliyor), sağda hamle. Butonlar altta.
    const barH = 54, hudH = 118;
    G = Object.assign(G, { gw, gx, top, bottom, barH, hudH, areaTop: top + hudH + 48, areaBot: bottom - 90 });
    G.btn = {
      settings: { x: gx + gw - 40, y: bottom - 40, r: 24 },
    };
    if (level) layoutBoard();
  }

  // Izgara: sol ve sağda giriş borusu ve hazine için birer hücrelik yer bırakılır
  function layoutBoard() {
    const s = state;
    const areaH = G.areaBot - G.areaTop;
    const cell = Math.min((G.gw - 16) / (s.w + 2.4), areaH / (s.h + 0.4), 118); // yanlarda yuva ve sandık için yer
    G.cell = cell;
    G.bx = G.gx + (G.gw - s.w * cell) / 2;
    G.by = G.areaTop + (areaH - s.h * cell) / 2;
  }
  const cellCenter = (i) => [G.bx + ((i % state.w) + 0.5) * G.cell, G.by + (((i / state.w) | 0) + 0.5) * G.cell];
  // Kenarın dışındaki nokta (giriş borusunun ucu / hazinenin yeri)
  function sidePoint(x, y, side, dist) {
    const cx = G.bx + (x + 0.5) * G.cell, cy = G.by + (y + 0.5) * G.cell;
    return [cx + E.DX[side] * G.cell * dist, cy + E.DY[side] * G.cell * dist];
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

  // ---------- Bölüm ----------
  function startLevel(i) {
    levelIdx = clamp(i, 0, LEVELS.length - 1);
    level = LEVELS[levelIdx];
    state = E.makeState(level);
    const sol = E.solve(level);
    minTaps = sol ? sol.taps : 0;
    limit = E.moveLimit(level, minTaps);
    extraMoves = 0;
    history = []; anims = []; particles = [];
    finale = null; winPanel = null; stuckCount = 0; overlay = null;
    hero.on = false; hero.happyT = -1; chest.open = 0; chest.glow = 0;
    keyFx.got = false; keyFx.lock = 0; keyFx.shake = 0; keyFx.fly = null;
    tiles = state.cells.map((c, k) => ({ a: c ? c.r * Math.PI / 2 : 0, s: 0, glow: 0, pulse: -1 }));
    layoutBoard();
    tiles.forEach((t, k) => { anim(320, (p) => { t.s = ease.back(p); }, null, 40 + k * 25); });
    net = E.trace(state);
    screen = "game";
  }
  const movesLeft = () => limit + extraMoves - state.moves;

  function restart() {
    if (finale) return;
    Sound.click();
    startLevel(levelIdx);
  }

  function undo() {
    if (finale || !history.length) { Sound.nope(); return; }
    const h = history.pop();
    state = h;
    state.cells.forEach((c, k) => { if (c) tiles[k].a = c.r * Math.PI / 2; });
    net = E.trace(state);
    Sound.deselect();
  }

  // ---------- Hamle: boruya dokun, 90° dönsün ----------
  function tapTile(i) {
    if (finale || winPanel) return;
    const c = state.cells[i];
    if (!c) return;
    if (c.fixed) { tiles[i].pulse = 0; Sound.nope(); return; }
    if (movesLeft() <= 0) { openOverlay("stuck"); return; }
    history.push(E.cloneState(state));
    const before = net.connected;
    E.rotate(state, i);
    const t = tiles[i];
    const from = t.a, to = Math.ceil((from + 0.01) / (Math.PI / 2)) * (Math.PI / 2);
    t.pulse = 0;
    Sound.select(); buzz(8);
    anim(130, (p) => { t.a = from + (to - from) * ease.out(p); }, () => {
      t.a = to;
      net = E.trace(state);
      // yeni bağlanan borular parlar
      let added = 0;
      for (const k of net.connected) if (!before.has(k)) { tiles[k].glow = 1; added++; }
      if (added) { Sound.bubble && Sound.bubble(); hero.cheerT = 0.7; }
      if (net.reached) startFinale();
      else if (net.endLinked && !net.hasKey && !before.has(E.idx(state, state.end.x, state.end.y))) { keyFx.shake = 1; Sound.nope(); buzz(25); showToast(T("needKey")); }
      if (net.reached) {}
      else if (movesLeft() <= 0) anim(350, null, () => { if (!finale && !overlay) { Sound.nope(); buzz(40); openOverlay("stuck"); } });
    });
  }

  // ---------- Bölüm sonu: amca borulardan koşup hazineye ulaşır ----------
  // Sandık sadece zor ve çok zor bölümlerde (11 Ara). Diğerlerinde çıkış borusu ekranın kenarına gider, yolculuk devam eder.
  const hasChest = () => !!level && (level.tag === "hard" || level.tag === "veryhard");
  function startFinale() {
    finale = { stage: 0 };
    // yol noktaları: giriş borusunun ucu → her hücrenin merkezi → hazine
    // sincap ekranın dışından, giriş borusunun içinden koşarak geliyor
    const [ex0, ey0] = sidePoint(state.start.x, state.start.y, state.start.side, 0.5);
    const off = edgeDistance(ex0, ey0, state.start.side) + G.cell * 0.3;
    const pts = [[ex0 + E.DX[state.start.side] * off, ey0 + E.DY[state.start.side] * off]];
    for (const i of net.route) pts.push(cellCenter(i));
    if (hasChest()) pts.push(sidePoint(state.end.x, state.end.y, state.end.side, 0.95));
    else { // ekranın dışına koşup gidiyor
      const [ex1, ey1] = sidePoint(state.end.x, state.end.y, state.end.side, 0.5);
      const off1 = edgeDistance(ex1, ey1, state.end.side) + G.cell * 0.6;
      pts.push([ex1 + E.DX[state.end.side] * off1, ey1 + E.DY[state.end.side] * off1]);
    }
    hero.on = true; hero.x = pts[0][0]; hero.y = pts[0][1];
    const seg = 210; // hücre başına ms
    let k = 0;
    const step = () => {
      if (k >= pts.length - 1) { reachTreasure(); return; }
      const [x0, y0] = pts[k], [x1, y1] = pts[k + 1];
      hero.dir = x1 > x0 + 1 ? 1 : x1 < x0 - 1 ? -1 : hero.dir;
      const ti = k > 0 && k - 1 < net.route.length ? net.route[k - 1] : -1;
      if (ti >= 0) tiles[ti].glow = 1;
      if (ti >= 0 && ti === net.keyIdx && !keyFx.got) collectKey(ti);
      const dur = seg * Math.min(3, Math.max(1, Math.hypot(x1 - x0, y1 - y0) / G.cell)); // uzun ilk parça (ekran dışından) orantılı sürsün
      anim(dur, (p) => { hero.x = lerp(x0, x1, p); hero.y = lerp(y0, y1, p); }, () => { k++; Sound.select(); step(); });
    };
    anim(250, null, step);
  }
  function collectKey(i) {
    keyFx.got = true;
    const [x, y] = cellCenter(i);
    keyFx.fly = { x, y, t: 0 };
    Sound.puf(1); buzz(20);
    for (let k = 0; k < 14; k++) {
      const a = Math.random() * Math.PI * 2, sp = 70 + Math.random() * 140;
      particles.push({ kind: "spark", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 50, r: G.cell * (0.05 + Math.random() * 0.04), life: 0, max: 0.7 + Math.random() * 0.3, color: Math.random() < 0.7 ? UI.gold : "#ffffff", rot: Math.random() * 6, vr: (Math.random() - 0.5) * 8, g: 150 });
    }
    anim(450, (p) => { keyFx.lock = ease.out(p); }, null, 250); // kilit açılır
  }
  // Anahtar: altın, kodla çizildi (halka + sap + iki diş)
  function drawKeyIcon(x, y, r, a) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.6); ctx.globalAlpha = a == null ? 1 : a;
    ctx.lineJoin = "round"; ctx.lineCap = "round";
    const body = () => {
      ctx.beginPath(); ctx.arc(-r * 0.45, 0, r * 0.38, 0, Math.PI * 2);
      ctx.moveTo(-r * 0.07, 0); ctx.lineTo(r * 0.85, 0);
      ctx.moveTo(r * 0.55, 0); ctx.lineTo(r * 0.55, r * 0.3);
      ctx.moveTo(r * 0.8, 0); ctx.lineTo(r * 0.8, r * 0.36);
    };
    ctx.strokeStyle = "#5a3200"; ctx.lineWidth = r * 0.34; body(); ctx.stroke();
    ctx.strokeStyle = UI.gold; ctx.lineWidth = r * 0.2; body(); ctx.stroke();
    ctx.strokeStyle = "rgba(255,250,210,0.85)"; ctx.lineWidth = r * 0.06;
    ctx.beginPath(); ctx.arc(-r * 0.45, 0, r * 0.38, Math.PI * 1.1, Math.PI * 1.7); ctx.stroke();
    ctx.restore();
  }
  // Kilit: çıkış borusunun üstünde; anahtar alınınca halkası kalkıp kaybolur
  function drawLock(x, y, r, open, shake) {
    ctx.save(); ctx.translate(x + Math.sin(time * 50) * 5 * shake, y); ctx.globalAlpha = 1 - open;
    ctx.lineWidth = r * 0.22; ctx.strokeStyle = "#8a96a8";
    ctx.beginPath(); ctx.arc(0, -r * 0.25 - open * r * 0.5, r * 0.36, Math.PI, 0); ctx.lineTo(r * 0.36, -r * 0.05 - open * r * 0.5); ctx.moveTo(-r * 0.36, -r * 0.25 - open * r * 0.5); ctx.lineTo(-r * 0.36, -r * 0.05 - open * r * 0.5); ctx.stroke();
    const g = ctx.createLinearGradient(0, -r * 0.1, 0, r * 0.6); g.addColorStop(0, "#ffd75a"); g.addColorStop(1, "#c98712");
    ctx.fillStyle = g; ctx.strokeStyle = "#5a3200"; ctx.lineWidth = r * 0.1;
    ctx.beginPath(); ctx.roundRect(-r * 0.55, -r * 0.1, r * 1.1, r * 0.75, r * 0.14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#5a3200"; ctx.beginPath(); ctx.arc(0, r * 0.18, r * 0.11, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(-r * 0.05, r * 0.18, r * 0.1, r * 0.25);
    ctx.restore();
  }
  function drawKeyAndLock() {
    if (!state.key) return;
    keyFx.shake = Math.max(0, keyFx.shake - 0.03);
    const ki = E.idx(state, state.key.x, state.key.y);
    const [kx, ky] = cellCenter(ki), r = G.cell * 0.3;
    if (!keyFx.got) {
      const on = net.hasKey, bob = Math.sin(time * 3) * G.cell * 0.03;
      const gg = ctx.createRadialGradient(kx, ky, 0, kx, ky, G.cell * 0.5);
      gg.addColorStop(0, `rgba(255,225,110,${on ? 0.55 : 0.3 + 0.12 * Math.sin(time * 4)})`); gg.addColorStop(1, "rgba(255,225,110,0)");
      ctx.fillStyle = gg; ctx.fillRect(kx - G.cell, ky - G.cell, G.cell * 2, G.cell * 2);
      drawKeyIcon(kx, ky + bob, r);
    } else if (keyFx.fly && keyFx.fly.t < 1) { // anahtar sincaba uçar
      keyFx.fly.t = Math.min(1, keyFx.fly.t + 0.05);
      const q = ease.out(keyFx.fly.t);
      drawKeyIcon(lerp(keyFx.fly.x, hero.x, q), lerp(keyFx.fly.y, hero.y - G.cell * 0.3, q) - Math.sin(q * Math.PI) * G.cell * 0.4, r * (1 - 0.4 * q), 1 - q * 0.6);
    }
    const [lx, ly] = sidePoint(state.end.x, state.end.y, state.end.side, hasChest() ? 0.9 : 0.85);
    if (keyFx.lock < 1) drawLock(lx, ly, G.cell * 0.32, keyFx.lock, keyFx.shake);
  }
  function reachTreasure() {
    if (!hasChest()) { finishLevel(); return; }
    const [x, y] = sidePoint(state.end.x, state.end.y, state.end.side, 1.15);
    Sound.puf(0); buzz(30);
    anim(400, (p) => { chest.open = ease.back(p); chest.glow = p; }, null);
    for (let k = 0; k < 26; k++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.8, sp = 220 + Math.random() * 260;
      particles.push({ kind: "coin", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: G.cell * (0.09 + Math.random() * 0.05), life: 0, max: 1.3 + Math.random() * 0.5, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 10, g: 620 });
    }
    for (let k = 0; k < 18; k++) {
      const a = Math.random() * Math.PI * 2, sp = 80 + Math.random() * 160;
      particles.push({ kind: "spark", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 60, r: G.cell * (0.05 + Math.random() * 0.05), life: 0, max: 0.8 + Math.random() * 0.4, color: Math.random() < 0.7 ? UI.gold : "#ffffff", rot: Math.random() * 6, vr: (Math.random() - 0.5) * 8, g: 200 });
    }
    hero.happyT = 0;
    finishLevel(900);
  }
  // Normal bölüm: sincap ekrandan çıktı, yol bir kez parlıyor, pencere açılıyor
  function finishLevel(delay) {
    if (!hasChest()) {
      hero.on = false;
      net.route.forEach((i, k) => anim(1, null, () => { tiles[i].glow = 1; }, k * 40));
      const [x, y] = sidePoint(state.end.x, state.end.y, state.end.side, 0.5);
      for (let k = 0; k < 14; k++) {
        const a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * 120;
        particles.push({ kind: "spark", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40, r: G.cell * (0.05 + Math.random() * 0.04), life: 0, max: 0.7 + Math.random() * 0.3, color: Math.random() < 0.7 ? UI.gold : "#ffffff", rot: Math.random() * 6, vr: (Math.random() - 0.5) * 8, g: 150 });
      }
      buzz(20);
    }
    progress.done[levelIdx] = true;
    progress.current = Math.max(progress.current || 0, levelIdx + 1);
    progress.coins = (progress.coins || 0) + levelReward(level.tag);
    save();
    anim(delay || 500, null, () => { Sound.win(); winPanel = { t: 0 }; });
  }

  // 13 Ara: Potion Sort'la aynı akış. İlk 5 bölüm (hamle sınırsız alıştırma) art arda oynanır, ana ekran yok;
  // 5. bölümden ve sonraki her bölümden sonra ana ekrana dönülür.
  const TUTORIAL_LEVELS = 5;
  function nextLevel() {
    Sound.click();
    if (levelIdx + 1 < TUTORIAL_LEVELS) startLevel(levelIdx + 1);
    else goHome();
  }
  function goHome() {
    winPanel = null; finale = null; screen = "home"; homeT = 0;
  }

  // ---------- Güncelleme ----------
  function update(dt) {
    time += dt;
    stepAnims(dt * 1000);
    for (const t of tiles) {
      if (t.glow > 0 && !net.connected.size) t.glow = 0;
      if (t.pulse >= 0) { t.pulse += dt; if (t.pulse > 0.25) t.pulse = -1; }
    }
    if (hero.happyT >= 0) hero.happyT += dt;
    if (hero.cheerT > 0) hero.cheerT = Math.max(0, hero.cheerT - dt);
    for (const p of particles) {
      p.life += dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.g) p.vy += p.g * dt;
      if (p.rot != null) p.rot += (p.vr || 0) * dt;
    }
    particles = particles.filter((p) => p.life < p.max);
    if (winPanel) winPanel.t += dt;
  }

  // ---------- Çizim ----------
  function drawBackground(home) {
    const bg = home ? ART.background_home || ART.background : ART.background;
    if (bg) {
      const s = Math.max(W / bg.width, H / bg.height);
      ctx.drawImage(bg, (W - bg.width * s) / 2, (H - bg.height * s) / 2, bg.width * s, bg.height * s);
      return;
    }
    if (home) {
      // yer tutucu (ana ekran): gökyüzü + tepeler + çimen
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#5cc2ff"); g.addColorStop(0.32, "#a8e2ff"); g.addColorStop(0.33, "#8ed36a"); g.addColorStop(1, "#4fae3e");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      for (const [cx, cy, r] of [[0.18, 0.1, 26], [0.3, 0.12, 20], [0.75, 0.07, 30], [0.88, 0.1, 22]]) {
        ctx.beginPath(); ctx.arc(cx * W, cy * H, r, 0, Math.PI * 2); ctx.arc(cx * W + r, cy * H + 6, r * 0.8, 0, Math.PI * 2); ctx.arc(cx * W - r, cy * H + 8, r * 0.7, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#79c95a";
      ctx.beginPath(); ctx.moveTo(0, H * 0.36); ctx.quadraticCurveTo(W * 0.25, H * 0.27, W * 0.5, H * 0.35); ctx.quadraticCurveTo(W * 0.75, H * 0.28, W, H * 0.34); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
      return;
    }
    // yer tutucu (oyun): yukarıdan bakılan koyu orman zemini, kenarlar daha karanlık
    const g = ctx.createRadialGradient(W / 2, H * 0.5, 0, W / 2, H * 0.5, Math.max(W, H) * 0.75);
    g.addColorStop(0, "#2f6b3a"); g.addColorStop(0.6, "#1f4f2c"); g.addColorStop(1, "#11301c");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "rgba(0,0,0,0.12)";
    for (let k = 0; k < 18; k++) { const x = (Math.sin(k * 71.3) * 0.5 + 0.5) * W, y = (Math.sin(k * 23.1) * 0.5 + 0.5) * H; ctx.beginPath(); ctx.ellipse(x, y, 60 + (k % 4) * 20, 40 + (k % 3) * 15, k, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = "rgba(160,220,140,0.06)";
    for (let k = 0; k < 40; k++) { const x = (Math.sin(k * 51.7) * 0.5 + 0.5) * W, y = (Math.sin(k * 13.9) * 0.5 + 0.5) * H; ctx.beginPath(); ctx.ellipse(x, y, 10, 4, 0, 0, Math.PI * 2); ctx.fill(); }
  }

  // Bakır boru (yer tutucu çizim). on: girişe bağlı mı → daha parlak ve içinden ışık akar.
  const PIPE = { base: "#d9793a", light: "#ffb36b", dark: "#8f3f16", rim: "#b85a24" };
  const OUTLINE = "#14230f"; // orman görselindeki gibi koyu dış çizgi
  // Midjourney boru görselinden kesilen parçalar (art/pipe_*.png). Kaynakta boru kalınlığı 126 piksel.
  const PIPE_SRC_W = 126;
  const pipeArt = (name, on) => ART[on ? name : name + "_dim"];
  const hasPipeArt = () => ART.pipe_body && ART.pipe_flange && ART.pipe_bend && ART.pipe_body_dim && ART.pipe_flange_dim && ART.pipe_bend_dim;
  function spriteBody(y0, y1, w, on) { // dikey gövde parçası, y0'dan y1'e uzatılarak
    const img = pipeArt("pipe_body", on), k = w / PIPE_SRC_W, bw = img.width * k;
    ctx.drawImage(img, -bw / 2, Math.min(y0, y1), bw, Math.abs(y1 - y0));
  }
  function spriteFlange(y, w, on) { // y: borunun ucu (bilezik içe doğru çizilir)
    const img = pipeArt("pipe_flange", on), k = w / PIPE_SRC_W;
    ctx.drawImage(img, -img.width * k / 2, y, img.width * k, img.height * k);
  }
  function pipeArm(len, w, on) {
    if (hasPipeArt()) { spriteBody(-len, 0, w, on); spriteFlange(-len, w, on); return; }
    const o = Math.max(2, w * 0.09);
    const rw = w * 1.22, rh = w * 0.26;
    ctx.fillStyle = OUTLINE;
    ctx.fillRect(-w / 2 - o, -len, w + o * 2, len);
    ctx.beginPath(); ctx.roundRect(-rw / 2 - o, -len - o * 0.3, rw + o * 2, rh + o * 2, rh * 0.5); ctx.fill();
    const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0);
    g.addColorStop(0, on ? "#a54a1c" : PIPE.dark); g.addColorStop(0.3, on ? "#ffc27d" : PIPE.light); g.addColorStop(0.55, on ? "#f08a3e" : PIPE.base); g.addColorStop(1, on ? "#b14f1c" : PIPE.dark);
    ctx.fillStyle = g; ctx.fillRect(-w / 2, -len, w, len);
    // kenardaki bilezik
    const rg = ctx.createLinearGradient(-rw / 2, 0, rw / 2, 0);
    rg.addColorStop(0, PIPE.dark); rg.addColorStop(0.35, "#ffcf94"); rg.addColorStop(1, PIPE.dark);
    ctx.fillStyle = rg; ctx.beginPath(); ctx.roundRect(-rw / 2, -len, rw, rh, rh * 0.4); ctx.fill();
  }
  function drawTile(i) {
    const c = state.cells[i];
    const t = tiles[i];
    const [cx, cy] = cellCenter(i);
    const cs = G.cell;
    // zemin karesi
    ctx.save(); ctx.translate(cx, cy); ctx.scale(t.s, t.s);
    ctx.fillStyle = "rgba(5,15,8,0.35)"; ctx.beginPath(); ctx.roundRect(-cs * 0.46, -cs * 0.46 + 3, cs * 0.92, cs * 0.92, cs * 0.16); ctx.fill();
    ctx.fillStyle = "rgba(120,150,120,0.28)"; ctx.beginPath(); ctx.roundRect(-cs * 0.46, -cs * 0.46, cs * 0.92, cs * 0.92, cs * 0.16); ctx.fill();
    ctx.strokeStyle = "rgba(20,35,15,0.55)"; ctx.lineWidth = 2; ctx.stroke();
    if (!c) { ctx.restore(); return; }
    const on = net.connected.has(i);
    const pulse = t.pulse >= 0 ? 1 + Math.sin((t.pulse / 0.25) * Math.PI) * 0.08 : 1;
    ctx.scale(pulse, pulse);
    ctx.rotate(t.a);
    const w = cs * 0.34, len = cs * 0.5;
    // gölge
    ctx.save(); ctx.translate(2, 4); ctx.globalAlpha = 0.25; ctx.fillStyle = "#000";
    for (const s of E.BASE[c.t]) { ctx.save(); ctx.rotate(s * Math.PI / 2); ctx.fillRect(-w / 2, -len, w, len); ctx.restore(); }
    ctx.beginPath(); ctx.arc(0, 0, w * 0.62, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    if (hasPipeArt() && (c.t === "I" || c.t === "L")) {
      if (c.t === "I") spriteBody(-len, len, w, on);
      else {
        for (const s of E.BASE.L) { ctx.save(); ctx.rotate(s * Math.PI / 2); spriteBody(-len, -w * 0.5, w, on); ctx.restore(); }
        const img = pipeArt("pipe_bend", on), sz = img.width * (w / PIPE_SRC_W);
        ctx.drawImage(img, -sz / 2, -sz / 2, sz, sz);
      }
      for (const s of E.BASE[c.t]) { ctx.save(); ctx.rotate(s * Math.PI / 2); spriteFlange(-len, w, on); ctx.restore(); }
    } else {
    for (const s of E.BASE[c.t]) { ctx.save(); ctx.rotate(s * Math.PI / 2); pipeArm(len, w, on); ctx.restore(); }
    // orta bağlantı
    const jg = ctx.createRadialGradient(-w * 0.2, -w * 0.2, 0, 0, 0, w * 0.65);
    jg.addColorStop(0, on ? "#ffd29e" : "#f0a467"); jg.addColorStop(1, on ? "#c75f22" : PIPE.rim);
    ctx.fillStyle = jg; ctx.beginPath(); ctx.arc(0, 0, w * 0.6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = OUTLINE; ctx.lineWidth = Math.max(2, w * 0.09); ctx.stroke();
    }
    // bağlıysa içinden akan sarı ışık
    if (on) {
      ctx.strokeStyle = `rgba(255,236,140,${0.55 + 0.25 * Math.sin(time * 6)})`; ctx.lineWidth = w * 0.22; ctx.lineCap = "round";
      ctx.setLineDash([w * 0.35, w * 0.45]); ctx.lineDashOffset = -time * 40;
      for (const s of E.BASE[c.t]) { ctx.save(); ctx.rotate(s * Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -len * 0.92); ctx.stroke(); ctx.restore(); }
      ctx.setLineDash([]);
    }
    if (c.fixed) { ctx.fillStyle = "#6b7c8f"; ctx.beginPath(); ctx.arc(0, 0, w * 0.25, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
    // yeni bağlanınca kısa parlama
    if (t.glow > 0) {
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      const gg = ctx.createRadialGradient(cx, cy, 0, cx, cy, cs * 0.7);
      gg.addColorStop(0, `rgba(255,230,120,${0.5 * t.glow})`); gg.addColorStop(1, "rgba(255,230,120,0)");
      ctx.fillStyle = gg; ctx.fillRect(cx - cs, cy - cs, cs * 2, cs * 2);
      ctx.restore();
      t.glow = Math.max(0, t.glow - 0.03);
    }
  }
  // Giriş: ekranın dışından gelen sabit boru + amcanın girdiği kapak
  // Giriş: başlangıç görünmüyor, boru ekranın kenarından gelip ilk hücreye bağlanıyor
  function edgeDistance(px, py, side) { // noktadan ekran kenarına uzaklık (biraz taşarak)
    return (side === 0 ? py : side === 1 ? W - px : side === 2 ? H - py : px) + G.cell * 0.4;
  }
  function drawEntrance() {
    const { x, y, side } = state.start;
    const [ex, ey] = sidePoint(x, y, side, 0.5);
    ctx.save(); ctx.translate(ex, ey); ctx.rotate(side * Math.PI / 2);
    pipeArm(edgeDistance(ex, ey, side), G.cell * 0.34, true);
    ctx.restore();
  }
  // Hazine sandığı (yer tutucu çizim, görsel gelince değişecek)
  function drawChest() {
    const { x, y, side } = state.end;
    if (!hasChest()) { // çıkış borusu ekranın kenarına uzanıyor
      const [ex, ey] = sidePoint(x, y, side, 0.5);
      ctx.save(); ctx.translate(ex, ey); ctx.rotate(side * Math.PI / 2);
      pipeArm(edgeDistance(ex, ey, side), G.cell * 0.34, net.reached);
      ctx.restore();
      return;
    }
    const [ex, ey] = sidePoint(x, y, side, 0.5);
    const w = G.cell * 0.34;
    ctx.save(); ctx.translate(ex, ey); ctx.rotate(side * Math.PI / 2);
    pipeArm(G.cell * 0.32, w, net.reached);
    ctx.restore();
    const [cx, cy] = sidePoint(x, y, side, 1.18);
    const s = G.cell * 0.62;
    if (chest.glow > 0) {
      const gg = ctx.createRadialGradient(cx, cy, 0, cx, cy, s * 1.6);
      gg.addColorStop(0, `rgba(255,220,90,${0.6 * chest.glow})`); gg.addColorStop(1, "rgba(255,220,90,0)");
      ctx.fillStyle = gg; ctx.fillRect(cx - s * 2, cy - s * 2, s * 4, s * 4);
    }
    if (ART.chest) {
      // kapalı ve açık sandık aynı ölçekte kesildi: genişliğe göre çiz, tabanları hizalı
      const img = chest.open > 0.5 && ART.chest_open ? ART.chest_open : ART.chest;
      const pop = 1 + Math.sin(Math.min(1, chest.open) * Math.PI) * 0.18;
      const iw = s * 1.35 * pop, ih = iw * img.height / img.width;
      ctx.drawImage(img, cx - iw / 2, cy + s * 0.42 - ih, iw, ih);
      return;
    }
    ctx.save(); ctx.translate(cx, cy);
    ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.ellipse(0, s * 0.42, s * 0.6, s * 0.12, 0, 0, Math.PI * 2); ctx.fill();
    const bg = ctx.createLinearGradient(0, -s * 0.1, 0, s * 0.4); bg.addColorStop(0, "#b0622a"); bg.addColorStop(1, "#7a3d17");
    ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-s * 0.5, -s * 0.1, s, s * 0.5, s * 0.08); ctx.fill();
    ctx.fillStyle = UI.gold; ctx.fillRect(-s * 0.5, -s * 0.1, s, s * 0.07); ctx.fillRect(-s * 0.06, -s * 0.1, s * 0.12, s * 0.5);
    // kapak
    ctx.save(); ctx.translate(0, -s * 0.1); ctx.rotate(-chest.open * 1.1 * 0.9);
    if (chest.open > 0.1) { ctx.fillStyle = "rgba(255,230,120,0.9)"; ctx.beginPath(); ctx.ellipse(s * 0.0, 0, s * 0.45, s * 0.08, 0, 0, Math.PI * 2); ctx.fill(); }
    const lg = ctx.createLinearGradient(0, -s * 0.38, 0, 0); lg.addColorStop(0, "#c8743a"); lg.addColorStop(1, "#8a4519");
    ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(-s * 0.5, 0); ctx.lineTo(-s * 0.5, -s * 0.18); ctx.quadraticCurveTo(0, -s * 0.46, s * 0.5, -s * 0.18); ctx.lineTo(s * 0.5, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = UI.gold; ctx.fillRect(-s * 0.06, -s * 0.3, s * 0.12, s * 0.3);
    ctx.restore();
    ctx.fillStyle = "#ffe27a"; ctx.beginPath(); ctx.arc(0, s * 0.06, s * 0.06, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  // Maceracı amca (yer tutucu: görseller gelince hero_run.png / hero_happy.png)
  function drawHeroAt(x, y, size, pose) {
    // koşarken iki kare sırayla gösterilir (saniyede 8 kare)
    const runFrame = ART.hero_run && ART.hero_run2 ? (Math.floor(time * 8) % 2 ? ART.hero_run2 : ART.hero_run) : ART.hero_run;
    // sevinirken iki kare yavaşça değişir (göz kırpıp gülüyor)
    const happyFrame = ART.hero_happy && ART.hero_happy2 ? (Math.floor(time * 3) % 2 ? ART.hero_happy2 : ART.hero_happy) : ART.hero_happy;
    const img = pose === "happy" ? happyFrame || ART.hero : pose === "run" ? runFrame || ART.hero : ART.hero;
    if (img) {
      // tüm sincap kareleri aynı ölçekle kesildi; ayakta duran 428 piksel = size
      const ih = img === ART.hero_full ? size : size * img.height / 428, iw = (img.width / img.height) * ih;
      // sincap görseli hafif sola bakıyor: sağa koşarken aynala
      ctx.save(); ctx.translate(x, y); if (pose === "run" && hero.dir > 0) ctx.scale(-1, 1);
      ctx.drawImage(img, -iw / 2, -ih * 0.97, iw, ih); ctx.restore();
      return;
    }
    const s = size;
    ctx.save(); ctx.translate(x, y);
    if (pose === "run" && hero.dir < 0) ctx.scale(-1, 1);
    const leg = pose === "run" ? Math.sin(time * 18) * s * 0.06 : 0;
    ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.ellipse(0, 0, s * 0.22, s * 0.05, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#6b4423"; ctx.fillRect(-s * 0.1 + leg, -s * 0.18, s * 0.08, s * 0.18); ctx.fillRect(s * 0.03 - leg, -s * 0.18, s * 0.08, s * 0.18);
    ctx.fillStyle = "#f08c35"; ctx.beginPath(); ctx.roundRect(-s * 0.17, -s * 0.48, s * 0.34, s * 0.32, s * 0.1); ctx.fill();
    ctx.fillStyle = "#8a5a2b"; ctx.beginPath(); ctx.roundRect(-s * 0.24, -s * 0.46, s * 0.1, s * 0.24, s * 0.03); ctx.fill();
    ctx.fillStyle = "#ffd23f"; ctx.fillRect(-s * 0.14, -s * 0.5, s * 0.28, s * 0.06);
    ctx.fillStyle = "#ffd2b0"; ctx.beginPath(); ctx.arc(0, -s * 0.62, s * 0.15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(0, -s * 0.53, s * 0.1, 0, Math.PI); ctx.fill();
    ctx.fillStyle = "#1f2a44"; ctx.beginPath(); ctx.arc(s * 0.05, -s * 0.64, s * 0.02, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#2f7fe0"; ctx.beginPath(); ctx.ellipse(0, -s * 0.74, s * 0.27, s * 0.06, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, -s * 0.8, s * 0.14, s * 0.1, 0, Math.PI, 0); ctx.fill();
    if (pose === "happy") { ctx.strokeStyle = "#ffd2b0"; ctx.lineWidth = s * 0.06; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-s * 0.15, -s * 0.44); ctx.lineTo(-s * 0.3, -s * 0.7); ctx.moveTo(s * 0.15, -s * 0.44); ctx.lineTo(s * 0.3, -s * 0.7); ctx.stroke(); }
    ctx.restore();
  }
  function drawHero() {
    if (!hero.on || (winPanel && winPanel.t > 0.2)) return; // pencere açılınca sincap pencerede
    const happy = hero.happyT >= 0;
    const bob = happy ? -Math.abs(Math.sin(hero.happyT * 8)) * G.cell * 0.12 : Math.abs(Math.sin(time * 16)) * -G.cell * 0.04;
    drawHeroAt(hero.x, hero.y + G.cell * 0.22 + bob, G.cell * 0.8, happy ? "happy" : "run");
  }

  function drawParticles() {
    for (const p of particles) {
      const q = p.life / p.max;
      if (p.kind === "spark") {
        ctx.globalAlpha = 1 - q * q;
        drawStar(p.x, p.y, p.r * (1 + 0.3 * Math.sin(p.life * 30)), p.color, p.rot);
        ctx.globalAlpha = 1;
      } else if (p.kind === "coin") {
        ctx.save(); ctx.globalAlpha = q > 0.8 ? (1 - q) * 5 : 1; ctx.translate(p.x, p.y); ctx.scale(Math.abs(Math.cos(p.rot)) * 0.8 + 0.2, 1);
        drawCoin(0, 0, p.r); ctx.restore();
      }
    }
  }
  function drawStar(x, y, r, color, ph) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ph || 0);
    ctx.fillStyle = color; ctx.beginPath();
    for (let k = 0; k < 8; k++) { const rr = k % 2 ? r * 0.42 : r; const a = (k / 8) * Math.PI * 2 - Math.PI / 2; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    ctx.closePath(); ctx.fill(); ctx.restore();
  }

  // Üst kısım: bölüm adı + kalan hamle
  // Royal Match'teki gibi üst panel: sol "Bölüm", orta sincap portresi, sağ "Hamle"
  function hudBox(cx, cy, w, h, title, value, sub, warn) {
    const hb = 26;
    // gövde (krem kutu)
    const body = (inset) => { ctx.beginPath(); ctx.roundRect(cx - w / 2 + inset, cy - h / 2 + hb - 6 + inset, w - inset * 2, h - hb + 6 - inset * 2, 14 - inset); };
    body.box = { x: cx - w / 2, y: cy - h / 2 + hb - 6, w, h: h - hb + 6 };
    glossyShape(body, warn ? "#ffe1e1" : "#fff6e2", warn ? "#ffb3b3" : "#f1dcb2", 4, 0.2);
    // başlık şeridi
    glossyShape(pillPath(cx, cy - h / 2 + hb / 2, w + 6, hb), "#3f8fe0", "#1b4f9c", 3, 0.35);
    text(title, cx, cy - h / 2 + hb / 2 + 1, 14, "#ffffff");
    const vy = cy + hb / 2 + (sub ? -6 : 0);
    ctx.save(); ctx.font = `400 34px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = warn ? "#c62f3c" : "#2b3a55"; ctx.fillText(value, cx, vy); ctx.restore();
    if (sub) text(sub.label, cx, vy + 24, 11, sub.color);
  }
  function drawTopBar() {
    const cx = G.gx + G.gw / 2, cy = G.top + G.hudH / 2 + 4;
    const pr = 50, bw = Math.min(118, (G.gw - pr * 2 - 40) / 2), bh = 92;
    // sincap portresi: yol ilerleyince/kazanınca seviniyor, hamle azalınca üzülüyor
    const left = movesLeft();
    const mood = finale || winPanel || hero.cheerT > 0 ? "happy" : (!level.free && left <= 2) || (overlay && (overlay.kind === "stuck" || overlay.kind === "quit")) ? "sad" : "";
    const bob = hero.cheerT > 0 ? -Math.sin(hero.cheerT / 0.7 * Math.PI) * 6 : Math.sin(time * 1.6) * 1.5;
    // bölüm sonu penceresinde büyük sincap zıplıyor; üstteki portre o sırada küçülüp kayboluyor (iki sincap üst üste olmasın)
    const hide = winPanel ? clamp(winPanel.t / 0.25, 0, 1) : 0;
    if (hide < 1) {
      ctx.save(); ctx.globalAlpha = 1 - hide; ctx.translate(cx, cy + bob); ctx.scale(1 - hide * 0.4, 1 - hide * 0.4); ctx.translate(-cx, -cy - bob);
      glossyShape(circlePath(cx, cy + bob, pr + 6), "#FFE27A", "#E89B1C", 4, 0.4);
      drawAvatar(cx, cy + bob, pr, mood);
      ctx.restore();
    }
    hudBox(cx - pr - 14 - bw / 2, cy, bw, bh, T("levelShort"), String(levelIdx + 1), level.tag ? { label: T(level.tag), color: TAGS[level.tag].color } : null);
    hudBox(cx + pr + 14 + bw / 2, cy, bw, bh, T("moves"), level.free ? "∞" : String(Math.max(0, left)), null, !level.free && left <= 3);
    // butonlar altta
    roundButton(G.btn.settings, "gear");
  }
  // Tanıtım yazıları (Sort Out'taki gibi tahtanın üstünde tek cümle)
  function tutorialKey() {
    if (finale || winPanel) return "";
    if (levelIdx === 0 && !progress.done[0]) return "tut1";
    if (levelIdx === 1 && !progress.done[1]) return "tut2";
    if (levelIdx === 2 && !progress.done[2]) return "tut3";
    if (levelIdx === 3 && !progress.done[3]) return "tut4";
    if (levelIdx === 5 && !progress.done[5] && !history.length) return "tutMoves";
    if (level.key && levelIdx === LEVELS.findIndex((l) => l.key) && !progress.done[levelIdx] && history.length < 4) return "intro_key";
    return "";
  }
  function drawTutorialText() {
    const key = tutorialKey();
    if (!key) return;
    ctx.font = `400 19px ${FONT}`;
    const lines = wrapLines(T(key), G.gw - 50);
    const y0 = G.areaTop - 14 - (lines.length - 1) * 12;
    lines.forEach((ln, k) => text(ln, G.gx + G.gw / 2, y0 + k * 24, 19, "#ffffff"));
    // İlk 4 bölümde el, dokunulacak sıradaki boruyu gösterir (13 Ara: emoji her telefonda çıkmıyordu, el kodla çizildi;
    // Potion Sort'taki gibi önce nereye dokunulacağı işaretlensin)
    if (key === "intro_key" && !finale && !overlay) { // anahtarın yerini göster
      const [kx, ky] = cellCenter(E.idx(state, state.key.x, state.key.y)), q = (time * 1.4) % 1;
      ctx.save(); ctx.strokeStyle = rgba(UI.goldLight, 0.9 * (1 - q)); ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(kx, ky, G.cell * (0.3 + 0.25 * q), 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }
    if (levelIdx <= 3 && !progress.done[levelIdx] && !finale && !overlay) {
      const i = nextTapCell();
      if (i >= 0) {
        const [cx, cy] = cellCenter(i);
        // atan halka: "buraya dokun" (13 Ara: el, palamut, ok ve kalın halka denendi; ince halkada kalındı)
        const q = (time * 1.4) % 1;
        ctx.save();
        ctx.strokeStyle = rgba(UI.goldLight, 0.9 * (1 - q)); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx, cy, G.cell * (0.25 + 0.25 * q), 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
    }
  }
  // Çözüm yolunda hâlâ döndürülmesi gereken ilk boru (yoksa -1). Durum değişince yeniden hesaplanır.
  let tapHint = { k: "", i: -1 };
  function nextTapCell() {
    const k = state.cells.map((c) => (c ? c.r : ".")).join("");
    if (tapHint.k === k) return tapHint.i;
    const rows = [];
    for (let y = 0; y < state.h; y++) {
      const r = [];
      for (let x = 0; x < state.w; x++) { const c = state.cells[y * state.w + x]; r.push(c ? c.t + c.r + (c.fixed ? "*" : "") : "."); }
      rows.push(r.join(" "));
    }
    const sol = E.solve({ grid: rows, start: state.start, end: state.end, key: state.key });
    const step = sol && sol.path.find((p) => p.taps > 0);
    tapHint = { k, i: step ? step.i : -1 };
    return tapHint.i;
  }
  // Dönme oku: hücrenin etrafında 3/4 daire, ucunda ok başı; yavaşça döner ve nabız gibi atar.
  function drawTurnArrow(x, y, r) {
    const a0 = time * 2.2, span = Math.PI * 1.45, pulse = 1 + Math.sin(time * 6) * 0.05;
    ctx.save();
    ctx.translate(x, y); ctx.scale(pulse, pulse);
    ctx.lineCap = "round";
    const lw = Math.max(4, r * 0.16);
    for (const [w, c] of [[lw + 5, "rgba(22,54,95,0.75)"], [lw, UI.gold], [lw * 0.35, "rgba(255,250,220,0.9)"]]) {
      ctx.strokeStyle = c; ctx.lineWidth = w;
      ctx.beginPath(); ctx.arc(0, 0, r, a0, a0 + span); ctx.stroke();
    }
    // ok başı (saat yönü)
    const ae = a0 + span, hx = Math.cos(ae) * r, hy = Math.sin(ae) * r, tx = -Math.sin(ae), ty = Math.cos(ae);
    const nx = Math.cos(ae), ny = Math.sin(ae), L = r * 0.42;
    ctx.fillStyle = UI.gold; ctx.strokeStyle = "rgba(22,54,95,0.85)"; ctx.lineWidth = 3; ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(hx + tx * L, hy + ty * L);
    ctx.lineTo(hx + nx * L * 0.62, hy + ny * L * 0.62);
    ctx.lineTo(hx - nx * L * 0.62, hy - ny * L * 0.62);
    ctx.closePath(); ctx.stroke(); ctx.fill();
    ctx.restore();
  }
  // Palamut (kullanılmıyor). (x, y) ortası, u boyu.
  function drawAcorn(x, y, u) {
    ctx.save();
    ctx.translate(x, y);
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, u * 0.9);
    glow.addColorStop(0, rgba(UI.goldLight, 0.85)); glow.addColorStop(0.5, rgba(UI.goldLight, 0.35)); glow.addColorStop(1, rgba(UI.goldLight, 0));
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(0, 0, u * 0.9, 0, Math.PI * 2); ctx.fill();
    ctx.shadowColor = "rgba(0,0,0,0.45)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3;
    ctx.strokeStyle = "#3a1f0c"; ctx.lineWidth = Math.max(2, u * 0.07); ctx.lineJoin = "round";
    // gövde (ucu aşağıda: boruyu gösterir)
    const g = ctx.createLinearGradient(-u * 0.35, 0, u * 0.35, 0);
    g.addColorStop(0, "#f2a64a"); g.addColorStop(0.5, "#c97424"); g.addColorStop(1, "#8a4513");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-u * 0.36, -u * 0.05);
    ctx.bezierCurveTo(-u * 0.38, u * 0.3, -u * 0.12, u * 0.5, 0, u * 0.56);
    ctx.bezierCurveTo(u * 0.12, u * 0.5, u * 0.38, u * 0.3, u * 0.36, -u * 0.05);
    ctx.closePath(); ctx.fill();
    ctx.shadowColor = "rgba(0,0,0,0)"; ctx.stroke();
    // şapka
    const cg = ctx.createLinearGradient(0, -u * 0.35, 0, 0);
    cg.addColorStop(0, "#9a6a3a"); cg.addColorStop(1, "#5e3a1a");
    ctx.fillStyle = cg;
    ctx.beginPath(); ctx.ellipse(0, -u * 0.08, u * 0.44, u * 0.22, 0, Math.PI, 0); ctx.lineTo(u * 0.44, -u * 0.02); ctx.quadraticCurveTo(0, u * 0.06, -u * 0.44, -u * 0.02); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(255,220,160,0.35)"; ctx.lineWidth = 1;
    for (const k of [-0.2, 0, 0.2]) { ctx.beginPath(); ctx.moveTo(u * k - u * 0.08, -u * 0.2); ctx.lineTo(u * k + u * 0.08, -u * 0.06); ctx.stroke(); }
    // sap
    ctx.strokeStyle = "#3a1f0c"; ctx.lineWidth = Math.max(2, u * 0.08); ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(0, -u * 0.28); ctx.quadraticCurveTo(u * 0.04, -u * 0.42, u * 0.12, -u * 0.46); ctx.stroke();
    // parlama
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.beginPath(); ctx.ellipse(-u * 0.16, u * 0.14, u * 0.06, u * 0.14, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  // İşaret eden el: (x, y) parmağın ucu, u boyut
  function drawPointer(x, y, u) {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(-0.25);
    ctx.shadowColor = "rgba(0,0,0,0.45)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
    ctx.fillStyle = "#fff4e2"; ctx.strokeStyle = UI.ink; ctx.lineWidth = Math.max(2, u * 0.07); ctx.lineJoin = "round";
    const fw = u * 0.28;
    ctx.beginPath();
    ctx.roundRect(-fw / 2, 0, fw, u * 0.78, fw / 2);
    ctx.roundRect(-fw / 2 - u * 0.06, u * 0.52, u * 0.78, u * 0.62, u * 0.2);
    ctx.fill();
    ctx.shadowColor = "rgba(0,0,0,0)";
    ctx.stroke(); ctx.fill();
    ctx.beginPath(); ctx.roundRect(-fw / 2, 0, fw, u * 0.78, fw / 2); ctx.stroke();
    ctx.strokeStyle = rgba(UI.ink, 0.45); ctx.lineWidth = Math.max(1.2, u * 0.04);
    for (const k of [1, 2]) { const xx = -fw / 2 + fw + k * u * 0.15; ctx.beginPath(); ctx.moveTo(xx, u * 0.58); ctx.lineTo(xx, u * 0.78); ctx.stroke(); }
    ctx.restore();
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
  function drawWinPanel() {
    const p = Math.min(1, winPanel.t / 0.35);
    ctx.fillStyle = `rgba(10,30,70,${0.45 * p})`; ctx.fillRect(0, 0, W, H);
    const w = Math.min(G.gw * 0.8, 340), h = 210;
    const cx = G.gx + G.gw / 2, cy = H * 0.42;
    const s = ease.back(p);
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
    const panel = (inset) => { ctx.beginPath(); ctx.roundRect(-w / 2 + inset, -h / 2 + inset, w - inset * 2, h - inset * 2, 28 - inset); };
    panel.box = { x: -w / 2, y: -h / 2, w, h };
    glossyShape(panel, "#4fa8f0", "#1c5bb0", 7, 0.14);
    // sevinen sincap pencerenin üstünde zıplıyor
    const hop = -Math.abs(Math.sin(winPanel.t * 5)) * 12;
    drawHeroAt(0, -h / 2 + 26 + hop, 170, "happy");
    text(T(levelIdx + 1 >= LEVELS.length ? "allDone" : hasChest() ? "found" : "levelDone"), 0, -h * 0.1, 27, "#ffffff");
    const rw = String(levelReward(level.tag)).length * 11 + 22;
    drawCoin(-rw / 2, -h * 0.1 + 32, 11);
    text("+" + levelReward(level.tag), 14 - rw / 2 + 4, -h * 0.1 + 33, 18, UI.goldLight, "left");
    const bw = w * 0.56, bh = 54, by = h * 0.28;
    const pulse = 1 + Math.sin(time * 4) * 0.03;
    ctx.save(); ctx.translate(0, by); ctx.scale(pulse, pulse);
    goldPill(0, 0, bw, bh, T(levelIdx + 1 < LEVELS.length ? "next" : "home"));
    ctx.restore();
    ctx.restore();
    winPanel.btn = { x: cx, y: cy + by * s, w: bw * s, h: bh * s };
  }

  function roundButton(b, icon, pressed) {
    glossyShape(circlePath(b.x, b.y, b.r), "#5ab4ff", "#1d63c4", Math.max(3, b.r * 0.16));
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.shadowColor = "rgba(20,0,40,0.6)"; ctx.shadowBlur = 3; ctx.shadowOffsetY = 1.5;
    ctx.strokeStyle = UI.cream; ctx.fillStyle = UI.cream; ctx.lineWidth = b.r * 0.15; ctx.lineCap = "round"; ctx.lineJoin = "round";
    const r = b.r;
    if (pressed) ctx.globalAlpha = 0.4;
    if (icon === "gear") {
      drawGear(0, 0, r * 0.52);
    } else if (icon === "home") {
      ctx.beginPath(); ctx.moveTo(-r * 0.48, -r * 0.02); ctx.lineTo(0, -r * 0.46); ctx.lineTo(r * 0.48, -r * 0.02); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(-r * 0.32, -r * 0.08, r * 0.64, r * 0.52, r * 0.06); ctx.fill();
    } else if (icon === "restart") {
      // daire şeklinde ok: kalın gövde + dolu ok ucu
      const R = r * 0.4, a0 = -Math.PI * 0.2, a1 = Math.PI * 1.35;
      ctx.lineWidth = r * 0.17; ctx.lineCap = "round";
      ctx.beginPath(); ctx.arc(0, r * 0.04, R, a0, a1); ctx.stroke();
      const ex = Math.cos(a0) * R, ey = Math.sin(a0) * R + r * 0.04, h = r * 0.3;
      ctx.save(); ctx.translate(ex, ey); ctx.rotate(a0 - Math.PI / 2 + 0.25);
      ctx.beginPath(); ctx.moveTo(0, -h * 0.9); ctx.lineTo(h * 0.85, h * 0.35); ctx.lineTo(-h * 0.85, h * 0.35); ctx.closePath(); ctx.fill();
      ctx.restore();
    } else if (icon === "undo") {
      // geri dönüş oku: sola bakan ok ucu, sağda kıvrılan gövde
      ctx.lineWidth = r * 0.17; ctx.lineCap = "round"; ctx.lineJoin = "round";
      const y0 = -r * 0.2, cx2 = r * 0.12, rr = r * 0.27;
      ctx.beginPath();
      ctx.moveTo(-r * 0.3, y0); ctx.lineTo(cx2, y0);
      ctx.arc(cx2, y0 + rr, rr, -Math.PI / 2, Math.PI / 2);
      ctx.lineTo(-r * 0.22, y0 + rr * 2);
      ctx.stroke();
      const h = r * 0.3;
      ctx.beginPath(); ctx.moveTo(-r * 0.58, y0); ctx.lineTo(-r * 0.26, y0 - h * 0.95); ctx.lineTo(-r * 0.26, y0 + h * 0.95); ctx.closePath(); ctx.fill();
    } else if (icon === "sound") {
      ctx.beginPath(); ctx.moveTo(-r * 0.45, -r * 0.16); ctx.lineTo(-r * 0.22, -r * 0.16); ctx.lineTo(r * 0.05, -r * 0.42); ctx.lineTo(r * 0.05, r * 0.42); ctx.lineTo(-r * 0.22, r * 0.16); ctx.lineTo(-r * 0.45, r * 0.16); ctx.closePath(); ctx.fill();
      if (Sound.muted) { ctx.beginPath(); ctx.moveTo(r * 0.22, -r * 0.2); ctx.lineTo(r * 0.55, r * 0.2); ctx.moveTo(r * 0.55, -r * 0.2); ctx.lineTo(r * 0.22, r * 0.2); ctx.stroke(); }
      else { ctx.beginPath(); ctx.arc(r * 0.08, 0, r * 0.3, -0.8, 0.8); ctx.stroke(); ctx.beginPath(); ctx.arc(r * 0.08, 0, r * 0.52, -0.8, 0.8); ctx.stroke(); }
    }
    ctx.restore();
  }

  // Yazı: yumuşak gölge + ince mürdüm kenar + yukarıdan aşağı renk geçişi (3D görsellerle uyumlu)
  function text(str, x, y, size, color, align, weight) {
    ctx.save();
    ctx.font = `${weight || 400} ${size}px ${FONT}`;
    ctx.textAlign = align || "center"; ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.shadowColor = "rgba(15,4,35,0.55)"; ctx.shadowBlur = size * 0.25; ctx.shadowOffsetY = size * 0.08;
    ctx.strokeStyle = "#1b3a66"; ctx.lineWidth = Math.max(2, size * 0.14); ctx.strokeText(str, x, y);
    ctx.shadowColor = "transparent";
    const g = ctx.createLinearGradient(0, y - size * 0.5, 0, y + size * 0.5);
    g.addColorStop(0, lighten(color, 0.45)); g.addColorStop(0.55, color); g.addColorStop(1, darken(color, 0.12));
    ctx.fillStyle = g; ctx.fillText(str, x, y);
    ctx.restore();
  }

  // Parlak, kabarık yüzey: altın çerçeve + renkli yüz + üstte cam parlaması
  function glossyShape(path, top, bottom, rimW, glossA = 0.55) {
    ctx.save();
    ctx.shadowColor = "rgba(10,3,30,0.5)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4;
    path(0); ctx.fillStyle = "#8a520c"; ctx.fill();
    ctx.restore();
    const bb = path.box;
    const rim = ctx.createLinearGradient(0, bb.y, 0, bb.y + bb.h);
    rim.addColorStop(0, "#FFF2B0"); rim.addColorStop(0.45, "#F2B735"); rim.addColorStop(1, "#9A5B0A");
    path(0); ctx.fillStyle = rim; ctx.fill();
    const face = ctx.createLinearGradient(0, bb.y + rimW, 0, bb.y + bb.h - rimW);
    face.addColorStop(0, top); face.addColorStop(1, bottom);
    path(rimW); ctx.fillStyle = face; ctx.fill();
    // alt iç gölge
    ctx.save(); path(rimW); ctx.clip();
    const sh = ctx.createLinearGradient(0, bb.y + bb.h * 0.55, 0, bb.y + bb.h);
    sh.addColorStop(0, "rgba(0,0,0,0)"); sh.addColorStop(1, "rgba(20,0,40,0.28)");
    ctx.fillStyle = sh; ctx.fillRect(bb.x, bb.y, bb.w, bb.h);
    // üst parlama
    const gl = ctx.createLinearGradient(0, bb.y + rimW, 0, bb.y + bb.h * 0.5);
    gl.addColorStop(0, `rgba(255,255,255,${glossA})`); gl.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gl;
    ctx.beginPath(); ctx.ellipse(bb.x + bb.w / 2, bb.y + rimW + bb.h * 0.12, bb.w * 0.42, bb.h * 0.22, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  function pillPath(x, y, w, h) {
    const f = (inset) => { ctx.beginPath(); ctx.roundRect(x - w / 2 + inset, y - h / 2 + inset, w - inset * 2, h - inset * 2, (h - inset * 2) / 2); };
    f.box = { x: x - w / 2, y: y - h / 2, w, h };
    return f;
  }
  function circlePath(x, y, r) {
    const f = (inset) => { ctx.beginPath(); ctx.arc(x, y, r - inset, 0, Math.PI * 2); };
    f.box = { x: x - r, y: y - r, w: r * 2, h: r * 2 };
    return f;
  }
  function goldPill(x, y, w, h, label, sub) {
    glossyShape(pillPath(x, y, w, h), "#FFE27A", "#EE9A1A", Math.max(3, h * 0.07));
    if (sub) { text(label, x, y - h * 0.09, h * 0.42, "#ffffff"); text(sub, x, y + h * 0.27, h * 0.19, "#fff3d6"); }
    else text(label, x, y + 1, h * 0.46, "#ffffff");
  }

  const TAGS = { hard: { color: "#FF6B6B" }, veryhard: { color: "#C77DFF" } };

  // ---------- Dokunma alanları (ana ekran ve pencereler) ----------
  // Çizerken kaydedilir; o anki dönüşümden ekran koordinatına çevrilir.
  let hits = [];
  function addHit(x, y, w, h, fn) { // (x, y) merkez
    const m = ctx.getTransform();
    const sx = (m.a * x + m.c * y + m.e) / DPR, sy = (m.b * x + m.d * y + m.f) / DPR;
    hits.push({ x: sx, y: sy, w: (w * m.a) / DPR, h: (h * m.d) / DPR, fn });
  }
  let toast = null;
  function showToast(msg) { toast = { msg, t: 0 }; }
  function drawToast(dt) {
    if (!toast) return;
    toast.t += dt;
    if (toast.t > 2) { toast = null; return; }
    const a = Math.min(1, toast.t / 0.15, (2 - toast.t) / 0.3);
    ctx.save(); ctx.globalAlpha = a;
    ctx.font = `400 17px ${FONT}`;
    // uzun mesaj ekrana sığsın diye satırlara bölünür
    const lines = wrapLines(toast.msg, Math.min(W, G.gw) - 80);
    const w = Math.max(...lines.map((l) => ctx.measureText(l).width)) + 44, h = 22 + lines.length * 22, x = W / 2, y = H * 0.62 - (1 - a) * 10;
    ctx.fillStyle = "rgba(15,45,95,0.92)"; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, h / 2); ctx.fill();
    ctx.strokeStyle = UI.gold; ctx.lineWidth = 2; ctx.stroke();
    lines.forEach((l, k) => text(l, x, y + 1 + (k - (lines.length - 1) / 2) * 22, 17, UI.cream));
    ctx.restore();
  }

  // ---------- Küçük çizimler ----------
  function drawGear(x, y, r) {
    ctx.save(); ctx.translate(x, y); ctx.beginPath();
    for (let k = 0; k < 8; k++) {
      const a0 = (k / 8) * Math.PI * 2;
      ctx.arc(0, 0, r, a0 - 0.2, a0 + 0.2); ctx.arc(0, 0, r * 0.74, a0 + 0.36, a0 + Math.PI / 4 - 0.36);
    }
    ctx.closePath(); ctx.fill();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath(); ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  function drawHeart(x, y, r) {
    ctx.save(); ctx.translate(x, y);
    const g = ctx.createLinearGradient(0, -r, 0, r); g.addColorStop(0, "#FF7A8F"); g.addColorStop(1, "#C21E3A");
    ctx.beginPath(); ctx.moveTo(0, r * 0.85);
    ctx.bezierCurveTo(-r * 1.25, -r * 0.05, -r * 0.6, -r * 1.05, 0, -r * 0.4);
    ctx.bezierCurveTo(r * 0.6, -r * 1.05, r * 1.25, -r * 0.05, 0, r * 0.85);
    ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = "#6e0f22"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.6)"; ctx.beginPath(); ctx.ellipse(-r * 0.4, -r * 0.35, r * 0.2, r * 0.13, -0.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  function drawCoin(x, y, r) {
    ctx.save(); ctx.translate(x, y);
    const g = ctx.createLinearGradient(0, -r, 0, r); g.addColorStop(0, "#FFF2A8"); g.addColorStop(0.5, "#F5BE2E"); g.addColorStop(1, "#B9780C");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#8a520c"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.55)"; ctx.lineWidth = r * 0.12; ctx.beginPath(); ctx.arc(0, 0, r * 0.68, 0, Math.PI * 2); ctx.stroke();
    drawStar(0, 0, r * 0.42, "#FFF6CF", 0);
    ctx.restore();
  }
  // Avatar: büyücünün yüzü, altın çerçeveli daire
  function drawAvatar(x, y, r, mood) {
    glossyShape(circlePath(x, y, r), "#5ab4ff", "#1d63c4", Math.max(3, r * 0.12), 0.25);
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r * 0.86, 0, Math.PI * 2); ctx.clip();
    const por = mood === "happy" ? ART.portrait_happy : mood === "sad" ? ART.portrait_sad : ART.portrait;
    const img = ART.hero;
    if (por) {
      const bg = ctx.createRadialGradient(x, y - r * 0.3, 0, x, y, r); bg.addColorStop(0, "#8fd0ff"); bg.addColorStop(1, "#2f7fd0");
      ctx.fillStyle = bg; ctx.fillRect(x - r, y - r, r * 2, r * 2);
      ctx.drawImage(por, x - r * 0.95, y - r * 0.92, r * 1.9, r * 1.9);
    } else if (img) {
      const sw = img.width * 0.5, sx = img.width * 0.07, sy = img.height * 0.06; // sincabın yüzü
      ctx.drawImage(img, sx, sy, sw, sw, x - r * 0.95, y - r * 0.9, r * 1.9, r * 1.9);
    } else {
      ctx.fillStyle = "#a8e2ff"; ctx.fillRect(x - r, y - r, r * 2, r * 2);
      drawHeroAt(x, y + r * 1.25, r * 2.4, "idle");
    }
    ctx.restore();
  }
  // Gösterge hapı (Cropi'deki gibi): koyu zemin + soldan taşan ikon + değer + artı rozeti
  function statPill(x, y, icon, value, onPlus) {
    const w = 76, h = 30;
    ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.beginPath(); ctx.roundRect(x + 2, y - h / 2 + 3, w, h, h / 2); ctx.fill();
    ctx.fillStyle = "#b8790f"; ctx.beginPath(); ctx.roundRect(x - 2, y - h / 2 - 2, w + 4, h + 4, h / 2 + 2); ctx.fill();
    const g = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2); g.addColorStop(0, "#1d4d8a"); g.addColorStop(1, "#123766");
    ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x, y - h / 2, w, h, h / 2); ctx.fill();
    text(String(value), x + w / 2 + 8, y + 1, 16, "#ffffff");
    if (icon === "coin") drawCoin(x + 2, y, 17); else drawHeart(x + 2, y + 1, 16);
    if (onPlus) {
      const px = x + w - 2, py = y + 13;
      glossyShape(circlePath(px, py, 10), "#ffb347", "#e0701a", 2, 0.4);
      ctx.fillStyle = "#fff"; ctx.fillRect(px - 5, py - 1.6, 10, 3.2); ctx.fillRect(px - 1.6, py - 5, 3.2, 10);
      addHit(px, py, 30, 30, onPlus);
    }
    addHit(x + w / 2, y, w + 20, h + 10, onPlus || (() => {}));
  }

  // ---------- Ana ekran: üst bar + büyücü + Oyna ----------
  // ---------- Ana ekran alt barı (Cropi'deki gibi): Market | Ana Ekran | Lig ----------
  const NAV_H = 72, LEAGUE_LEVEL = 21;
  const P = (fn, x, y, w, h) => ((fn.box = { x, y, w, h }), fn);
  function navIcon(kind, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s / 60, s / 60);
    if (kind === "home") { // ev: kırmızı çatı, krem duvar, ahşap kapı
      glossyShape(P((i) => { ctx.beginPath(); ctx.roundRect(-20 + i, -6 + i, 40 - i * 2, 30 - i * 2, 4); }, -20, -6, 40, 30), "#fff3d6", "#e8c890", 3, 0.2);
      glossyShape(P((i) => { ctx.beginPath(); ctx.moveTo(-28 + i * 1.5, -2 - i * 0.3); ctx.lineTo(0, -28 + i * 1.5); ctx.lineTo(28 - i * 1.5, -2 - i * 0.3); ctx.closePath(); }, -28, -28, 56, 28), "#ff7a5c", "#c8261b", 3, 0.35);
      glossyShape(P((i) => { ctx.beginPath(); ctx.roundRect(-7 + i, 6 + i, 14 - i * 2, 18 - i * 2, [7, 7, 1, 1]); }, -7, 6, 14, 18), "#b9773a", "#7a4519", 2, 0.2);
    } else if (kind === "market") { // dükkan: çizgili tente + altın yığını
      glossyShape(P((i) => { ctx.beginPath(); ctx.roundRect(-22 + i, -4 + i, 44 - i * 2, 28 - i * 2, 4); }, -22, -4, 44, 28), "#fff3d6", "#e8c890", 3, 0.2);
      for (let k = 0; k < 4; k++) glossyShape(P((i) => { ctx.beginPath(); ctx.roundRect(-26 + k * 13 + i, -22 + i, 13 - i * 2, 18 - i * 2, [2, 2, 7, 7]); }, -26 + k * 13, -22, 13, 18), k % 2 ? "#ffffff" : "#ff7a5c", k % 2 ? "#ddd" : "#c8261b", 2, 0.3);
      drawCoin(-7, 12, 9); drawCoin(8, 12, 9); drawCoin(0, 4, 9);
    } else { // lig: altın kupa
      glossyShape(P((i) => { ctx.beginPath(); ctx.moveTo(-20 + i, -24 + i); ctx.lineTo(20 - i, -24 + i); ctx.quadraticCurveTo(20 - i, 4 - i, 0, 8 - i); ctx.quadraticCurveTo(-20 + i, 4 - i, -20 + i, -24 + i); ctx.closePath(); }, -20, -24, 40, 32), "#FFE27A", "#E89B1C", 3, 0.4);
      ctx.strokeStyle = "#E89B1C"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(-20, -14, 8, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
      ctx.beginPath(); ctx.arc(20, -14, 8, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
      glossyShape(P((i) => { ctx.beginPath(); ctx.roundRect(-4 + i, 6 + i, 8 - i * 2, 10 - i * 2, 2); }, -4, 6, 8, 10), "#FFE27A", "#E89B1C", 2, 0.3);
      glossyShape(P((i) => { ctx.beginPath(); ctx.roundRect(-14 + i, 15 + i, 28 - i * 2, 9 - i * 2, 3); }, -14, 15, 28, 9), "#b9773a", "#7a4519", 2, 0.2);
    }
    ctx.restore();
  }
  function drawBottomNav() {
    const h = NAV_H + SAFE.b, y0 = H - h;
    const g = ctx.createLinearGradient(0, y0, 0, H); g.addColorStop(0, "#2a6fc4"); g.addColorStop(1, "#14427e");
    ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.fillRect(0, y0 - 6, W, 6);
    ctx.fillStyle = g; ctx.fillRect(0, y0, W, h);
    ctx.fillStyle = "#f3cf6a"; ctx.fillRect(0, y0, W, 4);
    const segW = G.gw / 3, cx = G.gx + G.gw / 2;
    ctx.fillStyle = "rgba(90,170,255,0.55)"; ctx.fillRect(cx - segW / 2, y0 + 4, segW, h - 4);
    ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(cx - segW / 2 - 1, y0 + 4, 2, h - 4); ctx.fillRect(cx + segW / 2 - 1, y0 + 4, 2, h - 4);
    const leagueOpen = (progress.current || 0) >= LEAGUE_LEVEL - 1;
    const tabs = [
      { kind: "market", x: cx - segW, fn: () => openShop() },
      { kind: "home", x: cx, active: true },
      { kind: "league", x: cx + segW, fn: () => { Sound.click(); showToast(leagueOpen ? T("comingSoon") : T("leagueLocked", LEAGUE_LEVEL)); } },
    ];
    tabs.forEach((t) => {
      const iy = t.active ? y0 + 4 : y0 + NAV_H / 2, sz = t.active ? 64 : 46;
      navIcon(t.kind, t.x, iy + (t.active ? Math.sin(time * 2) * 2 : 0), sz);
      if (t.active) text(T("navHome"), t.x, y0 + NAV_H - 16, 16, "#ffffff");
      if (t.kind === "league" && !leagueOpen) { // kilit rozeti
        const lx = t.x + 18, ly = iy + 12;
        glossyShape(circlePath(lx, ly, 11), "#6b4a2a", "#3f230d", 2, 0.2);
        ctx.fillStyle = "#e8dcc8"; ctx.fillRect(lx - 5, ly - 1, 10, 7);
        ctx.strokeStyle = "#e8dcc8"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(lx, ly - 2, 3.5, Math.PI, 0); ctx.stroke();
      }
      if (t.fn) addHit(t.x, y0 + NAV_H / 2, segW, NAV_H, t.fn);
    });
  }
  function playBtn() {
    const w = Math.min(G.gw * 0.62, 260), h = 78;
    return { x: G.gx + G.gw / 2, y: Math.min(G.top + (H - G.top) * 0.8, H - SAFE.b - NAV_H - 62), w, h };
  }
  function drawHome(dt) {
    homeT += dt;
    drawBackground(true);
    const vg = ctx.createLinearGradient(0, 0, 0, H);
    vg.addColorStop(0, "rgba(8,6,28,0.55)"); vg.addColorStop(0.22, "rgba(8,6,28,0)"); vg.addColorStop(0.65, "rgba(8,6,28,0)"); vg.addColorStop(1, "rgba(8,6,28,0.6)");
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
    const cx = G.gx + G.gw / 2;
    const pop = ease.back(clamp(homeT / 0.6, 0, 1));
    // Ana ekranda karakter yok (Royal Match'teki gibi, 11 Ara). Sincap oyunda üstten izliyor ve giriş ekranında koşuyor.
    // Gizli bölüm listesi (değerlendirenler için, 14 Ara): arka plandaki tapınağa dokununca açılır.
    // Tapınağın yeri görsele göre hesaplanır (görsel ekranı kaplayacak şekilde ölçeklendiği için her telefonda aynı yer).
    const hbg = ART.background_home;
    if (hbg) {
      const sc = Math.max(W / hbg.width, H / hbg.height), ox = (W - hbg.width * sc) / 2, oy = (H - hbg.height * sc) / 2;
      const tx0 = ox + hbg.width * 0.3 * sc, tx1 = ox + hbg.width * 0.7 * sc, ty0 = oy + hbg.height * 0.08 * sc, ty1 = oy + hbg.height * 0.36 * sc;
      addHit((tx0 + tx1) / 2, (ty0 + ty1) / 2, tx1 - tx0, ty1 - ty0, () => { buzz(30); Sound.click(); overlay = { kind: "levels", t: 0, scroll: 0 }; });
    }
    const b = playBtn();
    // üst bar: avatar, altın, can, ayarlar
    const y = G.top + 34;
    drawAvatar(G.gx + 36, y, 28);
    // profil resmi: basılı tutmak da gizli bölüm listesini açar (değerlendirenler için)
    G.homeWiz = { x: G.gx + 36, y, w: 64, h: 64 };
    addHit(G.gx + 36, y, 64, 64, () => {});
    statPill(G.gx + 82, y, "coin", progress.coins || 0, openShop);
    const lv = livesTick();
    statPill(G.gx + 182, y, "heart", livesInfinite() ? "∞" : lv, () => { Sound.click(); showToast(lv >= LIVES_MAX ? T("lives") : T("nextLife", minsToNextLife())); });
    roundButton({ x: G.gx + G.gw - 32, y, r: 23 }, "gear");
    addHit(G.gx + G.gw - 32, y, 56, 56, () => { Sound.click(); openOverlay("settings"); });
    drawBottomNav();
    if (welcomeActive()) {
      const bx = G.gx + 44, by = G.top + 118;
      const bob = Math.sin(time * 3) * 3;
      glossyShape(circlePath(bx, by + bob, 32), "#ff7a5c", "#c8261b", 4, 0.45);
      coinPile(bx - 2, by + bob + 6, 2);
      ctx.save(); ctx.translate(bx + 18, by + bob - 18); ctx.rotate(0.25);
      glossyShape(pillPath(0, 0, 40, 20), "#FFE27A", "#EE9A1A", 2, 0.4); text("x5", 0, 1, 13, "#ffffff"); ctx.restore();
      ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.beginPath(); ctx.roundRect(bx - 40, by + 34, 80, 22, 11); ctx.fill();
      text(welcomeLeft(), bx, by + 45, 13, "#ffffff");
      addHit(bx, by + 8, 84, 100, () => { Sound.click(); openOverlay("welcome"); });
      if (!progress.welcome.shown && homeT > 0.8 && !overlay) { progress.welcome.shown = true; save(); openOverlay("welcome"); }
    }
    const done = progress.current >= LEVELS.length;
    if (done) {
      text(T("allDone"), cx, b.y - 14, 24, UI.goldLight);
      text(T("comingSoon"), cx, b.y + 20, 17, UI.cream);
      return;
    }
    const s = pop * (1 + Math.sin(time * 3) * 0.03);
    ctx.save(); ctx.translate(b.x, b.y); ctx.scale(s, s);
    goldPill(0, 0, b.w, b.h, T("play"), T("level", progress.current + 1));
    addHit(0, 0, b.w + 20, b.h + 20, () => {
      if (livesTick() <= 0) { Sound.nope(); showToast(T("noLives", minsToNextLife())); return; }
      Sound.click(); startLevel(progress.current);
    });
    ctx.restore();
  }

  // ---------- Pencereler: ayarlar (tam sayfa / oyun içi), profil, silme onayı ----------
  let overlay = null; // { kind, t }
  function openOverlay(kind) { overlay = { kind, t: 0 }; }
  function closeOverlay() { Sound.click(); overlay = overlay && overlay.back ? Object.assign(overlay.back, { t: 1 }) : null; }
  function openShop() { Sound.click(); overlay = { kind: "shop", t: 0, back: overlay }; }

  // Cropi'deki sayfa iskeleti: koyu zemin, altın şeritli başlık çubuğu, başlık, kırmızı ✕.
  // İçerik 480 birim genişlikte tasarlandı, ekrana ölçeklenir.
  function pageFrame(title) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#5cb8f5"); g.addColorStop(1, "#2a78c8");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "rgba(255,255,255,0.025)";
    for (let x = G.gx + 24; x < G.gx + G.gw; x += 48) ctx.fillRect(x, 0, 2, H);
    const barH = G.top + 64;
    const bg = ctx.createLinearGradient(0, 0, 0, barH);
    bg.addColorStop(0, "#ffa94d"); bg.addColorStop(1, "#e2701c");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, barH);
    ctx.fillStyle = "#F2B735"; ctx.fillRect(0, barH - 4, W, 4);
    ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.fillRect(0, barH, W, 6);
    text(title, G.gx + G.gw / 2, G.top + 32, 30, UI.goldLight);
    closeButton(G.gx + G.gw - 32, G.top + 32, 20);
    return barH;
  }
  function closeButton(x, y, r) {
    glossyShape(circlePath(x, y, r), "#ff6b6b", "#b3202e", Math.max(2, r * 0.14), 0.45);
    ctx.save(); ctx.strokeStyle = "#fff"; ctx.lineWidth = r * 0.22; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x - r * 0.35, y - r * 0.35); ctx.lineTo(x + r * 0.35, y + r * 0.35); ctx.moveTo(x + r * 0.35, y - r * 0.35); ctx.lineTo(x - r * 0.35, y + r * 0.35); ctx.stroke();
    ctx.restore();
    addHit(x, y, r * 2 + 16, r * 2 + 16, closeOverlay);
  }
  function section(y, h, w) {
    w = w || 432;
    ctx.fillStyle = "rgba(10,45,100,0.35)"; ctx.beginPath(); ctx.roundRect(-w / 2, y, w, h, 18); ctx.fill();
    ctx.strokeStyle = "rgba(242,183,53,0.55)"; ctx.lineWidth = 2; ctx.stroke();
  }
  const BTN = { purple: ["#ffad4f", "#e0681a"], blue: ["#4fa3ff", "#1f5fc4"], red: ["#ff6b6b", "#b3202e"], gold: ["#FFE27A", "#EE9A1A"] };
  function uiButton(x, y, w, h, label, color, fn, size) {
    const c = BTN[color];
    glossyShape(pillPath(x, y, w, h), c[0], c[1], Math.max(3, h * 0.07), 0.4);
    text(label, x, y + 1, size || Math.min(20, h * 0.36), "#ffffff");
    addHit(x, y, w, h, fn);
  }
  // Anahtar: üstte etiket, altında AÇIK/KAPALI düğmesi
  function toggle(x, y, key, label) {
    const on = key === "sound" ? !Sound.muted : !!settings[key];
    text(label, x, y - 26, 16, UI.cream);
    const w = 92, h = 36;
    glossyShape(pillPath(x, y, w, h), on ? "#FFE27A" : "#9ab3cf", on ? "#E89B1C" : "#5a7594", 3, 0.35);
    const kx = on ? x + w / 2 - h / 2 : x - w / 2 + h / 2;
    ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.arc(kx, y + 2, h / 2 - 4, 0, Math.PI * 2); ctx.fill();
    const kg = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2); kg.addColorStop(0, "#fffaf0"); kg.addColorStop(1, "#d9cbb0");
    ctx.fillStyle = kg; ctx.beginPath(); ctx.arc(kx, y, h / 2 - 5, 0, Math.PI * 2); ctx.fill();
    text(T(on ? "on" : "off"), on ? x - 12 : x + 12, y + 1, 13, "#ffffff");
    addHit(x, y, w + 10, h + 10, () => {
      if (key === "sound") Sound.toggle(); else { settings[key] = !settings[key]; saveSettings(); }
      if (key === "music") Music.update();
      if (key === "vibration" && settings.vibration) buzz(20);
      Sound.click();
    });
  }
  function toggles(y, w) { // 178 birim yüksekliğinde bölüm
    section(y, 178, w);
    toggle(-130, y + 62, "music", T("music"));
    toggle(0, y + 62, "sound", T("sound"));
    toggle(130, y + 62, "vibration", T("vibration"));
    toggle(0, y + 140, "notifications", T("notifications"));
  }
  function designScale() { return Math.min(1, G.gw / 480, (H - G.top - 70) / 760); }

  function drawSettingsPage() {
    const barH = pageFrame(T("settings"));
    const k = designScale();
    ctx.save(); ctx.translate(G.gx + G.gw / 2, barH); ctx.scale(k, k);
    let y = 24;
    toggles(y); y += 178 + 24;
    uiButton(0, y + 29, 396, 58, T("support"), "purple", () => { Sound.click(); showToast(T("soon")); }); y += 58 + 16;
    uiButton(0, y + 29, 396, 58, T("restore"), "purple", () => { Sound.click(); showToast(T("soon")); }); y += 58 + 24;
    section(y, 150);
    const hw = (396 - 52) / 2 + 26;
    uiButton(-hw / 2 - 6, y + 40, hw, 52, T("changeName"), "purple", changeName, 17);
    uiButton(hw / 2 + 6, y + 40, hw, 52, T("privacy"), "purple", () => { Sound.click(); showToast(T("soon")); }, 17);
    uiButton(0, y + 108, 400, 52, T("language"), "blue", () => {
      Sound.click(); lang = lang === "tr" ? "en" : "tr"; settings.lang = lang; saveSettings();
    });
    y += 150 + 22;
    uiButton(0, y + 29, 396, 58, T("deleteProgress"), "red", () => { Sound.click(); overlay = { kind: "delete", t: 0, back: "settings" }; });
    y += 58 + 30;
    drawAvatar(0, y + 40, 40);
    text("v0.1", 0, y + 96, 13, "#e3f2ff");
    ctx.restore();
  }
  function changeName() {
    Sound.click();
    const n = window.prompt(T("namePrompt"), settings.name || T("defaultName"));
    if (n != null && n.trim()) { settings.name = n.trim().slice(0, 16); saveSettings(); }
  }
  function drawProfilePage() {
    const barH = pageFrame(T("profile"));
    const k = designScale();
    ctx.save(); ctx.translate(G.gx + G.gw / 2, barH); ctx.scale(k, k);
    let y = 24;
    section(y, 150);
    drawAvatar(-140, y + 75, 52);
    ctx.save(); ctx.textAlign = "left";
    text(settings.name || T("defaultName"), -70, y + 55, 28, "#ffffff", "left");
    ctx.restore();
    uiButton(10, y + 105, 150, 44, T("changeName"), "purple", changeName, 15);
    y += 150 + 24;
    section(y, 170);
    const done = Object.keys(progress.done).length;
    const stat = (x, label, value, icon) => {
      text(label, x, y + 40, 17, UI.cream);
      if (!icon) { text(String(value), x, y + 100, 40, UI.goldLight); return; }
      // Altın simgesi + sayı birlikte ortalanır; sayı uzadıkça simge sola kayar, üst üste binmez.
      ctx.font = `400 40px ${FONT}`;
      const tw = ctx.measureText(String(value)).width, r = 18, gap = 8, total = r * 2 + gap + tw;
      drawCoin(x - total / 2 + r, y + 100, r);
      text(String(value), x - total / 2 + r * 2 + gap + tw / 2, y + 100, 40, UI.goldLight);
    };
    stat(-105, T("levelsDone"), done);
    stat(105, T("coins"), progress.coins || 0, true);
    ctx.restore();
  }
  // Oyun içi küçük pencere (oyunu durdurur): anahtarlar + Ana Ekran
  function drawSettingsPopup() {
    ctx.fillStyle = "rgba(8,4,24,0.6)"; ctx.fillRect(0, 0, W, H);
    addHit(W / 2, H / 2, W * 2, H * 2, () => {}); // arkaya dokunulmasın
    const k = designScale(), pw = 430, ph = 380;
    const p = ease.back(Math.min(1, overlay.t / 0.3));
    ctx.save(); ctx.translate(G.gx + G.gw / 2, H * 0.46); ctx.scale(k * p, k * p);
    const panel = (inset) => { ctx.beginPath(); ctx.roundRect(-pw / 2 + inset, -ph / 2 + inset, pw - inset * 2, ph - inset * 2, 28 - inset); };
    panel.box = { x: -pw / 2, y: -ph / 2, w: pw, h: ph };
    glossyShape(panel, "#4fa8f0", "#1c5bb0", 7, 0.12);
    text(T("settings"), 0, -ph / 2 + 40, 30, UI.goldLight);
    ctx.restore();
    ctx.save(); ctx.translate(G.gx + G.gw / 2, H * 0.46); ctx.scale(k * p, k * p);
    closeButton(pw / 2 - 10, -ph / 2 + 10, 18);
    toggles(-ph / 2 + 74, 400);
    uiButton(0, ph / 2 - 56, 300, 58, T("homeBtn"), "gold", leaveLevel);
    ctx.restore();
  }
  // Bölümden çıkmak vazgeçmek demek (Royal Match'teki gibi): hamle yapıldıysa 1 can gider, önce sorulur.
  // Hiç hamle yapılmadıysa ya da bölüm bittiyse can gitmez.
  function leaveLevel() {
    Sound.click();
    if (screen === "game" && !finale && !winPanel && history.length > 0) { overlay = { kind: "quit", t: 0 }; return; }
    overlay = null; goHome();
  }
  function drawQuitDialog() {
    ctx.fillStyle = "rgba(8,4,24,0.7)"; ctx.fillRect(0, 0, W, H);
    addHit(W / 2, H / 2, W * 2, H * 2, () => {});
    const k = designScale(), pw = 420, ph = 300;
    const p = ease.back(Math.min(1, overlay.t / 0.3));
    ctx.save(); ctx.translate(G.gx + G.gw / 2, H * 0.45); ctx.scale(k * p, k * p);
    const panel = (inset) => { ctx.beginPath(); ctx.roundRect(-pw / 2 + inset, -ph / 2 + inset, pw - inset * 2, ph - inset * 2, 28 - inset); };
    panel.box = { x: -pw / 2, y: -ph / 2, w: pw, h: ph };
    glossyShape(panel, "#4fa8f0", "#1c5bb0", 7, 0.12);
    drawAvatar(0, -ph / 2 + 4, 46, "sad");
    text(T("quitTitle"), 0, -ph / 2 + 78, 28, "#ffffff");
    ctx.font = `400 17px ${FONT}`;
    wrapLines(T("quitBody"), pw - 60).forEach((ln, i) => text(ln, 0, -ph / 2 + 118 + i * 24, 17, UI.cream));
    drawHeart(0, ph / 2 - 120, 18); text("-1", 30, ph / 2 - 120, 20, "#ff8a8a");
    uiButton(-100, ph / 2 - 52, 170, 56, T("keepPlaying"), "blue", () => { Sound.click(); overlay = null; });
    uiButton(100, ph / 2 - 52, 170, 56, T("quitBtn"), "red", () => { Sound.click(); loseLife(); overlay = null; goHome(); });
    ctx.restore();
  }
  function drawDeleteDialog() {
    ctx.fillStyle = "rgba(8,4,24,0.7)"; ctx.fillRect(0, 0, W, H);
    addHit(W / 2, H / 2, W * 2, H * 2, () => {});
    const k = designScale(), pw = 420, ph = 280;
    const p = ease.back(Math.min(1, overlay.t / 0.3));
    ctx.save(); ctx.translate(G.gx + G.gw / 2, H * 0.45); ctx.scale(k * p, k * p);
    const panel = (inset) => { ctx.beginPath(); ctx.roundRect(-pw / 2 + inset, -ph / 2 + inset, pw - inset * 2, ph - inset * 2, 28 - inset); };
    panel.box = { x: -pw / 2, y: -ph / 2, w: pw, h: ph };
    glossyShape(panel, "#4fa8f0", "#1c5bb0", 7, 0.12);
    text(T("sureTitle"), 0, -ph / 2 + 48, 30, "#ff8a8a");
    ctx.font = `400 18px ${FONT}`;
    wrapLines(T("sureBody"), pw - 60).forEach((ln, i) => text(ln, 0, -12 + i * 24, 18, UI.cream));
    uiButton(-100, ph / 2 - 52, 170, 56, T("cancel"), "blue", () => { Sound.click(); overlay = { kind: "settings", t: 1 }; });
    uiButton(100, ph / 2 - 52, 170, 56, T("delete"), "red", () => {
      Sound.click();
      progress = { done: {}, current: 0, coins: 0 }; save();
      settings.name = ""; saveSettings();
      overlay = null; goHome(); startLevel(0); screen = "home";
    });
    ctx.restore();
  }
  // Cropi'deki tıkanma penceresi: üstte maskot rozeti, başlık, açıklama, altınla devam, vazgeç (-1 can)
  function drawStuckPopup() {
    ctx.fillStyle = "rgba(8,4,24,0.65)"; ctx.fillRect(0, 0, W, H);
    addHit(W / 2, H / 2, W * 2, H * 2, () => {});
    const k = designScale(), pw = 380, ph = 310;
    const p = ease.back(Math.min(1, overlay.t / 0.3));
    const shake = overlay.shakeT > 0 ? Math.sin(overlay.shakeT * 60) * 8 * overlay.shakeT : 0;
    if (overlay.shakeT > 0) overlay.shakeT = Math.max(0, overlay.shakeT - 1 / 60);
    ctx.save(); ctx.translate(G.gx + G.gw / 2 + shake, H * 0.48); ctx.scale(k * p, k * p);
    const panel = (inset) => { ctx.beginPath(); ctx.roundRect(-pw / 2 + inset, -ph / 2 + inset, pw - inset * 2, ph - inset * 2, 28 - inset); };
    panel.box = { x: -pw / 2, y: -ph / 2, w: pw, h: ph };
    glossyShape(panel, "#4fa8f0", "#1c5bb0", 7, 0.12);
    drawAvatar(0, -ph / 2 + 4, 50, "sad");
    text(T("stuckTitle"), 0, -ph / 2 + 82, 30, "#ffffff");
    text(T("stuckBody"), 0, -ph / 2 + 120, 16, "#f3e3ff");
    const price = STUCK_PRICES[Math.min(stuckCount, STUCK_PRICES.length - 1)];
    const by = -ph / 2 + 186, bw = pw - 56;
    glossyShape(pillPath(0, by, bw, 54), "#4fa3ff", "#1f5fc4", 4, 0.4);
    const label = T("continueGold", price);
    ctx.font = `400 18px ${FONT}`;
    const tw = ctx.measureText(label).width, total = 24 + 6 + tw;
    drawCoin(-total / 2 + 12, by, 12);
    text(label, -total / 2 + 30 + tw / 2, by + 1, 18, "#ffffff");
    addHit(0, by, bw, 54, () => {
      if ((progress.coins || 0) < price) { openShop(); return; } // altın yetmiyorsa altın penceresi
      Sound.click();
      progress.coins -= price; save();
      stuckCount++;
      overlay = null;
      extraMoves += 5;
      showToast(T("extraMoves"));
    });
    const gy = -ph / 2 + 252;
    // Vazgeç: kısa yazı + "-1 ♥" (13 Ara: "kalan can" yazısı uzundu)
    uiButton(0, gy, bw, 46, "", "red", () => {
      Sound.click();
      loseLife();
      overlay = null;
      if (livesTick() > 0) startLevel(levelIdx);
      else { goHome(); showToast(T("noLives", minsToNextLife())); }
    }, 16);
    text(T("giveUp"), -22, gy + 1, 18, "#ffffff");
    text("-1", 34, gy + 1, 17, "#ffffff");
    drawHeart(58, gy + 2, 12);
    ctx.restore();
  }
  // Altın penceresi (Cropi'deki satın alma penceresi gibi): başlık, ✕, altın paketleri satır satır
  function drawWelcomePopup() {
    ctx.fillStyle = "rgba(8,4,24,0.65)"; ctx.fillRect(0, 0, W, H);
    addHit(W / 2, H / 2, W * 2, H * 2, () => {});
    if (!welcomeActive()) { overlay = null; return; }
    const k = designScale(), pw = 380, ph = 380;
    const p = ease.back(Math.min(1, overlay.t / 0.3));
    ctx.save(); ctx.translate(G.gx + G.gw / 2, H * 0.47); ctx.scale(k * p, k * p);
    const panel = (inset) => { ctx.beginPath(); ctx.roundRect(-pw / 2 + inset, -ph / 2 + inset, pw - inset * 2, ph - inset * 2, 28 - inset); };
    panel.box = { x: -pw / 2, y: -ph / 2, w: pw, h: ph };
    glossyShape(panel, "#4fa8f0", "#1c5bb0", 7, 0.12);
    // kırmızı başlık şeridi
    glossyShape(pillPath(0, -ph / 2 + 8, pw - 40, 58), "#ff6b5c", "#c8261b", 4, 0.4);
    text(T("welcomeTitle"), 0, -ph / 2 + 9, 28, "#ffffff");
    closeButton(pw / 2 - 8, -ph / 2 + 4, 18);
    // içerik: altın + sınırsız can
    const iy = -ph / 2 + 120;
    ctx.fillStyle = "rgba(255,255,255,0.12)"; ctx.beginPath(); ctx.roundRect(-pw / 2 + 24, iy - 52, pw - 48, 104, 18); ctx.fill();
    coinPile(-80, iy - 6, 4);
    text(WELCOME.coins.toLocaleString(lang === "tr" ? "tr-TR" : "en-US"), -80, iy + 34, 22, "#ffffff");
    drawHeart(80, iy - 8, 26);
    text("∞", 80, iy - 8, 20, "#ffffff");
    text(T("welcomeLives"), 80, iy + 34, 22, "#ffffff");
    text("+", 0, iy - 4, 30, UI.goldLight);
    // değer rozeti ve süre
    ctx.save(); ctx.translate(pw / 2 - 52, iy - 62); ctx.rotate(0.2);
    glossyShape(pillPath(0, 0, 96, 32), "#FFE27A", "#EE9A1A", 3, 0.45); text(T("welcomeValue"), 0, 1, 15, "#ffffff"); ctx.restore();
    text(T("welcomeEnds", welcomeLeft()), 0, iy + 82, 16, "#ffffff");
    // fiyat butonu
    const by = ph / 2 - 56;
    const pulse = 1 + Math.sin(time * 4) * 0.03;
    ctx.save(); ctx.translate(0, by); ctx.scale(pulse, pulse);
    goldPill(0, 0, 220, 60, lang === "tr" ? WELCOME.tr : WELCOME.en);
    ctx.restore();
    addHit(0, by, 230, 70, buyWelcome);
    ctx.restore();
  }
  function coinPile(x, y, n) {
    const spots = [[0, 0], [-12, 6], [12, 6], [0, -10]].slice(0, n);
    for (const [dx, dy] of spots.reverse()) drawCoin(x + dx, y + dy, 16);
  }
  function drawShopPopup() {
    ctx.fillStyle = "rgba(8,4,24,0.65)"; ctx.fillRect(0, 0, W, H);
    addHit(W / 2, H / 2, W * 2, H * 2, () => {});
    const k = designScale(), pw = 380, rowH = 82, ph = 96 + COIN_PACKS.length * (rowH + 12) + 40;
    const p = ease.back(Math.min(1, overlay.t / 0.3));
    ctx.save(); ctx.translate(G.gx + G.gw / 2, H * 0.48); ctx.scale(k * p, k * p);
    const panel = (inset) => { ctx.beginPath(); ctx.roundRect(-pw / 2 + inset, -ph / 2 + inset, pw - inset * 2, ph - inset * 2, 28 - inset); };
    panel.box = { x: -pw / 2, y: -ph / 2, w: pw, h: ph };
    glossyShape(panel, "#4fa8f0", "#1c5bb0", 7, 0.12);
    text(T("shopTitle"), 0, -ph / 2 + 44, 30, UI.goldLight);
    closeButton(pw / 2 - 10, -ph / 2 + 10, 18);
    COIN_PACKS.forEach((pk, i) => {
      const ry = -ph / 2 + 96 + i * (rowH + 12) + rowH / 2;
      ctx.fillStyle = "rgba(242,183,53,0.85)"; ctx.beginPath(); ctx.roundRect(-pw / 2 + 18, ry - rowH / 2, pw - 36, rowH, 14); ctx.fill();
      const rg = ctx.createLinearGradient(0, ry - rowH / 2, 0, ry + rowH / 2); rg.addColorStop(0, "#1d4d8a"); rg.addColorStop(1, "#123766");
      ctx.fillStyle = rg; ctx.beginPath(); ctx.roundRect(-pw / 2 + 21, ry - rowH / 2 + 3, pw - 42, rowH - 6, 12); ctx.fill();
      coinPile(-pw / 2 + 62, ry + 2, pk.pile);
      text(pk.coins.toLocaleString(lang === "tr" ? "tr-TR" : "en-US"), -pw / 2 + 150, ry + 1, 24, "#ffffff");
      uiButton(pw / 2 - 92, ry, 140, 52, lang === "tr" ? pk.tr : pk.en, "purple", () => {
        Sound.click(); buzz(20);
        progress.coins = (progress.coins || 0) + pk.coins; save();
        showToast("+" + pk.coins + "  (" + T("testBuy") + ")");
        closeOverlay();
      }, 17);
    });
    ctx.restore();
  }
  // Gizli bölüm listesi: ana ekranda büyücüye basılı tutunca açılır (değerlendirenler için kolaylık,
  // gerçek oyunda olmayacak). Tüm bölümler açık, dokununca o bölüm başlar.
  function drawLevelList() {
    const barH = pageFrame(T("levelList"));
    const cols = 5, gap = Math.min(G.gw / cols, 76), r = gap * 0.36;
    const x0 = G.gx + G.gw / 2 - ((cols - 1) / 2) * gap;
    const rows = Math.ceil(LEVELS.length / cols);
    const contentH = rows * gap * 1.15 + 40;
    const viewH = H - barH - 10;
    overlay.maxScroll = Math.max(0, contentH - viewH);
    overlay.scroll = clamp(overlay.scroll || 0, 0, overlay.maxScroll);
    ctx.save(); ctx.beginPath(); ctx.rect(0, barH + 6, W, H - barH - 6); ctx.clip();
    LEVELS.forEach((lv, i) => {
      const x = x0 + (i % cols) * gap, y = barH + 30 + gap * 0.5 + Math.floor(i / cols) * gap * 1.15 - overlay.scroll;
      if (y < barH - gap || y > H + gap) return;
      const done = progress.done[i], cur = i === progress.current;
      const col = done ? ["#FFE27A", "#EE9A1A"] : cur ? ["#ffad4f", "#e0681a"] : ["#7fb4e6", "#3f73ad"];
      glossyShape(circlePath(x, y, r), col[0], col[1], Math.max(3, r * 0.13), 0.4);
      text(String(i + 1), x, y + 1, r * 0.8, "#ffffff");
      if (lv.tag) text(T(lv.tag), x, y + r + 10, 9, TAGS[lv.tag].color);
      addHit(x, y, r * 2 + 8, r * 2 + 8, () => { if (overlay && overlay.dragged) return; Sound.click(); overlay = null; startLevel(i); });
    });
    ctx.restore();
    closeButton(G.gx + G.gw - 32, G.top + 32, 20); // kaydırılan liste başlığın altında kalsın diye ✕ tekrar
  }
  function drawOverlay(dt) {
    if (!overlay) return;
    overlay.t += dt;
    hits = []; // alttaki ekrana dokunulmasın
    if (overlay.kind === "settings") drawSettingsPage();
    else if (overlay.kind === "profile") drawProfilePage();
    else if (overlay.kind === "popup") drawSettingsPopup();
    else if (overlay.kind === "quit") drawQuitDialog();
    else if (overlay.kind === "stuck") drawStuckPopup();
    else if (overlay.kind === "levels") drawLevelList();
    else if (overlay.kind === "welcome") drawWelcomePopup();
    else if (overlay.kind === "shop") { if (overlay.back && overlay.back.kind === "stuck") { drawStuckPopup(); hits = []; } drawShopPopup(); }
    else if (overlay.kind === "delete") { drawSettingsPage(); hits = []; drawDeleteDialog(); }
  }

  // ---------- Giriş (yükleme) ekranı: sincap ormanda koşuyor, oyunun adı, yükleme çubuğu ----------
  const loading = { t: 0, shown: 0 };
  // Giriş videosu (Midjourney, 5 sn): sessiz ve satır içi oynar, yüklenene kadar aynı karenin resmi görünür.
  // Telefon videoyu engellerse (ör. düşük güç modu) resim kalır.
  // ÖNEMLİ: iPhone'da videoyu oyunun çizim alanına (canvas) çizmek, video bittikten sonra da bütün oyunu
  // bulanıklaştırıyordu. Bu yüzden video ayrı bir öğe olarak canvas'ın ARKASINDA oynar; canvas o sırada saydam
  // bırakılır, üstüne sadece oyunun adı ve yükleme çubuğu çizilir.
  const splashVid = document.createElement("video");
  if (!qLevel) { // ?level= ile doğrudan bölüme girilince giriş ekranı yok
    Object.assign(splashVid, { muted: true, loop: true, playsInline: true, preload: "auto", src: "art/splash.mp4" });
    splashVid.setAttribute("muted", ""); splashVid.setAttribute("playsinline", "");
    Object.assign(splashVid.style, { position: "fixed", inset: "0", width: "100%", height: "100%", objectFit: "cover", zIndex: "0", pointerEvents: "none" });
    cv.style.zIndex = "1";
    document.body.insertBefore(splashVid, cv);
    splashVid.play().catch(() => {});
  }
  const vidOn = () => splashVid.readyState >= 2 && !splashVid.paused && splashVid.currentTime > 0;
  const GAME_NAME = "Pipe Quest";
  function drawLoading(dt) {
    loading.t += dt;
    const real = artLoad.total ? artLoad.done / artLoad.total : 1;
    // en az ~2 sn göster; video oynuyorsa biraz daha (en fazla ~4 sn), sincap koşusunu görsün
    const minT = vidOn() ? 4 : 2.2;
    loading.shown += (Math.min(real, loading.t / minT) - loading.shown) * Math.min(1, dt * 6);
    if (vidOn()) { // video canvas'ın arkasında oynuyor: canvas'ı saydam bırak
      ctx.clearRect(0, 0, W, H);
    } else if (ART.splash) { // video henüz başlamadıysa aynı karenin resmi
      const im = ART.splash, sc = Math.max(W / im.width, H / im.height);
      ctx.drawImage(im, (W - im.width * sc) / 2, (H - im.height * sc) / 2, im.width * sc, im.height * sc);
    } else { // giriş görseli daha inmediyse düz koyu zemin: kodla çizilmiş geçici çizimler görünmesin
      const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#1f4f2c"); g.addColorStop(1, "#0c2414");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
    // oyunun adı (logo yerine)
    const ty = G.top + H * 0.16, pulse = 1 + Math.sin(loading.t * 2) * 0.02;
    ctx.save(); ctx.translate(G.gx + G.gw / 2, ty); ctx.scale(pulse, pulse);
    text(GAME_NAME, 0, 0, Math.min(58, G.gw * 0.13), UI.goldLight);
    ctx.restore();
    // yükleme çubuğu
    const bw = Math.min(G.gw * 0.7, 300), bh = 22, bx = G.gx + G.gw / 2, by = H - SAFE.b - 80;
    ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.beginPath(); ctx.roundRect(bx - bw / 2, by - bh / 2, bw, bh, bh / 2); ctx.fill();
    const fw = Math.max(bh, (bw - 6) * loading.shown);
    glossyShape(pillPath(bx - bw / 2 + 3 + fw / 2, by, fw, bh - 6), "#FFE27A", "#EE9A1A", 0, 0.4);
    text(T("loading"), bx, by + 30, 15, "#ffffff");
    if (real >= 1 && loading.shown > 0.985) {
      if ((progress.current || 0) < TUTORIAL_LEVELS) startLevel(progress.current || 0); // öğreticide ana ekran yok
      else { screen = "home"; homeT = 0; }
      splashVid.pause(); splashVid.removeAttribute("src"); splashVid.load(); splashVid.remove(); // belleği boşalt
      refreshLayer(); setTimeout(refreshLayer, 300); // video sonrası iPhone canvas'ı bulanık bırakıyordu
    }
  }

  function render(dt) {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
    hits = [];
    if (screen === "loading") { drawLoading(dt); return; }
    if (screen === "home") { drawHome(dt); drawOverlay(dt); drawToast(dt); return; }
    drawBackground();
    drawEntrance();
    for (let i = 0; i < state.cells.length; i++) drawTile(i);
    drawChest();
    drawKeyAndLock();
    drawHero();
    drawParticles();
    drawTopBar();
    drawTutorialText();
    if (winPanel) drawWinPanel();
    drawOverlay(dt);
    drawToast(dt);
  }

  // ---------- Dokunma ----------
  const hit = (b, x, y) => (x - b.x) ** 2 + (y - b.y) ** 2 <= (b.r + 10) ** 2;

  // Basılı tutma (ana ekrandaki büyücü) ve bölüm listesini kaydırma
  let press = null;
  cv.addEventListener("pointermove", (e) => {
    if (!press) return;
    const dy = e.clientY - press.y;
    if (Math.abs(dy) > 8 || Math.abs(e.clientX - press.x) > 8) press.moved = true;
    if (overlay && overlay.kind === "levels" && press.moved) {
      overlay.dragged = true;
      overlay.scroll = clamp(press.s0 - dy, 0, overlay.maxScroll || 0);
    }
  });
  const endPress = () => {
    const p = press; press = null;
    if (p && p.wiz && !p.moved && !overlay && screen === "home" && performance.now() - p.t < 900) { Sound.click(); openOverlay("profile"); return; }
    // bölüm listesinde: kaydırma değilse dokunulan bölümü aç
    if (p && overlay && overlay.kind === "levels") {
      overlay.dragged = false;
      if (p.moved) return;
      for (let k = hits.length - 1; k >= 0; k--) {
        const h = hits[k];
        if (Math.abs(p.x - h.x) <= h.w / 2 && Math.abs(p.y - h.y) <= h.h / 2) { h.fn(); break; }
      }
    }
  };
  cv.addEventListener("pointerup", endPress);
  cv.addEventListener("pointercancel", endPress);
  function checkLongPress() {
    if (press && press.wiz && !press.moved && !overlay && screen === "home" && performance.now() - press.t > 900) {
      press = null; buzz(30); Sound.click(); overlay = { kind: "levels", t: 0, scroll: 0 };
    }
  }

  cv.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    Sound.unlock(); Music.update();
    if (screen === "loading") return;
    const x = e.clientX, y = e.clientY;
    const hw = G.homeWiz;
    press = { x, y, t: performance.now(), moved: false, s0: overlay && overlay.kind === "levels" ? overlay.scroll || 0 : 0,
      wiz: screen === "home" && !overlay && hw && Math.abs(x - hw.x) < hw.w / 2 && Math.abs(y - hw.y) < hw.h / 2 };
    if (overlay && overlay.kind === "levels") return; // listede dokunma bırakınca değerlendirilir
    if (screen === "home" || overlay) {
      for (let k = hits.length - 1; k >= 0; k--) {
        const h = hits[k];
        if (Math.abs(x - h.x) <= h.w / 2 && Math.abs(y - h.y) <= h.h / 2) { h.fn(); break; }
      }
      return;
    }
    if (winPanel) {
      const b = winPanel.btn;
      if (b && winPanel.t > 0.3 && Math.abs(x - b.x) < b.w / 2 + 10 && Math.abs(y - b.y) < b.h / 2 + 10) nextLevel();
      return;
    }
    if (hit(G.btn.settings, x, y)) { Sound.click(); openOverlay("popup"); return; }
    // baştan başla düğmesi kaldırıldı (11 Ara): canı harcamadan kaybetmekten kaçmaya yarıyordu
    // geri al düğmesi kaldırıldı (11 Ara): oyunda geri alma yok, her hamle sayılır
    // dokunulan boru
    const cx = Math.floor((x - G.bx) / G.cell), cy = Math.floor((y - G.by) / G.cell);
    if (cx >= 0 && cy >= 0 && cx < state.w && cy < state.h) tapTile(cy * state.w + cx);
  }, { passive: false });

  // ---------- Başlat ----------
  window.addEventListener("resize", resize);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", resize);
  // iPhone ana ekran uygulamasında ekran ölçüsü açılıştan biraz sonra oturuyor: kısa süre sonra tekrar ölç.
  setTimeout(resize, 300); setTimeout(resize, 1200);
  // iPhone ana ekran uygulaması arka plandan dönünce ya da piksel oranı değişince "resize" gelmeyebiliyor;
  // çizim alanı düşük çözünürlükte kalırsa her şey bulanık görünür. Bu durumlarda alanı yeniden kur.
  // iPhone bazen canvas katmanını düşük çözünürlükte bırakıyor (video sonrası, uygulamaya geri dönünce):
  // katmanı gizleyip göstermek iPhone'u onu yeniden kurmaya zorluyor.
  function refreshLayer() { cv.style.display = "none"; void cv.offsetHeight; cv.style.display = "block"; resize(); }
  window.addEventListener("pageshow", refreshLayer);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) { refreshLayer(); setTimeout(refreshLayer, 400); } });
  // 14 Ara: müzik ilk dokunuşta başlamıyordu (iPhone sesi parmak ekrandan kalkınca açıyor). Bu olaylarda da sesi aç.
  for (const ev of ["pointerup", "touchend", "click", "keydown"]) window.addEventListener(ev, () => { Sound.unlock(); Music.update(); }, { passive: true });
  setTimeout(refreshLayer, 1500);
  setInterval(() => {
    const d = Math.min(window.devicePixelRatio || 1, 3), vv = window.visualViewport;
    const h = Math.max(window.innerHeight, document.documentElement.clientHeight || 0, vv ? Math.round(vv.height) : 0);
    if (cv.width !== Math.round(window.innerWidth * d) || cv.height !== Math.round(h * d) || cv.clientWidth !== window.innerWidth) resize();
  }, 1000);
  resize();
  startLevel(levelIdx);
  screen = qLevel ? "game" : "loading";
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    checkLongPress();
    render(dt);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // Test kolaylığı için (konsoldan): PipeQuest.state()
  window.PipeQuest = { state: () => state, tap: tapTile, start: startLevel, net: () => net, outOfMoves: () => openOverlay("stuck") };
})();
