// ===================== KIT STRUCTURES =====================
// ---------- people ----------
K.SKIN = [0xe0b896, 0xc8966e, 0x8a5a3a, 0xf0caa8, 0x6a4028];
K.person = (o = {}) => { const g = new THREE.Group(); const r = K.rnd((o.seed ?? 1) * 7 + 3); const sk = K.mat(o.skin ?? K.SKIN[Math.floor(r() * K.SKIN.length)]);
  const top = K.mat(o.top ?? [0x2e6ab0, 0xc0392b, 0x2a2a2a, 0x7f8c8d, 0x27ae60, 0xd68910, 0x6a4a8a, 0xf0efea][Math.floor(r() * 8)]), bot = K.mat(o.bottom ?? [0x1f2f4a, 0x2a2a2a, 0x5a4a3a, 0x3a3d40][Math.floor(r() * 4)]);
  const hgt = (o.h ?? 1.75) * (o.child ? 0.65 : 1), k = hgt / 1.75; const legL = new THREE.Group(), legR = new THREE.Group(); legL.position.set(0, 0.92 * k, 0.11 * k); legR.position.set(0, 0.92 * k, -0.11 * k);
  [legL, legR].forEach(l => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.075 * k, 0.75 * k, 3, 8), bot); m.position.y = -0.45 * k; l.add(m); K.box3(0.24 * k, 0.08 * k, 0.11 * k, K.mat(0x1a1a1a), 0.04 * k, -0.88 * k, 0, l); g.add(l); });
  const vest = o.vest ? K.mat(0xf28a1a) : top; const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.17 * k, 0.42 * k, 4, 10), vest); torso.scale.set(0.75, 1, 1.1); torso.position.y = 1.22 * k; g.add(torso);
  const armL = new THREE.Group(), armR = new THREE.Group(); armL.position.set(0, 1.44 * k, 0.24 * k); armR.position.set(0, 1.44 * k, -0.24 * k);
  [armL, armR].forEach(a => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.055 * k, 0.55 * k, 3, 8), vest); m.position.y = -0.32 * k; a.add(m); const hnd = new THREE.Mesh(new THREE.SphereGeometry(0.055 * k, 8, 6), sk); hnd.position.y = -0.66 * k; a.add(hnd); g.add(a); });
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.115 * k, 14, 10), sk); head.position.y = 1.66 * k; head.scale.set(0.95, 1.08, 0.9); g.add(head);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.12 * k, 12, 8, 0, K.TAU, 0, Math.PI / 2), K.mat([0x1a1410, 0x4a3020, 0x8a6a3a, 0x2a2a2a][Math.floor(r() * 4)])); hair.position.set(-0.01, 1.69 * k, 0); g.add(hair);
  if (o.hat === 'hard') { const h = new THREE.Mesh(new THREE.SphereGeometry(0.14 * k, 12, 8, 0, K.TAU, 0, Math.PI / 2), K.mat(0xf2c230)); h.position.y = 1.72 * k; g.add(h); K.cyl(0.17 * k, 0.17 * k, 0.02 * k, K.mat(0xf2c230), 12, 0.02 * k, 1.72 * k, 0, g); }
  if (o.hat === 'top' || o.hat === 'bowler') { K.cyl(0.18 * k, 0.18 * k, 0.02 * k, K.mat(0x141414), 14, 0, 1.76 * k, 0, g); K.cyl(0.11 * k, 0.12 * k, (o.hat === 'top' ? 0.22 : 0.12) * k, K.mat(0x141414), 14, 0, 1.76 * k + (o.hat === 'top' ? 0.11 : 0.06) * k, 0, g); }
  if (o.hat === 'cap') { K.cyl(0.12 * k, 0.125 * k, 0.08 * k, K.mat(o.capCol ?? 0x1f2f4a), 12, 0, 1.77 * k, 0, g); K.box3(0.12 * k, 0.02 * k, 0.18 * k, K.mat(o.capCol ?? 0x1f2f4a), 0.12 * k, 1.74 * k, 0, g); }
  if (o.dress) { const d = new THREE.Mesh(new THREE.ConeGeometry(0.32 * k, 0.9 * k, 14, 1, true), top); d.position.y = 0.72 * k; g.add(d); }
  g.userData = {legL, legR, armL, armR, k};
  g.userData.walk = (t, speed = 1) => { const a = Math.sin(t * 6 * speed) * 0.45; legL.rotation.z = a; legR.rotation.z = -a; armL.rotation.z = -a * 0.8; armR.rotation.z = a * 0.8; };
  g.userData.wave = t => { armL.rotation.x = -2.6 + Math.sin(t * 8) * 0.3; }; return g; };
// cheap crowd: instanced simplified figures
K.crowd = (n, area = [20, 10], o = {}) => { const g = new THREE.Group(); const r = K.rnd(o.seed || 5); const bodies = [], heads = [];
  for (let i = 0; i < n; i++) { const x = (r() - .5) * area[0], z = (r() - .5) * area[1], s = 0.9 + r() * 0.2; bodies.push({p: [x, 0, z], s, c: o.cols ? o.cols[i % o.cols.length] : [0x2e6ab0, 0xc0392b, 0x2a2a2a, 0x7f8c8d, 0x27ae60, 0xd68910, 0xf0efea, 0x5a4a3a][Math.floor(r() * 8)], r: r() * K.TAU}); heads.push({p: [x, 1.62 * s, z], s, c: K.SKIN[Math.floor(r() * 5)]}); }
  const bg = new THREE.CapsuleGeometry(0.2, 1.05, 3, 8); bg.translate(0, 0.72, 0); g.add(K.inst(bg, K.mat(0xffffff), bodies)); g.add(K.inst(new THREE.SphereGeometry(0.12, 10, 8), K.mat(0xffffff), heads)); return g; };
// ---------- vegetation ----------
K.TREE = {decid: [0x4f7a32, 0x5f8a3e, 0x3f6a2a], pine: [0x2f4f2a, 0x26422a], autumn: [0xc8702a, 0xd89a2a, 0xa84a2a], palm: [0x4f7a32], dry: [0x8a8a4a, 0x7a7a3a]};
K.treeGeo = { trunk: (() => { const g = new THREE.CylinderGeometry(0.15, 0.25, 1, 6); g.translate(0, 0.5, 0); return g; })(), crown: new THREE.IcosahedronGeometry(1, 1),
  cone: (() => { const g = new THREE.ConeGeometry(1, 1, 7); g.translate(0, 0.5, 0); return g; })() };
