// ---------- locks set dressing: Panama canal surroundings ----------
const lk_world = new THREE.Group(); S.add(lk_world); const TOP = LV[3] + 1.5;
// control house with clock tower on the far wall
const ctrl = makeCottage(9, 6, 5, '#efeae0', 0xb5543a, 0.5, 2); ctrl.position.set(L * 1.5, TOP, -13); lk_world.add(ctrl);
const ctower = new THREE.Mesh(new THREE.BoxGeometry(3, 8, 3), M(0xefeae0)); ctower.position.set(L * 1.5, TOP + 9, -13); lk_world.add(ctower);
const clock = new THREE.Mesh(new THREE.CircleGeometry(1.0, 24), M(0xffffff, {emissive: 0x333333})); clock.position.set(L * 1.5, TOP + 11, -11.45); lk_world.add(clock);
const ctop = new THREE.Mesh(new THREE.ConeGeometry(2.4, 2.4, 4), M(0xb5543a)); ctop.rotation.y = Math.PI / 4; ctop.position.set(L * 1.5, TOP + 14.2, -13); lk_world.add(ctop);
// lamp posts + mule rails along both wall tops
for (const s of [1, -1]) { for (let x = 2; x < NCH * L; x += 7) { const lp = makeLampPost(false); lp.position.set(x, TOP, s * (CW / 2 + 2.2)); lk_world.add(lp); if (s > 0) nearObjs.push(lp); }
  for (const dz of [-0.4, 0.4]) { const r = new THREE.Mesh(new THREE.BoxGeometry(NCH * L + 20, 0.12, 0.12), M(0x6a6f75, {metalness: 0.7})); r.position.set(NCH * L / 2, TOP + 0.06, s * (CW / 2 + 1.25) + dz); lk_world.add(r); if (s > 0) nearObjs.push(r); } }
// workers on the far wall
for (let i = 0; i < 6; i++) { const p = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.7, 3, 8), M([0xe67e22, 0xf1c40f, 0x2e86c1][i % 3])); p.position.set(6 + i * 6.5, TOP + 0.6, -(CW / 2 + 1.6)); lk_world.add(p); }
// service road with trucks on far land
const lroad = new THREE.Mesh(new THREE.PlaneGeometry(NCH * L + 40, 4).rotateX(-Math.PI / 2), M(0x4a4a4a)); lroad.position.set(NCH * L / 2, TOP + 0.02, -19); lk_world.add(lroad);
for (let i = 0; i < 4; i++) { const c = makeCar([0xf2f2f2, 0xc0392b, 0x2e86c1, 0x7f8c8d][i]); c.scale.setScalar(0.6); c.position.set(4 + i * 11, TOP, -19 + (i % 2) * 1.3); lk_world.add(c); }
// palms and dense jungle hills behind
for (let i = 0; i < 26; i++) { const p = makePalm(0.8 + hash(i) * 0.5); p.position.set(-6 + hash(i + 3) * 60, TOP, -24 - hash(i + 7) * 14); p.rotation.y = hash(i) * 6; lk_world.add(p); }
for (let i = 0; i < 14; i++) { const h = new THREE.Mesh(new THREE.SphereGeometry(30 + hash(i) * 25, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), M([0x2f5a2a, 0x3b6b2e, 0x274d24][i % 3], {flatShading: true})); h.scale.y = 0.45; h.position.set(-120 + i * 26, LV[3] - 3, -95 - hash(i + 2) * 40); lk_world.add(h); }
// big arch bridge over the sea entrance
const bridge = new THREE.Group(); lk_world.add(bridge); { const arch = new THREE.Mesh(new THREE.TorusGeometry(40, 1.2, 8, 48, Math.PI), M(0x7a8a96, {metalness: 0.5})); bridge.add(arch);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(160, 1.2, 2), M(0x6a7a86)); deck.position.y = 26; bridge.add(deck); for (let k = -5; k <= 5; k++) { const h = Math.sqrt(Math.max(0, 1600 - (k * 7) ** 2)); const c = new THREE.Mesh(new THREE.BoxGeometry(0.3, Math.abs(h - 26), 0.3), M(0x7a8a96)); c.position.set(k * 7, (h + 26) / 2, 0); bridge.add(c); } }
bridge.rotation.set(0, Math.PI / 2, 0); bridge.position.set(-75, 0, 0);
// anchored ships out at sea, tug boats
const seaShips = []; for (let i = 0; i < 5; i++) { const sh = makeShip([0x1f2a33, 0x33261f, 0x1f3327, 0x2b1f33, 0x3a3a3a][i]); sh.position.set(-55 - i * 18, LV[0] + 0.3, -20 + (i % 2) * 34 - i * 4); sh.rotation.y = 0.4 * (i % 3); lk_world.add(sh); seaShips.push(sh); }
const tug = makeSteamer(0.45); tug.position.set(-14, LV[0] + 0.1, 6); tug.rotation.y = 0.2; lk_world.add(tug);
const lakeBoat = makeSailboat(0.8); lakeBoat.position.set(NCH * L + 40, LV[3] + 0.2, -22); lk_world.add(lakeBoat);
const lkClouds = makeClouds(16, 500, 70, 0xffffff, 45, 0.85, 5); lk_world.add(lkClouds);
const pelicans = makeBirds(7, 20, 22, 9); pelicans.position.z = -10; lk_world.add(pelicans);
const _envL = env; env = function (mode, cut = false) { _envL(mode, cut); lk_world.visible = mode !== 'xray'; };
(window.preHooks = window.preHooks || []).push(t => { lkClouds.position.x = t * 1.5; flapBirds(pelicans, t, 2.5); tug.position.x = -14 - t * 0.2; tug.userData.smoke.children.forEach((c, i) => c.position.y = 5.5 + i * 0.5 + Math.sin(t + i) * 0.2); });
