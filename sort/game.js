// Potion Sort — oyun ekranı, animasyonlar, sesler.
// Kurallar engine.js'de, bölümler levels.js'de.
(function () {
  "use strict";
  const E = window.SortEngine;
  const BE = window.BoxEngine; // çiçek kutusu bölümleri (box.js)
  const LEVELS = window.LEVELS;
  const SAVE_KEY = "potionsort.v1";

  // ---------- Renkler ----------
  const POTION = {
    B: "#2E7BFF", P: "#FF3FA8", V: "#9B45FF", G: "#22D65E",
    Y: "#FFD21F", O: "#FF8A1F", R: "#FF3B4E", C: "#26D4F2", W: "#F2ECFF", T: "#12C9A4",
    M: "#8E1F55", // mürdüm: 30. bölümde gelen yeni renk
    N: "#2F37A6", // lacivert: 46. bölümde gelir (mavinin yerine geçtiği için maviyle aynı bölümde olmaz)
  };
  const POTION_KEYS = Object.keys(POTION);
  POTION["?"] = "#4a3d6e"; // sisli (gizli) birim
  const UI = { gold: "#FFC94A", goldLight: "#FFE59A", goldDark: "#B8790F", cream: "#FFF4DC", plum: "#3b1b4d", ink: "#1b0f2e" };
  const BREW = "#7a4bb0";
  const FONT = '"Paytone One", ui-rounded, "SF Pro Rounded", system-ui, sans-serif';

  // ---------- Diller ----------
  const STR = {
    en: {
      level: "Level {n}", hard: "HARD", veryhard: "VERY HARD",
      brewDone: "Brew Complete!", flowerDone: "Essence Collected!", allDone: "All Potions Brewed!", next: "Next", home: "Home",
      title: "Potion Sort", play: "Play", comingSoon: "More potions coming soon!",
      settings: "Settings", music: "Music", sound: "Sound", vibration: "Vibration", notifications: "Notifications",
      on: "ON", off: "OFF", support: "Support", restore: "Restore Purchases", changeName: "Change Name", privacy: "Privacy",
      language: "Language: English", deleteProgress: "Delete Progress", soon: "Coming soon!",
      sureTitle: "Are you sure?", sureBody: "All your progress and coins will be deleted.", cancel: "Cancel", delete: "Delete",
      profile: "Profile", defaultName: "Apprentice", namePrompt: "Your name:", levelsDone: "Levels Brewed", coins: "Coins",
      homeBtn: "Home", quitTitle: "Leave the level?", quitBody: "If you leave now, you will lose a life.", keepPlaying: "Keep Playing", quitBtn: "Leave", lives: "Lives full!", levelList: "Levels",
      stuckTitle: "You're Stuck!", stuckBody: "No bottle can be poured anymore.",
      continueGold: "Continue for {n}", shopTitle: "Get Coins", testBuy: "Prototype: no real payment", giveUp: "Give Up", loading: "Loading...", navHome: "Home", leagueLocked: "League unlocks at level {n}", welcomeTitle: "Welcome Pack", welcomeLives: "1 hour", welcomeEnds: "Ends in {n}", welcomeValue: "x5 VALUE", welcomeBought: "Welcome Pack: +6,000 coins, 1 hour unlimited lives!",
      noLives: "No lives left! Next life in {n} min.", nextLife: "Next life in {n} min.", extraBottle: "An empty bottle appeared!",
      tut1: "Tap a bottle to pick it up.",
      tut2: "Now tap another bottle to pour into it.",
      tut3: "Fill each bottle with a single color!",
      rule: "You can pour only onto the same color, or into an empty bottle.",
      b_undo: "Undo", b_shuffle: "Shuffle", b_bottle: "Empty Bottle", bd_undo: "Takes back your last move.", bd_shuffle: "Mixes the potions in a bottle you pick.", bd_bottle: "Adds an empty bottle to the shelf.",
      essence: "Essence", tabCoin: "Coins", shopName: "Market", essenceInfo: "Boosters are bought with essence.", needCoins: "Not enough coins!", goMarket: "Get Essence", noEssence: "Not enough essence! Collect it in flower levels or get it in the Market.", youHave: "You have: {n}", shufflePick: "Tap a bottle to shuffle it.", noUndo: "No move to undo.", maxBottles: "No more bottles in this level.", cantShuffle: "This bottle can't be shuffled.", essenceGot: "+{n} essence",
      box1: "Oh no, my flowers are a mess! I need their essence for potions. Let's tidy up: tap a flower.",
      box2: "Now tap a box with an empty spot!",
      box3: "3 of the same flower in one box, and their essence comes to me!",
      intro_boxBack: "Some boxes hide flowers in the back. They pop up when the box front empties.",
      stuckBodyF: "There are no empty spots left in the boxes.", extraShelf: "An empty box appeared!",
      intro_fog: "Misty potions hide their colors! Pour off the top color to see the one below.",
      intro_big: "The big bottle holds 8! The color shown on it can only be completed here.", bigOnly: "This color is completed only in the big bottle!", bt_undo1: "Make a move first, then I'll show you a new spell!", bt_undo2: "Want that move back? Tap Undo! Here are 3 as a gift.", bt_undo_done: "Great! Undo takes back your last move. Get more with flower essence!", bt_shuffle1: "New spell: Shuffle! Here are 3 as a gift. Tap it and try!", bt_shuffle2: "Now tap the bottle you want to shuffle.", bt_shuffle_done: "Great! Shuffle changes the order of the potions in a bottle.", bt_bottle1: "New spell: Empty Bottle! Here are 3 as a gift. Tap it and try!", bt_bottle_done: "Great! An empty bottle appeared. It helps a lot in hard moments.", btWait: "Try the spell first!", boosterLocked: "Unlocks at level {n}!",
      intro_vine: "The vine locks this bottle. Finish a bottle of the vine's color to free it.",
      intro_funnel: "You can pour into the funnel bottle, but not out of it. Fill it carefully!",
      intro_mix: "This magic flask mixes potions! Fill it half blue, half yellow and it turns green. Watch:", mix2: "Good! Now add the other color. Half and half, then it mixes!", mix3: "You made a green potion yourself!", mixAgain: "The recipe is on the magic flask. Fill it half and half!",
      mixOnly: "Only the recipe colors go into the magic flask!", mixHalf: "It must be half and half to mix!",
      intro_colorM: "A new potion color: plum!",
      intro_colorN: "A new potion color: navy!",
    },
    tr: {
      level: "Bölüm {n}", hard: "ZOR", veryhard: "ÇOK ZOR",
      brewDone: "İksir Hazır!", flowerDone: "Çiçek Özü Toplandı!", allDone: "Tüm İksirler Hazır!", next: "Devam", home: "Ana Ekran",
      title: "Potion Sort", play: "Oyna", comingSoon: "Yeni iksirler yakında!",
      settings: "Ayarlar", music: "Müzik", sound: "Ses", vibration: "Titreşim", notifications: "Bildirimler",
      on: "AÇIK", off: "KAPALI", support: "Destek", restore: "Satın Alımları Geri Yükle", changeName: "İsim Değiştir", privacy: "Gizlilik",
      language: "Dil: Türkçe", deleteProgress: "İlerlemeyi Sil", soon: "Yakında!",
      sureTitle: "Emin misin?", sureBody: "Tüm ilerlemen ve altınların silinecek.", cancel: "Vazgeç", delete: "Sil",
      profile: "Profil", defaultName: "Çırak", namePrompt: "Adın:", levelsDone: "Hazırlanan İksir", coins: "Altın",
      homeBtn: "Ana Ekran", quitTitle: "Bölümden çıkılsın mı?", quitBody: "Şimdi çıkarsan 1 can kaybedersin.", keepPlaying: "Devam Et", quitBtn: "Çık", lives: "Canların dolu!", levelList: "Bölümler",
      stuckTitle: "Tıkandın!", stuckBody: "Artık hiçbir şişeye dökemiyorsun.",
      continueGold: "{n} Altınla Devam Et", shopTitle: "Altın Al", testBuy: "Prototip: gerçek ödeme yok", giveUp: "Vazgeç", loading: "Yükleniyor...", navHome: "Ana Ekran", leagueLocked: "Lig {n}. bölümde açılır", welcomeTitle: "Hoş Geldin Paketi", welcomeLives: "1 saat", welcomeEnds: "Bitmesine {n}", welcomeValue: "x5 DEĞER", welcomeBought: "Hoş Geldin Paketi: +6.000 altın, 1 saat sınırsız can!",
      noLives: "Canın kalmadı! Yeni can {n} dk sonra.", nextLife: "Yeni can {n} dk sonra.", extraBottle: "Boş bir şişe geldi!",
      tut1: "Bir şişeye dokun, eline al.",
      tut2: "Şimdi dökmek için başka bir şişeye dokun.",
      tut3: "Her şişeyi tek bir renkle doldur!",
      rule: "Sadece aynı rengin üstüne ya da boş bir şişeye dökebilirsin.",
      b_undo: "Geri Al", b_shuffle: "Karıştır", b_bottle: "Boş Şişe", bd_undo: "Son hamleni geri alır.", bd_shuffle: "Seçtiğin şişedeki iksirleri karıştırır.", bd_bottle: "Rafa boş bir şişe ekler.",
      essence: "Öz", tabCoin: "Altın", shopName: "Market", essenceInfo: "Booster'lar özle alınır.", needCoins: "Yeterli altın yok!", goMarket: "Öz Al", noEssence: "Yeterli öz yok! Çiçek bölümlerinde topla ya da marketten al.", youHave: "Sende: {n}", shufflePick: "Karıştırmak için bir şişeye dokun.", noUndo: "Geri alınacak hamle yok.", maxBottles: "Bu bölümde başka şişe eklenemez.", cantShuffle: "Bu şişe karıştırılamaz.", essenceGot: "+{n} öz",
      box1: "Eyvah, çiçeklerim çok dağınık! İksirler için özleri lazım. Hadi düzenleyelim: bir çiçeğe dokun.",
      box2: "Şimdi boş yeri olan bir kutuya dokun!",
      box3: "Aynı çiçekten 3 tanesi bir kutuda olunca özü bana gelir!",
      intro_boxBack: "Bazı kutuların arkasında saklı çiçekler var. Kutunun önü boşalınca ortaya çıkarlar.",
      stuckBodyF: "Kutularda hiç boş yer kalmadı.", extraShelf: "Boş bir kutu geldi!",
      intro_fog: "Sisli iksirlerin rengi gizli! Üstteki rengi dökünce alttaki görünür.",
      intro_big: "Büyük şişeye 8 birim sığar! Üstündeki renk sadece burada tamamlanır.", bigOnly: "Bu renk sadece büyük şişede tamamlanır!", bt_undo1: "Önce bir hamle yap, sonra sana yeni bir büyü göstereceğim!", bt_undo2: "Hamleni geri almak ister misin? Geri Al'a dokun! Sana 3 tane hediye.", bt_undo_done: "Harika! Geri Al son hamleni geri alır. Bitince çiçek özüyle yenisini alırsın!", bt_shuffle1: "Yeni büyü: Karıştır! Sana 3 tane hediye. Hadi dokun ve dene!", bt_shuffle2: "Şimdi karıştırmak istediğin şişeye dokun.", bt_shuffle_done: "Harika! Karıştır, şişedeki iksirlerin sırasını değiştirir.", bt_bottle1: "Yeni büyü: Boş Şişe! Sana 3 tane hediye. Hadi dokun ve dene!", bt_bottle_done: "Harika! Rafa boş bir şişe geldi. Zor anlarda çok işe yarar.", btWait: "Önce büyüyü dene!", boosterLocked: "{n}. bölümde açılır!",
      intro_vine: "Sarmaşık bu şişeyi kilitliyor. Sarmaşığın rengindeki şişeyi bitirince çözülür.",
      intro_funnel: "Huni şişeye dökebilirsin ama ondan dökemezsin. Dikkatli doldur!",
      intro_mix: "Bu sihirli şişe iksirleri karıştırır! Yarısı mavi, yarısı sarı olunca yeşil olur. Bak:", mix2: "Güzel! Şimdi öteki rengi ekle. Yarı yarıya olunca karışır!", mix3: "Yeşil iksiri kendin yaptın!", mixAgain: "Tarif sihirli şişenin üstünde. Yarı yarıya doldur!",
      mixOnly: "Sihirli şişeye sadece tarifteki renkler girer!", mixHalf: "Karışması için yarı yarıya olmalı!",
      intro_colorM: "Yeni bir iksir rengi: mürdüm!",
      intro_colorN: "Yeni bir iksir rengi: lacivert!",
    },
  };
  // Dil telefonun diline göre seçilir (Türkçe değilse İngilizce). Deneme için: ?lang=tr / ?lang=en
  // Ayarlar (Cropi'deki ayarlar ekranıyla aynı anahtarlar)
  const SETTINGS_KEY = "potionsort.v1.settings";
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
  const LIVES_KEY = "potionsort.v1.lives", LIVES_MAX = 5, REGEN_MS = 10 * 60 * 1000;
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
  // Booster'lar (13 Ara): geri al, karıştır, boş şişe. Başlangıçta birkaç tane hediye; bitince öz ya da altınla alınır.
  // Öz, çiçek bölümlerinde her dolan kutudan 1 tane gelir: çiçek bölümleri iksir bölümlerine kaynak sağlar.
  if (!progress.boosters) progress.boosters = { undo: 0, shuffle: 0, bottle: 0 }; // 14 Ara: hediyeler tanıtımda veriliyor (3'er tane)
  if (!progress.btut) progress.btut = {}; // tanıtımı biten booster'lar
  if (!progress.bgift) progress.bgift = {}; // tanıtım hediyesi verilenler
  if (progress.essence == null) progress.essence = 0;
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
  // Giriş görseli her açılışta değişir (üç Midjourney görseli). Denemek için: ?splash=1, 2 ya da 3
  const SPLASHES = ["splash.jpg", "splash2.jpg", "splash3.jpg"];
  const splashPick = +(location.search.match(/[?&]splash=(\d)/) || [])[1] || 1 + Math.floor(Math.random() * SPLASHES.length);
  [SPLASHES[splashPick - 1] || SPLASHES[0], "wizard_happy_full.png", "portrait_sad.png", "wizard.png", "wizard_happy.png", "wizard_full.png", "cauldron.png", "background.jpg", "background_home.jpg", "background_flower.jpg", "shelf.png", "crate.png", "vine.png", "flower_B.png", "flower_P.png", "flower_V.png", "flower_G.png", "flower_Y.png", "flower_O.png", "flower_R.png", "flower_W.png"].forEach((file) => {
    const name = file.startsWith("splash") ? "splash" : file.replace(/\.\w+$/, "");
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
      // İksir hazır (13 Ara): eski ses (üçgen dalga arpeji + sert hışırtı) sevilmedi. Yerine kazandan yükselen yumuşak
      // bir "blup", çan gibi parlak bir arpej ve sıcak bir akor; hışırtı yok.
      win() {
        tone(150, 0.32, { vol: 0.16, slide: 2.8 });                                  // blup
        tone(210, 0.26, { vol: 0.09, slide: 2.4, delay: 0.09 });
        [1046.5, 1318.51, 1567.98, 2093].forEach((f, k) => {                         // çan arpeji
          tone(f, 1.1, { vol: 0.07, delay: 0.22 + k * 0.11 });
          tone(f * 2, 0.5, { vol: 0.018, delay: 0.22 + k * 0.11 });
        });
        [261.63, 329.63, 392].forEach((f) => tone(f, 1.6, { vol: 0.045, delay: 0.25, attack: 0.12 })); // sıcak akor
        for (let k = 0; k < 5; k++) tone(2400 + Math.random() * 1400, 0.18, { vol: 0.015, delay: 0.7 + k * 0.09 }); // pırıltı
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
    // 13 Ara: daha büyülü (film müziği havası): mi minör, çelesta, kromatik geçişler, Napoli akoru (Fa), yankı.
    // Melodi özgün; bilinen bir temadan alınmadı.
    // 13 Ara (2): "tın tın" azaltıldı (arpej seyrek ve kısık, parlak üst ses yarıya indi); alttaki akor ve bas
    // daha güçlü ve bar başında hemen giriyor.
    const S = { bpm: 92, beats: 3, vol: 0.6, pluck: 0.06, arpVol: 0.22, pad: 0.04, padAttack: 0.08, bass: 0.085, bright: 2,
      echo: { time: 0.33, fb: 0.38, mix: 0.4 },
      chords: [[52, 55, 59], [52, 55, 59], [48, 52, 55], [47, 51, 54], [52, 55, 59], [45, 48, 52], [53, 57, 60], [47, 51, 54]],
      arp: [0, null, null, 2, null, null],
      melody: [76, null, null, 78, 79, null, 83, null, null, 82, null, 83, 84, null, 83, 79, null, 76, 75, null, null, 78, null, 71,
        79, null, 78, 76, null, null, 81, null, 84, null, 83, 81, 84, null, 81, null, 77, null, 75, null, 78, null, null, null] };
    let hooked = false;
    function ensure() {
      const ac = Sound.ac;
      if (!ac) return null;
      if (!hooked) { hooked = true; ac.addEventListener("statechange", () => update()); } // ses sonradan açılırsa müzik de başlasın
      if (!gain) {
        gain = ac.createGain(); gain.gain.value = 0; gain.connect(ac.destination);
        if (S.echo) { // basit yankı: büyük bir salonda çalıyormuş gibi
          const d = ac.createDelay(1), fb = ac.createGain(), lp = ac.createBiquadFilter(), mix = ac.createGain();
          d.delayTime.value = S.echo.time; fb.gain.value = S.echo.fb; lp.type = "lowpass"; lp.frequency.value = 2600; mix.gain.value = S.echo.mix;
          gain.connect(d); d.connect(lp); lp.connect(fb); fb.connect(d); lp.connect(mix); mix.connect(ac.destination);
        }
      }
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
        g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + dur * (S.padAttack || 0.3)); g.gain.linearRampToValueAtTime(0.0001, t + dur);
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
        if (pat != null) voice(ac, next, N(ch[pat % ch.length] + 12 * (Math.floor(pat / ch.length) + 1)), spb * 3.2, "pluck", S.pluck * (S.arpVol || 1) * (k === 0 ? 1.2 : 1));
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
  let level = null, state = null, history = [], views = [], selected = -1;
  let anims = [], particles = [], streams = [];
  let finale = null, winPanel = null, pufCount = 0, time = 0;
  const wizard = { bounceT: -1, happyT: -1 };
  const cauldron = { color: BREW, glow: 0, ripples: [], bubbles: [] };
  let homeT = 0, stuckCount = 0;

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
    const barH = 54;
    const wizH = clamp(H * 0.15, 84, 150);
    const cauldH = clamp(H * 0.15, 86, 140);
    G = Object.assign(G, {
      gw, gx, top, bottom, barH, wizH, cauldH,
      areaTop: top + barH + wizH, areaBot: H - cauldH * 1.95 * 0.5 - 8,
      wizCx: gx + gw * 0.25, wizCy: top + barH + wizH * 0.52,
      cauldCx: gx + gw / 2, cauldCy: bottom - cauldH * 0.5,
    });
    G.cw = Math.min(gw * 0.56, cauldH * 1.75);
    G.btn = {
      settings: { x: gx + gw - 32, y: top + barH / 2, r: 21 },
    };
    if (level) { if (isFlower()) layoutBoxes(); else layoutBottles(); }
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
    G.shapeBig = makeShape(bw * 1.5, bh, 8); // büyük şişe: daha geniş, 8 birim
    G.shelves = [];
    let k = 0;
    for (let r = 0; r < rows; r++) {
      const cnt = Math.min(perRow, n - k);
      const cy = G.areaTop + rowH * (r + 0.5) + rowH * 0.03;
      const x0 = G.gx + G.gw / 2 - ((cnt - 1) / 2) * G.cell;
      for (let c = 0; c < cnt; c++, k++) {
        const v = views[k];
        v.S = state.caps[k] > state.cap ? G.shapeBig : G.shape;
        v.hx = x0 + c * G.cell; v.hy = cy;
        if (!v.busy && !finale) { v.x = v.hx; v.y = v.hy; }
      }
      const pad = Math.min(G.cell * 0.5, bw * 0.95);
      G.shelves.push({ x1: x0 - pad, x2: x0 + (cnt - 1) * G.cell + pad, y: cy + bh / 2 });
    }
  }

  // Şişe şekli: dış çizgi ve sıvı alanı aynı fonksiyondan.
  function makeShape(bw, bh, units) {
    const t = bw * 0.075;
    const S = { t, bw, bh, lipH: bh * 0.055 };
    S.outer = shapeAt(bw, bh, 0);
    S.inner = shapeAt(bw, bh, t);
    const i = S.inner;
    S.poly = [[-i.halfN, i.top], [i.halfN, i.top], [i.halfN, i.ys], [i.halfW, i.yb], [i.halfW, i.bot], [-i.halfW, i.bot], [-i.halfW, i.yb], [-i.halfN, i.ys]];
    const yFull = i.yb + (i.bot - i.yb) * 0.05;
    S.unitArea = (2 * i.halfW * (i.bot - yFull)) / (units || 4);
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
  function rotatedPoly(angle, S) {
    const p = (S || G.shape).poly.map((q) => rot(q[0], q[1], angle));
    let minY = Infinity, maxY = -Infinity;
    for (const q of p) { minY = Math.min(minY, q[1]); maxY = Math.max(maxY, q[1]); }
    return { p, minY, maxY };
  }
  // Şişedeki sıvının üst yüzeyinin dünya koordinatındaki yüksekliği (dik duran şişe için).
  function surfaceY(v) {
    const total = v.vis.reduce((s, l) => s + l.a, 0);
    const S = v.S || G.shape, rp = rotatedPoly(0, S);
    const L = total > 0.001 ? levelFor(rp.p, total * S.unitArea, rp.minY, rp.maxY) : rp.maxY;
    return v.y + v.lift + L * v.scale;
  }
  function mouthWorld(v, sign) {
    const lp = rot(sign * (v.S || G.shape).outer.halfN * 0.85, -G.bh / 2, v.angle);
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
    const arr = state.b[i], out = [], hid = state.hid[i] || 0;
    arr.forEach((c, k) => {
      if (k < hid) { out.push({ c: "?", a: 1 }); return; } // sisli: her gizli birim ayrı "?" katman
      if (out.length && out[out.length - 1].c === c) out[out.length - 1].a += 1; else out.push({ c, a: 1 });
    });
    views[i].vis = out;
  }

  function startLevel(i) {
    levelIdx = clamp(i, 0, LEVELS.length - 1);
    level = LEVELS[levelIdx];
    history = []; selected = -1; anims = []; particles = []; streams = [];
    finale = null; winPanel = null; pufCount = 0; stuckCount = 0; overlay = null;
    shuffleMode = false; extraBottles = 0; levelEssence = 0; mixPoured = false; mixDone = false; tutDoneId = null;
    cauldron.color = BREW; cauldron.glow = 0; cauldron.ripples = [];
    if (isFlower()) { state = null; views = []; G.shelves = []; startBox(); screen = "game"; return; }
    bst = null; bxv = []; bsel = null;
    state = E.makeState(level);
    views = level.bottles.map(newView);
    layoutBottles();
    tutGift();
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
      v.x = v.hx; v.y = v.hy; v.angle = 0; v.busy = 0; v.alpha = 1; v.scale = 1;
      v.vineA = state.lock[k] ? 1 : 0;
    });
    Sound.deselect();
  }

  // ---------- Booster'lar ----------
  const BOOSTERS = { undo: { coin: 200, ess: 2 }, shuffle: { coin: 400, ess: 3 }, bottle: { coin: 600, ess: 5 } };
  // 14 Ara: booster'lar ayrı bölümlerde tanıtılır (6 geri al, 9 karıştır, 12 boş şişe; o bölümlerde başka yenilik yok).
  // Açılana kadar düğme silik ve kilitli durur.
  const BOOSTER_UNLOCK = { undo: 5, shuffle: 8, bottle: 11 };
  const boosterOpen = (id) => levelIdx >= BOOSTER_UNLOCK[id];
  // Yönlendirmeli tanıtım (14 Ara): açıldığı bölümde 3 hediye verilir ve oyuncu bir kez kullanır.
  // Geri Al için önce bir hamle yapılır. Tanıtım bitene kadar şişelere dokunulamaz.
  let tutDoneId = null, tutDoneAt = 0;
  function tutId() {
    if (!state || isFlower()) return null;
    for (const id in BOOSTER_UNLOCK) if (levelIdx === BOOSTER_UNLOCK[id] && !progress.btut[id]) return id;
    return null;
  }
  function tutWait() { // şu an dokunulması beklenen booster
    const id = tutId();
    if (!id || finale || winPanel) return null;
    if (id === "undo" && !history.length) return null;
    if (id === "shuffle" && shuffleMode) return null;
    return id;
  }
  function tutFinish(id) {
    if (tutId() !== id) return;
    progress.btut[id] = true; save();
    tutDoneId = id; tutDoneAt = time;
  }
  function tutGift() {
    const id = tutId();
    if (!id || progress.bgift[id]) return;
    progress.bgift[id] = true;
    progress.boosters[id] = (progress.boosters[id] || 0) + 3; save();
  }
  const BOOSTER_FROM = 5, MAX_EXTRA = 2; // 6. bölümden itibaren (öğreticiden sonra); bölüm başına en fazla 2 ek şişe
  let shuffleMode = false, extraBottles = 0, levelEssence = 0;
  let mixPoured = false, mixDone = false, mixDoneAt = 0; // karışım şişesine ilk döküş / ilk karışım (büyücü yazıları için)
  const boostersOn = () => screen === "game" && level && !isFlower() && levelIdx >= BOOSTER_FROM;
  function useBooster(id) {
    if (finale || winPanel || !state) return;
    if (!boosterOpen(id)) { Sound.nope(); showToast(T("boosterLocked", BOOSTER_UNLOCK[id] + 1)); return; }
    const tw = tutWait();
    if (tw && id !== tw) { Sound.nope(); showToast(T("btWait")); return; }
    if (id === "shuffle" && shuffleMode) { shuffleMode = false; Sound.deselect(); return; } // ikinci dokunuş: vazgeç
    if (views.some((v) => v.busy)) { Sound.nope(); return; }
    if (id === "undo" && !history.length) { showToast(T("noUndo")); Sound.nope(); return; }
    if (id === "bottle" && extraBottles >= MAX_EXTRA) { showToast(T("maxBottles")); Sound.nope(); return; }
    if ((progress.boosters[id] || 0) <= 0) { Sound.click(); overlay = { kind: "booster", id, t: 0 }; return; }
    const inTut = tutId() === id;
    if (id === "undo") { progress.boosters.undo--; save(); undo(); tutFinish("undo"); }
    else if (id === "bottle") { progress.boosters.bottle--; save(); extraBottles++; addEmptyBottle(); if (!inTut) showToast(T("extraBottle")); tutFinish("bottle"); }
    else if (id === "shuffle") { shuffleMode = true; selected = -1; Sound.select(); if (!inTut) showToast(T("shufflePick")); }
  }
  // Karıştır: şişedeki görünen birimlerin sırası karışır (sisli alttaki gizli birimler yerinde kalır).
  function shuffleBottle(i) {
    const a = state.b[i], hid = state.hid[i] || 0, top = a.slice(hid);
    const ok = !state.corked[i] && !state.lock[i] && !state.funnel[i] && new Set(top).size > 1;
    if (!ok) { shake(i); Sound.nope(); showToast(T("cantShuffle")); return; }
    shuffleMode = false;
    progress.boosters.shuffle--; save();
    tutFinish("shuffle");
    history.push(E.cloneState(state));
    let mixed = top;
    for (let t = 0; t < 12 && mixed.join("") === top.join(""); t++) {
      mixed = top.slice();
      for (let k = mixed.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [mixed[k], mixed[j]] = [mixed[j], mixed[k]]; }
    }
    const v = views[i];
    v.busy++;
    Sound.puf && Sound.puf(1);
    anim(520, (p) => { v.angle = Math.sin(p * Math.PI * 6) * 0.22 * (1 - p); }, () => { v.angle = 0; v.busy--; checkWin(); });
    anim(1, null, () => {
      state.b[i] = a.slice(0, hid).concat(mixed);
      syncVis(i);
      spawnPuf(v.hx, v.hy - G.bh * 0.1, "#b9a6ff");
    }, 240);
  }
  function buyBooster(id, withEssence) {
    const b = BOOSTERS[id];
    if (withEssence) {
      if ((progress.essence || 0) < b.ess) { Sound.nope(); overlay.shakeT = 0.3; showToast(T("noEssence")); return; } // markete git düğmesi pencerede
      progress.essence -= b.ess;
    } else {
      if ((progress.coins || 0) < b.coin) { openShop(); return; }
      progress.coins -= b.coin;
    }
    progress.boosters[id] = (progress.boosters[id] || 0) + 1; save();
    Sound.click(); overlay = null;
    useBooster(id); // alınca hemen kullanılır
  }
  // Booster düğmelerinin yeri: kazanın solunda geri al + karıştır, sağında boş şişe + öz sayacı
  function boosterSlots() {
    const cw = ART.cauldron ? cauldronRect().iw : G.cw;
    const side = (G.gw - cw) / 2, r = Math.max(17, Math.min(24, side * 0.22));
    const y = Math.min(G.bottom - r - 8, H - r - 10);
    const L = G.gx + side * 0.27, L2 = G.gx + side * 0.73, R = G.gx + G.gw - side * 0.73, R2 = G.gx + G.gw - side * 0.27;
    return { undo: { x: L, y, r }, shuffle: { x: L2, y, r }, bottle: { x: R, y, r }, essence: { x: R2, y, r } };
  }
  function drawEssenceIcon(x, y, r) {
    ctx.save(); ctx.translate(x, y);
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2 - Math.PI / 2;
      const g = ctx.createRadialGradient(Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.45, 0, Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.45, r * 0.5);
      g.addColorStop(0, "#ffd6ef"); g.addColorStop(1, "#e0569b");
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5, r * 0.42, r * 0.3, a, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = UI.goldLight; ctx.beginPath(); ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  function drawBoosterIcon(id, x, y, r) {
    ctx.save(); ctx.translate(x, y);
    ctx.strokeStyle = UI.cream; ctx.fillStyle = UI.cream; ctx.lineWidth = r * 0.16; ctx.lineCap = "round"; ctx.lineJoin = "round";
    if (id === "undo") { // sola dönen ok
      const R = r * 0.42;
      ctx.beginPath(); ctx.arc(r * 0.04, r * 0.06, R, Math.PI * 1.15, Math.PI * 2.35); ctx.stroke();
      const ax = r * 0.04 + Math.cos(Math.PI * 1.15) * R, ay = r * 0.06 + Math.sin(Math.PI * 1.15) * R, h = r * 0.3;
      ctx.beginPath(); ctx.moveTo(ax - h * 0.9, ay + h * 0.1); ctx.lineTo(ax + h * 0.5, ay - h * 0.75); ctx.lineTo(ax + h * 0.55, ay + h * 0.75); ctx.closePath(); ctx.fill();
    } else if (id === "shuffle") { // büyülü girdap
      ctx.beginPath();
      for (let k = 0; k <= 40; k++) { const t = k / 40, a = t * Math.PI * 3.2, rr = r * (0.08 + 0.42 * t); const px = Math.cos(a) * rr, py = Math.sin(a) * rr; if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
      ctx.stroke();
      drawStar(r * 0.42, -r * 0.4, r * 0.2, UI.goldLight, 0.3);
    } else if (id === "bottle") { // boş şişe + artı
      ctx.lineWidth = r * 0.12;
      ctx.beginPath(); ctx.roundRect(-r * 0.24, -r * 0.2, r * 0.48, r * 0.62, r * 0.14); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(-r * 0.1, -r * 0.44, r * 0.2, r * 0.24, r * 0.05); ctx.stroke();
      ctx.lineWidth = r * 0.14;
      ctx.beginPath(); ctx.moveTo(r * 0.36, -r * 0.3); ctx.lineTo(r * 0.36, r * 0.02); ctx.moveTo(r * 0.2, -r * 0.14); ctx.lineTo(r * 0.52, -r * 0.14); ctx.stroke();
    }
    ctx.restore();
  }
  function drawBoosters() {
    if (!boostersOn() || finale || winPanel) return;
    const S = boosterSlots();
    for (const id of ["undo", "shuffle", "bottle"]) {
      const b = S[id], n = progress.boosters[id] || 0;
      if (!boosterOpen(id)) { // kilitli: silik düğme + küçük kilit
        ctx.save(); ctx.globalAlpha = 0.4;
        glossyShape(circlePath(b.x, b.y, b.r), "#6d5a85", "#2e2240", Math.max(3, b.r * 0.16));
        drawBoosterIcon(id, b.x, b.y, b.r);
        ctx.restore();
        drawSmallLock(b.x + b.r * 0.62, b.y - b.r * 0.62, b.r * 0.42);
        continue;
      }
      if (tutWait() === id) { // tanıtımda üç düğmenin etrafında atan halka
        const q = (time * 1.3) % 1;
        ctx.save(); ctx.shadowColor = "rgba(255,220,120,0.9)"; ctx.shadowBlur = 10;
        ctx.strokeStyle = `rgba(255,243,176,${1 - q})`; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r * (1.1 + 0.5 * q), 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      }
      if (id === "shuffle" && shuffleMode) { // seçim bekleniyor: altın halka atar
        const q = (time * 1.6) % 1;
        ctx.strokeStyle = rgba(UI.goldLight, 0.9 * (1 - q)); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r * (1.1 + 0.4 * q), 0, Math.PI * 2); ctx.stroke();
      }
      glossyShape(circlePath(b.x, b.y, b.r), "#8f4fc8", "#3e1a66", Math.max(3, b.r * 0.16));
      drawBoosterIcon(id, b.x, b.y, b.r);
      // sayı rozeti; bitince yeşil "+"
      const bx = b.x + b.r * 0.72, by = b.y - b.r * 0.72, br = b.r * 0.42;
      glossyShape(circlePath(bx, by, br), n > 0 ? "#FFE27A" : "#7fe07a", n > 0 ? "#EE9A1A" : "#2f9a3a", 2, 0.3);
      text(n > 0 ? String(n) : "+", bx, by + 1, Math.max(10, br * 1.25), n > 0 ? "#5a2a00" : "#ffffff");
    }
  }
  function drawSmallLock(x, y, r) {
    ctx.save(); ctx.translate(x, y);
    ctx.strokeStyle = "#d9d2e6"; ctx.lineWidth = r * 0.24;
    ctx.beginPath(); ctx.arc(0, -r * 0.18, r * 0.38, Math.PI, 0); ctx.stroke();
    const g = ctx.createLinearGradient(0, -r * 0.1, 0, r * 0.7); g.addColorStop(0, "#ffd75a"); g.addColorStop(1, "#c98712");
    ctx.fillStyle = g; ctx.strokeStyle = "#5a3200"; ctx.lineWidth = r * 0.1;
    ctx.beginPath(); ctx.roundRect(-r * 0.6, -r * 0.12, r * 1.2, r * 0.85, r * 0.16); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  function boosterHit(x, y) {
    if (!boostersOn() || finale || winPanel) return null;
    const S = boosterSlots();
    for (const id of ["undo", "shuffle", "bottle"]) { const b = S[id]; if (Math.hypot(x - b.x, y - b.y) < b.r + 8) return id; }
    return null;
  }
  // Booster satın alma penceresi: öz ya da altın
  function drawBoosterPopup() {
    ctx.fillStyle = "rgba(8,4,24,0.65)"; ctx.fillRect(0, 0, W, H);
    addHit(W / 2, H / 2, W * 2, H * 2, () => {});
    const id = overlay.id, B = BOOSTERS[id];
    const k = designScale(), pw = 360, ph = 300;
    const p = ease.back(Math.min(1, overlay.t / 0.3));
    const sh = overlay.shakeT > 0 ? Math.sin(overlay.shakeT * 60) * 8 * overlay.shakeT : 0;
    if (overlay.shakeT > 0) overlay.shakeT = Math.max(0, overlay.shakeT - 1 / 60);
    ctx.save(); ctx.translate(G.gx + G.gw / 2 + sh, H * 0.48); ctx.scale(k * p, k * p);
    const panel = (inset) => { ctx.beginPath(); ctx.roundRect(-pw / 2 + inset, -ph / 2 + inset, pw - inset * 2, ph - inset * 2, 28 - inset); };
    panel.box = { x: -pw / 2, y: -ph / 2, w: pw, h: ph };
    glossyShape(panel, "#4a2474", "#1e0f3a", 7, 0.12);
    closeButton(pw / 2 - 10, -ph / 2 + 10, 18);
    glossyShape(circlePath(0, -ph / 2 + 58, 34), "#8f4fc8", "#3e1a66", 5);
    drawBoosterIcon(id, 0, -ph / 2 + 58, 34);
    text(T("b_" + id), 0, -ph / 2 + 116, 28, UI.goldLight);
    text(T("bd_" + id), 0, -ph / 2 + 150, 16, "#f3e3ff");
    // 13 Ara: booster'lar sadece özle alınır; öz yetmezse markette öz sekmesi açılır
    const bw = pw - 70, by1 = -ph / 2 + 200, by2 = -ph / 2 + 258;
    const enough = (progress.essence || 0) >= B.ess;
    glossyShape(pillPath(0, by1, bw, 48), enough ? "#e87ac0" : "#8a6a9a", enough ? "#9a2f72" : "#4e3a5a", 4, 0.4);
    drawEssenceIcon(-30, by1, 13);
    text(String(B.ess), 2, by1 + 1, 20, "#ffffff");
    addHit(0, by1, bw, 48, () => buyBooster(id, true));
    text(T("youHave", progress.essence || 0), -44, by2 - 2, 15, "#e9d8ff");
    uiButton(80, by2 - 2, 120, 38, T("goMarket"), "blue", () => openShop("essence"), 15);
    ctx.restore();
  }

  // ---------- Hamleler ----------
  function tapBottle(i) {
    if (finale || winPanel) return;
    const v = views[i];
    if (v.busy) return;
    if (shuffleMode) { shuffleBottle(i); return; }
    if (tutWait()) { shake(i); Sound.nope(); showToast(T("btWait")); return; } // tanıtım: önce booster'ı dene
    if (selected < 0) {
      if (state.b[i].length && !state.corked[i] && !state.lock[i] && !state.funnel[i]) { selected = i; Sound.select(); buzz(8); }
      else { shake(i); Sound.nope(); }
      return;
    }
    if (selected === i) { selected = -1; Sound.deselect(); return; }
    const from = selected;
    selected = -1;
    if (E.canPour(state, from, i)) doPour(from, i);
    else {
      shake(i); Sound.nope(); buzz(18);
      const m = state.mix[i], c = state.b[from][state.b[from].length - 1];
      if (m && c !== m.a && c !== m.b && state.b[i].length < state.caps[i]) showToast(T("mixOnly"));
    }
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
    const A0 = tiltFor(srcBefore / state.caps[i]), A1 = tiltFor((srcBefore - n) / state.caps[i]);

    // Hedefe yeni katman hazırla.
    let tTop = t.vis[t.vis.length - 1];
    if (!tTop || tTop.c !== color) { tTop = { c: color, a: 0 }; t.vis.push(tTop); }
    const tStart = tTop.a;
    const sTop = s.vis[s.vis.length - 1];
    const sStart = sTop.a;

    const pose = (A) => {
      const lp = rot(sign * s.S.outer.halfN * 0.85, -G.bh / 2, sign * A);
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
        if (glugAcc > 95 && p < 0.92) { glugAcc = 0; Sound.glug((t.vis.reduce((q, l) => q + l.a, 0)) / state.caps[j]); }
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
          if (res.revealed) revealFog(i);
          checkWin();
        });
        t.busy--;
        if (state.mix[j]) mixPoured = true;
        if (res.mixed) { mixBottle(j, res); return; }
        syncVis(j);
        if (state.mix[j] && state.b[j].length >= state.caps[j]) { showToast(T("mixHalf")); shake(j); Sound.nope(); }
        const tb = state.b[j];
        if (!res.corkedNow && !state.mix[j] && state.big8 && tb.length === state.caps[j] && state.caps[j] === state.cap && tb.every((x) => x === tb[0]) && state.big8.indexOf(tb[0]) >= 0) showToast(T("bigOnly"));
        if (res.corkedNow) corkBottle(j);
        else checkWin();
        if (res.unlocked && res.unlocked.length) anim(380, null, () => res.unlocked.forEach(freeVine));
      });
    });
    Sound.click();
  }

  // Karışma (13 Ara): iki renk girdap gibi döner, şişe parlar, hepsi yeni renge döner, sonra tıpa.
  function mixBottle(j, res) {
    const v = views[j], c = POTION[res.mixed];
    v.busy++;
    Sound.puf && Sound.puf(2);
    anim(750, (p) => {
      v.angle = Math.sin(p * Math.PI * 8) * 0.07 * (1 - p);
      v.glow = p; v.glowC = c;
      if (Math.random() < 0.5) {
        const a = Math.random() * Math.PI * 2, r = G.bw * 0.3;
        particles.push({ kind: "spark", x: v.hx + Math.cos(a) * r, y: v.hy + Math.sin(a) * G.bh * 0.25, vx: -Math.sin(a) * 90, vy: Math.cos(a) * 60 - 40, r: G.bw * (0.04 + Math.random() * 0.04), life: 0, max: 0.6, color: Math.random() < 0.5 ? c : "#ffffff", rot: 0, vr: 6, g: 0 });
      }
    }, () => {
      v.angle = 0; v.busy--;
      syncVis(j);
      spawnPuf(v.hx, v.hy - G.bh * 0.1, c);
      Sound.win();
      buzz(30);
      mixDone = true; mixDoneAt = time;
      anim(500, (p) => { v.glow = 1 - p; }, () => { v.glow = 0; });
      corkBottle(j);
    });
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

  function hasMove() {
    if (isFlower()) return BE.anyMove(bst);
    let any = false;
    for (let i = 0; i < state.b.length && !any; i++) for (let j = 0; j < state.b.length; j++) if (E.canPour(state, i, j)) { any = true; break; }
    // 14 Ara: dökülebilen şişe olsa da işe yarar bir hamle yoksa (aynı rengi iki şişe arasında gidip getirmek) tıkanmış say
    return any && E.canProgress(state);
  }
  function checkWin() {
    if (isFlower()) { checkWinBox(); return; }
    if (finale || views.some((v) => v.busy)) return;
    if (!E.isWon(state)) {
      // Tıkanma: hiçbir şişe dökülemiyor → Cropi'deki gibi "Tıkandın!" penceresi
      if (!hasMove() && !overlay) anim(450, null, () => {
        if (!finale && !overlay && !E.isWon(state) && !hasMove()) { Sound.nope(); buzz(40); openOverlay("stuck"); }
      });
      return;
    }
    finale = { stage: 0, t0: time };
    anim(450, null, startFinale);
  }

  // ---------- Bölüm sonu: tüm şişeler kazana ----------
  function startFinale() {
    const ids = views.map((v, k) => k).filter((k) => state.corked[k]);
    const n = ids.length;
    const sc = Math.min(0.82, (G.cw * 1.1) / (n * G.bw * 1.15));
    const spread = Math.min(G.cw * 0.62 / Math.max(1, n - 1), G.bw * 1.4 * sc);
    const rimY = cauldronMouth().y;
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
      const lp = rot(sign * v.S.outer.halfN * 0.85, -G.bh / 2, sign * A);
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
            layer.a = state.caps[id] * (1 - clamp((p - 0.08) / 0.8, 0, 1));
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
    const fl = isFlower();
    if (!fl) anim(700, (p) => { cauldron.color = mix(cauldron.color, UI.gold, 0.08); cauldron.glow = ease.out(p); }, null);
    const x = fl ? G.wizCx + G.gw * 0.08 : G.cauldCx, y = fl ? G.wizCy + G.wizH * 0.1 : cauldronMouth().y;
    for (let k = 0; k < 46; k++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.6, sp = 220 + Math.random() * 380;
      particles.push({ kind: "spark", x: x + (Math.random() - 0.5) * G.cw * 0.5, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: G.bw * (0.07 + Math.random() * 0.09), life: 0, max: 1.1 + Math.random() * 0.6, color: Math.random() < 0.7 ? UI.gold : "#ffffff", rot: Math.random() * 6, vr: (Math.random() - 0.5) * 8, g: 420 });
    }
    const cols = POTION_KEYS;
    // kazandan yükselen ince, açık renkli buhar (eski renkli duman lekeleri sevilmedi, 13 Ara); çiçek bölümünde yok
    for (let k = 0; k < (fl ? 0 : 9); k++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 0.9, sp = 50 + Math.random() * 60;
      particles.push({ kind: "smoke", x: x + (Math.random() - 0.5) * G.cw * 0.35, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 30, r: G.cw * 0.04, grow: G.cw * 0.16, life: 0, max: 1.2 + Math.random() * 0.5, soft: 0.32, color: lighten(POTION[cols[k % cols.length]], 0.45) });
    }
    progress.done[levelIdx] = true;
    progress.current = Math.max(progress.current || 0, levelIdx + 1);
    progress.coins = (progress.coins || 0) + levelReward(level.tag);
    progress.essence = (progress.essence || 0) + levelEssence;
    save();
    anim(900, null, () => { winPanel = { t: 0 }; });
  }

  // Akış (13 Ara): ilk 5 bölüm (öğretici) ana ekran olmadan art arda oynanır; 5. bölümden sonra ve sonraki
  // her bölümden sonra ana ekrana dönülür (Magic Sort'taki gibi; sonraki bölüm ana ekrandaki Oyna düğmesiyle).
  const TUTORIAL_LEVELS = 5;
  function nextLevel() {
    Sound.click();
    if (levelIdx + 1 < TUTORIAL_LEVELS) startLevel(levelIdx + 1);
    else goHome();
  }
  function goHome() {
    winPanel = null; finale = null; selected = -1; screen = "home"; homeT = 0;
  }

  // ---------- Çiçek kutusu bölümü (5, 15, 25, 35, 45) — 13 Ara ----------
  // Eski iki ucu açık raflı çiçek bölümü oyuncuya anlaşılmaz geldi; yerine 3 gözlü kutular geldi. Kurallar box.js'de.
  // Herhangi bir çiçeğe dokun, sonra boş gözü olan kutuya dokun. Aynı çiçekten 3 tane olunca öz büyücüye uçar,
  // arkadaki soluk sıra öne gelir. Kutular koyu tahta: çiçekler arka plandan ayrışsın.
  const isFlower = () => !!(level && level.mode === "box");
  let bst = null, bxv = [], bsel = null, fmoves = 0;
  const newFlower = (c) => (c ? { c, x: 0, y: 0, lift: 0, s: 1, a: 0, rot: 0, fly: false } : null);
  const newBoxView = (b) => ({ flowers: b.f.map(newFlower), back: (b.back[0] || [null, null, null]).map(newFlower), backN: b.back.length, shakeT: -1, bounceT: -1, glow: 0, glowC: null, busy: 0 });
  function startBox() {
    bst = BE.makeState(level);
    bsel = null; fmoves = 0;
    bxv = bst.b.map(newBoxView);
    layoutBoxes();
    bxv.forEach((v, i) => {
      v.flowers.forEach((f, k) => { if (!f) return; const p = boxSlot(i, k); f.x = p.x; f.y = p.y; anim(360, (q) => { f.a = Math.min(1, q * 2); f.s = 0.6 + 0.4 * ease.back(q); }, () => { f.a = 1; f.s = 1; }, 80 + i * 60 + k * 30); });
      v.back.forEach((f, k) => { if (!f) return; const p = boxSlot(i, k, true); f.x = p.x; f.y = p.y; f.s = BACK_S; anim(360, (q) => { f.a = Math.min(1, q * 2); }, () => { f.a = 1; }, 200 + i * 60 + k * 30); });
    });
  }
  const BACK_S = 0.66;
  function layoutBoxes() {
    const n = bst.b.length, cols = 2, rows = Math.ceil(n / cols); // her sırada 2 kutu: çiçekler büyük görünsün
    const top = G.areaTop + 6, bot = G.bottom - 8, rowH = (bot - top) / rows;
    const slot = Math.min((G.gw * 0.95) / cols / 3.35, rowH / 2.5, 58);
    G.slot = slot; G.fs = slot * 1.6; // çiçeğin saksıyla boyu
    G.bw = slot * 0.8; G.bh = G.fs * 1.4; // parçacık efektleri bu ölçüleri kullanıyor
    const colW = G.gw / cols;
    G.boxes = bst.b.map((_, i) => {
      const r = Math.floor(i / cols), inRow = Math.min(cols, n - r * cols), c = i % cols;
      const cx = G.gx + G.gw / 2 + (c - (inRow - 1) / 2) * colW;
      const baseY = top + rowH * r + rowH * 0.5 + slot * 0.9;
      return { cx, baseY, x1: cx - slot * 1.65, x2: cx + slot * 1.65 };
    });
  }
  // k. gözün yeri (çiçeğin dibi). Arka sıra biraz yukarıda ve küçük.
  function boxSlot(i, k, back) {
    const b = G.boxes[i];
    return { x: b.cx + (k - 1) * G.slot * (back ? 0.9 : 1), y: b.baseY - (back ? G.slot * 0.95 : 0) };
  }
  function updateBoxes(dt, k) {
    bxv.forEach((v, i) => {
      v.flowers.forEach((f, q) => {
        if (!f || f.fly) return;
        const p = boxSlot(i, q);
        f.x += (p.x - f.x) * k; f.y += (p.y - f.y) * k;
        const lifted = bsel && bsel.i === i && bsel.a === q;
        f.lift += ((lifted ? -G.slot * 0.45 : 0) - f.lift) * k;
      });
      if (v.shakeT >= 0) { v.shakeT += dt; if (v.shakeT > 0.36) v.shakeT = -1; }
      if (v.bounceT >= 0) { v.bounceT += dt; if (v.bounceT > 0.45) v.bounceT = -1; }
    });
  }
  function tapBox(i, k) {
    if (finale || winPanel || !bst || !bxv[i]) return;
    const v = bxv[i], b = bst.b[i];
    if (bsel) {
      if (bsel.i === i) {
        if (b.f[k] && k !== bsel.a) { bsel = { i, a: k }; Sound.select(); } else { bsel = null; Sound.deselect(); }
        return;
      }
      if (BE.freeSlot(b.f) >= 0 && !v.busy && !bxv[bsel.i].busy) {
        const from = bsel; bsel = null;
        moveFlower(from.i, from.a, i, b.f[k] ? null : k);
        return;
      }
      if (b.f[k]) { bsel = { i, a: k }; Sound.select(); buzz(8); return; } // dolu kutudaki başka çiçeğe geç
      v.shakeT = 0; Sound.nope(); buzz(18); return;
    }
    if (b.f[k] && !v.busy) { bsel = { i, a: k }; Sound.select(); buzz(8); return; }
    // boş göze dokununca: o kutudaki ilk çiçeği seç, yoksa salla
    const first = b.f.findIndex(Boolean);
    if (first >= 0 && !v.busy) { bsel = { i, a: first }; Sound.select(); buzz(8); }
    else { v.shakeT = 0; Sound.nope(); }
  }
  function moveFlower(i, a, j, slot) {
    history.push(BE.cloneState(bst)); fmoves++;
    const res = BE.move(bst, i, a, j, slot);
    const f = bxv[i].flowers[a];
    bxv[i].flowers[a] = null; bxv[j].flowers[res.slot] = f;
    bxv[i].busy++; bxv[j].busy++;
    let x0, y0;
    f.fly = true;
    anim(330, (p) => {
      if (x0 === undefined) { x0 = f.x; y0 = f.y + f.lift; f.lift = 0; }
      const e = ease.inOut(p), t = boxSlot(j, res.slot);
      const hop = Math.max(G.fs * 0.8, Math.abs(t.y - y0) * 0.35);
      f.x = lerp(x0, t.x, e); f.y = lerp(y0, t.y, e) - Math.sin(p * Math.PI) * hop;
      f.rot = Math.sin(p * Math.PI) * 0.3 * (t.x >= x0 ? 1 : -1);
    }, () => {
      f.fly = false; f.rot = 0; Sound.click();
      bxv[i].busy--; bxv[j].busy--;
      const done = new Set();
      for (const c of res.cleared) { collectBox(c.box, c.color); done.add(c.box); }
      for (const b of res.advanced) if (!done.has(b)) { advanceBox(b, 0); done.add(b); }
      if (!done.size) checkWin();
    });
  }
  // Kutu doldu: 3 çiçek zıplar, büyücüye uçar, arkadaki sıra öne gelir.
  function collectBox(j, color) {
    const v = bxv[j], b = G.boxes[j];
    v.busy++; v.bounceT = 0; v.glow = 1; v.glowC = POTION[color];
    levelEssence++; // her dolan kutu 1 öz; bölüm bitince verilir (vazgeçip baştan başlayınca öz birikmesin)
    Sound.pop(); Sound.puf(pufCount++); buzz(25); wizard.bounceT = 0;
    spawnPuf(b.cx, b.baseY - G.fs * 0.6, POTION[color]);
    const fl = v.flowers.slice(); v.flowers = [null, null, null];
    const m = { x: G.wizCx + G.gw * 0.08, y: G.wizCy + G.wizH * 0.1 };
    let left = fl.filter(Boolean).length;
    fl.forEach((f, k) => {
      if (!f) return;
      f.fly = true; v.flyers = (v.flyers || []).concat([f]);
      let x0, y0;
      anim(560, (p) => {
        if (x0 === undefined) { x0 = f.x; y0 = f.y + f.lift; f.lift = 0; }
        const e = ease.inOut(p);
        f.x = lerp(x0, m.x + (k - 1) * 10, e); f.y = lerp(y0, m.y, e) - Math.sin(p * Math.PI) * G.fs * 1.2;
        f.s = 1 - 0.7 * e; f.rot = p * 2.5; f.a = 1 - 0.4 * e;
      }, () => {
        f.a = 0;
        for (let q = 0; q < 4; q++) {
          const an = Math.random() * Math.PI * 2, sp = 40 + Math.random() * 90;
          particles.push({ kind: "spark", x: f.x, y: f.y, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, r: G.bw * (0.06 + Math.random() * 0.05), life: 0, max: 0.5 + Math.random() * 0.3, color: Math.random() < 0.6 ? POTION[color] : UI.goldLight, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 8, g: 0 });
        }
        Sound.bubble();
        v.flyers = v.flyers.filter((x) => x !== f);
        if (--left === 0) { v.busy--; checkWin(); }
      }, 160 + k * 70);
    });
    anim(600, (p) => { v.glow = 1 - p; }, null);
    advanceBox(j, 260);
  }
  // Arkadaki sıra öne gelir; onun arkasına (varsa) bir sonraki sıra soluk olarak gelir.
  function advanceBox(j, delay) {
    const v = bxv[j], b = bst.b[j];
    v.busy++;
    anim(380, null, () => {
      const fwd = v.back; v.back = [null, null, null];
      fwd.forEach((f, k) => {
        if (!f) return;
        const to = boxSlot(j, k), from = { y: to.y + G.slot * 0.45, s: 0.6 };
        f.x = to.x; f.y = from.y; f.s = from.s; f.a = 0;
        anim(380, (p) => { const e = ease.back(p); f.y = lerp(from.y, to.y, e); f.s = lerp(from.s, 1, e); f.a = Math.min(1, p * 2.5); }, () => { f.a = 1; f.s = 1; }, k * 60);
      });
      v.flowers = b.f.map((c, k) => (c ? fwd[k] && fwd[k].c === c ? fwd[k] : Object.assign(newFlower(c), boxSlot(j, k), { a: 1 }) : null));
      v.backN = b.back.length;
      v.back = (b.back[0] || [null, null, null]).map((c, k) => {
        const f = newFlower(c); if (!f) return null;
        const p = boxSlot(j, k, true); f.x = p.x; f.y = p.y; f.s = BACK_S;
        anim(300, (q) => { f.a = q; }, null, 200);
        return f;
      });
      anim(380, null, () => { v.busy--; checkWin(); });
    }, delay);
  }
  function checkWinBox() {
    if (finale || bxv.some((v) => v.busy)) return;
    if (!BE.isWon(bst)) {
      if (!BE.anyMove(bst) && !overlay) anim(450, null, () => {
        if (!finale && !overlay && !BE.isWon(bst) && !BE.anyMove(bst)) { Sound.nope(); buzz(40); openOverlay("stuck"); }
      });
      return;
    }
    finale = { stage: 0, t0: time };
    anim(800, null, brewComplete);
  }
  // Devam: boş bir kutu gelir
  function addEmptyBox() {
    bst.b.push({ f: [null, null, null], back: [] });
    for (const h of history) h.b.push({ f: [null, null, null], back: [] });
    bxv.push(newBoxView(bst.b[bst.b.length - 1]));
    layoutBoxes();
    const b = G.boxes[G.boxes.length - 1];
    bxv[bxv.length - 1].bounceT = 0;
    spawnPuf(b.cx, b.baseY - G.slot * 0.5, "#c9b8ff");
    Sound.puf && Sound.puf(0);
  }

  function drawBoxLevel() {
    const fa = shelfFade();
    const flying = [];
    bxv.forEach((v, i) => {
      if (v.flyers) flying.push(...v.flyers);
      if (fa <= 0) return;
      ctx.save(); ctx.globalAlpha *= fa; ctx.translate(0, (1 - fa) * 10);
      drawBox(i);
      ctx.restore();
      v.flowers.forEach((f) => { if (f && f.fly) flying.push(f); });
    });
    flying.forEach((f) => drawFlower(f, 0, -1));
    drawBoxHint();
  }
  // İlk kutu bölümünde yol gösteren el (13 Ara): önce hangi çiçeğe, sonra hangi kutuya dokunulacağını gösterir.
  // İlk kutu dolana kadar görünür. Çiçek seçilmemişse çözücünün ilk hamlesini, seçilmişse o çiçeğe en uygun kutuyu gösterir.
  let boxHintCache = { k: "", m: null };
  function boxHint() {
    if (!isFlower() || progress.done[levelIdx] || levelIdx !== LEVELS.findIndex((l) => l.mode === "box")) return null;
    if (finale || winPanel || overlay || bst.cleared > 0 || bxv.some((v) => v.busy)) return null;
    if (bsel) {
      const c = bst.b[bsel.i].f[bsel.a];
      let best = -1, bs = -1;
      bst.b.forEach((b, j) => {
        if (j === bsel.i || BE.freeSlot(b.f) < 0) return;
        const sc = b.f.filter((x) => x === c).length * 10 + (b.f.every((x) => !x) ? 1 : 0);
        if (sc > bs) { bs = sc; best = j; }
      });
      return best < 0 ? null : { i: best, k: BE.freeSlot(bst.b[best].f), box: true };
    }
    const key = BE.key(bst);
    if (boxHintCache.k !== key) {
      const lv = { boxes: bst.b.map((x) => [x.f.map((c) => c || ".").join("")].concat(x.back.map((r) => r.join("")))) };
      const sol = BE.solve(lv, 20000);
      boxHintCache = { k: key, m: sol && sol[0] };
    }
    return boxHintCache.m ? { i: boxHintCache.m[0], k: boxHintCache.m[1], box: false } : null;
  }
  function drawBoxHint() {
    const h = boxHint();
    if (!h) return;
    const p = boxSlot(h.i, h.k), s = G.slot;
    const bob = Math.sin(time * 6) * s * 0.12;
    const cy = h.box ? p.y - s * 0.2 : p.y - G.fs * 0.55;
    ctx.save();
    // nabız gibi atan halka
    const q = (time * 1.4) % 1;
    ctx.strokeStyle = rgba(UI.goldLight, 0.9 * (1 - q)); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(p.x, cy, s * (0.35 + 0.35 * q), 0, Math.PI * 2); ctx.stroke();
    // büyücü asası: ucu hedefe değer, ucunda yıldız parlar (13 Ara: el yerine, temaya uysun)
    drawWand(p.x, cy + bob * 0.6, s * 1.6, p.x > G.gx + G.gw / 2);
    ctx.restore();
  }
  // Büyücü asası: (x, y) asanın ucu, L boyu. Sağ alttan çapraz uzanır; ucunda parlayan yıldız ve kıvılcımlar.
  function drawWand(x, y, L, fromLeft) {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(fromLeft ? Math.PI - 0.7 : 0.7); // uç hedefte, sap alta uzanır (sağdaki hedefte sola)
    const w = Math.max(5, L * 0.09);
    ctx.shadowColor = "rgba(0,0,0,0.5)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
    // sap: koyu mor tahta, altın halkalar
    const g = ctx.createLinearGradient(0, -w, 0, w);
    g.addColorStop(0, "#b98cff"); g.addColorStop(0.5, "#6a3fb8"); g.addColorStop(1, "#3a2170");
    ctx.fillStyle = g; ctx.strokeStyle = UI.ink; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(L * 0.16, -w / 2, L * 0.84, w, w / 2); ctx.fill(); ctx.stroke();
    ctx.shadowColor = "rgba(0,0,0,0)";
    ctx.fillStyle = UI.gold;
    for (const t of [0.2, 0.74, 0.86]) { ctx.beginPath(); ctx.roundRect(L * t, -w * 0.62, w * 0.55, w * 1.24, w * 0.2); ctx.fill(); ctx.stroke(); }
    ctx.restore();
    // uç: atan ışık + yıldız + dönen kıvılcımlar
    const pulse = 0.75 + 0.25 * Math.sin(time * 8);
    const rg = ctx.createRadialGradient(x, y, 0, x, y, L * 0.38);
    rg.addColorStop(0, rgba(UI.goldLight, 0.75 * pulse)); rg.addColorStop(1, rgba(UI.goldLight, 0));
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(x, y, L * 0.38, 0, Math.PI * 2); ctx.fill();
    drawStar(x, y, L * 0.17 * (0.9 + 0.15 * pulse), "#fff6c8", time * 1.5);
    drawStar(x, y, L * 0.1, UI.goldLight, -time * 2);
    for (let k = 0; k < 3; k++) {
      const a = time * 3 + (k * Math.PI * 2) / 3, r = L * 0.26;
      drawStar(x + Math.cos(a) * r, y + Math.sin(a) * r, L * 0.05, "#ffffff", a);
    }
  }
  // İşaret eden el (artık kullanılmıyor; asa geldi). (x, y) parmağın ucu, u boyut
  function drawPointer(x, y, u) {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(-0.25);
    ctx.shadowColor = "rgba(0,0,0,0.45)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
    ctx.fillStyle = "#fff4e2"; ctx.strokeStyle = UI.ink; ctx.lineWidth = Math.max(2, u * 0.07); ctx.lineJoin = "round";
    const fw = u * 0.28;
    ctx.beginPath();
    ctx.roundRect(-fw / 2, 0, fw, u * 0.78, fw / 2);                               // işaret parmağı
    ctx.roundRect(-fw / 2 - u * 0.06, u * 0.52, u * 0.78, u * 0.62, u * 0.2);       // avuç
    ctx.fill();
    ctx.shadowColor = "rgba(0,0,0,0)";
    ctx.stroke();
    ctx.fill(); // kenar çizgilerinin birleştiği yer temiz kalsın
    ctx.beginPath(); ctx.roundRect(-fw / 2, 0, fw, u * 0.78, fw / 2); ctx.stroke();
    ctx.strokeStyle = "rgba(27,15,46,0.45)"; ctx.lineWidth = Math.max(1.2, u * 0.04);
    for (const k of [1, 2]) { const xx = -fw / 2 + fw + k * u * 0.15; ctx.beginPath(); ctx.moveTo(xx, u * 0.58); ctx.lineTo(xx, u * 0.78); ctx.stroke(); }
    ctx.restore();
  }
  function drawBox(i) {
    const B = G.boxes[i], v = bxv[i], s = G.slot;
    const ox = v.shakeT >= 0 ? Math.sin(v.shakeT * 52) * 6 * (1 - v.shakeT / 0.36) : 0;
    const bounce = v.bounceT >= 0 ? Math.sin((v.bounceT / 0.45) * Math.PI) * s * 0.08 : 0;
    const x1 = B.x1 + ox, x2 = B.x2 + ox, w = x2 - x1, y = B.baseY + bounce;
    const wallTop = y - s * 1.15, panelTop = y - s * 0.42, panelBot = y + s * 0.26;
    ctx.save();
    // dolan kutunun ışığı
    if (v.glow > 0 && v.glowC) {
      const g = ctx.createRadialGradient(B.cx + ox, y - s * 0.6, 0, B.cx + ox, y - s * 0.6, w * 0.8);
      g.addColorStop(0, rgba(v.glowC, 0.55 * v.glow)); g.addColorStop(1, rgba(v.glowC, 0));
      ctx.fillStyle = g; ctx.fillRect(x1 - w * 0.4, y - s * 2, w * 1.8, s * 3);
    }
    if (ART.crate) {
      // Midjourney kutusu (13 Ara): tamamı çiçeklerin arkasında, ön tahta ve yan direkler önlerinde çizilir.
      const img = ART.crate, iw = w * 1.04, ih = (iw * img.height) / img.width;
      const FRONT = 0.765, POST = 0.1; // ön tahtanın başladığı yükseklik, yan direklerin genişliği (görsele göre oran)
      const ix = B.cx + ox - iw / 2, iy = y + s * 0.05 - ih; // kutunun dibi saksıların dibinin biraz altında: saksı alttan taşmasın
      ctx.fillStyle = "rgba(0,0,0,0.38)";
      ctx.beginPath(); ctx.ellipse(B.cx + ox, iy + ih - s * 0.02, iw * 0.5, s * 0.12, 0, 0, Math.PI * 2); ctx.fill();
      ctx.drawImage(img, ix, iy, iw, ih);
      v.flowers.forEach((f) => { if (f && !f.fly) drawFlower(f, ox, v.bounceT); });
      const sw = img.width, sh = img.height;
      ctx.drawImage(img, 0, sh * FRONT, sw, sh * (1 - FRONT), ix, iy + ih * FRONT, iw, ih * (1 - FRONT));
      ctx.drawImage(img, 0, 0, sw * POST, sh * FRONT, ix, iy, iw * POST, ih * FRONT);
      ctx.drawImage(img, sw * (1 - POST), 0, sw * POST, sh * FRONT, ix + iw * (1 - POST), iy, iw * POST, ih * FRONT);
    } else {
      // gölge
      ctx.fillStyle = "rgba(0,0,0,0.35)";
      ctx.beginPath(); ctx.ellipse(B.cx + ox, panelBot + s * 0.06, w * 0.52, s * 0.12, 0, 0, Math.PI * 2); ctx.fill();
      // arka duvar (koyu iç)
      const bg = ctx.createLinearGradient(0, wallTop, 0, y);
      bg.addColorStop(0, "#3b2418"); bg.addColorStop(1, "#24140d");
      ctx.fillStyle = bg; ctx.strokeStyle = UI.ink; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(x1 + s * 0.06, wallTop, w - s * 0.12, y - wallTop, [s * 0.14, s * 0.14, 0, 0]); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "rgba(0,0,0,0.35)"; ctx.lineWidth = 1.5;
      for (const t of [0.36, 0.68]) { ctx.beginPath(); ctx.moveTo(x1 + s * 0.1, wallTop + (y - wallTop) * t); ctx.lineTo(x2 - s * 0.1, wallTop + (y - wallTop) * t); ctx.stroke(); }
      // arka sıra çizilmez (13 Ara: gözükmesin, sürpriz olsun); kutu boşalınca içinden yükselir
      // öndeki çiçekler
      v.flowers.forEach((f) => { if (f && !f.fly) drawFlower(f, ox, v.bounceT); });
      // ön tahta
      const pg = ctx.createLinearGradient(0, panelTop, 0, panelBot);
      pg.addColorStop(0, "#c48a52"); pg.addColorStop(0.5, "#9b6337"); pg.addColorStop(1, "#6e4024");
      ctx.fillStyle = pg; ctx.strokeStyle = UI.ink; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(x1, panelTop, w, panelBot - panelTop, s * 0.1); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(255,225,170,0.35)"; ctx.fillRect(x1 + s * 0.12, panelTop + 2, w - s * 0.24, 2);
      ctx.strokeStyle = "rgba(60,30,15,0.45)"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(x1 + s * 0.12, (panelTop + panelBot) / 2 + 1); ctx.lineTo(x2 - s * 0.12, (panelTop + panelBot) / 2 + 1); ctx.stroke();
      // altın köşe çivileri
      ctx.fillStyle = UI.gold;
      for (const x of [x1 + s * 0.16, x2 - s * 0.16]) for (const yy of [panelTop + s * 0.13, panelBot - s * 0.13]) { ctx.beginPath(); ctx.arc(x, yy, Math.max(1.5, s * 0.045), 0, Math.PI * 2); ctx.fill(); }
    }
    // boş gözler: tahtanın üstünde açık renk yer işareti
    bst.b[i].f.forEach((c, k) => {
      if (c) return;
      const p = boxSlot(i, k);
      ctx.fillStyle = "rgba(255,230,170,0.28)";
      ctx.beginPath(); ctx.ellipse(p.x + ox, panelTop + 1, s * 0.3, s * 0.08, 0, 0, Math.PI * 2); ctx.fill();
    });
    // seçili çiçeğin altında altın ışık
    if (bsel && bsel.i === i) {
      const p = boxSlot(i, bsel.a), pulse = 0.55 + Math.sin(time * 6) * 0.2;
      ctx.globalAlpha *= pulse; ctx.fillStyle = UI.goldLight;
      ctx.beginPath(); ctx.roundRect(p.x + ox - s * 0.38, panelTop - 3, s * 0.76, 5, 2.5); ctx.fill();
    }
    ctx.restore();
  }
  // Raf görseli (Midjourney): uçlar bozulmasın diye 3 parça çizilir (sol uç, uzayan orta, sağ uç).
  // Kısa yardımcı raf aynı görselin mor boyanmış hali.
  let shelfPurple = null;
  const SHELF_PURPLE = false;
  function drawShelfArt(x1, x2, y, small, height) {
    let img = ART.shelf;
    if (small && SHELF_PURPLE) { // 12 Ara: kısa raf da aynı tahta (mor boya kapalı)
      if (!shelfPurple) {
        const c = document.createElement("canvas"); c.width = img.width; c.height = img.height;
        const g = c.getContext("2d"); g.drawImage(img, 0, 0);
        g.globalCompositeOperation = "source-atop"; g.fillStyle = "rgba(110,60,190,0.5)"; g.fillRect(0, 0, c.width, c.height);
        shelfPurple = c;
      }
      img = shelfPurple;
    }
    const sw = img.width, sh = img.height, top = 0.33; // tahtanın üst yüzeyi görselin %33'ünde: çiçekler oraya oturur
    const hd = height || Math.max(16, G.slot * 0.6), k = hd / sh;
    const cap = 110, capD = Math.min(cap * k, (x2 - x1) * 0.25);
    const dy = y - sh * top * k;
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.35)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 4;
    ctx.drawImage(img, 0, 0, cap, sh, x1, dy, capD, hd);
    ctx.drawImage(img, cap, 0, sw - cap * 2, sh, x1 + capD - 0.5, dy, x2 - x1 - capD * 2 + 1, hd);
    ctx.drawImage(img, sw - cap, 0, cap, sh, x2 - capD, dy, capD, hd);
    ctx.restore();
  }
  // Çiçek türleri: her renk ayrı şekil (renkleri ayırt edemeyen oyuncu şekilden tanısın).
  const FLOWER_KIND = { B: "bell", P: "tulip", V: "star", G: "herb", Y: "sun", O: "round", R: "rose", W: "daisy", C: "round", T: "star" };
  function drawFlower(f, ox, bounceT) {
    if (f.a <= 0) return;
    const s = G.fs * (f.s || 1);
    const bounce = bounceT >= 0 ? Math.sin((bounceT / 0.45) * Math.PI) * 0.12 : 0;
    const col = POTION[f.c] || "#ffffff";
    const ink = "rgba(27,15,46,0.85)", lw = Math.max(1.2, s * 0.025);
    ctx.save();
    ctx.globalAlpha = f.a;
    ctx.translate(f.x + ox, f.y + f.lift);
    ctx.rotate(f.rot || 0);
    ctx.scale(1 - bounce * 0.5, 1 + bounce);
    const art = ART["flower_" + f.c];
    if (art) { // Midjourney çiçeği: saksının dibi rafa oturur
      const h = s * 1.12, w = (h * art.width) / art.height;
      ctx.drawImage(art, -w / 2, -h, w, h);
      ctx.restore();
      return;
    }
    ctx.lineJoin = "round"; ctx.lineCap = "round";
    // saksı: lacivert, altın ağızlı
    const pw = s * 0.46, ph = s * 0.3, rimH = s * 0.075;
    ctx.beginPath();
    ctx.moveTo(-pw / 2, -ph + rimH); ctx.lineTo(pw / 2, -ph + rimH); ctx.lineTo(pw * 0.36, 0); ctx.lineTo(-pw * 0.36, 0); ctx.closePath();
    let g = ctx.createLinearGradient(-pw / 2, 0, pw / 2, 0);
    g.addColorStop(0, "#3a3f8c"); g.addColorStop(0.45, "#2a2e6e"); g.addColorStop(1, "#14173f");
    ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = lw; ctx.stroke();
    g = ctx.createLinearGradient(0, -ph, 0, -ph + rimH);
    g.addColorStop(0, UI.goldLight); g.addColorStop(1, UI.goldDark);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.roundRect(-pw * 0.56, -ph, pw * 1.12, rimH, rimH * 0.45); ctx.fill(); ctx.stroke();
    const kind = FLOWER_KIND[f.c] || "round";
    const by = -s * 0.7, R = s * 0.25;
    // sap ve yapraklar
    if (kind !== "herb") {
      ctx.strokeStyle = "#1f8a46"; ctx.lineWidth = Math.max(2, s * 0.055);
      ctx.beginPath(); ctx.moveTo(0, -ph); ctx.quadraticCurveTo(s * 0.03, (by - ph) / 2, 0, by + R * 0.4); ctx.stroke();
      ctx.fillStyle = "#2fbf62"; ctx.strokeStyle = ink; ctx.lineWidth = lw * 0.8;
      for (const d of [-1, 1]) {
        ctx.beginPath(); ctx.ellipse(d * s * 0.09, -ph - s * 0.09 - (d > 0 ? s * 0.05 : 0), s * 0.1, s * 0.04, d * -0.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    }
    const fillGloss = (cx, cy, r, c) => {
      const gg = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.45, r * 0.1, cx, cy, r * 1.2);
      gg.addColorStop(0, lighten(c, 0.55)); gg.addColorStop(0.5, c); gg.addColorStop(1, darken(c, 0.3));
      return gg;
    };
    ctx.save(); ctx.translate(0, by);
    ctx.strokeStyle = ink; ctx.lineWidth = lw;
    const petals = (n, dist, rx, ry, c, rot0) => {
      for (let k = 0; k < n; k++) {
        const a = rot0 + (k / n) * Math.PI * 2;
        ctx.beginPath(); ctx.ellipse(Math.cos(a) * dist, Math.sin(a) * dist, rx, ry, a, 0, Math.PI * 2);
        ctx.fillStyle = fillGloss(Math.cos(a) * dist, Math.sin(a) * dist, rx, c); ctx.fill(); ctx.stroke();
      }
    };
    const center = (r, c) => { ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fillStyle = fillGloss(0, 0, r, c); ctx.fill(); ctx.stroke(); };
    if (kind === "bell") { // çan çiçeği
      ctx.beginPath();
      ctx.moveTo(-R * 0.9, R * 0.6);
      ctx.bezierCurveTo(-R * 0.95, -R * 0.75, R * 0.95, -R * 0.75, R * 0.9, R * 0.6);
      ctx.quadraticCurveTo(R * 0.6, R * 0.32, R * 0.3, R * 0.68);
      ctx.quadraticCurveTo(0, R * 0.36, -R * 0.3, R * 0.68);
      ctx.quadraticCurveTo(-R * 0.6, R * 0.32, -R * 0.9, R * 0.6);
      ctx.closePath(); ctx.fillStyle = fillGloss(0, 0, R, col); ctx.fill(); ctx.stroke();
    } else if (kind === "tulip") { // lale
      ctx.beginPath();
      ctx.moveTo(-R * 0.82, -R * 0.6); ctx.lineTo(-R * 0.38, -R * 0.2); ctx.lineTo(0, -R * 0.82); ctx.lineTo(R * 0.38, -R * 0.2); ctx.lineTo(R * 0.82, -R * 0.6);
      ctx.bezierCurveTo(R * 0.95, R * 0.6, R * 0.45, R * 0.85, 0, R * 0.85);
      ctx.bezierCurveTo(-R * 0.45, R * 0.85, -R * 0.95, R * 0.6, -R * 0.82, -R * 0.6);
      ctx.closePath(); ctx.fillStyle = fillGloss(0, 0, R, col); ctx.fill(); ctx.stroke();
    } else if (kind === "star") { // süsen: sivri yapraklar
      petals(6, R * 0.5, R * 0.55, R * 0.22, col, -Math.PI / 2);
      center(R * 0.22, "#FFD21F");
    } else if (kind === "herb") { // sihirli ot: yuvarlak parlak yapraklar
      ctx.strokeStyle = "#1f8a46"; ctx.lineWidth = Math.max(2, s * 0.05);
      ctx.beginPath(); ctx.moveTo(0, -ph - by); ctx.lineTo(0, R * 0.2); ctx.stroke();
      ctx.strokeStyle = ink; ctx.lineWidth = lw;
      for (const [x, y, r] of [[-R * 0.62, R * 0.45, R * 0.42], [R * 0.62, R * 0.45, R * 0.42], [-R * 0.45, -R * 0.25, R * 0.45], [R * 0.45, -R * 0.25, R * 0.45], [0, -R * 0.62, R * 0.45]]) {
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = fillGloss(x, y, r, col); ctx.fill(); ctx.stroke();
      }
    } else if (kind === "sun") { // ayçiçeği
      petals(12, R * 0.62, R * 0.4, R * 0.15, col, 0);
      center(R * 0.48, "#7a4a1c");
    } else if (kind === "daisy") { // papatya
      petals(10, R * 0.6, R * 0.42, R * 0.14, col, 0);
      center(R * 0.28, "#FFC94A");
    } else if (kind === "rose") { // gül
      center(R * 0.85, col);
      ctx.strokeStyle = rgba(darken(col, 0.45), 0.9); ctx.lineWidth = lw * 1.1;
      ctx.beginPath(); ctx.arc(0, 0, R * 0.55, Math.PI * 0.1, Math.PI * 1.3); ctx.stroke();
      ctx.beginPath(); ctx.arc(R * 0.05, R * 0.05, R * 0.3, Math.PI * 0.9, Math.PI * 2.2); ctx.stroke();
      ctx.beginPath(); ctx.arc(-R * 0.05, 0, R * 0.12, 0, Math.PI * 1.5); ctx.stroke();
    } else { // kadife çiçeği: yuvarlak katlı
      petals(10, R * 0.58, R * 0.34, R * 0.3, col, 0);
      petals(7, R * 0.28, R * 0.25, R * 0.22, lighten(col, 0.2), 0.3);
      center(R * 0.16, darken(col, 0.2));
    }
    ctx.restore();
    ctx.restore();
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
    if (isFlower()) updateBoxes(dt, k);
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

  // Arka plan görselinde canlandırılan yerler (görsele göre oranlar)
  const BG_SPOTS = { window: { u1: 0.345, u2: 0.63, v1: 0.25, v2: 0.76 }, candle: { u: 0.851, v: 0.442 } };
  const WINDOW_STARS = Array.from({ length: 28 }, () => ({ u: Math.random(), v: Math.random(), sp: 0.6 + Math.random() * 1.4, ph: Math.random() * 6.28, r: Math.random() }));

  function drawBackground(home) {
    // çiçek bölümlerinin kendi arka planı (sort/art/background_flower.jpg); yoksa normal oyun arka planı
    const flowerBg = !home && isFlower() && ART.background_flower;
    const bg = home ? ART.background_home || ART.background : flowerBg || ART.background;
    if (bg) {
      const img = bg, s = Math.max(W / img.width, H / img.height);
      const ox = (W - img.width * s) / 2, oy = (H - img.height * s) / 2, bw = img.width * s, bh = img.height * s;
      ctx.drawImage(img, ox, oy, bw, bh);
      // görseldeki bir noktayı ekrana çevir (u, v: 0-1)
      const at = (u, v) => [ox + u * bw, oy + v * bh];
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      // penceredeki yıldızlar yavaşça parıldar
      const win = BG_SPOTS.window;
      for (const st of flowerBg ? [] : WINDOW_STARS) {
        const a = Math.pow(Math.max(0, Math.sin(time * st.sp + st.ph)), 3);
        if (a < 0.02) continue;
        const [x, y] = at(win.u1 + (win.u2 - win.u1) * st.u, win.v1 + (win.v2 - win.v1) * st.v);
        const r = (1 + st.r * 1.6) * (0.6 + a * 0.6);
        ctx.fillStyle = `rgba(200,220,255,${a * 0.9})`;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        if (st.r > 0.7 && a > 0.6) { ctx.fillStyle = `rgba(220,235,255,${(a - 0.6) * 1.2})`; ctx.fillRect(x - r * 3, y - 0.5, r * 6, 1); ctx.fillRect(x - 0.5, y - r * 3, 1, r * 6); }
      }
      // mum: titreyen sıcak ışık
      if (!home && !flowerBg) {
        const [cx, cy] = at(BG_SPOTS.candle.u, BG_SPOTS.candle.v);
        const fl = 0.75 + 0.12 * Math.sin(time * 9.3) + 0.08 * Math.sin(time * 23.7 + 1.3) + 0.05 * Math.sin(time * 4.1);
        const R = bw * 0.16 * fl;
        const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
        cg.addColorStop(0, `rgba(255,190,90,${0.42 * fl})`); cg.addColorStop(0.35, `rgba(255,140,50,${0.16 * fl})`); cg.addColorStop(1, "rgba(255,120,40,0)");
        ctx.fillStyle = cg; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
        const fr = bw * 0.012 * fl;
        const sway = Math.sin(time * 7.1) * fr * 0.25;
        const fg = ctx.createRadialGradient(cx + sway, cy - fr * 0.4, 0, cx + sway, cy - fr * 0.4, fr * 2.2);
        fg.addColorStop(0, `rgba(255,245,200,${0.65 * fl})`); fg.addColorStop(1, "rgba(255,200,100,0)");
        ctx.fillStyle = fg; ctx.beginPath(); ctx.ellipse(cx + sway, cy - fr * 0.4, fr * 1.3, fr * 2.4, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      if (!home) {
        // şişelerin arkası (pencere) biraz kararsın, şişeler öne çıksın
        const sy = G.areaTop != null ? G.areaTop : H * 0.3, sh = G.areaBot != null ? G.areaBot - sy : H * 0.4;
        const dg = ctx.createRadialGradient(W / 2, sy + sh / 2, 0, W / 2, sy + sh / 2, Math.max(W, sh) * 0.75);
        dg.addColorStop(0, "rgba(8,6,28,0.45)"); dg.addColorStop(1, "rgba(8,6,28,0.12)");
        ctx.fillStyle = dg; ctx.fillRect(0, 0, W, H);
      }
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

  // Kazan ağzı (iksir yüzeyi). Görsel varsa ağız görseldeki yere göre ölçüldü.
  const CAULDRON_MOUTH = { x: 0.51, y: 0.098, rx: 0.29, ry: 0.055 };
  const CAULDRON_SHOW = 0.5; // görselin ne kadarı ekranda kalsın
  // Kazan görselinin ekrandaki yeri: altı ekranın dibine oturur, biraz büyük çizilir.
  // Sadece üst yarısı görünür: alt yarısı ekranın altından taşar, böylece ağız daha büyük görünür.
  function cauldronRect() {
    const ar = ART.cauldron.width / ART.cauldron.height;
    const ih = Math.min(G.cauldH * 1.95, (G.gw * 0.5) / ar), iw = ar * ih; // 13 Ara: iki yanda booster yeri
    return { ix: G.cauldCx - iw / 2, iy: H - ih * CAULDRON_SHOW, iw, ih };
  }
  function cauldronMouth() {
    const cx = G.cauldCx, cy = G.cauldCy, w = G.cw, h = G.cauldH;
    if (ART.cauldron) {
      const { ix, iy, iw, ih } = cauldronRect(), m = CAULDRON_MOUTH;
      return { x: ix + iw * m.x, y: iy + ih * m.y, rx: iw * m.rx, ry: ih * m.ry };
    }
    return { x: cx, y: cy - h * 0.22, rx: w * 0.42, ry: h * 0.1 };
  }

  function drawCauldron() {
    const cx = G.cauldCx, cy = G.cauldCy, w = G.cw, h = G.cauldH;
    // alttaki büyü ışığı
    const gl = ctx.createRadialGradient(cx, cy + h * 0.3, 0, cx, cy + h * 0.3, w * 0.8);
    gl.addColorStop(0, rgba(cauldron.glow > 0 ? UI.gold : "#b26bff", 0.28 + cauldron.glow * 0.25)); gl.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gl; ctx.fillRect(cx - w, cy - h * 0.6, w * 2, h * 1.4);
    const M = cauldronMouth();
    const rimY = M.y, lx = M.x, lw = M.rx, lh = M.ry;
    if (ART.cauldron) {
      const { ix, iy, iw, ih } = cauldronRect();
      ctx.drawImage(ART.cauldron, ix, iy, iw, ih);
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
    ctx.save();
    ctx.beginPath(); ctx.ellipse(lx, rimY, lw, lh, 0, 0, Math.PI * 2); ctx.clip();
    const lg = ctx.createRadialGradient(lx - lw * 0.3, rimY - lh * 0.3, 0, lx, rimY, lw);
    lg.addColorStop(0, lighten(cauldron.color, 0.45)); lg.addColorStop(1, cauldron.color);
    ctx.fillStyle = lg; ctx.fillRect(lx - lw, rimY - lh, lw * 2, lh * 2);
    for (const r of cauldron.ripples) {
      const p = r.t / 0.8;
      ctx.strokeStyle = rgba(lighten(r.color, 0.4), 1 - p); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(lx, rimY, lw * p, lh * p, 0, 0, Math.PI * 2); ctx.stroke();
    }
    for (const b of cauldron.bubbles) {
      const p = b.t / b.max;
      ctx.fillStyle = rgba(lighten(cauldron.color, 0.55), 0.8 * (1 - p));
      ctx.beginPath(); ctx.arc(lx + b.x * lw, rimY - p * lh * 0.6, (b.r * w) * (0.6 + p), 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    if (!ART.cauldron) {
      ctx.lineWidth = Math.max(3, h * 0.05); ctx.strokeStyle = UI.ink;
      ctx.beginPath(); ctx.ellipse(cx, rimY, w * 0.47, h * 0.12, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = Math.max(2, h * 0.035); ctx.strokeStyle = UI.gold;
      ctx.beginPath(); ctx.ellipse(cx, rimY, w * 0.47, h * 0.12, 0, 0, Math.PI * 2); ctx.stroke();
    }
    if (cauldron.glow > 0) {
      const rg = ctx.createRadialGradient(lx, rimY, 0, lx, rimY, w * 0.7);
      rg.addColorStop(0, rgba(UI.goldLight, 0.45 * cauldron.glow)); rg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = rg; ctx.fillRect(cx - w, rimY - w, w * 2, w * 2);
    }
  }

  // Bölüm sonunda raflar bir anda yok olmasın: 0,8 saniyede solup hafifçe aşağı kayar (oyuncu geri bildirimi, 13 Ara).
  const shelfFade = () => (finale ? clamp(1 - (time - (finale.t0 ?? time)) / 0.8, 0, 1) : 1);
  function drawShelves() {
    const fa = shelfFade();
    if (fa <= 0) return;
    ctx.save();
    ctx.globalAlpha *= fa; ctx.translate(0, (1 - fa) * 10);
    drawShelvesInner();
    ctx.restore();
  }
  function drawShelvesInner() {
    if (ART.shelf) { // çiçek rafıyla aynı raf görseli
      for (const s of G.shelves) drawShelfArt(Math.max(G.gx + 6, s.x1), Math.min(G.gx + G.gw - 6, s.x2), s.y + 2, false, Math.max(18, G.bw * 0.6));
      return;
    }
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
    const S = v.S || G.shape;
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
      ctx.beginPath(); ctx.ellipse(v.hx, v.hy + G.bh / 2, S.bw * (0.46 - lift * 0.1), G.bh * 0.025, 0, 0, Math.PI * 2); ctx.fill();
    }
    // arka hale (koyu zeminde mavi/mor kaybolmasın)
    const magic = state.mix[i] && !state.corked[i];
    const haloC = v.glow > 0 && state.b[i].length ? POTION[state.b[i][0]] : magic ? "#d08bff" : "#a58cff";
    const ha = v.glow > 0 ? 0.18 + v.glow * 0.3 : magic ? 0.34 + Math.sin(time * 3) * 0.08 : 0.13;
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

    const o = S.outer, ih = S.inner;
    // cam arka yüz: kenarlarda biraz daha görünür, ortası şeffaf
    bottlePath(S.outer);
    const bk = ctx.createLinearGradient(-o.halfW, 0, o.halfW, 0);
    bk.addColorStop(0, "rgba(190,200,255,0.16)"); bk.addColorStop(0.5, "rgba(190,200,255,0.04)"); bk.addColorStop(1, "rgba(190,200,255,0.13)");
    ctx.fillStyle = bk; ctx.fill();
    if (magic) { // sihirli şişe: mor cam + içten parlama
      bottlePath(S.outer);
      const mg = ctx.createRadialGradient(0, G.bh * 0.1, 0, 0, G.bh * 0.1, G.bh * 0.5);
      mg.addColorStop(0, `rgba(215,150,255,${0.42 + 0.1 * Math.sin(time * 3)})`); mg.addColorStop(1, "rgba(150,70,240,0.22)");
      ctx.fillStyle = mg; ctx.fill();
    }

    // sıvı
    const rp = rotatedPoly(v.angle, S);
    const fogMarks = [];
    ctx.save();
    bottlePath(S.inner); ctx.clip();
    ctx.rotate(-v.angle);
    let cum = 0, prevL = rp.maxY + 2, topL = null, topC = null;
    for (const layer of v.vis) {
      if (layer.a <= 0.002) continue;
      cum += layer.a;
      const L = levelFor(rp.p, cum * S.unitArea, rp.minY, rp.maxY);
      if (layer.c === "?") { // sisli birim: koyu mor sis
        const fg = ctx.createLinearGradient(0, L, 0, prevL);
        fg.addColorStop(0, "#5a4a86"); fg.addColorStop(1, "#2f2550");
        ctx.fillStyle = fg;
        fogMarks.push((L + prevL) / 2);
      } else ctx.fillStyle = POTION[layer.c];
      ctx.fillRect(-G.bh, L, G.bh * 2, prevL - L + 0.8);
      // katman sınırında ince koyu çizgi (renkler birbirine karışmış gibi durmasın)
      if (prevL < rp.maxY) { ctx.fillStyle = "rgba(20,0,40,0.18)"; ctx.fillRect(-G.bh, prevL - 0.6, G.bh * 2, 1.2); }
      prevL = L; topL = L; topC = layer.c;
    }
    // sisli birimlerde dönen duman ve soru işareti
    for (const fy of fogMarks) {
      const uh = S.unitArea / (2 * S.inner.halfW);
      for (let k = 0; k < 3; k++) {
        const ph = time * 0.8 + k * 2.1 + fy * 0.05;
        ctx.fillStyle = `rgba(200,185,255,${0.10 + 0.06 * Math.sin(ph * 1.7)})`;
        ctx.beginPath(); ctx.ellipse(Math.sin(ph) * S.inner.halfW * 0.45, fy + Math.cos(ph * 1.3) * uh * 0.15, S.inner.halfW * 0.5, uh * 0.28, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.font = `400 ${Math.round(Math.min(uh * 0.8, S.bw * 0.42))}px ${FONT}`;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillStyle = "rgba(240,230,255,0.9)";
      ctx.fillText("?", 0, fy + 1);
    }
    // yaldız: sıvının içinde yavaşça yükselen, parıldayan minik pullar
    if (topL !== null) {
      if (!v.glitter) v.glitter = Array.from({ length: 16 }, () => ({ u: Math.random(), w: Math.random(), sp: 0.04 + Math.random() * 0.07, ph: Math.random() * 6.28, r: 0.5 + Math.random() }));
      let mnX = Infinity, mxX = -Infinity;
      for (const q of rp.p) { mnX = Math.min(mnX, q[0]); mxX = Math.max(mxX, q[0]); }
      const depth = rp.maxY - topL;
      for (const g of v.glitter) {
        const f = 1 - ((g.w + time * g.sp) % 1);
        const gy = topL + depth * (0.04 + f * 0.92);
        const gx = mnX + (mxX - mnX) * (0.12 + g.u * 0.76) + Math.sin(time * 1.3 + g.ph) * G.bw * 0.03;
        const tw = Math.max(0, Math.sin(time * 3.2 + g.ph * 3));
        const a = 0.25 + tw * 0.75, rr = G.bw * 0.028 * g.r * (0.7 + tw * 0.6);
        ctx.fillStyle = `rgba(255,250,225,${a})`;
        ctx.beginPath(); ctx.arc(gx, gy, rr, 0, Math.PI * 2); ctx.fill();
        if (tw > 0.85) { // parlayan pulda küçük yıldız ışını
          ctx.fillStyle = `rgba(255,255,255,${(tw - 0.85) * 5})`;
          ctx.fillRect(gx - rr * 3, gy - rr * 0.25, rr * 6, rr * 0.5);
          ctx.fillRect(gx - rr * 0.25, gy - rr * 3, rr * 0.5, rr * 6);
        }
      }
    }
    ctx.restore();
    if (topL !== null) {
      // silindir hacmi: sol kenar koyu, sol-orta parlak, sağ taraf gölgede (şişeyle birlikte döner)
      ctx.save();
      bottlePath(S.inner); ctx.clip();
      ctx.save(); ctx.rotate(-v.angle);
      ctx.beginPath(); ctx.rect(-G.bh, topL, G.bh * 2, rp.maxY - topL + 2); ctx.restore();
      ctx.clip();
      const g = ctx.createLinearGradient(-ih.halfW, 0, ih.halfW, 0);
      g.addColorStop(0, "rgba(10,0,30,0.30)"); g.addColorStop(0.2, "rgba(255,255,255,0.20)"); g.addColorStop(0.42, "rgba(255,255,255,0.03)");
      g.addColorStop(0.75, "rgba(10,0,30,0.10)"); g.addColorStop(1, "rgba(10,0,30,0.42)");
      ctx.fillStyle = g; ctx.fillRect(-G.bw, -G.bh, G.bw * 2, G.bh * 2);
      // alt köşelerde koyuluk
      const gb = ctx.createLinearGradient(0, ih.bot - G.bh * 0.12, 0, ih.bot);
      gb.addColorStop(0, "rgba(10,0,30,0)"); gb.addColorStop(1, "rgba(10,0,30,0.25)");
      ctx.fillStyle = gb; ctx.fillRect(-G.bw, ih.bot - G.bh * 0.12, G.bw * 2, G.bh * 0.13);
      ctx.restore();
      // yüzey (menisküs): ince parlak çizgi + hafif açık bant
      ctx.save();
      bottlePath(S.inner); ctx.clip();
      ctx.rotate(-v.angle);
      ctx.fillStyle = rgba(lighten(POTION[topC], 0.35), 0.55);
      ctx.fillRect(-G.bh, topL, G.bh * 2, Math.max(2, G.bh * 0.03));
      ctx.fillStyle = rgba(lighten(POTION[topC], 0.75), 0.95);
      ctx.fillRect(-G.bh, topL, G.bh * 2, Math.max(1, G.bh * 0.008));
      ctx.restore();
    }

    // ---- cam ön yüz (11 Ara, Midjourney şişelerindeki gibi kalın, parlak cam) ----
    const bw = S.bw, bh = G.bh;
    ctx.save();
    bottlePath(S.outer); ctx.clip();
    // boş kısımda hafif buzlu cam: koyu zeminde boş şişe kaybolmasın
    const emptyTo = topL !== null ? topL : ih.bot;
    ctx.save(); ctx.rotate(-v.angle);
    const fr = ctx.createLinearGradient(0, o.top, 0, emptyTo);
    fr.addColorStop(0, "rgba(210,225,255,0.10)"); fr.addColorStop(1, "rgba(210,225,255,0.05)");
    ctx.fillStyle = fr; ctx.fillRect(-bh, o.top - bh, bh * 2, emptyTo - o.top + bh);
    ctx.restore();
    // cam kalınlığı: kenarlarda parlak bant (sol soğuk beyaz, sağ sıcak mum ışığı)
    const edge = ctx.createLinearGradient(-o.halfW, 0, o.halfW, 0);
    edge.addColorStop(0, "rgba(240,245,255,0.75)"); edge.addColorStop(0.18, "rgba(235,240,255,0.25)");
    edge.addColorStop(0.5, "rgba(235,240,255,0.10)"); edge.addColorStop(0.82, "rgba(255,214,150,0.30)"); edge.addColorStop(1, "rgba(255,200,120,0.75)");
    bottlePath(S.outer); ctx.lineJoin = "round";
    ctx.strokeStyle = edge; ctx.lineWidth = S.t * 2.4; ctx.stroke();
    // camın iç yüzü: ince koyu çizgi (kalın cam hissi)
    bottlePath(S.inner); ctx.strokeStyle = "rgba(20,10,50,0.22)"; ctx.lineWidth = Math.max(1, bw * 0.018); ctx.stroke();
    // dipteki kalın cam: parlak alt kavis
    const base = ctx.createLinearGradient(0, ih.bot - bh * 0.02, 0, o.bot);
    base.addColorStop(0, "rgba(255,255,255,0.08)"); base.addColorStop(1, "rgba(255,255,255,0.45)");
    ctx.fillStyle = base; ctx.fillRect(-o.halfW, ih.bot - 1, o.halfW * 2, o.bot - ih.bot + 2);
    ctx.strokeStyle = "rgba(255,255,255,0.55)"; ctx.lineWidth = Math.max(1, bw * 0.02);
    ctx.beginPath(); ctx.ellipse(0, ih.bot - bh * 0.012, ih.halfW * 0.78, bh * 0.02, 0, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    // pencere yansıması: solda geniş yumuşak bant + üstünde keskin ince parlama
    const hlTop = o.yb + bh * 0.015, hlH = (o.bot - o.yb) * 0.84;
    const wide = ctx.createLinearGradient(-o.halfW, 0, -o.halfW * 0.2, 0);
    wide.addColorStop(0, "rgba(255,255,255,0)"); wide.addColorStop(0.45, "rgba(225,235,255,0.20)"); wide.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = wide; ctx.fillRect(-o.halfW, hlTop, o.halfW * 0.8, hlH);
    const hl = ctx.createLinearGradient(0, hlTop, 0, hlTop + hlH);
    hl.addColorStop(0, "rgba(255,255,255,0)"); hl.addColorStop(0.12, "rgba(255,255,255,0.95)");
    hl.addColorStop(0.55, "rgba(255,255,255,0.45)"); hl.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = hl;
    ctx.beginPath(); ctx.roundRect(-o.halfW * 0.68, hlTop, bw * 0.08, hlH, bw * 0.04); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.55)"; // kısa ikinci çizgi
    ctx.beginPath(); ctx.roundRect(-o.halfW * 0.44, hlTop + hlH * 0.06, bw * 0.03, hlH * 0.22, bw * 0.015); ctx.fill();
    // sağda sıcak ince yansıma (mumların ışığı)
    const hr = ctx.createLinearGradient(0, hlTop, 0, hlTop + hlH);
    hr.addColorStop(0, "rgba(255,210,140,0)"); hr.addColorStop(0.5, "rgba(255,215,150,0.45)"); hr.addColorStop(1, "rgba(255,210,140,0)");
    ctx.fillStyle = hr;
    ctx.beginPath(); ctx.roundRect(o.halfW * 0.6, hlTop + hlH * 0.08, bw * 0.045, hlH * 0.8, bw * 0.02); ctx.fill();
    // omuzlarda ışık: sol beyaz nokta, sağ sıcak kavis
    const sp = ctx.createRadialGradient(-o.halfW * 0.45, o.yb - bh * 0.005, 0, -o.halfW * 0.45, o.yb - bh * 0.005, bw * 0.16);
    sp.addColorStop(0, "rgba(255,255,255,0.95)"); sp.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sp; ctx.fillRect(-o.halfW, o.ys - bh * 0.05, o.halfW, bh * 0.15);
    // boyunda dikey parlama
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.beginPath(); ctx.roundRect(-o.halfN * 0.6, o.top + bh * 0.01, bw * 0.035, o.ys - o.top, bw * 0.017); ctx.fill();
    ctx.restore();
    // dış hat: koyu ince çizgi + üstünde açık cam kenarı
    bottlePath(S.outer);
    ctx.strokeStyle = "rgba(10,5,35,0.40)"; ctx.lineWidth = Math.max(1.5, bw * 0.032); ctx.stroke();
    ctx.strokeStyle = "rgba(240,245,255,0.6)"; ctx.lineWidth = Math.max(1, bw * 0.014); ctx.stroke();
    // boyun bileziği (ağzın altında kalın cam halka)
    const lipW = o.halfN * 2.35, lipY = -bh / 2;
    const colW = o.halfN * 2.18, colY = lipY + S.lipH * 1.05, colH = S.lipH * 0.6;
    const glassRing = (x0, y0, w, h, r) => {
      const g = ctx.createLinearGradient(x0, 0, x0 + w, 0);
      g.addColorStop(0, "rgba(200,215,255,0.70)"); g.addColorStop(0.25, "rgba(255,255,255,0.95)"); g.addColorStop(0.5, "rgba(215,225,255,0.45)");
      g.addColorStop(0.8, "rgba(255,215,160,0.65)"); g.addColorStop(1, "rgba(200,170,140,0.75)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x0, y0, w, h, r); ctx.fill();
      ctx.strokeStyle = "rgba(10,5,35,0.38)"; ctx.lineWidth = Math.max(1, bw * 0.024); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.8)"; // üst kenarda ince parlama
      ctx.fillRect(x0 + w * 0.12, y0 + h * 0.14, w * 0.6, Math.max(1, h * 0.16));
    };
    glassRing(-colW / 2, colY, colW, colH, colH * 0.45);
    glassRing(-lipW / 2, lipY, lipW, S.lipH, S.lipH * 0.45);

    // tıpa
    if (v.cork) {
      const cw = o.halfN * 1.85, ch = G.bh * 0.12;
      const cy0 = lipY - ch * 0.55 + v.corkY;
      const cg = ctx.createLinearGradient(-cw / 2, 0, cw / 2, 0);
      cg.addColorStop(0, "#8a5a32"); cg.addColorStop(0.3, "#d9a26a"); cg.addColorStop(0.55, "#c48a52"); cg.addColorStop(1, "#7a4c28");
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.roundRect(-cw / 2, cy0, cw, ch, cw * 0.18); ctx.fill();
      ctx.strokeStyle = "rgba(60,30,10,0.55)"; ctx.lineWidth = Math.max(1, bw * 0.025); ctx.stroke();
      // mantar dokusu
      ctx.fillStyle = "rgba(90,50,20,0.35)";
      for (let k = 0; k < 6; k++) { const px = (((k * 37) % 10) / 10 - 0.45) * cw * 0.8, py = cy0 + ch * (0.25 + ((k * 53) % 10) / 16); ctx.beginPath(); ctx.arc(px, py, Math.max(0.8, cw * 0.035), 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = "rgba(255,225,180,0.55)";
      ctx.beginPath(); ctx.roundRect(-cw / 2 + cw * 0.1, cy0 + ch * 0.1, cw * 0.8, ch * 0.16, ch * 0.08); ctx.fill();
      if (v.corkY > -1) {
        ctx.fillStyle = UI.gold;
        ctx.beginPath(); ctx.roundRect(-o.halfN * 1.05, o.ys - G.bh * 0.045, o.halfN * 2.1, G.bh * 0.03, 2); ctx.fill();
      }
    }
    if (state.funnel[i] && !v.cork) drawFunnel(S, lipY);
    if (magic) drawMagicFlask(S, lipY, state.mix[i]);
    if (state.caps[i] > state.cap && state.big8 && !state.corked[i]) drawBigBadge(S, lipY, state.big8[0]);
    const vineA = state.lock[i] ? 1 : v.vineA || 0;
    if (vineA > 0) drawVine(S, vineA, state.lock[i] || v.vineC, v);
    ctx.restore();
  }

  // ---------- Objeler: çizim ve efektler ----------
  // Huni şişe: ağzında altın huni (içine dökülür, dışına dökülmez)
  function drawFunnel(S, lipY) {
    const o = S.outer, top = lipY - G.bh * 0.2, wTop = o.halfN * 4.2, wBot = o.halfN * 1.5;
    const g = ctx.createLinearGradient(-wTop / 2, 0, wTop / 2, 0);
    g.addColorStop(0, UI.goldDark); g.addColorStop(0.3, UI.goldLight); g.addColorStop(0.6, UI.gold); g.addColorStop(1, UI.goldDark);
    ctx.fillStyle = g; ctx.strokeStyle = UI.ink; ctx.lineWidth = Math.max(1.5, S.bw * 0.03); ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(-wTop / 2, top); ctx.lineTo(wTop / 2, top); ctx.lineTo(wBot / 2, lipY + S.lipH * 0.4); ctx.lineTo(-wBot / 2, lipY + S.lipH * 0.4);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(40,20,10,0.55)"; // huninin içi
    ctx.beginPath(); ctx.ellipse(0, top, wTop / 2 * 0.86, G.bh * 0.022, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.6)";
    ctx.fillRect(-wTop * 0.32, top + G.bh * 0.03, wTop * 0.08, G.bh * 0.08);
    // aşağı ok
    const ay = top - G.bh * 0.11, as = S.bw * 0.16, bob = Math.sin(time * 3) * G.bh * 0.012;
    ctx.fillStyle = UI.goldLight; ctx.strokeStyle = UI.ink; ctx.lineWidth = Math.max(1.2, S.bw * 0.025);
    ctx.beginPath(); ctx.moveTo(-as * 0.45, ay - as + bob); ctx.lineTo(as * 0.45, ay - as + bob); ctx.lineTo(as * 0.45, ay - as * 0.2 + bob); ctx.lineTo(as, ay - as * 0.2 + bob);
    ctx.lineTo(0, ay + as * 0.6 + bob); ctx.lineTo(-as, ay - as * 0.2 + bob); ctx.lineTo(-as * 0.45, ay - as * 0.2 + bob); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  // Sihirli karışım şişesi (13 Ara): boynunda altın halka ve yıldız, etrafında dönen pırıltılar, üstünde tarif rozeti
  // (a + b = c). Normal şişelerden ilk bakışta ayrılsın diye mor cam ve güçlü hale de var.
  function drawMagicFlask(S, lipY, m) {
    const o = S.outer, bw = S.bw, bh = G.bh;
    // boyunda altın halka
    const ry = lipY + S.lipH * 2.2, rw = o.halfN * 2.6, rh = Math.max(3, bh * 0.035);
    const g = ctx.createLinearGradient(-rw / 2, 0, rw / 2, 0);
    g.addColorStop(0, UI.goldDark); g.addColorStop(0.35, UI.goldLight); g.addColorStop(0.65, UI.gold); g.addColorStop(1, UI.goldDark);
    ctx.fillStyle = g; ctx.strokeStyle = UI.ink; ctx.lineWidth = Math.max(1, bw * 0.02);
    ctx.beginPath(); ctx.roundRect(-rw / 2, ry, rw, rh, rh / 2); ctx.fill(); ctx.stroke();
    drawStar(0, ry + rh / 2, bw * 0.11, UI.goldLight, time * 1.5);
    // gövdenin etrafında dönen 3 pırıltı
    for (let k = 0; k < 3; k++) {
      const a = time * 1.6 + k * 2.09, px = Math.cos(a) * o.halfW * 1.25, py = Math.sin(a * 0.7) * bh * 0.28 + bh * 0.05;
      const front = Math.sin(a) > 0;
      drawStar(px, py, bw * (front ? 0.08 : 0.05), front ? "#ffffff" : "#e5c2ff", a);
    }
    // tarif rozeti: a + b = c
    const r = Math.max(5, bw * 0.13), gap = r * 2.55, by = lipY - bh * 0.15 + Math.sin(time * 2.4) * bh * 0.008;
    const bwid = gap * 4 + r * 2.6;
    ctx.fillStyle = "rgba(40,16,70,0.88)"; ctx.strokeStyle = UI.gold; ctx.lineWidth = Math.max(1.2, bw * 0.03);
    ctx.beginPath(); ctx.roundRect(-bwid / 2, by - r * 1.45, bwid, r * 2.9, r * 1.45); ctx.fill(); ctx.stroke();
    const dot = (x, c) => {
      ctx.fillStyle = POTION[c]; ctx.strokeStyle = "rgba(255,255,255,0.9)"; ctx.lineWidth = Math.max(1, r * 0.22);
      ctx.beginPath(); ctx.arc(x, by, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.55)"; ctx.beginPath(); ctx.arc(x - r * 0.3, by - r * 0.3, r * 0.3, 0, Math.PI * 2); ctx.fill();
    };
    dot(-gap * 2, m.a); dot(0, m.b); dot(gap * 2, m.c);
    text("+", -gap, by + 1, r * 2, "#ffffff"); text("=", gap, by + 1, r * 2, "#ffffff");
  }
  // Büyük şişe rozeti (14 Ara): üstünde beklediği renk ve "8". Bu renk sadece büyük şişede tamamlanır.
  function drawBigBadge(S, lipY, c) {
    const bw = S.bw, bh = G.bh;
    const r = Math.max(5, bw * 0.1), by = lipY - bh * 0.15 + Math.sin(time * 2.4) * bh * 0.008, bwid = r * 5.4;
    ctx.fillStyle = "rgba(40,16,70,0.88)"; ctx.strokeStyle = UI.gold; ctx.lineWidth = Math.max(1.2, bw * 0.025);
    ctx.beginPath(); ctx.roundRect(-bwid / 2, by - r * 1.45, bwid, r * 2.9, r * 1.45); ctx.fill(); ctx.stroke();
    const dx = -bwid / 2 + r * 1.6;
    ctx.fillStyle = POTION[c]; ctx.strokeStyle = "rgba(255,255,255,0.9)"; ctx.lineWidth = Math.max(1, r * 0.22);
    ctx.beginPath(); ctx.arc(dx, by, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.55)"; ctx.beginPath(); ctx.arc(dx - r * 0.3, by - r * 0.3, r * 0.3, 0, Math.PI * 2); ctx.fill();
    text("×8", dx + r * 2.2, by + 1, r * 1.7, "#ffffff");
  }
  // Büyücünün gösterimi: balonun içinde küçük animasyon. a şişesi ve b şişesi sihirli şişeye dökülür,
  // yarı yarıya dolunca girdap gibi dönüp c olur. 3,4 sn'lik döngü.
  function drawMixDemo(x0, y0, w, h, m) {
    const ph = (time % 3.4) / 3.4;
    const vw = Math.min(30, w * 0.13), vh = h * 0.78, cy = y0 + h / 2;
    const fa = clamp(ph / 0.28, 0, 1), fb = clamp((ph - 0.32) / 0.28, 0, 1), sw = clamp((ph - 0.64) / 0.14, 0, 1);
    const vial = (cx, fill, color, tilt, magic) => {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(tilt);
      ctx.fillStyle = magic ? "rgba(200,140,255,0.28)" : "rgba(220,230,255,0.25)";
      ctx.beginPath(); ctx.roundRect(-vw / 2, -vh / 2, vw, vh, vw * 0.3); ctx.fill();
      if (typeof fill === "number") {
        ctx.save(); ctx.beginPath(); ctx.roundRect(-vw / 2, -vh / 2, vw, vh, vw * 0.3); ctx.clip();
        ctx.fillStyle = color; ctx.fillRect(-vw / 2, vh / 2 - vh * 0.85 * fill, vw, vh);
        ctx.restore();
      } else fill(vw, vh);
      ctx.strokeStyle = magic ? UI.gold : "rgba(80,50,120,0.8)"; ctx.lineWidth = magic ? 2.5 : 1.6;
      ctx.beginPath(); ctx.roundRect(-vw / 2, -vh / 2, vw, vh, vw * 0.3); ctx.stroke();
      ctx.restore();
    };
    const xa = x0 + w * 0.12, xb = x0 + w * 0.36, xf = x0 + w * 0.78;
    const back = ph > 0.86; // döngü sonunda küçük şişeler yeniden dolar
    vial(xa, back ? 0.5 : 0.5 * (1 - fa) + 0.0001, POTION[m.a], fa > 0 && fa < 1 ? 0.5 : 0);
    text("+", (xa + xb) / 2, cy, 18, "#7a4a9a");
    vial(xb, back ? 0.5 : 0.5 * (1 - fb) + 0.0001, POTION[m.b], fb > 0 && fb < 1 ? 0.5 : 0);
    text("→", (xb + xf) / 2, cy, 20, "#7a4a9a");
    vial(xf, (vw2, vh2) => {
      ctx.save(); ctx.beginPath(); ctx.roundRect(-vw2 / 2, -vh2 / 2, vw2, vh2, vw2 * 0.3); ctx.clip();
      const full = vh2 * 0.85, ha = full / 2 * fa, hb = full / 2 * fb;
      if (sw < 1) {
        ctx.fillStyle = POTION[m.a]; ctx.fillRect(-vw2 / 2, vh2 / 2 - ha, vw2, ha);
        ctx.fillStyle = POTION[m.b]; ctx.fillRect(-vw2 / 2, vh2 / 2 - ha - hb, vw2, hb);
      }
      if (sw > 0) { ctx.globalAlpha = sw; ctx.fillStyle = POTION[m.c]; ctx.fillRect(-vw2 / 2, vh2 / 2 - full, vw2, full); ctx.globalAlpha = 1; }
      ctx.restore();
    }, null, 0, true);
    if (fa > 0 && fa < 1) { ctx.fillStyle = POTION[m.a]; ctx.beginPath(); ctx.arc(lerp(xa, xf, fa), cy - vh * 0.55 - Math.sin(fa * Math.PI) * 12, 4, 0, Math.PI * 2); ctx.fill(); }
    if (fb > 0 && fb < 1) { ctx.fillStyle = POTION[m.b]; ctx.beginPath(); ctx.arc(lerp(xb, xf, fb), cy - vh * 0.55 - Math.sin(fb * Math.PI) * 12, 4, 0, Math.PI * 2); ctx.fill(); }
    if (sw > 0) for (let k = 0; k < 4; k++) drawStar(xf + Math.cos(time * 4 + k * 1.6) * vw, cy + Math.sin(time * 4 + k * 1.6) * vh * 0.45, 5, k % 2 ? UI.gold : "#ffffff", time * 3);
  }
  // Sarmaşıklı şişe (12 Ara): oyunun çizgi tarzında, gövdeye sarmal dolanan sarmaşık.
  // Arkadan geçen kısım ince ve soluk, önden geçen kısım kalın, dış çizgili; önde parlak yapraklar.
  // Açma rengi şişenin ağzındaki renkli mühürde (sarmaşık o renkteki şişe bitince çözülür).
  function drawVine(S, a, color, v) {
    const o = S.outer, bh = G.bh, bw = S.bw;
    const grow = a;
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    if (ART.vine) {
      // Midjourney sarmaşığı (12 Ara, kullanıcının seçimi): cam şişeye sarılı üretildi, yeşil kısmı camdan ayrılıp
      // kalınlaştırıldı (sort/art/vine.png). Görseldeki camın yeri bilindiği için şişenin dış çizgisine oturtulur.
      const img = ART.vine, GL = { x0: 0.186, x1: 0.803, y0: -0.195, y1: 1.071 };
      const wd = (o.halfW * 2) / (GL.x1 - GL.x0), hd = (o.bot - o.top) / (GL.y1 - GL.y0);
      const sc = 0.85 + 0.15 * grow; // çözülürken biraz küçülür
      ctx.save(); ctx.translate(0, o.bot); ctx.scale(sc, sc); ctx.translate(0, -o.bot);
      ctx.drawImage(img, -o.halfW - GL.x0 * wd, o.top - GL.y0 * hd, wd, hd);
      ctx.restore();
      drawVineSeal(S, grow, color, null);
      ctx.restore();
      return;
    }
    const top = o.ys + bh * 0.04, bot = o.bot - bh * 0.05, turns = 2.15, R = o.halfW * 1.05;
    const N = 90, pts = [];
    for (let k = 0; k <= N; k++) {
      const t = k / N, th = t * turns * Math.PI * 2 - Math.PI * 0.35;
      const c = Math.cos(th);
      pts.push({ t, x: Math.sin(th) * R * (0.9 + 0.1 * grow), y: bot - t * (bot - top) * grow + c * bh * 0.03, front: c >= 0, th });
    }
    const runs = (front) => { // aynı taraftaki ardışık noktalar tek çizgi olsun
      const out = []; let cur = null;
      for (const p of pts) { if (p.front === front) { if (!cur) { cur = []; out.push(cur); } cur.push(p); } else cur = null; }
      return out;
    };
    const stroke = (run, w, col) => {
      if (run.length < 2) return;
      ctx.beginPath(); ctx.moveTo(run[0].x, run[0].y);
      for (let k = 1; k < run.length; k++) ctx.lineTo(run[k].x, run[k].y);
      ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke();
    };
    const sw = Math.max(2.5, bw * 0.085) * (0.6 + 0.4 * grow);
    // arkadan geçen kısım
    for (const r of runs(false)) stroke(r, sw * 0.7, "rgba(16,66,36,0.55)");
    // önden geçen kısım: koyu dış çizgi, yeşil gövde, ince parlama
    for (const r of runs(true)) { stroke(r, sw * 1.55, "#0a2e19"); stroke(r, sw, "#2b8f46"); }
    ctx.save(); ctx.translate(-sw * 0.18, -sw * 0.22);
    for (const r of runs(true)) stroke(r, sw * 0.28, "rgba(160,230,170,0.6)");
    ctx.restore();
    // yapraklar: önde, gövdenin iki yanına sırayla
    let side = 1;
    for (let k = 4; k < N - 2; k += 7) {
      const p = pts[k];
      if (!p.front) continue;
      const q = pts[k + 1], ang = Math.atan2(q.y - p.y, q.x - p.x);
      side = -side;
      const L = bw * 0.24 * (0.6 + 0.4 * grow);
      ctx.save();
      ctx.translate(p.x, p.y); ctx.rotate(ang + side * 1.15);
      // sarmaşık yaprağı (kalp biçimli)
      const lg = ctx.createLinearGradient(0, -L * 0.4, L, L * 0.4);
      lg.addColorStop(0, "#5cbf70"); lg.addColorStop(0.55, "#268a42"); lg.addColorStop(1, "#14592b");
      ctx.fillStyle = lg; ctx.strokeStyle = "#0f3d22"; ctx.lineWidth = Math.max(1, bw * 0.022);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(L * 0.15, -L * 0.55, L * 0.75, -L * 0.6, L, 0);
      ctx.bezierCurveTo(L * 0.75, L * 0.6, L * 0.15, L * 0.55, 0, 0);
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "rgba(15,61,34,0.6)"; ctx.lineWidth = Math.max(0.8, bw * 0.015);
      ctx.beginPath(); ctx.moveTo(L * 0.08, 0); ctx.lineTo(L * 0.82, 0); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.45)";
      ctx.beginPath(); ctx.ellipse(L * 0.42, -L * 0.2, L * 0.18, L * 0.07, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    // küçük kıvrık filiz (gövdenin iki yerinde)
    for (const k of [Math.round(N * 0.33), Math.round(N * 0.8)]) {
      const p = pts[k]; if (!p.front) continue;
      ctx.strokeStyle = "#217a3a"; ctx.lineWidth = Math.max(1.2, bw * 0.03);
      ctx.beginPath();
      for (let j = 0; j <= 20; j++) { const u = j / 20, rr = bw * 0.11 * (1 - u), an = u * Math.PI * 3; const x = p.x + Math.cos(an) * rr + bw * 0.06, y = p.y - Math.sin(an) * rr - bw * 0.04; if (j) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
      ctx.stroke();
    }
    drawVineSeal(S, grow, color, pts[N], sw);
    ctx.restore();
  }
  // Sarmaşıklı şişenin ağzındaki renkli mühür: hangi renkteki şişe bitince sarmaşık çözülür
  function drawVineSeal(S, grow, color, end, sw) {
    if (!color) return;
    const o = S.outer, bh = G.bh, bw = S.bw;
      const c = POTION[color], lipY = -bh / 2, rx = o.halfN * 1.45, ry = bh * 0.065 * (0.7 + 0.3 * grow);
      const cy = lipY - ry * 0.35;
      ctx.fillStyle = UI.goldDark; ctx.strokeStyle = UI.ink; ctx.lineWidth = Math.max(1.2, bw * 0.025);
      ctx.beginPath(); ctx.roundRect(-rx * 1.02, lipY - bh * 0.006, rx * 2.04, bh * 0.03, bh * 0.012); ctx.fill(); ctx.stroke();
      const g = ctx.createRadialGradient(-rx * 0.35, cy - ry * 0.5, ry * 0.1, 0, cy, rx * 1.1);
      g.addColorStop(0, lighten(c, 0.6)); g.addColorStop(0.5, c); g.addColorStop(1, darken(c, 0.35));
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.ellipse(0, cy, rx, ry, 0, Math.PI, 0); ctx.lineTo(rx, lipY + bh * 0.004); ctx.lineTo(-rx, lipY + bh * 0.004); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.beginPath(); ctx.ellipse(-rx * 0.35, cy - ry * 0.45, rx * 0.22, ry * 0.18, -0.3, 0, Math.PI * 2); ctx.fill();
      // mührün üstüne kıvrılan sarmaşık ucu (kodla çizilen sarmaşıkta)
      if (end) {
      ctx.strokeStyle = "#0f3d22"; ctx.lineWidth = sw * 1.2;
      ctx.beginPath(); ctx.moveTo(end.x, end.y); ctx.quadraticCurveTo(rx * 1.2, lipY + bh * 0.04, rx * 0.4, cy - ry * 0.6); ctx.stroke();
      ctx.strokeStyle = "#2b8f46"; ctx.lineWidth = sw * 0.7; ctx.stroke();
      }
  }
  // Sis açılınca küçük mor duman
  function revealFog(i) {
    const v = views[i];
    const y = surfaceY(v);
    for (let k = 0; k < 8; k++) {
      const a = Math.random() * Math.PI * 2, sp = 25 + Math.random() * 45;
      particles.push({ kind: "smoke", x: v.x + (Math.random() - 0.5) * G.bw * 0.4, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 30, r: G.bw * 0.12, grow: G.bw * 0.45, life: 0, max: 0.55, color: "#b9a6ff" });
    }
    Sound.bubble && Sound.bubble();
  }
  // Sarmaşık çözülür: yapraklar dökülür, sarmaşık küçülüp kaybolur
  function freeVine(i) {
    const v = views[i];
    v.vineC = level.vine && level.vine[i]; v.vineA = 1;
    anim(520, (p) => { v.vineA = 1 - ease.in(p); }, () => { v.vineA = 0; });
    for (let k = 0; k < 12; k++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.4, sp = 80 + Math.random() * 120;
      particles.push({ kind: "drop", x: v.x + (Math.random() - 0.5) * G.bw, y: v.y + (Math.random() - 0.5) * G.bh * 0.6, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: G.bw * 0.07, life: 0, max: 0.7, color: k % 2 ? "#2fbf62" : "#4fd67a", g: 500 });
    }
    spawnPuf(v.x, v.y - G.bh * 0.2, "#4fd67a");
    Sound.pop(); buzz(20);
    v.bounceT = 0;
  }

  function drawStreams() {
    for (const s of streams) {
      const m = mouthWorld(s.from, s.sign);
      const endY = s.to ? surfaceY(s.to) : cauldronMouth().y;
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
      if (p.kind === "smoke") { // yumuşak kenarlı duman (düz daireler leke gibi duruyordu, 13 Ara)
        const R = p.r + p.grow * Math.sqrt(q), a0 = (p.soft || 0.5) * (1 - q) * Math.min(1, q * 6);
        const sg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, R);
        sg.addColorStop(0, rgba(p.color, a0)); sg.addColorStop(0.5, rgba(p.color, a0 * 0.55)); sg.addColorStop(1, rgba(p.color, 0));
        ctx.fillStyle = sg;
        ctx.beginPath(); ctx.arc(p.x, p.y, R, 0, Math.PI * 2); ctx.fill();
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
        const cw = (p.S || G.shape).outer.halfN * 1.85, ch = G.bh * 0.12;
        ctx.fillStyle = "#c48a52"; ctx.beginPath(); ctx.roundRect(-cw / 2, -ch / 2, cw, ch, cw * 0.22); ctx.fill();
        ctx.strokeStyle = UI.ink; ctx.lineWidth = 2; ctx.stroke();
        ctx.restore();
      }
    }
  }

  function roundButton(b, icon, pressed) {
    glossyShape(circlePath(b.x, b.y, b.r), "#8f4fc8", "#3e1a66", Math.max(3, b.r * 0.16));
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
    ctx.strokeStyle = "#3a1752"; ctx.lineWidth = Math.max(2, size * 0.14); ctx.strokeText(str, x, y);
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

  function drawTopBar() {
    const b = G.btn;
    roundButton(b.settings, "gear");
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
    // 14 Ara: booster tanıtımı, booster'ların ilk göründüğü bölümde (6)
    if (tutDoneId && levelIdx === BOOSTER_UNLOCK[tutDoneId] && time - tutDoneAt < 4.5) return "bt_" + tutDoneId + "_done";
    const tid = tutId();
    if (tid === "undo") return history.length ? "bt_undo2" : "bt_undo1";
    if (tid === "shuffle") return shuffleMode ? "bt_shuffle2" : "bt_shuffle1";
    if (tid === "bottle") return "bt_bottle1";
    if (level && level.mix && !isFlower()) { // karışım bölümleri: anlatım ilk karışıma kadar sürer
      if (level.intro === "mix" && !progress.done[levelIdx]) {
        if (mixDone) return time - mixDoneAt < 4 ? "mix3" : "";
        return mixPoured ? "mix2" : "intro_mix";
      }
      if (!mixDone && history.length < 2) return "mixAgain";
    }
    if (level && level.intro && !progress.done[levelIdx] && history.length < 2) return "intro_" + level.intro;
    if (isFlower() && !progress.done[levelIdx] && levelIdx === LEVELS.findIndex((l) => l.mode === "box")) {
      if (!fmoves) return bsel ? "box2" : "box1";
      if (fmoves < 4) return "box3";
    }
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
  function drawBubble(dt, late) {
    const key = late ? bubble.key : wizardMessage();
    if (!late) { if (key !== bubble.key) bubble = { key, t: 0 }; bubble.t += dt; }
    if (!key) return;
    const demo = (key === "intro_mix" || key === "mix2") && level && level.mix;
    if (!!late !== !!demo) return; // gösterimli balon şişelerin üstüne çizilir
    const p = ease.back(Math.min(1, bubble.t / 0.3));
    const x1 = G.wizCx + G.wizH * 0.5, x2 = G.gx + G.gw - 12;
    const w = x2 - x1, size = clamp(w * 0.075, 13, 17), pad = 12;
    ctx.font = `400 ${size}px ${FONT}`;
    const lines = wrapLines(T(key), w - pad * 2);
    const lh = size * 1.25, demoH = demo ? Math.max(56, w * 0.3) : 0, h = lines.length * lh + pad * 1.6 + demoH;
    const cy = G.wizCy - G.wizH * 0.08 + demoH / 2;
    ctx.save();
    ctx.translate(x1, cy); ctx.scale(p, p);
    // parşömen balon: yumuşak gölge, sıcak krem renk geçişi, ince altın kenar
    const bubblePath = () => {
      ctx.beginPath();
      ctx.roundRect(0, -h / 2, w, h, 18);
      ctx.moveTo(16, -9); ctx.quadraticCurveTo(-2, -2, -12, 5); ctx.quadraticCurveTo(4, 6, 16, 9);
    };
    ctx.save();
    ctx.shadowColor = "rgba(10,3,30,0.45)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5;
    bubblePath(); ctx.fillStyle = "#f6e7c8"; ctx.fill();
    ctx.restore();
    const pg = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
    pg.addColorStop(0, "#FFFBEF"); pg.addColorStop(1, "#F1DDB4");
    bubblePath(); ctx.fillStyle = pg; ctx.fill();
    ctx.strokeStyle = "rgba(176,128,52,0.85)"; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = pg; ctx.fillRect(1, -8, 17, 16); // kuyruğun birleştiği yerdeki çizgiyi kapat
    ctx.fillStyle = "rgba(255,255,255,0.6)";
    ctx.beginPath(); ctx.roundRect(8, -h / 2 + 4, w - 16, Math.min(8, h * 0.18), 4); ctx.fill();
    ctx.fillStyle = "#4a2660"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
    lines.forEach((ln, k) => ctx.fillText(ln, pad, -h / 2 + pad * 0.8 + lh * (k + 0.5)));
    if (demo) drawMixDemo(pad, -h / 2 + pad * 0.8 + lh * lines.length, w - pad * 2, demoH - pad * 0.4, level.mix);
    ctx.restore();
  }

  function drawWinPanel() {
    const p = Math.min(1, winPanel.t / 0.35);
    ctx.fillStyle = `rgba(10,6,30,${0.5 * p})`; ctx.fillRect(0, 0, W, H);
    const w = Math.min(G.gw * 0.8, 340), h = 210;
    const cx = G.gx + G.gw / 2, cy = H * 0.42;
    const s = ease.back(p);
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
    const panel = (inset) => { ctx.beginPath(); ctx.roundRect(-w / 2 + inset, -h / 2 + inset, w - inset * 2, h - inset * 2, 28 - inset); };
    panel.box = { x: -w / 2, y: -h / 2, w, h };
    glossyShape(panel, "#6a3596", "#2a1446", 7, 0.14);
    drawStar(0, -h / 2, 30, UI.gold, Math.sin(time * 2) * 0.15);
    drawStar(0, -h / 2, 13, "#ffffff", Math.sin(time * 2) * 0.15);
    text(T(levelIdx + 1 >= LEVELS.length ? "allDone" : isFlower() ? "flowerDone" : "brewDone"), 0, -h * 0.14, 27, UI.goldLight);
    if (levelEssence > 0) { drawEssenceIcon(-44, h * 0.01, 12); text(T("essenceGot", levelEssence), 14, h * 0.01 + 1, 19, "#ffd6ef"); }
    // buton
    const bw = w * 0.56, bh = 54, by = h * 0.22;
    const pulse = 1 + Math.sin(time * 4) * 0.03;
    ctx.save(); ctx.translate(0, by); ctx.scale(pulse, pulse);
    goldPill(0, 0, bw, bh, T(levelIdx + 1 < LEVELS.length ? "next" : "home"));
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
    ctx.fillStyle = "rgba(20,10,45,0.92)"; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, h / 2); ctx.fill();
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
    glossyShape(circlePath(x, y, r), "#6a3596", "#2a1446", Math.max(3, r * 0.12), 0.25);
    const img = ART.wizard;
    if (mood === "sad" && ART.portrait_sad) { // tıkanınca: üzgün büyücü (renkleri diğer görsellere eşitlendi)
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r * 0.86, 0, Math.PI * 2); ctx.clip();
      ctx.drawImage(ART.portrait_sad, x - r * 0.95, y - r * 0.9, r * 1.9, r * 1.9);
      ctx.restore();
    } else if (img) {
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r * 0.86, 0, Math.PI * 2); ctx.clip();
      const sw = img.width * 0.62, sx = img.width * 0.2, sy = img.height * 0.08;
      ctx.drawImage(img, sx, sy, sw, sw, x - r * 0.95, y - r * 0.9, r * 1.9, r * 1.9);
      ctx.restore();
    }
  }
  // Gösterge hapı (Cropi'deki gibi): koyu zemin + soldan taşan ikon + değer + artı rozeti
  function statPill(x, y, icon, value, onPlus, w = 76) {
    const h = 30;
    ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.beginPath(); ctx.roundRect(x + 2, y - h / 2 + 3, w, h, h / 2); ctx.fill();
    ctx.fillStyle = "#b8790f"; ctx.beginPath(); ctx.roundRect(x - 2, y - h / 2 - 2, w + 4, h + 4, h / 2 + 2); ctx.fill();
    const g = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2); g.addColorStop(0, "#2a1650"); g.addColorStop(1, "#160b30");
    ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x, y - h / 2, w, h, h / 2); ctx.fill();
    text(String(value), x + w / 2 + 8, y + 1, Math.round(16 * Math.min(1, w / 66)), "#ffffff");
    if (icon === "coin") drawCoin(x + 2, y, 17); else if (icon === "essence") drawEssenceIcon(x + 2, y, 15); else drawHeart(x + 2, y + 1, 16);
    if (onPlus) {
      const px = x + w - 2, py = y + 13;
      glossyShape(circlePath(px, py, 10), "#9b5fd6", "#4b2272", 2, 0.4);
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
    const g = ctx.createLinearGradient(0, y0, 0, H); g.addColorStop(0, "#5a2f8c"); g.addColorStop(1, "#2c1650");
    ctx.fillStyle = "rgba(0,0,0,0.3)"; ctx.fillRect(0, y0 - 6, W, 6);
    ctx.fillStyle = g; ctx.fillRect(0, y0, W, h);
    ctx.fillStyle = "#f3cf6a"; ctx.fillRect(0, y0, W, 4);
    const segW = G.gw / 3, cx = G.gx + G.gw / 2;
    ctx.fillStyle = "rgba(170,120,230,0.5)"; ctx.fillRect(cx - segW / 2, y0 + 4, segW, h - 4);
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
    // büyücü (tam boy), Oyna düğmesinin üstünde
    const b = playBtn();
    const wz = ART.wizard_full;
    if (wz) {
      const wh = Math.min((b.y - b.h / 2 - G.top - 70) * 0.72, G.gw * 0.85), ww = (wz.width / wz.height) * wh;
      const wy = b.y - b.h / 2 - 6 - wh + Math.sin(time * 1.4) * 3;
      ctx.save(); ctx.globalAlpha = Math.min(1, homeT / 0.4);
      const sh = ctx.createRadialGradient(cx, wy + wh, 0, cx, wy + wh, ww * 0.45);
      sh.addColorStop(0, "rgba(0,0,0,0.45)"); sh.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = sh; ctx.fillRect(cx - ww, wy + wh - 30, ww * 2, 60);
      ctx.drawImage(wz, cx - ww / 2, wy, ww, wh);
      ctx.restore();
      G.homeWiz = { x: cx, y: wy + wh / 2, w: ww * 0.8, h: wh };
    }
    // üst bar: avatar, altın, can, ayarlar
    const y = G.top + 34;
    drawAvatar(G.gx + 36, y, 28);
    addHit(G.gx + 36, y, 64, 64, () => { Sound.click(); openOverlay("profile"); });
    // 13 Ara: öz sayacı oyun ekranından ana ekrana taşındı (altın, can, öz)
    const step = Math.min(100, (G.gw - 134) / 3), pw = step - 24, x0 = G.gx + 84;
    statPill(x0, y, "coin", progress.coins || 0, openShop, pw);
    const lv = livesTick();
    statPill(x0 + step, y, "heart", livesInfinite() ? "∞" : lv, () => { Sound.click(); showToast(lv >= LIVES_MAX ? T("lives") : T("nextLife", minsToNextLife())); }, pw);
    statPill(x0 + step * 2, y, "essence", progress.essence || 0, () => openShop("essence"), pw);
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
  function openShop(tab) { Sound.click(); overlay = { kind: "shop", t: 0, back: overlay, tab: tab === "essence" ? "essence" : "coin" }; }
  // Öz paketleri: markette gerçek parayla alınır (13 Ara); altın ve öz tamamen ayrı. Prototipte ödeme yok.
  const ESSENCE_PACKS = [{ ess: 5, tr: "₺49,99", en: "$0.99" }, { ess: 15, tr: "₺129,99", en: "$2.99" }, { ess: 40, tr: "₺299,99", en: "$6.99" }];

  // Cropi'deki sayfa iskeleti: koyu zemin, altın şeritli başlık çubuğu, başlık, kırmızı ✕.
  // İçerik 480 birim genişlikte tasarlandı, ekrana ölçeklenir.
  function pageFrame(title) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#1d1442"); g.addColorStop(1, "#120b2c");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "rgba(255,255,255,0.025)";
    for (let x = G.gx + 24; x < G.gx + G.gw; x += 48) ctx.fillRect(x, 0, 2, H);
    const barH = G.top + 64;
    const bg = ctx.createLinearGradient(0, 0, 0, barH);
    bg.addColorStop(0, "#5a2c86"); bg.addColorStop(1, "#38195c");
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
    ctx.fillStyle = "rgba(8,4,24,0.45)"; ctx.beginPath(); ctx.roundRect(-w / 2, y, w, h, 18); ctx.fill();
    ctx.strokeStyle = "rgba(242,183,53,0.55)"; ctx.lineWidth = 2; ctx.stroke();
  }
  const BTN = { purple: ["#9b5fd6", "#4b2272"], blue: ["#4fa3ff", "#1f5fc4"], red: ["#ff6b6b", "#b3202e"], gold: ["#FFE27A", "#EE9A1A"] };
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
    glossyShape(pillPath(x, y, w, h), on ? "#FFE27A" : "#7d6f98", on ? "#E89B1C" : "#4a3f63", 3, 0.35);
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
    if (ART.wizard) drawAvatar(0, y + 40, 40);
    text("v0.1", 0, y + 96, 13, "#cbb8ee");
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
    glossyShape(panel, "#4a2474", "#1e0f3a", 7, 0.12);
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
    glossyShape(panel, "#4a2474", "#1e0f3a", 7, 0.12);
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
    glossyShape(panel, "#4a2474", "#1e0f3a", 7, 0.12);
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
  // Devam: boş bir şişe eklenir (geçmişteki durumlara da, geri alma bozulmasın)
  function addEmptyBottle() {
    if (isFlower()) { addEmptyBox(); return; }
    E.addEmpty(state);
    for (const h of history) E.addEmpty(h);
    level = Object.assign({}, level, { bottles: level.bottles.concat([""]) });
    const v = newView(); views.push(v);
    layoutBottles();
    const k = views.length - 1;
    syncVis(k);
    v.alpha = 0; v.busy++;
    const y0 = v.hy;
    anim(420, (p) => { v.alpha = Math.min(1, p * 2); v.y = y0 - (1 - ease.back(p)) * G.bh * 0.3; }, () => { v.busy--; v.y = v.hy; v.alpha = 1; });
    spawnPuf(v.hx, v.hy - G.bh * 0.2, "#c9b8ff");
    Sound.puf && Sound.puf(0);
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
    glossyShape(panel, "#4a2474", "#1e0f3a", 7, 0.12);
    drawAvatar(0, -ph / 2 + 4, 50, "sad");
    text(T("stuckTitle"), 0, -ph / 2 + 82, 30, "#ffffff");
    text(T(isFlower() ? "stuckBodyF" : "stuckBody"), 0, -ph / 2 + 120, 16, "#f3e3ff");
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
      addEmptyBottle();
      showToast(T(isFlower() ? "extraShelf" : "extraBottle"));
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
    glossyShape(panel, "#4a2474", "#1e0f3a", 7, 0.12);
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
    const ess = overlay.tab === "essence";
    const k = designScale(), pw = 380, rowH = 82, ph = ess ? 150 + 20 + ESSENCE_PACKS.length * (rowH + 12) + 30 : 150 + COIN_PACKS.length * (rowH + 12) + 30;
    const p = ease.back(Math.min(1, overlay.t / 0.3));
    ctx.save(); ctx.translate(G.gx + G.gw / 2, H * 0.48); ctx.scale(k * p, k * p);
    const panel = (inset) => { ctx.beginPath(); ctx.roundRect(-pw / 2 + inset, -ph / 2 + inset, pw - inset * 2, ph - inset * 2, 28 - inset); };
    panel.box = { x: -pw / 2, y: -ph / 2, w: pw, h: ph };
    glossyShape(panel, "#4a2474", "#1e0f3a", 7, 0.12);
    text(T("shopName"), 0, -ph / 2 + 40, 30, UI.goldLight);
    closeButton(pw / 2 - 10, -ph / 2 + 10, 18);
    // sekmeler: Altın | Öz
    const ty = -ph / 2 + 92, tw = (pw - 60) / 2;
    [["coin", -tw / 2 - 4], ["essence", tw / 2 + 4]].forEach(([id, tx]) => {
      const on = (id === "essence") === ess;
      glossyShape(pillPath(tx, ty, tw, 42), on ? "#9b5fd6" : "#3a2060", on ? "#4b2272" : "#24123f", 3, on ? 0.4 : 0.15);
      if (id === "coin") drawCoin(tx - 34, ty, 11); else drawEssenceIcon(tx - 34, ty, 11);
      text(T(id === "coin" ? "tabCoin" : "essence"), tx + 10, ty + 1, 18, on ? "#ffffff" : "#bda9d8");
      addHit(tx, ty, tw, 42, () => { if (overlay.tab !== id) { Sound.click(); overlay.tab = id; } });
    });
    if (ess) {
      text(T("essenceInfo"), 0, ty + 44, 14, "#e9d8ff");
      ESSENCE_PACKS.forEach((pk, i) => {
        const ry = ty + 66 + i * (rowH + 12) + rowH / 2;
        ctx.fillStyle = "rgba(232,122,192,0.85)"; ctx.beginPath(); ctx.roundRect(-pw / 2 + 18, ry - rowH / 2, pw - 36, rowH, 14); ctx.fill();
        const rg = ctx.createLinearGradient(0, ry - rowH / 2, 0, ry + rowH / 2); rg.addColorStop(0, "#2e1856"); rg.addColorStop(1, "#1a0d36");
        ctx.fillStyle = rg; ctx.beginPath(); ctx.roundRect(-pw / 2 + 21, ry - rowH / 2 + 3, pw - 42, rowH - 6, 12); ctx.fill();
        for (let q = 0; q <= i; q++) drawEssenceIcon(-pw / 2 + 56 + q * 13, ry + 2 - q * 4, 16);
        text(pk.ess + " " + T("essence"), -pw / 2 + 160, ry + 1, 22, "#ffffff");
        uiButton(pw / 2 - 92, ry, 140, 52, lang === "tr" ? pk.tr : pk.en, "purple", () => {
          Sound.click(); buzz(20);
          progress.essence = (progress.essence || 0) + pk.ess; save();
          showToast(T("essenceGot", pk.ess) + "  (" + T("testBuy") + ")");
          closeOverlay();
        }, 17);
      });
      ctx.restore();
      return;
    }
    COIN_PACKS.forEach((pk, i) => {
      const ry = ty + 46 + i * (rowH + 12) + rowH / 2;
      ctx.fillStyle = "rgba(242,183,53,0.85)"; ctx.beginPath(); ctx.roundRect(-pw / 2 + 18, ry - rowH / 2, pw - 36, rowH, 14); ctx.fill();
      const rg = ctx.createLinearGradient(0, ry - rowH / 2, 0, ry + rowH / 2); rg.addColorStop(0, "#2e1856"); rg.addColorStop(1, "#1a0d36");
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
      const col = done ? ["#FFE27A", "#EE9A1A"] : cur ? ["#b47be6", "#5a2c86"] : ["#6c5a92", "#352a52"];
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
    else if (overlay.kind === "booster") drawBoosterPopup();
    else if (overlay.kind === "shop" && overlay.back && overlay.back.kind === "booster") { const o = overlay; overlay = Object.assign(o.back, { t: 1 }); drawBoosterPopup(); overlay = o; hits = []; drawShopPopup(); }
    else if (overlay.kind === "levels") drawLevelList();
    else if (overlay.kind === "welcome") drawWelcomePopup();
    else if (overlay.kind === "shop") { if (overlay.back && overlay.back.kind === "stuck") { drawStuckPopup(); hits = []; } drawShopPopup(); }
    else if (overlay.kind === "delete") { drawSettingsPage(); hits = []; drawDeleteDialog(); }
  }

  // ---------- Giriş (yükleme) ekranı: büyücü kazanın başında, iksir baloncukları uçuşuyor ----------
  const loading = { t: 0, shown: 0 };
  const GAME_NAME = "Potion Sort";
  const SPLASH_COLORS = ["#ff5c8a", "#5ab4ff", "#7be36b", "#ffd84d", "#b77bff"];
  function drawLoading(dt) {
    loading.t += dt;
    const real = artLoad.total ? artLoad.done / artLoad.total : 1;
    loading.shown += (Math.min(real, loading.t / 2.2) - loading.shown) * Math.min(1, dt * 6); // en az ~2 sn göster
    if (ART.splash) { // Midjourney giriş görseli
      const im = ART.splash, sc = Math.max(W / im.width, H / im.height);
      ctx.drawImage(im, (W - im.width * sc) / 2, (H - im.height * sc) / 2, im.width * sc, im.height * sc);
    } else { // giriş görseli daha inmediyse düz koyu zemin: geçici çizimler görünmesin
      const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#2a1650"); g.addColorStop(1, "#120a2a");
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
    }
  }

  function render(dt) {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
    hits = [];
    if (screen === "loading") { drawLoading(dt); return; }
    if (screen === "home") { drawHome(dt); drawOverlay(dt); drawToast(dt); return; }
    drawBackground();
    drawWizard();
    drawBubble(dt);
    if (!isFlower()) drawCauldron(); // 12 Ara: çiçek bölümlerinde kazan yok
    if (!isFlower()) drawBoosters();
    if (isFlower()) drawBoxLevel();
    else {
      drawShelves();
      const order = views.map((v, k) => k).sort((a, b) => (views[a].busy ? 1 : 0) - (views[b].busy ? 1 : 0) || (a === selected) - (b === selected));
      for (const k of order) drawBottle(k);
      drawStreams();
      drawBubble(dt, true);
      // karışım tanıtımında asa sihirli şişeyi gösterir (ilk döküşe kadar)
      if (level.mix && level.intro === "mix" && !progress.done[levelIdx] && !mixPoured && !finale && !winPanel && !overlay) {
        const fv = views[level.mix.at], bob = Math.sin(time * 4) * G.bh * 0.04;
        const right = fv && fv.hx > G.gx + G.gw / 2; // asa şişenin yanından, gövdesini gösterir (rozetin üstüne binmesin)
        if (fv && !fv.gone) drawWand(fv.hx + (right ? -1 : 1) * G.bw * 0.62 + bob, fv.hy + G.bh * 0.05, G.bw * 1.3, right);
      }
    }
    drawParticles();
    drawTopBar();
    drawTutorial();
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
    const bh = boosterHit(x, y);
    if (bh) { useBooster(bh); return; }
    // baştan başla düğmesi kaldırıldı (11 Ara): canı harcamadan kaybetmekten kaçmaya yarıyordu
    // geri al düğmesi kaldırıldı (11 Ara): oyunda geri alma yok, her hamle sayılır
    if (isFlower()) {
      // dokunulan kutu ve göz
      let hitI = -1;
      (G.boxes || []).forEach((b, k) => { if (x > b.x1 - 4 && x < b.x2 + 4 && y > b.baseY - G.slot * 1.75 && y < b.baseY + G.slot * 0.4) hitI = k; });
      if (hitI >= 0) { const b = G.boxes[hitI]; tapBox(hitI, clamp(Math.floor((x - (b.cx - G.slot * 1.5)) / G.slot), 0, 2)); }
      else if (bsel) { bsel = null; Sound.deselect(); }
      return;
    }
    // en yakın şişe
    let best = -1, bd = Infinity;
    views.forEach((v, k) => {
      const dx = Math.abs(x - v.hx), top = v.hy - G.bh / 2 + Math.min(0, v.lift) - 20, bot = v.hy + G.bh / 2 + 12;
      if (dx < G.cell / 2 && y > top && y < bot && dx < bd) { bd = dx; best = k; }
    });
    if (best >= 0) tapBottle(best);
    else if (selected >= 0) { selected = -1; Sound.deselect(); }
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

  // Test kolaylığı için (konsoldan): PotionSort.state()
  window.PotionSort = { useBooster: (id) => useBooster(id), boosters: () => ({ ...progress.boosters, tut: { ...progress.btut } }), state: () => state, views: () => views, tap: tapBottle, start: startLevel, stuck: () => openOverlay("stuck"), hasMove: () => hasMove(), box: () => ({ bst, bxv, bsel }), tapBox: (i, k) => tapBox(i, k), levelList: () => { screen = "home"; overlay = { kind: "levels", t: 1, scroll: 9999 }; } };
})();