// forest(items) each {p:[x,y,z], s}
K.forest = (items, type = 'decid') => { const g = new THREE.Group(); const tr = [], cr = []; const pal = K.TREE[type] || K.TREE.decid;
  items.forEach((it, i) => { const s = it.s ?? 1, h = type === 'pine' ? 3 * s : 2.6 * s; tr.push({p: it.p, s: [s, h, s], c: 0x5a4030});
    if (type === 'pine') { for (let k = 0; k < 3; k++) cr.push({p: [it.p[0], it.p[1] + h * 0.55 + k * 1.6 * s, it.p[2]], s: [(2.4 - k * 0.6) * s, 3.2 * s, (2.4 - k * 0.6) * s], c: pal[(i + k) % pal.length]}); }
    else cr.push({p: [it.p[0], it.p[1] + h + 1.4 * s, it.p[2]], s: [2.2 * s, 2.0 * s, 2.2 * s], r: hash(i) * 6, c: pal[i % pal.length]}); });
  g.add(K.inst(K.treeGeo.trunk, K.mat(0xffffff), tr)); g.add(K.inst(type === 'pine' ? K.treeGeo.cone : K.treeGeo.crown, K.mat(0xffffff, {flatShading: true, roughness: 1}), cr)); return g; };
K.scatter = (n, area, avoid, seed = 1) => { const r = K.rnd(seed), out = []; let tries = 0; while (out.length < n && tries++ < n * 20) { const x = (r() - .5) * area[0] + (area[2] || 0), z = (r() - .5) * area[1] + (area[3] || 0); if (avoid && avoid(x, z)) continue; out.push({p: [x, 0, z], s: 0.7 + r() * 0.6}); } return out; };
K.palm = (s = 1) => { const g = new THREE.Group(); g.add(K.tube([[0, 0, 0], [0.4 * s, 3 * s, 0], [1.0 * s, 6.5 * s, 0]], 0.18 * s, K.mat(0x7a6248), 8, 6));
  for (let k = 0; k < 8; k++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(3.4 * s, 0.7 * s, 4, 1), K.mat(0x4f7a32, {side: 2})); const p = f.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, -Math.pow(p.getX(i) / (1.7 * s) + 1, 2) * 0.35 * s); f.geometry.translate(1.7 * s, 0, 0); f.geometry.computeVertexNormals();
    f.position.set(1.0 * s, 6.5 * s, 0); f.rotation.set(0, k / 8 * K.TAU, -0.45); g.add(f); } return g; };
// ---------- ribbons along curves (roads, rails, rivers) ----------
K.ribbon = (curve, width, mat, o = {}) => { const n = o.seg || Math.max(20, Math.round(curve.getLength() / 4)); const pos = [], uv = [], idx = []; const Lc = curve.getLength();
  for (let i = 0; i <= n; i++) { const u = i / n, p = curve.getPointAt(u), tg = curve.getTangentAt(u); const side = new THREE.Vector3(-tg.z, 0, tg.x).normalize();
    for (const s of [-1, 1]) { const q = p.clone().addScaledVector(side, s * width / 2); pos.push(q.x, q.y + (o.y || 0), q.z); uv.push(s < 0 ? 0 : 1, u * Lc / (o.uvLen || width)); } }
  for (let i = 0; i < n; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat); m.material.side = 2; return m; };
K.road = (curve, lanes = 2, o = {}) => { const w = lanes * 2 * 3.6 + 1.2; const tex = K.T.road(lanes, 1, o.style); const m = new THREE.MeshStandardMaterial({map: tex, roughness: 0.85}); const g = new THREE.Group();
  const r = K.ribbon(curve, w, m, {y: (o.y ?? 0) + 0.08, uvLen: 64}); r.receiveShadow = true; g.add(r); if (o.shoulder !== false) g.add(K.ribbon(curve, w + 3, K.mat(0x6a6a62), {y: (o.y ?? 0) + 0.04})); g.userData.width = w; return g; };
K.rail = (curve, o = {}) => { const g = new THREE.Group(); g.add(K.ribbon(curve, 4.2, new THREE.MeshStandardMaterial({map: K.T.ballast([1, 1]), roughness: 1}), {y: 0.25, uvLen: 8}));
  g.add(K.ribbon(curve, 6, K.mat(0x8a857c, {roughness: 1}), {y: 0.1}));
  const n = Math.round(curve.getLength() / 4); for (const off of [-0.72, 0.72]) { const pts = []; for (let i = 0; i <= n; i++) { const u = i / n, p = curve.getPointAt(u), tg = curve.getTangentAt(u); const side = new THREE.Vector3(-tg.z, 0, tg.x).normalize(); pts.push(p.clone().addScaledVector(side, off).add(K.V(0, 0.42, 0))); }
    g.add(K.tube(pts, 0.07, K.metal(0x9a9ea2, 0.3), n * 2, 4)); } return g; };
K.river = (curve, width, o = {}) => K.ribbon(curve, width, K.mat(o.col ?? 0x3f6a7a, {roughness: 0.15, metalness: 0.25}), {y: o.y ?? 0.05});
// ---------- buildings ----------
K.bld = {};
K.bld.tower = (w, d, h, o = {}) => { const g = new THREE.Group(); const st = o.style || (hash(w + h) > 0.5 ? 'curtain' : 'office'); const base = o.base || ['#8a96a2', '#b8b0a4', '#7a848e', '#c8c4bc', '#5a6a7a'][Math.floor(hash(w * 3 + d) * 5)];
  const mk = (ww, dd, hh, y, seed) => { const tf = new THREE.MeshStandardMaterial({map: K.T.windows(Math.max(2, Math.round(ww / 3)), Math.max(2, Math.round(hh / 3.8)), {base, style: st, lit: o.lit ?? 0.25, seed}), roughness: 0.35, metalness: st === 'curtain' ? 0.4 : 0.1});
    const ts = new THREE.MeshStandardMaterial({map: K.T.windows(Math.max(2, Math.round(dd / 3)), Math.max(2, Math.round(hh / 3.8)), {base, style: st, lit: o.lit ?? 0.25, seed: seed + 1}), roughness: 0.35, metalness: st === 'curtain' ? 0.4 : 0.1}); const roof = K.mat(0x5a5e62);
    const m = new THREE.Mesh(new THREE.BoxGeometry(ww, hh, dd), [ts, ts, roof, roof, tf, tf]); m.position.y = y + hh / 2; g.add(m); K.box3(ww + 0.4, 0.6, dd + 0.4, K.mat(0x6a6e72), 0, y + hh, 0, g); };
  if (o.crown === 'setback') { mk(w, d, h * 0.6, 0, 1); mk(w * 0.75, d * 0.75, h * 0.25, h * 0.6, 3); mk(w * 0.5, d * 0.5, h * 0.15, h * 0.85, 5); } else mk(w, d, h, 0, Math.round(w * 7 + h));
  if (o.crown === 'spire') K.cyl(0.4, 1.2, h * 0.18, K.metal(0xb8bcc0), 8, 0, h + h * 0.09, 0, g);
  if (o.roof !== false) { K.box3(w * 0.3, 3, d * 0.3, K.mat(0x8a8e92), w * 0.15, h + 1.5, 0, g); K.cyl(0.8, 0.8, 2, K.mat(0x8a8e92), 10, -w * 0.25, h + 1, d * 0.2, g); }
  K.box3(w + 0.2, 4.5, d + 0.2, K.mat(0x2a3038, {metalness: 0.5, roughness: 0.2}), 0, 2.25, 0, g); g.userData.h = h; return g; };
