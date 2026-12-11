// Boru oyunu bölüm aracı.
//   node tools/pipe_levels.js report            → her bölümü çöz, ölçüleri yaz
//   node tools/pipe_levels.js gen W H [tuzak 0-1] [seed] [adet]
//        → rastgele aday bölümler üretir, çözücüden geçirir, ölçüleriyle yazar
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const E = require("../pipes/engine.js");

function loadLevels() {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../pipes/levels.js"), "utf8"), ctx);
  return ctx.window.LEVELS;
}

function metrics(level) {
  const sol = E.solve(level);
  const s = E.makeState(level);
  const tiles = s.cells.filter(Boolean).length;
  if (!sol) return { ok: false, tiles };
  const onPath = new Set(sol.path.map((p) => p.i));
  const decoys = tiles - onPath.size;
  const limit = E.moveLimit(level, sol.taps);
  const solvedAtStart = E.trace(s).reached;
  // zorluk skoru: dokunuş + yol uzunluğu + tuzak etkisi, hamle payı azaldıkça artar
  const score = sol.taps * 1.0 + sol.length * 0.6 + decoys * 0.5 + (limit === Infinity ? 0 : Math.max(0, 6 - (limit - sol.taps)) * 1.5);
  return { ok: true, w: s.w, h: s.h, tiles, taps: sol.taps, length: sol.length, decoys, limit, score: Math.round(score * 10) / 10, solvedAtStart };
}

function report() {
  const levels = loadLevels();
  console.log("No  Etiket    Izgara  Boru  EnAzDokunuş  Yol  Tuzak  HamleSınırı  Zorluk");
  levels.forEach((lv, i) => {
    const m = metrics(lv);
    if (!m.ok) { console.log(String(i + 1).padStart(2), " ÇÖZÜLEMİYOR!"); return; }
    console.log(
      String(i + 1).padStart(2), " ", (lv.tag || "-").padEnd(8), `${m.w}x${m.h}`.padEnd(7), String(m.tiles).padStart(4),
      String(m.taps).padStart(12), String(m.length).padStart(4), String(m.decoys).padStart(6), (m.limit === Infinity ? "yok" : String(m.limit)).padStart(12),
      String(m.score).padStart(7), m.solvedAtStart ? "  (BAŞTAN ÇÖZÜLÜ!)" : ""
    );
  });
}

// ---- üretici ----
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

function gen(W, H, decoy, seed, count) {
  const rand = rng(seed);
  const out = [];
  let tries = 0;
  while (out.length < count && tries < count * 400) {
    tries++;
    const sy = Math.floor(rand() * H), ey = Math.floor(rand() * H);
    // girişten çıkışa rastgele, kendini kesmeyen yol
    const path = [[0, sy]];
    const seen = new Set(["0," + sy]);
    let ok = false;
    for (let step = 0; step < W * H * 3; step++) {
      const [x, y] = path[path.length - 1];
      if (x === W - 1 && y === ey) { ok = true; break; }
      const opts = [];
      for (let d = 0; d < 4; d++) {
        const nx = x + E.DX[d], ny = y + E.DY[d];
        if (nx < 0 || ny < 0 || nx >= W || ny >= H || seen.has(nx + "," + ny)) continue;
        const w = d === 1 ? 2.2 : 1; // sağa biraz daha eğilimli
        opts.push([d, nx, ny, w]);
      }
      if (!opts.length) break;
      let tot = opts.reduce((a, o) => a + o[3], 0), pick = rand() * tot, ch = opts[0];
      for (const o of opts) { pick -= o[3]; if (pick <= 0) { ch = o; break; } }
      path.push([ch[1], ch[2]]); seen.add(ch[1] + "," + ch[2]);
    }
    if (!ok || path.length < W) continue;
    const grid = Array.from({ length: H }, () => Array(W).fill("."));
    for (let k = 0; k < path.length; k++) {
      const [x, y] = path[k];
      const inSide = k === 0 ? 3 : (dirTo(path[k - 1], path[k]) + 2) % 4;
      const outSide = k === path.length - 1 ? 1 : dirTo(path[k], path[k + 1]);
      const type = (inSide + 2) % 4 === outSide ? "I" : "L";
      grid[y][x] = type + Math.floor(rand() * 4);
    }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (grid[y][x] !== "." || rand() > decoy) continue;
      const t = ["I", "L", "L"][Math.floor(rand() * 3)]; // T yok (11 Ara): sadece düz ve dirsek
      grid[y][x] = t + Math.floor(rand() * 4);
    }
    const level = { start: { x: 0, y: sy, side: 3 }, end: { x: W - 1, y: ey, side: 1 }, grid: grid.map((r) => r.join(" ")) };
    const m = metrics(level);
    if (!m.ok || m.solvedAtStart) continue;
    out.push({ level, m });
  }
  out.sort((a, b) => a.m.score - b.m.score);
  for (const { level, m } of out) {
    console.log(`// ${W}x${H} dokunuş ${m.taps}, yol ${m.length}, tuzak ${m.decoys}, sınır ${m.limit}, zorluk ${m.score}`);
    console.log("  " + JSON.stringify(level) + ",");
  }
}
function dirTo(a, b) { for (let d = 0; d < 4; d++) if (a[0] + E.DX[d] === b[0] && a[1] + E.DY[d] === b[1]) return d; return -1; }

const [cmd, ...args] = process.argv.slice(2);
if (cmd === "gen") gen(+args[0] || 4, +args[1] || 4, args[2] != null ? +args[2] : 0.5, +args[3] || 1, +args[4] || 8);
else report();
