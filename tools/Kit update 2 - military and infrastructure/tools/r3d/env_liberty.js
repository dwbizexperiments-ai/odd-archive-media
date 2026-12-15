// ---------- Liberty set dressing: New York harbor + Paris workshop ----------
const lbHarbor = new THREE.Group(); S.add(lbHarbor); const WL = -38;
// star-shaped fort under the pedestal
{ const pts = []; for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2, r = i % 2 ? 30 : 42; pts.push(new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r)); }
  const fg = new THREE.ExtrudeGeometry(new THREE.Shape(pts), {depth: 6, bevelEnabled: false}); fg.rotateX(-Math.PI / 2); const fort = new THREE.Mesh(fg, M(0x9a9282)); fort.position.y = -36; lbHarbor.add(fort); }
for (let i = 0; i < 30; i++) { const tr = makeBush(3 + hash(i) * 2, 0x3f6a2e, i); const a = i / 30 * Math.PI * 2; tr.position.set(Math.cos(a) * 52, -33, Math.sin(a) * 52); lbHarbor.add(tr); }
const flagpole = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 20), M(0xdddddd)); flagpole.position.set(48, -23, 20); lbHarbor.add(flagpole);
for (let i = 0; i < 24; i++) { const p = new THREE.Mesh(new THREE.CapsuleGeometry(0.4, 1.1, 3, 8), M([0xc0392b, 0x2e86c1, 0xf1c40f, 0x2a2a2a, 0xf2f2ee][i % 5])); const a = hash(i) * Math.PI * 2, r = 45 + hash(i + 3) * 8; p.position.set(Math.cos(a) * r, -32.2, Math.sin(a) * r); lbHarbor.add(p); }
// skyline across the water
const sky = new THREE.Group(); lbHarbor.add(sky);
for (let i = 0; i < 70; i++) { const h = 20 + hash(i) * 110 * (1 - Math.abs(i - 35) / 45); const w = 14 + hash(i + 2) * 16; const tw = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), new THREE.MeshStandardMaterial({map: winTex(4, Math.max(3, Math.round(h / 12)), ['#9aa4ae', '#b8b0a4', '#7a848e', '#c8c4bc'][i % 4], 0.35, i, '#5a646e'), roughness: 0.6}));
  tw.position.set(-700 + i * 21 + hash(i + 5) * 8, WL + h / 2, -900 - hash(i + 7) * 120); sky.add(tw); }
const shore = new THREE.Mesh(new THREE.BoxGeometry(1300, 4, 140), M(0x5a6a52)); shore.position.set(0, WL, -950); lbHarbor.add(shore);
const shoreR = new THREE.Mesh(new THREE.BoxGeometry(160, 4, 1100), M(0x5a6a52)); shoreR.position.set(560, WL, -100); lbHarbor.add(shoreR);
for (let i = 0; i < 30; i++) { const tw = new THREE.Mesh(new THREE.BoxGeometry(16, 20 + hash(i) * 40, 16), new THREE.MeshStandardMaterial({map: winTex(3, 4, '#a89c8c', 0.3, i + 80, '#6a5e50')})); tw.position.set(520, WL + 12 + hash(i) * 20, -500 + i * 34); lbHarbor.add(tw); }
// an island hall across the water (generic brick hall with towers)
const hall = new THREE.Group(); lbHarbor.add(hall); { const b = new THREE.Mesh(new THREE.BoxGeometry(60, 18, 20), new THREE.MeshStandardMaterial({map: winTex(10, 3, '#a85a3a', 0.2, 77, '#e8e2d2')})); b.position.y = 9; hall.add(b);
  for (const x of [-26, -10, 10, 26]) { const t = new THREE.Mesh(new THREE.BoxGeometry(5, 30, 5), M(0xa85a3a)); t.position.set(x, 15, 0); hall.add(t); const d = new THREE.Mesh(new THREE.SphereGeometry(3.2, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), M(0x8a9a9a)); d.position.set(x, 30, 0); hall.add(d); }
  const isl = new THREE.Mesh(new THREE.CylinderGeometry(45, 50, 4, 16), M(0x5f7a44)); isl.position.y = -1; hall.add(isl); }