K.bld.house = (w = 9, d = 8, o = {}) => { const g = new THREE.Group(); const h = o.floors === 2 ? 5.6 : 3; const wall = o.wall || ['#e8e0cc', '#c8d0d8', '#d8c8a8', '#f0efea', '#a8b8a0'][Math.floor(hash(w + d + (o.seed || 0)) * 5)];
  const wm = new THREE.MeshStandardMaterial({map: K.T.windows(Math.max(2, Math.round(w / 2.4)), o.floors === 2 ? 2 : 1, {base: wall, frame: '#f0efea', style: 'house', lit: o.lit ?? 0.2, seed: o.seed || 3})}); const sm = new THREE.MeshStandardMaterial({map: K.T.windows(2, o.floors === 2 ? 2 : 1, {base: wall, frame: '#f0efea', style: 'house', lit: o.lit ?? 0.2, seed: (o.seed || 3) + 5})});
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [sm, sm, K.mat(0x444444), K.mat(0x444444), wm, wm]); b.position.y = h / 2; g.add(b);
  const roofM = K.mat(o.roof ?? [0x5a3a2e, 0x3a3d40, 0x6a4a3a, 0x2a3a4a][Math.floor(hash(w * 5 + (o.seed || 0)) * 4)], {roughness: 0.9}); const rh = w * 0.32;
  const rf = K.extrude([[-w / 2 - 0.5, 0], [0, rh], [w / 2 + 0.5, 0]], d + 1, roofM); rf.position.y = h; g.add(rf); K.box3(0.7, 1.8, 0.7, K.mat(0x7a5a4a), w * 0.25, h + rh * 0.6, -d * 0.2, g);
  K.box3(1.0, 2.1, 0.1, K.mat(0x5a3a2a), -w * 0.2, 1.05, d / 2 + 0.05, g); if (o.garage) K.box3(3.2, 2.4, 0.1, K.mat(0xd8d8d0), w * 0.25, 1.2, d / 2 + 0.05, g); g.userData.h = h + rh; return g; };
K.bld.historic = (floors = 3, w = 7, d = 12, o = {}) => { const g = new THREE.Group(); const h = floors * 3.6; const base = o.col || ['#8a4a36', '#7a3f2e', '#9a6a4a', '#6e5a48', '#8f7a62', '#b8a888'][Math.floor(hash(w * 3 + floors + (o.seed || 0)) * 6)];
  const fm = new THREE.MeshStandardMaterial({map: K.T.windows(Math.max(2, Math.round(w / 2.2)), floors, {base, frame: '#e8e2d2', style: 'house', lit: o.lit ?? 0.3, seed: o.seed || 1})}); const sm = new THREE.MeshStandardMaterial({map: K.T.brick([2, 2], base)});
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [sm, sm, K.mat(0x3e3834), K.mat(0x3e3834), fm, fm]); b.position.y = h / 2; g.add(b);
  K.box3(w + 0.5, 0.6, d + 0.4, K.mat(0x3e3834), 0, h + 0.1, 0, g); K.box3(w + 0.6, 0.5, 0.5, K.mat(0xcfc6b2), 0, h + 0.15, d / 2 + 0.1, g);
  const nb = Math.max(2, Math.round(w / 1.1)); for (let k = 0; k < nb; k++) K.box3(0.2, 0.45, 0.4, K.mat(0xbfb6a2), -w / 2 + 0.4 + k * (w - 0.8) / (nb - 1), h - 0.25, d / 2 + 0.2, g);
  for (const sx of [-1, 1]) { K.box3(0.8, 1.8, 0.8, K.mat(0x7a3f2e), sx * w * 0.3, h + 1.0, -d * 0.25, g); K.box3(1, 0.15, 1, K.mat(0x5a3a2a), sx * w * 0.3, h + 1.95, -d * 0.25, g); }
  if (o.shop !== false) { K.box3(w - 0.4, 3.0, 0.15, K.mat(0x2a3036, {metalness: 0.5, roughness: 0.2}), 0, 1.6, d / 2 + 0.05, g); K.box3(w - 0.3, 0.15, 0.12, K.mat(0x4a3a2a), 0, 3.1, d / 2 + 0.1, g);
    const aw = K.box3(w * 0.92, 0.12, 1.6, K.mat(o.awning ?? [0x9b2d24, 0x2d5a3a, 0x24456b, 0x6a4a2a][Math.floor(hash(w + (o.seed || 0)) * 4)]), 0, 3.3, d / 2 + 0.8, g); aw.rotation.x = 0.25;
    if (o.sign) { const sg = K.sign(o.sign, Math.min(w * 0.85, 6), 0.9); sg.position.set(0, 4.1, d / 2 + 0.06); g.add(sg); } }
  g.userData.h = h; return g; };
K.bld.warehouse = (w = 40, d = 25, h = 10, o = {}) => { const g = new THREE.Group(); const cm = new THREE.MeshStandardMaterial({map: K.T.corrugated([w / 3, 1], o.col || '#a8acb0'), roughness: 0.6});
  K.box3(w, h, d, cm, 0, h / 2, 0, g); const rf = K.extrude([[-d / 2 - 0.4, 0], [0, d * 0.12], [d / 2 + 0.4, 0]], w + 0.6, K.mat(0x6a6e72)); rf.rotation.y = Math.PI / 2; rf.position.y = h; g.add(rf);
  for (let i = 0; i < Math.floor(w / 9); i++) K.box3(4.2, 4.8, 0.15, K.mat(0x8a8e92), -w / 2 + 5 + i * 9, 2.4, d / 2 + 0.05, g); g.userData.h = h; return g; };
