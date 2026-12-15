window.GALLERY_ITEMS = [
  ['OCEAN', () => K.set.ocean({coast: true}), 'day', 0, 0, 1, {floor: false, cam: {p: [0, 30, 300], l: [0, 0, -800]}}],
  ['PORT', () => K.set.port(), 'day', 0, 0, 1, {floor: false, cam: {p: [250, 120, 330], p2: [180, 110, 330], l: [-40, 0, -80]}}],
  ['AIRPORT', () => K.set.airport(), 'day', 0, 0, 1, {floor: false, cam: {p: [260, 70, -320], l: [0, 5, -560], fov: 45}}],
  ['RAILWAY', () => K.set.railway(), 'day', 0, 0, 1, {floor: false, cam: {p: [260, 30, 60], l: [-60, 4, 0]}}],
  ['HIGHWAY', () => K.set.highway(), 'day', 0, 0, 1, {floor: false, cam: {p: [380, 260, 380], l: [0, 0, 0]}}],
  ['CITY', () => K.set.city(), 'day', 0, 0, 1, {floor: false, cam: {p: [700, 400, 700], l: [0, 40, 0]}}],
  ['TOWN 1890', () => K.set.town19(), 'day', 0, 0, 1, {floor: false, cam: {p: [58, 2.2, -3], l: [0, 3, 0]}}],
  ['DAM VALLEY', () => K.set.damValley(), 'day', 0, 0, 1, {floor: false, cam: {p: [150, 90, 600], l: [0, 110, 0]}}],
];
window.GALLERY_ITEMS.push(['DAM ABOVE', () => K.set.damValley(), 'day', 0, 0, 1, {floor: false, cam: {p: [300, 420, -500], l: [0, 150, 0]}}], ['AIRPORT2', () => K.set.airport(), 'day', 0, 0, 1, {floor: false, cam: {p: [-300, 25, 90], l: [200, 0, -50]}}]);
