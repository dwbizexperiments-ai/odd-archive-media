window.GALLERY_ITEMS = [
  ['COUNTRY', () => K.set.countryside(), 'day', 0, 0, 1, {floor: false, cam: {p: [0, 120, 700], l: [-200, 20, -600]}}],
  ['MOUNTAINS', () => K.set.mountains(), 'day', 0, 0, 1, {floor: false, cam: {p: [10, 30, 900], l: [-40, 200, -800]}}],
  ['DESERT', () => K.set.desert(), 'golden', 0, 0, 1, {floor: false, cam: {p: [-200, 20, 60], l: [300, 10, 0]}}],
  ['LAUNCH', () => K.set.launch(), 'day', 0, 0, 1, {floor: false, cam: {p: [260, 60, 260], l: [0, 60, 0]}}],
  ['UNDERWATER', () => K.set.underwater(), 'underwater', 0, 0, 1, {floor: false, cam: {p: [0, -30, 45], l: [0, -34, 0], fog: false}}],
  ['GLOBE', () => { const g = K.set.globe(); g.userData.pin(40.7, -74); g.userData.pin(51.5, 0); g.userData.arc([40.7, -74], [51.5, 0]).userData.grow(1); return g; }, 'space', 0, 0, 1, {floor: false, cam: {p: [120, 150, 220], l: [0, 0, 0], fog: false}}],
];