K.bld.hangar = (w = 70, d = 60, h = 22) => { const g = new THREE.Group(); const p = []; for (let i = 0; i <= 20; i++) { const a = Math.PI * i / 20; p.push([Math.cos(a) * w / 2, Math.sin(a) * h]); }
  g.add(K.extrude(p, d, new THREE.MeshStandardMaterial({map: K.T.corrugated([8, 1], '#c8ccd0'), side: 2}))); K.box3(w * 0.8, h * 0.7, 0.3, K.mat(0x8a8e92), 0, h * 0.35, d / 2, g); g.userData.h = h; return g; };
K.bld.factory = (w = 60, d = 40, o = {}) => { const g = new THREE.Group(); K.box3(w, 9, d, new THREE.MeshStandardMaterial({map: K.T.brick([w / 6, 2], '#8a4a36')}), 0, 4.5, 0, g);
  for (let i = 0; i < Math.floor(w / 8); i++) { const t = K.extrude([[0, 0], [8, 0], [8, 3.5], [6.8, 3.5]], d, K.mat(0x6a6e72)); t.position.set(-w / 2 + i * 8, 9, 0); g.add(t); K.box3(0.1, 3.2, d, K.mat(0x9ab4c8, {metalness: 0.4, roughness: 0.2}), -w / 2 + i * 8 + 7.95, 10.6, 0, g); }
  for (let i = 0; i < (o.chimneys ?? 2); i++) K.cyl(1.4, 2.0, 40, new THREE.MeshStandardMaterial({map: K.T.brick([3, 10], '#7a3f2e')}), 16, w / 2 - 6 - i * 10, 20, -d / 2 + 6, g);
  g.userData.chim = K.V(w / 2 - 6, 40, -d / 2 + 6); g.userData.h = 12; return g; };
K.bld.church = (o = {}) => { const g = new THREE.Group(); const sm = new THREE.MeshStandardMaterial({map: K.T.brick([4, 3], o.col || '#9a8a7a')}); K.box3(24, 12, 12, sm, 0, 6, 0, g); const rf = K.extrude([[-6.5, 0], [0, 6], [6.5, 0]], 25, K.mat(0x3a3a40)); rf.rotation.y = Math.PI / 2; rf.position.y = 12; g.add(rf);
  K.box3(6, 22, 6, sm, 12, 11, 0, g); const sp = new THREE.Mesh(new THREE.ConeGeometry(4.2, 16, 4), K.mat(0x3a3a40)); sp.rotation.y = Math.PI / 4; sp.position.set(12, 30, 0); g.add(sp); g.userData.h = 38; return g; };
K.bld.station = (L = 120, w = 50) => { const g = new THREE.Group(); const p = []; for (let i = 0; i <= 24; i++) { const a = Math.PI * i / 24; p.push([Math.cos(a) * w / 2, 8 + Math.sin(a) * 16]); } p.push([-w / 2, 8]);
  const shell = K.extrude(p, L, new THREE.MeshStandardMaterial({color: 0x9ab4c8, metalness: 0.5, roughness: 0.25, transparent: true, opacity: 0.35, side: 2, depthWrite: false})); shell.rotation.y = Math.PI / 2; g.add(shell);
  for (let i = 0; i <= L / 10; i++) { const rib = new THREE.Mesh(new THREE.TorusGeometry(w / 2, 0.35, 6, 24, Math.PI), K.metal(0x3a4a5a)); rib.scale.y = 16 / (w / 2); rib.position.set(-L / 2 + i * 10, 8, 0); rib.rotation.y = Math.PI / 2; g.add(rib); }
  for (const z of [-w / 2, w / 2]) for (let i = 0; i <= L / 10; i++) K.cyl(0.4, 0.4, 8, K.metal(0x3a4a5a), 8, -L / 2 + i * 10, 4, z, g);
  K.box3(16, 22, w + 20, new THREE.MeshStandardMaterial({map: K.T.brick([6, 6], '#a86a4a')}), L / 2 + 8, 11, 0, g); const ck = new THREE.Mesh(new THREE.CircleGeometry(3, 24), K.mat(0xf2efe6)); ck.rotation.y = Math.PI / 2; ck.position.set(L / 2 + 16.1, 17, 0); g.add(ck);
  for (const z of [-w / 2 - 8, w / 2 + 8]) K.box3(6, 34, 6, new THREE.MeshStandardMaterial({map: K.T.brick([2, 8], '#a86a4a')}), L / 2 + 8, 17, z, g);
  for (const z of [-14, -5, 5, 14]) K.box3(L, 1.0, 5, K.mat(0xb9b4aa), 0, 0.5, z, g); g.userData = {h: 34, tracks: [-9.5, 0, 9.5]}; return g; };
K.bld.terminal = (L = 200, d = 50) => { const g = new THREE.Group(); const gl = K.mat(0x5d7a90, {metalness: 0.6, roughness: 0.15}); K.box3(L, 14, d, gl, 0, 7, 0, g); K.box3(L + 10, 1.2, d + 8, K.mat(0xd8dcdf, {metalness: 0.4}), 0, 14.6, 0, g);
  for (let i = 0; i < 12; i++) K.box3(0.4, 14, 0.4, K.mat(0xd8dcdf), -L / 2 + i * L / 11, 7, d / 2 + 0.2, g);
  const jets = []; for (let i = 0; i < 6; i++) { const x = -L / 2 + 20 + i * (L - 40) / 5; const jb = new THREE.Group(); K.box3(3, 3, 22, K.mat(0xc8ccd0, {metalness: 0.4}), 0, 5.5, 0, jb); K.cyl(0.5, 0.5, 4, K.mat(0x8a8e92), 8, 0, 2, 8, jb); jb.position.set(x, 0, d / 2 + 11); g.add(jb); jets.push(jb); }
  g.userData = {gates: jets.map(j => K.V(j.position.x, 0, d / 2 + 45)), h: 15}; return g; };
K.bld.controlTower = (h = 60) => { const g = new THREE.Group(); K.cyl(3, 4.2, h, K.mat(0xe8e6e0), 16, 0, h / 2, 0, g); K.cyl(7, 5.5, 6, K.mat(0x3a5a70, {metalness: 0.6, roughness: 0.1}), 16, 0, h + 3, 0, g); K.cyl(7.6, 7.6, 1.2, K.mat(0xe8e6e0), 16, 0, h + 6.6, 0, g);
  K.cyl(0.3, 0.3, 8, K.mat(0x8a8e92), 6, 0, h + 11, 0, g); const bcn = K.light(0xff3030, 3); bcn.position.y = h + 15; g.add(bcn); g.userData.h = h + 15; return g; };
