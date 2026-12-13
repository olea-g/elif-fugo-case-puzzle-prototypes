// Pipe Quest: bazı bölümlere anahtar koyar (13 Ara).
//   node tools/pipe_keys.js        → pipes/levels.js'e "key" ekler (bölümlerin kendisi değişmez)
//   node tools/pipe_keys.js --dry  → sadece tabloyu yazar
// Bu bölümler aynı ızgara boyutu ve aynı zorluk puanıyla yeniden üretilir. Anahtar, anahtarsız en kısa yolun
// dışındaki bir boruya konur: oyuncu yolu anahtara doğru saptırmak zorunda kalır (2+ dokunuş fazlası).
// İlk kez 20. bölümde (çok zor 19'dan sonra, yalnız), sonra karışık bölümlerde. Zor/çok zor bölümlere konmaz.
const fs = require("fs"), path = require("path"), vm = require("vm");
const E = require("../pipes/engine.js");
const FILE = path.join(__dirname, "../pipes/levels.js");
const KEY_LEVELS = [20, 22, 25, 27, 31, 33, 36, 38, 42, 45, 47, 50];

const ctx = { window: {} };
const src = fs.readFileSync(FILE, "utf8");
vm.runInNewContext(src, ctx);
const L = ctx.window.LEVELS;

function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const rand = rng(20261213);

function metrics(level) {
  const sol = E.solve(level);
  if (!sol) return null;
  const s = E.makeState(level);
  const tiles = s.cells.filter(Boolean).length;
  const onPath = new Set(sol.path.map((p) => p.i));
  const limit = E.moveLimit(level, sol.taps);
  const score = sol.taps + sol.length * 0.6 + (tiles - onPath.size) * 0.5 + (limit === Infinity ? 0 : Math.max(0, 6 - (limit - sol.taps)) * 1.5);
  return { taps: sol.taps, length: sol.length, score: Math.round(score * 10) / 10, solvedAtStart: E.trace(s).reached };
}
function dirTo(a, b) { for (let d = 0; d < 4; d++) if (a[0] + E.DX[d] === b[0] && a[1] + E.DY[d] === b[1]) return d; return -1; }
// pipe_build50.js'teki gibi: soldan sağa rastgele yol + tuzak borular (mirror: sağdan sola)
function candidate(W, H, decoy, mirror) {
  const sy = Math.floor(rand() * H), ey = Math.floor(rand() * H);
  const p = [[0, sy]], seen = new Set(["0," + sy]);
  let ok = false;
  for (let step = 0; step < W * H * 3; step++) {
    const [x, y] = p[p.length - 1];
    if (x === W - 1 && y === ey) { ok = true; break; }
    const opts = [];
    for (let d = 0; d < 4; d++) {
      const nx = x + E.DX[d], ny = y + E.DY[d];
      if (nx < 0 || ny < 0 || nx >= W || ny >= H || seen.has(nx + "," + ny)) continue;
      opts.push([d, nx, ny, d === 1 ? 1.4 : 1]);
    }
    if (!opts.length) break;
    let tot = opts.reduce((a, o) => a + o[3], 0), pick = rand() * tot, ch = opts[0];
    for (const o of opts) { pick -= o[3]; if (pick <= 0) { ch = o; break; } }
    p.push([ch[1], ch[2]]); seen.add(ch[1] + "," + ch[2]);
  }
  if (!ok || p.length < W + 2) return null;
  const grid = Array.from({ length: H }, () => Array(W).fill("."));
  for (let k = 0; k < p.length; k++) {
    const [x, y] = p[k];
    const inSide = k === 0 ? 3 : (dirTo(p[k - 1], p[k]) + 2) % 4;
    const outSide = k === p.length - 1 ? 1 : dirTo(p[k], p[k + 1]);
    grid[y][x] = ((inSide + 2) % 4 === outSide ? "I" : "L") + Math.floor(rand() * 4);
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (grid[y][x] !== "." || rand() > decoy) continue;
    grid[y][x] = ["I", "L", "L"][Math.floor(rand() * 3)] + Math.floor(rand() * 4);
  }
  let start = { x: 0, y: sy, side: 3 }, end = { x: W - 1, y: ey, side: 1 }, rows = grid;
  if (mirror) {
    rows = grid.map((r) => r.slice().reverse().map((t) => (t === "." ? t : t[0] + Math.floor(rand() * 4))));
    start = { x: W - 1, y: sy, side: 1 }; end = { x: 0, y: ey, side: 3 };
  }
  return { start, end, grid: rows.map((r) => r.join(" ")) };
}

const rows = [];
for (const n of KEY_LEVELS) {
  const old = L[n - 1], om = metrics(old);
  const s0 = E.makeState(old), W = s0.w, H = s0.h, mirror = old.start.side === 1;
  const [lo, hi] = n === 20 ? [2, 3] : [2, Math.max(4, Math.ceil(om.taps * 0.3))];
  let best = null;
  const tgt = n === 20 ? om.score * 0.85 : om.score; // tanıtım bölümü biraz daha kolay
  for (let t = 0; t < 2500; t++) {
    const lv = candidate(W, H, (n === 20 ? 0.35 : 0.55) + rand() * 0.4, mirror);
    if (!lv) continue;
    const base = E.solve(lv);
    if (!base || base.taps < 3) continue;
    const s = E.makeState(lv), on = new Set(base.path.map((p) => p.i));
    s.cells.forEach((c, i) => {
      if (!c || on.has(i)) return;
      const key = { x: i % W, y: (i / W) | 0 };
      const kl = Object.assign({}, lv, { key });
      const m = metrics(kl);
      if (!m || m.solvedAtStart) return;
      const d = m.taps - base.taps;
      if (d < lo || d > hi) return;
      const cost = Math.abs(m.score - tgt) + Math.abs(m.taps - om.taps) * 0.4;
      if (!best || cost < best.cost) best = { lv: kl, m, d, cost };
    });
  }
  if (!best) { console.log(n, "uygun bölüm bulunamadı"); continue; }
  L[n - 1] = best.lv;
  rows.push({ n, before: om.taps, beforeScore: om.score, after: best.m.taps, score: best.m.score, d: best.d, limit: E.moveLimit(best.lv, best.m.taps), key: best.lv.key });
}
console.log("bölüm | eski en az | eski zorluk | yeni en az (anahtar +) | yeni zorluk | sınır");
for (const r of rows) console.log(`${r.n} | ${r.before} | ${r.beforeScore} | ${r.after} (+${r.d}) | ${r.score} | ${r.limit}`);

if (!process.argv.includes("--dry")) {
  // her bölümün yorum satırını koru, sadece JSON satırını değiştir
  const out = src.split("\n");
  let k = -1;
  for (let j = 0; j < out.length; j++) {
    if (!out[j].startsWith("  {")) continue;
    k++;
    const lv = L[k];
    out[j] = "  " + JSON.stringify(lv) + ",";
    if (lv.key && j > 0 && out[j - 1].startsWith("  //") && !out[j - 1].includes("anahtar")) {
      const sol = E.solve(lv);
      const m = metrics(lv);
      out[j - 1] = out[j - 1].replace(/en az \d+ dokunuş, zorluk [\d.]+/, `anahtarlı, en az ${m.taps} dokunuş, zorluk ${m.score}`);
    }
  }
  fs.writeFileSync(FILE, out.join("\n"));
  console.log("pipes/levels.js yazıldı");
}
