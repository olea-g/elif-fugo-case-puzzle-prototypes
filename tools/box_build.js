// Kutulu çiçek bölümleri (5, 15, 25, 35, 45) üretici. Kullanım: node tools/box_build.js [--stats]
// Her renkten 3'ün katı çiçek; kutular 3 gözlü; arka sıralar dolu; önde toplam 3 boş göz.
// Affedicilik: yarı dikkatli oyuncunun kazanma oranı (box.js). Çiçek bölümleri zor bölümlerden sonra nefes aldırır.
const B = require("../sort/box.js");
const SPECS = [
  { n: 5, colors: "BPG", per: 3, boxes: 4, back: 0, target: 1 },
  { n: 15, colors: "BPVG", per: 6, boxes: 5, back: 4, target: 0.8 },
  { n: 25, colors: "BPVGY", per: 6, boxes: 6, back: 5, target: 0.72 },
  { n: 35, colors: "BPVGYO", per: 6, boxes: 7, back: 6, target: 0.66 },
  { n: 45, colors: "BPVGYOR", per: 6, boxes: 8, back: 7, target: 0.6 },
];
let seed = 7;
const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const tri = (r) => r[0] !== "." && r[0] === r[1] && r[1] === r[2];
function candidate(sp) {
  const units = [];
  for (const c of sp.colors) for (let k = 0; k < sp.per; k++) units.push(c);
  shuffle(units);
  const backN = sp.back * 3, frontN = units.length - backN;
  const front = units.slice(0, frontN).concat(Array(sp.boxes * 3 - frontN).fill("."));
  shuffle(front);
  const backRows = [];
  for (let k = 0; k < sp.back; k++) backRows.push(units.slice(frontN + k * 3, frontN + k * 3 + 3).join(""));
  const boxes = [];
  for (let b = 0; b < sp.boxes; b++) boxes.push([front.slice(b * 3, b * 3 + 3).join("")]);
  const who = shuffle([...Array(sp.boxes).keys()]).slice(0, sp.back);
  who.forEach((b, k) => boxes[b].push(backRows[k]));
  for (const layers of boxes) {
    if (layers.some(tri)) return null;
    if (layers.length > 1 && layers[0] === "...") return null;
  }
  return { mode: "box", boxes };
}
const out = [];
for (const sp of SPECS) {
  let best = null, all = [];
  for (let t = 0; t < 400 && all.length < 40; t++) {
    const lv = candidate(sp);
    if (!lv || B.validate(lv)) continue;
    if (!B.solve(lv, 200000)) continue;
    const f = B.forgiveness(lv, 200, rnd);
    all.push(f);
    const sc = Math.abs(f - sp.target);
    if (!best || sc < best.sc) best = { lv, f, sc };
  }
  all.sort((a, b) => a - b);
  console.error(sp.n, "aday", all.length, "affedicilik aralığı", Math.round(all[0] * 100), "-", Math.round(all[all.length - 1] * 100), "seçilen", Math.round(best.f * 100));
  out.push({ n: sp.n, f: best.f, target: sp.target, lv: best.lv });
}
for (const o of out) console.log(`  // ${o.n} çiçek kutusu: ${o.lv.boxes.length} kutu, affedicilik %${Math.round(o.f * 100)} (hedef %${Math.round(o.target * 100)})\n  ${JSON.stringify(o.lv)},`);
