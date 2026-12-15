// ===================== KIT: MILITARY & FORTIFICATIONS (general shapes only, for history / how-it-works explainers) =====================
K.MIL = {olive: 0x4f5a3a, sand: 0xb8a57a, grey: 0x7f878e, navy: 0x5d6a74, dark: 0x3a4046};
// ---------- jet fighter (generic, faces +x) ----------
K.veh.fighter = (o = {}) => { const g = new THREE.Group(); const L = o.len || 16, D = 1.5; const m = K.mat(o.col ?? K.MIL.grey, {metalness: 0.35, roughness: 0.45}), dk = K.mat(0x2a2e33, {metalness: 0.5, roughness: 0.4});
  const prof = []; for (let i = 0; i <= 24; i++) { const v = i / 24; let r = D / 2; if (v < 0.3) r *= Math.pow(Math.sin(v / 0.3 * Math.PI / 2), 0.7); if (v > 0.85) r *= lerp(1, 0.75, (v - 0.85) / 0.15); prof.push([Math.max(0.02, r), v * L]); }
  const fus = K.lathe(prof, m, 20); fus.rotation.z = Math.PI / 2; fus.position.x = L / 2; g.add(fus);
  const can = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 10), K.mat(0x26404f, {metalness: 0.7, roughness: 0.08})); can.scale.set(2.6, 0.9, 0.9); can.position.set(L * 0.27, D * 0.42, 0); g.add(can);
  const wingM = K.mat(o.col ?? K.MIL.grey, {metalness: 0.3, roughness: 0.5}); const span = o.span || 10;
  for (const s of [1, -1]) { const w = K.extrude([[1.5, 0], [-2.4, span / 2], [-3.6, span / 2], [-4.2, 0]], 0.25, wingM); w.rotation.x = Math.PI / 2; w.scale.y = s; w.position.set(0, -0.15, 0); g.add(w);
    const st = K.extrude([[-4.6, 0], [-6.6, 2.6], [-7.4, 2.6], [-7.6, 0]], 0.18, wingM); st.rotation.x = Math.PI / 2; st.scale.y = s; st.position.set(0, 0, 0); g.add(st);
    const fin = K.extrude([[-4.8, 0], [-6.9, 3.0], [-7.6, 3.0], [-7.7, 0]], 0.16, wingM); fin.position.set(0, D * 0.35, s * (o.twinTail === false ? 0 : 0.7)); fin.rotation.x = s * 0.18; g.add(fin); if (o.twinTail === false) break; }
  for (const s of [1, -1]) { const intake = K.box3(3.2, 0.9, 0.6, dk, L * 0.05, -0.15, s * 0.95, g); }
  const noz = K.cyl(0.55, 0.65, 1.0, dk, 16, -L / 2 + 0.2, 0, 0, g); noz.rotation.z = Math.PI / 2;
  const ab = K.sprite(0xff9a3a, 2.4, 0.9); ab.position.set(-L / 2 - 1.0, 0, 0); ab.visible = !!o.burner; g.add(ab);
  g.userData = {len: L, burner: on => ab.visible = on, groundY: 1.9};
  if (o.gear !== false) { const gear = new THREE.Group(); for (const [x, z] of [[L * 0.3, 0], [-1.5, 1.4], [-1.5, -1.4]]) { K.cyl(0.08, 0.08, 1.4, dk, 8, x, -1.0, z, gear); const wh = K.wheel(0.35, 0.22); wh.position.set(x, -1.6, z); gear.add(wh); } g.add(gear); g.userData.setGear = d => { gear.visible = d > 0.05; gear.scale.y = Math.max(0.01, d); }; }
  return g; };
