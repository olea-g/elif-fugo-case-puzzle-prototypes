// SORT OYUNU — BÖLÜMLER
// Her şişe bir yazı: harfler alttan üste sıvı katmanları. "" = boş şişe.
// Her renkten tam 4 birim olmalı. Kontrol: node tools/sort_levels.js report
//
// Renkler: R kırmızı, B mavi, Y sarı, P pembe, C camgöbeği, O turuncu, G yeşil, V mor, W inci beyazı, T turkuaz
// tag: "hard" (zor) ya da "veryhard" (çok zor) — bölüm seçme ekranında etiket olarak görünür.
window.LEVELS = [
  // 1 — Tanıtım: dökmeyi öğret. 2 renk, 3 hamle.
  { bottles: ["RRBB", "BBRR", ""] },
  // 2 — 3 renk, 2 boş şişe. Bol alan, rahat.
  { bottles: ["YYRB", "BBYR", "RRBY", "", ""] },
  // 3 — 4 renk. Hâlâ affedici.
  { bottles: ["PPPB", "YYRB", "YRBB", "PRRY", "", ""] },
  // 4 — 5 renk, daha uzun ama zorlamıyor.
  { bottles: ["RBCY", "CPRC", "RCBB", "PYPP", "YYBR", "", ""] },
  // 5 — 5 renk, ilk kez biraz plan gerekiyor.
  { bottles: ["PRCC", "RCBP", "YPCR", "PYBR", "YBBY", "", ""] },
];
