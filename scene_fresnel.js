const TITLE = {top: 'HOW IT WORKS', big: 'Lighthouse Lens'};
// ---------- night sky ----------
const nightTex = gradTex([[0, '#050a1c'], [0.45, '#0f1d3d'], [0.62, '#2b3b5e'], [1, '#0a1226']]);
const NST = 500; const starGeo = new THREE.BufferGeometry(); const sp = new Float32Array(NST * 3);
for (let i = 0; i < NST; i++) { const a = hash(i) * Math.PI * 2, e = 0.08 + hash(i + 3) * 1.3; sp[i * 3] = 300 * Math.cos(e) * Math.cos(a); sp[i * 3 + 1] = 300 * Math.sin(e); sp[i * 3 + 2] = 300 * Math.cos(e) * Math.sin(a); }
starGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({map: dotTex, size: 1.6, transparent: true, depthWrite: false, color: 0xdfe8ff, fog: false, sizeAttenuation: true})); S.add(stars);
// ---------- lighthouse ----------
function lighthouse() {
  const g = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({color: 0xe8e4da, roughness: 0.8}), red = new THREE.MeshStandardMaterial({color: 0x9c2a22, roughness: 0.8});
  const dark = new THREE.MeshStandardMaterial({color: 0x1b2126, roughness: 0.5, metalness: 0.4});
  for (let i = 0; i < 6; i++) { const r0 = 2.2 - i * 0.18, r1 = 2.2 - (i + 1) * 0.18; const seg = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, 3, 32), i % 2 ? red : white); seg.position.y = 1.5 + i * 3; g.add(seg); }
  const gal = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.25, 32), dark); gal.position.y = 18.1; g.add(gal);
  const lantern = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 1.9, 24, 1, true), new THREE.MeshStandardMaterial({color: 0xfff3c4, emissive: 0xffd36a, emissiveIntensity: 0.9, transparent: true, opacity: 0.75, side: 2})); lantern.position.y = 19.2; g.add(lantern);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1.05, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), dark); dome.position.y = 20.15; g.add(dome);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({map: dotTex, color: 0xffd36a, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, fog: false})); glow.scale.set(9, 9, 1); glow.position.y = 19.2; g.add(glow);
  const rock = new THREE.Mesh(new THREE.IcosahedronGeometry(5, 1), new THREE.MeshStandardMaterial({color: 0x2e3438, roughness: 1, flatShading: true})); rock.scale.set(1.3, 0.45, 1.1); rock.position.y = -0.6; g.add(rock);
  // beams
  const beamTex = (() => { const c = document.createElement('canvas'); c.width = 4; c.height = 256; const x = c.getContext('2d'); const lg = x.createLinearGradient(0, 0, 0, 256); lg.addColorStop(0, 'rgba(255,240,190,0.0)'); lg.addColorStop(0.92, 'rgba(255,240,190,0.55)'); lg.addColorStop(1, 'rgba(255,240,190,0.9)'); x.fillStyle = lg; x.fillRect(0, 0, 4, 256); return new THREE.CanvasTexture(c); })();
  const beams = new THREE.Group(); beams.position.y = 19.2; g.add(beams);
  for (let k = 0; k < 2; k++) { const cg = new THREE.ConeGeometry(5, 80, 24, 1, true); cg.translate(0, -40, 0); cg.rotateZ(Math.PI / 2);
    const b = new THREE.Mesh(cg, new THREE.MeshBasicMaterial({map: beamTex, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, side: 2, fog: false}));
    b.rotation.y = k * Math.PI; beams.add(b); }
  g.userData = {beams, glow}; return g;
}
const lh = lighthouse(); S.add(lh); const lh2 = lighthouse(); lh2.position.set(-60, 0, -70); lh2.scale.setScalar(0.8); S.add(lh2);
const ship = new THREE.Group(); S.add(ship);
{ const hull = new THREE.Mesh(new THREE.BoxGeometry(6, 1.2, 1.6), new THREE.MeshStandardMaterial({color: 0x23282c})); hull.position.y = 0.4; ship.add(hull);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.2, 1.2), new THREE.MeshStandardMaterial({color: 0xd9d4c8})); cab.position.set(-1.6, 1.5, 0); ship.add(cab);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3), new THREE.MeshStandardMaterial({color: 0x888888})); mast.position.set(0.8, 2.3, 0); ship.add(mast);
  const lamp = new THREE.Sprite(new THREE.SpriteMaterial({map: dotTex, color: 0xff5544, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false})); lamp.scale.set(0.8, 0.8, 1); lamp.position.set(0.8, 3.9, 0); ship.add(lamp); }
