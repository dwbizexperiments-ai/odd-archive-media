// ---------- stork set dressing: north German countryside ----------
const sk_world = new THREE.Group(); S.add(sk_world);
const roofs = [0xa0402a, 0x8a3422, 0xb5543a, 0x6a2a20];
for (let i = 0; i < 18; i++) { const a = -0.6 + i * 0.22 + hash(i) * 0.1, r = 28 + hash(i + 5) * 26; const c = makeCottage(5 + hash(i) * 3, 4.5, 3 + hash(i + 2) * 1.5, ['#e8e0cc', '#d8cdb4', '#efe6d6'][i % 3], roofs[i % 4], 0.15, i * 3);
  c.position.set(Math.cos(a) * r, -0.3, -Math.sin(a) * r - 10); c.rotation.y = a + Math.PI / 2 + (hash(i + 8) - .5) * 0.6; sk_world.add(c); }
const church = makeSteeple(26, 0xb8a890); church.position.set(-10, -0.3, -55); sk_world.add(church);
const church2 = makeSteeple(20, 0xa89880); church2.position.set(70, -0.3, -110); sk_world.add(church2);
// windmill
const mill = new THREE.Group(); sk_world.add(mill); { const tw = new THREE.Mesh(new THREE.CylinderGeometry(2, 3, 10, 12), M(0xd8cdb4)); tw.position.y = 5; mill.add(tw); const cap = new THREE.Mesh(new THREE.ConeGeometry(2.6, 3, 12), M(0x5a3a2a)); cap.position.y = 11.4; mill.add(cap);
  const hub = new THREE.Group(); hub.position.set(0, 10.5, 2.4); mill.add(hub); for (let k = 0; k < 4; k++) { const bl = new THREE.Mesh(new THREE.BoxGeometry(0.5, 8, 0.1), M(0xe8e0cc)); bl.geometry.translate(0, 4.2, 0); bl.rotation.z = k * Math.PI / 2; hub.add(bl); } mill.userData.hub = hub; }
mill.position.set(40, -0.3, -45); mill.rotation.y = -0.6;
// fields: striped crop patches
const fieldCols = [0xc9b25a, 0x7a9a44, 0x9ab04e, 0xb89a48, 0x5f8a3e];
for (let i = 0; i < 26; i++) { const w = 18 + hash(i) * 22, d = 14 + hash(i + 1) * 18; const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), M(fieldCols[i % 5]));
  const a = hash(i * 2.3) * Math.PI * 2, r = 70 + hash(i * 3.1) * 120; f.position.set(Math.cos(a) * r, 0.35 + i * 0.01, Math.sin(a) * r); f.rotation.y = hash(i + 4) * 3; sk_world.add(f); }
// hedgerows
for (let i = 0; i < 30; i++) { const b = makeBush(1.4, 0x3f6a2e, i); const a = hash(i * 5.1) * Math.PI * 2, r = 60 + hash(i * 1.9) * 80; b.position.set(Math.cos(a) * r, -0.3, Math.sin(a) * r); sk_world.add(b); }
// river
const river = new THREE.Mesh(new THREE.PlaneGeometry(600, 7).rotateX(-Math.PI / 2), M(0x4a7f9a, {roughness: 0.2, metalness: 0.2})); river.position.set(0, 0.45, 40); river.rotation.y = 0.25; sk_world.add(river);
// distant hills
for (let i = 0; i < 9; i++) { const h = new THREE.Mesh(new THREE.SphereGeometry(60 + hash(i) * 40, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), M(0x6f8f58, {flatShading: true})); h.scale.y = 0.25; const a = i / 9 * Math.PI * 2; h.position.set(Math.cos(a) * 280, -2, Math.sin(a) * 280); sk_world.add(h); }
// road + cart
const road = new THREE.Mesh(new THREE.PlaneGeometry(400, 4).rotateX(-Math.PI / 2), M(0xa08a6a)); road.position.set(0, 0.4, 14); road.rotation.y = -0.1; sk_world.add(road);
const cart = makeCart(true); cart.position.set(-20, -0.3, 14); sk_world.add(cart);
const fenceS = makeFence(20, 1.4); fenceS.position.set(-14, -0.3, 9); sk_world.add(fenceS);
const skClouds = makeClouds(18, 600, 60, 0xffffff, 40, 0.85, 7); sk_world.add(skClouds);
const skBirds = makeBirds(12, 40, 20, 3); sk_world.add(skBirds);
const sheep = new THREE.Group(); sk_world.add(sheep); for (let i = 0; i < 12; i++) { const s = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(0.7, 10, 8), M(0xf0ece2)); b.scale.set(1.3, 0.9, 0.9); b.position.y = 0.8; s.add(b); const h = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 6), M(0x2a2a2a)); h.position.set(0.95, 0.95, 0); s.add(h);
  s.position.set(20 + hash(i) * 14, -0.3, 22 + hash(i + 3) * 10); s.rotation.y = hash(i + 6) * 6; sheep.add(s); }
const _envS = env; env = function (mode) { _envS(mode); sk_world.visible = mode === 'land'; };
(window.preHooks = window.preHooks || []).push(t => { mill.userData.hub.rotation.z = t * 0.6; skClouds.position.x = t * 2; flapBirds(skBirds, t, -2); cart.position.x = -20 + t * 0.6; });
