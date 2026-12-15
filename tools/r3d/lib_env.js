// ---------- shared set dressing ----------
const M = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({color: c, roughness: 0.85}, o));
const puffTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  for (let i = 0; i < 9; i++) { const px = 30 + hash(i) * 68, py = 40 + hash(i + 3) * 40, r = 22 + hash(i + 7) * 26; const g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, 'rgba(255,255,255,0.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }
  const t = new THREE.CanvasTexture(c); return t; })();
function makeClouds(n, spread, y, col = 0xffffff, size = 40, op = 0.8, seed = 0) { const g = new THREE.Group();
  for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({map: puffTex, color: col, transparent: true, opacity: op, depthWrite: false, fog: false}));
    const k = size * (0.6 + hash(i + seed) * 0.9); s.scale.set(k * 1.8, k, 1); s.position.set((hash(i * 2 + seed) - .5) * spread, y + hash(i * 3 + seed) * size * 0.6, (hash(i * 5 + seed) - .5) * spread); g.add(s); } return g; }
function driftClouds(g, t, sp = 0.5) { g.children.forEach((s, i) => s.position.x += 0 * i); g.position.x = (t * sp) % 1e6; }
function makeMoon(r = 8) { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), new THREE.MeshBasicMaterial({color: 0xf2efe0, fog: false})); g.add(m);
  const h = new THREE.Sprite(new THREE.SpriteMaterial({map: dotTex, color: 0xbcc8ff, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending, fog: false})); h.scale.set(r * 7, r * 7, 1); g.add(h); return g; }
// lit window texture for houses
function winTex(cols, rows, base, lit = 0.6, seed = 1, frame = '#e8e2d2') { const c = document.createElement('canvas'); c.width = 48 * cols; c.height = 64 * rows; const x = c.getContext('2d'); x.fillStyle = base; x.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 700; i++) { x.fillStyle = `rgba(0,0,0,${0.03 + hash(i + seed) * 0.07})`; x.fillRect(hash(i + 1 + seed) * c.width, hash(i + 2 + seed) * c.height, 9, 3); }
  for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) { const gx = k * 48, gy = r * 64; x.fillStyle = frame; x.fillRect(gx + 10, gy + 12, 28, 40); const on = hash(r * 17 + k * 5 + seed) < lit;
    x.fillStyle = on ? '#ffd27a' : '#232a31'; x.fillRect(gx + 13, gy + 15, 22, 34); x.fillStyle = frame; x.fillRect(gx + 23, gy + 15, 2, 34); x.fillRect(gx + 13, gy + 30, 22, 2);
    x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(gx + 8, gy + 52, 32, 4); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
function makeCottage(w = 6, d = 5, h = 3.2, wall = '#d8d0c0', roof = 0x3a2a22, lit = 0.8, seed = 1) { const g = new THREE.Group();
  const wm = new THREE.MeshStandardMaterial({map: winTex(Math.max(2, Math.round(w / 2)), 1, wall, lit, seed), roughness: 0.9}); const sm2 = new THREE.MeshStandardMaterial({map: winTex(2, 1, wall, lit, seed + 5), roughness: 0.9});
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [sm2, sm2, M(0x333333), M(0x333333), wm, wm]); b.position.y = h / 2; g.add(b);
  const rs = new THREE.Shape(); rs.moveTo(-w / 2 - 0.3, 0); rs.lineTo(0, h * 0.6); rs.lineTo(w / 2 + 0.3, 0); const rg = new THREE.ExtrudeGeometry(rs, {depth: d + 0.6, bevelEnabled: false}); rg.translate(0, h, -d / 2 - 0.3); g.add(new THREE.Mesh(rg, M(roof)));
  const ch = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.6, 0.6), M(0x6a5a50)); ch.position.set(w * 0.3, h + h * 0.45, 0); g.add(ch);
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.7, 0.08), M(0x4a2e1e)); door.position.set(-w * 0.15, 0.85, d / 2 + 0.03); g.add(door); return g; }
// coastline / cliffs: noisy extruded ring around center, open toward +x
function makeCoast(r0 = 90, r1 = 160, hgt = 14, col = 0x2c3330, seed = 0) { const g = new THREE.Group(); const pts = [];
  for (let i = 0; i <= 64; i++) { const a = i / 64 * Math.PI * 2; pts.push(new THREE.Vector2(Math.cos(a) * r1, Math.sin(a) * r1)); }
  const sh = new THREE.Shape(pts); const hole = new THREE.Path(); for (let i = 64; i >= 0; i--) { const a = i / 64 * Math.PI * 2; const r = r0 * (1 + 0.18 * Math.sin(a * 5 + seed) + 0.1 * Math.sin(a * 11 + seed * 2)); hole.lineTo(Math.cos(a) * r, Math.sin(a) * r); } sh.holes.push(hole);
  const geo = new THREE.ExtrudeGeometry(sh, {depth: hgt, bevelEnabled: true, bevelSize: 3, bevelThickness: 3, bevelSegments: 2, curveSegments: 48}); geo.rotateX(-Math.PI / 2); geo.translate(0, -2, 0);
  const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y > 2) p.setY(i, y + Math.sin(p.getX(i) * 0.08 + seed) * 3 + Math.cos(p.getZ(i) * 0.07) * 2); } geo.computeVertexNormals();
  g.add(new THREE.Mesh(geo, M(col, {flatShading: true, roughness: 1}))); return g; }
