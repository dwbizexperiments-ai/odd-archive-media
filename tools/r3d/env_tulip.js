// ---------- tulip set dressing: Golden Age Holland ----------
// across-the-canal houses, bridge, boats, trees, people (children of street so they move with it)
const sideB = new THREE.Group(); street.add(sideB);
for (let i = 0; i < 12; i++) { const hs = makeHouse(hcols[(i + 3) % hcols.length], 4.5 + hash(i + 20) * 2.5); hs.position.set(-19.5 + i * 3.1, 0, -13); hs.scale.y = 1.25; sideB.add(hs); }
const quayB = new THREE.Mesh(new THREE.BoxGeometry(60, 0.6, 3), M(0x8a8278)); quayB.position.set(0, -0.2, 4.6); sideB.add(quayB);
const brg = new THREE.Group(); sideB.add(brg); { const arch = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.5, 8, 20, Math.PI), M(0x9a5a40)); arch.rotation.y = Math.PI / 2; arch.position.set(6, -0.8, 0.5); brg.add(arch);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.4, 9), M(0x9a5a40)); deck.position.set(6, 2.6, 0.5); brg.add(deck); for (const z of [-3.6, 4.6]) { const r = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.8, 0.2), M(0x3a2a22)); } }
for (let i = 0; i < 9; i++) { const tr = makeTree(0.9 + hash(i) * 0.3); tr.position.set(-16 + i * 4, 0, -3.4); street.add(tr); }
const barge = makeSailboat(0.9, 0x5a3a24); barge.position.set(-8, -0.5, 0.6); street.add(barge); const barge2 = makeSailboat(0.7, 0x2a3a3a); barge2.position.set(12, -0.5, 0.4); barge2.rotation.y = Math.PI; street.add(barge2);
const folk = new THREE.Group(); street.add(folk); for (let i = 0; i < 16; i++) { const p = new THREE.Group(); const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.75, 3, 8), M([0x1a1a1a, 0x5a2a24, 0x2a3a5a, 0x3a3a2a][i % 4])); b.position.y = 0.6; p.add(b);
  const col = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.06, 12), M(0xf2f2ee)); col.position.y = 1.05; p.add(col); const h = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), M(0xe0b896)); h.position.y = 1.25; p.add(h);
  const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.35, 10), M(0x111111)); hat.position.y = 1.5; p.add(hat); p.position.set(-15 + hash(i) * 30, 0.1, i % 2 ? -3.6 : 4.6); p.userData.v = (hash(i + 4) - .5) * 0.8; p.userData.x0 = p.position.x; folk.add(p); }
const cartT = makeCart(true); cartT.scale.setScalar(0.6); cartT.position.set(-12, 0.1, -3.9); street.add(cartT);
for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.7, 10), M(0x6a4a2a)); b.position.set(2 + i * 0.7, 0.45, -3.9); street.add(b); }
// countryside around the tulip field
const ttLand = new THREE.Group(); S.add(ttLand);
for (let k = 0; k < 3; k++) { const mill = new THREE.Group(); const tw = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.6, 9, 8), M(0x5a4a3a)); tw.position.y = 4.5; mill.add(tw); const cap = new THREE.Mesh(new THREE.ConeGeometry(2.2, 2.6, 8), M(0x3a2a22)); cap.position.y = 10.2; mill.add(cap);
  const hub = new THREE.Group(); hub.position.set(0, 9.4, 2.2); mill.add(hub); for (let b = 0; b < 4; b++) { const bl = new THREE.Mesh(new THREE.BoxGeometry(0.6, 7.5, 0.08), M(0xd8cdb4)); bl.geometry.translate(0, 3.9, 0); bl.rotation.z = b * Math.PI / 2; hub.add(bl); }
  mill.userData.hub = hub; mill.position.set(-30 + k * 28, -0.3, -35 - k * 12); mill.rotation.y = 0.3; ttLand.add(mill); }
const stripeCols = [0xc8202a, 0xf2c230, 0xe85a9a, 0xf2f2ee, 0x9a3ac8, 0xe8702a];
for (let i = 0; i < 14; i++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(40, 3).rotateX(-Math.PI / 2), M(stripeCols[i % 6])); f.position.set(30 + (i % 2) * 6, 0.05 + i * 0.002, -30 + i * 4.2); ttLand.add(f); }
for (let i = 0; i < 14; i++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(36, 3).rotateX(-Math.PI / 2), M(stripeCols[(i + 3) % 6])); f.position.set(-34, 0.05 + i * 0.002, -30 + i * 4.2); ttLand.add(f); }
const farm = makeCottage(7, 5, 3.5, '#a85a3a', 0x3a2a22, 0.2, 6); farm.position.set(14, -0.3, -18); farm.rotation.y = -0.3; ttLand.add(farm);
const ditch = new THREE.Mesh(new THREE.PlaneGeometry(300, 2.5).rotateX(-Math.PI / 2), M(0x3f6a7a, {roughness: 0.2})); ditch.position.set(0, 0.06, 9); ttLand.add(ditch);
const ttClouds = makeClouds(16, 500, 55, 0xffffff, 40, 0.85, 2); ttLand.add(ttClouds); const ttBirds = makeBirds(8, 30, 16, 6); ttLand.add(ttBirds);
// tavern interior
const tvRoom = new THREE.Group(); tavern.add(tvRoom); const plank = M(0x4a2e1a);
const tvFloor = new THREE.Mesh(new THREE.PlaneGeometry(24, 18).rotateX(-Math.PI / 2), M(0x3a2414)); tvRoom.add(tvFloor);
const tvBack = new THREE.Mesh(new THREE.PlaneGeometry(24, 9), M(0x8a7458)); tvBack.position.set(0, 4.5, -6); tvRoom.add(tvBack);
const tvSide = new THREE.Mesh(new THREE.PlaneGeometry(18, 9), M(0x7a6448)); tvSide.rotation.y = Math.PI / 2; tvSide.position.set(-9, 4.5, 0); tvRoom.add(tvSide);
for (let i = 0; i < 6; i++) { const bm = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.5, 18), plank); bm.position.set(-8 + i * 3.2, 7.5, 0); tvRoom.add(bm); }
const fire = new THREE.Group(); tvRoom.add(fire); { const hearth = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3, 1.2), M(0x5a4a40)); hearth.position.set(4, 1.5, -5.4); fire.add(hearth); const hole = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.6), new THREE.MeshBasicMaterial({color: 0x1a0a04})); hole.position.set(4, 1.0, -4.79); fire.add(hole);
  const fl = new THREE.Sprite(new THREE.SpriteMaterial({map: dotTex, color: 0xff8a2a, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending})); fl.scale.set(3, 2.4, 1); fl.position.set(4, 1.0, -4.6); fire.add(fl); fire.userData.fl = fl; }
