// Çiçek bölümlerini üretir: her bölüm için çok aday dener, çözülebilir olanlardan hedef affediciliğe en yakını seçer.
//   node tools/flower_build.js
// Çıktıyı sort/levels.js'e elle yapıştır (5, 15, 25, 35, 45. bölümler).
const F = require("../sort/flower.js");

let r = 2026;
const rand = () => ((r = (r * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);

function gen(colors, cap, small) {
  const u = [];
  for (const c of colors) for (let k = 0; k < cap; k++) u.push(c);
  for (let i = u.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [u[i], u[j]] = [u[j], u[i]]; }
  const out = [];
  for (let b = 0; b < colors.length; b++) out.push(u.slice(b * cap, b * cap + cap).join(""));
  for (const s of small) out.push("");
  return { shelves: out, cap, small };
}

// Hedef: şişe bölümlerinden biraz rahat ama "çat çat" bitmeyen; her çiçek bölümü bir öncekinden biraz zor.
const SPECS = [
  { no: 5, colors: "BPG", cap: 6, small: [4], target: 0.8 },
  { no: 15, colors: "BPVG", cap: 6, small: [4], target: 0.7 },
  { no: 25, colors: "BPVGY", cap: 6, small: [4], target: 0.65 },
  { no: 35, colors: "BPVGYO", cap: 6, small: [4], target: 0.6 },
  { no: 45, colors: "BPVGYOR", cap: 6, small: [4], target: 0.55 },
];

for (const sp of SPECS) {
  let best = null;
  for (let t = 0; t < 60; t++) {
    const lv = gen(sp.colors, sp.cap, sp.small);
    if (lv.shelves.some((s) => F.isComplete(s.split(""), sp.cap))) continue;
    // uçlarda 3'ten uzun aynı renk dizisi olmasın (çok kolay görünür)
    if (lv.shelves.some((s) => s && (F.run(s.split(""), 0) >= 3 || F.run(s.split(""), 1) >= 3))) continue;
    const d = F.solvable(lv, 200000);
    if (d < 0) continue;
    const forg = F.forgiveness(lv, 300);
    const score = Math.abs(forg - sp.target);
    if (!best || score < best.score) best = { lv, forg, score, d };
  }
  const { lv, forg } = best;
  console.log(`  // ${sp.no} çiçek: ${sp.colors.length} renk, raf ${sp.cap}, kısa raf ${sp.small.join("+")}, affedicilik %${Math.round(forg * 100)}`);
  console.log("  " + JSON.stringify({ mode: "flower", cap: sp.cap, small: sp.small, shelves: lv.shelves }) + ",");
}