// ---------- WWII-style prop fighter ----------
K.veh.warbird = (o = {}) => { const g = new THREE.Group(); const L = 9.5; const m = K.mat(o.col ?? K.MIL.olive, {roughness: 0.6, metalness: 0.2});
  const prof = []; for (let i = 0; i <= 20; i++) { const v = i / 20; let r = 0.62; if (v > 0.7) r *= lerp(1, 0.25, (v - 0.7) / 0.3); if (v < 0.1) r *= lerp(0.85, 1, v / 0.1); prof.push([r, v * L]); }
  const fus = K.lathe(prof, m, 18); fus.rotation.z = Math.PI / 2; fus.position.x = L / 2 - 0.5; g.add(fus);
  for (const s of [1, -1]) { const w = K.extrude([[1.2, 0], [0.4, 5.6], [-0.6, 5.6], [-1.0, 0]], 0.22, m); w.rotation.x = Math.PI / 2; w.scale.y = s; w.position.set(1.2, -0.2, 0); g.add(w);
    const t = K.extrude([[-0.2, 0], [-0.8, 1.8], [-1.4, 1.8], [-1.6, 0]], 0.12, m); t.rotation.x = Math.PI / 2; t.scale.y = s; t.position.set(-L / 2 + 1.2, 0.2, 0); g.add(t); }
  const fin = K.extrude([[0, 0], [-0.9, 1.6], [-1.5, 1.6], [-1.7, 0]], 0.12, m); fin.position.set(-L / 2 + 1.4, 0.3, 0); g.add(fin);
  const can = new THREE.Mesh(new THREE.SphereGeometry(0.45, 12, 8), K.mat(0x2a3e4c, {metalness: 0.6, roughness: 0.1})); can.scale.set(2, 0.9, 0.9); can.position.set(0.6, 0.55, 0); g.add(can);
  const spin = K.cyl(0.25, 0.05, 0.6, K.mat(0x2a2a2a), 12, L / 2 + 0.1, 0, 0, g); spin.rotation.z = -Math.PI / 2; const prop = new THREE.Group(); prop.position.x = L / 2; g.add(prop);
  for (let k = 0; k < 3; k++) { const b = K.box3(0.06, 1.5, 0.2, K.mat(0x1a1a1a), 0, 0.75, 0); const h = new THREE.Group(); h.add(b); h.rotation.x = k * K.TAU / 3; prop.add(h); }
  g.userData = {len: L, spin: t => prop.rotation.x = t * 40}; return g; };
// ---------- tank (generic, faces +x) ----------
K.veh.tank = (o = {}) => { const g = new THREE.Group(); const col = o.col ?? K.MIL.olive, m = K.mat(col, {roughness: 0.7, metalness: 0.15}), dk = K.mat(0x2a2c2a, {roughness: 0.9}); const L = o.len || 8, W = 3.6;
  const hull = K.extrude([[-L / 2, 0.5], [L / 2 - 0.9, 0.5], [L / 2, 1.1], [L / 2 - 1.2, 1.9], [-L / 2 + 0.3, 1.9], [-L / 2, 1.5]], W - 1.0, m); g.add(hull);
  for (const s of [1, -1]) { const tr = K.extrude([[-L / 2 + 0.2, 0], [L / 2 - 0.4, 0], [L / 2 + 0.1, 0.6], [L / 2 - 0.2, 1.05], [-L / 2 + 0.1, 1.05], [-L / 2 - 0.2, 0.6]], 0.6, dk); tr.position.z = s * (W / 2 - 0.3); g.add(tr);
    for (let i = 0; i < 6; i++) { const wh = K.cyl(0.38, 0.38, 0.62, K.mat(0x3a3c38), 14, -L / 2 + 0.9 + i * (L - 1.8) / 5, 0.45, s * (W / 2 - 0.3)); wh.rotation.x = Math.PI / 2; g.add(wh); }
    K.box3(L - 0.2, 0.08, 0.7, m, 0, 1.12, s * (W / 2 - 0.3), g); }
  const tur = new THREE.Group(); tur.position.set(-0.3, 1.9, 0); g.add(tur); const tb = K.extrude([[-1.6, 0], [1.4, 0], [1.9, 0.4], [1.3, 0.85], [-1.5, 0.85], [-1.8, 0.4]], 2.6, m); tur.add(tb);
  const barrel = K.cyl(0.11, 0.14, o.barrel || 4.6, m, 12, 1.8 + (o.barrel || 4.6) / 2, 0.45, 0, tur); barrel.rotation.z = Math.PI / 2; K.cyl(0.4, 0.4, 0.3, dk, 14, 0.2, 1.0, 0.5, tur);
  g.userData = {len: L, turret: tur, aim: a => tur.rotation.y = a, spin: t => {}}; return g; };
