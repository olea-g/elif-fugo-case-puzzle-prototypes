// Potion Sort: karışım bölümleri (13 Ara).
//   node tools/sort_mix.js        → sort/levels.js'te seçili bölümleri karışımlı bölümle değiştirir
//   node tools/sort_mix.js --dry  → sadece tabloyu yazar
// Sihirli şişe: yarısı a yarısı b dolunca c olur. Bölümde a ve b'den 6 birim (4 + karışıma 2), c'den hiç yok.
// İlk kez 32. bölümde (tek başına, daha kolay), sonra karışık. Zor/çok zor ve çiçek bölümlerine konmaz.
// Zorluk: eski bölümün affediciliğine yakın seçilir (eğri bozulmasın).
const fs = require("fs"), path = require("path"), vm = require("vm");
const E = require("../sort/engine.js");
const FILE = path.join(__dirname, "../sort/levels.js");
const MIX = { 32: ["B", "Y", "G"], 36: ["R", "Y", "O"], 42: ["B", "Y", "G"], 47: ["R", "B", "V"], 50: ["R", "Y", "O"] };
const ORDER = "BPVGYORCWT";

let seed = 20261213;
const rand = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
const src = fs.readFileSync(FILE, "utf8");
const ctx = { window: {} }; vm.runInNewContext(src, ctx);
const L = ctx.window.LEVELS;
const lines = src.split("\n");
// her bölümün yorum satırındaki eski affedicilik
const oldForg = {};
{ let k = -1; for (let j = 0; j < lines.length; j++) if (lines[j].startsWith("  {")) { k++; const m = /affedicilik %(\d+)/.exec(lines[j - 1] || ""); if (m) oldForg[k + 1] = +m[1] / 100; } }

function build(n, [a, b, c]) {
  const old = L[n - 1];
  const k0 = new Set(old.bottles.join("").replace(/\./g, "")).size;
  const k = n === 32 ? k0 - 1 : k0;
  const tgt = n === 32 ? Math.min(0.9, (oldForg[n] || 0.5) + 0.2) : (oldForg[n] || 0.5);
  const cands = [];
  for (let t = 0; t < 140; t++) {
    const pool = ORDER.split("").filter((x) => x !== a && x !== b && x !== c);
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    const cols = [a, b].concat(pool.slice(0, k - 2));
    const units = [];
    for (const x of cols) for (let q = 0; q < (x === a || x === b ? 6 : 4); q++) units.push(x);
    for (let i = units.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [units[i], units[j]] = [units[j], units[i]]; }
    const bottles = [];
    for (let i = 0; i < units.length; i += 4) bottles.push(units.slice(i, i + 4).join(""));
    if (bottles.some((x) => /(.)\1\1/.test(x))) continue;
    // sihirli şişe de bir boşluk gibi çalıştığı için: tanıtımda 2 boş + sihirli, sonrakilerde 1 boş + sihirli
    if (n === 32) bottles.push("", "", ""); else bottles.push("", "");
    const lv = { bottles, mix: { at: bottles.length - 1, a, b, c } };
    if (n === 32) lv.intro = "mix";
    if (E.validate(lv)) continue;
    cands.push({ lv, f: E.forgiveness(lv, 160, 1000 + t) });
  }
  cands.sort((x, y) => Math.abs(x.f - tgt) - Math.abs(y.f - tgt));
  for (const cd of cands) if (E.solvable(cd.lv) === true) { cd.f = E.forgiveness(cd.lv, 400); cd.tgt = tgt; return cd; }
  return null;
}

console.log("bölüm | tarif | renk | eski affedicilik | hedef | yeni");
const made = {};
for (const n of Object.keys(MIX).map(Number)) {
  const r = build(n, MIX[n]);
  if (!r) { console.log(n, "bulunamadı"); continue; }
  made[n] = r;
  const k = new Set(r.lv.bottles.join("")).size;
  console.log(`${n} | ${MIX[n][0]}+${MIX[n][1]}=${MIX[n][2]} | ${k} | %${Math.round((oldForg[n] || 0) * 100)} | %${Math.round(r.tgt * 100)} | %${Math.round(r.f * 100)}`);
}
if (!process.argv.includes("--dry")) {
  let k = -1;
  for (let j = 0; j < lines.length; j++) {
    if (!lines[j].startsWith("  {")) continue;
    k++;
    const r = made[k + 1];
    if (!r) continue;
    const m = r.lv.mix, cols = new Set(r.lv.bottles.join("")).size;
    lines[j - 1] = `  // ${k + 1}: ${cols} renk, karışım ${m.a}+${m.b}=${m.c}, affedicilik %${Math.round(r.f * 100)}`;
    lines[j] = "  " + JSON.stringify(r.lv) + ",";
  }
  fs.writeFileSync(FILE, lines.join("\n"));
  console.log("sort/levels.js yazıldı");
}
