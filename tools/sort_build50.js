// Potion Sort: 50 bölümü zorluk eğrisine göre kurar (11 Ara).
//   node tools/sort_build50.js          → sort/levels.js'i yeniden yazar (1-3. tanıtım bölümleri aynen kalır)
//   node tools/sort_build50.js --dry    → sadece tabloyu yazar
//
// Zorluk ölçüsü "affedicilik": rastgele oynayan bir oyuncunun yüzde kaçı tıkanmadan bitirebiliyor.
// Düşük = dikkat isteyen bölüm. Eğri Pipe Quest ile aynı: zor 14/24/34/44, çok zor 19/29/39/49,
// her zirveden sonra rahatlama bölümü. Renk sayısı 4'ten 10'a yavaşça çıkar, boş şişe hep 2.
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const E = require("../sort/engine.js");

let seed = 20261211;
const rand = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
const ORDER = "BPVGYORCWT"; // renklerin oyuna giriş sırası (ilk dördü tanıtım renkleri)

function tagFor(n) {
  if (n >= 14 && n % 10 === 4) return "hard";
  if (n >= 19 && n % 10 === 9) return "veryhard";
  return undefined;
}
const breather = (n) => n >= 15 && (n % 10 === 5 || n % 10 === 0);
function colorsFor(n, tag) {
  let c = n <= 5 ? 4 : n <= 9 ? 5 : n <= 20 ? 6 : n <= 30 ? 7 : n <= 40 ? 8 : 9;
  if (tag === "hard") c += 0;
  if (tag === "veryhard") c += 1;
  if (breather(n)) c -= 1;
  return Math.min(10, c);
}
function targetForg(n, tag) {
  const base = 0.85 - (n - 4) * (0.5 / 46); // 4. bölümde %85 → 50. bölümde %35
  if (tag === "hard") return base * 0.55;
  if (tag === "veryhard") return base * 0.35;
  if (breather(n)) return Math.min(0.95, base + 0.25);
  return base;
}

// motorun durum anahtarı (şişe sırası önemsiz) — motor dışa açmadığı için burada aynısı
const key = (s) => s.b.map((x, i) => (s.corked[i] ? "#" : "") + x.join("")).sort().join("|");
// Çözülebilir mi? (derinlik öncelikli arama + görülen durumlar; en kısa çözümü aramaz, hızlıdır)
function solvable(level, cap = 3000000) {
  const s0 = E.makeState(level);
  const seen = new Set();
  let nodes = 0;
  const stack = [s0];
  while (stack.length) {
    const s = stack.pop();
    if (E.isWon(s)) return true;
    const k = key(s);
    if (seen.has(k)) continue;
    seen.add(k);
    if (++nodes > cap) return null;
    for (const [i, j] of E.usefulMoves(s)) {
      const ns = E.cloneState(s);
      E.pour(ns, i, j);
      stack.push(ns);
    }
  }
  return false;
}

function shuffleLevel(colors) {
  const units = [];
  for (const c of colors) for (let k = 0; k < 4; k++) units.push(c);
  for (let i = units.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [units[i], units[j]] = [units[j], units[i]]; }
  const bottles = [];
  for (let b = 0; b < colors.length; b++) bottles.push(units.slice(b * 4, b * 4 + 4).join(""));
  // hazır tamamlanmış ya da neredeyse hazır (aynı renkten 3 üst üste) şişe olmasın
  if (bottles.some((s) => /(.)\1\1/.test(s))) return null;
  bottles.push("", "");
  return { bottles };
}
function pickColors(k, n) {
  if (n <= 9) return ORDER.slice(0, k);
  // 10. bölümden sonra her bölümde biraz farklı renk takımı (bölümler birbirine benzemesin)
  const pool = ORDER.slice(0, Math.min(10, k + 2)).split("");
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  return pool.slice(0, k).join("");
}

function build() {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../sort/levels.js"), "utf8"), ctx);
  const out = ctx.window.LEVELS.slice(0, 3).map((lv) => ({ level: JSON.parse(JSON.stringify(lv)), forg: E.forgiveness(lv, 200), target: null }));
  for (let n = 4; n <= 50; n++) {
    const tag = tagFor(n), k = colorsFor(n, tag), tgt = targetForg(n, tag);
    const cands = [];
    for (let t = 0; t < 70; t++) {
      const lv = shuffleLevel(pickColors(k, n));
      if (!lv) continue;
      if (tag) lv.tag = tag;
      cands.push({ level: lv, forg: E.forgiveness(lv, 160, 1000 + t) });
    }
    cands.sort((a, b) => Math.abs(a.forg - tgt) - Math.abs(b.forg - tgt));
    let chosen = null;
    for (const c of cands) { if (solvable(c.level) === true) { chosen = c; break; } }
    chosen.forg = E.forgiveness(chosen.level, 400); // tabloda daha sağlam ölçüm
    out.push(Object.assign(chosen, { target: tgt }));
    process.stderr.write(".");
  }
  process.stderr.write("\n");
  return out;
}

const out = build();
console.log("No  Etiket    Renk Şişe  Hedef  Affedicilik");
out.forEach(({ level, forg, target }, i) => {
  const colors = new Set(level.bottles.join("")).size;
  console.log(String(i + 1).padStart(2), " ", (level.tag || "-").padEnd(8), String(colors).padStart(4), String(level.bottles.length).padStart(5),
    (target == null ? "" : (target * 100).toFixed(0) + "%").padStart(6), ((forg * 100).toFixed(0) + "%").padStart(12));
});
if (!process.argv.includes("--dry")) {
  const head = `// SORT OYUNU — BÖLÜMLER
// Her şişe bir yazı: harfler alttan üste sıvı katmanları. "" = boş şişe.
// Her renkten tam 4 birim olmalı. Kontrol: node tools/sort_levels.js report
//
// Renkler: B mavi, P pembe, V mor, G yeşil (ilk bölümlerin renkleri), sonra Y sarı, O turuncu, R kırmızı, C camgöbeği, W inci beyazı, T turkuaz
// tag: "hard" (zor) ya da "veryhard" (çok zor) — bölümün başında etiket olarak görünür.
// 1-3 elle yapıldı (tanıtım). 4-50: tools/sort_build50.js ile zorluk eğrisine göre üretildi, hepsi çözülebilir.
`;
  const lines = out.map(({ level, forg }, i) => {
    const colors = new Set(level.bottles.join("")).size;
    return `  // ${i + 1}${level.tag ? " " + level.tag : ""}: ${colors} renk, affedicilik %${(forg * 100).toFixed(0)}\n  ${JSON.stringify(level)},`;
  });
  fs.writeFileSync(path.join(__dirname, "../sort/levels.js"), head + "window.LEVELS = [\n" + lines.join("\n") + "\n];\n");
  console.log("sort/levels.js yazıldı:", out.length, "bölüm");
}