K.bld.lighthouse = (h = 30) => { const g = new THREE.Group(); const wh = K.mat(0xf0efea), rd = K.mat(0xb8352a); for (let i = 0; i < 6; i++) { const r0 = 3.4 - i * 0.28, r1 = 3.4 - (i + 1) * 0.28; K.cyl(r1, r0, h / 6, i % 2 ? rd : wh, 24, 0, h / 12 + i * h / 6, 0, g); }
  K.cyl(2.6, 2.6, 0.4, K.mat(0x1b2126), 24, 0, h + 0.2, 0, g); K.cyl(1.6, 1.6, 3, K.mat(0xfff3c4, {emissive: 0xffd36a, emissiveIntensity: 0.9, transparent: true, opacity: 0.8}), 20, 0, h + 1.9, 0, g); const dome = new THREE.Mesh(new THREE.SphereGeometry(1.7, 16, 8, 0, K.TAU, 0, Math.PI / 2), K.mat(0x1b2126)); dome.position.y = h + 3.4; g.add(dome);
  const gl = K.light(0xffd36a, 14); gl.position.y = h + 1.9; g.add(gl); g.userData = {h: h + 5, lamp: K.V(0, h + 1.9, 0)}; return g; };
K.cityBlock = (w, d, o = {}) => { const g = new THREE.Group(); const r = K.rnd(o.seed || 1); const nx = Math.max(1, Math.round(w / (o.lot || 30))), nz = Math.max(1, Math.round(d / (o.lot || 30)));
  for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) { if (r() > (o.density ?? 0.9)) continue; const lw = w / nx * (0.7 + r() * 0.25), ld = d / nz * (0.7 + r() * 0.25); const hh = (o.hMin ?? 20) + Math.pow(r(), o.pow ?? 2) * ((o.hMax ?? 160) - (o.hMin ?? 20));
    const t = K.bld.tower(lw, ld, hh, {crown: hh > 120 && r() > 0.6 ? 'setback' : hh > 150 && r() > 0.5 ? 'spire' : 'flat', lit: o.lit, roof: hh < 200}); t.position.set(-w / 2 + (i + 0.5) * w / nx, 0, -d / 2 + (k + 0.5) * d / nz); g.add(t); } return g; };
// ---------- bridges ----------
K.bridge = {};
K._deck = (L, w, y, mat) => { const g = new THREE.Group(); K.box3(L, 1.6, w, mat || K.mat(0x8a8e92), 0, y - 0.8, 0, g); const t = K.T.road(2, 1); t.rotation = Math.PI / 2; t.center.set(0.5, 0.5); t.repeat.set(L / 60, 1);
  g.add(K.plane(L, w - 2, new THREE.MeshStandardMaterial({map: t, roughness: 0.85}), y + 0.02)); for (const z of [w / 2 - 0.3, -w / 2 + 0.3]) K.box3(L, 1.1, 0.3, K.mat(0xb8bcc0), 0, y + 0.55, z, g); return g; };
K.bridge.suspension = (span = 600, o = {}) => { const g = new THREE.Group(); const w = o.width || 28, deckY = o.deckY || 60, tH = o.towerH || 180, side = span * 0.4, col = K.mat(o.col ?? 0xb8402a, {roughness: 0.6});
  g.add(K._deck(span + side * 2, w, deckY)); [-span / 2, span / 2].forEach(x => { for (const z of [w / 2 + 1, -w / 2 - 1]) K.box3(6, tH, 5, col, x, tH / 2, z, g); for (let y = deckY + 20; y < tH; y += (tH - deckY) / 3) K.box3(5, 6, w + 2, col, x, y, 0, g); K.box3(5, 8, w + 2, col, x, tH - 4, 0, g); K.box3(14, 6, w + 14, K.mat(0x8a857c), x, 3, 0, g); });
  const cab = K.metal(o.col ?? 0xb8402a, 0.5); for (const z of [w / 2 + 1, -w / 2 - 1]) { const pts = []; const n = 60; for (let i = 0; i <= n; i++) { const x = -span / 2 - side + i / n * (span + 2 * side); let y;
      if (Math.abs(x) <= span / 2) { const u = x / (span / 2); y = deckY + 6 + (tH - deckY - 6) * u * u; } else { const u = (Math.abs(x) - span / 2) / side; y = lerp(tH, deckY + 2, u); } pts.push(K.V(x, y, z)); }
    g.add(K.tube(pts, 0.9, cab, 120, 6)); for (let x = -span / 2 + 15; x < span / 2; x += 15) { const u = x / (span / 2); const y = deckY + 6 + (tH - deckY - 6) * u * u; g.add(K.beam([x, deckY, z], [x, y, z], 0.18, cab, 4)); } }
  g.userData = {span, deckY, h: tH, len: span + 2 * side}; return g; };
K.bridge.cableStayed = (span = 400, o = {}) => { const g = new THREE.Group(); const w = o.width || 30, deckY = o.deckY || 45, tH = o.towerH || 160, side = span * 0.45; g.add(K._deck(span + 2 * side, w, deckY, K.mat(0xd8dcdf)));
  const tm = new THREE.MeshStandardMaterial({map: K.T.concrete([2, 20])}); const cables = [];
  [-span / 2, span / 2].forEach(x => { for (const s of [1, -1]) g.add(K.boxBeam([x, 0, s * (w / 2 + 4)], [x, tH, s * 1.5], 4, 4, tm)); K.box3(4, 10, 6, tm, x, tH + 2, 0, g); K.box3(5, 3, w + 10, tm, x, deckY - 3, 0, g);
    for (let k = 1; k <= 12; k++) for (const dir of [1, -1]) { const dx = dir * k * (span / 2 - 10) / 12; const ty = tH - 4 - k * 4; cables.push(K.V(x, ty, 0), K.V(x + dx, deckY, w / 2 - 1), K.V(x, ty, 0), K.V(x + dx, deckY, -w / 2 + 1)); } });
  g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(cables), new THREE.LineBasicMaterial({color: 0xe8e8e8}))); g.userData = {span, deckY, h: tH, len: span + 2 * side}; return g; };