function makeLights(n, cx, cz, rx, rz, y = 2, col = 0xffc870, sz = 1.2, seed = 0) { const pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pos[i * 3] = cx + (hash(i + seed) - .5) * rx; pos[i * 3 + 1] = y + hash(i * 3 + seed) * 3; pos[i * 3 + 2] = cz + (hash(i * 7 + seed) - .5) * rz; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); return new THREE.Points(g, new THREE.PointsMaterial({map: dotTex, color: col, size: sz, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false})); }
function makeSailboat(s = 1, hullC = 0x2a2420) { const g = new THREE.Group(); const h = new THREE.Mesh(new THREE.BoxGeometry(5, 1, 1.6), M(hullC)); h.position.y = 0.3; g.add(h);
  const bow = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.6, 4), M(hullC)); bow.rotation.z = -Math.PI / 2; bow.position.set(3.2, 0.3, 0); bow.scale.z = 1; g.add(bow);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 6), M(0x3a2a1a)); mast.position.set(0, 3.5, 0); g.add(mast);
  const sail = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0.1, 6.3, 0), new THREE.Vector3(0.1, 1.2, 0), new THREE.Vector3(2.8, 1.2, 0)]), new THREE.MeshStandardMaterial({color: 0xe8e0cc, side: 2})); sail.geometry.computeVertexNormals(); g.add(sail);
  const sail2 = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-0.1, 5.8, 0), new THREE.Vector3(-0.1, 1.3, 0), new THREE.Vector3(-2.2, 1.3, 0)]), sail.material); sail2.geometry.computeVertexNormals(); g.add(sail2);
  g.scale.setScalar(s); return g; }
function makeSteamer(s = 1) { const g = new THREE.Group(); const h = new THREE.Mesh(new THREE.BoxGeometry(12, 1.8, 2.6), M(0x1f2428)); h.position.y = 0.6; g.add(h);
  const sup = new THREE.Mesh(new THREE.BoxGeometry(5, 1.4, 2.0), M(0xd8d2c4)); sup.position.set(-1, 2.2, 0); g.add(sup);
  const fun = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.55, 2.6, 12), M(0x8a2a1e)); fun.position.set(-0.5, 4.1, 0); g.add(fun);
  const wins = makeLights(10, -1, 1.05, 4.6, 0, 2.0, 0xffd27a, 0.5, 3); wins.geometry.attributes.position.array.forEach((v, i, a) => { if (i % 3 === 1) a[i] = 2.2; }); g.add(wins);
  const smoke = makeClouds(6, 2, 5, 0x9aa0a8, 2.5, 0.5, 11); smoke.children.forEach((c, i) => c.position.set(-0.5 - i * 1.6, 5.5 + i * 0.5, 0)); g.add(smoke); g.userData.smoke = smoke; g.scale.setScalar(s); return g; }
