// Pipe Quest bölümleri. 1-5 elle yapıldı (alıştırma, hamle sınırı yok).
// 6-50: tools/pipe_build50.js ile zorluk eğrisine göre üretildi, hepsi çözücüden geçti.
window.LEVELS = [
  // 1: 1x1, en az 1 dokunuş, zorluk 1.6
  {"free":true,"start":{"x":0,"y":0,"side":3},"end":{"x":0,"y":0,"side":1},"grid":["I0"]},
  // 2: 1x1, en az 2 dokunuş, zorluk 2.6
  {"free":true,"start":{"x":0,"y":0,"side":3},"end":{"x":0,"y":0,"side":2},"grid":["L0"]},
  // 3: 2x2, en az 3 dokunuş, zorluk 4.8
  {"free":true,"start":{"x":0,"y":0,"side":3},"end":{"x":1,"y":1,"side":1},"grid":["I0 L1",". L3"]},
  // 4: 3x3, en az 4 dokunuş, zorluk 7.4
  {"free":true,"start":{"x":0,"y":2,"side":3},"end":{"x":2,"y":1,"side":1},"grid":["L3 I1 .",". . L3","I0 I1 L2"]},
  // 5: 3x4, en az 4 dokunuş, zorluk 8.6
  {"free":true,"start":{"x":0,"y":2,"side":3},"end":{"x":2,"y":3,"side":1},"grid":[". I1 .","L1 I3 L0","L2 . I1",". L3 L0"]},
  // 6: 4x5, en az 3 dokunuş, zorluk 10.9
  {"start":{"x":3,"y":0,"side":1},"end":{"x":0,"y":0,"side":3},"grid":["I0 I3 I0 I2",". . . .","L3 . . L1",". L2 . .","L2 . . I2"]},
  // 7: 4x4, en az 4 dokunuş, zorluk 12.5
  {"start":{"x":0,"y":3,"side":3},"end":{"x":3,"y":2,"side":1},"grid":["L3 L0 I3 .",". . L0 .",". L0 . L1","I2 I3 I3 L0"]},
  // 8: 5x4, en az 5 dokunuş, zorluk 13.7
  {"start":{"x":0,"y":2,"side":3},"end":{"x":4,"y":2,"side":1},"grid":[". . . . .","L2 . . L2 .","L2 I0 L1 I3 I1","L2 I0 L1 . ."]},
  // 9: 4x4, en az 5 dokunuş, zorluk 14.5
  {"start":{"x":3,"y":3,"side":1},"end":{"x":0,"y":2,"side":3},"grid":[". I3 L1 L1","L1 . L1 .","L3 . I3 L3","L3 I1 I1 I0"]},
  // 10: 4x5, en az 4 dokunuş, zorluk 11.9
  {"start":{"x":0,"y":4,"side":3},"end":{"x":3,"y":4,"side":1},"grid":[". . . I0",". . L3 .","L3 . . .",". L3 . L0","I3 I3 I0 I2"]},
  // 11: 5x4, en az 4 dokunuş, zorluk 12.6
  {"start":{"x":0,"y":0,"side":3},"end":{"x":4,"y":1,"side":1},"grid":["I0 I3 I1 I2 L1",". L1 L3 L0 L3",". . . . .",". . . I2 ."]},
  // 12: 4x6, en az 4 dokunuş, zorluk 15
  {"start":{"x":3,"y":5,"side":1},"end":{"x":0,"y":4,"side":3},"grid":[". . . .","I1 . . L0","L2 I1 . I1","L1 . L2 L0","I3 I2 L2 L2",". L3 L3 I3"]},
  // 13: 4x5, en az 7 dokunuş, zorluk 16.6
  {"start":{"x":0,"y":2,"side":3},"end":{"x":3,"y":4,"side":1},"grid":["I2 . I1 L2",". L1 I0 .","I1 I2 I1 L3","I1 . L2 I0","I3 I1 . L1"]},
  // 14 hard: 5x5, en az 10 dokunuş, zorluk 23.7
  {"start":{"x":0,"y":4,"side":3},"end":{"x":4,"y":2,"side":1},"grid":[". I1 I2 . L0",". L2 L2 . .","L1 . I0 . L2","L1 I3 L1 L0 L1","I1 I1 I2 L0 ."],"tag":"hard"},
  // 15: 4x5, en az 8 dokunuş, zorluk 12.5
  {"start":{"x":3,"y":3,"side":1},"end":{"x":0,"y":4,"side":3},"grid":[". . . .",". . . .",". . . .",". L2 I0 I0","I0 L1 . ."]},
  // 16: 5x4, en az 5 dokunuş, zorluk 16.7
  {"start":{"x":0,"y":2,"side":3},"end":{"x":4,"y":2,"side":1},"grid":["L1 L0 L0 . I3","L0 I3 I2 I3 L2","L1 . L1 . L3","I1 L3 . L3 I2"]},
  // 17: 4x5, en az 10 dokunuş, zorluk 19.2
  {"start":{"x":0,"y":3,"side":3},"end":{"x":3,"y":1,"side":1},"grid":[". L2 I3 L3","L1 L2 I0 L2","L0 I1 L2 .","I3 I2 L3 L1",". I1 . I0"]},
  // 18: 5x5, en az 10 dokunuş, zorluk 21.2
  {"start":{"x":4,"y":1,"side":1},"end":{"x":0,"y":1,"side":3},"grid":["L0 I1 I2 I0 L3","L1 L2 I0 . L2",". L0 I2 L3 .","L3 L0 L1 L0 L3","L2 L0 . I0 L0"]},
  // 19 veryhard: 5x6, en az 14 dokunuş, zorluk 33.2
  {"start":{"x":0,"y":1,"side":3},"end":{"x":4,"y":4,"side":1},"grid":[". I1 L2 . L0","L1 L3 . L3 I1","L1 L1 . L0 L3","L3 L3 L3 L0 .","L3 I1 I2 L2 L3","L3 . L0 L0 L0"],"tag":"veryhard"},
  // 20: 4x6, anahtarlı, en az 9 dokunuş, zorluk 17.1
  {"start":{"x":0,"y":1,"side":3},"end":{"x":3,"y":1,"side":1},"grid":[". L1 L2 L0","I3 L2 L2 I2","L1 L0 L0 L1",". . . .","I2 . . .","L3 L1 . L3"],"key":{"x":1,"y":2}},
  // 21: 5x6, en az 11 dokunuş, zorluk 18.8
  {"start":{"x":4,"y":0,"side":1},"end":{"x":0,"y":1,"side":3},"grid":["I3 . L1 . L3","L0 . L0 I0 L1","L0 I1 L0 . .","L1 L3 . L1 .","I1 . . . .",". . . . ."]},
  // 22: 4x6, anahtarlı, en az 10 dokunuş, zorluk 21.4
  {"start":{"x":0,"y":4,"side":3},"end":{"x":3,"y":3,"side":1},"grid":[". L2 I2 .","L3 I2 . L2","L3 L1 I1 L1","I0 L0 L0 L2","L1 L1 L0 L3","L0 I1 L2 L0"],"key":{"x":0,"y":2}},
  // 23: 6x5, en az 7 dokunuş, zorluk 23.5
  {"start":{"x":0,"y":0,"side":3},"end":{"x":5,"y":2,"side":1},"grid":["I0 L2 L2 L0 I1 L1",". L3 I2 L3 I2 I0","L1 L0 L2 I0 L0 L2","L1 L0 . L0 L3 L2","L3 I3 L3 L2 L1 L1"]},
  // 24 hard: 5x6, en az 13 dokunuş, zorluk 33.2
  {"start":{"x":0,"y":3,"side":3},"end":{"x":4,"y":4,"side":1},"grid":["L2 I2 L2 L1 I3",". L0 L0 L0 I0","L1 L2 I3 L3 L2","L1 L2 L3 I3 I3","L0 I1 L0 L0 L1","L2 I1 L1 L3 L0"],"tag":"hard"},
  // 25: 5x5, anahtarlı, en az 10 dokunuş, zorluk 18.4
  {"start":{"x":0,"y":1,"side":3},"end":{"x":4,"y":1,"side":1},"grid":["L2 L0 . L0 L0","L3 I0 . L1 I1","I0 L3 I3 L2 .","L1 L2 . . .",". . . . I2"],"key":{"x":0,"y":2}},
  // 26: 6x5, en az 8 dokunuş, zorluk 23
  {"start":{"x":0,"y":1,"side":3},"end":{"x":5,"y":3,"side":1},"grid":[". I0 L3 L0 L3 .","I3 I1 I2 I0 L1 L0","L3 L2 . L0 L3 L3","L3 I0 I2 L2 I0 I0",". . I3 I0 L2 I3"]},
  // 27: 5x5, anahtarlı, en az 13 dokunuş, zorluk 26
  {"start":{"x":4,"y":3,"side":1},"end":{"x":0,"y":2,"side":3},"grid":["L1 I0 L0 L2 I1","I3 L0 L1 L3 L3","L3 L1 L3 L0 L3","L0 L2 I2 L3 L0","I2 . I0 I1 L0"],"key":{"x":0,"y":0}},
  // 28: 4x6, en az 15 dokunuş, zorluk 28.6
  {"start":{"x":0,"y":4,"side":3},"end":{"x":3,"y":0,"side":1},"grid":["L0 L2 I1 L0","L3 L3 L1 I0","L3 I2 L0 L0","I0 I3 L0 L1","L1 L0 I3 L2","L2 I0 I0 L1"]},
  // 29 veryhard: 5x7, en az 20 dokunuş, zorluk 44.5
  {"start":{"x":0,"y":4,"side":3},"end":{"x":4,"y":2,"side":1},"grid":["L1 L3 . L0 I1","L0 I2 L0 I1 L0","I2 L0 L3 L2 L3","I2 L2 I1 L1 I3","L0 L2 L0 L1 L0","I0 I2 L3 L0 L3","L3 I2 I0 L1 L0"],"tag":"veryhard"},
  // 30: 6x5, en az 9 dokunuş, zorluk 19.3
  {"start":{"x":5,"y":1,"side":1},"end":{"x":0,"y":1,"side":3},"grid":[". L1 L2 I0 I2 L0","I0 I0 L3 . I2 L0","I0 I0 L1 I0 . .",". L1 . L1 L3 .","I0 . . . . I0"]},
  // 31: 6x6, anahtarlı, en az 11 dokunuş, zorluk 25.4
  {"start":{"x":0,"y":1,"side":3},"end":{"x":5,"y":0,"side":1},"grid":["L2 L3 L1 I2 I2 I1","L1 L0 L2 . . .","L0 L0 L0 L0 L3 .","L3 L2 I2 L1 L0 L3",". L1 L2 L0 . I2","L2 . L2 . . L1"],"key":{"x":0,"y":0}},
  // 32: 5x6, en az 16 dokunuş, zorluk 28.1
  {"start":{"x":0,"y":5,"side":3},"end":{"x":4,"y":1,"side":1},"grid":["I1 . . . L1","I1 L1 L3 . L2",". L0 . L2 I3","L2 L3 L3 I1 L2",". L3 L2 L3 L3","I3 I0 I3 L0 ."]},
  // 33: 5x7, anahtarlı, en az 15 dokunuş, zorluk 30.4
  {"start":{"x":4,"y":0,"side":1},"end":{"x":0,"y":0,"side":3},"grid":["L3 L1 L1 . L3","L1 L1 L1 I3 L2","L3 L0 L1 L1 .","L3 L0 I0 I0 I1","L2 I1 I1 L2 .","I1 . . L0 I3","I2 L2 L3 . I2"],"key":{"x":1,"y":0}},
  // 34 hard: 6x7, en az 16 dokunuş, zorluk 42.8
  {"start":{"x":0,"y":1,"side":3},"end":{"x":5,"y":6,"side":1},"grid":["I0 L0 L1 I3 L1 L2","I1 L0 L3 L1 L0 L1","L3 L2 I1 L1 I1 L2","L3 L3 L0 L3 L2 I1","L1 I1 L1 I3 L1 I3","L3 L1 L1 L2 L2 I3","I3 I1 L0 L2 L1 L1"],"tag":"hard"},
  // 35: 5x6, en az 11 dokunuş, zorluk 21.5
  {"start":{"x":0,"y":5,"side":3},"end":{"x":4,"y":2,"side":1},"grid":[". . I0 L0 .",". . . . I2",". . . L1 L0","L1 I0 I0 L3 I3","I3 L3 I0 L3 L1","L3 . L2 I3 I2"]},
  // 36: 6x6, anahtarlı, en az 12 dokunuş, zorluk 29.2
  {"start":{"x":5,"y":1,"side":1},"end":{"x":0,"y":3,"side":3},"grid":["L1 L1 I2 L0 L0 L0","I0 L0 I1 L1 L3 L0","L1 I2 . L2 L0 L1","I1 I2 I2 I1 L0 I3","I3 L0 . I1 L3 L2",". . I3 I1 L3 L1"],"key":{"x":4,"y":0}},
  // 37: 5x6, en az 20 dokunuş, zorluk 32.9
  {"start":{"x":0,"y":2,"side":3},"end":{"x":4,"y":2,"side":1},"grid":[". L2 L3 I0 L2","L2 . I0 . I0","I0 L1 L2 L0 L1","L0 L3 L0 L0 .","I2 L1 L3 . .","L0 L0 . L0 ."]},
  // 38: 5x7, anahtarlı, en az 18 dokunuş, zorluk 35.9
  {"start":{"x":0,"y":5,"side":3},"end":{"x":4,"y":1,"side":1},"grid":["I1 . L2 L3 L1","I2 I3 L0 L2 L0","L2 I1 L2 I2 L3",". L2 I2 . I3","L2 L1 I2 I0 I0","L0 L3 L1 L2 I0","L0 L2 L0 I1 L3"],"key":{"x":2,"y":1}},
  // 39 veryhard: 6x7, en az 27 dokunuş, zorluk 55.7
  {"start":{"x":0,"y":5,"side":3},"end":{"x":5,"y":2,"side":1},"grid":["L2 I0 I1 L0 L1 L2","I2 L3 L1 L2 L2 I0","L0 L3 L2 I0 L0 L2","L1 I2 I3 I3 L1 .","L2 L1 L0 L0 I3 .","I2 L2 L3 I0 L3 I3","I0 L1 L2 L3 L3 L0"],"tag":"veryhard"},
  // 40: 5x5, en az 12 dokunuş, zorluk 24.1
  {"start":{"x":0,"y":1,"side":3},"end":{"x":4,"y":1,"side":1},"grid":["L0 L2 L0 L0 .","L3 I2 I3 L1 I0","L1 L0 L0 L0 L3","L0 I3 I0 L1 .","L0 L1 L3 L0 ."]},
  // 41: 5x6, en az 15 dokunuş, zorluk 30.7
  {"start":{"x":0,"y":3,"side":3},"end":{"x":4,"y":2,"side":1},"grid":["I0 L1 L1 I2 L1","L2 I1 I2 I3 L3","L1 I2 L0 . L2","L0 L1 L1 L1 L0","I3 L3 I1 L3 I1","L0 I0 I0 I2 L1"]},
  // 42: 6x7, anahtarlı, en az 20 dokunuş, zorluk 35.7
  {"start":{"x":5,"y":4,"side":1},"end":{"x":0,"y":0,"side":3},"grid":["L1 L1 I3 L0 . .","I3 I0 L2 I0 . .","L1 L1 L0 I2 L1 .",". L1 L0 I0 L2 L1",". . . L2 L3 L2","I2 L2 . I2 I3 .","I0 . L0 . I3 L0"],"key":{"x":2,"y":2}},
  // 43: 5x7, en az 21 dokunuş, zorluk 37.5
  {"start":{"x":0,"y":3,"side":3},"end":{"x":4,"y":1,"side":1},"grid":["L3 . L0 I0 L3","I1 I2 L1 . L1","L2 . L3 L2 I2","L1 L1 L3 L2 I1","L0 L2 . L2 L0","L2 L0 L0 L2 L1","L1 I3 L1 L3 ."]},
  // 44 hard: 6x8, en az 24 dokunuş, zorluk 52.4
  {"start":{"x":0,"y":0,"side":3},"end":{"x":5,"y":0,"side":1},"grid":["I2 I3 I3 I0 L1 L2","I3 I3 I3 . I1 I1","L2 I1 I0 I1 L2 I3","L2 I1 L3 L3 L2 I2","L3 . I3 L1 I3 I0","L0 I3 L2 I0 I0 L3",". I0 L3 L3 I0 I1","L0 . I0 . L2 L1"],"tag":"hard"},
  // 45: 5x7, anahtarlı, en az 14 dokunuş, zorluk 27.6
  {"start":{"x":4,"y":6,"side":1},"end":{"x":0,"y":4,"side":3},"grid":[". . L1 L3 I0",". . . I1 .","I2 L0 L2 I1 L2",". I0 I3 L1 .","I0 L1 I0 . .","L1 L3 L2 L0 L1","L1 I3 L0 L0 I0"],"key":{"x":0,"y":5}},
  // 46: 5x6, en az 19 dokunuş, zorluk 35.5
  {"start":{"x":0,"y":1,"side":3},"end":{"x":4,"y":0,"side":1},"grid":["L2 L2 L0 I1 I3","L0 I1 L0 L0 L2","L0 I3 L2 L3 L2","L3 L2 L1 L3 I2","L2 I2 L0 L0 I2","L3 . I2 L0 L3"]},
  // 47: 6x7, anahtarlı, en az 23 dokunuş, zorluk 39.5
  {"start":{"x":0,"y":0,"side":3},"end":{"x":5,"y":2,"side":1},"grid":["L1 L0 L2 . . .","L3 L0 L3 I2 L1 I3","I2 L1 L1 I2 L0 L3",". I0 I3 L3 L2 I1",". . L3 L3 L2 L2","L1 . . . . L0","I3 . . L0 . I0"],"key":{"x":1,"y":0}},
  // 48: 6x6, en az 25 dokunuş, zorluk 43.2
  {"start":{"x":5,"y":3,"side":1},"end":{"x":0,"y":2,"side":3},"grid":["L1 L3 L3 L0 L1 I0","I2 L1 . L3 . I3","L3 . I0 L3 L3 I0","I0 L2 I1 I0 L3 L2","I1 L2 I3 L0 L1 L2","L0 I2 I0 L2 L3 I1"]},
  // 49 veryhard: 6x8, en az 30 dokunuş, zorluk 60.2
  {"start":{"x":0,"y":6,"side":3},"end":{"x":5,"y":0,"side":1},"grid":["I2 I2 L3 L2 I1 L3","I2 I2 L1 L0 L2 L1","L1 L2 I2 L1 L1 .","L2 I2 L1 I1 L2 I1","L0 . L0 L0 L2 L3","L2 L3 . L0 L1 L2","L1 L2 I2 I1 L2 I1","L3 L0 L3 L1 L1 ."],"tag":"veryhard"},
  // 50: 5x6, anahtarlı, en az 15 dokunuş, zorluk 28.9
  {"start":{"x":0,"y":4,"side":3},"end":{"x":4,"y":5,"side":1},"grid":["L2 L0 I1 L1 I0",". I3 L1 L3 L2",". . I3 . L3",". L0 I1 I1 L2","L3 L3 L3 L1 L1","L0 I1 L2 L2 I3"],"key":{"x":1,"y":3}},
];