K.bridge.arch = (span = 300, o = {}) => { const g = new THREE.Group(); const w = o.width || 24, deckY = o.deckY || 40, rise = o.rise || span * 0.25, am = K.mat(o.col ?? 0x7a8a96, {metalness: 0.5, roughness: 0.45});
  g.add(K._deck(span + 120, w, deckY)); const ay = deckY - 15, arcY = u => ay + rise * 4 * u * (1 - u) * 1.6;
  for (const z of [w / 2 + 1, -w / 2 - 1]) { const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push(K.V((u - 0.5) * span, arcY(u), z)); } g.add(K.tube(pts, 2.2, am, 80, 8));
    for (let i = 1; i < 20; i++) { const u = i / 20; g.add(K.beam([(u - 0.5) * span, deckY, z], [(u - 0.5) * span, arcY(u), z], 0.4, am, 6)); } }
  for (let i = 2; i < 19; i += 2) { const u = i / 20, y = arcY(u); if (y > deckY + 8) K.box3(1, 1, w + 2, am, (u - 0.5) * span, y, 0, g); }
  for (const x of [-span / 2, span / 2]) K.box3(20, ay + 4, w + 10, K.mat(0x8a857c), x, (ay + 4) / 2, 0, g); g.userData = {span, deckY, h: deckY + rise, len: span + 120}; return g; };
K.bridge.truss = (span = 200, o = {}) => { const g = new THREE.Group(); const w = o.width || 12, deckY = o.deckY || 20, h = o.h || 14, n = o.panels || 10, tm = K.mat(o.col ?? 0x5a6a5a, {metalness: 0.5, roughness: 0.5});
  g.add(K._deck(span, w, deckY)); const pw = span / n;
  for (const z of [w / 2, -w / 2]) { g.add(K.boxBeam([-span / 2, deckY + h, z], [span / 2, deckY + h, z], 0.8, 0.8, tm)); g.add(K.boxBeam([-span / 2, deckY, z], [span / 2, deckY, z], 0.9, 0.9, tm));
    for (let i = 0; i <= n; i++) { const x = -span / 2 + i * pw; g.add(K.boxBeam([x, deckY, z], [x, deckY + h, z], 0.6, 0.6, tm)); if (i < n) g.add(K.boxBeam(i < n / 2 ? [x, deckY + h, z] : [x, deckY, z], i < n / 2 ? [x + pw, deckY, z] : [x + pw, deckY + h, z], 0.5, 0.5, tm)); } }
  for (let i = 0; i <= n; i++) K.box3(0.5, 0.5, w, tm, -span / 2 + i * pw, deckY + h, 0, g); for (const x of [-span / 2, span / 2]) K.box3(10, deckY, w + 6, K.mat(0x8a857c), x, deckY / 2, 0, g);
  g.userData = {span, deckY, h: deckY + h, len: span}; return g; };
K.bridge.viaduct = (L = 600, o = {}) => { const g = new THREE.Group(); const w = o.width || 14, deckY = o.deckY || 30, n = o.spans || 10;
  if (o.stone) { const sm = new THREE.MeshStandardMaterial({map: K.T.brick([L / 8, deckY / 4], '#a89a84')}); const pts = [[-L / 2, 0]]; for (let i = 0; i < n; i++) { const x0 = -L / 2 + i * L / n, x1 = x0 + L / n, pier = L / n * 0.18; pts.push([x0 + pier / 2, 0]); for (let k = 0; k <= 12; k++) { const a = Math.PI * k / 12; pts.push([lerp(x0 + pier / 2, x1 - pier / 2, (1 - Math.cos(a)) / 2), deckY * 0.55 + Math.sin(a) * deckY * 0.3]); } pts.push([x1 - pier / 2, 0]); } pts.push([L / 2, 0], [L / 2, deckY], [-L / 2, deckY]);
    g.add(K.extrude(pts, w, sm)); K.box3(L, 1, w + 1, K.mat(0x8a7a64), 0, deckY + 0.5, 0, g); }
  else { const tm = new THREE.MeshStandardMaterial({map: K.T.concrete([1, 6])}); g.add(K._deck(L, w, deckY, K.mat(0xc8c4bc))); for (let i = 0; i <= n; i++) { const x = -L / 2 + i * L / n; K.box3(4, deckY, w * 0.6, tm, x, deckY / 2, 0, g); K.box3(5, 2, w, tm, x, deckY - 2.6, 0, g); } }
  g.userData = {span: L, deckY, h: deckY, len: L}; return g; };
K.bridge.bascule = (span = 80, o = {}) => { const g = new THREE.Group(); const w = o.width || 16, deckY = o.deckY || 10, tm = K.mat(0x3a5a4a, {metalness: 0.4}); const leaves = [];
  for (const s of [1, -1]) { const piv = new THREE.Group(); piv.position.set(-s * span / 2, deckY, 0); g.add(piv); const lf = K._deck(span / 2, w, 0, tm); lf.position.x = s * span / 4; piv.add(lf); leaves.push({piv, s}); const tw = K.bld.historic(4, 10, w + 4, {shop: false, col: '#8a8a7a'}); tw.position.set(-s * (span / 2 + 6), 0, 0); g.add(tw); }
  g.userData = {span, deckY, h: 20, len: span + 30, open: k => leaves.forEach(({piv, s}) => piv.rotation.z = s * k * 1.2)}; return g; };
// ---------- dams, power, industry ----------
K.dam = (w = 380, h = 220, o = {}) => { const g = new THREE.Group(); const cm = new THREE.MeshStandardMaterial({map: K.T.concrete([1, 1]), side: 2}); const curve = o.arch ?? 0.25;
  const pts = []; for (let i = 0; i <= 30; i++) { const u = i / 30; pts.push([(u - 0.5) * w, -curve * w * (1 - Math.pow(2 * u - 1, 2))]); }
  const pos = [], idx = [], uvs = []; const nv = 6; pts.forEach(([x, z]) => { for (let j = 0; j <= nv; j++) { const v = j / nv, y = v * h, th = lerp(h * 0.45, 10, Math.pow(v, 0.7)); pos.push(x, y, z + th * 0.15, x, y, z + th * 0.15 - th); uvs.push(x / 30, y / 30, x / 30, y / 30); } });
  const row = (nv + 1) * 2; for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < nv; j++) { const a = i * row + j * 2, b = a + row; idx.push(a, b, a + 2, b, b + 2, a + 2, a + 1, a + 3, b + 1, b + 1, a + 3, b + 3); if (j === nv - 1) idx.push(a + 2, b + 2, a + 3, b + 2, b + 3, a + 3); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); geo.setIndex(idx); geo.computeVertexNormals(); cm.map.repeat.set(1, 1);
  g.add(new THREE.Mesh(geo, cm)); K.box3(w, 2, 14, K.mat(0x9a958c), 0, h + 1, -curve * w * 0.98 + 2, g);
  for (let i = 0; i < 4; i++) K.box3(14, 30, 14, new THREE.MeshStandardMaterial({map: K.T.concrete([1, 2])}), -w * 0.25 + i * 20, h + 15, -curve * w + 4, g);
  g.userData = {h, w}; return g; };