function makeBirds(n, spread, y, seed = 0) { const g = new THREE.Group(); const bm = new THREE.MeshBasicMaterial({color: 0x222222, side: 2});
  for (let i = 0; i < n; i++) { const b = new THREE.Group(); for (const s of [1, -1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.22), bm); w.geometry.translate(0.45, 0, 0); w.rotation.y = s > 0 ? 0 : Math.PI; b.add(w); }
    b.position.set((hash(i + seed) - .5) * spread, y + hash(i * 3 + seed) * 6, (hash(i * 7 + seed) - .5) * spread * 0.5); b.userData.ph = hash(i * 11 + seed) * 6; g.add(b); } return g; }
function flapBirds(g, t, vx = 3) { g.children.forEach((b, i) => { const f = Math.sin(t * 9 + b.userData.ph) * 0.6; b.children[0].rotation.x = 0; b.children[0].rotation.z = f; b.children[1].rotation.z = -f; b.position.x += 0; }); g.position.x = t * vx; }
function makePine(s = 1, col = 0x2f4f2a) { const g = new THREE.Group(); const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.12 * s, 0.2 * s, 2 * s, 6), M(0x5a4030)); tr.position.y = s; g.add(tr);
  for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry((1.4 - k * 0.35) * s, 1.8 * s, 7), M(col, {flatShading: true})); c.position.y = (1.8 + k * 1.0) * s; g.add(c); } return g; }
function makePalm(s = 1) { const g = new THREE.Group(); const c = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.4 * s, 3 * s, 0), new THREE.Vector3(1.0 * s, 6 * s, 0)]);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(c, 8, 0.18 * s, 6), M(0x7a6248))); for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; const f = new THREE.Mesh(new THREE.PlaneGeometry(3 * s, 0.6 * s), M(0x4f7a32, {side: 2})); f.geometry.translate(1.5 * s, 0, 0); f.position.set(1.0 * s, 6 * s, 0); f.rotation.set(0, a, -0.5); g.add(f); } return g; }
function makeBush(s = 1, col = 0x4a6a34, seed = 0) { const g = new THREE.Group(); for (let k = 0; k < 3; k++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry((0.6 + hash(k + seed) * 0.4) * s, 0), M(col, {flatShading: true})); b.position.set((k - 1) * 0.6 * s, 0.4 * s, hash(k + seed + 2) * 0.4 * s); g.add(b); } return g; }
function makeLampPost(lit = true) { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 3.2, 8), M(0x1e2226, {metalness: 0.6})); p.position.y = 1.6; g.add(p);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.5, 0.4), new THREE.MeshStandardMaterial({color: 0xffe2a0, emissive: lit ? 0xffb040 : 0x000000, emissiveIntensity: 0.8})); head.position.y = 3.4; g.add(head); return g; }
function makePoleLine(n, x0, z, step, h = 7) { const g = new THREE.Group(); const tops = []; for (let i = 0; i < n; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, h, 6), M(0x4a3a2a)); p.position.set(x0 + i * step, h / 2, z); g.add(p);
    const ar = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 1.6), M(0x4a3a2a)); ar.position.set(x0 + i * step, h - 0.4, z); g.add(ar); tops.push(new THREE.Vector3(x0 + i * step, h - 0.4, z)); }
  for (const dz of [-0.7, 0.7]) { const pts = []; for (let i = 0; i < n - 1; i++) for (let k = 0; k <= 8; k++) { const a = tops[i], b = tops[i + 1]; const u = k / 8; pts.push(new THREE.Vector3(lerp(a.x, b.x, u), a.y - Math.sin(u * Math.PI) * 0.5, a.z + dz)); }
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({color: 0x222222}))); } return g; }
function makeCart(horse = true) { const g = new THREE.Group(); const wd = M(0x6a4a2a); const box = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.6, 1.4), wd); box.position.y = 1.0; g.add(box);
  for (const x of [-0.7]) for (const z of [0.75, -0.75]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.07, 6, 14), M(0x3a2a1a)); w.position.set(x, 0.55, z); g.add(w); }
  for (const z of [0.4, -0.4]) { const sh = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.06, 0.06), wd); sh.position.set(2.1, 0.9, z); g.add(sh); }
  if (horse) { const hm = M(0x5a3a24); const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 1.3, 4, 8), hm); body.rotation.z = Math.PI / 2; body.position.set(3.0, 1.35, 0); g.add(body);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 1.0, 8), hm); neck.position.set(3.85, 1.85, 0); neck.rotation.z = -0.6; g.add(neck); const head = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.3, 0.3), hm); head.position.set(4.25, 2.2, 0); head.rotation.z = -0.4; g.add(head);
    for (const x of [2.5, 3.5]) for (const z of [0.2, -0.2]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.0, 6), hm); l.position.set(x, 0.5, z); g.add(l); } } return g; }
