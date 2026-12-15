const TITLE = {top: 'GERMANY · 1822', big: 'The Arrow Stork'};
const stork = makeStork(true); S.add(stork);
const flock = new THREE.Group(); S.add(flock); const flockB = [];
for (let i = 0; i < 9; i++) { const b = makeStork(false); b.scale.setScalar(0.5); b.userData.off = [hash(i) * 14 - 7, hash(i + 4) * 4, hash(i + 9) * 10 - 5, hash(i + 2) * 6]; flock.add(b); flockB.push(b); }
const redstart = makeSmallBird(0x6f7378, 0xd9642a, 0xd9642a); const robin = makeSmallBird(0x7a5a3c, 0xe0612a, 0x6b4c33); S.add(redstart, robin);
const swallows = []; for (let i = 0; i < 7; i++) { const b = makeSmallBird(0x1d2a55, 0xc9a07a, 0x1d2a55); b.scale.setScalar(0.55); S.add(b); swallows.push(b); }
// lake cutaway
const lake = new THREE.Group(); S.add(lake);
const water = new THREE.Mesh(new THREE.BoxGeometry(16, 5, 6), new THREE.MeshStandardMaterial({color: 0x2a7fb0, transparent: true, opacity: 0.45, depthWrite: false})); water.position.y = -2.5; lake.add(water);
const mud = new THREE.Mesh(new THREE.BoxGeometry(16, 2, 6), new THREE.MeshStandardMaterial({color: 0x4a3a2a, roughness: 1})); mud.position.y = -6; lake.add(mud);
const ice = new THREE.Mesh(new THREE.BoxGeometry(16, 0.4, 6), new THREE.MeshStandardMaterial({color: 0xe8f6ff, transparent: true, opacity: 0.8})); ice.position.y = 0.2; lake.add(ice);
const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(16, 7.4, 6)), new THREE.LineBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.5})); edges.position.y = -3.3; lake.add(edges);
const net = new THREE.Mesh(new THREE.SphereGeometry(1.4, 12, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshBasicMaterial({color: 0xd8c9a0, wireframe: true})); lake.add(net);
const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 7, 8), new THREE.MeshStandardMaterial({color: 0x7a5a3a})); lake.add(pole);
// moon
const moon = new THREE.Mesh(new THREE.IcosahedronGeometry(4, 5), new THREE.MeshStandardMaterial({color: 0xbdbdbd, roughness: 1, flatShading: true})); S.add(moon);
{ const p = moon.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(p, i); const n = 1 + 0.03 * Math.sin(v.x * 3.1) * Math.sin(v.y * 2.7) * Math.sin(v.z * 3.3); v.multiplyScalar(n); p.setXYZ(i, v.x, v.y, v.z); } moon.geometry.computeVertexNormals(); }
const NST = 400; const starG = new THREE.BufferGeometry(); const spa = new Float32Array(NST * 3); for (let i = 0; i < NST; i++) { const v = new THREE.Vector3(hash(i) - .5, hash(i + 1) - .5, hash(i + 2) - .5).normalize().multiplyScalar(150); spa.set([v.x, v.y, v.z], i * 3); }
starG.setAttribute('position', new THREE.BufferAttribute(spa, 3)); const stars = new THREE.Points(starG, new THREE.PointsMaterial({map: dotTex, size: 1.2, transparent: true, depthWrite: false, color: 0xffffff})); S.add(stars);
// manor
const manor = new THREE.Group(); S.add(manor);
{ const brick = new THREE.MeshStandardMaterial({color: 0xb5553c, roughness: 0.9}), roof = new THREE.MeshStandardMaterial({color: 0x3b3f44, roughness: 0.8}), win = new THREE.MeshStandardMaterial({color: 0xf2e6c8, emissive: 0x222018});
  const main = new THREE.Mesh(new THREE.BoxGeometry(14, 5, 5), brick); main.position.y = 2.5; manor.add(main);
  const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 3.6, 2.6, 4, 1), roof); r.rotation.y = Math.PI / 4; r.scale.set(2.8, 1, 1); r.position.y = 6.3; manor.add(r);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) { const w = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.3, 0.1), win); w.position.set(-5.5 + i * 2.2, 1.6 + j * 2.1, 2.52); manor.add(w); } }
manor.position.set(-6, -0.3, -22);
// museum
const museum = new THREE.Group(); S.add(museum);
{ const plinth = new THREE.Mesh(new THREE.BoxGeometry(4, 2, 4), new THREE.MeshStandardMaterial({color: 0xeeeeee, roughness: 0.6})); plinth.position.y = -3.5; museum.add(plinth);
  const glass = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(4.2, 6.5, 4.2)), new THREE.LineBasicMaterial({color: 0xcfe9ff, transparent: true, opacity: 0.6})); glass.position.y = 0.75; museum.add(glass);
  const glassM = new THREE.Mesh(new THREE.BoxGeometry(4.2, 6.5, 4.2), new THREE.MeshBasicMaterial({color: 0xcfe9ff, transparent: true, opacity: 0.06, depthWrite: false})); glassM.position.y = 0.75; museum.add(glassM);
  const spot = new THREE.Sprite(new THREE.SpriteMaterial({map: dotTex, color: 0xfff1d0, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending})); spot.scale.set(14, 14, 1); spot.position.y = 1; museum.add(spot); }
