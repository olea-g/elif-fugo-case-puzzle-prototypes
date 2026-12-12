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
  // 8: 5 renk, 1 sisli (yeni obje), affedicilik %90 (hedef %92)
  {"bottles":["PPVP","GBBV","YBPG","GYVV","GYYB","",""],"intro":"fog","fog":[0]},
  // 9: 5 renk, 1 sisli, affedicilik %78 (hedef %80)
  {"bottles":["YYGP","YGBV","PPBY","BGVP","VVBG","",""],"fog":[4]},
  // 10: 6 renk, 2 sisli, affedicilik %79 (hedef %80)
  {"bottles":["RGOR","PORB","YGBY","GBRB","OOGP","PYYP","",""],"fog":[0,5]},
  // 11: 6 renk, büyük şişe (yeni obje), affedicilik %91 (hedef %91)
  {"bottles":["OPGR","RCRO","CVGP","OOCP","VOPR","VVGG","COOO","",""],"intro":"big","big":[6]},
  // 12: 6 renk, 1 sisli + büyük şişe, affedicilik %79 (hedef %75)
  {"bottles":["RYOP","PBRV","OYVO","ORYP","OBBV","POOR","OBYV",""],"fog":[1],"big":[6]},
  // 13: 6 renk, 2 sisli, affedicilik %81 (hedef %83)
  {"bottles":["GYBP","VPYR","YBGB","PVGV","RYRR","GBVP","",""],"fog":[1,4]},
  // 14 hard: 6 renk, 1 sisli + büyük şişe, affedicilik %46 (hedef %45)
  {"bottles":["VOOG","VGOP","RRVC","GCCV","ORPP","OPRO","CGOO",""],"tag":"hard","fog":[5],"big":[6]},
  // 15 çiçek: 4 renk, raf 6, kısa raf 4, affedicilik %70
  {"mode":"flower","cap":6,"small":[4],"shelves":["VGGBBP","VGVVPV","BPBBPG","VPGBPG",""]},
  // 16: 6 renk, büyük şişe, affedicilik %71 (hedef %70)
  {"bottles":["YCGV","OOVB","GGCC","BBGY","COYC","CVBC","OYVC",""],"big":[6]},
  // 17: 6 renk, 2 sisli + büyük şişe, affedicilik %74 (hedef %73)
  {"bottles":["YYVB","CYBB","GYGY","BPVP","CCYG","VGCP","VYYP",""],"fog":[1,5],"big":[6]},
  // 18: 6 renk, 2 sisli, affedicilik %70 (hedef %72)
  {"bottles":["CRPV","PBVC","CBVR","BOPV","BCOO","RORP","",""],"fog":[1,5]},
  // 19 veryhard: 7 renk, 2 sisli + büyük şişe, affedicilik %28 (hedef %28)
  {"bottles":["GCRB","VRWG","GPCR","PRBR","BVWP","CBGR","PRVV","RWWC",""],"tag":"veryhard","fog":[0,6],"big":[7]},
  // 20: 5 renk, sarmaşık (yeni obje), affedicilik %95 (hedef %92)
  {"bottles":["BRRO","OBOY","PRBB","PRYY","POPY","",""],"intro":"vine","vine":{"0":"Y"}},
  // 21: 7 renk, 1 sisli + sarmaşık, affedicilik %59 (hedef %59)
  {"bottles":["WGVV","PGPR","PGPW","RVGW","BOBO","RROO","VBWB","",""],"fog":[5],"vine":{"0":"B"}},
  // 22: 7 renk, büyük şişe + sarmaşık, affedicilik %65 (hedef %63)
  {"bottles":["WBVO","YVWB","WOYG","BOGY","RRVG","OGRV","BBYW","BBBR","",""],"big":[7],"vine":{"4":"B"}},
  // 23: 7 renk, sarmaşık, affedicilik %63 (hedef %61)
  {"bottles":["VOBR","OBWP","WYYR","PWYR","PWRO","VPOB","BVVY","",""],"vine":{"2":"V"}},
  // 24 hard: 7 renk, 2 sisli + sarmaşık, affedicilik %37 (hedef %37)
  {"bottles":["PGRB","OOGR","VYRB","BYBG","GYRP","VVOP","VOYP","",""],"tag":"hard","fog":[1,2],"vine":{"5":"B"}},
  // 25 çiçek: 5 renk, raf 6, kısa raf 4, affedicilik %65
  {"mode":"flower","cap":6,"small":[4],"shelves":["GVBVBY","PGVBVB","VVGBPB","PGPYYP","GYPGYY",""]},
  // 26: 7 renk, 1 sisli + büyük şişe + sarmaşık, affedicilik %55 (hedef %57)
  {"bottles":["WVPB","YBRV","PBYR","PVPB","PYCW","WRCP","PRCP","YCVW","",""],"fog":[4],"big":[7],"vine":{"3":"C"}},
  // 27: 7 renk, 2 sisli, affedicilik %53 (hedef %54)
  {"bottles":["CBYO","WRPC","OYWP","YBPY","ORWC","BBRO","PWCR","",""],"fog":[3,4]},
  // 28: 7 renk, büyük şişe + sarmaşık, affedicilik %61 (hedef %58)
  {"bottles":["VGBW","YYWB","GGBO","OWWG","WPWO","YWPP","BWOV","VPVY","",""],"big":[7],"vine":{"2":"Y"}},
  // 29 veryhard: 8 renk, 2 sisli + büyük şişe + sarmaşık, affedicilik %21 (hedef %19)
  {"bottles":["PBWG","ROOG","RBGO","YYRG","GTGO","YYBW","PTTR","PGWG","PWBT","",""],"tag":"veryhard","fog":[4,7],"big":[8],"vine":{"2":"Y"}},
  // 30: 6 renk, sarmaşık, affedicilik %81 (hedef %79)
  {"bottles":["CVVO","YBCY","BRBV","BCOY","RYRO","CVOR","",""],"vine":{"2":"O"}},
  // 31: 8 renk, 2 sisli + büyük şişe, affedicilik %56 (hedef %55)
  {"bottles":["TGCG","TRGT","BPCT","VTRT","PVBT","WBTP","RWCV","BPWG","RCVW","",""],"fog":[3,6],"big":[8]},
  // 32: 8 renk, 2 sisli + sarmaşık, affedicilik %54 (hedef %53)
  {"bottles":["WWOR","ROTB","TRYW","YYGV","GTTV","RGVB","YOBO","BWGV","",""],"fog":[2,5],"vine":{"1":"W"}},
  // 33: 8 renk, 1 sisli + büyük şişe + sarmaşık, affedicilik %62 (hedef %60)
  {"bottles":["WWYC","CRYP","RPRV","VWRG","VCWW","WTWG","PPCG","GTYW","TYTV","",""],"fog":[4],"big":[8],"vine":{"7":"R"}},
  // 34 hard: 8 renk, sarmaşık, affedicilik %32 (hedef %33)
  {"bottles":["CYPV","WBPV","YRBG","BBVG","YPRY","PRCW","WCCR","GWVG","",""],"tag":"hard","vine":{"4":"G"}},
  // 35 çiçek: 6 renk, raf 6, kısa raf 4, affedicilik %60
  {"mode":"flower","cap":6,"small":[4],"shelves":["GPPGPV","POOGOB","VYBYOY","OPGBVY","GYBYVB","OVBVPG",""]},
  // 36: 8 renk, 2 sisli + sarmaşık, affedicilik %56 (hedef %55)
  {"bottles":["GCWY","RCYG","GRWW","GOVW","CTCT","YVTT","OVRO","VORY","",""],"fog":[2,3],"vine":{"1":"W"}},
  // 37: 8 renk, büyük şişe, affedicilik %51 (hedef %50)
  {"bottles":["CVOG","RTGW","OTTG","TVTC","RWPT","TWPR","OPCR","GVPW","OVTC","",""],"big":[8]},
  // 38: 8 renk, 2 sisli + büyük şişe, affedicilik %50 (hedef %50)
  {"bottles":["GVRV","TVWO","VBCC","WBCB","BWCG","CGWC","CORT","OCGR","ROTT","",""],"fog":[0,4],"big":[8]},
  // 39 veryhard: 9 renk, büyük şişe + sarmaşık, affedicilik %19 (hedef %19)
  {"bottles":["YCBC","CVGR","BOTP","GOYB","GOTR","OTPC","PVTV","BYCR","GCCR","CVPY","",""],"tag":"veryhard","big":[9],"vine":{"0":"G"}},
  // 40: 7 renk, huni (yeni obje), affedicilik %74 (hedef %71)
  {"bottles":["OYOB","OWYR","WWBV","VRRY","RBWC","YCVC","OCBV","",""],"intro":"funnel","funnel":[8]},
  // 41: 9 renk, 2 sisli + huni, affedicilik %45 (hedef %43)
  {"bottles":["TBOT","OGWR","BCGW","VRGW","CTBW","GPCR","TVVB","CPPO","VORP","",""],"fog":[0,7],"funnel":[10]},
  // 42: 9 renk, 1 sisli + sarmaşık + huni, affedicilik %39 (hedef %45)
  {"bottles":["VVTR","YBCP","BPOG","VTBR","GYVY","TPYR","OOCC","TRPC","GBOG","",""],"fog":[0],"vine":{"4":"C"},"funnel":[10]},
  // 43: 9 renk, 1 sisli + büyük şişe + huni, affedicilik %50 (hedef %48)
  {"bottles":["CTTB","BVCC","RRPW","TBPO","PCCW","WGPO","RCGR","CVVG","WBTO","OVCG","",""],"fog":[4],"big":[9],"funnel":[11]},
  // 44 hard: 9 renk, 2 sisli + sarmaşık + huni, affedicilik %27 (hedef %25)
  {"bottles":["OVYC","RROT","PGVO","YTRG","TPTY","VBCG","BBPB","PORC","GVCY","",""],"tag":"hard","fog":[6,7],"vine":{"8":"R"},"funnel":[10]},
  // 45 çiçek: 7 renk, raf 6, kısa raf 4, affedicilik %55
  {"mode":"flower","cap":6,"small":[4],"shelves":["GRORBY","OBGPRV","BVOPVG","BOPGRP","PBVYOY","OYVVBR","PYYGRG",""]},
  // 46: 9 renk, sarmaşık, affedicilik %34 (hedef %36)
  {"bottles":["OYYT","CGCW","WOTT","VPYV","OGGB","YBGV","PCTV","WPCW","BBOP","",""],"vine":{"1":"B"}},
  // 47: 9 renk, 2 sisli + büyük şişe, affedicilik %32 (hedef %33)
  {"bottles":["ROWP","YCOG","RWBG","TGYR","CTTG","WCBC","OGWP","GORY","YGPP","GTBB",""],"fog":[4,8],"big":[9]},
  // 48: 9 renk, 2 sisli + sarmaşık + huni, affedicilik %33 (hedef %38)
  {"bottles":["GCYV","BYYW","OOVG","CCOC","PVWO","BBPT","PWTG","TGWP","TYVB","",""],"fog":[6,7],"vine":{"8":"O"},"funnel":[10]},
  // 49 veryhard: 10 renk, büyük şişe + sarmaşık + huni, affedicilik %7 (hedef %12)
  {"bottles":["TCBO","BRBR","PTWT","GWPC","TGGV","VRTY","RVPT","WOOY","OVYY","TGBC","CPWT",""],"tag":"veryhard","big":[10],"vine":{"4":"O"},"funnel":[11]},
  // 50: 8 renk, 2 sisli + büyük şişe + sarmaşık, affedicilik %60 (hedef %60)
  {"bottles":["TYCY","OCTT","VORB","WVCC","YWBT","BOYT","WBTT","RVRV","WORT","",""],"fog":[2,7],"big":[8],"vine":{"3":"Y"}},
];
