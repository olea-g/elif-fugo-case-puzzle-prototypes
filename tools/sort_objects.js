// Potion Sort: bölümlere objeleri yerleştirir (12 Ara).
//   node tools/sort_objects.js          → sort/levels.js'teki obje bölümlerini yeniden üretip yazar
//   node tools/sort_objects.js --dry    → sadece tabloyu yazar
//
// Sıra (Magic Sort + Sort Out karışımı, 20'den sonra 20 bölümde bir yeni obje):
//   8 sisli iksir, 11 büyük şişe, 20 sarmaşıklı şişe, 40 huni şişe.
// Yeni obje ilk bölümde tek başına ve biraz kolay gelir ("deneme bölümü"), sonra eskilerle karışır.
// Renk sayısı, zor/çok zor etiketi ve hedef affedicilik eski bölümden alınır; zorluk eğrisi bozulmaz.
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const E = require("../sort/engine.js");

const FILE = path.join(__dirname, "../sort/levels.js");
let seed = 20261212;
const rand = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// bölüm → objeler (fog: sisli şişe sayısı, big, vine, funnel), intro: o objenin ilk geldiği bölüm
const PLAN = {
  8: { fog: 1, intro: "fog" }, 9: { fog: 1 }, 10: { fog: 2 },
  11: { big: 1, intro: "big" }, 12: { big: 1, fog: 1 }, 13: { fog: 2 }, 14: { big: 1, fog: 1 },
  16: { big: 1 }, 17: { big: 1, fog: 2 }, 18: { fog: 2 }, 19: { big: 1, fog: 2 },
  20: { vine: 1, intro: "vine" }, 21: { vine: 1, fog: 1 }, 22: { vine: 1, big: 1 }, 23: { vine: 1 }, 24: { vine: 1, fog: 2 },
  26: { vine: 1, big: 1, fog: 1 }, 27: { fog: 2 }, 28: { big: 1, vine: 1 }, 29: { vine: 1, big: 1, fog: 2 },
  30: { vine: 1 }, 31: { big: 1, fog: 2 }, 32: { vine: 1, fog: 2 }, 33: { vine: 1, big: 1, fog: 1 }, 34: { vine: 1 },
  36: { vine: 1, fog: 2 }, 37: { big: 1 }, 38: { big: 1, fog: 2 }, 39: { vine: 1, big: 1 },
  40: { funnel: 1, intro: "funnel" }, 41: { funnel: 1, fog: 2 }, 42: { funnel: 1, vine: 1, fog: 1 }, 43: { funnel: 1, big: 1, fog: 1 },
  44: { funnel: 1, vine: 1, fog: 2 }, 46: { vine: 1 }, 47: { big: 1, fog: 2 }, 48: { funnel: 1, vine: 1, fog: 2 },
  49: { big: 1, vine: 1, funnel: 1 }, 50: { vine: 1, big: 1, fog: 2 },
};

function loadSource() { return fs.readFileSync(FILE, "utf8"); }
function loadLevels(src) { const ctx = { window: {} }; vm.runInNewContext(src, ctx); return ctx.window.LEVELS; }

function makeCandidate(colors, plan, wide) {
  const cols = colors.split("");
  const dbl = plan.big ? cols[Math.floor(rand() * cols.length)] : null;
  const units = [];
  for (const c of cols) for (let k = 0; k < (c === dbl ? 8 : 4); k++) units.push(c);
  shuffle(units);
  const bottles = [];
  for (let b = 0; b < cols.length; b++) bottles.push(units.slice(b * 4, b * 4 + 4).join(""));
  if (bottles.some((s) => /(.)\1\1/.test(s))) return null;
  const lv = { bottles };
  if (plan.big) { bottles.push(units.slice(cols.length * 4).join("")); lv.big = [bottles.length - 1]; }
  // sisli şişeler: dolu şişelerden rastgele
  if (plan.fog) {
    const full = shuffle(bottles.map((s, i) => i).filter((i) => bottles[i].length >= 3 && !(lv.big && lv.big.includes(i))));
    lv.fog = full.slice(0, plan.fog).sort((a, b) => a - b);
  }
  // sarmaşık: sisli olmayan dolu bir şişe, açma rengi o şişede olmayan bir renk
  if (plan.vine) {
    const cand = shuffle(bottles.map((s, i) => i).filter((i) => bottles[i].length === 4 && !(lv.fog && lv.fog.includes(i)) && !(lv.big && lv.big.includes(i))));
    if (!cand.length) return null;
    const vi = cand[0];
    const keyCols = shuffle(cols.filter((c) => !bottles[vi].includes(c)));
    if (!keyCols.length) return null;
    lv.vine = { [vi]: keyCols[0] };
  }
  // Boş yer hep aynı kalsın (zorluk bozulmasın): normalde 2 boş şişe = 8 birim.
  // Büyük şişede zaten 4 birim boş yer var → 1 boş şişe. Huni şişe boş şişelerden birinin yerine geçer.
  const empties = plan.big && !wide ? 1 : 2; // wide: büyük şişeli bölüm çok zor çıkarsa 2 boş şişe
  for (let e = 0; e < empties; e++) bottles.push("");
  if (plan.funnel) lv.funnel = [bottles.length - 1];
  return lv;
}

