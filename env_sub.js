// ---------- submarine set dressing ----------
// above water: naval coast, harbor buildings, other ships, buoys, gulls, clouds
const sb_above = new THREE.Group(); S.add(sb_above);
const sbCoast = makeCoast(230, 480, 5, 0x6a7a5e, 0.7); sbCoast.position.set(40, 0, 40); sb_above.add(sbCoast);
for (let i = 0; i < 10; i++) { const b = makeCottage(8 + hash(i) * 6, 6, 4 + hash(i + 1) * 4, ['#c8c4bc', '#a8a49c', '#d8d4cc'][i % 3], 0x5a5a60, 0.2, i); const a = -2.3 + i * 0.12; b.position.set(40 + Math.cos(a) * 245, 6, 40 + Math.sin(a) * 245); b.rotation.y = -a + Math.PI / 2; sb_above.add(b); }
for (let i = 0; i < 4; i++) { const cr = makeLattice(22, 2, 0xd9a520, 4); const a = -2.1 + i * 0.16; cr.position.set(40 + Math.cos(a) * 236, 6, 40 + Math.sin(a) * 236); sb_above.add(cr); }
const destroyer = new THREE.Group(); sb_above.add(destroyer); { const h = new THREE.Mesh(new THREE.BoxGeometry(26, 2.4, 3.4), M(0x7a8288)); h.position.y = 0.6; destroyer.add(h); const bow = new THREE.Mesh(new THREE.ConeGeometry(1.7, 5, 4), M(0x7a8288)); bow.rotation.z = -Math.PI / 2; bow.position.set(15.4, 0.6, 0); destroyer.add(bow);
  const sup = new THREE.Mesh(new THREE.BoxGeometry(6, 3, 2.6), M(0x8a9298)); sup.position.set(2, 3.2, 0); destroyer.add(sup); const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 7), M(0x6a7278)); mast.position.set(2, 8, 0); destroyer.add(mast);
  const gun = new THREE.Mesh(new THREE.BoxGeometry(2, 1, 1.6), M(0x6a7278)); gun.position.set(9, 2.3, 0); destroyer.add(gun); }
destroyer.position.set(-30, -0.6, -70); destroyer.rotation.y = 0.3;
const sbBoat1 = makeSailboat(1.4); sbBoat1.position.set(45, -0.4, -45); sbBoat1.rotation.y = 2; sb_above.add(sbBoat1);
const sbSteam = makeSteamer(1.4); sbSteam.position.set(-70, -0.4, 30); sbSteam.rotation.y = -0.6; sb_above.add(sbSteam);
for (let i = 0; i < 5; i++) { const b = new THREE.Group(); const c = new THREE.Mesh(new THREE.ConeGeometry(0.7, 2, 10), M(i % 2 ? 0xc0392b : 0x27ae60)); c.position.y = 0.6; b.add(c); const l = new THREE.Sprite(new THREE.SpriteMaterial({map: dotTex, color: 0xffeeaa, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending})); l.scale.set(0.8, 0.8, 1); l.position.y = 1.8; b.add(l);
  b.position.set(-40 + i * 22, -0.3, 22 - (i % 2) * 44); b.userData.ph = i; sb_above.add(b); }
const sbClouds = makeClouds(18, 600, 55, 0xffffff, 45, 0.85, 4); sb_above.add(sbClouds);
const gulls = makeBirds(9, 30, 14, 2); gulls.children.forEach(b => b.children.forEach(w => w.material = new THREE.MeshBasicMaterial({color: 0xf2f2f2, side: 2}))); sb_above.add(gulls);
// under water: sea floor, rocks, kelp, coral, fish, a wreck
const sb_under = new THREE.Group(); S.add(sb_under);
const floorG = new THREE.PlaneGeometry(400, 400, 60, 60); floorG.rotateX(-Math.PI / 2); { const p = floorG.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, Math.sin(p.getX(i) * 0.06) * 1.5 + Math.cos(p.getZ(i) * 0.05) * 1.8 + hash(i) * 0.4); floorG.computeVertexNormals(); }
const seabed = new THREE.Mesh(floorG, M(0xb8a878, {roughness: 1})); seabed.position.y = -16; sb_under.add(seabed);
for (let i = 0; i < 60; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(1 + hash(i) * 3.5, 0), M([0x5a5a52, 0x6a6458, 0x4a4a44][i % 3], {flatShading: true})); const a = hash(i * 3) * Math.PI * 2, d = 12 + hash(i * 7) * 120;
  r.position.set(Math.cos(a) * d, -15.5, Math.sin(a) * d); r.scale.y = 0.6; sb_under.add(r); }