// ---------- diagram (cross-section, plane z=0) ----------
const dia = new THREE.Group(); S.add(dia);
const flame = new THREE.Sprite(new THREE.SpriteMaterial({map: dotTex, color: 0xffc23a, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending})); flame.scale.set(1.6, 1.6, 1); dia.add(flame);
const flameCore = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 8), new THREE.MeshBasicMaterial({color: 0xfff4c0})); dia.add(flameCore);
const NR = 36; const rays = [];
for (let i = 0; i < NR; i++) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(3 * 3), 3));
  const l = new THREE.Line(g, new THREE.LineBasicMaterial({color: 0xffd36a, transparent: true, opacity: 0.9})); dia.add(l); rays.push(l); }
function setRay(l, pts, op = 0.9, col = 0xffd36a) { const p = l.geometry.attributes.position.array; for (let k = 0; k < 3; k++) { const q = pts[Math.min(k, pts.length - 1)]; p[k * 3] = q[0]; p[k * 3 + 1] = q[1]; p[k * 3 + 2] = 0; }
  l.geometry.attributes.position.needsUpdate = true; l.geometry.computeBoundingSphere(); l.material.opacity = op; l.material.color.set(col); l.visible = op > 0.01; }
// lens profile: flat back at x=LX, convex front x(y) = LX + T*(1-(y/LH)^2)
const LX = 3.2, LH = 3.0, T = 1.6, NBAND = 6;
const lensMat = new THREE.MeshBasicMaterial({color: 0x7fd6ff, transparent: true, opacity: 0.35, side: 2, depthWrite: false});
const lensLine = new THREE.LineBasicMaterial({color: 0xbfefff});
const bands = [];
for (let k = 0; k < NBAND * 2; k++) { const m = new THREE.Mesh(new THREE.BufferGeometry(), lensMat); const ln = new THREE.LineLoop(new THREE.BufferGeometry(), lensLine); dia.add(m, ln); bands.push({m, ln}); }
const deadMat = new THREE.MeshBasicMaterial({color: 0x8a8f94, transparent: true, opacity: 0.55, side: 2, depthWrite: false});
const deadMesh = new THREE.Mesh(new THREE.BufferGeometry(), deadMat); dia.add(deadMesh);
const fx = y => LX + T * (1 - (y / LH) ** 2);
function bandPoly(y0, y1, f) { // f 0 = solid lens, 1 = collapsed fresnel
  const base = 0.12; const shift = f * (Math.min(fx(y0), fx(y1)) - LX - base); const pts = [[LX, y0], [LX, y1]]; const n = 8;
  for (let j = 0; j <= n; j++) { const y = y1 + (y0 - y1) * j / n; pts.push([fx(y) - shift, y]); } return pts; }
function polyGeo(geo, pts) { // triangle fan (convex-ish polygon)
  const v = []; for (let j = 1; j < pts.length - 1; j++) v.push(pts[0][0], pts[0][1], 0, pts[j][0], pts[j][1], 0, pts[j + 1][0], pts[j + 1][1], 0);
  geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); geo.computeBoundingSphere(); }
function lineGeo(geo, pts) { geo.setAttribute('position', new THREE.Float32BufferAttribute(pts.flatMap(p => [p[0], p[1], 0]), 3)); geo.computeBoundingSphere(); }
function drawLens(f, vis = 1) { for (let k = 0; k < NBAND * 2; k++) { const y0 = -LH + (2 * LH) * k / (NBAND * 2), y1 = -LH + (2 * LH) * (k + 1) / (NBAND * 2);
    const pts = bandPoly(y0, y1, f); polyGeo(bands[k].m.geometry, pts); lineGeo(bands[k].ln.geometry, pts); bands[k].m.visible = bands[k].ln.visible = vis > 0; }
  lensMat.opacity = 0.35 * vis; }
