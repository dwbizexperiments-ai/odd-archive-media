// ---------- Chicago 1860 set dressing ----------
function plankWalk(len, wdt = 2.2) { const g = new THREE.Group(); const m = M(0x8a6a42); for (let i = 0; i < len / 0.6; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.12, wdt), m); p.position.set(-len / 2 + i * 0.6, 0.35, 0); g.add(p); } return g; }
function streetKit(len, z0, seed = 0, carts = 2, lamps = true) { const g = new THREE.Group(); const w = plankWalk(len); w.position.z = z0; g.add(w);
  if (lamps) for (let x = -len / 2 + 3; x < len / 2; x += 9) { const l = makeLampPost(false); l.position.set(x, 0.3, z0 + 1.3); g.add(l); }
  const poles = makePoleLine(Math.max(2, Math.round(len / 12)), -len / 2 + 2, z0 + 2.2, 12, 8); g.add(poles);
  for (let i = 0; i < carts; i++) { const c = makeCart(true); c.position.set(-len / 2 + 6 + hash(i + seed) * (len - 12), 0, z0 + 5 + (i % 2) * 2.5); c.rotation.y = i % 2 ? Math.PI : 0; c.userData.v = (i % 2 ? -1 : 1) * (0.6 + hash(i + seed + 3) * 0.5); c.userData.x0 = c.position.x; g.add(c); g.userData.carts = (g.userData.carts || []).concat([c]); }
  for (let i = 0; i < 8; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.8, 10), M(0x6a4a2a)); b.position.set(-len / 2 + 2 + hash(i * 3 + seed) * (len - 4), 0.8, z0 - 0.5); g.add(b); }
  for (let i = 0; i < 10; i++) { const p = makePerson(i + seed); p.position.set(-len / 2 + hash(i * 7 + seed) * len, 0.4, z0 + (hash(i + seed) - .5) * 1.6); p.rotation.y = hash(i + 2) > 0.5 ? Math.PI / 2 : -Math.PI / 2; p.userData.v = (p.rotation.y > 0 ? 1 : -1) * 0.7; p.userData.x0 = p.position.x; p.userData.walk = true; g.add(p); }
  return g; }
function backRow(n, x0, z, seed = 0, step = 6.4) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const b = makeBuilding(2 + Math.floor(hash(i + seed) * 3), 6, 8, bcols[(i + seed) % 5], true, hash(i + seed) > 0.4); b.position.set(x0 + i * step, 0, z); g.add(b); } return g; }
const chSet = new THREE.Group(); S.add(chSet);
// Lake Street block: street in front, back row behind, steeples
const blkKit = streetKit(80, 6.4, 1, 3); block.add(blkKit);
const blkBack = backRow(12, -38, -18, 4); block.add(blkBack);
const st1 = makeSteeple(30, 0x9a8a7a); st1.position.set(-30, 0, -45); block.add(st1); const st2 = makeSteeple(24, 0x8a7a6a); st2.position.set(35, 0, -60); block.add(st2);
// test building: neighbours and street
const testKit = streetKit(60, 5.6, 5, 2); test.add(testKit);
for (const [x, f] of [[-12.5, 3], [12.5, 2], [-20, 2], [20, 4]]) { const b = makeBuilding(f, 6, 9, bcols[(f + 2) % 5], true, true); b.position.set(x, 0, 0); test.add(b); }
const testBack = backRow(9, -26, -16, 12); test.add(testBack);
// Tremont House: corner streets, neighbours, carriages
const tremKit = streetKit(110, 12.4, 7, 4); trem.add(tremKit);
for (const [x, f] of [[-22, 3], [22, 4], [-29, 2], [29, 3]]) { const b = makeBuilding(f, 7, 14, bcols[(f + 1) % 5], true, true); b.position.set(x, 0, 4); trem.add(b); }
const tremBack = backRow(14, -45, -22, 15, 7); trem.add(tremBack);
const tst = makeSteeple(34, 0xa89a8a); tst.position.set(-40, 0, -50); trem.add(tst);
// muddy street scene: opposite houses + poles
const mudKit = streetKit(40, -2.2, 3, 0, false); street.add(mudKit);
const mudBack = backRow(8, -22, -16, 6); street.add(mudBack);
// city overview: river with schooners, lake ships, harbor piers
const cityRiver = new THREE.Mesh(new THREE.PlaneGeometry(10, 300).rotateX(-Math.PI / 2), M(0x3f6a7a, {roughness: 0.2})); cityRiver.position.set(-6, 0.2, 0); cityRiver.rotation.y = 0.15; city.add(cityRiver);
for (let i = 0; i < 6; i++) { const sch = makeSailboat(1.6, 0x3a2a20); sch.position.set(-6 + (hash(i) - .5) * 4, 0.2, -60 + i * 22); sch.rotation.y = Math.PI / 2; city.add(sch); }
for (let i = 0; i < 5; i++) { const sh = makeSteamer(1.5); sh.position.set(90 + i * 14, 0.15, -40 + i * 20); sh.rotation.y = 1.2 + i * 0.4; city.add(sh); }
for (let i = 0; i < 3; i++) { const pier = new THREE.Mesh(new THREE.BoxGeometry(30, 0.6, 4), M(0x7a5a3a)); pier.position.set(85, 0.4, -30 + i * 30); city.add(pier); }
for (let i = 0; i < 4; i++) { const stp = makeSteeple(26 + i * 3, 0x9a8a7a); stp.position.set(-40 + i * 25, 0, -30 + (i % 2) * 40); city.add(stp); }
// rail yard around the sleeping car
{ const plat = new THREE.Mesh(new THREE.BoxGeometry(60, 0.9, 5), M(0x8a7a6a)); plat.position.set(0, 0.45, -5); car.add(plat);
  const depot = makeCottage(24, 8, 5, '#b8a07a', 0x4a3a32, 0.6, 21); depot.position.set(0, 0.9, -12); car.add(depot);
  const dsign = makeSign('CHICAGO DEPOT', 9, 1.2, '#1f1a14', '#e8d29a'); dsign.position.set(0, 4.6, -7.9); car.add(dsign);
  for (let i = 0; i < 8; i++) { const p = makePerson(i + 30); p.position.set(-14 + i * 4, 0.9, -4.5); p.rotation.y = 0; car.add(p); }
  for (let x = -24; x <= 24; x += 12) { const lp = makeLampPost(false); lp.position.set(x, 0.9, -3.2); car.add(lp); }
  const car2 = car.children[0].clone(); car2.position.set(-25, 2.8, 0); car.add(car2); const car3 = car.children[0].clone(); car3.position.set(25, 2.8, 0); car.add(car3);
  const tank = makeWaterTower(10); tank.scale.setScalar(0.6); tank.position.set(30, 0, -14); car.add(tank); }
const chClouds = makeClouds(16, 600, 70, 0xffffff, 45, 0.8, 8); chSet.add(chClouds); const chBirds = makeBirds(8, 40, 30, 4); chSet.add(chBirds);
const _envC = env; env = function (mode) { _envC(mode); chSet.visible = mode === 'land'; };
(window.preHooks = window.preHooks || []).push(t => { chClouds.position.x = t * 1.5; flapBirds(chBirds, t, 2);
  [blkKit, testKit, tremKit, mudKit].forEach(k => k.children.forEach(o => { if (o.userData.v !== undefined) { const L = 80; o.position.x = ((o.userData.x0 + o.userData.v * t + L / 2) % L + L) % L - L / 2; } })); });
