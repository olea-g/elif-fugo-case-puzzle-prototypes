// Oyun kuralları + çözücü. Hem tarayıcıda (oyun) hem Node'da (level araçları) çalışır.
// Sıvılar harflerle tutulur, şişedeki sıra: alttan üste.
//
// Objeler (12 Ara) — bölüm tanımında şişe sıra numaralarıyla:
//   fog:  [i, ...]        sisli iksir: üstteki renk dışındaki birimler gizli; üstteki renk dökülünce altındaki renk açılır
//   big:  [i, ...]        büyük şişe: 2 kat yer (8 birim). O renkten bölümde 8 birim olur.
//                         14 Ara: 8 birimlik renk sadece büyük şişede tamamlanır (normal şişede 4'ü birikse de kapanmaz).
//   vine: { i: "R", ... } sarmaşıklı şişe: kilitli; R renginin şişesi tamamlanınca sarmaşık çözülür
//   funnel: [i, ...]      huni şişe: içine dökülür, içinden dökülmez
//   mix: { at: i, a: "B", b: "Y", c: "G" }  (13 Ara) sihirli karışım şişesi: içine sadece a ve b dökülür;
//         yarısı a yarısı b dolunca hepsi c olur ve şişe kapanır. Bölümde a ve b'den 4'ün katı + 2 birim olur, c'den 0.
(function (root) {
  "use strict";

  function makeState(level) {
    const cap = level.cap || 4;
    const n = level.bottles.length;
    const has = (list, i) => !!list && list.indexOf(i) >= 0;
    const b = level.bottles.map((s) => s.split(""));
    const caps = b.map((x, i) => (has(level.big, i) ? cap * 2 : cap));
    // büyük şişenin rengi: bölümde 8 birim olan renk(ler)
    let big8 = "";
    if (level.big && level.big.length) {
      const cnt = {};
      for (const x of b) for (const c of x) cnt[c] = (cnt[c] || 0) + 1;
      big8 = Object.keys(cnt).filter((c) => cnt[c] === cap * 2).join("");
    }
    const s = {
      cap, b, caps, big8,
      corked: b.map((x, i) => canCork(x, caps[i], cap, big8)),
      lock: b.map((x, i) => (level.vine && level.vine[i]) || null),
      funnel: b.map((x, i) => has(level.funnel, i)),
      hid: b.map((x, i) => (has(level.fog, i) ? Math.max(0, x.length - topRun(x)) : 0)),
      mix: b.map((x, i) => (level.mix && level.mix.at === i ? level.mix : null)),
    };
    for (let i = 0; i < n; i++) if (s.corked[i]) s.hid[i] = 0;
    return s;
  }

  function cloneState(s) {
    return { cap: s.cap, big8: s.big8, b: s.b.map((x) => x.slice()), caps: s.caps.slice(), corked: s.corked.slice(), lock: s.lock.slice(), funnel: s.funnel.slice(), hid: s.hid.slice(), mix: s.mix.slice() };
  }

  // Devam etmek için gelen boş şişe
  function addEmpty(s) {
    s.b.push([]); s.caps.push(s.cap); s.corked.push(false); s.lock.push(null); s.funnel.push(false); s.hid.push(0); s.mix.push(null);
  }

  function isComplete(arr, cap) {
    if (arr.length !== cap) return false;
    for (let i = 1; i < arr.length; i++) if (arr[i] !== arr[0]) return false;
    return true;
  }

  // Kapanır mı: tek renkle dolu ve (8 birimlik renkse) büyük şişede
  function canCork(arr, capJ, cap, big8) {
    if (!isComplete(arr, capJ)) return false;
    return !(big8 && capJ === cap && big8.indexOf(arr[0]) >= 0);
  }

  function topRun(arr) {
    if (!arr.length) return 0;
    const c = arr[arr.length - 1];
    let n = 0;
    for (let i = arr.length - 1; i >= 0 && arr[i] === c; i--) n++;
    return n;
  }

  function canPour(s, i, j) {
    if (i === j) return false;
    const a = s.b[i], t = s.b[j];
    if (!a.length || s.corked[i] || s.corked[j]) return false;
    if (s.lock[i] || s.lock[j] || s.funnel[i]) return false;
    if (t.length >= s.caps[j]) return false;
    const c = a[a.length - 1], m = s.mix[j];
    if (m) return c === m.a || c === m.b; // karışım şişesine sadece tarifteki iki renk; üst üste farklı renk olabilir
    return t.length === 0 || t[t.length - 1] === c;
  }

  // Hamleyi uygular: kaç birim döküldü, hedef kapandı mı, sis açıldı mı, hangi sarmaşıklar çözüldü.
  function pour(s, i, j) {
    const a = s.b[i], t = s.b[j];
    const n = Math.min(topRun(a), s.caps[j] - t.length);
    const c = a[a.length - 1];
    for (let k = 0; k < n; k++) t.push(a.pop());
    let revealed = false;
    if (s.hid[i] && a.length <= s.hid[i]) { s.hid[i] = Math.max(0, a.length - topRun(a)); revealed = true; }
    let corkedNow = false, mixed = null;
    const unlocked = [];
    const m = s.mix[j];
    if (m && t.length === s.caps[j]) { // yarısı a yarısı b ise karışır
      const na = t.filter((x) => x === m.a).length, nb = t.filter((x) => x === m.b).length;
      if (na * 2 === s.caps[j] && nb * 2 === s.caps[j]) { for (let k = 0; k < t.length; k++) t[k] = m.c; mixed = m.c; }
    }
    if (canCork(t, s.caps[j], s.cap, s.big8) && (!m || mixed)) {
      const cc = t[0];
      s.corked[j] = true; corkedNow = true; s.hid[j] = 0;
      for (let k = 0; k < s.lock.length; k++) if (s.lock[k] === cc) { s.lock[k] = null; unlocked.push(k); }
    }
    return { n, color: c, corkedNow, revealed, unlocked, mixed };
  }

  function isWon(s) {
    for (let i = 0; i < s.b.length; i++) if (s.b[i].length && !s.corked[i]) return false;
    return true;
  }

  // Anlamsız hamleleri ele: tek renkli şişeyi aynı boyda boş şişeye dökmek hiçbir şey değiştirmez.
  function usefulMoves(s) {
    const out = [];
    for (let i = 0; i < s.b.length; i++) {
      const a = s.b[i];
      if (!a.length || s.corked[i] || s.lock[i] || s.funnel[i]) continue;
      const uniform = topRun(a) === a.length;
      const triedEmpty = {};
      for (let j = 0; j < s.b.length; j++) {
        if (!canPour(s, i, j)) continue;
        if (!s.b[j].length && !s.funnel[j] && !s.mix[j]) {
          const kind = s.caps[j];
          if ((uniform && kind === s.caps[i]) || triedEmpty[kind]) continue; // aynı boydaki boş şişeler birbirinin aynısı
          triedEmpty[kind] = true;
        }
        out.push([i, j]);
      }
    }
    return out;
  }

  // Şişeler yer değiştirse de durum aynıdır: sıralı anahtar (şişenin türü de anahtarda).
  function key(s) {
    return s.b.map((x, i) => s.caps[i] + (s.corked[i] ? "#" : "") + (s.lock[i] ? "~" + s.lock[i] : "") + (s.funnel[i] ? "v" : "") + (s.mix[i] ? "m" : "") + ":" + x.join("")).sort().join("|");
  }

  // 14 Ara: Tıkanma kontrolü. Dökülebilen bir şişe olması yetmez: iki şişe arasında aynı rengi gidip getirmek
  // hiçbir şey değiştirmez. Buradan ulaşılabilen durumlarda bir ilerleme var mı (şişe kapanır, sis açılır, sarmaşık
  // çözülür, karışım olur ya da bölüm biter)? Yoksa oyuncu tıkanmıştır. Çok büyük aramada "var" sayılır.
  function canProgress(s0, maxNodes) {
    maxNodes = maxNodes || 3000;
    if (isWon(s0)) return true;
    const seen = new Set([key(s0)]);
    const queue = [s0];
    while (queue.length) {
      const s = queue.shift();
      for (const [i, j] of usefulMoves(s)) {
        const ns = cloneState(s);
        const r = pour(ns, i, j);
        if (r.corkedNow || r.revealed || r.mixed || (r.unlocked && r.unlocked.length) || isWon(ns)) return true;
        const k = key(ns);
        if (seen.has(k)) continue;
        seen.add(k);
        if (seen.size > maxNodes) return true;
        queue.push(ns);
      }
    }
    return false;
  }

  // En kısa çözüm (BFS). Çözüm yoksa null.
  function solve(level, maxNodes) {
    maxNodes = maxNodes || 400000;
    const start = makeState(level);
    if (isWon(start)) return { moves: [], nodes: 1 };
    const seen = new Map();
    seen.set(key(start), null);
    let frontier = [{ s: start, path: [] }];
    let nodes = 0;
    while (frontier.length) {
      const next = [];
      for (const { s, path } of frontier) {
        for (const [i, j] of usefulMoves(s)) {
          const ns = cloneState(s);
          pour(ns, i, j);
          const k = key(ns);
          if (seen.has(k)) continue;
          seen.set(k, null);
          const np = path.concat([[i, j]]);
          if (isWon(ns)) return { moves: np, nodes };
          if (++nodes > maxNodes) return { moves: null, nodes, capped: true };
          next.push({ s: ns, path: np });
        }
      }
      frontier = next;
    }
    return { moves: null, nodes };
  }

  // Hızlı "çözülebilir mi" (derinlik öncelikli; en kısa çözümü aramaz). true / false / null (sınır aşıldı)
  function solvable(level, maxNodes) {
    maxNodes = maxNodes || 3000000;
    const seen = new Set();
    let nodes = 0;
    const stack = [makeState(level)];
    while (stack.length) {
      const s = stack.pop();
      if (isWon(s)) return true;
      const k = key(s);
      if (seen.has(k)) continue;
      seen.add(k);
      if (++nodes > maxNodes) return null;
      for (const [i, j] of usefulMoves(s)) { const ns = cloneState(s); pour(ns, i, j); stack.push(ns); }
    }
    return false;
  }

  // Basit bir oyuncu taklidi: her adımda geçerli hamlelerden birini rastgele seçer.
  // Yüzde kaçı çıkmaza girmeden bitirebiliyor? Yüksek = affedici, düşük = dikkat isteyen.
  // Sisli şişede oyuncu gizli rengi bilmez; taklit oyuncu da zaten rastgele oynadığı için bu ölçüye etkisi yok.
  function forgiveness(level, runs, seed) {
    runs = runs || 400;
    let r = seed || 12345;
    const rand = () => ((r = (r * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
    let wins = 0;
    for (let k = 0; k < runs; k++) {
      const s = makeState(level);
      const seen = new Set([key(s)]);
      for (let step = 0; step < 300; step++) {
        if (isWon(s)) { wins++; break; }
        const moves = usefulMoves(s).filter(([i, j]) => {
          const ns = cloneState(s); pour(ns, i, j); return !seen.has(key(ns));
        });
        if (!moves.length) break;
        // Oyuncu genelde kapanışa giden hamleyi görür.
        const closing = moves.filter(([i, j]) => s.b[j].length + topRun(s.b[i]) >= s.caps[j] && s.b[j].length > 0);
        const pick = closing.length && rand() < 0.7 ? closing : moves;
        const [i, j] = pick[Math.floor(rand() * pick.length)];
        pour(s, i, j);
        seen.add(key(s));
      }
    }
    return wins / runs;
  }

  function validate(level) {
    const cap = level.cap || 4;
    const st = makeState(level);
    const count = {};
    for (let i = 0; i < level.bottles.length; i++) {
      const s = level.bottles[i];
      if (s.length > st.caps[i]) return "Şişe kapasiteden dolu: " + s;
      for (const c of s) count[c] = (count[c] || 0) + 1;
    }
    const mx = level.mix;
    for (const c in count) {
      const want = mx && (c === mx.a || c === mx.b) ? cap / 2 : 0; // karışıma giden yarım şişe
      if ((count[c] - want) % cap !== 0) return "Renk " + c + " " + count[c] + " birim (" + cap + "'ün katı" + (want ? " + " + want : "") + " olmalı)";
    }
    if (mx && (!count[mx.a] || !count[mx.b] || count[mx.c])) return "Karışım: " + mx.a + " ve " + mx.b + " olmalı, " + mx.c + " olmamalı";
    if (mx && level.bottles[mx.at] !== "") return "Karışım şişesi boş başlamalı";
    if (level.big) for (const i of level.big) {
      if (!Object.keys(count).some((c) => count[c] === cap * 2)) return "Büyük şişe var ama 8 birimlik renk yok";
    }
    if (level.vine) for (const i in level.vine) if (!count[level.vine[i]]) return "Sarmaşık rengi bölümde yok: " + level.vine[i];
    return null;
  }

  const api = { makeState, cloneState, addEmpty, canPour, pour, isWon, topRun, usefulMoves, solve, solvable, forgiveness, validate, isComplete, canProgress };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SortEngine = api;
})(typeof window !== "undefined" ? window : globalThis);
