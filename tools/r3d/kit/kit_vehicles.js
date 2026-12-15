// ===================== KIT VEHICLES =====================
// Convention: forward = +x, up = +y, origin on the ground (or waterline for ships) at the vehicle's centre.
K.veh = {};
// ---------- wheels ----------
K.wheel = (r = 0.35, w = 0.25, rim = 0xb8bcc0) => { const g = new THREE.Group(); const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 20).rotateX(Math.PI / 2), K.mat(K.C.rubber, {roughness: 0.9})); g.add(t);
  const h = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.6, r * 0.6, w * 1.02, 12).rotateX(Math.PI / 2), K.metal(rim, 0.3)); g.add(h); return g; };
// ---------- cars ----------
// type: sedan | suv | hatch | van | taxi | police | vintage
K.veh.car = (col = 0x2e6ab0, type = 'sedan', o = {}) => { const g = new THREE.Group(); const L = {sedan: 4.7, suv: 4.8, hatch: 4.1, van: 5.2, taxi: 4.7, police: 4.9, vintage: 4.3}[type] || 4.7;
  const H0 = 0.35, Hb = type === 'suv' || type === 'van' ? 1.05 : 0.75, Hc = type === 'van' ? 0.95 : type === 'suv' ? 0.75 : 0.6, Wd = 1.85;
  const bodyCol = type === 'taxi' ? 0xf2c230 : type === 'police' ? 0xf0efea : col; const bm = K.mat(bodyCol, {metalness: 0.45, roughness: 0.32});
  const prof = type === 'van' ? [[-L / 2, H0], [L / 2, H0], [L / 2, H0 + Hb * 0.55], [L / 2 - 0.5, H0 + Hb + Hc], [-L / 2, H0 + Hb + Hc]]
    : [[-L / 2, H0], [L / 2, H0], [L / 2 + 0.02, H0 + Hb * 0.7], [L / 2 - 0.25, H0 + Hb], [L * (type === 'hatch' ? 0.18 : 0.22), H0 + Hb], [L * 0.05, H0 + Hb + Hc], [-L * (type === 'hatch' ? 0.42 : 0.22), H0 + Hb + Hc], [-L / 2 + (type === 'hatch' ? 0.05 : 0.35), H0 + Hb], [-L / 2, H0 + Hb * 0.85]];
  const body = K.extrude(prof, Wd, bm, 0.06); g.add(body);
  const glass = K.mat(0x1c2a36, {metalness: 0.6, roughness: 0.1}); const gw = new THREE.Group(); g.add(gw);
  if (type !== 'van') { const gp = [[L * 0.2, H0 + Hb + 0.02], [L * 0.04, H0 + Hb + Hc - 0.06], [-L * 0.2, H0 + Hb + Hc - 0.06], [-L / 2 + (type === 'hatch' ? 0.1 : 0.4), H0 + Hb + 0.02]]; const gl = K.extrude(gp, Wd + 0.02, glass); gw.add(gl); }
  else { K.box3(0.06, 0.6, 1.6, glass, L / 2 - 0.25, H0 + Hb + 0.35, 0, gw); K.box3(3.6, 0.45, Wd + 0.02, glass, -0.6, H0 + Hb + 0.45, 0, gw); }
  for (const x of [L * 0.32, -L * 0.32]) for (const z of [Wd / 2 - 0.05, -Wd / 2 + 0.05]) { const w = K.wheel(type === 'suv' ? 0.4 : 0.34); w.position.set(x, type === 'suv' ? 0.4 : 0.34, z); g.add(w); }
  for (const z of [0.6, -0.6]) { const hl = K.box3(0.05, 0.14, 0.35, K.glow(0xfff4d8, 0.8), L / 2 + 0.03, H0 + Hb * 0.55, z, g); const tl = K.box3(0.05, 0.14, 0.35, K.glow(0xd02020, 0.7), -L / 2 - 0.03, H0 + Hb * 0.7, z, g); }
  if (type === 'taxi') { const s = K.box3(0.5, 0.18, 0.25, K.glow(0xfff2b0, 0.5), 0, H0 + Hb + Hc + 0.12, 0, g); }
  if (type === 'police') { K.box3(0.25, 0.12, 0.9, K.glow(0x2060ff, 1), 0, H0 + Hb + Hc + 0.08, 0.25, g); K.box3(0.25, 0.12, 0.9, K.glow(0xff2020, 1), 0, H0 + Hb + Hc + 0.08, -0.25, g); K.box3(L * 0.5, 0.25, Wd + 0.01, K.mat(0x1a2a4a), 0.2, H0 + Hb * 0.5, 0, g); }
  g.userData.len = L; return g; };
K.veh.bus = (col = 0xd8b020, o = {}) => { const g = new THREE.Group(); const L = 12, Wd = 2.55, Hh = 3.1; const bm = K.mat(col, {metalness: 0.3, roughness: 0.4});
  K.box3(L, Hh - 0.5, Wd, bm, 0, 0.5 + (Hh - 0.5) / 2, 0, g); const glass = K.mat(0x1c2a36, {metalness: 0.6, roughness: 0.1});
  K.box3(L - 1.6, 0.9, Wd + 0.02, glass, -0.4, 2.3, 0, g); K.box3(0.05, 1.4, Wd - 0.3, glass, L / 2 + 0.01, 2.1, 0, g); K.box3(L + 0.04, 0.12, Wd + 0.04, K.mat(0x222222), 0, 0.55, 0, g);
  for (const x of [L / 2 - 2.4, -L / 2 + 2.8]) for (const z of [Wd / 2 - 0.15, -Wd / 2 + 0.15]) { const w = K.wheel(0.5, 0.3); w.position.set(x, 0.5, z); g.add(w); }
  if (o.school) { K.box3(L + 0.02, 0.15, Wd + 0.02, K.mat(0x111111), 0, 1.4, 0, g); } g.userData.len = L; return g; };
// truck: semi | box | tanker | dump | flatbed
K.veh.truck = (type = 'semi', col = 0xb8352a, o = {}) => { const g = new THREE.Group(); const cm = K.mat(col, {metalness: 0.4, roughness: 0.35}); const glass = K.mat(0x1c2a36, {metalness: 0.6, roughness: 0.1});
  const cab = new THREE.Group(); g.add(cab); K.box3(2.4, 2.6, 2.5, cm, 0, 1.9, 0, cab); K.box3(1.2, 1.3, 2.45, cm, 1.6, 1.25, 0, cab); K.box3(0.04, 0.9, 2.2, glass, 1.21, 2.65, 0, cab); K.box3(0.06, 0.5, 1.6, K.metal(0x9aa0a6, 0.3), 2.22, 1.25, 0, cab);
  K.cyl(0.1, 0.1, 1.6, K.metal(0xb8bcc0), 10, -0.9, 3.4, 1.1, cab); cab.position.x = 6;
  const wh = (x, n = 2) => { for (const z of [1.1, -1.1]) { const w = K.wheel(0.52, 0.5); w.position.set(x, 0.52, z); g.add(w); } };
  wh(7.1); wh(4.9); wh(3.6);
  const bedL = type === 'semi' || type === 'tanker' ? 13.5 : 7.5, bx = type === 'semi' || type === 'tanker' ? -3.2 : 0.5;
  K.box3(bedL, 0.3, 2.4, K.mat(0x2a2a2a), bx, 1.2, 0, g);
  if (type === 'semi') { const tr = K.box3(bedL, 2.9, 2.55, new THREE.MeshStandardMaterial({map: K.T.corrugated([10, 1], '#d8dadc'), roughness: 0.6}), bx, 2.85, 0, g); wh(-8.5); wh(-9.8); }
  if (type === 'box') { K.box3(bedL, 2.7, 2.5, K.mat(0xeeeeea), bx, 2.75, 0, g); wh(-1.8); }
  if (type === 'tanker') { const tk = new THREE.Mesh(new THREE.CapsuleGeometry(1.2, bedL - 2.4, 6, 20).rotateZ(Math.PI / 2), K.metal(0xc8ccd0, 0.25)); tk.position.set(bx, 2.6, 0); g.add(tk); wh(-8.5); wh(-9.8); }
  if (type === 'dump') { const bed = K.extrude([[-3.8, 0], [3.8, 0], [3.8, 1.6], [-3.8, 2.2]], 2.5, K.mat(col)); bed.position.set(bx, 1.4, 0); g.add(bed); g.userData.bed = bed; wh(-1.8); }
  if (type === 'flatbed') { wh(-1.8); }
  g.userData.len = type === 'semi' || type === 'tanker' ? 21 : 13; return g; };