// ---------- military jeep (light utility vehicle) ----------
K.veh.jeep = (o = {}) => { const g = new THREE.Group(); const m = K.mat(o.col ?? K.MIL.olive, {roughness: 0.7}); K.box3(3.4, 0.7, 1.6, m, 0, 0.85, 0, g); K.box3(1.1, 0.35, 1.5, m, 1.1, 1.35, 0, g); K.box3(0.06, 0.5, 1.4, K.mat(0x2a2a2a), 0.5, 1.5, 0, g);
  for (const [x, z] of [[1.15, 0.8], [1.15, -0.8], [-1.1, 0.8], [-1.1, -0.8]]) { const w = K.wheel(0.38, 0.28); w.position.set(x, 0.38, z); g.add(w); } K.cyl(0.32, 0.32, 0.2, K.mat(0x2a2a2a), 12, -1.75, 1.1, 0, g).rotation.z = Math.PI / 2; g.userData = {len: 3.4}; return g; };
// ---------- fortifications ----------
K.bld.starFort = (o = {}) => { const g = new THREE.Group(); const R = o.r || 90, n = o.points || 5, H = o.h || 9; const stone = new THREE.MeshStandardMaterial({map: K.T.brick([20, 2], o.col || '#8f8270'), roughness: 0.95}); const grass = K.mat(0x6b8f45, {roughness: 1});
  const pts = []; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * K.TAU + Math.PI / 2; const r = i % 2 ? R * 0.62 : R; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
  const outer = new THREE.Shape(pts.map(p => new THREE.Vector2(...p))); const inner = new THREE.Path(pts.map(p => new THREE.Vector2(p[0] * 0.8, p[1] * 0.8)).reverse()); outer.holes.push(inner);
  const wall = new THREE.Mesh(new THREE.ExtrudeGeometry(outer, {depth: H, bevelEnabled: false}), stone); wall.rotation.x = -Math.PI / 2; g.add(wall);
  const top = new THREE.Mesh(new THREE.ShapeGeometry(outer), grass); top.rotation.x = -Math.PI / 2; top.position.y = H + 0.05; g.add(top);
  const yard = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(pts.map(p => new THREE.Vector2(p[0] * 0.8, p[1] * 0.8)))), K.mat(0x9a8a66, {roughness: 1})); yard.rotation.x = -Math.PI / 2; yard.position.y = 0.1; g.add(yard);
  if (o.moat !== false) { const ms = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0] * 1.25, p[1] * 1.25))); ms.holes.push(new THREE.Path(pts.map(p => new THREE.Vector2(...p)).reverse())); const moat = new THREE.Mesh(new THREE.ShapeGeometry(ms), K.mat(0x3f6a7a, {roughness: 0.2, metalness: 0.2})); moat.rotation.x = -Math.PI / 2; moat.position.y = 0.15; g.add(moat); }
  for (let i = 0; i < 4; i++) { const b = K.bld.historic(2, 14, 8, {seed: i + 60, shop: false}); const a = i / 4 * K.TAU + 0.4; b.position.set(Math.cos(a) * R * 0.32, 0, Math.sin(a) * R * 0.32); b.rotation.y = -a; g.add(b); }
  const pole = K.cyl(0.15, 0.2, 18, K.mat(0xdddddd), 8, 0, 9, 0, g); const flag = K.box3(3, 2, 0.05, K.mat(o.flag ?? 0xb0302a), 1.5, 16.5, 0, g);
  for (let i = 0; i < n; i++) { const a = (i * 2) / (n * 2) * K.TAU + Math.PI / 2; for (const d of [-0.04, 0.04]) { const c = K.cyl(0.25, 0.3, 2.6, K.mat(0x2a2a2a), 10, Math.cos(a + d) * R * 0.88, H + 0.8, -Math.sin(a + d) * R * 0.88, g); c.rotation.set(0, -a, Math.PI / 2); } }
  g.userData = {r: R, h: H}; return g; };
