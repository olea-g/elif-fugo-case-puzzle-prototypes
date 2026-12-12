// Çiçek bölümü kuralları + çözücü. Hem tarayıcıda (oyun) hem Node'da (level araçları) çalışır.
// Raflar yatay. Her raf bir yazı: harfler soldan sağa çiçekler. "" = boş raf.
// Rafın İKİ UCU DA AÇIK: çiçek soldan da sağdan da alınır, soldan da sağdan da konur.
// Uçtaki aynı renk çiçekler birlikte taşınır (şişedeki gibi). Sadece aynı rengin yanına ya da boş rafa konur.
// Raf tek renkle dolunca kapanır (öz hazır), bir daha kullanılmaz.
(function (root) {
  "use strict";

  function isComplete(arr, cap) {
    if (arr.length !== cap) return false;
    for (let i = 1; i < arr.length; i++) if (arr[i] !== arr[0]) return false;
    return true;
  }

  // level.cap: uzun rafların boyu (her renkten bu kadar çiçek var). level.small: kısa yardımcı rafların boyu (isteğe bağlı).
  // Kısa raf hiç kapanmaz, sadece ara yer. Raflar listede: önce uzun raflar, sonra kısa raflar.
  function makeState(level) {
    const cap = level.cap || 6;
    const s = level.shelves.map((x) => x.split(""));
    const small = level.small || [];
    const caps = s.map((x, i) => (i >= s.length - small.length ? small[i - (s.length - small.length)] : cap));
    return { cap, caps, s, done: s.map((a, i) => caps[i] === cap && isComplete(a, cap)) };
  }
  function cloneState(st) {
    return { cap: st.cap, caps: st.caps, s: st.s.map((x) => x.slice()), done: st.done.slice() };
  }

  // end: 0 = sol uç, 1 = sağ uç
  const endColor = (arr, end) => (end ? arr[arr.length - 1] : arr[0]);
  function run(arr, end) {
    if (!arr.length) return 0;
    const c = endColor(arr, end);
    let n = 0;
    if (end) { for (let i = arr.length - 1; i >= 0 && arr[i] === c; i--) n++; }
    else { for (let i = 0; i < arr.length && arr[i] === c; i++) n++; }
    return n;
  }

  function canMove(st, i, a, j, b) {
    if (i === j) return false;
    const src = st.s[i], dst = st.s[j];
    if (!src.length || st.done[i] || st.done[j]) return false;
    if (dst.length >= st.caps[j]) return false;
    return dst.length === 0 || endColor(dst, b) === endColor(src, a);
  }

  // Hamleyi uygular: kaç çiçek taşındı, rengi ne, hedef raf kapandı mı.
  function move(st, i, a, j, b) {
    const src = st.s[i], dst = st.s[j];
    const c = endColor(src, a);
    const n = Math.min(run(src, a), st.caps[j] - dst.length);
    for (let k = 0; k < n; k++) {
      const f = a ? src.pop() : src.shift();
      if (b) dst.push(f); else dst.unshift(f);
    }
    let doneNow = false;
    if (st.caps[j] === st.cap && isComplete(dst, st.cap)) { st.done[j] = true; doneNow = true; }
    return { n, color: c, doneNow };
  }

  function isWon(st) {
    for (let i = 0; i < st.s.length; i++) if (st.s[i].length && !st.done[i]) return false;
    return true;
  }

  // Hedef rafa hangi uçtan konacağı: boşsa dokunulan taraf; doluysa rengi uyan uç (ikisi de uyarsa dokunulan taraf).
  function pickEnd(st, i, a, j, side) {
    if (canMove(st, i, a, j, side)) return side;
    if (canMove(st, i, a, j, 1 - side)) return 1 - side;
    return -1;
  }

  function anyMove(st) {
    for (let i = 0; i < st.s.length; i++) for (let a = 0; a < 2; a++) for (let j = 0; j < st.s.length; j++) for (let b = 0; b < 2; b++) if (canMove(st, i, a, j, b)) return true;
    return false;
  }

  // Anlamsız hamleleri ele (tek renkli rafı boş rafa taşımak, boş rafın iki ucu aynı, ...)
  function usefulMoves(st) {
    const out = [];
    for (let i = 0; i < st.s.length; i++) {
      const src = st.s[i];
      if (!src.length || st.done[i]) continue;
      const uniform = run(src, 0) === src.length;
      for (let a = 0; a < (uniform ? 1 : 2); a++) {
        let triedEmpty = false;
        for (let j = 0; j < st.s.length; j++) {
          const dst = st.s[j];
          if (!dst.length) {
            if (uniform || triedEmpty || !canMove(st, i, a, j, 0)) continue;
            triedEmpty = true; out.push([i, a, j, 0]); continue;
          }
          const dstUniform = run(dst, 0) === dst.length; // tek renkli rafın iki ucu aynı sonucu verir
          for (let b = 0; b < (dstUniform ? 1 : 2); b++) if (canMove(st, i, a, j, b)) out.push([i, a, j, b]);
        }
      }
    }
    return out;
  }

  // Raf ters çevrilse de aynı durum; raflar yer değiştirse de aynı durum.
  function key(st) {
    return st.s.map((x, i) => {
      const f = x.join(""), r = x.slice().reverse().join("");
      return st.caps[i] + (st.done[i] ? "#" : ":") + (f < r ? f : r);
    }).sort().join("|");
  }

  function solve(level, maxNodes) {
    maxNodes = maxNodes || 400000;
    const start = makeState(level);
    if (isWon(start)) return { moves: [], nodes: 1 };
    const seen = new Set([key(start)]);
    let frontier = [{ st: start, path: [] }];
    let nodes = 0;
    while (frontier.length) {
      const next = [];
      for (const { st, path } of frontier) {
        for (const m of usefulMoves(st)) {
          const ns = cloneState(st);
          move(ns, m[0], m[1], m[2], m[3]);
          const k = key(ns);
          if (seen.has(k)) continue;
          seen.add(k);
          const np = path.concat([m]);
          if (isWon(ns)) return { moves: np, nodes };
          if (++nodes > maxNodes) return { moves: null, nodes, capped: true };
          next.push({ st: ns, path: np });
        }
      }
      frontier = next;
    }
    return { moves: null, nodes };
  }

  // Hızlı "çözülebilir mi" kontrolü (derinlik öncelikli; en kısa çözümü değil, bir çözümü bulur).
  function solvable(level, maxNodes) {
    maxNodes = maxNodes || 300000;
    const seen = new Set();
    let n = 0;
    function go(st, d) {
      if (isWon(st)) return d;
      if (++n > maxNodes) return -2;
      const k = key(st);
      if (seen.has(k)) return -1;
      seen.add(k);
      for (const m of usefulMoves(st)) { const ns = cloneState(st); move(ns, m[0], m[1], m[2], m[3]); const v = go(ns, d + 1); if (v !== -1) return v; }
      return -1;
    }
    return go(makeState(level), 0); // hamle sayısı, -1 çözümsüz, -2 sınır aşıldı
  }

  // Rastgele oynayan oyuncu taklidi (şişelerdeki ölçüyle aynı mantık). Yüksek = affedici.
  function forgiveness(level, runs, seed) {
    runs = runs || 400;
    let r = seed || 12345;
    const rand = () => ((r = (r * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
    let wins = 0;
    for (let k = 0; k < runs; k++) {
      const st = makeState(level);
      const seen = new Set([key(st)]);
      for (let step = 0; step < 300; step++) {
        if (isWon(st)) { wins++; break; }
        const moves = usefulMoves(st).filter((m) => { const ns = cloneState(st); move(ns, m[0], m[1], m[2], m[3]); return !seen.has(key(ns)); });
        if (!moves.length) break;
        const closing = moves.filter((m) => st.s[m[2]].length > 0 && st.caps[m[2]] === st.cap && st.s[m[2]].length + run(st.s[m[0]], m[1]) >= st.cap);
        const pick = closing.length && rand() < 0.7 ? closing : moves;
        const m = pick[Math.floor(rand() * pick.length)];
        move(st, m[0], m[1], m[2], m[3]);
        seen.add(key(st));
      }
    }
    return wins / runs;
  }

  function validate(level) {
    const cap = level.cap || 6;
    const count = {};
    const st = makeState(level);
    for (let i = 0; i < level.shelves.length; i++) {
      const s = level.shelves[i];
      if (s.length > st.caps[i]) return "Raf kapasiteden dolu: " + s;
      for (const c of s) count[c] = (count[c] || 0) + 1;
    }
    for (const c in count) if (count[c] !== cap) return "Renk " + c + " " + count[c] + " çiçek (" + cap + " olmalı)";
    return null;
  }

  const api = { makeState, cloneState, canMove, move, isWon, run, endColor, pickEnd, anyMove, usefulMoves, solve, solvable, forgiveness, validate, isComplete };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.FlowerEngine = api;
})(typeof window !== "undefined" ? window : globalThis);