// ---------- rail ----------
K.bogie = (gauge = 1.435) => { const g = new THREE.Group(); K.box3(2.6, 0.35, gauge + 0.3, K.mat(0x26282b), 0, 0.75, 0, g); for (const x of [-0.9, 0.9]) for (const z of [gauge / 2, -gauge / 2]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.14, 16).rotateX(Math.PI / 2), K.metal(0x3a3d40, 0.4)); w.position.set(x, 0.46, z); g.add(w); } return g; };
// railcar types: passenger | boxcar | hopper | tank | flat | container | loco | hst (high-speed) | hstEnd | steam | tender
K.veh.railcar = (type = 'passenger', col, o = {}) => { const g = new THREE.Group(); const L = {passenger: 25, boxcar: 17, hopper: 18, tank: 18, flat: 18, container: 19, loco: 22, hst: 25, hstEnd: 25, steam: 21, tender: 12}[type];
  const glass = K.mat(0x1c2a36, {metalness: 0.6, roughness: 0.12}); g.userData.len = L;
  if (type !== 'steam' && type !== 'tender') for (const x of [L / 2 - 3.5, -L / 2 + 3.5]) { const b = K.bogie(); b.position.x = x; g.add(b); }
  if (type === 'passenger' || type === 'hst') { const c = col ?? (type === 'hst' ? 0xf0efea : 0x2a5a8a); const tex = K.T.windows(24, 1, {base: type === 'hst' ? '#f0efea' : '#c8ccd0', frame: '#222', lit: 0.6, style: 'curtain', seed: 4});
    const sideM = new THREE.MeshStandardMaterial({map: tex, roughness: 0.4}); const body = new THREE.Mesh(new THREE.BoxGeometry(L - 0.6, 3.1, 2.9), [K.mat(c), K.mat(c), K.mat(0x6a6e72), K.mat(0x2a2a2a), sideM, sideM]); body.position.y = 2.65; g.add(body);
    K.box3(L - 0.6, 0.5, 2.92, K.mat(c, {metalness: 0.4, roughness: 0.35}), 0, 1.35, 0, g); K.box3(L - 0.6, 0.25, 2.92, K.mat(type === 'hst' ? 0xc8202a : 0xf2c230), 0, 1.75, 0, g);
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, L - 0.6, 16, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(-Math.PI / 2), K.mat(0x8a8e92, {metalness: 0.4})); roof.scale.set(1, 0.25, 1); roof.position.y = 4.2; g.add(roof); }
  if (type === 'hstEnd' || type === 'loco' && o.hs) { const c = col ?? 0xf0efea; const tex = K.T.windows(12, 1, {base: '#f0efea', frame: '#222', lit: 0.5, style: 'curtain', seed: 5}); const sideM = new THREE.MeshStandardMaterial({map: tex});
    const body = new THREE.Mesh(new THREE.BoxGeometry(L - 7, 3.1, 2.9), [K.mat(c), K.mat(c), K.mat(0x6a6e72), K.mat(0x2a2a2a), sideM, sideM]); body.position.set(-3.5, 2.65, 0); g.add(body);
    const noseProf = []; for (let i = 0; i <= 18; i++) { const v = i / 18; noseProf.push([Math.max(0.02, Math.pow(1 - Math.pow(v, 2.4), 0.5) * 1.5), v * 7]); }
    const nose = K.lathe(noseProf, K.mat(c, {metalness: 0.4, roughness: 0.25}), 28); nose.rotation.set(0, 0, -Math.PI / 2); nose.scale.set(1.0, 1, 1.0); nose.position.set(L / 2 - 7, 2.55, 0); g.add(nose);
    const ws = new THREE.Mesh(new THREE.SphereGeometry(1.3, 16, 8, 0, Math.PI, 0, Math.PI / 2), glass); ws.rotation.set(0, Math.PI / 2, 0); ws.scale.set(1, 0.45, 1.6); ws.position.set(L / 2 - 4.8, 3.3, 0); g.add(ws);
    K.box3(L - 7, 0.25, 2.92, K.mat(0xc8202a), -3.5, 1.75, 0, g); K.box3(L - 7, 0.5, 2.92, K.mat(c), -3.5, 1.35, 0, g); }
  if (type === 'loco' && !o.hs) { const c = col ?? 0x2a5a8a; K.box3(L - 1, 0.5, 3, K.mat(0x26282b), 0, 1.3, 0, g); K.box3(L - 6, 3.0, 2.7, K.mat(c, {metalness: 0.3, roughness: 0.45}), -2, 3.05, 0, g);
    const cab = K.box3(4, 3.4, 3, K.mat(c, {metalness: 0.3, roughness: 0.45}), L / 2 - 2.6, 3.25, 0, g); K.box3(0.06, 1.0, 2.6, glass, L / 2 - 0.58, 3.9, 0, g); K.box3(2.6, 0.9, 3.02, glass, L / 2 - 2.6, 3.9, 0, g);
    K.box3(L - 1, 0.28, 3.02, K.mat(0xf2c230), 0, 1.7, 0, g); for (let i = 0; i < 4; i++) K.box3(1.4, 0.2, 1.4, K.mat(0x3a3d40), -7 + i * 2.2, 4.65, 0, g); K.box3(0.08, 0.3, 0.3, K.glow(0xfff4d8), L / 2 - 0.5, 4.75, 0, g); }
  if (type === 'boxcar') { K.box3(L, 3.6, 2.95, new THREE.MeshStandardMaterial({map: K.T.corrugated([8, 1], '#' + new THREE.Color(col ?? 0x8a3a24).getHexString()), roughness: 0.7}), 0, 3.0, 0, g); K.box3(2.8, 3.2, 3.0, K.mat(0x5a2a1a), 0, 2.9, 0, g); K.box3(L, 0.35, 2.9, K.mat(0x26282b), 0, 1.1, 0, g); }
  if (type === 'hopper') { const hm = K.mat(col ?? 0x6a6e72, {metalness: 0.3}); K.box3(L, 2.4, 3.0, hm, 0, 3.4, 0, g); for (const x of [-5, 0, 5]) { const h = new THREE.Mesh(new THREE.ConeGeometry(1.6, 1.6, 4), hm); h.rotation.set(Math.PI, Math.PI / 4, 0); h.position.set(x, 1.6, 0); g.add(h); } }
  if (type === 'tank') { const tk = new THREE.Mesh(new THREE.CapsuleGeometry(1.4, L - 3.4, 6, 20).rotateZ(Math.PI / 2), K.mat(col ?? 0x1c1e22, {metalness: 0.4, roughness: 0.35})); tk.position.y = 2.8; g.add(tk); K.box3(L, 0.35, 2.6, K.mat(0x26282b), 0, 1.1, 0, g); K.cyl(0.4, 0.4, 0.4, K.mat(0x26282b), 12, 0, 4.3, 0, g); }
  if (type === 'flat' || type === 'container') { K.box3(L, 0.5, 2.9, K.mat(0x3a2e26), 0, 1.25, 0, g); if (type === 'container') { const c1 = K.veh.container(col ?? 0xc0392b, 40); c1.position.set(0, 1.5, 0); g.add(c1); } }
  if (type === 'steam') { const blk = K.mat(0x1a1a1c, {metalness: 0.4, roughness: 0.5}); const boiler = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 11, 24).rotateZ(Math.PI / 2), blk); boiler.position.set(2.5, 3.0, 0); g.add(boiler);
    const sb = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.4, 24).rotateZ(Math.PI / 2), K.metal(0xb8913f, 0.3)); sb.position.set(8.1, 3.0, 0); g.add(sb);
    K.cyl(0.35, 0.28, 1.6, blk, 14, 6.8, 4.6, 0, g); K.cyl(0.4, 0.4, 0.8, K.metal(0xb8913f, 0.3), 14, 3.5, 4.2, 0, g); K.cyl(0.35, 0.35, 0.6, blk, 14, 1.0, 4.1, 0, g);
    K.box3(3.6, 3.6, 3.0, K.mat(0x3a1a14), -4.6, 3.6, 0, g); K.box3(3.9, 0.25, 3.3, blk, -4.6, 5.5, 0, g); K.box3(0.05, 0.9, 0.9, glass, -2.79, 4.4, 1.0, g); K.box3(0.05, 0.9, 0.9, glass, -2.79, 4.4, -1.0, g);
    K.box3(13, 0.4, 2.6, blk, 1.5, 1.7, 0, g); const cow = new THREE.Mesh(new THREE.ConeGeometry(1.2, 1.5, 4), K.mat(0x8a1a14)); cow.rotation.set(0, Math.PI / 4, -Math.PI / 2); cow.scale.set(1, 1, 0.6); cow.position.set(9.2, 1.2, 0); g.add(cow);
    const drivers = []; for (const x of [-1.6, 0.6, 2.8]) for (const z of [1.25, -1.25]) { const w = new THREE.Group(); const tire = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.12, 8, 24), K.metal(0x2a2a2a)); w.add(tire);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.12, 20).rotateX(Math.PI / 2), K.mat(0xa82a1a)); w.add(hub); w.position.set(x, 0.95, z); g.add(w); drivers.push(w); }
    for (const z of [1.42, -1.42]) { const rod = K.box3(4.6, 0.12, 0.06, K.metal(0xc8ccd0, 0.2), 0.6, 0.95, z, g); rod.userData.rod = true; drivers.push(rod); }
    for (const x of [5.5, 7.0]) for (const z of [0.8, -0.8]) { const w = K.wheel(0.42, 0.14, 0x2a2a2a); w.position.set(x, 0.45, z); g.add(w); }
    g.userData.drivers = drivers; g.userData.smokeAt = K.V(6.8, 5.6, 0); }
  if (type === 'tender') { const blk = K.mat(0x1a1a1c, {metalness: 0.4}); K.box3(L, 2.8, 2.9, blk, 0, 2.7, 0, g); K.box3(L - 2, 0.7, 2.6, K.mat(0x111111, {roughness: 1}), 0.6, 4.3, 0, g); for (const x of [3.5, -3.5]) { const b = K.bogie(); b.position.x = x; g.add(b); } }
  return g; };