K.bld.bunker = (o = {}) => { const g = new THREE.Group(); const cm = new THREE.MeshStandardMaterial({map: K.T.concrete([2, 1]), color: 0xb8b2a6, roughness: 1}); const w = o.w || 12, d = o.d || 9, h = o.h || 4;
  K.box3(w, h, d, cm, 0, h / 2, 0, g); K.box3(w + 1.2, 0.8, d + 1.2, cm, 0, h + 0.4, 0, g); K.box3(w * 0.6, 0.35, 0.3, K.mat(0x111111), 0, h * 0.62, d / 2 + 0.05, g);
  const berm = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8, 0, K.TAU, 0, Math.PI / 2), K.mat(0x6b7a4a, {roughness: 1})); berm.scale.set(w * 0.75, h * 0.9, d * 0.8); berm.position.z = -d * 0.25; g.add(berm); return g; };
K.bld.castle = (o = {}) => { const g = new THREE.Group(); const s = new THREE.MeshStandardMaterial({map: K.T.brick([10, 3], o.col || '#9a9080'), roughness: 1}); const W = o.w || 60, H = o.h || 12;
  for (const [x, z, rw, rd] of [[0, W / 2, W, 3], [0, -W / 2, W, 3], [W / 2, 0, 3, W], [-W / 2, 0, 3, W]]) { K.box3(rw, H, rd, s, x, H / 2, z, g); const n = Math.round(Math.max(rw, rd) / 3); for (let i = 0; i < n; i += 2) K.box3(rw > rd ? 1.5 : 3.2, 1.4, rw > rd ? 3.2 : 1.5, s, rw > rd ? -rw / 2 + i * 3 + 0.75 : x, H + 0.7, rw > rd ? z : -rd / 2 + i * 3 + 0.75, g); }
  for (const [x, z] of [[W / 2, W / 2], [-W / 2, W / 2], [W / 2, -W / 2], [-W / 2, -W / 2]]) { K.cyl(5, 5.5, H * 1.5, s, 18, x, H * 0.75, z, g); const r = new THREE.Mesh(new THREE.ConeGeometry(6, 7, 18), K.mat(0x4a3a3a)); r.position.set(x, H * 1.5 + 3.5, z); g.add(r); }
  K.box3(W * 0.35, H * 2.2, W * 0.35, s, -W * 0.1, H * 1.1, -W * 0.1, g); K.box3(6, 7, 1.2, K.mat(0x3a2a1a), 0, 3.5, W / 2 + 0.9, g); g.userData = {w: W, h: H}; return g; };
