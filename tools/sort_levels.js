// Sort oyunu level aracı.
//   node tools/sort_levels.js report            -> sort/levels.js içindeki tüm levelleri kontrol eder
//   node tools/sort_levels.js find RBYP 2 20    -> 4 renk, 2 boş şişe, 20 aday üretir ve ölçer
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const E = require("../sort/engine.js");
const F = require("../sort/flower.js"); // çiçek bölümleri

function loadLevels() {
  const src = fs.readFileSync(path.join(__dirname, "../sort/levels.js"), "utf8");
  const ctx = { window: {} };
  vm.runInNewContext(src, ctx);
  return ctx.window.LEVELS;
}

function measure(level) {
  if (level.mode === "flower") {
    const ferr = F.validate(level);
    if (ferr) return { err: ferr };
    const d = F.solvable(level);
    if (d < 0) return { err: d === -2 ? "çözücü sınırı aşıldı" : "ÇÖZÜMSÜZ" };
    return { min: "~" + d, states: "-", forg: F.forgiveness(level) };
  }
  const err = E.validate(level);
  if (err) return { err };
  const sol = E.solve(level);
  if (!sol.moves) return { err: sol.capped ? "çözücü sınırı aşıldı" : "ÇÖZÜMSÜZ" };
  return { min: sol.moves.length, states: sol.nodes, forg: E.forgiveness(level) };
}

function report() {
  const levels = loadLevels();
  console.log("No  Etiket     Renk Şişe  EnAzHamle  Durum  Affedicilik");
  levels.forEach((lv, i) => {
    const m = measure(lv);
    const list = lv.bottles || lv.shelves;
    const colors = new Set(list.join("")).size;
    const row = [String(i + 1).padStart(2), (lv.tag || (lv.mode === "flower" ? "çiçek" : "-")).padEnd(9), String(colors).padStart(4), String(list.length).padStart(5)];
    if (m.err) console.log(row.join("  "), "  HATA:", m.err);
    else console.log(row.join("  "), String(m.min).padStart(9), String(m.states).padStart(6), (m.forg * 100).toFixed(0).padStart(9) + "%");
  });
}

function find(colors, empties, count, seed) {
  let r = seed || 7;
  const rand = () => ((r = (r * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  const cap = 4;
  const out = [];
  for (let tries = 0; out.length < count && tries < count * 50; tries++) {
    const units = [];
    for (const c of colors) for (let k = 0; k < cap; k++) units.push(c);
    for (let i = units.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [units[i], units[j]] = [units[j], units[i]]; }
    const bottles = [];
    for (let b = 0; b < colors.length; b++) bottles.push(units.slice(b * cap, b * cap + cap).join(""));
    if (bottles.some((s) => E.isComplete(s.split(""), cap))) continue;
    for (let e = 0; e < empties; e++) bottles.push("");
    const lv = { bottles };
    const m = measure(lv);
    if (m.err) continue;
    out.push({ bottles, ...m });
  }
  out.sort((a, b) => a.forg - b.forg);
  for (const o of out) console.log(JSON.stringify(o.bottles), "enAz", o.min, "durum", o.states, "affedicilik", (o.forg * 100).toFixed(0) + "%");
}

const [cmd, a, b, c, d] = process.argv.slice(2);
if (cmd === "find") find(a, Number(b || 2), Number(c || 10), Number(d || 7));
else report();