function oldForg(src, n) {
  const h = src.match(new RegExp("// " + n + "[ :][^\\n]*hedef %(\\d+)")); // daha önce bu araçla yazıldıysa hedefi oradan al
  if (h) return { t: +h[1] / 100, fixed: true };
  const m = src.match(new RegExp("// " + n + "[^\\n]*affedicilik %(\\d+)"));
  return { t: m ? +m[1] / 100 : 0.6, fixed: false };
}

const dry = process.argv.includes("--dry");
let src = loadSource();
const levels = loadLevels(src);
const onlyArg = process.argv.find((a) => a.startsWith("--only="));
const only = onlyArg ? onlyArg.slice(7).split(",").map(Number) : null; // --only=11,22 → sadece bu bölümler
const nums = Object.keys(PLAN).map(Number).sort((a, b) => a - b).filter((n) => !only || only.includes(n));
for (const n of nums) {
  const plan = PLAN[n], old = levels[n - 1];
  if (!old || old.mode) { console.log(n, "atlandı (çiçek bölümü)"); continue; }
  const colors = [...new Set(old.bottles.join(""))].join("");
  const of = oldForg(src, n);
  let target = of.t;
  if (plan.intro && !of.fixed) target = Math.min(0.92, target + 0.12); // deneme bölümü biraz kolay
  let best = null;
  for (let t = 0; t < 600 && !(best && (best.tries >= 60 || best.score < 0.03)); t++) {
    const lv = makeCandidate(colors, plan, plan.big && rand() < 0.5);
    if (!lv || E.validate(lv)) continue;
    const ok = E.solvable(lv, 1500000);
    if (!ok) continue;
    const forg = E.forgiveness(lv, 200);
    const score = Math.abs(forg - target);
    const tries = best ? best.tries + 1 : 1;
    if (!best || score < best.score) best = { lv, forg, score, tries }; else best.tries = tries;
  }
  if (!best) { console.log(n, "BULUNAMADI"); continue; }
  const lv = Object.assign({}, best.lv);
  if (old.tag) lv.tag = old.tag;
  if (plan.intro) lv.intro = plan.intro;
  const parts = [];
  if (lv.fog) parts.push(lv.fog.length + " sisli");
  if (lv.big) parts.push("büyük şişe");
  if (lv.vine) parts.push("sarmaşık");
  if (lv.funnel) parts.push("huni");
  const comment = `  // ${n}${old.tag ? " " + old.tag : ""}: ${colors.length} renk, ${parts.join(" + ")}${plan.intro ? " (yeni obje)" : ""}, affedicilik %${Math.round(best.forg * 100)} (hedef %${Math.round(target * 100)})`;
  const ordered = { bottles: lv.bottles };
  for (const k of ["tag", "intro", "fog", "big", "vine", "funnel"]) if (lv[k] !== undefined) ordered[k] = lv[k];
  const line = "  " + JSON.stringify(ordered) + ",";
  console.log(comment.trim());
  if (!dry) {
    const re = new RegExp("  // " + n + "[ :][^\\n]*\\n  \\{[^\\n]*\\},?\\n");
    const m = src.match(re);
    if (!m) { console.log("  satır bulunamadı:", n); continue; }
    src = src.replace(m[0], comment + "\n" + line + "\n");
  }
}
if (!dry) { fs.writeFileSync(FILE, src); console.log("yazıldı:", FILE); }