const kelpM = new THREE.MeshStandardMaterial({color: 0x3f7a3a, side: 2, roughness: 0.8}); const kelps = [];
for (let i = 0; i < 70; i++) { const h = 5 + hash(i + 2) * 9; const k = new THREE.Mesh(new THREE.PlaneGeometry(0.7, h, 1, 8), kelpM); k.geometry.translate(0, h / 2, 0); const a = hash(i * 5.3) * Math.PI * 2, d = 10 + hash(i * 2.7) * 70;
  k.position.set(Math.cos(a) * d, -15.5, Math.sin(a) * d); k.rotation.y = hash(i) * 3; k.userData.base = k.geometry.attributes.position.array.slice(); sb_under.add(k); kelps.push(k); }
for (let i = 0; i < 40; i++) { const c = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6 + hash(i) * 0.8, 0), M([0xe8705a, 0xf2b84a, 0xd85a9a, 0x9a5ae8][i % 4], {flatShading: true})); const a = hash(i * 9.1) * Math.PI * 2, d = 8 + hash(i * 4.4) * 40; c.position.set(Math.cos(a) * d, -15, Math.sin(a) * d); sb_under.add(c); }
const fishG = new THREE.ConeGeometry(0.18, 0.7, 6); fishG.rotateZ(-Math.PI / 2); const schools = [];
for (let s = 0; s < 3; s++) { const g = new THREE.Group(); for (let i = 0; i < 40; i++) { const f = new THREE.Mesh(fishG, M([0xc8d8e0, 0xf2c84a, 0x8ab8d8][s], {metalness: 0.5})); f.userData.o = [hash(i + s * 50) * 6, hash(i * 2 + s) * 3, hash(i * 3 + s) * 6]; g.add(f); } g.userData.c = [[-25, -4, -18], [30, -8, 14], [8, 2, -30]][s]; sb_under.add(g); schools.push(g); }
const wreck = new THREE.Group(); sb_under.add(wreck); { const h = new THREE.Mesh(new THREE.BoxGeometry(18, 4, 5), M(0x4a3a2e)); wreck.add(h); const m = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 10), M(0x3a2a20)); m.position.set(2, 4, 0); m.rotation.z = 0.5; wreck.add(m); }
wreck.position.set(-45, -14, -40); wreck.rotation.set(0.2, 0.7, 0.35);
const _envSb = env; env = function (mode) { _envSb(mode); sb_above.visible = mode === 'above'; sb_under.visible = mode === 'under'; if (mode === 'above') S.fog = new THREE.Fog(0xd6e8f2, 90, 700); };
(window.preHooks = window.preHooks || []).push(t => { sbClouds.position.x = t * 1.5; flapBirds(gulls, t, 2); sb_above.children.forEach(b => { if (b.userData.ph !== undefined) b.position.y = -0.3 + Math.sin(t * 1.2 + b.userData.ph) * 0.25; });
  sbSteam.userData.smoke.children.forEach((c, i) => c.position.y = 5.5 + i * 0.5 + Math.sin(t + i) * 0.2);
  if (sb_under.visible) { kelps.forEach((k, j) => { const p = k.geometry.attributes.position.array, b = k.userData.base; for (let i = 0; i < p.length; i += 3) { const y = b[i + 1]; p[i] = b[i] + Math.sin(t * 0.8 + j + y * 0.3) * y * 0.06; } k.geometry.attributes.position.needsUpdate = true; });
    schools.forEach((g, s) => { const c = g.userData.c; g.children.forEach((f, i) => { const o = f.userData.o; const a = t * 0.4 + i * 0.15 + s; f.position.set(c[0] + Math.cos(a) * (6 + o[0]), c[1] + o[1] + Math.sin(t + i) * 0.3, c[2] + Math.sin(a) * (6 + o[2])); f.rotation.y = -a - Math.PI / 2; }); }); } });
