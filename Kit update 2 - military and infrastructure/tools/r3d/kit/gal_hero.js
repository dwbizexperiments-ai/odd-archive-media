window.GALLERY_ITEMS = [
  ['X', () => new THREE.Group(), 'day', 0, 0, 1],
  ['', () => K.set.port({env: 'golden'}), 'golden', 0, 0, 1, {floor: false, cam: {p: [150, 40, 420], l: [-60, 25, 20], fov: 50}}],
  ['', () => K.set.highway(), 'golden', 0, 0, 1, {floor: false, cam: {p: [300, 220, 300], l: [0, 0, 0], fov: 50}}],
  ['', () => K.set.fortress(), 'golden', 0, 0, 1, {floor: false, cam: {p: [200, 120, 40], l: [0, 5, -300], fov: 50}}],
  ['', () => { const g = K.set.airbase(); g.userData.takeoff(0.55); return g; }, 'golden', 0, 0, 1, {floor: false, cam: {p: [800, 60, 90], l: [1050, 75, 0], fov: 45}}],
];