K.bld.shelter = (o = {}) => { const g = new THREE.Group(); const cm = new THREE.MeshStandardMaterial({map: K.T.concrete([3, 2]), color: 0xa8a69e}); const w = o.w || 24, L = o.len || 34;
  const arch = new THREE.Shape(); arch.moveTo(-w / 2, 0); arch.absarc(0, 0, w / 2, Math.PI, 0, true); arch.lineTo(w / 2 - 1.2, 0); arch.absarc(0, 0, w / 2 - 1.2, 0, Math.PI, false); arch.lineTo(-w / 2, 0);
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(arch, {depth: L, bevelEnabled: false}), cm); m.position.z = -L / 2; m.scale.y = 0.62; g.add(m); K.box3(w, w * 0.31, 0.6, K.mat(0x5a6066, {metalness: 0.4}), 0, w * 0.155, -L / 2, g); return g; };
// ---------- sets ----------
K.set.airbase = (o = {}) => { const g = K._setup(new THREE.Group(), o.env || 'day'); g.add(K.plane(8000, 8000, new THREE.MeshStandardMaterial({map: K.T.grass([200, 200]), roughness: 1}), 0));
  const rw = K.plane(50, 3000, new THREE.MeshStandardMaterial({map: K.T.runway(1), roughness: 0.85}), 0.1); rw.rotation.z = Math.PI / 2; g.add(rw); const tw = K.plane(2600, 24, K.mat(0x4a4b4e), 0.08); tw.position.z = -160; g.add(tw);
  const apron = K.plane(900, 200, new THREE.MeshStandardMaterial({map: K.T.concrete([36, 8])}), 0.06); apron.position.z = -320; g.add(apron);
  const jets = []; for (let i = 0; i < 10; i++) { const s = K.bld.shelter(); s.position.set(-420 + i * 90, 0, -470); g.add(s); const f = K.veh.fighter({col: o.col}); f.rotation.y = Math.PI / 2; f.position.set(-420 + i * 90, f.userData.groundY, i % 3 ? -440 : -380); g.add(f); jets.push(f); }
  const ct = K.bld.controlTower(40); ct.position.set(520, 0, -300); g.add(ct); for (let i = 0; i < 3; i++) { const h = K.bld.hangar(80, 60, 22); h.position.set(-700 - i * 110, 0, -380); g.add(h); }
  for (let x = -1300; x < 1300; x += 12) K.cyl(0.08, 0.08, 2.5, K.mat(0x8a8e92), 4, x, 1.25, -640, g); g.add(K.line([[-1300, 2.2, -640], [1300, 2.2, -640]], 0x8a8e92));
  g.add(K.forest(K.scatter(500, [6000, 2400], (x, z) => Math.abs(z) < 700, 37).map(it => ({p: it.p, s: 3 + it.s * 2})), 'pine'));
  const tk = K.veh.fighter({col: o.col}); tk.rotation.y = 0; g.add(tk); g.userData.taker = tk; g.userData.jets = jets; g.userData.paths.takeoff = new THREE.CatmullRomCurve3([K.V(-1300, 0, 0), K.V(-200, 0, 0), K.V(300, 0, 0), K.V(900, 120, 0), K.V(2000, 450, 0)]);
  g.userData.takeoff = u => { const c = g.userData.paths.takeoff; const uu = clamp(u); const p = c.getPointAt(uu), q = c.getPointAt(Math.min(1, uu + 0.003)); tk.position.copy(p); tk.position.y += tk.userData.groundY; tk.rotation.set(0, 0, Math.atan2(q.y - p.y, q.x - p.x)); tk.userData.burner(uu > 0.15 && uu < 0.8); tk.userData.setGear(p.y > 20 ? clamp(1 - (p.y - 20) / 30) : 1); };
  g.userData.takeoff(0.05); const cl = K.cloudLayer(14, 6000, 600, 0xffffff, 300, 0.85, 41); g.add(cl); g.userData.ups.push(t => cl.position.x = t * 4);
  g.userData.anchors = {runway: K.V(0, 0, 0), shelters: K.V(0, 8, -460), tower: K.V(520, 40, -300)}; return g; };
K.set.navalBase = (o = {}) => { const g = K._setup(new THREE.Group(), o.env || 'overcast'); const sea = K.sea(6000, 100, 0x3a5a6a); sea.position.z = 2000; g.add(sea);
  K.box3(1600, 5, 500, new THREE.MeshStandardMaterial({map: K.T.concrete([60, 20]), color: 0xa8a49c}), 0, -1, -250, g); const land = K.plane(9000, 5000, K.mat(0x6f7a5a), -0.3); land.position.z = -3000; g.add(land);
  const ships = []; for (let i = 0; i < 4; i++) { const pier = K.box3(20, 3, 260, new THREE.MeshStandardMaterial({map: K.T.concrete([2, 20])}), -480 + i * 300, 0, 130, g); const s = K.veh.ship(i === 1 ? 'carrier' : 'warship', {seed: i, wake: false}); s.rotation.y = Math.PI / 2; s.position.set(-480 + i * 300 + 40, 0, 150); g.add(s); ships.push(s); }
  for (let i = 0; i < 5; i++) { const w = K.bld.warehouse(90, 40, 16, {col: '#9aa2a8'}); w.position.set(-600 + i * 260, 0, -300); g.add(w); } for (let i = 0; i < 3; i++) { const c = K.towerCrane(55, 45); c.position.set(-350 + i * 300, 1.5, -20); g.add(c); }
  const cl = K.cloudLayer(16, 6000, 500, 0xe8ecef, 300, 0.85, 43); g.add(cl); g.userData.ups.push(t => { sea.userData.update(t, 0.5); cl.position.x = t * 3; }); g.userData.ships = ships; g.userData.anchors = {carrier: K.V(-140, 20, 150), piers: K.V(0, 5, 120)}; return g; };