K.windTurbine = (h = 90, o = {}) => { const g = new THREE.Group(); const wm = K.mat(0xf2f2ee, {roughness: 0.5}); K.cyl(1.4, 2.6, h, wm, 16, 0, h / 2, 0, g); K.box3(9, 3.6, 3.6, wm, 2, h + 1, 0, g);
  const hub = new THREE.Group(); hub.position.set(6.8, h + 1, 0); g.add(hub); const sp = new THREE.Mesh(new THREE.SphereGeometry(1.8, 12, 8), wm); sp.scale.x = 1.4; hub.add(sp);
  for (let k = 0; k < 3; k++) { const piv = new THREE.Group(); piv.rotation.x = k / 3 * K.TAU; hub.add(piv); const b = K.extrude([[-1.6, 0], [1.6, 0], [0.5, h * 0.55], [0, h * 0.58]], 0.4, wm); b.rotation.y = Math.PI / 2; b.position.x = 0.6; piv.add(b); }
  g.userData = {hub, h: h + h * 0.58, spin: t => hub.rotation.x = t * (o.rpm ?? 1.4)}; return g; };
K.pylon = (h = 50) => { const g = new THREE.Group(); const m = K.metal(0x9aa0a6, 0.5); const b = 7, t = 1.6; const corners = y => { const k = lerp(b, t, y / h); return [[k, k], [k, -k], [-k, -k], [-k, k]].map(([x, z]) => K.V(x, y, z)); };
  for (let i = 0; i < 4; i++) g.add(K.beam(corners(0)[i], corners(h)[i], 0.25, m, 4)); for (let y = 0; y < h - 0.1; y += h / 8) { const c0 = corners(y), c1 = corners(y + h / 8); for (let a = 0; a < 4; a++) { g.add(K.beam(c0[a], c1[(a + 1) % 4], 0.1, m, 3)); g.add(K.beam(c0[a], c0[(a + 1) % 4], 0.12, m, 3)); } }
  const arms = []; for (const [y, w] of [[h * 0.72, 11], [h * 0.86, 9], [h, 6]]) { K.box3(0.5, 0.5, w * 2, m, 0, y, 0, g); arms.push(K.V(0, y - 2, w), K.V(0, y - 2, -w)); for (const s of [1, -1]) g.add(K.line([[0, y, s * w], [0, y - 2, s * w]], 0x444444)); }
  g.userData = {h, arms}; return g; };
K.powerLine = (pyls, sag = 6) => { const g = new THREE.Group(); for (let i = 0; i < pyls.length - 1; i++) { const A = pyls[i], B = pyls[i + 1]; A.updateMatrixWorld(true); B.updateMatrixWorld(true); A.userData.arms.forEach((a, k) => { const pa = a.clone().applyMatrix4(A.matrixWorld), pb = B.userData.arms[k].clone().applyMatrix4(B.matrixWorld); g.add(K.line(K.sag(pa, pb, sag), 0x2a2a2a)); }); } return g; };
K.coolingTower = (h = 120) => { const prof = []; for (let i = 0; i <= 24; i++) { const v = i / 24; const throat = 0.72; const r = v < throat ? lerp(0.5, 0.31, Math.pow(v / throat, 0.8)) : lerp(0.31, 0.35, (v - throat) / (1 - throat)); prof.push([h * r, v * h]); }
  const m = K.lathe(prof, new THREE.MeshStandardMaterial({map: K.T.concrete([8, 6]), side: 2}), 40); m.userData.top = K.V(0, h, 0); return m; };
K.powerPlant = (o = {}) => { const g = new THREE.Group(); const tops = []; for (let i = 0; i < (o.towers ?? 2); i++) { const c = K.coolingTower(110); c.position.set(-60 + i * 95, 0, -40); g.add(c); tops.push(K.V(-60 + i * 95, 112, -40)); }
  const f = K.bld.factory(80, 40, {chimneys: 0}); f.position.set(60, 0, 30); g.add(f); K.box3(40, 50, 30, K.mat(0xd8d4cc), 70, 25, -40, g); K.cyl(4, 5, 140, new THREE.MeshStandardMaterial({map: K.T.concrete([3, 20])}), 16, 110, 70, -50, g);
  for (let i = 0; i < 6; i++) K.cyl(8, 8, 14, K.metal(0xc8ccd0, 0.35), 20, -40 + i * 20, 7, 70, g); g.userData = {steam: tops, h: 140}; return g; };
K.tank = (r = 20, h = 16, col = 0xe8e8e4) => { const g = new THREE.Group(); K.cyl(r, r, h, K.metal(col, 0.4), 32, 0, h / 2, 0, g); const top = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 8, 0, K.TAU, 0, 0.25), K.metal(col, 0.4)); top.position.y = h - r * Math.cos(0.25); g.add(top); return g; };
K.silo = (r = 4, h = 24) => { const g = new THREE.Group(); K.cyl(r, r, h, new THREE.MeshStandardMaterial({map: K.T.corrugated([6, 1], '#c8ccd0')}), 20, 0, h / 2, 0, g); const c = new THREE.Mesh(new THREE.ConeGeometry(r * 1.05, r * 0.6, 20), K.metal(0xb8bcc0)); c.position.y = h + r * 0.3; g.add(c); return g; };
K.oilRig = () => { const g = new THREE.Group(); const m = K.mat(0xd8a020, {metalness: 0.3}); for (const [x, z] of [[-20, -20], [20, -20], [-20, 20], [20, 20]]) K.cyl(3, 3, 40, K.mat(0x8a8e92), 12, x, 0, z, g); K.box3(60, 8, 60, m, 0, 22, 0, g); K.box3(30, 14, 30, K.mat(0xf0efea), -10, 33, -10, g);
  const der = K.lattice(50, 8, 0xd8d8d0); der.position.set(15, 26, 10); g.add(der); K.cyl(10, 10, 1, K.mat(0x2a5a3a), 20, -10, 41, -10, g); g.add(K.beam([30, 26, -30], [55, 40, -50], 0.8, m)); g.userData = {flare: K.V(55, 41, -50), h: 76}; return g; };
K.towerCrane = (h = 60, jib = 50) => { const g = new THREE.Group(); g.add(K.lattice(h, 2.4, 0xf2b62a)); const top = new THREE.Group(); top.position.y = h; g.add(top); const j = K.lattice(jib, 1.8, 0xf2b62a); j.rotation.z = -Math.PI / 2; j.position.set(-8, 1, 0); top.add(j);
  K.box3(3, 3, 3, K.mat(0xf2f2ee), 1, -1, 2.5, top); K.box3(8, 3, 3, K.mat(0x8a8e92), -10, 0, 0, top); const trolley = new THREE.Group(); top.add(trolley); trolley.position.x = jib * 0.6; const hook = K.box3(1, 1.2, 1, K.mat(0xf2b62a), 0, -20, 0, trolley); trolley.add(K.line([[0, 0, 0], [0, -19.5, 0]], 0x222222));
  g.userData = {top, trolley, hook, h}; return g; };
