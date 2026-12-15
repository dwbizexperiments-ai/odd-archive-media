const TITLE = {top: 'HOW IT WORKS', big: 'Lady Liberty'};
const BROWN = new THREE.Color(0xb8733a), GREEN = new THREE.Color(0x6fae98);
const skinM = new THREE.MeshStandardMaterial({color: GREEN.clone(), roughness: 0.55, metalness: 0.35, side: 2, transparent: true, opacity: 1, flatShading: false});
const ironM = new THREE.MeshStandardMaterial({color: 0x3a3f45, roughness: 0.6, metalness: 0.7}), steelM = new THREE.MeshStandardMaterial({color: 0xc8d0d8, roughness: 0.25, metalness: 0.9});
const glowM = new THREE.MeshBasicMaterial({color: 0x6fd3ff, transparent: true, opacity: 0.85});
// ---------- statue ----------
const statue = new THREE.Group(); S.add(statue); const skinParts = [];
function addSkin(geo, pos, rot) { const m = new THREE.Mesh(geo, skinM); if (pos) m.position.set(...pos); if (rot) m.rotation.set(...rot); statue.add(m); skinParts.push(m);
  const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), new THREE.LineBasicMaterial({color: 0x6fd3ff, transparent: true, opacity: 0})); e.position.copy(m.position); e.rotation.copy(m.rotation); statue.add(e); m.userData.edge = e; return m; }
{ const prof = []; for (let i = 0; i <= 24; i++) { const v = i / 24; prof.push(new THREE.Vector2(6.2 - 2.6 * v + 0.6 * Math.sin(v * Math.PI) - (v > 0.9 ? (v - 0.9) * 12 : 0), v * 30)); }
  const rg = new THREE.LatheGeometry(prof, 48); const p = rg.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = p.getY(i); const th = Math.atan2(z, x); const f = 1 + 0.06 * Math.sin(th * 9 + y * 0.15) * (1 - y / 34); p.setX(i, x * f); p.setZ(i, z * f * 0.8); } rg.computeVertexNormals(); addSkin(rg);
  addSkin(new THREE.CylinderGeometry(1.0, 2.6, 3.4, 16), [0, 31.2, 0]); addSkin(new THREE.SphereGeometry(1.9, 24, 18), [0, 33.9, 0.2]);
  for (let k = 0; k < 7; k++) { const a = -1.3 + k * 0.43; const sp = addSkin(new THREE.ConeGeometry(0.35, 3.4, 8), [Math.sin(a) * 2.6, 36.5 + Math.cos(a) * 0.6, Math.cos(a) * 1.2], [Math.cos(a) * 0.4 - 0.1, 0, -Math.sin(a) * 1.0]); }
  addSkin(new THREE.TorusGeometry(2.4, 0.35, 8, 24), [0, 35.6, 0.2], [Math.PI / 2 - 0.15, 0, 0]);
  const arm = addSkin(new THREE.CylinderGeometry(0.9, 1.2, 14, 14), [3.2, 36, 0], [0, 0, -0.18]);
  addSkin(new THREE.CylinderGeometry(0.9, 0.6, 3, 14), [4.6, 44, 0]); addSkin(new THREE.CylinderGeometry(1.6, 0.9, 1.4, 16), [4.6, 46, 0]);
  addSkin(new THREE.BoxGeometry(3.4, 5, 0.9), [-4.6, 22, 2.2], [0.1, 0.2, 0.35]); addSkin(new THREE.CylinderGeometry(0.9, 1.1, 7, 12), [-3.6, 25, 1.5], [0.5, 0, 0.5]); }