K.veh.container = (col = 0xc0392b, ft = 40) => { const L = ft === 40 ? 12.19 : 6.06; return K.box3(L, 2.59, 2.44, new THREE.MeshStandardMaterial({map: K.T.corrugated([L / 1.2, 1], '#' + new THREE.Color(col).getHexString()), roughness: 0.7}), 0, 1.3, 0); };
K.CONT = [0xc0392b, 0x2e86c1, 0xd68910, 0x27ae60, 0x7f8c8d, 0xe67e22, 0x1f3a5a, 0xb03a6a, 0xdedede, 0x6a4a8a];
// train consist on a curve: cars = [mesh...]; returns {group, place(s)} where s is distance of the head along curve
K.veh.train = (types, col, o = {}) => { const g = new THREE.Group(); const cars = types.map((ty, i) => { const c = K.veh.railcar(ty, typeof col === 'function' ? col(i) : col, o); if (ty === 'hstEnd' && i === types.length - 1 && i > 0) c.userData.flip = true; g.add(c); return c; });
  g.userData.cars = cars; g.userData.place = (curve, s, y = 0) => { const Lc = curve.getLength(); let d = s; cars.forEach(c => { const L = c.userData.len; const u1 = clamp((d) / Lc), u0 = clamp((d - L) / Lc); const p1 = curve.getPointAt(u1), p0 = curve.getPointAt(u0);
      c.position.copy(p0).lerp(p1, 0.5); c.position.y += y; c.rotation.set(0, Math.atan2(-(p1.z - p0.z), p1.x - p0.x) + (c.userData.flip ? Math.PI : 0), 0); d -= L + 0.8; }); };
  g.userData.spin = t => cars.forEach(c => (c.userData.drivers || []).forEach(w => { if (w.userData.rod) { w.position.y = 0.95 + Math.sin(t * 6) * 0.35; w.position.x = 0.6 + Math.cos(t * 6) * 0.35; } else w.rotation.z = -t * 6; }));
  return g; };
