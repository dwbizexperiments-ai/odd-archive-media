// ---------- Tunguska set dressing: Siberian taiga ----------
const tgWorld = new THREE.Group(); S.add(tgWorld);
for (let i = 0; i < 16; i++) { const h = new THREE.Mesh(new THREE.SphereGeometry(80 + hash(i) * 90, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), M([0x3a4a32, 0x44543a, 0x34442e][i % 3], {flatShading: true})); h.scale.y = 0.28; const a = i / 16 * Math.PI * 2 + hash(i) * 0.2; h.position.set(Math.cos(a) * (330 + hash(i + 2) * 120), -3, Math.sin(a) * (330 + hash(i + 2) * 120)); tgWorld.add(h); }
// far forest belt of instanced pines on hills
const NF2 = 1600; const farT = new THREE.InstancedMesh(new THREE.ConeGeometry(2.2, 9, 6).translate(0, 4.5, 0), M(0x2a4226, {flatShading: true}), NF2); tgWorld.add(farT);
{ const m = new THREE.Matrix4(); for (let i = 0; i < NF2; i++) { const a = hash(i * 1.3) * Math.PI * 2, r = 165 + hash(i * 2.1) * 260; const s = 0.8 + hash(i + 4) * 0.6; m.compose(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r), new THREE.Quaternion(), new THREE.Vector3(s, s, s)); farT.setMatrixAt(i, m); } farT.instanceMatrix.needsUpdate = true; }
// river bends
const rPts = []; for (let i = 0; i <= 40; i++) { const x = -500 + i * 25; rPts.push(new THREE.Vector3(x, 0.08, 90 + Math.sin(i * 0.4) * 40)); }
const riverC = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rPts), 120, 5, 6), M(0x6a8aa0, {roughness: 0.15, metalness: 0.3})); riverC.scale.y = 0.05; tgWorld.add(riverC); river.visible = false;
// morning mist banks
const mist = makeClouds(26, 600, 4, 0xf2e2d0, 45, 0.45, 4); tgWorld.add(mist);
const tgClouds = makeClouds(14, 800, 160, 0xf2d8c0, 70, 0.6, 8); tgWorld.add(tgClouds);
const tgBirds = makeBirds(7, 30, 30, 5); tgWorld.add(tgBirds);
// trading post settlement
const settle = new THREE.Group(); post.add(settle);
for (let i = 0; i < 5; i++) { const c = makeCottage(5 + hash(i) * 2, 4, 2.8, '#6a4a30', 0x3a2a1e, 0.4, i + 60); c.position.set(-14 + i * 7, 0, -10 - (i % 2) * 4); c.rotation.y = (hash(i) - .5) * 0.5; settle.add(c); }
const fenceT = makeFence(18, 1.4, 0x5a4030); fenceT.position.set(-12, 0, -4); settle.add(fenceT);
for (let i = 0; i < 14; i++) { const p = makePine(1.6 + hash(i) * 0.8); p.position.set(-30 + hash(i + 3) * 60, 0, -22 - hash(i + 5) * 18); settle.add(p); }
const woodpile = new THREE.Group(); settle.add(woodpile); for (let i = 0; i < 12; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 1.8, 8).rotateZ(Math.PI / 2), M(0x8a6a4a)); l.position.set(-6.5 + (i % 4) * 0.05, 0.25 + Math.floor(i / 4) * 0.38, 3 + (i % 4) * 0.42); woodpile.add(l); }
const chimSmoke = makeClouds(6, 2, 6, 0xcfc6bc, 2, 0.5, 21); chimSmoke.position.set(2.4, 0, 0); settle.add(chimSmoke);
const reindeer = new THREE.Group(); settle.add(reindeer); for (let i = 0; i < 3; i++) { const r = new THREE.Group(); const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.4, 1.1, 3, 8), M(0x6a5a48)); b.rotation.z = Math.PI / 2; b.position.y = 1.2; r.add(b);
  const h = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.35, 0.3), M(0x6a5a48)); h.position.set(0.95, 1.65, 0); r.add(h); for (const z of [0.12, -0.12]) { const an = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.7, 4), M(0xd8c8a8)); an.position.set(0.85, 2.1, z); an.rotation.z = 0.4; r.add(an); }
  for (const x of [-0.4, 0.4]) for (const z of [0.15, -0.15]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1, 6), M(0x4a3a2a)); l.position.set(x, 0.5, z); r.add(l); } r.position.set(8 + i * 2.2, 0, 6 + i * 0.8); r.rotation.y = -0.4 + i * 0.3; reindeer.add(r); }
// Kulik's expedition camp
const camp = new THREE.Group(); kulik.add(camp);
const tent = new THREE.Mesh(new THREE.ConeGeometry(1.8, 2.4, 4), M(0xc8b890)); tent.rotation.y = Math.PI / 4; tent.position.set(4, 1.2, -3); camp.add(tent);
const fireC = new THREE.Sprite(new THREE.SpriteMaterial({map: dotTex, color: 0xff9a3a, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending})); fireC.scale.set(1.6, 1.6, 1); fireC.position.set(2, 0.5, -0.5); camp.add(fireC);
for (let i = 0; i < 2; i++) { const h = new THREE.Group(); const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.35, 0.9, 3, 8), M(0x4a4a3a)); b.position.y = 0.8; h.add(b); const hd = new THREE.Mesh(new THREE.SphereGeometry(0.27, 10, 8), M(0xd9b08c)); hd.position.y = 1.7; h.add(hd); h.position.set(-2.5 - i * 1.6, 0, 1 + i); camp.add(h); }
const horse = makeCart(true); horse.children.forEach((c, i) => { if (i < 6) c.visible = false; }); horse.position.set(-6, 0, -2); camp.add(horse);
const _envTg = env; env = function (mode) { _envTg(mode); tgWorld.visible = mode === 'land'; river.visible = false; };
(window.preHooks = window.preHooks || []).push(t => { mist.position.x = t * 1.2; tgClouds.position.x = t * 2; flapBirds(tgBirds, t, 3); chimSmoke.children.forEach((c, i) => c.position.set(2.4 + i * 0.4, 6 + i * 0.9 + Math.sin(t + i) * 0.2, 0)); fireC.scale.setScalar(1.6 + Math.sin(t * 9) * 0.2); });
