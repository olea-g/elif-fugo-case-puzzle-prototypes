// BORU OYUNU — kurallar ve çözücü. Hem tarayıcıda (window.PipeEngine) hem Node'da çalışır.
//
// Izgara: level.grid satır satır yazı, hücreler boşlukla ayrılır.
//   "I1" = düz boru, 1 kez döndürülmüş   "L0" = köşe   "T2" = T   "X0" = artı   "." = boş
//   Sona "*" eklenirse boru sabittir, döndürülemez (ör. "I1*").
// Kenarlar: 0 yukarı, 1 sağ, 2 aşağı, 3 sol. Her dokunuş boruyu saat yönünde 90° çevirir.
// start: karakterin girdiği hücre ve kenar ({x, y, side}); end: hazineye çıkılan hücre ve kenar.
// key (13 Ara, isteğe bağlı): {x, y}. Çıkış kilitli; yol önce anahtarın olduğu borudan geçmeli, sonra çıkışa.
(function (root) {
  const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
  const BASE = { I: [0, 2], L: [0, 1], T: [1, 2, 3], X: [0, 1, 2, 3] };

  function openings(t, r) { return BASE[t].map((s) => (s + r) % 4); }

  function makeState(level) {
    const rows = level.grid.map((row) => row.trim().split(/\s+/));
    const h = rows.length, w = rows[0].length;
    const cells = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const tok = rows[y][x];
      if (!tok || tok === ".") { cells.push(null); continue; }
      cells.push({ t: tok[0], r: +tok[1] % 4, fixed: tok.endsWith("*") });
    }
    return { w, h, cells, start: level.start, end: level.end, key: level.key || null, moves: 0 };
  }
  const cloneState = (s) => Object.assign({}, s, { cells: s.cells.map((c) => (c ? Object.assign({}, c) : null)) });
  const idx = (s, x, y) => y * s.w + x;
  const inGrid = (s, x, y) => x >= 0 && y >= 0 && x < s.w && y < s.h;

  function rotate(s, i) {
    const c = s.cells[i];
    if (!c || c.fixed) return false;
    c.r = (c.r + 1) % 4;
    s.moves++;
    return true;
  }

  // Girişten bağlı olan hücreleri bul. reached: hazineye ulaşıldı mı; route: girişten çıkışa hücre sırası.
  function trace(s) {
    const { start, end } = s;
    const si = idx(s, start.x, start.y);
    const connected = new Set();
    const c0 = s.cells[si];
    if (!c0 || !openings(c0.t, c0.r).includes(start.side)) return { connected, reached: false, route: [] };
    const prev = new Map([[si, -1]]);
    const queue = [si];
    connected.add(si);
    let reached = false;
    while (queue.length) {
      const i = queue.shift();
      const x = i % s.w, y = (i / s.w) | 0, c = s.cells[i];
      const ops = openings(c.t, c.r);
      if (i === idx(s, end.x, end.y) && ops.includes(end.side)) reached = true;
      for (const o of ops) {
        const nx = x + DX[o], ny = y + DY[o];
        if (!inGrid(s, nx, ny)) continue;
        const j = idx(s, nx, ny), n = s.cells[j];
        if (!n || connected.has(j)) continue;
        if (!openings(n.t, n.r).includes((o + 2) % 4)) continue;
        connected.add(j); prev.set(j, i); queue.push(j);
      }
    }
    // Anahtar: çıkışa bağlı olmak yetmez, anahtarın borusu da girişe bağlı olmalı.
    const endLinked = reached;
    const ki = s.key ? idx(s, s.key.x, s.key.y) : -1;
    const hasKey = ki < 0 || connected.has(ki);
    reached = endLinked && hasKey;
    let route = [];
    if (reached) {
      if (ki < 0) { let i = idx(s, end.x, end.y); while (i !== -1) { route.unshift(i); i = prev.get(i); } }
      else { // giriş → anahtar, sonra anahtar → çıkış (anahtar yan koldaysa sincap aynı yoldan geri döner)
        const a = pathBetween(s, si, ki), b = pathBetween(s, ki, idx(s, end.x, end.y));
        route = a.concat(b.slice(1));
      }
    }
    return { connected, reached, route, endLinked, hasKey, keyIdx: ki };
  }
  // Bağlı borular içinde iki hücre arası en kısa hücre sırası (BFS)
  function pathBetween(s, a, b) {
    const prev = new Map([[a, -1]]), q = [a];
    while (q.length) {
      const i = q.shift();
      if (i === b) break;
      const x = i % s.w, y = (i / s.w) | 0, c = s.cells[i];
      for (const o of openings(c.t, c.r)) {
        const nx = x + DX[o], ny = y + DY[o];
        if (!inGrid(s, nx, ny)) continue;
        const j = idx(s, nx, ny), n = s.cells[j];
        if (!n || prev.has(j) || !openings(n.t, n.r).includes((o + 2) % 4)) continue;
        prev.set(j, i); q.push(j);
      }
    }
    const out = [];
    if (!prev.has(b)) return out;
    for (let i = b; i !== -1; i = prev.get(i)) out.unshift(i);
    return out;
  }

  // En az dokunuşla girişi çıkışa bağla (Dijkstra; durum = hücre + girilen kenar).
  function solve(level) {
    const s = makeState(level);
    const { start, end } = s;
    const ki = s.key ? idx(s, s.key.x, s.key.y) : -1;
    const best = new Map();
    const i0 = idx(s, start.x, start.y);
    const pq = [{ cost: 0, i: i0, side: start.side, path: [], k: ki < 0 || i0 === ki }];
    while (pq.length) {
      pq.sort((a, b) => a.cost - b.cost);
      const cur = pq.shift();
      const key = (cur.i * 4 + cur.side) * 2 + (cur.k ? 1 : 0);
      if (best.has(key) && best.get(key) <= cur.cost) continue;
      best.set(key, cur.cost);
      const c = s.cells[cur.i];
      if (!c) continue;
      const x = cur.i % s.w, y = (cur.i / s.w) | 0;
      for (let r = 0; r < 4; r++) {
        if (c.fixed && r !== c.r) continue;
        const ops = openings(c.t, r);
        if (!ops.includes(cur.side)) continue;
        const taps = (r - c.r + 4) % 4;
        for (const o of ops) {
          if (o === cur.side) continue;
          if (cur.path.some((p) => p.i === cur.i)) continue;
          const step = { i: cur.i, r, taps };
          if (cur.i === idx(s, end.x, end.y) && o === end.side && cur.k) {
            const path = cur.path.concat([step]);
            return { taps: cur.cost + taps, path, length: path.length };
          }
          const nx = x + DX[o], ny = y + DY[o];
          if (!inGrid(s, nx, ny) || !s.cells[idx(s, nx, ny)]) continue;
          const ni = idx(s, nx, ny);
          pq.push({ cost: cur.cost + taps, i: ni, side: (o + 2) % 4, path: cur.path.concat([step]), k: cur.k || ni === ki });
        }
      }
    }
    return null;
  }

  // Hamle sınırı: çözüm dokunuşu + pay (bölümde "moves" yazıyorsa o kullanılır)
  function moveLimit(level, minTaps) {
    if (level.free) return Infinity; // ilk bölümler: sınır yok
    if (level.moves) return level.moves;
    // 13 Ara: zor 3 → 6, çok zor 2 → 4. Bir boruyu fazla çevirmek geri dönmek için 3 dokunuş daha yedirir;
    // eski paylar tek hatayı bile affetmiyordu (oyuncu geri bildirimi).
    const pad = level.tag === "veryhard" ? 4 : level.tag === "hard" ? 6 : Math.max(4, Math.ceil(minTaps * 0.6));
    return minTaps + pad;
  }

  const api = { DX, DY, BASE, openings, makeState, cloneState, rotate, trace, solve, moveLimit, idx, pathBetween };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.PipeEngine = api;
})(typeof window !== "undefined" ? window : globalThis);