// prisms above/below
const prisms = new THREE.Group(); dia.add(prisms);
for (const s of [1, -1]) for (let k = 0; k < 4; k++) { const y = s * (LH + 0.7 + k * 0.85), x = LX - 0.4 - k * 0.55;
  const pts = [[x, y - 0.35], [x + 0.75, y + s * 0.05], [x, y + 0.35]];
  const m = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({color: 0x9fe3ff, transparent: true, opacity: 0.45, side: 2, depthWrite: false})); polyGeo(m.geometry, pts);
  const l = new THREE.LineLoop(new THREE.BufferGeometry(), lensLine); lineGeo(l.geometry, pts); m.userData = {x, y}; prisms.add(m, l); }
// ---------- 3D fresnel assembly (beehive) ----------
const hive = new THREE.Group(); S.add(hive);
const glassMat = new THREE.MeshStandardMaterial({color: 0xbfe9f5, roughness: 0.05, metalness: 0.6, transparent: true, opacity: 0.55, emissive: 0x335566, side: 2});
const brass = new THREE.MeshStandardMaterial({color: 0xb8913f, roughness: 0.35, metalness: 0.9});
function ringProfile(r, h, a) { return [new THREE.Vector2(r, -h / 2), new THREE.Vector2(r + a, 0), new THREE.Vector2(r, h / 2)]; }
for (let k = -7; k <= 7; k++) { const y = k * 0.42; const r = 1.6 - (Math.abs(k) > 3 ? (Math.abs(k) - 3) * 0.16 : 0); const a = Math.abs(k) > 3 ? 0.22 : 0.12;
  const ring = new THREE.Mesh(new THREE.LatheGeometry(ringProfile(r, 0.4, a), 48), glassMat); ring.position.y = y; hive.add(ring);
  const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.LatheGeometry(ringProfile(r, 0.4, a), 24), 20), new THREE.LineBasicMaterial({color: 0xe6fbff, transparent: true, opacity: 0.55})); e.position.y = y; hive.add(e); }
for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; const bar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 6.6, 0.08), brass); bar.position.set(1.85 * Math.cos(a), 0, 1.85 * Math.sin(a)); hive.add(bar); }
for (const y of [-3.3, 3.3]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.07, 8, 48).rotateX(Math.PI / 2), brass); ring.position.y = y; hive.add(ring); }
const hiveFlame = new THREE.Sprite(new THREE.SpriteMaterial({map: dotTex, color: 0xffc23a, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending})); hiveFlame.scale.set(2.2, 2.2, 1); hive.add(hiveFlame);
const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.6, 3, 24), new THREE.MeshStandardMaterial({color: 0x2a3a2e, metalness: 0.6, roughness: 0.4})); pedestal.position.y = -5; hive.add(pedestal);
const mercury = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.35, 16, 64).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({color: 0xd9dde2, metalness: 1, roughness: 0.08})); mercury.position.y = -3.65; hive.add(mercury);
const hiveBeams = new THREE.Group(); hive.add(hiveBeams);
for (let k = 0; k < 4; k++) { const cg = new THREE.CylinderGeometry(1.4, 2.4, 30, 24, 1, true); cg.translate(0, 15, 0); cg.rotateZ(-Math.PI / 2);
  const b = new THREE.Mesh(cg, new THREE.MeshBasicMaterial({color: 0xffe7a3, transparent: true, opacity: 0.12, depthWrite: false, blending: THREE.AdditiveBlending, side: 2})); b.rotation.y = k * Math.PI / 2; hiveBeams.add(b); }

