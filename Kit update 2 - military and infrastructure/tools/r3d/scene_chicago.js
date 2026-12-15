const TITLE = {top: 'CHICAGO · 1860', big: 'Raising Chicago'};
// ---------- facades ----------
function facadeTex(floors, cols, base, shop, lit = true) { const c = document.createElement('canvas'); c.width = 64 * cols; c.height = 80 * floors; const x = c.getContext('2d');
  x.fillStyle = base; x.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(0,0,0,${0.04 + hash(i) * 0.06})`; x.fillRect(hash(i + 1) * c.width, hash(i + 2) * c.height, 10, 4); }
  for (let f = 0; f < floors; f++) for (let k = 0; k < cols; k++) { const gx = k * 64, gy = f * 80;
    if (shop && f === floors - 1) { x.fillStyle = lit ? '#f6d48a' : '#2a3036'; x.fillRect(gx + 6, gy + 14, 52, 62); x.fillStyle = '#3a2418'; x.fillRect(gx + 30, gy + 14, 4, 62); }
    else { x.fillStyle = '#e8e2d2'; x.fillRect(gx + 16, gy + 14, 32, 50); x.fillStyle = (lit && hash(f * 13 + k) > 0.5) ? '#f2cf7c' : '#29323a'; x.fillRect(gx + 19, gy + 17, 26, 44); x.fillStyle = '#e8e2d2'; x.fillRect(gx + 31, gy + 17, 2, 44); } }
  x.fillStyle = 'rgba(30,20,15,0.55)'; x.fillRect(0, 0, c.width, 10);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const roofM = new THREE.MeshStandardMaterial({color: 0x3a3330, roughness: 0.9});
function makeBuilding(floors, w, d, base, shop = true, lit = true) { const g = new THREE.Group(); const h = floors * 3.6;
  const tf = new THREE.MeshStandardMaterial({map: facadeTex(floors, Math.max(2, Math.round(w / 3)), base, shop, lit), roughness: 0.85});
  const ts = new THREE.MeshStandardMaterial({map: facadeTex(floors, Math.max(2, Math.round(d / 3)), base, false, lit), roughness: 0.85});
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [ts, ts, roofM, roofM, tf, tf]); body.position.y = h / 2; g.add(body);
  const corn = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.5, d + 0.5), new THREE.MeshStandardMaterial({color: 0x3e3834, roughness: 1})); corn.position.y = h + 0.1; g.add(corn); const cf = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 0.45, 0.4), new THREE.MeshStandardMaterial({color: 0xcfc6b2})); cf.position.set(0, h + 0.12, d / 2 + 0.1); g.add(cf);
  if (shop) { const aw = new THREE.Mesh(new THREE.BoxGeometry(w * 0.92, 0.12, 1.6), new THREE.MeshStandardMaterial({color: [0x9b2d24, 0x2d5a3a, 0x24456b][Math.floor(hash(w * 7 + floors) * 3)]})); aw.position.set(0, 3.3, d / 2 + 0.8); aw.rotation.x = 0.25; g.add(aw);
    if (w >= 4 && typeof makeSign === 'function') { const names = ['DRY GOODS', 'HARDWARE', 'DRUGS', 'HATS & CAPS', 'BOOTS & SHOES', 'GROCER', 'BOOKS', 'TAILOR', 'JEWELER', 'SALOON', 'BANK', 'HOTEL'];
      const sg = makeSign(names[Math.floor(hash(w * 13 + floors * 7 + base.length + _bid) * names.length)], Math.min(w * 0.8, 5.5), 0.9, ['#1f1a14', '#2a1a10', '#14202a'][_bid % 3], '#e8d29a'); sg.position.set(0, 4.15, d / 2 + 0.05); g.add(sg); }
    for (const sx of [-w / 2 + 0.3, w / 2 - 0.3]) { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.2, 6), new THREE.MeshStandardMaterial({color: 0x3a2a1a})); post.position.set(sx * 0.95, 1.6, d / 2 + 1.5); g.add(post); } }
  // cornice brackets, chimneys, roof details
  for (let k = 0; k < Math.max(2, Math.round(w / 1.2)); k++) { const br = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.5, 0.45), new THREE.MeshStandardMaterial({color: 0xbfb6a2})); br.position.set(-w / 2 + 0.4 + k * (w - 0.8) / Math.max(1, Math.round(w / 1.2) - 1), h - 0.25, d / 2 + 0.2); g.add(br); }
  for (let k = 0; k < 2; k++) { const ch = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.6 + hash(_bid + k) * 0.8, 0.8), new THREE.MeshStandardMaterial({color: 0x7a3f2e})); ch.position.set((k ? 1 : -1) * w * 0.3, h + 0.9, -d * 0.25); g.add(ch);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.15, 1.0), new THREE.MeshStandardMaterial({color: 0x5a3a2a})); cap.position.set(ch.position.x, h + 0.9 + ch.geometry.parameters.height / 2, ch.position.z); g.add(cap); }
  if (hash(_bid * 3.7) > 0.6) { const pd = new THREE.Mesh(new THREE.BoxGeometry(w * 0.4, 0.9, 0.3), new THREE.MeshStandardMaterial({color: 0xcfc6b2})); pd.position.set(0, h + 0.6, d / 2 + 0.1); g.add(pd); }
  _bid++; g.userData.h = h; return g; }
let _bid = 0;
// ---------- people ----------
const personGeo = new THREE.CapsuleGeometry(0.28, 0.9, 3, 8); personGeo.translate(0, 0.73, 0); const headGeo = new THREE.SphereGeometry(0.22, 10, 8); headGeo.translate(0, 1.72, 0);
const coats = [0x2b2b30, 0x4a3a2c, 0x23324a, 0x5a2a24, 0x3b4a3a, 0x6b5a48].map(c => new THREE.MeshStandardMaterial({color: c, roughness: 0.9})); const skin = new THREE.MeshStandardMaterial({color: 0xd9b08c});
const hatGeo = new THREE.CylinderGeometry(0.2, 0.22, 0.32, 10); hatGeo.translate(0, 2.0, 0); const hatM = new THREE.MeshStandardMaterial({color: 0x15151a});
function makePerson(i) { const g = new THREE.Group(); g.add(new THREE.Mesh(personGeo, coats[i % coats.length])); g.add(new THREE.Mesh(headGeo, skin)); if (hash(i + 5) > 0.4) g.add(new THREE.Mesh(hatGeo, hatM)); return g; }
const crowd = new THREE.Group(); S.add(crowd); for (let i = 0; i < 70; i++) { const p = makePerson(i); p.position.set(-26 + hash(i) * 52, 0, 12 + hash(i + 9) * 9); p.rotation.y = Math.PI + (hash(i + 3) - .5) * 0.8; crowd.add(p); }
// ---------- jacks ----------
const jackM = new THREE.MeshStandardMaterial({color: 0x5a5f66, metalness: 0.7, roughness: 0.4}); const timberM = new THREE.MeshStandardMaterial({color: 0x7a5a3a, roughness: 0.9});
const jackGeo = new THREE.CylinderGeometry(0.16, 0.22, 1, 8); jackGeo.translate(0, 0.5, 0);
function jackField(w, d, n) { const g = new THREE.Group(); const js = []; const nx = Math.round(Math.sqrt(n * w / d)), nz = Math.max(2, Math.round(n / nx));
  for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) { const j = new THREE.Mesh(jackGeo, jackM); j.position.set(-w / 2 + (i + 0.5) * w / nx, 0, -d / 2 + (k + 0.5) * d / nz); g.add(j); js.push(j); }
  const crib = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, 0.35, d + 0.4), timberM); g.add(crib); g.userData = {js, crib}; return g; }
function setLift(bld, jf, lift) { bld.position.y = lift; jf.userData.js.forEach(j => j.scale.y = Math.max(0.02, lift)); jf.userData.crib.position.y = lift - 0.17; }
// ---------- ground & city ----------
const mudM = new THREE.MeshStandardMaterial({color: 0x5a4632, roughness: 0.95});
const cityGround = new THREE.Mesh(new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2), mudM); S.add(cityGround);
const lakeM = new THREE.MeshStandardMaterial({color: 0x2c5f78, roughness: 0.15, metalness: 0.2});
const lakeMesh = new THREE.Mesh(new THREE.PlaneGeometry(300, 400).rotateX(-Math.PI / 2), lakeM); lakeMesh.position.set(170, 0.15, 0); S.add(lakeMesh);
const city = new THREE.Group(); S.add(city); const cityB = [];
const bcols = ['#8a4a36', '#7a3f2e', '#9a6a4a', '#6e5a48', '#8f7a62'];
for (let bx = -6; bx < 6; bx++) for (let bz = -6; bz < 6; bz++) for (let q = 0; q < 2; q++) { const fl = 1 + Math.floor(hash(bx * 31 + bz * 7 + q) * 3);
  const b = makeBuilding(fl, 4.5, 5, bcols[(bx + bz + q + 12) % 5], false, false); b.position.set(bx * 12 + q * 5.5, 0, bz * 12); city.add(b); cityB.push(b); }
const sickM = new THREE.MeshStandardMaterial({color: 0xc0392b, emissive: 0x5a0d08, transparent: true, opacity: 0.85});
const sickMarks = new THREE.Group(); city.add(sickMarks); cityB.forEach((b, i) => { if (hash(i * 3.3) < 0.07) { const m = new THREE.Mesh(new THREE.BoxGeometry(4.8, b.userData.h + 0.4, 5.3), sickM); m.position.set(b.position.x, (b.userData.h + 0.4) / 2, 0 + b.position.z); sickMarks.add(m); } });
// muddy street with puddles + waste
const street = new THREE.Group(); S.add(street);
for (let i = 0; i < 6; i++) { const b = makeBuilding(2 + (i % 2), 6, 6, bcols[i % 5], true, false); b.position.set(-16 + i * 6.4, 0, -7); street.add(b); }
const puddleM = new THREE.MeshStandardMaterial({color: 0x2e2a22, roughness: 0.3, metalness: 0.15});
for (let i = 0; i < 16; i++) { const p = new THREE.Mesh(new THREE.CircleGeometry(0.7 + hash(i) * 1.4, 20).rotateX(-Math.PI / 2), puddleM); p.scale.x = 1.6; p.position.set(-16 + hash(i + 1) * 32, 0.03, -2 + hash(i + 2) * 8); street.add(p); }
const wasteM = new THREE.MeshStandardMaterial({color: 0x3a3020, roughness: 1});
for (let i = 0; i < 40; i++) { const w = new THREE.Mesh(new THREE.DodecahedronGeometry(0.15 + hash(i + 4) * 0.25, 0), wasteM); w.position.set(-16 + hash(i + 11) * 32, 0.08, -2 + hash(i + 12) * 8); street.add(w); }
const flies = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(240 * 3), 3)), new THREE.PointsMaterial({color: 0x111111, size: 0.08})); street.add(flies);
const cart = new THREE.Group(); street.add(cart); { const box = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.8, 1.4), timberM); box.position.y = 1.1; cart.add(box);
  for (const z of [0.8, -0.8]) { const wh = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.08, 6, 16), timberM); wh.position.set(0, 0.6, z); cart.add(wh); } cart.position.set(2, -0.35, 2); cart.rotation.z = 0.08; }
// ---------- cross-section (blueprint) ----------
const xsec = new THREE.Group(); S.add(xsec); const lineM = new THREE.LineBasicMaterial({color: 0x9fd3ff});
function edgeBox(w, h, d, col, op = 0.25) { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({color: col, transparent: true, opacity: op, depthWrite: false})); g.add(m);
  g.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), lineM)); return g; }
const xsGround = edgeBox(40, 4, 10, 0x6a4a2a, 0.5); xsGround.position.y = -2; xsec.add(xsGround);
const xsBld = edgeBox(8, 14, 8, 0x3a7bd5, 0.22); xsBld.children.forEach(c => c.geometry.translate(0, 7, 0)); xsBld.position.set(-8, 0, 0); xsec.add(xsBld);
const xsBld2 = edgeBox(8, 10, 8, 0x3a7bd5, 0.22); xsBld2.children.forEach(c => c.geometry.translate(0, 5, 0)); xsBld2.position.set(10, 0, 0); xsec.add(xsBld2);
const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 12, 24).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({color: 0xb5651d, emissive: 0x3a1a05})); pipe.position.set(1, 0.9, 0); xsec.add(pipe);
const fill = edgeBox(40, 1, 10, 0xc9a26a, 0.55); fill.children.forEach(c => c.geometry.translate(0, 0.5, 0)); xsec.add(fill);
// ---------- the test building ----------
const test = new THREE.Group(); S.add(test); const testB = makeBuilding(4, 10, 9, '#8a4a36', true, true); test.add(testB); const testJ = jackField(10, 9, 200); test.add(testJ);
// ---------- Lake Street block ----------
const block = new THREE.Group(); S.add(block); const blockB = new THREE.Group(); block.add(blockB);
for (let i = 0; i < 8; i++) { const b = makeBuilding(4 + (i % 3 === 1 ? 1 : 0), 6.2, 10, bcols[i % 5], true, true); b.position.set(-21.7 + i * 6.2, 0, 0); blockB.add(b); }
const blockJ = jackField(49.6, 10, 240); block.add(blockJ);
const workers = new THREE.Group(); block.add(workers); const handles = [];
for (let i = 0; i < 26; i++) { const p = makePerson(i + 3); p.position.set(-23 + i * 1.84, 0, 5.8); p.rotation.y = Math.PI; workers.add(p);
  const hnd = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.06, 0.06), jackM); hnd.position.set(-23 + i * 1.84, 0.9, 5.2); workers.add(hnd); handles.push(hnd); }
// ---------- Tremont House ----------
const trem = new THREE.Group(); S.add(trem); const tremB = makeBuilding(6, 30, 22, '#b9a888', true, true); trem.add(tremB); const tremJ = jackField(30, 22, 300); trem.add(tremJ);
const sign = (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#1f1a14'; x.fillRect(0, 0, 512, 64); x.fillStyle = '#e8d29a'; x.font = 'bold 40px serif'; x.textAlign = 'center'; x.fillText('TREMONT HOUSE', 256, 46);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.Mesh(new THREE.PlaneGeometry(12, 1.5), new THREE.MeshBasicMaterial({map: t})); })(); sign.position.set(0, 18.5, 11.05); tremB.add(sign);
const door = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.2, 0.2), new THREE.MeshStandardMaterial({color: 0x3a2418})); door.position.set(0, 1.6, 11.1); tremB.add(door);
const steps = new THREE.Group(); trem.add(steps); const stepM = new THREE.MeshStandardMaterial({color: 0xcfc6b2, roughness: 0.8}); const stepMeshes = [];
for (let i = 0; i < 14; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(4, 1, 1), stepM); steps.add(s); stepMeshes.push(s); }
function setSteps(lift) { const n = Math.max(1, Math.round(2 + lift * 6)); const rise = lift / n, run = 0.55; stepMeshes.forEach((s, i) => { s.visible = i < n; s.scale.y = Math.max(0.05, rise); s.position.set(0, rise * (i + 0.5), 11.4 + run * (n - i)); s.scale.z = run; }); }
const guest = makePerson(2); trem.add(guest);
// ---------- Pullman sleeping car ----------
const car = new THREE.Group(); S.add(car);
{ const body = new THREE.Mesh(new THREE.BoxGeometry(22, 3.6, 3.2), new THREE.MeshStandardMaterial({color: 0x5a1f16, roughness: 0.6})); body.position.y = 2.8; car.add(body);
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, 22, 20, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({color: 0x2a2420})); roof.scale.set(1, 0.35, 1); roof.position.y = 4.6; car.add(roof);
  for (let i = 0; i < 12; i++) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.2), new THREE.MeshStandardMaterial({color: 0xf2cf7c, emissive: 0x6a4a10})); w.position.set(-9.6 + i * 1.75, 3.1, 1.61); car.add(w); }
  const gold = new THREE.Mesh(new THREE.BoxGeometry(22.05, 0.12, 3.25), new THREE.MeshStandardMaterial({color: 0xd4af37, metalness: 0.9, roughness: 0.3})); gold.position.y = 2.2; car.add(gold);
  for (const x of [-8, -6.5, 6.5, 8]) for (const z of [1.1, -1.1]) { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.2, 16).rotateX(Math.PI / 2), jackM); wh.position.set(x, 0.5, z); car.add(wh); }
  for (const z of [1.1, -1.1]) { const r = new THREE.Mesh(new THREE.BoxGeometry(80, 0.15, 0.15), jackM); r.position.set(0, 0.05, z); car.add(r); }
  for (let i = 0; i < 40; i++) { const tie = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 3.2), timberM); tie.position.set(-40 + i * 2, 0, 0); car.add(tie); } }

const ALL = [crowd, city, street, xsec, test, block, trem, car, cityGround, lakeMesh];
function env(mode) { worldReset(); ALL.forEach(o => o.visible = false); sickMarks.visible = false;
  if (mode === 'land') { landEnv(); ground.visible = false; trees.visible = false; cityGround.visible = true; S.fog = new THREE.Fog(0xdde9f0, 60, 260); } else baseEnv(mode); }
function resetScene(t) { crowd.position.set(0, 0, 0); crowd.scale.setScalar(1); trem.position.set(0, 0, 0); block.position.set(0, 0, 0); test.position.set(0, 0, 0); hemi.intensity = 1.2; }
function blockScene(u, t, lift) { block.visible = true; crowd.visible = true; setLift(blockB, blockJ, lift); handles.forEach((h, i) => h.rotation.y = t * 2.2 + i * 0.15); }

const shots = [
  // 0 hook: block in the air, shops open, crowd
  (u, D, t) => { env('land'); blockScene(u, t, lerp(1.2, 1.9, u)); orb(-6, 6, 0, lerp(70, 60, u), 38, 7, 40);
    return {pins: u > 0.35 ? [{text: 'SHOPS STILL OPEN', pos: wpos(blockB.children[3], [0, 2.5, 5.2])}] : []}; },
  // 1 why? muddy street
  (u, D, t) => { env('land'); street.visible = true; const fp = flies.geometry.attributes.position.array; for (let i = 0; i < 240; i++) { const c = i % 6; fp[i * 3] = -10 + c * 4 + Math.sin(t * 7 + i) * 0.6; fp[i * 3 + 1] = 0.6 + Math.abs(Math.sin(t * 5 + i * 1.3)) * 0.8; fp[i * 3 + 2] = 1 + Math.cos(t * 6 + i) * 0.6; } flies.geometry.attributes.position.needsUpdate = true;
    orb(0, 1, 2, lerp(24, 20, u), 80, 16, 40); return {tag: 'THE GROUND WAS THE PROBLEM'}; },
  // 2 flat swamp by the lake
  (u, D, t) => { env('land'); city.visible = true; lakeMesh.visible = true; lakeMesh.position.y = 0.15; S.fog = null; orb(20, 0, 0, lerp(150, 130, u), 120, 32, 40);
    return {tag: 'BARELY ABOVE THE LAKE', pins: [{text: 'LAKE MICHIGAN', pos: new THREE.Vector3(110, 0.2, 0)}]}; },
  // 3 mud & waste
  (u, D, t) => { env('land'); street.visible = true; cart.position.x = lerp(-4, 4, u); orb(cart.position.x, 0.5, 2, lerp(12, 9, u), 60, 12, 40); return {tag: 'MUD · OPEN SEWAGE'}; },
  // 4 cholera 6%
  (u, D, t) => { env('land'); city.visible = true; lakeMesh.visible = true; sickMarks.visible = u > 0.25; hemi.intensity = 0.8; S.fog = null; orb(0, 0, 0, 120, 110 + u * 15, 48, 40);
    return {stat: u > 0.25 ? {big: '≈6%', sub: 'OF THE CITY · 1854', t0: 0.25 * D, tt: t} : null}; },
  // 5 cross-section: sewer on top, fill rising
  (u, D, t) => { env('bp'); xsec.visible = true; xsBld.position.y = 0; fill.scale.y = Math.max(0.01, 2.6 * sm((u - 0.45) / 0.5)); pipe.position.y = 0.9 * ease(u * 2.5) + (1 - ease(u * 2.5)) * 8; orb(0, 3, 0, 46, 90, 6, 40);
    return {pins: [{text: 'SEWER ON TOP', pos: new THREE.Vector3(1, 2, 5)}, ...(u > 0.6 ? [{text: 'NEW STREET LEVEL', pos: new THREE.Vector3(16, 2.6, 5)}] : [])]}; },
  // 6 building in a hole
  (u, D, t) => { env('bp'); xsec.visible = true; fill.scale.y = 2.6; xsBld.position.y = 0; orb(-8, 3, 0, lerp(34, 28, u), 70, 12, 40); return {tag: 'BUILDINGS IN A HOLE', pins: [{text: 'SEVERAL FEET DOWN', pos: new THREE.Vector3(-8, 1.3, 4)}]}; },
  // 7 raise the buildings too
  (u, D, t) => { env('bp'); xsec.visible = true; fill.scale.y = 2.6; xsBld.position.y = 2.6 * sm((u - 0.2) / 0.7); xsBld2.position.y = 2.6 * sm((u - 0.3) / 0.6); orb(0, 4, 0, 46, 90, 8, 40); return {tag: 'RAISE THE BUILDINGS'}; },
  // 8 test building on 200 jacks
  (u, D, t) => { env('land'); test.visible = true; setLift(testB, testJ, 0.35); orb(0, 2, 0, lerp(30, 24, u), 50 + u * 20, 8, 40);
    return {stat: u > 0.3 ? {big: '750 TONS', sub: '200 SCREW JACKS', t0: 0.3 * D, tt: t} : null}; },
  // 9 rises 6 ft
  (u, D, t) => { env('land'); test.visible = true; crowd.visible = true; crowd.position.set(0, 0, 4); const l = lerp(0.35, 2.2, sm(u)); setLift(testB, testJ, l); orb(0, 4, 0, 40, 75, 6, 40);
    return {pins: u > 0.3 ? [{text: '+' + (l / 0.3048 - 1.15).toFixed(1) + ' FT', pos: wpos(testB, [5, 0, 4.5])}] : [], tag: u > 0.6 ? 'NOT A CRACK' : null}; },
  // 10 a whole block
  (u, D, t) => { env('land'); block.visible = true; setLift(blockB, blockJ, 0.35); orb(0, 6, 0, lerp(90, 70, sm(u)), 60 + u * 25, 18, 40); return {tag: 'NEXT: A WHOLE BLOCK'}; },
  // 11 workers turning screws in unison
  (u, D, t) => { env('land'); blockScene(u, t, lerp(0.35, 0.6, u)); crowd.visible = false; orb(-8, 1.5, 4, lerp(20, 16, u), 55, 12, 40);
    return {stat: u > 0.2 ? {big: '6,000', sub: 'JACKSCREWS · 600 MEN', t0: 0.2 * D, tt: t} : null}; },
  // 12 five days, crowds, shops open
  (u, D, t) => { env('land'); blockScene(u, t, lerp(0.6, 1.9, sm(u))); orb(0, 5, 0, 60, 100 - u * 30, 12, 40);
    return {stat: u > 0.15 ? {big: '5 DAYS', sub: 'HALF A BLOCK OF LAKE ST.', t0: 0.15 * D, tt: t} : null}; },
  // 13 Tremont House
  (u, D, t) => { env('land'); trem.visible = true; setLift(tremB, tremJ, 0.3); setSteps(0.3); guest.visible = false; orb(0, 10, 0, lerp(80, 68, u), 75, 8 + u * 6, 40); return {tag: 'TREMONT HOUSE · 1861'}; },
  // 14 Pullman sleeping car
  (u, D, t) => { env('land'); car.visible = true; car.position.x = lerp(-6, 6, u); orb(0, 2.5, 0, 26, 70 + u * 25, 8, 40); return {tag: 'GEORGE PULLMAN', pins: u > 0.4 ? [{text: 'LUXURY SLEEPING CAR', pos: wpos(car, [0, 5, 0])}] : []}; },
  // 15 hotel raised 6 ft, business as usual
  (u, D, t) => { env('land'); trem.visible = true; crowd.visible = true; crowd.position.set(0, 0, 8); const l = lerp(0.3, 1.9, sm(u)); setLift(tremB, tremJ, l); setSteps(l); guest.visible = false; orb(0, 8, 0, 76, 100, 6, 40);
    return {stat: u > 0.25 ? {big: '6 FT', sub: 'BUSINESS AS USUAL', t0: 0.25 * D, tt: t} : null}; },
  // 16 payoff: steeper steps every day
  (u, D, t) => { env('land'); trem.visible = true; const day = Math.min(5, Math.floor(u * 6)); const l = lerp(0.3, 1.9, day / 5 + (u * 6 - Math.floor(u * 6)) * 0.05); setLift(tremB, tremJ, l); setSteps(l);
    guest.visible = true; const n = Math.max(1, Math.round(2 + l * 6)); const k = (u * 6) % 1; const si = Math.floor(k * n); guest.position.set(0.6, l / n * si, 11.4 + 0.55 * (n - si) + 0.3);
    orb(0, 1.5, 12.5, 16, 40, 10, 40); return {tag: 'DAY ' + (day + 1), pins: [{text: 'STEEPER EVERY DAY', pos: new THREE.Vector3(0, l + 0.6, 12.6)}]}; },
];
