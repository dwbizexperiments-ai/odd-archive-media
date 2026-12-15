// ---------- Fresnel set dressing ----------
const fx_world = new THREE.Group(); S.add(fx_world);
const islet = new THREE.Mesh(new THREE.CylinderGeometry(13, 16, 4, 14, 2), M(0x2a3034, {flatShading: true, roughness: 1})); { const p = islet.geometry.attributes.position; for (let i = 0; i < p.count; i++) { p.setX(i, p.getX(i) * (1 + 0.12 * Math.sin(i * 1.7))); p.setZ(i, p.getZ(i) * (1 + 0.12 * Math.cos(i * 2.3))); } islet.geometry.computeVertexNormals(); }
islet.position.set(-3, -1.6, 2); fx_world.add(islet);
const keeper = makeCottage(7, 5, 3.2, '#d9d2c2', 0x5a2a22, 0.9, 4); keeper.position.set(-8.5, 0.4, 5); keeper.rotation.y = 0.5; fx_world.add(keeper);
const shed = makeCottage(3.5, 3, 2.2, '#c9c2b2', 0x3a2a22, 0.5, 9); shed.position.set(5, 0.4, -5); shed.rotation.y = -0.4; fx_world.add(shed);
const fence1 = makeFence(14, 1.3, 0xd8d2c4); fence1.position.set(-14, 0.4, 11); fence1.rotation.y = 0.15; fx_world.add(fence1);
const path1 = new THREE.Mesh(new THREE.PlaneGeometry(2, 12).rotateX(-Math.PI / 2), M(0x6a6258)); path1.position.set(-3, 0.45, 6); path1.rotation.y = 0.6; fx_world.add(path1);
for (let i = 0; i < 4; i++) { const b = makeBush(1.1, 0x2f4a2a, i * 3); b.position.set(-12 + i * 5, 0.4, -6 + (i % 2) * 2); fx_world.add(b); }
const lamp1 = makeLampPost(); lamp1.position.set(-5, 0.4, 9); fx_world.add(lamp1);
const coast = makeCoast(170, 360, 9, 0x161c22, 1.3); coast.position.set(-40, 0, -20); fx_world.add(coast);
const village = makeLights(70, -150, -90, 120, 30, 20, 0xffc870, 1.6, 2); fx_world.add(village);
const village2 = makeLights(40, 120, -140, 90, 30, 18, 0xffc870, 1.4, 7); fx_world.add(village2);
const moon = makeMoon(4.5); moon.position.set(-120, 120, -260); fx_world.add(moon);
const clouds = makeClouds(14, 520, 70, 0x3a4a6a, 70, 0.55, 3); clouds.position.z = -150; fx_world.add(clouds);
const boatA = makeSailboat(1.6); boatA.position.set(-40, 0, 45); boatA.rotation.y = 0.4; fx_world.add(boatA);
const boatB = makeSailboat(1.2, 0x3a2a20); boatB.position.set(70, 0, -40); boatB.rotation.y = -1.2; fx_world.add(boatB);
const steamer = makeSteamer(1.6); steamer.position.set(90, 0, 70); steamer.rotation.y = 2.6; fx_world.add(steamer);
for (const b of [boatA, boatB]) { const l = new THREE.Sprite(new THREE.SpriteMaterial({map: dotTex, color: 0x66ff88, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false})); l.scale.set(1.2, 1.2, 1); l.position.set(0, 6.6, 0); b.add(l); }
// sea spray around islet
const NSP = 260; const spray = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(NSP * 3), 3)), new THREE.PointsMaterial({map: dotTex, color: 0xdfe8ff, size: 0.45, transparent: true, opacity: 0.6, depthWrite: false})); fx_world.add(spray);
function sprayAt(t) { const p = spray.geometry.attributes.position.array; for (let i = 0; i < NSP; i++) { const a = hash(i) * Math.PI * 2, ph = (t * 0.6 + hash(i + 4)) % 1; const r = 15.5 + hash(i + 9) * 2;
  p[i * 3] = -3 + Math.cos(a) * r; p[i * 3 + 1] = Math.sin(ph * Math.PI) * (1.5 + hash(i + 2) * 2.5) - 0.3; p[i * 3 + 2] = 2 + Math.sin(a) * r; } spray.geometry.attributes.position.needsUpdate = true; }
// lantern room around the beehive
const room = new THREE.Group(); hive.add(room); const rm = M(0x1f2a24, {metalness: 0.6, roughness: 0.4});
const floor = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.2, 0.3, 32), M(0x3a3a36, {metalness: 0.3})); floor.position.y = -6.6; room.add(floor);
for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; const mul = new THREE.Mesh(new THREE.BoxGeometry(0.18, 9.5, 0.18), rm); mul.position.set(Math.cos(a) * 4.6, -1.9, Math.sin(a) * 4.6); room.add(mul);
  const dg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 11, 0.06), rm); dg.position.copy(mul.position); dg.position.x += Math.cos(a + 0.26) * 0.6; dg.rotation.set(0, -a, 0.42); room.add(dg); }
for (const y of [-6.4, -4.2, 2.8]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.12, 6, 48).rotateX(Math.PI / 2), rm); ring.position.y = y; room.add(ring); }
const glazing = new THREE.Mesh(new THREE.CylinderGeometry(4.55, 4.55, 7, 32, 1, true), new THREE.MeshStandardMaterial({color: 0x9fd8e8, transparent: true, opacity: 0.08, side: 2, depthWrite: false})); glazing.position.y = -0.8; room.add(glazing);
const lowWall = new THREE.Mesh(new THREE.CylinderGeometry(4.7, 4.7, 2.2, 32, 1, true), M(0xd8d2c4, {side: 2})); lowWall.position.y = -5.4; room.add(lowWall);
const roofCone = new THREE.Mesh(new THREE.ConeGeometry(5.2, 2.6, 32, 1, true), M(0x1b2126, {side: 2, metalness: 0.5})); roofCone.position.y = 4.2; room.add(roofCone);
const outsideSea = makeLights(30, 0, -60, 200, 10, -8, 0xffc870, 1.2, 12); room.add(outsideSea);
const keeperMan = new THREE.Group(); { const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.4, 1.2, 3, 8), M(0x1c2a44)); b.position.y = 0.9; keeperMan.add(b); const h = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), M(0xd9b08c)); h.position.y = 2.0; keeperMan.add(h); const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.18, 10), M(0x111111)); cap.position.y = 2.28; keeperMan.add(cap); }
keeperMan.position.set(3.4, -6.45, 1.8); keeperMan.rotation.y = -2.2; room.add(keeperMan);
// wrap env: night scenes get the coastline world, hive scenes get the lantern room
const _envF = env;
env = function (mode) { _envF(mode); const night = mode === 'night'; fx_world.visible = night; room.visible = true; if (night) { sprayAt(window._tt || 0); } };
(window.preHooks = window.preHooks || []).push(t => { window._tt = t; clouds.position.x = t * 1.5; boatA.position.x = -40 + t * 0.4; steamer.position.x = 90 - t * 0.3; steamer.userData.smoke.children.forEach((c, i) => c.position.y = 5.5 + i * 0.5 + Math.sin(t + i) * 0.2); sprayAt(t); });