const museumTex = gradTex([[0, '#1a1714'], [1, '#070605']]);
// 25 arrow storks
const crowd = new THREE.Group(); S.add(crowd); const crowdB = [];
for (let i = 0; i < 25; i++) { const b = makeStork(true); b.scale.setScalar(0.32); b.position.set((i % 5) * 2.2 - 4.4, Math.floor(i / 5) * -2.6 + 5, 0); b.fold(); crowd.add(b); crowdB.push(b); }

const KLUTZ = llv(53.97, 11.17, 5), CAFR = llv(2, 20, 5);
const pinK = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), new THREE.MeshBasicMaterial({color: 0xffc42e})); pinK.position.copy(KLUTZ); globePins.add(pinK);
const pinA = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), new THREE.MeshBasicMaterial({color: 0xffc42e})); pinA.position.copy(CAFR); globePins.add(pinA);
const mini = makeStork(true); mini.scale.setScalar(0.12); globe.add(mini);

function env(mode) { worldReset(); if (mode === 'land') landEnv(); else baseEnv(mode);
  [stork, flock, redstart, robin, lake, moon, stars, manor, museum, crowd, mini].forEach(o => o.visible = false); swallows.forEach(s => s.visible = false); }
function hideAll() {}
function placeStorkFly(t, x, y, z, yaw = 0) { stork.visible = true; stork.position.set(x, y, z); stork.rotation.set(0, yaw, -0.05); stork.flap(t); stork.userData.legs.rotation.z = -1.35; stork.userData.legs.position.set(-0.5, -0.2, 0); }
function placeStorkStand(x, y, z, yaw = 0) { stork.visible = true; stork.position.set(x, y, z); stork.rotation.set(0, yaw, 0); stork.fold(); stork.userData.legs.rotation.z = 0; stork.userData.legs.position.set(0, 0, 0); }
function globeView(lat, lon, dist, fov = 36) { env('space'); globe.visible = true; S.background = spaceTex; stars.visible = true; const p = llv(lat, lon, dist); look(p.x, p.y, p.z, 0, 0, 0, fov); }
function baseEnvSpace() {}