function env(mode) { baseEnv(mode === 'night' ? 'above' : mode);
  const night = mode === 'night'; stars.visible = night; lh.visible = lh2.visible = ship.visible = night; dia.visible = mode === 'bp' || mode === 'xray'; hive.visible = false;
  if (night) { S.background = nightTex; S.fog = new THREE.Fog(0x0f1d3d, 40, 220); surfTop.material.color.set(0x0b1f33); hemi.intensity = 0.35; sun.intensity = 0.25; }
  else surfTop.material.color.set(0x1d5f86);
  rays.forEach(r => r.visible = false); bands.forEach(b => { b.m.visible = b.ln.visible = false; }); prisms.visible = false; deadMesh.visible = false; flame.visible = flameCore.visible = true; mercury.visible = false; pedestal.visible = true; hiveBeams.visible = false;
}
function spin(g, t, speed) { g.userData.beams.rotation.y = t * speed; }
function fan(u, keepBand = 0) { // rays in all directions from origin, growing
  for (let i = 0; i < NR; i++) { const a = i / NR * Math.PI * 2; const len = 9 * ease(u * 1.5); const horiz = Math.abs(Math.sin(a)) < 0.12 && Math.cos(a) > 0;
    const op = keepBand ? (horiz ? 1 : lerp(0.9, 0.28, keepBand)) : 0.9; setRay(rays[i], [[0, 0], [len * Math.cos(a), len * Math.sin(a)]], op, horiz && keepBand ? 0xffe07a : (keepBand ? 0x8a8f94 : 0xffd36a)); } }
function lensRays(u, f, prismOn = 0) { let n = 0;
  for (let i = 0; i < 9; i++) { const y = -LH * 0.85 + (1.7 * LH) * i / 8; const hit = [LX, y]; const far = [LX + 2 + 9 * ease(u), y];
    const p1 = [hit[0] * ease(u * 3) , hit[1] * ease(u * 3)]; setRay(rays[n++], u < 0.33 ? [[0, 0], p1] : [[0, 0], hit, far], 0.95); }
  if (prismOn) for (const s of [1, -1]) for (let k = 0; k < 4; k++) { const y = s * (LH + 0.7 + k * 0.85), x = LX - 0.4 - k * 0.55 + 0.3;
    setRay(rays[n++], [[0, 0], [x, y], [x + 2 + 8 * ease(prismOn), y]], 0.95, 0xffe07a); }
  for (; n < NR; n++) rays[n].visible = false; }
function lhView(t, dist, az, el, ty = 9, fov = 40) { orb(0, ty, 0, dist, az, el, fov); }

