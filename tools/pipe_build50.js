// Pipe Quest: 50 bölümü zorluk eğrisine göre kurar (11 Ara).
//   node tools/pipe_build50.js          → pipes/levels.js'i yeniden yazar (1-5. bölümler aynen kalır)
//   node tools/pipe_build50.js --dry    → sadece tabloyu yazar
//
// Eğri (Fugo'daki örüntü, notlar.md): zor bölümler 14/24/34/44, çok zor 19/29/39/49.
// Her zirveden sonra rahatlama bölümü gelir, iki zor bölüm art arda gelmez.
// Taban zorluk 6. bölümde ~11'den 50. bölümde ~40'a yavaşça çıkar.
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const E = require("../pipes/engine.js");

function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const rand = rng(20261211);

function tagFor(n) {
  if (n >= 14 && n % 10 === 4) return "hard";
  if (n >= 19 && n % 10 === 9) return "veryhard";
  return undefined;
}
// 10'luk bloktaki yerine göre çarpan: zirveler ve hemen arkasından rahatlama
const MULT = { 1: 0.9, 2: 1.0, 3: 1.06, 4: 1.45, 5: 0.72, 6: 0.95, 7: 1.05, 8: 1.12, 9: 1.7, 0: 0.72 };
function target(n) {
  const base = 11 + (n - 6) * (29 / 44);
  let m = MULT[n % 10];
  if (n < 14 && n % 10 === 4) m = 1.1; // henüz zor bölüm yok
  if (n < 19 && n % 10 === 9) m = 1.12;
  if (n === 6) m = 0.95; // 5'ten 6'ya yumuşak geçiş (hamle sınırı burada başlıyor)
  return base * m;
}
function sizesFor(n, tag) {
  const big = tag ? 1 : 0;
  if (n <= 10) return [[4, 4], [4, 5], [5, 4]];
  if (n <= 20) return big ? [[5, 5], [5, 6]] : [[4, 5], [5, 4], [5, 5], [4, 6]];
  if (n <= 30) return big ? [[5, 6], [5, 7]] : [[4, 6], [5, 5], [5, 6], [6, 5]];
  if (n <= 40) return big ? [[5, 7], [6, 7]] : [[5, 5], [5, 6], [6, 6], [5, 7]];
  return big ? [[6, 7], [6, 8]] : [[5, 6], [6, 6], [5, 7], [6, 7]];
}

function tapRange(n, tag) {
  if (tag === "hard") return [Math.round(9 + (n - 14) / 3), 99];
  if (tag === "veryhard") return [Math.round(13 + (n - 19) / 3), 99];
  return [Math.floor(3 + (n - 6) * 0.25), Math.ceil(6 + (n - 6) * 0.45)];
}
function metrics(level) {
  const sol = E.solve(level);
  const s = E.makeState(level);
  const tiles = s.cells.filter(Boolean).length;
  if (!sol) return null;
  const onPath = new Set(sol.path.map((p) => p.i));
  const decoys = tiles - onPath.size;
  const limit = E.moveLimit(level, sol.taps);
  const solvedAtStart = E.trace(s).reached;
  const score = sol.taps * 1.0 + sol.length * 0.6 + decoys * 0.5 + (limit === Infinity ? 0 : Math.max(0, 6 - (limit - sol.taps)) * 1.5);
  return { w: s.w, h: s.h, tiles, taps: sol.taps, length: sol.length, decoys, limit, score: Math.round(score * 10) / 10, solvedAtStart };
}
function dirTo(a, b) { for (let d = 0; d < 4; d++) if (a[0] + E.DX[d] === b[0] && a[1] + E.DY[d] === b[1]) return d; return -1; }

