// Oyun kuralları + çözücü. Hem tarayıcıda (oyun) hem Node'da (level araçları) çalışır.
// Sıvılar harflerle tutulur, şişedeki sıra: alttan üste.
(function (root) {
  "use strict";

  function makeState(level) {
    const cap = level.cap || 4;
    return {
      cap,
      b: level.bottles.map((s) => s.split("")),
      corked: level.bottles.map((s) => isComplete(s.split(""), cap)),
    };
  }

  function cloneState(s) {
    return { cap: s.cap, b: s.b.map((x) => x.slice()), corked: s.corked.slice() };
  }

  function isComplete(arr, cap) {
    if (arr.length !== cap) return false;
    for (let i = 1; i < arr.length; i++) if (arr[i] !== arr[0]) return false;
    return true;
  }

  function topRun(arr) {
    if (!arr.length) return 0;
    const c = arr[arr.length - 1];
    let n = 0;
    for (let i = arr.length - 1; i >= 0 && arr[i] === c; i--) n++;
    return n;
  }

  function canPour(s, i, j) {
    if (i === j) return false;
    const a = s.b[i], t = s.b[j];
    if (!a.length || s.corked[i] || s.corked[j]) return false;
    if (t.length >= s.cap) return false;
    return t.length === 0 || t[t.length - 1] === a[a.length - 1];
  }

  // Hamleyi uygular, kaç birim döküldüğünü ve hedefin kapanıp kapanmadığını döner.
  function pour(s, i, j) {
    const a = s.b[i], t = s.b[j];
    const n = Math.min(topRun(a), s.cap - t.length);
    const c = a[a.length - 1];
    for (let k = 0; k < n; k++) t.push(a.pop());
    let corkedNow = false;
    if (isComplete(t, s.cap)) { s.corked[j] = true; corkedNow = true; }
    return { n, color: c, corkedNow };
  }

  function isWon(s) {
    for (let i = 0; i < s.b.length; i++) if (s.b[i].length && !s.corked[i]) return false;
    return true;
  }

  // Anlamsız hamleleri ele: tek renkli şişeyi boş şişeye dökmek hiçbir şey değiştirmez.
  function usefulMoves(s) {
    const out = [];
    for (let i = 0; i < s.b.length; i++) {
      const a = s.b[i];
      if (!a.length || s.corked[i]) continue;
      const uniform = topRun(a) === a.length;
      let triedEmpty = false;
      for (let j = 0; j < s.b.length; j++) {
        if (!canPour(s, i, j)) continue;
        if (!s.b[j].length) {
          if (uniform || triedEmpty) continue; // boş şişeler birbirinin aynısı
          triedEmpty = true;
        }
        out.push([i, j]);
      }
    }
    return out;
  }

  // Şişeler yer değiştirse de durum aynıdır: sıralı anahtar.
  function key(s) {
    return s.b.map((x, i) => (s.corked[i] ? "#" : "") + x.join("")).sort().join("|");
  }

  // En kısa çözüm (BFS). Çözüm yoksa null.
  function solve(level, maxNodes) {
    maxNodes = maxNodes || 400000;
    const start = makeState(level);
    if (isWon(start)) return { moves: [], nodes: 1 };
    const seen = new Map();
    seen.set(key(start), null);
    let frontier = [{ s: start, path: [] }];
    let nodes = 0;
    while (frontier.length) {
      const next = [];
      for (const { s, path } of frontier) {
        for (const [i, j] of usefulMoves(s)) {
          const ns = cloneState(s);
          pour(ns, i, j);
          const k = key(ns);
          if (seen.has(k)) continue;
          seen.set(k, null);
          const np = path.concat([[i, j]]);
          if (isWon(ns)) return { moves: np, nodes };
          if (++nodes > maxNodes) return { moves: null, nodes, capped: true };
          next.push({ s: ns, path: np });
        }
      }
      frontier = next;
    }
    return { moves: null, nodes };
  }

  // Basit bir oyuncu taklidi: her adımda geçerli hamlelerden birini rastgele seçer.
  // Yüzde kaçı çıkmaza girmeden bitirebiliyor? Yüksek = affedici, düşük = dikkat isteyen.
  function forgiveness(level, runs, seed) {
    runs = runs || 400;
    let r = seed || 12345;
    const rand = () => ((r = (r * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
    let wins = 0;
    for (let k = 0; k < runs; k++) {
      const s = makeState(level);
      const seen = new Set([key(s)]);
      for (let step = 0; step < 300; step++) {
        if (isWon(s)) { wins++; break; }
        const moves = usefulMoves(s).filter(([i, j]) => {
          const ns = cloneState(s); pour(ns, i, j); return !seen.has(key(ns));
        });
        if (!moves.length) break;
        // Oyuncu genelde kapanışa giden hamleyi görür.
        const closing = moves.filter(([i, j]) => s.b[j].length + topRun(s.b[i]) >= s.cap && s.b[j].length > 0);
        const pick = closing.length && rand() < 0.7 ? closing : moves;
        const [i, j] = pick[Math.floor(rand() * pick.length)];
        pour(s, i, j);
        seen.add(key(s));
      }
    }
    return wins / runs;
  }

  function validate(level) {
    const cap = level.cap || 4;
    const count = {};
    for (const s of level.bottles) {
      if (s.length > cap) return "Şişe kapasiteden dolu: " + s;
      for (const c of s) count[c] = (count[c] || 0) + 1;
    }
    for (const c in count) if (count[c] !== cap) return "Renk " + c + " " + count[c] + " birim (" + cap + " olmalı)";
    return null;
  }

  const api = { makeState, cloneState, canPour, pour, isWon, topRun, usefulMoves, solve, forgiveness, validate, isComplete };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SortEngine = api;
})(typeof window !== "undefined" ? window : globalThis);