const winT = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3), new THREE.MeshBasicMaterial({map: winTex(2, 2, '#5a4a38', 1, 3, '#3a2a1a')})); winT.position.set(-4, 4.2, -5.95); tvRoom.add(winT);
const shelfT = new THREE.Mesh(new THREE.BoxGeometry(5, 0.2, 0.6), plank); shelfT.position.set(-4, 2.4, -5.6); tvRoom.add(shelfT);
for (let i = 0; i < 6; i++) { const jug = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.26, 0.6, 10), M(0xb8b0a0)); jug.position.set(-6 + i * 0.8, 2.8, -5.6); tvRoom.add(jug); }
const keg = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 1.6, 14).rotateZ(Math.PI / 2), M(0x6a4a2a)); keg.position.set(-7, 0.8, -3); tvRoom.add(keg);
const patrons = new THREE.Group(); tvRoom.add(patrons); for (let i = 0; i < 6; i++) { const p = new THREE.Group(); const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.4, 1.1, 3, 8), M([0x1a1a1a, 0x5a2a24, 0x2a3a5a][i % 3])); b.position.y = 1.0; p.add(b);
  const col = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.08, 12), M(0xf2f2ee)); col.position.y = 1.75; p.add(col); const h = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), M(0xe0b896)); h.position.y = 2.05; p.add(h);
  const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.5, 0.15, 12), M(0x111111)); hat.position.y = 2.35; p.add(hat); const a = i / 6 * Math.PI * 2; p.position.set(Math.cos(a) * 5.2, 0, Math.sin(a) * 3.2); p.lookAt(0, 0, 0); patrons.add(p); }
// auction room and archive walls
const aucWalls = new THREE.Group(); room.add(aucWalls); { const back = new THREE.Mesh(new THREE.PlaneGeometry(22, 10), M(0x6a5640)); back.position.set(0, 5, -8); aucWalls.add(back); const side = new THREE.Mesh(new THREE.PlaneGeometry(20, 10), M(0x5a4836)); side.rotation.y = Math.PI / 2; side.position.set(-10, 5, 0); aucWalls.add(side);
  const pw = new THREE.Mesh(new THREE.PlaneGeometry(3, 4), new THREE.MeshBasicMaterial({map: winTex(2, 2, '#4a3a28', 1, 9, '#2a1a10')})); pw.position.set(5, 5, -7.95); aucWalls.add(pw); const pw2 = pw.clone(); pw2.position.x = -5; aucWalls.add(pw2);
  const sign = makeSign('TULPEN · VEILING', 6, 1.1, '#1f1a14', '#e8d29a'); sign.position.set(0, 7.5, -7.9); aucWalls.add(sign); }
const arcWalls = new THREE.Group(); archive.add(arcWalls); { const fl = new THREE.Mesh(new THREE.PlaneGeometry(30, 20).rotateX(-Math.PI / 2), M(0x3a2a1c)); fl.position.y = -0.1; arcWalls.add(fl); const back = new THREE.Mesh(new THREE.PlaneGeometry(30, 12), M(0x5a4836)); back.position.set(0, 6, -8); arcWalls.add(back);
  const lampA = new THREE.Sprite(new THREE.SpriteMaterial({map: dotTex, color: 0xffc070, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending})); lampA.scale.set(4, 4, 1); lampA.position.set(0, 8, -3); arcWalls.add(lampA); }
const _envT = env; env = function (mode) { _envT(mode); ttLand.visible = mode === 'land'; };
(window.preHooks = window.preHooks || []).push(t => { ttLand.children.forEach(c => { if (c.userData.hub) c.userData.hub.rotation.z = t * 0.5; }); ttClouds.position.x = t * 1.5; flapBirds(ttBirds, t, 2);
  folk.children.forEach(p => p.position.x = ((p.userData.x0 + 15 + p.userData.v * t) % 30 + 30) % 30 - 15); fire.userData.fl.scale.set(3 + Math.sin(t * 7) * 0.3, 2.4 + Math.sin(t * 9) * 0.3, 1); barge.position.x = -8 + t * 0.15; });
