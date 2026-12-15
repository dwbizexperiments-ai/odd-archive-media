// ---------- Mary Celeste set dressing ----------
const ce_sea = new THREE.Group(); S.add(ce_sea);
const ceClouds = makeClouds(22, 700, 45, 0x8a96a6, 55, 0.8, 5); ce_sea.add(ceClouds);
const ceClouds2 = makeClouds(10, 500, 25, 0x6a7686, 40, 0.6, 9); ce_sea.add(ceClouds2);
const ceGulls = makeBirds(8, 40, 30, 4); ceGulls.children.forEach(b => b.children.forEach(w => w.material = new THREE.MeshBasicMaterial({color: 0xeeeeee, side: 2}))); ce_sea.add(ceGulls);
for (let i = 0; i < 4; i++) { const isl = new THREE.Mesh(new THREE.ConeGeometry(30 + hash(i) * 40, 18 + hash(i + 1) * 20, 9), M(0x3a4a42, {flatShading: true})); isl.position.set(-260 + i * 140, -2, -230 - hash(i + 3) * 40); isl.scale.z = 0.5; ce_sea.add(isl); }
const farSail = makeSailboat(2.5); farSail.position.set(120, -0.5, -160); farSail.rotation.y = 1.2; ce_sea.add(farSail);
const NSPR = 300; const ceSpray = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(NSPR * 3), 3)), new THREE.PointsMaterial({map: dotTex, color: 0xffffff, size: 0.5, transparent: true, opacity: 0.7, depthWrite: false})); ce_sea.add(ceSpray);
// port of New York for the crew line-up
const port = new THREE.Group(); crewG.add(port);
const dock = new THREE.Mesh(new THREE.BoxGeometry(30, 0.6, 10), M(0x6a4a2a)); dock.position.set(0, -0.3, -1); port.add(dock);
for (let i = 0; i < 5; i++) { const w = makeCottage(5, 4, 4 + hash(i) * 2, ['#7a3f2e', '#8a5a3a', '#6e5a48'][i % 3], 0x3a2a22, 0.3, i + 40); w.position.set(-11 + i * 5.4, 0, -9); port.add(w); }
for (let i = 0; i < 9; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.9, 10), M(0x8a5a2a)); b.position.set(-8 + (i % 5) * 0.75, 0.45 + Math.floor(i / 5) * 0.9, -3.5); port.add(b); }
const portShip = makeSailboat(1.2); portShip.position.set(9, -0.5, -4.5); port.add(portShip);
// captain's desk for the log, newspaper and book
const desk = new THREE.Group(); S.add(desk); { const top = new THREE.Mesh(new THREE.BoxGeometry(16, 0.5, 10), M(0x4a2e1a)); top.position.y = -0.6; desk.add(top);
  const ink = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.4, 0.6, 12), M(0x111111)); ink.position.set(4.8, -0.05, -1.5); desk.add(ink); const quill = new THREE.Mesh(new THREE.ConeGeometry(0.08, 2.4, 6), M(0xf2f2ee)); quill.position.set(4.9, 0.9, -1.5); quill.rotation.z = 0.4; desk.add(quill);
  const lan = new THREE.Group(); desk.add(lan); const lb = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 1.4, 10), M(0x5a4a2a, {metalness: 0.6})); lb.position.set(-5, 0.35, -2.5); lan.add(lb);
  const lf = new THREE.Sprite(new THREE.SpriteMaterial({map: dotTex, color: 0xffb040, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending})); lf.scale.set(4, 4, 1); lf.position.set(-5, 0.4, -2.4); lan.add(lf);
  const chartP = new THREE.Mesh(new THREE.PlaneGeometry(6, 4).rotateX(-Math.PI / 2), M(0xd8c8a0)); chartP.position.set(-2, -0.33, 2.5); chartP.rotation.y = 0.2; desk.add(chartP);
  const comp = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.3, 20), M(0xb8913f, {metalness: 0.9})); comp.position.set(3.5, -0.2, 2.6); desk.add(comp);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(30, 16), M(0x3a2818)); wall.position.set(0, 4, -6); desk.add(wall); const port1 = new THREE.Mesh(new THREE.CircleGeometry(1.4, 24), new THREE.MeshBasicMaterial({color: 0x5a7088})); port1.position.set(-3, 3.6, -5.95); desk.add(port1);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.18, 8, 24), M(0xb8913f, {metalness: 0.9})); ring.position.set(-3, 3.6, -5.9); desk.add(ring); }
const _envCe = env; env = function (mode) { _envCe(mode); ce_sea.visible = mode === 'sea'; if (mode === 'sea') S.fog = new THREE.Fog(0x8aa0b0, 110, 650); desk.visible = false; port.visible = true; };
(window.preHooks = window.preHooks || []).push(t => { ceClouds.position.x = t * 2; ceClouds2.position.x = t * 3.5; flapBirds(ceGulls, t, 3); farSail.position.x = 120 - t * 0.5;
  const p = ceSpray.geometry.attributes.position.array; for (let i = 0; i < NSPR; i++) { const ph = (t * 0.8 + hash(i)) % 1; p[i * 3] = ship.position.x + 15 + (hash(i + 1) - .5) * 4; p[i * 3 + 1] = Math.sin(ph * Math.PI) * 2.5 - 0.5; p[i * 3 + 2] = (hash(i + 2) - .5) * 9; } ceSpray.geometry.attributes.position.needsUpdate = true; });
// desk under paper props (shots 8-11 use logBook / paper / book / nameBoard)
const deskBg = gradTex([[0, '#2a1c12'], [1, '#100a06']]); const _shotsCe = shots.slice(); [8, 9, 10].forEach(k => { const f = _shotsCe[k]; shots[k] = (u, D, t) => { const r = f(u, D, t); desk.visible = true; desk.position.set(0, k === 8 ? -0.2 : -3.6, k === 8 ? 0 : -1); grid.visible = false; S.background = deskBg; return r; }; });
