// ---------- Kennedy Space Center set dressing ----------
// launch pad complex (child of pad group; hill top at y=14, centered x=130)
const padSet = new THREE.Group(); pad.add(padSet);
const fss = makeLattice(110, 12, 0x8a8f95, 8); fss.position.set(88, 14, -32); padSet.add(fss);
const fssTop = new THREE.Mesh(new THREE.BoxGeometry(14, 6, 14), M(0x6a6f75)); fssTop.position.set(88, 127, -32); padSet.add(fssTop);
const masts = []; for (const [x, z] of [[62, -55], [125, -55], [95, 48]]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.6, 140, 8), M(0xb8bcc0, {metalness: 0.5})); m.position.set(x, 84, z); padSet.add(m); masts.push(new THREE.Vector3(x, 154, z)); }
{ const pts = []; for (let i = 0; i < 3; i++) { const a = masts[i], b = masts[(i + 1) % 3]; for (let k = 0; k <= 20; k++) { const u = k / 20; pts.push(new THREE.Vector3(lerp(a.x, b.x, u), lerp(a.y, b.y, u) - Math.sin(u * Math.PI) * 18, lerp(a.z, b.z, u))); } }
  padSet.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({color: 0x444444}))); }
const padTank = makeWaterTower(50); padTank.scale.setScalar(1.6); padTank.position.set(150, 0, -60); padSet.add(padTank);
for (const [x, z, c] of [[140, 14, 0xf2f2ee], [165, 30, 0xf2f2ee], [150, -30, 0xe8e8e4]]) { const sp = new THREE.Mesh(new THREE.SphereGeometry(12, 20, 14), M(c, {metalness: 0.3})); sp.position.set(x, 26, z); padSet.add(sp); }
const trench = new THREE.Mesh(new THREE.BoxGeometry(70, 1, 14), M(0x3a3a3a)); trench.position.set(130, 14.1, 0); padSet.add(trench);
for (let i = 0; i < 6; i++) { const lt = makeLightTower(45); lt.position.set(80 + i * 30, 0, i % 2 ? 80 : -85); padSet.add(lt); }
// ocean and beach beyond the pad
const ocean = new THREE.Mesh(new THREE.PlaneGeometry(1200, 3000).rotateX(-Math.PI / 2), M(0x2d6a8a, {roughness: 0.15, metalness: 0.2})); ocean.position.set(900, 0.3, 0); S.add(ocean);
const beach = new THREE.Mesh(new THREE.PlaneGeometry(60, 3000).rotateX(-Math.PI / 2), M(0xe2d2a8)); beach.position.set(290, 0.25, 0); S.add(beach);
// along the crawlerway: light towers, palms, scrub, marsh ponds
const roadSet = new THREE.Group(); road.add(roadSet);
for (let x = -380; x < 1500; x += 70) { for (const z of [-34, 34]) { const lt = makeLightTower(22); lt.position.set(x + (z > 0 ? 35 : 0), 0, z); roadSet.add(lt); } }
for (let i = 0; i < 140; i++) { const x = -380 + hash(i) * 1500, z = (hash(i + 7) > 0.5 ? 1 : -1) * (42 + hash(i + 3) * 160); const o = hash(i + 5) > 0.45 ? makePalm(2.2 + hash(i) * 1.4) : makeBush(4 + hash(i + 1) * 3, 0x5a7a3e, i); o.position.set(x, 0, z); roadSet.add(o); }
for (let i = 0; i < 18; i++) { const p = new THREE.Mesh(new THREE.CircleGeometry(12 + hash(i) * 22, 20).rotateX(-Math.PI / 2), M(0x3f6a6a, {roughness: 0.15, metalness: 0.2})); p.scale.x = 1.8; p.position.set(-300 + i * 95, 0.12, -(110 + hash(i + 2) * 140)); roadSet.add(p); }
const sideRoad = new THREE.Mesh(new THREE.BoxGeometry(2000, 0.25, 8), M(0x3a3a3c)); sideRoad.position.set(600, 0.13, -70); roadSet.add(sideRoad);
for (let i = 0; i < 14; i++) { const c = makeCar([0xf2f2f2, 0xc0392b, 0x2e86c1, 0x7f8c8d, 0x2a2a2a][i % 5]); c.scale.setScalar(1.2); c.position.set(-300 + i * 55, 0.2, -70 + (i % 2 ? 2 : -2)); c.rotation.y = i % 2 ? Math.PI : 0; roadSet.add(c); }
// VAB neighbours: launch control center, hangars, parking lot full of cars
const vabSet = new THREE.Group(); vab.add(vabSet);
const lcc = new THREE.Mesh(new THREE.BoxGeometry(70, 22, 40), [M(0xe8e6e0), M(0xe8e6e0), M(0x8a8a8a), M(0x8a8a8a), new THREE.MeshStandardMaterial({map: winTex(14, 4, '#e8e6e0', 0.7, 31, '#9aa0a6')}), M(0xe8e6e0)]); lcc.position.set(140, 11, -150); vabSet.add(lcc);
for (let i = 0; i < 3; i++) { const hg = new THREE.Mesh(new THREE.CylinderGeometry(20, 20, 50, 24, 1, false, 0, Math.PI), M(0xd8d6d0)); hg.rotation.z = Math.PI / 2; hg.rotation.y = Math.PI / 2; hg.position.set(-60 + i * 60, 0, -190); vabSet.add(hg); }
const lot = new THREE.Mesh(new THREE.PlaneGeometry(120, 70).rotateX(-Math.PI / 2), M(0x4a4a4c)); lot.position.set(150, 0.15, -230); vabSet.add(lot);
for (let i = 0; i < 60; i++) { const c = makeCar([0xf2f2f2, 0xc0392b, 0x2e86c1, 0x7f8c8d, 0x2a2a2a, 0xd8c060][i % 6]); c.scale.setScalar(1.1); c.position.set(100 + (i % 15) * 7, 0.2, -255 + Math.floor(i / 15) * 14); vabSet.add(c); }
const flagM = new THREE.Mesh(new THREE.PlaneGeometry(36, 20), new THREE.MeshStandardMaterial({map: (() => { const c = document.createElement('canvas'); c.width = 190; c.height = 100; const x = c.getContext('2d');
  for (let i = 0; i < 13; i++) { x.fillStyle = i % 2 ? '#ffffff' : '#b22234'; x.fillRect(0, i * 100 / 13, 190, 100 / 13 + 0.5); } x.fillStyle = '#3c3b6e'; x.fillRect(0, 0, 76, 54); x.fillStyle = '#fff'; for (let r = 0; r < 5; r++) for (let k = 0; k < 6; k++) x.fillRect(5 + k * 12, 5 + r * 10, 3, 3);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })()})); flagM.position.set(-40, 120, 110.4); vabSet.add(flagM);
const ksClouds = makeClouds(20, 1800, 220, 0xffffff, 140, 0.85, 6); S.add(ksClouds); const ksBirds = makeBirds(8, 60, 70, 2); ksBirds.scale.setScalar(4); S.add(ksBirds);
const _envK = env; env = function (mode) { _envK(mode); const land = mode === 'land'; ocean.visible = beach.visible = ksClouds.visible = ksBirds.visible = land; };
(window.preHooks = window.preHooks || []).push(t => { ksClouds.position.x = t * 3; flapBirds(ksBirds, t, 6); });
