// SORT OYUNU — BÖLÜMLER
// Her şişe bir yazı: harfler alttan üste sıvı katmanları. "" = boş şişe.
// Her renkten tam 4 birim olmalı. Kontrol: node tools/sort_levels.js report
//
// Renkler: B mavi, P pembe, V mor, G yeşil (ilk bölümlerin renkleri), sonra Y sarı, O turuncu, R kırmızı, C camgöbeği, W inci beyazı, T turkuaz
// tag: "hard" (zor) ya da "veryhard" (çok zor) — bölümün başında etiket olarak görünür.
// mode: "flower" = çiçek bölümü (5, 15, 25, 35, 45). Raflar soldan sağa, iki ucu açık. Kurallar flower.js'de, üretim tools/flower_build.js.
// 1-3 elle yapıldı (tanıtım). 4-50: tools/sort_build50.js ile zorluk eğrisine göre üretildi, hepsi çözülebilir.
window.LEVELS = [
  // 1: 2 renk, affedicilik %100
  {"bottles":["PPBB","BBPP",""]},
  // 2: 3 renk, affedicilik %100
  {"bottles":["VVPB","BBVP","PPBV","",""]},
  // 3: 4 renk, affedicilik %92
  {"bottles":["GGGB","VVPB","VPBB","GPPV","",""]},
  // 4: 4 renk, affedicilik %86
  {"bottles":["GGPV","GPVG","BVVB","BBPP","",""]},
  // 5 çiçek: 3 renk, raf 6, kısa raf 4, affedicilik %80
  {"mode":"flower","cap":6,"small":[4],"shelves":["PPBPGG","PGBGBP","PBBGGB",""]},
  // 6: 5 renk, affedicilik %84
  {"bottles":["VGPV","YBBY","YGBV","PYPG","BGPV","",""]},
  // 7: 5 renk, affedicilik %81
  {"bottles":["PBGY","YBVV","YGPP","GVGB","YBVP","",""]},
  // 8: 5 renk, affedicilik %88
  {"bottles":["GVGY","BGPY","BVPP","VYPB","YGVB","",""]},
  // 9: 5 renk, affedicilik %80
  {"bottles":["BYGY","BYPP","BBPG","YVVG","GVVP","",""]},
  // 10: 6 renk, affedicilik %80
  {"bottles":["GYYP","YRBG","YOPB","RBPG","ROGO","BOPR","",""]},
  // 11: 6 renk, affedicilik %79
  {"bottles":["ROOC","RPPV","VCCV","PGRV","OGPR","GCGO","",""]},
  // 12: 6 renk, affedicilik %75
  {"bottles":["YVOB","VBBV","RRYP","BOYO","RVPY","PROP","",""]},
  // 13: 6 renk, affedicilik %83
  {"bottles":["YPRR","BRVV","YPBV","BYPG","BGPR","GGYV","",""]},
  // 14 hard: 6 renk, affedicilik %45
  {"bottles":["CVPP","OCGR","RVVR","CCGO","RGVG","OPOP","",""],"tag":"hard"},
  // 15 çiçek: 4 renk, raf 6, kısa raf 4, affedicilik %70
  {"mode":"flower","cap":6,"small":[4],"shelves":["VGGBBP","VGVVPV","BPBBPG","VPGBPG",""]},
  // 16: 6 renk, affedicilik %70
  {"bottles":["BGYO","GCCG","YOBG","OYVB","VOCB","CYVV","",""]},
  // 17: 6 renk, affedicilik %73
  {"bottles":["PVGG","GPVY","CYVV","CCYG","BPCB","BPBY","",""]},
  // 18: 6 renk, affedicilik %72
  {"bottles":["VVCO","RRPR","VBOP","CVPB","CROB","CBPO","",""]},
  // 19 veryhard: 7 renk, affedicilik %28
  {"bottles":["BVWG","VBBV","WCRR","PGWR","RCVP","PCGW","CBGP","",""],"tag":"veryhard"},
  // 20: 5 renk, affedicilik %96
  {"bottles":["RPYB","RORY","BYPO","RPBY","OOPB","",""]},
  // 21: 7 renk, affedicilik %59
  {"bottles":["OVRR","OPGV","WRRW","BWBB","GPVG","WVOP","PGBO","",""]},
  // 22: 7 renk, affedicilik %63
  {"bottles":["WGOV","ROVG","WBGY","WOWV","RVYR","YBGY","ORBB","",""]},
  // 23: 7 renk, affedicilik %61
  {"bottles":["BBRB","WPOY","YWVR","WBYP","VYPP","RVOR","WVOO","",""]},
  // 24 hard: 7 renk, affedicilik %37
  {"bottles":["PVGR","VGYO","VBRB","OOBG","PPYB","OGRV","YPYR","",""],"tag":"hard"},
  // 25 çiçek: 5 renk, raf 6, kısa raf 4, affedicilik %65
  {"mode":"flower","cap":6,"small":[4],"shelves":["GVBVBY","PGVBVB","VVGBPB","PGPYYP","GYPGYY",""]},
  // 26: 7 renk, affedicilik %57
  {"bottles":["CBRB","VRRW","VVYY","PPVB","CWPC","PRBC","WYWY","",""]},
  // 27: 7 renk, affedicilik %54
  {"bottles":["YBWY","ORPP","CCRW","RBWY","CYPP","BROO","WOCB","",""]},
  // 28: 7 renk, affedicilik %58
  {"bottles":["GOYY","WPBW","VGPW","BOVY","VOOY","BWVB","GGPP","",""]},
  // 29 veryhard: 8 renk, affedicilik %19
  {"bottles":["TTRG","TBPW","OOPB","BBYP","YRYO","WGOW","TGPG","WYRR","",""],"tag":"veryhard"},
  // 30: 6 renk, affedicilik %79
  {"bottles":["YCBO","OCRY","RRCO","CBYV","ROVV","VYBB","",""]},
  // 31: 8 renk, affedicilik %55
  {"bottles":["TVBT","PCRP","VCGW","VWPR","TPWR","GTCV","WRBC","BBGG","",""]},
  // 32: 8 renk, affedicilik %53
  {"bottles":["YVWW","BYVY","RTGT","TGYG","BOBR","OWOG","VORT","WVRB","",""]},
  // 33: 8 renk, affedicilik %60
  {"bottles":["PRVY","WVTW","GRPC","VYTW","CRGT","YRYW","PGCT","PCVG","",""]},
  // 34 hard: 8 renk, affedicilik %33
  {"bottles":["YRGB","YBVP","WBWV","WWBG","RCGP","CVCP","RCYV","YPRG","",""],"tag":"hard"},
  // 35 çiçek: 6 renk, raf 6, kısa raf 4, affedicilik %60
  {"mode":"flower","cap":6,"small":[4],"shelves":["GPPGPV","POOGOB","VYBYOY","OPGBVY","GYBYVB","OVBVPG",""]},
  // 36: 8 renk, affedicilik %55
  {"bottles":["CVGG","WOVY","VYOC","WCRO","TOGT","RRTY","GCWV","RTWY","",""]},
  // 37: 8 renk, affedicilik %50
  {"bottles":["RGTG","PPGT","TWCR","CVGC","CVOP","RVOW","WOVW","OTPR","",""]},
  // 38: 8 renk, affedicilik %50
  {"bottles":["WCBR","CWRB","RWOW","CGGO","TVGO","BCBT","TVVO","VRGT","",""]},
  // 39 veryhard: 9 renk, affedicilik %19
  {"bottles":["OGRB","VBVY","TVBP","BGVR","ROYP","TCYT","CPCG","TRCO","OPGY","",""],"tag":"veryhard"},
  // 40: 7 renk, affedicilik %59
  {"bottles":["YRCC","VOBW","YVVW","OYRW","CBBR","VBWC","OOYR","",""]},
  // 41: 9 renk, affedicilik %43
  {"bottles":["CTVG","PGVP","CGVV","WRBT","WPRO","WBOC","RTCO","BPRO","GBTW","",""]},
  // 42: 9 renk, affedicilik %45
  {"bottles":["BOOR","GTVG","YTBT","GPOC","CYPP","BRCP","OYTV","VCGV","RRYB","",""]},
  // 43: 9 renk, affedicilik %48
  {"bottles":["ROGP","OCTP","TPGG","OOTV","VWBV","WBWW","CPRV","BTCR","BRGC","",""]},
  // 44 hard: 9 renk, affedicilik %25
  {"bottles":["TBTV","PPYC","YCPB","TBGG","YROY","COGV","CRRG","VBOT","ORVP","",""],"tag":"hard"},
  // 45 çiçek: 7 renk, raf 6, kısa raf 4, affedicilik %55
  {"mode":"flower","cap":6,"small":[4],"shelves":["GRORBY","OBGPRV","BVOPVG","BOPGRP","PBVYOY","OYVVBR","PYYGRG",""]},
  // 46: 9 renk, affedicilik %36
  {"bottles":["PBTT","YWGV","CYYG","CPTV","OTOB","OWVG","YWGO","PWVB","BCCP","",""]},
  // 47: 9 renk, affedicilik %33
  {"bottles":["GCWW","OYRB","TOBR","YTGW","YGPW","RPBP","COCO","YRPT","CTGB","",""]},
  // 48: 9 renk, affedicilik %38
  {"bottles":["VYVG","PWWG","GBCV","WWGY","VOCY","OBCP","CPYT","PTTB","TOOB","",""]},
  // 49 veryhard: 10 renk, affedicilik %12
  {"bottles":["BGVB","VPYT","TRYV","TPPC","VWOO","YWGG","OWCB","ROYT","GBCC","RWRP","",""],"tag":"veryhard"},
  // 50: 8 renk, affedicilik %60
  {"bottles":["OTVY","YBRT","RVBW","BCBC","VROW","RYTV","OWCY","TOWC","",""]},
];