const flame = new THREE.Mesh(new THREE.ConeGeometry(1.2, 3.2, 16), new THREE.MeshStandardMaterial({color: 0xe8b84a, metalness: 0.9, roughness: 0.2, emissive: 0x6a4a10})); flame.position.set(4.6, 48.3, 0); statue.add(flame);
// interior: Eiffel pylon + secondary frame + saddles
const frame = new THREE.Group(); statue.add(frame); const pylonBars = [];
for (const [x, z] of [[-1.4, -1.4], [1.4, -1.4], [-1.4, 1.4], [1.4, 1.4]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.35, 30, 0.35), ironM); b.position.set(x, 15, z); frame.add(b); pylonBars.push(b); }
for (let y = 1; y < 30; y += 3) for (const s of [-1.4, 1.4]) { const a = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.15, 0.15), ironM); a.position.set(0, y, s); frame.add(a); const c = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.15, 2.8), ironM); c.position.set(s, y, 0); frame.add(c); pylonBars.push(a, c); }
const branches = new THREE.Group(); frame.add(branches); const saddles = new THREE.Group(); frame.add(saddles);
for (let i = 0; i < 70; i++) { const y = 1.5 + (i % 14) * 2.1, th = Math.floor(i / 14) / 5 * Math.PI * 2 + (i % 3) * 0.3; const r = 6.2 - 2.6 * (y / 30) + 0.6 * Math.sin(y / 30 * Math.PI) - 0.35;
  const a = new THREE.Vector3(Math.cos(th) * 1.4, y, Math.sin(th) * 1.4), b = new THREE.Vector3(Math.cos(th) * r, y + 0.6, Math.sin(th) * r * 0.8);
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, a.distanceTo(b), 4), ironM); c.position.copy(a).lerp(b, 0.5); c.lookAt(b); c.rotateX(Math.PI / 2); branches.add(c);
  const sd = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.3, 0.22), new THREE.MeshStandardMaterial({color: 0xd9894a, emissive: 0x3a1a05})); sd.position.copy(b); saddles.add(sd); }
// pedestal + island
const pedestal = new THREE.Group(); S.add(pedestal);
{ const pm = new THREE.MeshStandardMaterial({color: 0xbab1a0, roughness: 0.9}); const p1 = new THREE.Mesh(new THREE.CylinderGeometry(10, 13, 27, 4, 1), pm); p1.rotation.y = Math.PI / 4; p1.position.y = -13.5; pedestal.add(p1);
  const p2 = new THREE.Mesh(new THREE.CylinderGeometry(22, 26, 8, 11), pm); p2.position.y = -31; pedestal.add(p2); const isl = new THREE.Mesh(new THREE.CylinderGeometry(60, 70, 6, 24), new THREE.MeshStandardMaterial({color: 0x5f7a44})); isl.position.y = -36; pedestal.add(isl); }
