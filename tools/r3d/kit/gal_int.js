window.GALLERY_ITEMS = [
  ['VICTORIAN', () => K.set.interior({style: 'victorian'}), 'studio', 0, 0, 1, {floor: false, cam: {p: [4.5, 1.7, 4.5], l: [-1, 1.2, -3], fov: 55, fog: false}}],
  ['MODERN', () => K.set.interior({style: 'modern'}), 'day', 0, 0, 1, {floor: false, cam: {p: [4.5, 1.7, 4.5], l: [-1, 1.2, -3], fov: 55, fog: false}}],
  ['FACTORY', () => K.set.interior({style: 'factory'}), 'studio', 0, 0, 1, {floor: false, cam: {p: [26, 7, 19], l: [0, 3, -6], fov: 50, fog: false}}],
  ['STAGE', () => { const g = K.set.stage({plinth: 30}); const s = K.veh.submarine({internals: true}); s.scale.setScalar(0.4); s.position.y = 6; g.add(s); return g; }, 'blueprint', 0, 0, 1, {floor: false, cam: {p: [40, 25, 50], l: [0, 6, 0], fog: false}}],
];