function makeCar(col = 0x8a9aa8) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.0, 1.8), M(col, {metalness: 0.5, roughness: 0.4})); b.position.y = 0.8; g.add(b);
  const top = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.7, 1.6), M(0x2a3238, {metalness: 0.6, roughness: 0.2})); top.position.set(-0.2, 1.6, 0); g.add(top);
  for (const x of [-1.4, 1.4]) for (const z of [0.85, -0.85]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.3, 12).rotateX(Math.PI / 2), M(0x111111)); w.position.set(x, 0.38, z); g.add(w); } return g; }
function makeLightTower(h = 30) { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.5, h, 8), M(0xb8bcc0, {metalness: 0.6})); p.position.y = h / 2; g.add(p);
  const head = new THREE.Mesh(new THREE.BoxGeometry(3, 1.5, 0.6), M(0x8a8f95)); head.position.y = h; g.add(head); return g; }
function makeWaterTower(h = 30) { const g = new THREE.Group(); const tank = new THREE.Mesh(new THREE.SphereGeometry(5, 20, 14), M(0xe8e8e4, {metalness: 0.3})); tank.scale.y = 0.8; tank.position.y = h; g.add(tank);
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.78; const l = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, h, 6), M(0xb8bcc0)); l.position.set(Math.cos(a) * 3, h / 2, Math.sin(a) * 3); g.add(l); } return g; }
function makeLattice(h, w, col = 0x9a3a2a, step = 6) { const g = new THREE.Group(); const m = M(col, {metalness: 0.4}); for (const [x, z] of [[-w / 2, -w / 2], [w / 2, -w / 2], [-w / 2, w / 2], [w / 2, w / 2]]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.6, h, 0.6), m); p.position.set(x, h / 2, z); g.add(p); }
  for (let y = step; y < h; y += step) for (const s of [-w / 2, w / 2]) { const a = new THREE.Mesh(new THREE.BoxGeometry(w, 0.4, 0.4), m); a.position.set(0, y, s); g.add(a); const b = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, w), m); b.position.set(s, y, 0); g.add(b); } return g; }
function makeSignTex(text, bg = '#1f1a14', fg = '#e8d29a', w = 512, h = 96, font = 'bold 54px serif') { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, w, h); x.strokeStyle = fg; x.lineWidth = 4; x.strokeRect(6, 6, w - 12, h - 12);
  x.fillStyle = fg; x.font = font; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, w / 2, h / 2 + 2); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
function makeSign(text, w, h, bg, fg) { return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({map: makeSignTex(text, bg, fg), roughness: 0.8})); }
function makeFence(n, step = 1.2, col = 0x6a5a48) { const g = new THREE.Group(); const m = M(col); for (let i = 0; i < n; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.1, 0.12), m); p.position.set(i * step, 0.55, 0); g.add(p); }
  for (const y of [0.4, 0.9]) { const r = new THREE.Mesh(new THREE.BoxGeometry(step * (n - 1), 0.08, 0.06), m); r.position.set(step * (n - 1) / 2, y, 0); g.add(r); } return g; }
function makeSteeple(h = 22, col = 0x8a7a6a) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(4, h * 0.6, 4), M(col)); b.position.y = h * 0.3; g.add(b);
  const sp = new THREE.Mesh(new THREE.ConeGeometry(2.6, h * 0.45, 4), M(0x3a3a40)); sp.rotation.y = Math.PI / 4; sp.position.y = h * 0.6 + h * 0.22; g.add(sp); return g; }
