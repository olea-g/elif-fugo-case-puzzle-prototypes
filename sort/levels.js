// SORT OYUNU — BÖLÜMLER
// Her şişe bir yazı: harfler alttan üste sıvı katmanları. "" = boş şişe.
// Her renkten tam 4 birim olmalı. Kontrol: node tools/sort_levels.js report
//
// Renkler: B mavi, P pembe, V mor, G yeşil (ilk bölümlerin renkleri), sonra Y sarı, O turuncu, R kırmızı, C camgöbeği, W inci beyazı, T turkuaz,
// M mürdüm (30. bölümde gelir), N lacivert (46. bölümde gelir, maviyle karışmasın diye mavinin yerine geçer).
// Yeni renkler bazı bölümlerde başka bir rengin yerine geçer; renk sayısı ve zorluk değişmez (12 Ara).
// tag: "hard" (zor) ya da "veryhard" (çok zor) — bölümün başında etiket olarak görünür.
// mode: "box" = çiçek kutusu bölümü (5, 15, 25, 35, 45). 3 gözlü kutular, aynı çiçekten 3 tane toplanır. Kurallar box.js'de, üretim tools/box_build.js.
// (13 Ara: eski iki ucu açık raflı çiçek bölümü oyuncuya anlaşılmaz geldi, kutulu hale çevrildi.)
// 1-3 elle yapıldı (tanıtım). 4-50: tools/sort_build50.js ile zorluk eğrisine göre üretildi, hepsi çözülebilir.
// mix (karışım): {at, a, b, c}. Kurallar: sihirli şişe boş başlar; içine sadece a ve b girer (yedek şişe olarak
// kullanılamaz); sıra fark etmez, 2 a + 2 b olunca c olur (ör. sarı-mavi-mavi-sarı da olur); c rengi bölümde hiç
// yoktur, sadece karışımla elde edilir. engine.js validate() bunu kontrol eder.
// big: 8 birimlik renk sadece büyük şişede tamamlanır (14 Ara); affedicilikler bu kuralla yeniden ölçüldü.
window.LEVELS = [
  // 1: 2 renk, affedicilik %100
  {"bottles":["PPBB","BBPP",""]},
  // 2: 3 renk, affedicilik %100
  {"bottles":["VVPB","BBVP","PPBV","",""]},
  // 3: 4 renk, affedicilik %92
  {"bottles":["GGGB","VVPB","VPBB","GPPV","",""]},
  // 4: 4 renk, affedicilik %86
  {"bottles":["GGPV","GPVG","BVVB","BBPP","",""]},
  // 5 çiçek kutusu: 4 kutu, affedicilik %100 (hedef %100)
  {"mode":"box","boxes":[["GPG"],["GP."],[".BB"],["P.B"]]},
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
  // 11: 6 renk, büyük şişe (yeni obje), affedicilik %93 (büyük şişe kuralıyla) (hedef %91)
  {"bottles":["OPGR","RCRO","CVGP","OOCP","VOPR","VVGG","COOO","",""],"intro":"big","big":[6]},
  // 12: 6 renk, 1 sisli + büyük şişe, affedicilik %71 (büyük şişe kuralıyla) (hedef %75)
  {"bottles":["RYOP","PBRV","OYVO","ORYP","OBBV","POOR","OBYV",""],"fog":[1],"big":[6]},
  // 13: 6 renk, 2 sisli, affedicilik %81 (hedef %83)
  {"bottles":["GYBP","VPYR","YBGB","PVGV","RYRR","GBVP","",""],"fog":[1,4]},
  // 14 hard: 6 renk, 1 sisli + büyük şişe, affedicilik %59 (büyük şişe kuralıyla) (hedef %45)
  {"bottles":["VOOG","VGOP","RRVC","GCCV","ORPP","OPRO","CGOO",""],"tag":"hard","fog":[5],"big":[6]},
  // 15 çiçek kutusu: 5 kutu, affedicilik %80 (hedef %80)
  {"mode":"box","intro":"boxBack","boxes":[["BBG","VPP"],["VV.","BPG"],["VGV","GBB"],[".GP","BPG"],["V.P"]]},
  // 16: 6 renk, büyük şişe, affedicilik %80 (büyük şişe kuralıyla) (hedef %70)
  {"bottles":["YCGV","OOVB","GGCC","BBGY","COYC","CVBC","OYVC",""],"big":[6]},
  // 17: 6 renk, 2 sisli + büyük şişe, affedicilik %79 (büyük şişe kuralıyla) (hedef %73)
  {"bottles":["YYVB","CYBB","GYGY","BPVP","CCYG","VGCP","VYYP",""],"fog":[1,5],"big":[6]},
  // 18: 6 renk, 2 sisli, affedicilik %70 (hedef %72)
  {"bottles":["CRPV","PBVC","CBVR","BOPV","BCOO","RORP","",""],"fog":[1,5]},
  // 19 veryhard: 7 renk, 2 sisli + büyük şişe, affedicilik %25 (büyük şişe kuralıyla) (hedef %28)
  {"bottles":["GCRB","VRWG","GPCR","PRBR","BVWP","CBGR","PRVV","RWWC",""],"tag":"veryhard","fog":[0,6],"big":[7]},
  // 20: 5 renk, sarmaşık (yeni obje), affedicilik %95 (hedef %92)
  {"bottles":["BRRO","OBOY","PRBB","PRYY","POPY","",""],"intro":"vine","vine":{"0":"Y"}},
  // 21: 7 renk, 1 sisli + sarmaşık, affedicilik %59 (hedef %59)
  {"bottles":["WGVV","PGPR","PGPW","RVGW","BOBO","RROO","VBWB","",""],"fog":[5],"vine":{"0":"B"}},
  // 22: 7 renk, büyük şişe + sarmaşık, affedicilik %56 (büyük şişe kuralıyla) (hedef %63)
  {"bottles":["WBVO","YVWB","WOYG","BOGY","RRVG","OGRV","BBYW","BBBR","",""],"big":[7],"vine":{"4":"B"}},
  // 23: 7 renk, sarmaşık, affedicilik %63 (hedef %61)
  {"bottles":["VOBR","OBWP","WYYR","PWYR","PWRO","VPOB","BVVY","",""],"vine":{"2":"V"}},
  // 24 hard: 7 renk, 2 sisli + sarmaşık, affedicilik %37 (hedef %37)
  {"bottles":["PGRB","OOGR","VYRB","BYBG","GYRP","VVOP","VOYP","",""],"tag":"hard","fog":[1,2],"vine":{"5":"B"}},
  // 25 çiçek kutusu: 6 kutu, affedicilik %72 (hedef %72)
  {"mode":"box","boxes":[["V.Y","PGP"],["V.B","PVG"],["YB.","VGB"],["PGB"],["BGP","PBV"],["YGY","VYY"]]},
  // 26: 7 renk, 1 sisli + büyük şişe + sarmaşık, affedicilik %52 (büyük şişe kuralıyla) (hedef %57)
  {"bottles":["WVPB","YBRV","PBYR","PVPB","PYCW","WRCP","PRCP","YCVW","",""],"fog":[4],"big":[7],"vine":{"3":"C"}},
  // 27: 7 renk, 2 sisli, affedicilik %53 (hedef %54)
  {"bottles":["CBYO","WRPC","OYWP","YBPY","ORWC","BBRO","PWCR","",""],"fog":[3,4]},
  // 28: 7 renk, büyük şişe + sarmaşık, affedicilik %55 (büyük şişe kuralıyla) (hedef %58)
  {"bottles":["VGBW","YYWB","GGBO","OWWG","WPWO","YWPP","BWOV","VPVY","",""],"big":[7],"vine":{"2":"Y"}},
  // 29 veryhard: 8 renk, 2 sisli + büyük şişe + sarmaşık, affedicilik %30 (büyük şişe kuralıyla) (hedef %19)
  {"bottles":["PBWG","ROOG","RBGO","YYRG","GTGO","YYBW","PTTR","PGWG","PWBT","",""],"tag":"veryhard","fog":[4,7],"big":[8],"vine":{"2":"Y"}},
  // 30: 6 renk, sarmaşık, affedicilik %81 (hedef %79) — R yerine mürdüm
  {"bottles":["CVVO","YBCY","BMBV","BCOY","MYMO","CVOM","",""],"intro":"colorM","vine":{"2":"O"}},
  // 31: 8 renk, 2 sisli + büyük şişe, affedicilik %62 (büyük şişe kuralıyla) (hedef %55)
  {"bottles":["TGCG","TRGT","BPCT","VTRT","PVBT","WBTP","RWCV","BPWG","RCVW","",""],"fog":[3,6],"big":[8]},
  // 32: 7 renk, karışım B+Y=G, affedicilik %94
  {"bottles":["BRBB","OCPB","BYPY","RVYY","BYVO","VCYC","VRCP","ORPO","","",""],"mix":{"at":10,"a":"B","b":"Y","c":"G"},"intro":"mix"},
  // 33: 8 renk, 1 sisli + büyük şişe + sarmaşık, affedicilik %64 (büyük şişe kuralıyla) (hedef %60)
  {"bottles":["WWYC","CRYP","RPRV","VWRG","VCWW","WTWG","PPCG","GTYW","TYTV","",""],"fog":[4],"big":[8],"vine":{"7":"R"}},
  // 34 hard: 8 renk, sarmaşık, affedicilik %32 (hedef %33) — W yerine mürdüm
  {"bottles":["CYPV","MBPV","YRBG","BBVG","YPRY","PRCM","MCCR","GMVG","",""],"tag":"hard","vine":{"4":"G"}},
  // 35 çiçek kutusu: 7 kutu, affedicilik %66 (hedef %66)
  {"mode":"box","boxes":[["..P","YGP"],["BYO","OPG"],["PP.","GOV"],["VVB","GOB"],["VVB"],["YPB","VOG"],["OBY","YGY"]]},
  // 36: 8 renk, karışım R+Y=O, affedicilik %53
  {"bottles":["WTGR","YCRT","TRWR","YGCB","VWGY","RVBY","WYVT","VBYB","GCCR","",""],"mix":{"at":10,"a":"R","b":"Y","c":"O"}},
  // 37: 8 renk, büyük şişe, affedicilik %53 (büyük şişe kuralıyla) (hedef %50)
  {"bottles":["CVOG","RTGW","OTTG","TVTC","RWPT","TWPR","OPCR","GVPW","OVTC","",""],"big":[8]},
  // 38: 8 renk, 2 sisli + büyük şişe, affedicilik %56 (büyük şişe kuralıyla) (hedef %50) — T yerine mürdüm
  {"bottles":["GVRV","MVWO","VBCC","WBCB","BWCG","CGWC","CORM","OCGR","ROMM","",""],"fog":[0,4],"big":[8]},
  // 39 veryhard: 9 renk, büyük şişe + sarmaşık, affedicilik %15 (büyük şişe kuralıyla) (hedef %19) — B yerine mürdüm
  {"bottles":["YCMC","CVGR","MOTP","GOYM","GOTR","OTPC","PVTV","MYCR","GCCR","CVPY","",""],"tag":"veryhard","big":[9],"vine":{"0":"G"}},
  // 40: 7 renk, huni (yeni obje), affedicilik %74 (hedef %71)
  {"bottles":["OYOB","OWYR","WWBV","VRRY","RBWC","YCVC","OCBV","",""],"intro":"funnel","funnel":[8]},
  // 41: 9 renk, 2 sisli + huni, affedicilik %45 (hedef %43) — G yerine mürdüm
  {"bottles":["TBOT","OMWR","BCMW","VRMW","CTBW","MPCR","TVVB","CPPO","VORP","",""],"fog":[0,7],"funnel":[10]},
  // 42: 9 renk, karışım B+Y=G, affedicilik %45
  {"bottles":["VPCT","YYPC","RRTW","CRBO","VRBC","VYOP","WOBB","OYVB","PYBT","TWWY","",""],"mix":{"at":11,"a":"B","b":"Y","c":"G"}},
  // 43: 9 renk, 1 sisli + büyük şişe + huni, affedicilik %52 (büyük şişe kuralıyla) (hedef %48) — R yerine mürdüm
  {"bottles":["CTTB","BVCC","MMPW","TBPO","PCCW","WGPO","MCGM","CVVG","WBTO","OVCG","",""],"fog":[4],"big":[9],"funnel":[11]},
  // 44 hard: 9 renk, 2 sisli + sarmaşık + huni, affedicilik %27 (hedef %25) — R yerine mürdüm
  {"bottles":["OVYC","MMOT","PGVO","YTMG","TPTY","VBCG","BBPB","POMC","GVCY","",""],"tag":"hard","fog":[6,7],"vine":{"8":"M"},"funnel":[10]},
  // 45 çiçek kutusu: 8 kutu, affedicilik %71 (hedef %60)
  {"mode":"box","boxes":[["ORY","ORP"],["R.O","POG"],["BPB"],["O.G","OVY"],["RPY","YPG"],["B.V","RBV"],["VGG","YYG"],["RBV","VPB"]]},
  // 46: 9 renk, sarmaşık, affedicilik %34 (hedef %36) — B yerine lacivert
  {"bottles":["OYYT","CGCW","WOTT","VPYV","OGGN","YNGV","PCTV","WPCW","NNOP","",""],"intro":"colorN","vine":{"1":"N"}},
  // 47: 9 renk, karışım R+B=V, affedicilik %33
  {"bottles":["RTBR","YGGO","TCPR","WOBT","YWPY","PRBB","BTPB","OROC","RYWW","GGCC","",""],"mix":{"at":11,"a":"R","b":"B","c":"V"}},
  // 48: 9 renk, 2 sisli + sarmaşık + huni, affedicilik %33 (hedef %38) — B yerine lacivert
  {"bottles":["GCYV","NYYW","OOVG","CCOC","PVWO","NNPT","PWTG","TGWP","TYVN","",""],"fog":[6,7],"vine":{"8":"O"},"funnel":[10]},
  // 49 veryhard: 10 renk, büyük şişe + sarmaşık + huni, affedicilik %7 (büyük şişe kuralıyla) (hedef %12) — O yerine mürdüm — B yerine lacivert
  {"bottles":["TCNM","NRNR","PTWT","GWPC","TGGV","VRTY","RVPT","WMMY","MVYY","TGNC","CPWT",""],"tag":"veryhard","big":[10],"vine":{"4":"M"},"funnel":[11]},
  // 50: 8 renk, karışım R+Y=O, affedicilik %65
  {"bottles":["WTBP","CWYT","RRYP","PCCB","RPVT","BBTV","YCRW","VYYV","RWRY","",""],"mix":{"at":10,"a":"R","b":"Y","c":"O"}},
];