K.set.fortress = (o = {}) => { const g = K._setup(new THREE.Group(), o.env || 'golden'); const hf = (x, z) => Math.max(-6, Math.min(12, (-z - 150) * 0.08 + K.fbm(x * 0.004, z * 0.004) * 30 - 8));
  g.add(K.terrain(5000, 120, hf, K.landCol)); const sea = K.sea(6000, 90); sea.position.y = -1; g.add(sea); const fort = K.bld.starFort({r: o.r || 90}); fort.position.set(0, hf(0, -300) + 0.2, -300); g.add(fort);
  for (let i = 0; i < 3; i++) { const s = K.veh.ship(i ? 'clipper' : 'liner', {seed: i + 5}); s.position.set(-500 + i * 420, 0, 300 + i * 120); s.rotation.y = 0.3 * i; g.add(s); }
  for (let i = 0; i < 24; i++) { const h = K.bld.house(9, 8, {seed: i}); const x = -900 + (i % 12) * 60, z = -700 - Math.floor(i / 12) * 60; h.position.set(x, hf(x, z), z); g.add(h); }
  const cl = K.cloudLayer(12, 5000, 450, 0xffffff, 260, 0.85, 47); g.add(cl); g.userData.ups.push(t => { sea.userData.update(t, 0.6); cl.position.x = t * 3; }); g.userData.fort = fort; g.userData.anchors = {fort: K.V(0, 10, -300)}; return g; };
// ===================== INFRASTRUCTURE EXTRAS =====================
// bridgeBay: a big bridge across a bay with hills, a city and moving traffic. type: suspension | cableStayed | arch | truss
K.set.bridgeBay = (o = {}) => { const g = K._setup(new THREE.Group(), o.env || 'golden'); const span = o.span || 1280, type = o.type || 'suspension';
  const br = K.bridge[type](span, {col: o.col}); br.rotation.y = Math.PI / 2; g.add(br); const L = br.userData.len || span * 1.8, deckY = br.userData.deckY || 60;
  const sea = K.sea(9000, 110, 0x2a5a74); g.add(sea);
  const hf = (x, z) => { const d = Math.abs(z) - L / 2 + 40; return d < 0 ? -8 : Math.min(deckY + 120, d * 0.35 + K.fbm(x * 0.002, z * 0.002) * 160 - 10); };
  const land = K.terrain(9000, 140, hf, K.landCol); land.position.y = -0.5; g.add(land);
  for (const s of [1, -1]) { const ap = new THREE.CatmullRomCurve3([K.V(0, deckY, s * L / 2), K.V(0, deckY * 0.7, s * (L / 2 + 250)), K.V(-60, hf(-60, s * (L / 2 + 700)) + 1, s * (L / 2 + 700))]); g.add(K.road(ap, 2, {shoulder: false})); }
  const city = K.cityBlock(900, 500, {seed: 51, hMax: 180, lot: 50, density: 0.8}); city.position.set(600, hf(600, -L / 2 - 400), -L / 2 - 420); g.add(city);
  const cars = []; for (let i = 0; i < 40; i++) { const c = i % 7 ? K.veh.car([0xc0392b, 0x2e6ab0, 0xf2f2ee, 0x2a2a2a, 0x7f8c8d][i % 5], ['sedan', 'suv', 'hatch'][i % 3]) : K.veh.truck('box', 0xe8e8e4); g.add(c); cars.push({c, u0: hash(i), lane: i % 4}); }
  for (let i = 0; i < 4; i++) { const s = K.veh.ship(['container', 'ferry', 'yacht', 'tug'][i], {seed: i + 30}); s.position.set(-400 + i * 300, 0, -200 + i * 130); s.rotation.y = i % 2 ? 0 : Math.PI; g.add(s); }
  const cl = K.cloudLayer(16, 7000, 700, 0xffffff, 320, 0.85, 53); g.add(cl); const br2 = K.birds(8, 80, deckY + 30, 0xf0f0f0, 7); g.add(br2);
  g.userData.ups.push(t => { sea.userData.update(t, 0.6); cl.position.x = t * 3; br2.userData.update(t, 5); cars.forEach(k => { const dir = k.lane < 2 ? 1 : -1; const u = ((k.u0 + t * 0.012 * dir) % 1 + 1) % 1; k.c.position.set(dir * (2 + (k.lane % 2) * 3.6) * (dir > 0 ? 1 : 1) * (dir > 0 ? 1 : -1), deckY + 0.1, -L / 2 + u * L); k.c.rotation.y = dir > 0 ? -Math.PI / 2 : Math.PI / 2; }); });
  g.userData.bridge = br; g.userData.anchors = {bridge: K.V(0, deckY, 0), tower: K.V(0, (br.userData.h || 150) * 0.8, span / 2), city: K.V(600, 80, -L / 2 - 420)}; return g; };
