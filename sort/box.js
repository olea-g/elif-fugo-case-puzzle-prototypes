// ÇİÇEK KUTUSU BÖLÜMÜ — kurallar ve çözücü (13 Ara). Tarayıcıda window.BoxEngine, Node'da require.
//
// Bölüm: { mode: "box", boxes: [ ["BP.", "GGB"], ... ] }
//   Her kutu 3 gözlü. Kutunun ilk satırı öndeki çiçekler ("." = boş göz), sonrakiler arkada bekleyen sıralar.
// Hamle: öndeki herhangi bir çiçek, başka bir kutunun boş gözüne taşınır.
// Bir kutunun önü aynı çiçekten 3 tane olunca çiçekler toplanır (öz büyücüye gider), arkadaki sıra öne gelir.
// Önü tamamen boşalan kutunun arkasında sıra varsa o da öne gelir.
// Bütün çiçekler toplanınca bölüm biter. Hiç boş göz kalmazsa tıkanılmıştır.
(function (root) {
  const SLOTS = 3;
  const row = (str) => str.split("").map((c) => (c === "." ? null : c));

  function makeState(level) {
    const st = { b: level.boxes.map((layers) => ({ f: row(layers[0] || "..."), back: layers.slice(1).map(row) })), cleared: 0 };
    return st;
  }
  const cloneState = (s) => ({ b: s.b.map((x) => ({ f: x.f.slice(), back: x.back.map((r) => r.slice()) })), cleared: s.cleared });
  const full3 = (f) => f[0] && f[0] === f[1] && f[1] === f[2];
  const empty = (f) => !f[0] && !f[1] && !f[2];
  const freeSlot = (f) => f.indexOf(null);

  function canMove(s, i, a, j) {
    return i !== j && !!s.b[i] && !!s.b[j] && !!s.b[i].f[a] && freeSlot(s.b[j].f) >= 0;
  }
  // Taşı; slot verilmezse ilk boş göz. Dönüş: { slot, cleared: [{box, color}], advanced: [box] }
  function move(s, i, a, j, slot) {
    const dst = s.b[j].f;
    if (slot == null || dst[slot]) slot = freeSlot(dst);
    const c = s.b[i].f[a];
    s.b[i].f[a] = null; dst[slot] = c;
    const res = { slot, cleared: [], advanced: [] };
    settle(s, j, res);
    if (empty(s.b[i].f) && s.b[i].back.length) { s.b[i].f = s.b[i].back.shift(); res.advanced.push(i); settle(s, i, res); }
    return res;
  }
  function settle(s, j, res) {
    while (full3(s.b[j].f)) {
      res.cleared.push({ box: j, color: s.b[j].f[0] });
      s.cleared++;
      s.b[j].f = s.b[j].back.length ? s.b[j].back.shift() : [null, null, null];
      if (s.b[j].back.length || !empty(s.b[j].f)) res.advanced.push(j);
    }
  }
  const isWon = (s) => s.b.every((x) => empty(x.f) && !x.back.length);
  function anyMove(s) {
    const hasFree = s.b.map((x) => freeSlot(x.f) >= 0);
    for (let i = 0; i < s.b.length; i++) {
      if (!s.b[i].f.some(Boolean)) continue;
      for (let j = 0; j < s.b.length; j++) if (j !== i && hasFree[j]) return true;
    }
    return false;
  }
  // Anlamlı hamleler: aynı renkten iki çiçeği aynı kutuda iki kez denemeyelim, boş kutulardan birini seçelim.
  function moves(s) {
    const out = [];
    for (let i = 0; i < s.b.length; i++) {
      const seen = new Set();
      s.b[i].f.forEach((c, a) => {
        if (!c || seen.has(c)) return; seen.add(c);
        const dk = new Set();
        for (let j = 0; j < s.b.length; j++) {
          if (j === i || freeSlot(s.b[j].f) < 0) continue;
          const k = key1(s.b[j]);
          if (dk.has(k)) continue; dk.add(k);
          out.push([i, a, j]);
        }
      });
    }
    return out;
  }
  const key1 = (x) => x.f.map((c) => c || ".").sort().join("") + "|" + x.back.map((r) => r.map((c) => c || ".").join("")).join("/");
  const key = (s) => s.b.map(key1).sort().join(",");

  // Çözülebilir mi (DFS, en fazla `limit` durum). Dönüş: hamle listesi ya da null.
  function solve(level, limit = 400000) {
    const s0 = makeState(level), seen = new Set(), path = [];
    let count = 0;
    const score = (s, m) => { // önce kutu tamamlayan, sonra aynı rengin yanına giden hamleler
      const c = s.b[m[0]].f[m[1]], d = s.b[m[2]].f;
      const same = d.filter((x) => x === c).length;
      return same * 10 + (d.every((x) => !x) ? 1 : 0);
    };
    function dfs(s) {
      if (isWon(s)) return true;
      if (++count > limit) return false;
      const k = key(s); if (seen.has(k)) return false; seen.add(k);
      const ms = moves(s).sort((m1, m2) => score(s, m2) - score(s, m1));
      for (const m of ms) {
        const t = cloneState(s); move(t, m[0], m[1], m[2]);
        path.push(m);
        if (dfs(t)) return true;
        path.pop();
      }
      return false;
    }
    return dfs(s0) ? path.slice() : null;
  }
  // Affedicilik: dikkatsiz oyuncunun kazanma oranı. Bu oyuncu hamlelerin yarısında rastgele oynar, yarısında
  // gördüğü bir eşi tamamlamaya çalışır (tamamen rastgele oyuncu çok renkte hiç kazanamıyor, insanı yansıtmıyordu).
  function forgiveness(level, trials = 300, rnd = Math.random, greedy = 0.5) {
    let win = 0;
    for (let t = 0; t < trials; t++) {
      const s = makeState(level);
      for (let step = 0; step < 400; step++) {
        if (isWon(s)) { win++; break; }
        const ms = moves(s);
        if (!ms.length) break;
        let pool = ms;
        if (rnd() < greedy) {
          const good = ms.filter((m) => s.b[m[2]].f.includes(s.b[m[0]].f[m[1]]));
          if (good.length) pool = good;
        }
        const m = pool[Math.floor(rnd() * pool.length)];
        move(s, m[0], m[1], m[2]);
      }
    }
    return win / trials;
  }
  function validate(level) {
    const count = {};
    for (const layers of level.boxes) {
      if (!layers.length) return "boş kutu tanımı";
      for (const r of layers) {
        if (r.length !== SLOTS) return "her sıra 3 göz olmalı";
        for (const c of r) if (c !== ".") count[c] = (count[c] || 0) + 1;
      }
      for (const r of layers.slice(1)) if (r.includes(".")) return "arka sıralar dolu olmalı";
    }
    for (const c in count) if (count[c] % SLOTS) return c + " sayısı 3'ün katı değil";
    return null;
  }
  const api = { SLOTS, makeState, cloneState, canMove, move, isWon, anyMove, moves, key, solve, forgiveness, validate, freeSlot };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.BoxEngine = api;
})(typeof window !== "undefined" ? window : globalThis);