const harbor = new THREE.Mesh(new THREE.PlaneGeometry(1500, 1500).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({color: 0x2d5a72, roughness: 0.2, metalness: 0.2})); harbor.position.y = -38; S.add(harbor);
// wind streaks
const NW = 120; const wind = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(NW * 6), 3)), new THREE.LineBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.5})); S.add(wind);
function blow(t) { const p = wind.geometry.attributes.position.array; for (let i = 0; i < NW; i++) { const x = ((t * 30 + hash(i) * 120) % 120) - 60, y = -10 + hash(i + 1) * 60, z = -20 + hash(i + 2) * 30; p.set([x, y, z, x + 5 + hash(i) * 6, y, z], i * 6); } wind.geometry.attributes.position.needsUpdate = true; }
// workshop: plaster scale models, wooden mold, copper sheet, hammer
const shop = new THREE.Group(); S.add(shop); const plasterM = new THREE.MeshStandardMaterial({color: 0xeeeae0, roughness: 0.95});
const models = []; for (const s of [0.05, 0.12, 0.25]) { const m = statue.clone(true); m.traverse(o => { if (o.isMesh) o.material = plasterM; if (o.isLineSegments) o.visible = false; }); m.scale.setScalar(s); shop.add(m); models.push(m); }
const plasterHand = new THREE.Group(); shop.add(plasterHand); { const palm = new THREE.Mesh(new THREE.BoxGeometry(3, 3.6, 1.4), plasterM); plasterHand.add(palm); for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 3.2, 10), plasterM); f.position.set(-1.1 + i * 0.73, 3.3, 0); plasterHand.add(f); } const th = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 2.4, 10), plasterM); th.position.set(1.9, 0.6, 0.3); th.rotation.z = -0.9; plasterHand.add(th); }
const mold = new THREE.Group(); shop.add(mold); const woodM = new THREE.MeshStandardMaterial({color: 0x8a6a42, roughness: 0.85});
for (let i = 0; i < 9; i++) { const rib = new THREE.Mesh(new THREE.TorusGeometry(3, 0.15, 6, 20, Math.PI), woodM); rib.position.z = -2 + i * 0.5; mold.add(rib); } for (let k = 0; k < 7; k++) { const a = k / 6 * Math.PI; const sl = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 4.4), woodM); sl.position.set(Math.cos(a) * 3, Math.sin(a) * 3, 0); mold.add(sl); }
const sheetGeo = new THREE.PlaneGeometry(5.6, 4, 24, 12); const sheetBase = sheetGeo.attributes.position.array.slice(); const sheet = new THREE.Mesh(sheetGeo, new THREE.MeshStandardMaterial({color: 0xc8783a, metalness: 0.85, roughness: 0.3, side: 2})); sheet.rotation.x = -Math.PI / 2; sheet.position.y = 3.1; mold.add(sheet);
function shapeSheet(k) { const p = sheetGeo.attributes.position.array; for (let i = 0; i < p.length; i += 3) { const x = sheetBase[i], y = sheetBase[i + 1]; const a = x / 2.9 * Math.PI / 2; p[i] = lerp(x, Math.sin(a) * 2.9, k); p[i + 2] = -lerp(0, (1 - Math.cos(a)) * 2.9, k) + Math.sin(x * 3 + y * 2) * 0.05 * k; } sheetGeo.attributes.position.needsUpdate = true; sheetGeo.computeVertexNormals(); }
const hammer = new THREE.Group(); mold.add(hammer); { const h = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 8), woodM); h.position.y = 1.1; hammer.add(h); const hd = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.8, 12), ironM); hd.rotation.z = Math.PI / 2; hd.position.y = 2.2; hammer.add(hd); }
// pennies vs sheet
const pennies = new THREE.Group(); S.add(pennies); for (let i = 0; i < 2; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, 0.15, 40), new THREE.MeshStandardMaterial({color: 0xb5653a, metalness: 0.9, roughness: 0.3})); c.position.y = i * 0.16; pennies.add(c); }
const slab = new THREE.Mesh(new THREE.BoxGeometry(5, 0.31, 3), new THREE.MeshStandardMaterial({color: 0x6fae98, metalness: 0.4, roughness: 0.5})); slab.position.set(5.5, 0.08, 0); pennies.add(slab);
// sheet grid (300 sheets)
const quilt = new THREE.Group(); S.add(quilt); for (let i = 0; i < 300; i++) { const q = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshStandardMaterial({color: 0xc8783a, metalness: 0.8, roughness: 0.35, side: 2})); q.position.set((i % 20) * 1 - 9.5, Math.floor(i / 20) * 1 - 7, 0); quilt.add(q); }
// crates on a ship
const voyage = new THREE.Group(); S.add(voyage); { const hull = new THREE.Mesh(new THREE.BoxGeometry(70, 8, 14), new THREE.MeshStandardMaterial({color: 0x2a2a2e})); hull.position.y = -2; voyage.add(hull);
  const cm = new THREE.MeshStandardMaterial({color: 0xb08a5a, roughness: 0.9}); for (let i = 0; i < 214; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.6, 2.2), cm); c.position.set(-30 + (i % 24) * 2.5, 2.9 + Math.floor(i / 72) * 1.7, -5 + Math.floor((i % 72) / 24) * 2.5 + (Math.floor(i / 72) % 2) * 1.2); voyage.add(c); } }