// ---------- aircraft ----------
// airliner: size 'narrow' (~38 m) | 'wide' (~64 m) | 'jumbo' (4 engines); livery {body, tail, stripe}
K.veh.airliner = (size = 'narrow', lv = {}, o = {}) => { const g = new THREE.Group(); const S_ = {narrow: [38, 3.9, 35.8, 2], wide: [64, 6.2, 60, 2], jumbo: [70, 6.5, 64, 4]}[size]; const [L, D, span, nEng] = S_;
  const bodyM = K.mat(lv.body ?? 0xf2f2f0, {metalness: 0.25, roughness: 0.35}), tailM = K.mat(lv.tail ?? 0x1f4a8a, {metalness: 0.2, roughness: 0.4}), grey = K.mat(0xc8ccd0, {metalness: 0.5, roughness: 0.35});
  const prof = []; const N = 30; for (let i = 0; i <= N; i++) { const v = i / N; const x = v * L; let r = D / 2; if (v < 0.12) r *= Math.pow(Math.sin(v / 0.12 * Math.PI / 2), 0.55); if (v > 0.72) r *= lerp(1, 0.16, Math.pow((v - 0.72) / 0.28, 1.25)); prof.push([Math.max(0.02, r), x]); }
  const fus = K.lathe(prof, bodyM, 28); fus.rotation.z = Math.PI / 2; fus.position.x = L / 2; g.add(fus); fus.geometry.computeBoundingBox();
  // tail upsweep: lift aft vertices
  { const p = fus.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const yy = p.getY(i) / L; if (yy > 0.72) { const k = (yy - 0.72) / 0.28; p.setX(i, p.getX(i)); p.setZ(i, p.getZ(i)); } } }
  const winTex = K.canvas(1024, 32, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = '#1e2a36'; for (let i = 0; i < 90; i++) x.fillRect(80 + i * 9.2, 10, 5, 10); x.fillRect(30, 6, 26, 18); });
  winTex.wrapS = winTex.wrapT = THREE.ClampToEdgeWrapping;
  for (const s of [1, -1]) { const wp = new THREE.Mesh(new THREE.PlaneGeometry(L * 0.7, D * 0.17), new THREE.MeshBasicMaterial({map: winTex, transparent: true})); wp.position.set(L * 0.07, D * 0.12, s * D * 0.495); wp.rotation.y = s > 0 ? 0 : Math.PI; g.add(wp); if (s < 0) wp.scale.x = -1;
    const st = new THREE.Mesh(new THREE.PlaneGeometry(L * 0.78, D * 0.08), K.mat(lv.stripe ?? lv.tail ?? 0x1f4a8a)); st.position.set(L * 0.05, -D * 0.05, s * D * 0.497); st.rotation.y = s > 0 ? 0 : Math.PI; g.add(st); }
  const cock = new THREE.Mesh(new THREE.SphereGeometry(D * 0.28, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), K.mat(0x1c2a36, {metalness: 0.6, roughness: 0.1})); cock.scale.set(1.4, 0.5, 1.3); cock.position.set(L / 2 - L * 0.06, D * 0.22, 0); g.add(cock);
  // wings (swept, tapered, slight dihedral)
  const wingX = L * 0.02, chord = span * 0.2, sweep = span * 0.22;
  for (const s of [1, -1]) { const tipLE = [wingX + chord / 2 - sweep, span * 0.05, span / 2];
    const wing = K.extrude([[wingX + chord / 2, 0], [tipLE[0], span / 2], [tipLE[0] - chord * 0.3, span / 2], [wingX - chord / 2, 0]], 0.55, K.mat(0xd8dcdf, {metalness: 0.4, roughness: 0.35}));
    wing.rotation.x = Math.PI / 2; wing.scale.y = s; wing.rotation.z = 0; wing.position.y = -D * 0.28; const wpiv = new THREE.Group(); wpiv.add(wing); wpiv.rotation.x = -s * 0.06; g.add(wpiv);
    const wl = K.box3(chord * 0.3, span * 0.06, 0.15, tailM, tipLE[0] - chord * 0.2, -D * 0.28 + span * 0.05 + span * 0.03, s * span / 2, g); wl.rotation.z = -0.3;
    for (let e = 0; e < nEng / 2; e++) { const ez = s * span * (nEng === 4 ? (e === 0 ? 0.17 : 0.32) : 0.17), ex = wingX + chord * 0.55 - sweep * (Math.abs(ez) / (span / 2)); const eng = new THREE.Group(); const er = D * (size === 'narrow' ? 0.4 : 0.42);
      const cowl = K.lathe([[er * 0.92, 0], [er, er * 0.6], [er * 0.95, er * 2.2], [er * 0.55, er * 3.0]], grey, 24); cowl.rotation.z = Math.PI / 2; cowl.position.x = er * 1.2; eng.add(cowl);
      const fan = new THREE.Mesh(new THREE.CircleGeometry(er * 0.88, 24), K.mat(0x2a2e33, {metalness: 0.7})); fan.rotation.y = Math.PI / 2; fan.position.x = er * 1.15; eng.add(fan); fan.userData.fan = true;
      const py = K.box3(er * 2, er * 0.5, 0.3, grey, -er * 0.2, er * 0.8, 0, eng); eng.position.set(ex - er, -D * 0.28 - er * 0.9, ez); g.add(eng); } }
  // tail
  const fin = K.extrude([[0, 0], [L * 0.16, 0], [L * 0.25, D * 2.0], [L * 0.19, D * 2.0]], 0.4, tailM); fin.position.set(-L / 2 + L * 0.05, D * 0.3, 0); g.add(fin);
  for (const s of [1, -1]) { const hs = K.extrude([[0, 0], [L * 0.11, 0], [L * 0.05, D * 1.85], [-L * 0.01, D * 1.85]], 0.3, K.mat(0xd8dcdf, {metalness: 0.4})); hs.rotation.x = s * Math.PI / 2; hs.position.set(-L / 2 + L * 0.06, D * 0.35, 0); g.add(hs); }
  // gear
  const gear = new THREE.Group(); g.add(gear); for (const [x, zs] of [[L * 0.36, [0]], [wingX - chord * 0.2, [D * 0.75, -D * 0.75]]]) for (const z of zs) { K.cyl(0.12, 0.12, D * 0.8, grey, 8, x, -D * 0.9, z, gear); for (const dz of [-0.35, 0.35]) { const w = K.wheel(D * 0.15, 0.3, 0x8a8e92); w.position.set(x, -D * 1.25, z + dz); gear.add(w); } }
  g.userData.gear = gear; g.userData.len = L; g.userData.span = span; g.userData.groundY = D * 1.25 + D * 0.15; g.position.y = 0;
  g.userData.setGear = d => { gear.visible = d > 0.05; gear.scale.y = d; }; return g; };
K.veh.propPlane = (col = 0xf2f2ee, acc = 0xb8352a) => { const g = new THREE.Group(); const bm = K.mat(col, {metalness: 0.3, roughness: 0.4}), am = K.mat(acc);
  const fus = K.lathe([[0.05, 0], [0.7, 0.6], [0.75, 2.5], [0.6, 5.5], [0.15, 8.5]], bm, 20); fus.rotation.z = Math.PI / 2; fus.position.x = 2; g.add(fus);
  K.box3(1.8, 0.12, 11, bm, 0.6, 0.8, 0, g); K.box3(1.0, 0.1, 3.6, bm, -5.8, 0.3, 0, g); const f = K.extrude([[0, 0], [1.2, 0], [1.6, 1.4], [1.0, 1.4]], 0.1, am); f.position.set(-6.6, 0.2, 0); g.add(f);
  K.box3(0.9, 0.45, 1.2, K.mat(0x1c2a36, {metalness: 0.6, roughness: 0.1}), 1.0, 0.75, 0, g); const prop = new THREE.Group(); prop.position.set(2.05, 0, 0); g.add(prop);
  for (let i = 0; i < 2; i++) { const b = K.box3(0.06, 1.9, 0.18, K.mat(0x222222), 0, 0, 0, prop); b.rotation.x = i * Math.PI / 2; } g.userData.prop = prop; K.box3(1.8, 0.06, 11.02, am, 0.6, 0.86, 0, g);
  for (const z of [0.9, -0.9]) { K.cyl(0.05, 0.05, 1.0, K.mat(0x444444), 6, 0.6, -0.7, z, g); const w = K.wheel(0.3, 0.15); w.position.set(0.6, -1.2, z); g.add(w); } g.userData.len = 8.5; return g; };