// soldan sağa rastgele yol + tuzak borular; mirror ise sağdan sola
function candidate(W, H, decoy, mirror, tag) {
  const sy = Math.floor(rand() * H), ey = Math.floor(rand() * H);
  const p = [[0, sy]];
  const seen = new Set(["0," + sy]);
  let ok = false;
  for (let step = 0; step < W * H * 3; step++) {
    const [x, y] = p[p.length - 1];
    if (x === W - 1 && y === ey) { ok = true; break; }
    const opts = [];
    for (let d = 0; d < 4; d++) {
      const nx = x + E.DX[d], ny = y + E.DY[d];
      if (nx < 0 || ny < 0 || nx >= W || ny >= H || seen.has(nx + "," + ny)) continue;
      opts.push([d, nx, ny, d === 1 ? 1.8 : 1]);
    }
    if (!opts.length) break;
    let tot = opts.reduce((a, o) => a + o[3], 0), pick = rand() * tot, ch = opts[0];
    for (const o of opts) { pick -= o[3]; if (pick <= 0) { ch = o; break; } }
    p.push([ch[1], ch[2]]); seen.add(ch[1] + "," + ch[2]);
  }
  if (!ok || p.length < W) return null;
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
  let start = { x: 0, y: sy, side: 3 }, end = { x: W - 1, y: ey, side: 1 };
  let rows = grid;
  if (mirror) { // yatay ayna: borular zaten karışık döndürülmüş, yeniden rastgele yönler veriyoruz
    rows = grid.map((r) => r.slice().reverse().map((t) => (t === "." ? t : t[0] + Math.floor(rand() * 4))));
    start = { x: W - 1, y: sy, side: 1 }; end = { x: 0, y: ey, side: 3 };
  }
  const level = { start, end, grid: rows.map((r) => r.join(" ")) };
  if (tag) level.tag = tag;
  const m = metrics(level);
  if (!m || m.solvedAtStart) return null;
  // ilk dokunuşta biten ya da tek boruya takılı kalan bölümler olmasın
  if (m.taps < 3) return null;
  return { level, m };
}

function build() {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../pipes/levels.js"), "utf8"), ctx);
  const first = ctx.window.LEVELS.slice(0, 5).map((lv) => JSON.parse(JSON.stringify(lv)));
  const out = first.map((level) => ({ level, m: metrics(level), t: null }));
  let prevSize = "", prevMirror = true;
  for (let n = 6; n <= 50; n++) {
    const tag = tagFor(n), tgt = target(n);
    const sizes = sizesFor(n, tag);
    // her 3 bölümden biri sağdan sola (görünüş değişsin); zirveler soldan sağa
    const wantMirror = !tag && n % 3 === 0;
    let best = null;
    for (let k = 0; k < 900; k++) {
      const [W, H] = sizes[Math.floor(rand() * sizes.length)];
      const decoy = tag ? 0.75 + rand() * 0.25 : 0.35 + rand() * 0.6;
      const c = candidate(W, H, decoy, wantMirror, tag);
      if (!c) continue;
      // dokunuş sayısı da eğriye uysun: zirvelerde düşünmek gerekiyor (sadece büyük ızgara değil),
      // normal bölümlerde de bir anda çok uzun bir bölüm çıkmasın
      const [lo, hi] = tapRange(n, tag);
      if (c.m.taps < lo || c.m.taps > hi) continue;
      let cost = Math.abs(c.m.score - tgt);
      if (`${W}x${H}` === prevSize) cost += 1.5; // art arda aynı ızgara olmasın
      if (!best || cost < best.cost) best = Object.assign(c, { cost });
    }
    prevSize = `${best.m.w}x${best.m.h}`; prevMirror = wantMirror;
    out.push({ level: best.level, m: best.m, t: Math.round(tgt * 10) / 10 });
  }
  return out;
}

const out = build();
console.log("No  Etiket    Izgara  Yön  Dokunuş  Sınır  Hedef  Zorluk");
out.forEach(({ level, m, t }, i) => {
  const dir = level.start.side === 1 ? "←" : "→";
  console.log(String(i + 1).padStart(2), " ", (level.tag || "-").padEnd(8), `${m.w}x${m.h}`.padEnd(7), dir.padEnd(4),
    String(m.taps).padStart(6), (m.limit === Infinity ? "yok" : String(m.limit)).padStart(7), (t == null ? "" : String(t)).padStart(6), String(m.score).padStart(7));
});
if (!process.argv.includes("--dry")) {
  const lines = out.map(({ level, m }, i) => `  // ${i + 1}${level.tag ? " " + level.tag : ""}: ${m.w}x${m.h}, en az ${m.taps} dokunuş, zorluk ${m.score}\n  ${JSON.stringify(level)},`);
  const head = "// Pipe Quest bölümleri. 1-5 elle yapıldı (alıştırma, hamle sınırı yok).\n// 6-50: tools/pipe_build50.js ile zorluk eğrisine göre üretildi, hepsi çözücüden geçti.\n";
  fs.writeFileSync(path.join(__dirname, "../pipes/levels.js"), head + "window.LEVELS = [\n" + lines.join("\n") + "\n];\n");
  console.log("pipes/levels.js yazıldı:", out.length, "bölüm");
}