hall.position.set(-260, WL + 2, -260); hall.rotation.y = 0.6;
// boats
const ferry = makeSteamer(3.2); ferry.position.set(90, WL, 120); ferry.rotation.y = -0.4; lbHarbor.add(ferry);
const ferry2 = makeSteamer(2.4); ferry2.position.set(-180, WL, 40); ferry2.rotation.y = 2.2; lbHarbor.add(ferry2);
const sailL = makeSailboat(2.6); sailL.position.set(160, WL, -60); sailL.rotation.y = 1.0; lbHarbor.add(sailL); const sailL2 = makeSailboat(2.0); sailL2.position.set(-90, WL, 150); lbHarbor.add(sailL2);
const lbClouds = makeClouds(20, 1200, 120, 0xffffff, 80, 0.85, 3); lbHarbor.add(lbClouds); const lbGulls = makeBirds(10, 40, 30, 1); lbGulls.scale.setScalar(2); lbGulls.children.forEach(b => b.children.forEach(w => w.material = new THREE.MeshBasicMaterial({color: 0xeeeeee, side: 2}))); lbHarbor.add(lbGulls);
// Paris workshop interior around plaster models / molds
const wshop = new THREE.Group(); shop.add(wshop); const woodW = M(0x6a4a2a);
const wFloor = new THREE.Mesh(new THREE.PlaneGeometry(60, 40).rotateX(-Math.PI / 2), M(0x4a3a2a)); wFloor.position.y = -0.05; wshop.add(wFloor);
const wBack = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.MeshStandardMaterial({map: winTex(8, 2, '#6a5a48', 0.9, 51, '#3a2a1a')})); wBack.position.set(0, 12, -10); wshop.add(wBack);
const wSide = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), M(0x5a4a38)); wSide.rotation.y = Math.PI / 2; wSide.position.set(-14, 12, 0); wshop.add(wSide);
for (let i = 0; i < 6; i++) { const tr = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.7, 40), woodW); tr.position.set(-12 + i * 5, 24, 0); wshop.add(tr); }
for (let i = 0; i < 3; i++) { const bench = new THREE.Mesh(new THREE.BoxGeometry(5, 0.3, 2), woodW); bench.position.set(-9 + i * 9, 1.6, -6.5); wshop.add(bench); for (const dx of [-2.2, 2.2]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.6, 1.8), woodW); l.position.set(-9 + i * 9 + dx, 0.8, -6.5); wshop.add(l); } }
const scaff = makeLattice(14, 4, 0x8a6a42, 3.5); scaff.position.set(10, 0, -4); wshop.add(scaff);
for (let i = 0; i < 5; i++) { const w = new THREE.Group(); const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.4, 1.1, 3, 8), M([0x3a4a6a, 0x5a4a3a, 0x2a2a2a][i % 3])); b.position.y = 0.95; w.add(b); const h = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), M(0xd9b08c)); h.position.y = 1.95; w.add(h);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.33, 0.2, 10), M(0x1a1a1a)); cap.position.y = 2.25; w.add(cap); w.position.set(-9 + i * 4.5, 0, -4.5 + (i % 2) * 1.2); wshop.add(w); }
const sun1 = new THREE.Mesh(new THREE.PlaneGeometry(6, 30), new THREE.MeshBasicMaterial({color: 0xffe8b0, transparent: true, opacity: 0.08, depthWrite: false, blending: THREE.AdditiveBlending, side: 2})); sun1.position.set(-4, 10, -4); sun1.rotation.set(0, 0, 0.5); wshop.add(sun1);
// voyage: extra ships, smoke
const vShips = []; for (let i = 0; i < 3; i++) { const s = makeSteamer(2.6); s.position.set(-60 + i * 70, -0.6, -90 - i * 30); s.rotation.y = 0.2; voyage.add(s); vShips.push(s); }
const vClouds = makeClouds(14, 500, 50, 0xffffff, 40, 0.8, 9); voyage.add(vClouds);
const _envLb = env; env = function (mode) { _envLb(mode); lbHarbor.visible = mode === 'land'; if (mode === 'land') S.fog = new THREE.Fog(0xbcd6e8, 300, 1500); };
cam.far = 1600; cam.updateProjectionMatrix();
(window.preHooks = window.preHooks || []).push(t => { lbClouds.position.x = t * 3; flapBirds(lbGulls, t, 4); ferry.position.x = 90 - t * 1.2; ferry2.position.x = -180 + t * 0.8; vClouds.position.x = t * 2;
  [ferry, ferry2, ...vShips].forEach(f => f.userData.smoke.children.forEach((c, i) => c.position.y = 5.5 + i * 0.5 + Math.sin(t + i) * 0.2)); });