K.veh.helicopter = (col = 0xc8352a) => { const g = new THREE.Group(); const bm = K.mat(col, {metalness: 0.3, roughness: 0.4}); const body = new THREE.Mesh(new THREE.SphereGeometry(1.3, 20, 14), bm); body.scale.set(1.8, 1.0, 0.95); body.position.y = 1.8; g.add(body);
  const can = new THREE.Mesh(new THREE.SphereGeometry(1.2, 20, 14, 0, Math.PI, 0, Math.PI / 2), K.mat(0x1c2a36, {metalness: 0.6, roughness: 0.1})); can.rotation.set(0, Math.PI / 2, -0.5); can.scale.set(1, 0.9, 1.1); can.position.set(1.0, 2.1, 0); g.add(can);
  const boom = K.tube([[-1.5, 2.0, 0], [-4, 2.3, 0], [-6.6, 2.6, 0]], 0.25, bm, 8, 8); g.add(boom); const fin = K.extrude([[0, 0], [0.8, 0], [0.6, 1.6], [0.2, 1.6]], 0.1, bm); fin.position.set(-6.9, 2.4, 0); g.add(fin);
  for (const z of [0.8, -0.8]) { K.box3(3.4, 0.08, 0.08, K.mat(0x333333), 0, 0.1, z, g); K.box3(0.06, 0.6, 0.06, K.mat(0x333333), 0.8, 0.4, z, g); K.box3(0.06, 0.6, 0.06, K.mat(0x333333), -0.8, 0.4, z, g); }
  const rotor = new THREE.Group(); rotor.position.set(0, 3.25, 0); g.add(rotor); K.cyl(0.15, 0.2, 0.5, K.mat(0x333333), 10, 0, -0.15, 0, rotor); for (let i = 0; i < 4; i++) { const b = K.box3(5.2, 0.05, 0.3, K.mat(0x222222), 2.6, 0, 0, rotor); b.geometry.translate(0, 0, 0); const piv = new THREE.Group(); piv.rotation.y = i * Math.PI / 2; piv.add(b); rotor.add(piv); }
  const tr = new THREE.Group(); tr.position.set(-6.7, 2.9, 0.15); g.add(tr); for (let i = 0; i < 2; i++) { const b = K.box3(0.05, 1.2, 0.12, K.mat(0x222222), 0, 0, 0, tr); b.rotation.z = i * Math.PI / 2; }
  g.userData.rotor = rotor; g.userData.tail = tr; g.userData.len = 12; return g; };
// ---------- ships ----------
// lofted hull: L length, B beam, D depth (keel->deck), T draft. origin: waterline amidships. returns geometry with vertex colours (antifouling/boot/topsides)
K.hullGeo = (L, B, D, T, o = {}) => { const nx = o.nx || 40, ny = o.ny || 10, bowStart = o.bowStart ?? 0.78, sternStart = o.sternStart ?? 0.12, flare = o.flare ?? 0.0, bulb = o.bulb ?? 0;
  const top = o.top ?? 0x1f2a33, boot = o.boot ?? 0x111111, bottom = o.bottom ?? 0x8a2a22; const pos = [], col = [], idx = []; const c = new THREE.Color();
  const half = (u, v) => { // u 0 stern..1 bow, v 0 keel..1 deck
    let f = 1; if (u > bowStart) f = 1 - Math.pow((u - bowStart) / (1 - bowStart), o.bowPow || 1.7); if (u < sternStart) f = lerp(o.transom ?? 0.75, 1, Math.pow(u / sternStart, 0.6));
    const vv = Math.pow(v, u > bowStart ? lerp(o.vShape || 0.35, 1.2, (u - bowStart) / (1 - bowStart)) : (o.vShape || 0.35)); return B / 2 * Math.max(0, f) * vv * (1 + flare * v * (u > bowStart ? 1 : 0)) + 0.001; };
  for (let i = 0; i <= nx; i++) { const u = i / nx, x = (u - 0.5) * L; for (let j = 0; j <= ny; j++) { const v = j / ny; let y = -T + v * D; if (u > 0.97) y = lerp(y, -T + D * 0.15 + v * D * 0.85, (u - 0.97) / 0.03);
      const w = half(u, v); for (const s of [1, -1]) { pos.push(x, y, s * w); c.set(y < -0.2 ? bottom : y < 0.6 ? boot : top); col.push(c.r, c.g, c.b); } } }
  const row = (ny + 1) * 2; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) for (let s = 0; s < 2; s++) { const a = i * row + j * 2 + s, b = a + row, c2 = a + 2, d = b + 2; if (s === 0) idx.push(a, b, c2, b, d, c2); else idx.push(a, c2, b, b, c2, d); }
  // keel strip + deck
  for (let i = 0; i < nx; i++) { const a = i * row, b = a + row; idx.push(a, a + 1, b, a + 1, b + 1, b); const ta = i * row + ny * 2, tb = ta + row; idx.push(ta, tb, ta + 1, ta + 1, tb, tb + 1); }
  // transom
  for (let j = 0; j < ny; j++) { const a = j * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; };
