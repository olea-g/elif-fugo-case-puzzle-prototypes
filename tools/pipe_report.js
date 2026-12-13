// Pipe Quest raporu: her bölümün en az dokunuşu, hamle sınırı, yedek hamle ve kaç farklı çözüm yolu olduğu.
// "Çözüm yolu" = girişten hazineye giden farklı boru güzergâhı. Sınır içinde kalanlar sayılır.
// Kullanım: node tools/pipe_report.js
const fs = require("fs"), vm = require("vm");
const E = require("../pipes/engine.js");
const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(__dirname + "/../pipes/levels.js", "utf8"), ctx);
const LEVELS = ctx.window.LEVELS;

function routes(level, bound) {
  const s = E.makeState(level), out = [];
  const endI = E.idx(s, s.end.x, s.end.y), seen = new Uint8Array(s.w * s.h);
  const keyI = s.key ? E.idx(s, s.key.x, s.key.y) : -1; // anahtarlı bölümde yol anahtardan geçmeli
  (function dfs(i, side, cost) {
    const c = s.cells[i];
    if (!c || seen[i]) return;
    seen[i] = 1;
    const x = i % s.w, y = (i / s.w) | 0;
    for (let r = 0; r < 4; r++) {
      if (c.fixed && r !== c.r) continue;
      const ops = E.openings(c.t, r);
      if (!ops.includes(side)) continue;
      const nc = cost + (r - c.r + 4) % 4;
      if (nc > bound) continue;
      for (const o of ops) {
        if (o === side) continue;
        if (i === endI && o === s.end.side) { if (keyI < 0 || seen[keyI]) out.push(nc); continue; }
        const nx = x + E.DX[o], ny = y + E.DY[o];
        if (nx < 0 || ny < 0 || nx >= s.w || ny >= s.h) continue;
        dfs(E.idx(s, nx, ny), (o + 2) % 4, nc);
      }
    }
    seen[i] = 0;
  })(E.idx(s, s.start.x, s.start.y), s.start.side, 0);
  return out;
}

const rows = [];
LEVELS.forEach((lv, k) => {
  const sol = E.solve(lv); const min = sol.taps;
  const lim = E.moveLimit(lv, min);
  const r = routes(lv, isFinite(lim) ? lim : min + 6);
  const best = r.filter((c) => c === min).length;
  rows.push({ n: k + 1, tag: (lv.tag || (lv.free ? "serbest" : "")) + (lv.key ? " anahtar" : ""), min, lim: isFinite(lim) ? lim : "∞", spare: isFinite(lim) ? lim - min : "∞", yollar: r.length, enIyi: best });
});
console.log("bölüm | tür | en az | sınır | yedek | sınır içinde yol | en kısa yol sayısı");
for (const x of rows) console.log([x.n, x.tag, x.min, x.lim, x.spare, x.yollar, x.enIyi].join(" | "));