const shots = [
  // 0 hook: lighthouse at night, beams sweeping
  (u, D, t) => { env('night'); waves(t, 0.6); spin(lh, t, 0.9); spin(lh2, t, 1.6); ship.position.set(30, 0, 25); lhView(t, 46 - u * 6, 30 + u * 12, 10, 10, 42); return {}; },
  // 1 problem: zoom into lantern -> flame
  (u, D, t) => { env('xray'); flame.visible = true; fan(0); rays.forEach(r => r.visible = false); look(0, 0, lerp(14, 9, u), 0, 0, 0, 40); return {tag: 'THE PROBLEM'}; },
  // 2 rays every direction
  (u, D, t) => { env('xray'); fan(u); look(0, 0, 22, 0, 0, 0, 40); return {tag: 'OPEN FLAME'}; },
  // 3 97% wasted
  (u, D, t) => { env('xray'); fan(1, sm(u * 2)); look(1.5, 0, 22, 1.5, 0, 0, 40); return {stat: u > 0.2 ? {big: '97%', sub: 'OF THE LIGHT WASTED', t0: 0.2 * D, tt: t} : null}; },
  // 4 solid lens
  (u, D, t) => { env('xray'); drawLens(0, 1); lensRays(u, 0); look(3.5, 0, 22, 3.5, 0, 0, 40);
    return {tag: 'SOLID LENS', pins: u > 0.5 ? [{text: 'HEAVY GLASS', pos: new THREE.Vector3(LX + 0.8, LH * 0.3, 0)}] : []}; },
  // 5 1822 Fresnel
  (u, D, t) => { env('bp'); dia.visible = true; drawLens(0, 1); look(3.5, 0, lerp(20, 17, u), 3.5, 0, 0, 40); return {tag: '1822 · FRANCE'}; },
  // 6 dead weight
  (u, D, t) => { env('bp'); dia.visible = true; drawLens(0, 1); deadMesh.visible = u > 0.3; const pts = [[LX, -LH * 0.9], [LX, LH * 0.9]]; const n = 16;
    for (let j = 0; j <= n; j++) { const y = LH * 0.9 - 1.8 * LH * j / n; pts.push([LX + (fx(y) - LX) * 0.82, y]); } polyGeo(deadMesh.geometry, pts); deadMat.opacity = 0.6 * sm((u - 0.3) / 0.3);
    look(4.2, 0, 15, 4.2, 0, 0, 40); return {tag: 'DEAD WEIGHT', pins: u > 0.45 ? [{text: 'ONLY THE CURVE BENDS LIGHT', pos: new THREE.Vector3(fx(LH * 0.5) + 0.1, LH * 0.5, 0)}] : []}; },
  // 7 collapse into rings
  (u, D, t) => { env('bp'); dia.visible = true; drawLens(sm((u - 0.1) / 0.7)); look(4, 0, 15, 4, 0, 0, 40); return {tag: 'FRESNEL LENS'}; },
  // 8 prisms
  (u, D, t) => { env('xray'); drawLens(1); prisms.visible = true; lensRays(1, 1, sm((u - 0.2) / 0.6)); look(3.5, 0, 26, 3.5, 0, 0, 40); return {tag: 'PRISMS'}; },
  // 9 beehive
  (u, D, t) => { env('xray'); dia.visible = false; hive.visible = true; hive.rotation.y = t * 0.3; orb(0, -0.8, 0, 21, 30 + u * 40, 12, 40); return {tag: 'THE BEEHIVE'}; },
  // 10 80%
  (u, D, t) => { env('xray'); dia.visible = false; hive.visible = true; hiveBeams.visible = true; hive.rotation.y = t * 0.3; hiveBeams.children.forEach(b => b.material.opacity = 0.07 * sm(u * 2)); orb(0, -0.5, 0, 22, 60, 25, 42);
    return {stat: u > 0.2 ? {big: '80%', sub: 'OF THE LIGHT SENT OUT', t0: 0.2 * D, tt: t} : null}; },
  // 11 Cordouan 1823, 20+ miles
  (u, D, t) => { env('night'); waves(t, 0.6); spin(lh, t, 0.6); lh2.visible = false; ship.position.set(60, 0, 50); lhView(t, 70, 20 + u * 10, 6, 10, 40);
    return {tag: '1823 · CORDOUAN, FRANCE', stat: u > 0.45 ? {big: '20+ MILES', sub: 'VISIBLE AT SEA', t0: 0.45 * D, tt: t} : null}; },
  // 12 flash sweep past ship
  (u, D, t) => { env('night'); waves(t, 0.6); spin(lh, t, 1.1); lh2.visible = false; ship.position.set(8, 0, 32); ship.rotation.y = 0.3; look(10, 3, 46, 2, 10, 0, 44); return {tag: 'ROTATING LENS'}; },
  // 13 mercury bath
  (u, D, t) => { env('xray'); dia.visible = false; hive.visible = true; mercury.visible = true; hive.rotation.y = t * 0.8; orb(0, -2.2, 0, 18, 40, 12, 40);
    return {tag: 'MERCURY BATH', pins: u > 0.3 ? [{text: 'LIQUID MERCURY', pos: wpos(mercury, [1.7, 0.35, 0])}] : []}; },
  // 14 flash patterns
  (u, D, t) => { env('night'); waves(t, 0.6); spin(lh, t, 1.0); spin(lh2, t, 2.2); ship.position.set(25, 0, 50); ship.rotation.y = 0; look(30, 6, 80, -20, 10, -20, 42);
    return {tag: 'EACH LIGHT IS UNIQUE', pins: u > 0.3 ? [{text: 'ONE FLASH', pos: wpos(lh, [0, 21, 0])}, {text: 'TWO FLASHES', pos: wpos(lh2, [0, 21, 0])}] : []}; },
  // 15 outro
  (u, D, t) => { env('night'); waves(t, 0.6); spin(lh, t, 0.9); lh2.visible = false; lhView(t, 30, 60 + u * 20, 20, 12, 42); return {}; },
];