K.hull = (L, B, D, T, o = {}) => new THREE.Mesh(K.hullGeo(L, B, D, T, o), new THREE.MeshStandardMaterial({vertexColors: true, roughness: 0.55, metalness: 0.2, side: 2}));
K.superstructure = (w, h, d, decks, o = {}) => { const g = new THREE.Group(); const tex = K.T.windows(Math.max(2, Math.round(d / 1.6)), decks, {base: o.base || '#f0efea', frame: '#3a3f45', lit: o.lit ?? 0.3, style: 'office', seed: o.seed || 3});
  const tex2 = K.T.windows(Math.max(2, Math.round(w / 1.6)), decks, {base: o.base || '#f0efea', frame: '#3a3f45', lit: o.lit ?? 0.3, style: 'office', seed: (o.seed || 3) + 1}); const wm = K.mat(o.col ?? 0xf0efea);
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [new THREE.MeshStandardMaterial({map: tex2}), new THREE.MeshStandardMaterial({map: tex2}), wm, wm, new THREE.MeshStandardMaterial({map: tex}), new THREE.MeshStandardMaterial({map: tex})]); m.position.y = h / 2; g.add(m); return g; };
// ship types: container | tanker | bulk | cruise | ferry | tug | liner | clipper | warship | carrier | fishing | yacht | lake
K.veh.ship = (type = 'container', o = {}) => { const g = new THREE.Group(); const dims = {container: [300, 48, 26, 14], tanker: [330, 60, 30, 20], bulk: [225, 32, 18, 12], cruise: [300, 36, 14, 8], ferry: [130, 24, 10, 5.5], tug: [32, 11, 5, 3.5], liner: [270, 28, 20, 10], clipper: [64, 11, 7, 5], warship: [155, 20, 12, 6], carrier: [330, 40, 28, 11], fishing: [28, 8, 4.5, 2.5], yacht: [40, 8, 4.5, 2.2], lake: [60, 10, 5, 2.5]}[type];
  const [L, B, D, T] = dims; const ho = Object.assign({container: {bulb: 1}, tanker: {bowStart: 0.85, vShape: 0.15, bowPow: 1.4}, bulk: {bowStart: 0.85, vShape: 0.15}, cruise: {top: 0xf4f4f0, bowStart: 0.72}, ferry: {top: 0xf4f4f0, transom: 0.95},
    tug: {top: 0x9a2a1e, bowStart: 0.6, transom: 0.85, sternStart: 0.2}, liner: {top: 0x111111, boot: 0xf0f0f0, bowStart: 0.75}, clipper: {top: 0x1a1a1a, bowStart: 0.65, vShape: 0.7, transom: 0.5, bottom: 0xb87333, flare: 0.15}, warship: {top: 0x7a8288, boot: 0x2a2a2a, bowStart: 0.6, vShape: 0.55, flare: 0.1},
    carrier: {top: 0x7a8288, boot: 0x2a2a2a, bowStart: 0.82, flare: 0.25}, fishing: {top: 0x2a5a8a, bowStart: 0.6, vShape: 0.6, flare: 0.2}, yacht: {top: 0xf4f4f0, boot: 0x1f3a5a, bottom: 0x1f3a5a, bowStart: 0.55, vShape: 0.8}, lake: {top: 0x8a3a24, bowStart: 0.7}}[type] || {}, o.hull || {});
  const hull = K.hull(L, B, D, T, ho); g.add(hull); const deckY = D - T; g.userData = {len: L, beam: B, deckY, hull};
  const white = K.mat(0xf0efea), grey = K.mat(0x8a9298, {metalness: 0.3}), red = K.mat(0xb8352a);
  if (type === 'container') { const rows = Math.round(B / 2.6) - 1, bays = 18, tiers = o.tiers ?? 6; const items = []; const r = K.rnd(o.seed || 3);
    for (let b = 0; b < bays; b++) { const x = -L * 0.32 + b * 12.6; if (x > L * 0.38) break; const tierN = Math.max(2, tiers - Math.floor(r() * 3)); for (let k = 0; k < rows; k++) for (let t = 0; t < tierN; t++) if (b !== 3 || t < 1) items.push({p: [x, deckY + 1.3 + t * 2.6, (k - (rows - 1) / 2) * 2.5], c: K.CONT[Math.floor(r() * K.CONT.length)]}); }
    const cg = new THREE.BoxGeometry(12.1, 2.55, 2.42); const cm = new THREE.MeshStandardMaterial({map: K.T.corrugated([10, 1], '#ffffff'), roughness: 0.7}); g.add(K.inst(cg, cm, items));
    const ss = K.superstructure(14, 26, B * 0.75, 8, {seed: 7}); ss.position.set(-L * 0.38, deckY, 0); g.add(ss); K.cyl(1.6, 1.8, 8, K.mat(0x1a1a1a), 12, -L * 0.42, deckY + 28, 0, g); }
  if (type === 'tanker' || type === 'bulk') { const dm = K.mat(type === 'tanker' ? 0x7a2a22 : 0x3a5a3a); K.box3(L * 0.85, 0.3, B * 0.98, dm, L * 0.02, deckY + 0.15, 0, g);
    if (type === 'tanker') { for (let i = 0; i < 12; i++) K.cyl(0.4, 0.4, B * 0.7, grey, 8, -L * 0.3 + i * L * 0.055, deckY + 1.2, 0, g).rotation.x = Math.PI / 2; K.box3(L * 0.75, 1.2, 1.2, grey, L * 0.03, deckY + 1.2, 0, g); }
    else for (let i = 0; i < 7; i++) K.box3(L * 0.08, 2, B * 0.6, K.mat(0x9a3a2a), -L * 0.28 + i * L * 0.1, deckY + 1, 0, g);
    const ss = K.superstructure(16, 22, B * 0.7, 7, {seed: 9}); ss.position.set(-L * 0.42, deckY, 0); g.add(ss); K.cyl(1.8, 2.0, 9, K.mat(0x1a1a1a), 12, -L * 0.45, deckY + 24, 0, g); }
  if (type === 'cruise') { const decks = 12; for (let k = 0; k < 3; k++) { const ss = K.superstructure(L * (0.82 - k * 0.12), decks / 3 * 3.2, B * 0.98 - k * 1.5, Math.round(decks / 3), {lit: 0.5, seed: 11 + k}); ss.position.set(-L * 0.02 - k * 5, deckY + k * decks / 3 * 3.2, 0); g.add(ss); }
    const fun = K.extrude([[0, 0], [14, 0], [11, 14], [1, 12]], 7, K.mat(o.funnel ?? 0x1f4a8a)); fun.position.set(-L * 0.32, deckY + decks * 3.2, 0); g.add(fun); for (let i = 0; i < 10; i++) { const lb = new THREE.Mesh(new THREE.CapsuleGeometry(1.4, 6, 4, 10).rotateZ(Math.PI / 2), K.mat(0xe8702a)); lb.position.set(-L * 0.3 + i * 14, deckY + 6, B / 2 + 0.6); g.add(lb); const lb2 = lb.clone(); lb2.position.z = -B / 2 - 0.6; g.add(lb2); } }
  if (type === 'ferry') { const ss = K.superstructure(L * 0.8, 10, B * 0.95, 3, {lit: 0.5, seed: 13}); ss.position.set(0, deckY, 0); g.add(ss); const br = K.superstructure(16, 4, B * 0.7, 1, {seed: 14}); br.position.set(0, deckY + 10, 0); g.add(br); K.cyl(1.4, 1.6, 6, K.mat(o.funnel ?? 0xc8352a), 12, -L * 0.15, deckY + 14, 0, g); }
  if (type === 'tug') { const ss = K.superstructure(9, 4, B * 0.7, 2, {seed: 15}); ss.position.set(2, deckY, 0); g.add(ss); const wh = K.superstructure(5, 3, B * 0.6, 1, {seed: 16}); wh.position.set(3, deckY + 4, 0); g.add(wh); K.cyl(0.7, 0.8, 4, K.mat(0x1a1a1a), 10, -1, deckY + 6, 0, g); for (let i = 0; i < 8; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.25, 6, 12), K.mat(K.C.rubber)); t.position.set(-L * 0.4 + i * 3.6, deckY - 1, B / 2 + 0.1); g.add(t); } }
  if (type === 'liner') { const ss = K.superstructure(L * 0.6, 12, B * 0.92, 4, {lit: 0.4, seed: 17}); ss.position.set(-L * 0.02, deckY, 0); g.add(ss); const ss2 = K.superstructure(L * 0.42, 5, B * 0.8, 1, {seed: 18}); ss2.position.set(0, deckY + 12, 0); g.add(ss2);
    const nF = o.funnels ?? 4; for (let i = 0; i < nF; i++) { const f = K.cyl(3.2, 3.4, 18, K.mat(0xe0a020), 16, L * 0.17 - i * L * 0.11, deckY + 26, 0, g); f.scale.x = 1.3; K.cyl(3.25, 3.25, 4, K.mat(0x111111), 16, L * 0.17 - i * L * 0.11, deckY + 33.5, 0, g).scale.x = 1.3; }
    for (const x of [L * 0.36, -L * 0.36]) K.cyl(0.4, 0.6, 50, K.mat(0x6a5a4a), 8, x, deckY + 25, 0, g); }
  if (type === 'clipper') { const masts = [[-L * 0.28, 1], [0, 1.15], [L * 0.26, 1.05]]; const sailM = K.mat(0xf0eadb, {side: 2, roughness: 0.95}); g.userData.sails = [];
    masts.forEach(([x, k]) => { K.cyl(0.35, 0.5, 48 * k, K.mat(0x5a3a22), 8, x, deckY + 24 * k, 0, g); for (let j = 0; j < 5; j++) { const w = (17 - j * 2.6) * k, h = 6.5 * k; const sg = new THREE.PlaneGeometry(w, h, 6, 3); const p = sg.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 1.0 * Math.cos(p.getX(i) / w * Math.PI) * (0.6 + 0.4 * (p.getY(i) / h + 0.5)));
        const sail = new THREE.Mesh(sg, sailM); sail.rotation.y = Math.PI / 2; sail.position.set(x + 0.8, deckY + 8 * k + j * 7.4 * k, 0); g.add(sail); g.userData.sails.push(sail); const yard = K.cyl(0.18, 0.18, w + 1, K.mat(0x5a3a22), 6, x + 0.5, deckY + 8 * k + j * 7.4 * k + h / 2, 0, g); yard.rotation.x = Math.PI / 2; } });
    const bs = K.cyl(0.25, 0.35, 18, K.mat(0x5a3a22), 8, L / 2 + 6, deckY + 4, 0, g); bs.rotation.z = -1.2; for (let j = 0; j < 3; j++) { const jib = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([K.V(L * 0.26, deckY + 40 - j * 6, 0), K.V(L / 2 + 12 - j * 3, deckY + 6, 0), K.V(L / 2 - 2 - j * 3, deckY + 3, 0)]), sailM); jib.geometry.computeVertexNormals(); g.add(jib); }
    const rig = []; masts.forEach(([x, k]) => { for (const s of [1, -1]) for (let j = 0; j < 5; j++) rig.push(K.V(x, deckY + 46 * k, 0), K.V(x - 4 + j * 2, deckY + 0.5, s * B * 0.48)); }); g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(rig), new THREE.LineBasicMaterial({color: 0x2a2018}))); }
  if (type === 'warship') { const ss = K.superstructure(30, 10, B * 0.6, 3, {base: '#8a9298', col: 0x8a9298, lit: 0, seed: 19}); ss.position.set(L * 0.05, deckY, 0); g.add(ss); const mast = makeLatticeK(24, 3, 0x7a8288); mast.position.set(L * 0.05, deckY + 10, 0); g.add(mast);
    for (const x of [L * 0.3, -L * 0.25]) { const tur = new THREE.Group(); K.cyl(3, 3.4, 2.4, grey, 16, 0, 1.2, 0, tur); K.box3(6, 0.5, 0.5, grey, 4, 1.4, 0, tur); tur.position.set(x, deckY, 0); if (x < 0) tur.rotation.y = Math.PI; g.add(tur); } K.cyl(2.0, 2.4, 9, grey, 12, -L * 0.08, deckY + 13, 0, g); }
  if (type === 'carrier') { K.box3(L * 1.0, 1.2, B * 1.8, K.mat(0x4a4e52, {roughness: 0.9}), 0, deckY + 0.6, B * 0.15, g); const lines = K.box3(L * 0.95, 0.05, 0.5, K.mat(0xf2f2ee), 0, deckY + 1.25, B * 0.15, g); const ang = K.box3(L * 0.55, 0.05, 0.5, K.mat(0xf2c230), -L * 0.15, deckY + 1.26, B * 0.35, g); ang.rotation.y = 0.15;
    const isl = K.superstructure(24, 16, 8, 5, {base: '#8a9298', col: 0x8a9298, lit: 0, seed: 21}); isl.position.set(L * 0.05, deckY + 1.2, -B * 0.62); g.add(isl); const m = makeLatticeK(14, 2, 0x7a8288); m.position.set(L * 0.05, deckY + 17, -B * 0.62); g.add(m); }
  if (type === 'fishing') { const ss = K.superstructure(6, 4, B * 0.7, 1, {seed: 23}); ss.position.set(L * 0.2, deckY, 0); g.add(ss); K.cyl(0.2, 0.25, 10, K.mat(0xd8d8d8), 6, 0, deckY + 5, 0, g); const boom = K.beam([0, deckY + 8, 0], [-L * 0.45, deckY + 3, 0], 0.15, K.mat(0xd8d8d8)); g.add(boom); }
  if (type === 'yacht') { for (let k = 0; k < 2; k++) { const ss = K.superstructure(L * (0.55 - k * 0.15), 2.8, B * (0.8 - k * 0.12), 1, {base: '#f4f4f0', lit: 0.1, seed: 25 + k}); ss.position.set(L * 0.02 - k * 2, deckY + k * 2.8, 0); g.add(ss); } K.box3(L * 0.25, 0.8, B * 0.62, K.mat(0x1c2a36, {metalness: 0.6, roughness: 0.1}), L * 0.12, deckY + 1.6, 0, g); }
  if (type === 'lake') { const ss = K.superstructure(L * 0.6, 6, B * 0.9, 2, {base: '#e8e0cc', seed: 27}); ss.position.set(0, deckY, 0); g.add(ss); K.cyl(1, 1.1, 8, K.mat(0x1a1a1a), 12, -L * 0.15, deckY + 10, 0, g); }
  if (o.wake !== false && ['container', 'tanker', 'bulk', 'cruise', 'ferry', 'tug', 'liner', 'warship', 'carrier', 'lake'].includes(type)) { const wk = K.wake(L, B); g.add(wk); g.userData.wake = wk; }
  return g; };