K.gantryCrane = (o = {}) => { const g = new THREE.Group(); const m = K.mat(o.col ?? 0x2e86c1, {metalness: 0.4}); const H = 50, gauge = 30;
  for (const x of [-9, 9]) for (const z of [-gauge / 2, gauge / 2]) K.box3(2.2, H, 2.2, m, x, H / 2, z, g); for (const z of [-gauge / 2, gauge / 2]) K.box3(20, 3, 2.2, m, 0, H, z, g); K.box3(2.2, 3, gauge, m, -9, H, 0, g); K.box3(2.2, 3, gauge, m, 9, H, 0, g);
  K.box3(4, 3.2, 120, m, 0, H + 6, 20, g); K.box3(5, 5, 6, K.mat(0xf0efea), 0, H + 2, 30, g); const a = K.lattice(26, 3, o.col ?? 0x2e86c1); a.position.set(0, H + 3, -8); g.add(a);
  g.add(K.beam([0, H + 29, -8], [0, H + 8, 70], 0.3, m)); g.add(K.beam([0, H + 29, -8], [0, H + 8, -40], 0.3, m)); const tr = new THREE.Group(); tr.position.set(0, H + 4, 40); g.add(tr); K.box3(3, 2, 3, K.mat(0x8a8e92), 0, 0, 0, tr); const spreader = K.box3(12.5, 1, 2.5, K.mat(0xf2b62a), 0, -18, 0, tr); tr.add(K.line([[0, 0, 0], [0, -17.5, 0]]));
  g.userData = {trolley: tr, spreader, h: H + 30}; return g; };
K.excavator = (col = 0xf2b62a) => { const g = new THREE.Group(); const m = K.mat(col, {roughness: 0.5}); K.box3(4.5, 1.0, 3.2, K.mat(0x2a2a2a), 0, 0.5, 0, g); const body = new THREE.Group(); body.position.y = 1.2; g.add(body); K.box3(3.6, 1.6, 2.8, m, -0.3, 0.8, 0, body); K.box3(1.6, 1.8, 1.2, K.mat(0x1c2a36, {metalness: 0.5}), 0.9, 1.6, 0.8, body);
  const boom = new THREE.Group(); boom.position.set(1.2, 1.2, -0.4); body.add(boom); K.box3(5, 0.6, 0.5, m, 2.4, 1.4, 0, boom).rotation.z = 0.55; const arm = new THREE.Group(); arm.position.set(4.6, 2.8, 0); boom.add(arm); K.box3(0.5, 3.4, 0.45, m, 0.6, -1.4, 0, arm).rotation.z = 0.3; K.box3(1.2, 1.0, 1.3, K.mat(0x3a3a3a), 1.0, -3.2, 0, arm);
  g.userData = {body, boom, arm}; return g; };
K.trafficLight = () => { const g = new THREE.Group(); K.cyl(0.12, 0.15, 5, K.mat(0x2a2a2a), 8, 0, 2.5, 0, g); K.box3(0.4, 1.2, 0.4, K.mat(0x1a1a1a), 0, 5.2, 0, g);
  const ls = [0xff2a2a, 0xffc020, 0x2aff6a].map((c, i) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.05, 10), K.mat(c, {emissive: c, emissiveIntensity: 0.15, unique: true})); l.rotation.z = Math.PI / 2; l.position.set(0.21, 5.6 - i * 0.38, 0); g.add(l); return l; });
  g.userData.set = k => ls.forEach((l, i) => l.material.emissiveIntensity = i === k ? 1.6 : 0.08); return g; };
K.streetLight = (lit = false) => { const g = new THREE.Group(); K.cyl(0.1, 0.16, 9, K.metal(0x8a8e92, 0.4), 8, 0, 4.5, 0, g); g.add(K.beam([0, 9, 0], [1.8, 9.3, 0], 0.08, K.metal(0x8a8e92))); K.box3(0.9, 0.2, 0.45, K.mat(0xe8e8e0, {emissive: lit ? 0xffd890 : 0x000000}), 1.9, 9.2, 0, g); return g; };
K.signGantry = (w = 30, text = 'EXIT 12') => { const g = new THREE.Group(); const m = K.metal(0x9aa0a6); for (const z of [-w / 2, w / 2]) K.cyl(0.4, 0.4, 8, m, 8, 0, 4, z, g); K.box3(0.8, 0.8, w, m, 0, 8, 0, g); const s = K.sign(text, 8, 2.6, {bg: '#106a3a', fg: '#ffffff', font: 'bold 70px InterX, sans-serif'}); s.rotation.y = Math.PI / 2; s.position.set(0.5, 9.4, w * 0.2); g.add(s); return g; };
K.tunnelPortal = (w = 14, h = 9) => { const g = new THREE.Group(); const cm = new THREE.MeshStandardMaterial({map: K.T.concrete([4, 2])}); const sh = new THREE.Shape(); sh.moveTo(-w / 2 - 6, 0); sh.lineTo(w / 2 + 6, 0); sh.lineTo(w / 2 + 6, h + 6); sh.lineTo(-w / 2 - 6, h + 6); sh.lineTo(-w / 2 - 6, 0);
  const hole = new THREE.Path(); hole.moveTo(-w / 2, 0); hole.lineTo(-w / 2, h * 0.55); hole.absarc(0, h * 0.55, w / 2, Math.PI, 0, true); hole.lineTo(w / 2, 0); sh.holes.push(hole); const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, {depth: 2, bevelEnabled: false}), cm); m.rotation.y = Math.PI / 2; g.add(m);
  const inside = new THREE.Mesh(new THREE.CylinderGeometry(w / 2, w / 2, 60, 24, 1, true, 0, Math.PI), K.mat(0x111111, {side: 2})); inside.rotation.set(0, 0, Math.PI / 2); inside.position.set(-30, h * 0.55, 0); g.add(inside); return g; };
K.helipad = () => { const g = new THREE.Group(); K.cyl(10, 10, 0.4, K.mat(0x3a3b3e), 32, 0, 0.2, 0, g); const h = K.sign('H', 8, 8, {bg: '#3a3b3e', fg: '#f2f2ee', font: 'bold 110px InterX', border: false, w: 128, h: 128}); h.rotation.x = -Math.PI / 2; h.position.y = 0.42; g.add(h); return g; };