const shots = [
  // 0 hook: stork with spear flying toward camera over countryside
  (u, D, t) => { env('land'); placeStorkFly(t, 0, 9 + Math.sin(t * 1.5) * 0.2, 0, 0.35); orb(1.2, 9.8, 0, lerp(10, 8.5, u), 55 + u * 15, 8, 40); return {}; },
  // 1 mystery: stork flying over landscape, wide
  (u, D, t) => { env('land'); placeStorkFly(t, u * 6, 10, 0, 0); orb(u * 6, 10, 0, 16, 120 - u * 20, 12, 40); return {}; },
  // 2 flock vanishing into haze
  (u, D, t) => { env('land'); flock.visible = true; flockB.forEach((b, i) => { const o = b.userData.off; b.position.set(o[0] - u * 25 - o[3], 12 + o[1], o[2]); b.rotation.set(0, Math.PI, 0); b.flap(t + o[3]); });
    S.fog = new THREE.Fog(0xdde9f0, 10, lerp(80, 30, u)); look(10, 8, 18, -6 - u * 10, 12, 0, 40); return {tag: 'EVERY AUTUMN'}; },
  // 3 Aristotle: redstart
  (u, D, t) => { env('xray'); redstart.visible = true; redstart.position.set(0, 0, 0); redstart.rotation.y = -0.4 + Math.sin(t) * 0.1; look(0, 0.9, 6.5, 0, 0.1, 0, 40); return {tag: 'ARISTOTLE · 4TH CENTURY BC', pins: u > 0.4 ? [{text: 'REDSTART', pos: new THREE.Vector3(0, 0.75, 0)}] : []}; },
  // 4 redstart -> robin morph
  (u, D, t) => { env('xray'); const m = sm((u - 0.2) / 0.5); redstart.visible = m < 1; robin.visible = m > 0; redstart.scale.setScalar(1 - m); robin.scale.setScalar(m); robin.rotation.y = redstart.rotation.y = -0.4 + u * 0.6;
    look(0, 0.9, 6.5, 0, 0.1, 0, 40); return {pins: [{text: m < 0.5 ? 'REDSTART' : 'ROBIN', pos: new THREE.Vector3(0, 0.75, 0)}]}; },
  // 5 swallows dive into lake mud
  (u, D, t) => { env('xray'); lake.visible = true; net.visible = pole.visible = false; ice.visible = false;
    swallows.forEach((b, i) => { b.visible = true; const ph = clamp(u * 1.4 - i * 0.07); const x = -6 + i * 2; b.position.set(x, lerp(4, -5.6, ease(ph)), (hash(i) - .5) * 3); b.rotation.set(0, 0, ph < 1 ? -1.2 : 0); });
    hemi.intensity = 1.4; look(3, 3, 19, 0, -3, 0, 40); return {tag: 'SLEEPING IN THE MUD?', pins: u > 0.6 ? [{text: 'MUD', pos: new THREE.Vector3(6.5, -5.2, 3)}] : []}; },
  // 6 netting from under the ice
  (u, D, t) => { env('xray'); lake.visible = true; ice.visible = true; net.visible = pole.visible = true; const ny = lerp(-5.2, -0.5, sm((u - 0.2) / 0.7)); net.position.set(1, ny, 0); pole.position.set(1, ny + 3.6, 0);
    swallows.forEach((b, i) => { b.visible = true; const inNet = i < 3; b.position.set(inNet ? 0.6 + i * 0.4 : -6 + i * 2, inNet ? ny - 0.6 : -5.6, inNet ? 0 : (hash(i) - .5) * 3); b.rotation.set(0, 0, 0); });
    hemi.intensity = 1.4; look(4, 3, 16, 0, -2.5, 0, 40); return {tag: '1555 · SWEDEN'}; },
  // 7 moon
  (u, D, t) => { env('xray'); S.background = spaceTex; grid.visible = false; stars.visible = true; moon.visible = true; moon.position.set(0, 4, -10); moon.rotation.y = t * 0.05;
    swallows.forEach((b, i) => { b.visible = true; const ph = (u * 0.8 + i * 0.05); b.position.set(lerp(-5 + i * 0.6, -1, ph), lerp(-8 + i * 0.3, 2, ph), lerp(6, -6, ph)); b.rotation.set(0, 0.6, 0.6); b.scale.setScalar(0.4); });
    look(3, -2, 14, 0, 1, -4, 42); return {tag: '1684 · ENGLAND', pins: u > 0.4 ? [{text: 'WINTER HOME?', pos: new THREE.Vector3(0, 8.2, -10)}] : []}; },
  // 8 estate May 1822
  (u, D, t) => { env('land'); manor.visible = true; placeStorkStand(2, 1.9, 0, -0.5); orb(2, 2.5, -4, lerp(18, 15, u), 70, 6, 40); return {tag: 'MAY 1822 · BALTIC COAST'}; },
  // 9 spear close-up
  (u, D, t) => { env('land'); manor.visible = true; placeStorkStand(2, 1.9, 0, -0.5); stork.userData.body.updateMatrixWorld(); orb(3.4, 3.6, 0.5, lerp(5.5, 4.5, u), 75, 5, 40);
    return {stat: u > 0.25 ? {big: '75 CM', sub: 'SPEAR THROUGH THE NECK', t0: 0.25 * D, tt: t} : null}; },
  // 10 globe: central Africa
  (u, D, t) => { const lat = lerp(30, 8, sm(u)), lon = lerp(15, 18, sm(u)); globeView(lat, lon, 15); globe.rotation.y = 0; setArc(CAFR, CAFR, 0);
    return {tag: 'NOT EUROPEAN', pins: u > 0.35 ? [{text: 'CENTRAL AFRICA', pos: wpos(pinA)}] : []}; },
  // 11 flight arc home
  (u, D, t) => { globeView(lerp(10, 32, sm(u)), lerp(18, 14, u), 14.5); const p = setArc(CAFR, KLUTZ, ease(u * 1.15), 1.0); mini.visible = true; mini.position.copy(p); mini.lookAt(0, 0, 0); mini.rotateX(Math.PI / 2); mini.flap(t);
    return {stat: u > 0.3 ? {big: '1000s of KM', sub: 'WITH A SPEAR IN ITS NECK', t0: 0.3 * D, tt: t} : null, pins: [{text: 'GERMANY', pos: wpos(pinK)}]}; },
  // 12 proof: flock on arc
  (u, D, t) => { globeView(28, 15, lerp(17, 15, u)); setArc(KLUTZ, CAFR, 1, 1.0); globe.rotation.y = 0; return {tag: 'BIRDS MIGRATE', pins: [{text: 'SUMMER', pos: wpos(pinK)}, {text: 'WINTER', pos: wpos(pinA)}]}; },
  // 13 museum
  (u, D, t) => { env('xray'); grid.visible = false; S.background = museumTex; museum.visible = true; placeStorkStand(0, -0.1, 0, t * 0.15); orb(0, 0.5, 0, lerp(13, 11, u), 60, 8, 40); return {tag: 'UNIVERSITY OF ROSTOCK'}; },
  // 14 ~25 arrow storks
  (u, D, t) => { env('xray'); crowd.visible = true; crowdB.forEach((b, i) => { b.visible = u > i / 25 * 0.7; }); look(0, 0, 21, 0, -0.2, 0, 40); return {stat: {big: '~25', sub: 'ARROW STORKS FOUND', t0: 0, tt: t}}; },
  // 15 outro
  (u, D, t) => { env('land'); placeStorkFly(t, -u * 6, 10, 0, Math.PI); orb(-u * 6, 10, 0, 14, 30, 10, 40); return {}; },
];
function resetScene(t) { stork.userData.legs.rotation.z = 0; stork.userData.legs.position.set(0, 0, 0); robin.scale.setScalar(1); redstart.scale.setScalar(1); swallows.forEach(b => b.scale.setScalar(0.9)); }