function makeLatticeK(h, w, col) { const g = new THREE.Group(); const m = K.mat(col, {metalness: 0.4}); for (const [x, z] of [[-w / 2, -w / 2], [w / 2, -w / 2], [-w / 2, w / 2], [w / 2, w / 2]]) K.box3(0.25, h, 0.25, m, x, h / 2, z, g); for (let y = 2; y < h; y += 2.5) { for (const s of [-w / 2, w / 2]) { K.box3(w, 0.15, 0.15, m, 0, y, s, g); K.box3(0.15, 0.15, w, m, s, y, 0, g); } } return g; }
K.lattice = makeLatticeK;
K.wake = (L, B) => { const g = new THREE.Group(); const m = new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false}); const shape = new THREE.Shape(); shape.moveTo(L * 0.5, 0); shape.lineTo(-L * 1.6, B * 2.2); shape.lineTo(-L * 1.6, B * 1.5); shape.lineTo(L * 0.45, 0); shape.lineTo(-L * 1.6, -B * 1.5); shape.lineTo(-L * 1.6, -B * 2.2);
  const w = new THREE.Mesh(new THREE.ShapeGeometry(shape), m); g.userData.noFit = true; w.rotation.x = -Math.PI / 2; w.position.y = 0.3; g.add(w); const trail = new THREE.Mesh(new THREE.PlaneGeometry(L * 1.5, B * 0.9), m); trail.rotation.x = -Math.PI / 2; trail.position.set(-L * 1.2, 0.32, 0); g.add(trail); return g; };