const ALL = [statue, pedestal, harbor, wind, shop, pennies, quilt, voyage];
const parisTex = gradTex([[0, '#2a2018'], [1, '#120d08']]);
function env(mode) { worldReset(); ALL.forEach(o => o.visible = false); if (mode === 'land') { landEnv(); ground.visible = false; trees.visible = false; S.background = skyTex; S.fog = new THREE.Fog(0xbcd6e8, 250, 1400); } else baseEnv(mode); }
function look3(mode) { const x = mode === 'xray'; skinM.opacity = x ? 0.12 : 1; skinM.depthWrite = !x; skinParts.forEach(m => m.userData.edge.material.opacity = x ? 0.55 : 0); frame.visible = x; flame.visible = true; }
function resetScene(t) { statue.rotation.set(0, 0, 0); statue.position.set(0, 0, 0); statue.scale.setScalar(1); skinM.color.copy(GREEN); look3('solid'); pylonBars.forEach(b => b.material = ironM); models.forEach(m => m.visible = true); plasterHand.visible = false; mold.visible = false; }

const shots = [
  // 0 hook: statue, zoom toward the skin, two pennies
  (u, D, t) => { env('land'); statue.visible = true; pedestal.visible = true; harbor.visible = true; orb(0, lerp(10, 26, u), 0, lerp(150, 70, sm(u)), 110, 12, 40);
    return {pins: u > 0.45 ? [{text: 'SKIN: 2 PENNIES THICK', pos: new THREE.Vector3(2, 20, 5)}] : []}; },
  // 1 wind, how does it survive? -> peek inside
  (u, D, t) => { env('land'); statue.visible = true; pedestal.visible = true; harbor.visible = true; wind.visible = true; blow(t); if (u > 0.6) look3('xray'); orb(0, 22, 0, 95, 70 + u * 20, 8, 40);
    return {stat: u < 0.55 ? {big: '151 FT', sub: '140 YEARS OF WIND', t0: 0.1 * D, tt: t} : null, tag: u >= 0.6 ? 'THE SECRET IS INSIDE' : null}; },
  // 2 Paris workshop
  (u, D, t) => { env('xray'); S.background = parisTex; grid.visible = false; shop.visible = true; models.forEach((m, i) => { m.position.set(-3 + i * 3, 0, 0); m.visible = true; }); orb(0, 4, 0, lerp(22, 18, u), 80, 12, 40); return {tag: 'PARIS · 1870s'}; },
  // 3 scaled up step by step
  (u, D, t) => { env('xray'); S.background = parisTex; grid.visible = false; shop.visible = true; models.forEach((m, i) => { m.position.set(-3 + i * 3, 0, 0); m.visible = u > i * 0.25; }); plasterHand.visible = u > 0.7; plasterHand.position.set(6, 2, 0); plasterHand.scale.setScalar(0.9);
    orb(1.5, 4, 0, 24, 90, 10, 40); return {pins: u > 0.7 ? [{text: 'FULL-SIZE PLASTER', pos: new THREE.Vector3(6, 6.5, 0)}] : [], tag: 'BARTHOLDI'}; },
  // 4 wooden molds
  (u, D, t) => { env('xray'); S.background = parisTex; grid.visible = false; shop.visible = true; models.forEach(m => m.visible = false); mold.visible = true; mold.position.set(0, 0, 0); sheet.visible = false; hammer.visible = false;
    mold.children.forEach((c, i) => c.visible = c === sheet || c === hammer ? false : i < Math.floor(lerp(2, 20, ease(u * 1.4)))); orb(0, 1.5, 0, 14, 60, 30, 40); return {tag: 'WOODEN MOLDS'}; },
  // 5 hammering copper
  (u, D, t) => { env('xray'); S.background = parisTex; grid.visible = false; shop.visible = true; models.forEach(m => m.visible = false); mold.visible = true; sheet.visible = true; hammer.visible = true; mold.children.forEach(c => c.visible = true);
    shapeSheet(ease(u)); const k = (t * 3) % 1; hammer.position.set(Math.sin(t * 0.7) * 1.5, 3.6 + Math.abs(Math.sin(k * Math.PI)) * 1.2, 0); hammer.rotation.z = 0.3 + Math.sin(k * Math.PI) * 0.4; orb(0, 2, 0, 13, 70, 22, 40); return {tag: 'HAMMERED BY HAND'}; },
  // 6 300 sheets, 2.4 mm
  (u, D, t) => { env('xray'); quilt.visible = true; quilt.children.forEach((q, i) => q.visible = i < 300 * ease(u * 1.3)); look(0, 0, 28, 0, 0, 0, 40);
    return {stat: u > 0.25 ? {big: '300', sub: 'SHEETS · 2.4 MM THICK', t0: 0.25 * D, tt: t} : null}; },
  // 7 can't stand alone -> Eiffel
  (u, D, t) => { env('xray'); statue.visible = true; look3('xray'); frame.visible = u > 0.5; statue.scale.setScalar(1); orb(0, 22, 0, 80, 90 + u * 30, 8, 40);
    return {tag: u > 0.5 ? 'GUSTAVE EIFFEL' : 'TOO THIN TO STAND'}; },
  // 8 assembled in Paris, 214 crates
  (u, D, t) => { env('above'); waves(t, 0.8); voyage.visible = true; voyage.position.y = Math.sin(t) * 0.4; voyage.rotation.z = Math.sin(t * 0.7) * 0.02; orb(0, 2, 0, lerp(90, 80, u), 55, 38, 40);
    return {stat: u > 0.25 ? {big: '214', sub: 'CRATES TO NEW YORK', t0: 0.25 * D, tt: t} : null}; },
  // 9 brown -> green
  (u, D, t) => { env('land'); statue.visible = true; pedestal.visible = true; harbor.visible = true; skinM.color.copy(BROWN).lerp(GREEN, sm((u - 0.3) / 0.6)); orb(0, 34, 0, 34, 100, 8, 40);
    return {tag: u < 0.4 ? 'ORIGINALLY: COPPER BROWN' : 'GREEN PATINA'}; },
  // 10 the secret: iron pylon + branches
  (u, D, t) => { env('xray'); statue.visible = true; look3('xray'); branches.visible = u > 0.35; saddles.visible = false; orb(0, 18, 0, lerp(80, 60, u), 60 + u * 60, 10, 40);
    return {pins: [{text: 'IRON PYLON', pos: new THREE.Vector3(1.4, 12, 1.4)}, ...(u > 0.4 ? [{text: 'FLEXIBLE FRAME', pos: new THREE.Vector3(-4.6, 18, 0)}] : [])]}; },
  // 11 saddles, skin slides
  (u, D, t) => { env('xray'); statue.visible = true; look3('xray'); branches.visible = true; saddles.visible = true; orb(0, 12, 0, lerp(30, 24, u), 30, 6, 40);
    return {stat: u > 0.25 ? {big: '1,500', sub: 'COPPER SADDLES', t0: 0.25 * D, tt: t} : null}; },
  // 12 corrosion -> stainless
  (u, D, t) => { env('xray'); statue.visible = true; look3('xray'); branches.visible = true; saddles.visible = true; if (u > 0.5) pylonBars.forEach(b => b.material = steelM); branches.children.forEach(b => b.material = u > 0.5 ? steelM : new THREE.MeshStandardMaterial({color: 0x8a4a22}));
    orb(0, 14, 0, 40, 80, 12, 40); return {tag: u > 0.5 ? 'STAINLESS STEEL · 1980s' : 'IRON + COPPER = CORROSION'}; },
  // 13 sways 3 inches
  (u, D, t) => { env('land'); statue.visible = true; pedestal.visible = true; harbor.visible = true; wind.visible = true; blow(t); statue.rotation.z = Math.sin(t * 1.6) * 0.012; orb(0, 24, 0, 100, 95, 6, 40);
    return {stat: {big: '3 IN', sub: 'OF SWAY · TORCH EVEN MORE', t0: 0.15 * D, tt: t}}; },
  // 14 payoff: moves with the wind
  (u, D, t) => { env('land'); S.background = gradTex([[0, '#203a6a'], [0.55, '#e0864a'], [1, '#f2c27a']]); statue.visible = true; pedestal.visible = true; harbor.visible = true; wind.visible = true; blow(t); statue.rotation.z = Math.sin(t * 1.6) * 0.012; orb(0, 20, 0, lerp(110, 150, u), 120, 6, 40); return {tag: 'BUILT TO MOVE'}; },
];