// tunnelSection: cut-away ground (layers) with a bored tunnel, a tunnel boring machine and a river above. Camera looks along +z at the cut face.
K.set.tunnelSection = (o = {}) => { const g = K._setup(new THREE.Group(), o.env || 'studio'); const W = 600, D = 400, depth = 80;
  const layers = [[0, 6, 0x6f8a4a], [6, 18, 0x8a6a4a], [18, 40, 0x9a8a6e], [40, 80, 0x6e6a66]];
  layers.forEach(([a, b, c]) => K.box3(W, b - a, D, K.mat(c, {roughness: 1}), 0, -a - (b - a) / 2, -D / 2, g));
  const rv = K.box3(160, 6, D, K.mat(0x3f6a7a, {roughness: 0.2, metalness: 0.2}), 0, -2.9, -D / 2 - 0.01, g); rv.scale.y = 1;
  const R = o.r || 7, ty = -(o.depth || 36); const hole = new THREE.Mesh(new THREE.CylinderGeometry(R, R, D * 0.6, 40, 1, true), K.mat(0x9a9690, {side: 2, roughness: 0.9})); hole.rotation.x = Math.PI / 2; hole.position.set(0, ty, -D * 0.3); g.add(hole);
  const face = new THREE.Mesh(new THREE.CircleGeometry(R, 40), K.mat(0x1a1a1a)); face.position.set(0, ty, 0.02); g.add(face);
  const tbm = new THREE.Group(); const sh = K.cyl(R * 0.98, R * 0.98, 14, K.mat(o.col ?? 0xe0a020, {metalness: 0.5, roughness: 0.4}), 40); sh.rotation.x = Math.PI / 2; tbm.add(sh); const head = new THREE.Group(); tbm.add(head); head.position.z = -7.2;
  { const hd = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.97, R * 0.97, 0.8, 40), K.mat(0x7a7e82, {metalness: 0.7})); hd.rotation.x = Math.PI / 2; head.add(hd); }
  for (let k = 0; k < 6; k++) { const s = K.box3(R * 1.9, 0.5, 0.4, K.mat(0x3a3e42, {metalness: 0.6})); s.rotation.z = k * Math.PI / 6; s.position.z = -0.5; head.add(s); }
  for (let i = 0; i < 6; i++) { const ring = new THREE.Mesh(new THREE.TorusGeometry(R * 0.98, 0.25, 6, 40), K.mat(0xc8c4bc)); ring.position.z = 8 + i * 3; tbm.add(ring); }
  tbm.rotation.y = Math.PI; tbm.position.set(0, ty, 3); g.add(tbm); const ring = new THREE.Mesh(new THREE.RingGeometry(R * 0.98, R * 1.25, 40), K.mat(0x4a4642)); ring.position.set(0, ty, 0.05); g.add(ring); g.userData.tbm = tbm;
  const city = K.cityBlock(300, 140, {seed: 57, hMax: 90, lot: 40, density: 0.8}); city.position.set(-220, 0, -D + 80); g.add(city);
  g.userData.ups.push(t => { head.rotation.z = t * 0.6; }); g.userData.anchors = {tunnel: K.V(0, ty, -20), river: K.V(0, 0, -D / 2), face: K.V(0, -depth / 2, 0)}; return g; };