// ---------- submarine (modern) with x-ray internals ----------
K.veh.submarine = (o = {}) => { const g = new THREE.Group(); const L = o.len || 110, Dm = 10; const hullM = K.mat(0x1a1d21, {metalness: 0.35, roughness: 0.55});
  const prof = []; for (let i = 0; i <= 30; i++) { const v = i / 30; let r = Dm / 2; if (v < 0.1) r *= Math.sqrt(Math.sin(v / 0.1 * Math.PI / 2)); if (v > 0.7) r *= Math.pow(Math.max(0, 1 - (v - 0.7) / 0.3), 0.8) * 0.97 + 0.03; prof.push([Math.max(0.05, r), v * L]); }
  const hull = K.lathe(prof, hullM, 32); hull.rotation.z = Math.PI / 2; hull.position.x = L / 2; g.add(hull);
  const sail = K.extrude([[0, 0], [12, 0], [11, 9], [1.5, 9]], 3.2, hullM, 0.3); sail.position.set(L * 0.12, Dm * 0.4, 0); g.add(sail);
  for (const s of [1, -1]) { const p = K.box3(4, 0.25, 5, hullM, L * 0.12 + 7, Dm * 0.4 + 6, s * 4, g); }
  const tail = new THREE.Group(); tail.position.x = -L / 2 + 6; g.add(tail); for (let k = 0; k < 4; k++) { const fin = K.extrude([[0, 0], [5, 0], [3.5, 5], [0, 5]], 0.4, hullM); fin.rotation.x = k * Math.PI / 2; tail.add(fin); }
  const prop = new THREE.Group(); prop.position.x = -L / 2 + 1.0; g.add(prop); for (let k = 0; k < 7; k++) { const b = K.box3(0.3, 2.6, 0.9, K.metal(0xb8913f, 0.3), 0, 1.4, 0, null); b.rotation.x = 0.4; const piv = new THREE.Group(); piv.rotation.x = k / 7 * K.TAU; piv.add(b); prop.add(piv); }
  g.userData.prop = prop; g.userData.len = L;
  // internals (shown in x-ray): pressure hull, ballast tanks, compartments, reactor, torpedo room
  const inner = new THREE.Group(); inner.visible = !!o.internals; g.add(inner); g.userData.internals = inner;
  const ph = K.cyl(3.9, 3.9, L * 0.62, K.mat(0x6fd3ff, {transparent: true, opacity: 0.25}), 24, 0, 0, 0, inner); ph.rotation.z = Math.PI / 2; ph.userData.inner = true;
  const tankM = K.mat(0x3aa0ff, {transparent: true, opacity: 0.6}); g.userData.tanks = [];
  for (const x of [L * 0.38, -L * 0.36]) { const t = K.cyl(4.7, 4.7, 9, tankM, 20, x, 0, 0, inner); t.rotation.z = Math.PI / 2; t.userData.inner = true; g.userData.tanks.push(t); }
  const comp = [[L * 0.24, 0xffc42e, 'torpedo'], [L * 0.08, 0x9b6bff, 'control'], [-L * 0.05, 0x5ad18a, 'crew'], [-L * 0.18, 0xff5a3c, 'reactor'], [-L * 0.3, 0xe0e0e0, 'engine']];
  comp.forEach(([x, c, n]) => { const b = K.box3(L * 0.11, 3.2, 5, K.mat(c, {emissive: c, emissiveIntensity: 0.25}), x, -0.6, 0, inner); b.userData.inner = true; b.userData.name = n; });
  return g; };
// ---------- rockets ----------
// type: saturn | modern (two stage with legs) | small
K.veh.rocket = (type = 'modern', o = {}) => { const g = new THREE.Group(); const w = K.mat(0xf2f2ee, {roughness: 0.45}), b = K.mat(0x111214), gm = K.metal(0x8a8e92, 0.35);
  const stack = (segs) => { let y = 0; segs.forEach(([r, h, m, r2]) => { const c = K.cyl(r2 ?? r, r, h, m, 32, 0, y + h / 2, 0, g); y += h; }); return y; };
  let top;
  if (type === 'saturn') top = stack([[5, 42, w], [5, 3, b], [5, 25, w], [3.3, 4, w, 5], [3.3, 18, w], [3.3, 2, b], [2.2, 3, w, 3.3], [2.2, 10, w]]);
  else if (type === 'modern') top = stack([[1.85, 42, w], [1.85, 2, b], [1.85, 12, w], [2.6, 2, w, 1.85], [2.6, 10, w]]);
  else top = stack([[0.9, 14, w], [0.9, 6, w]]);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(type === 'saturn' ? 2.2 : type === 'modern' ? 2.6 : 0.9, type === 'saturn' ? 8 : 6, 32), w); nose.position.y = top + (type === 'saturn' ? 4 : 3); g.add(nose);
  if (type === 'saturn') { const esc = K.cyl(0.3, 0.3, 8, K.mat(0xd9771e), 8, 0, top + 11, 0, g); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.78; const f = K.box3(0.4, 6, 3, b, Math.cos(a) * 5.6, 3, Math.sin(a) * 5.6, g); f.rotation.y = -a; } }
  if (type === 'modern') { for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.78; const leg = K.beam([Math.cos(a) * 1.8, 6, Math.sin(a) * 1.8], [Math.cos(a) * 6, 0, Math.sin(a) * 6], 0.25, b); g.add(leg); const fin = K.box3(0.15, 1.6, 1.2, gm, Math.cos(a) * 2.2, 41, Math.sin(a) * 2.2, g); fin.rotation.y = -a; } }
  const eng = new THREE.Group(); g.add(eng); const nE = type === 'saturn' ? 5 : type === 'modern' ? 9 : 1; for (let i = 0; i < nE; i++) { const a = i / Math.max(1, nE - 1) * K.TAU; const r = i === 0 ? 0 : (type === 'saturn' ? 2.8 : 1.1); const bell = new THREE.Mesh(new THREE.CylinderGeometry(type === 'saturn' ? 0.6 : 0.2, type === 'saturn' ? 1.4 : 0.45, type === 'saturn' ? 3 : 1.2, 16, 1, true), K.metal(0x5a4a3a, 0.4)); bell.position.set(Math.cos(a) * r, -(type === 'saturn' ? 1.5 : 0.6), Math.sin(a) * r); eng.add(bell); }
  const flame = new THREE.Group(); g.add(flame); flame.visible = false; const fm = new THREE.Mesh(new THREE.ConeGeometry(type === 'saturn' ? 7 : 3, type === 'saturn' ? 40 : 18, 20, 1, true), new THREE.MeshBasicMaterial({color: 0xffb040, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false})); fm.rotation.x = Math.PI; fm.position.y = -(type === 'saturn' ? 22 : 10); flame.add(fm);
  const fc = K.sprite(0xfff0c0, type === 'saturn' ? 40 : 18); fc.position.y = -4; flame.add(fc); g.userData = {flame, height: top + 8, len: top}; return g; };
// ---------- motion helpers ----------
K.follow = (obj, curve, u, y = 0, bank = 0) => { const p = curve.getPointAt(clamp(u)), q = curve.getPointAt(clamp(u + 0.002)); obj.position.copy(p); obj.position.y += y; obj.rotation.set(0, Math.atan2(-(q.z - p.z), q.x - p.x), 0); obj.rotation.x = bank; };
K.smoke = (n = 40, col = 0x9aa0a8, size = 6) => { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({map: puffTexK(), color: col, transparent: true, opacity: 0.5, depthWrite: false})); s.userData.ph = hash(i); g.add(s); }
  g.userData.update = (t, from, wind = [1, 0.4, 0], rate = 0.25, spread = 1) => { g.children.forEach((s, i) => { const a = (t * rate + s.userData.ph) % 1; s.position.set(from.x + wind[0] * a * 30 * spread + (hash(i + 3) - .5) * 2, from.y + a * 20 * spread * wind[1] * 2 + a * 4, from.z + wind[2] * a * 30 + (hash(i + 5) - .5) * 2);
    const k = size * (0.4 + a * 2.2); s.scale.set(k, k, 1); s.material.opacity = 0.55 * (1 - a); }); }; return g; };
let _puffK = null; function puffTexK() { if (_puffK) return _puffK; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.4)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); _puffK = new THREE.CanvasTexture(c); return _puffK; }
K.puffTex = puffTexK;
