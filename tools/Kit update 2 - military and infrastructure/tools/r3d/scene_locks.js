const TITLE = {top: 'HOW IT WORKS', big: 'Canal Locks'};
const L = 14, CW = 6, NCH = 3, FLOOR = -6, LV = [0, 3, 6, 9]; // levels: sea, ch1 top, ch2 top, lake
const concrete = new THREE.MeshStandardMaterial({color: 0xbab3a6, roughness: 0.9, transparent: true, opacity: 1});
const waterMat = new THREE.MeshStandardMaterial({color: 0x2b7f9e, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.88});
const steel = new THREE.MeshStandardMaterial({color: 0x4b5157, roughness: 0.5, metalness: 0.6});
const locks = new THREE.Group(); S.add(locks);
// chambers: chamber k spans x in [k*L, (k+1)*L], floor at FLOOR + k*3 (stepped)
const chW = []; const nearObjs = [];
for (let k = 0; k < NCH; k++) { const x0 = k * L, fl = FLOOR + k * 3;
  for (const s of [1, -1]) { const wall = new THREE.Mesh(new THREE.BoxGeometry(L, LV[3] - fl + 1.5, 2.5), concrete); wall.position.set(x0 + L / 2, (LV[3] + 1.5 + fl) / 2, s * (CW / 2 + 1.25)); locks.add(wall); if (s > 0) nearObjs.push(wall); }
  const floor = new THREE.Mesh(new THREE.BoxGeometry(L, 1, CW), concrete); floor.position.set(x0 + L / 2, fl - 0.5, 0); locks.add(floor);
  const wtr = new THREE.Mesh(new THREE.BoxGeometry(L - 0.1, 1, CW - 0.05), waterMat); wtr.geometry.translate(0, 0.5, 0); wtr.position.set(x0 + L / 2, fl, 0); locks.add(wtr); chW.push({m: wtr, fl, level: LV[k]}); }
function setChamber(k, lv) { const c = chW[k]; c.level = lv; c.m.scale.y = Math.max(0.01, lv - c.fl); }
// sea and lake
const sea = new THREE.Mesh(new THREE.BoxGeometry(80, 1, 60), waterMat); sea.geometry.translate(0, -0.5, 0); sea.position.set(-40, LV[0], 0); locks.add(sea);
const lake = new THREE.Mesh(new THREE.BoxGeometry(160, 1, 160), waterMat); lake.geometry.translate(0, -0.5, 0); lake.position.set(NCH * L + 80, LV[3], 0); locks.add(lake);
const bank = new THREE.Mesh(new THREE.BoxGeometry(160, 12, 160), new THREE.MeshStandardMaterial({color: 0x4f6b3a, roughness: 1})); bank.position.set(NCH * L + 80, LV[3] - 6.6, 0); locks.add(bank);
const lowBank = new THREE.Mesh(new THREE.BoxGeometry(80, 2, 60), new THREE.MeshStandardMaterial({color: 0x4f6b3a, roughness: 1})); lowBank.position.set(-40, -1.6, 0); locks.add(lowBank);
// side land along chambers
for (const s of [1, -1]) { const land = new THREE.Mesh(new THREE.BoxGeometry(NCH * L, 14, 40), new THREE.MeshStandardMaterial({color: 0x56733e, roughness: 1})); land.position.set(NCH * L / 2, LV[3] - 5.5, s * (CW / 2 + 2.5 + 20)); locks.add(land); if (s > 0) nearObjs.push(land); }
const jungle = new THREE.Group(); locks.add(jungle);
for (let i = 0; i < 90; i++) { const tr = new THREE.Mesh(new THREE.IcosahedronGeometry(1.4 + hash(i) * 1.4, 0), new THREE.MeshStandardMaterial({color: [0x2f5a2a, 0x3b6b2e, 0x274d24, 0x46753a][i % 4], flatShading: true, roughness: 1}));
  const side = hash(i + 7) > 0.5 ? 1 : -1; tr.position.set(-10 + hash(i + 1) * 120, LV[3] + 1.5, side * (CW / 2 + 9 + hash(i + 2) * 30)); jungle.add(tr); if (side > 0 && tr.position.x < NCH * L + 2) nearObjs.push(tr); }
// gates at x = k*L (k=0..3); miter leaves
const gates = [];
for (let k = 0; k <= NCH; k++) { const gx = k * L, fl = FLOOR + Math.max(0, k - 1) * 3; const h = LV[3] - fl + 1; const half = CW / 2, ang = 0.38, len = half / Math.cos(ang);
  const leaves = [];
  for (const s of [1, -1]) { const hinge = new THREE.Group(); hinge.position.set(gx, fl, s * half); locks.add(hinge);
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.35, h, len), steel); leaf.position.set(0, h / 2, -s * len / 2); hinge.add(leaf);
    const ribs = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.36, h, len, 1, 6, 3)), new THREE.LineBasicMaterial({color: 0x9aa3ab, transparent: true, opacity: 0.6})); ribs.position.copy(leaf.position); hinge.add(ribs);
    leaves.push({hinge, s}); }
  gates.push({leaves, ang}); }
function setGate(k, open) { const g = gates[k]; for (const {hinge, s} of g.leaves) { const closed = -s * g.ang, opened = s * 1.45; hinge.rotation.y = lerp(closed, opened, open); } }
// culverts (x-ray)
const culverts = new THREE.Group(); locks.add(culverts);
for (const s of [1, -1]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, NCH * L + 6, 16, 1, true).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({color: 0x56d6ff, transparent: true, opacity: 0.25, side: 2, depthWrite: false}));
  c.position.set(NCH * L / 2, FLOOR - 1.8, s * (CW / 2 + 1.25)); culverts.add(c);
  const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.CylinderGeometry(0.8, 0.8, NCH * L + 6, 12, 1, true).rotateZ(Math.PI / 2)), new THREE.LineBasicMaterial({color: 0x9fe9ff})); e.position.copy(c.position); culverts.add(e); }
// ship
function makeShip(col = 0x1f2a33) { const g = new THREE.Group();
  const hs = new THREE.Shape(); hs.moveTo(-4, -0.8); hs.lineTo(3.2, -0.8); hs.quadraticCurveTo(4.6, -0.8, 4.6, 0.9); hs.lineTo(-4, 0.9); hs.lineTo(-4, -0.8);
  const hg = new THREE.ExtrudeGeometry(hs, {depth: 2.8, bevelEnabled: false}); hg.translate(0, 0, -1.4);
  const hull = new THREE.Mesh(hg, new THREE.MeshStandardMaterial({color: col, roughness: 0.6})); g.add(hull);
  const red = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.5, 2.82), new THREE.MeshStandardMaterial({color: 0x9c2b22})); red.position.set(0.2, -0.55, 0); g.add(red);
  const cols = [0xc0392b, 0x2e86c1, 0xd68910, 0x27ae60, 0x7f8c8d, 0xe67e22];
  for (let i = 0; i < 10; i++) for (let j = 0; j < 2; j++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.55, 2.4), new THREE.MeshStandardMaterial({color: cols[(i * 3 + j) % cols.length], roughness: 0.8})); b.position.set(-2.6 + i * 0.66, 1.2 + j * 0.56, 0); g.add(b); }
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.2, 2.6), new THREE.MeshStandardMaterial({color: 0xeeeeea})); bridge.position.set(-3.4, 2.0, 0); g.add(bridge);
  return g; }
const ship = makeShip(); S.add(ship); const waiting = []; for (let i = 0; i < 4; i++) { const w = makeShip([0x1f2a33, 0x33261f, 0x1f3327, 0x2b1f33][i]); S.add(w); waiting.push(w); }
// mules on wall tops
const mules = []; for (const s of [1, -1]) for (const dx of [-3, 3]) { const m = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.9, 1.0), new THREE.MeshStandardMaterial({color: 0xd8d4c8})); S.add(m); mules.push({m, s, dx}); }
// bubbles from floor holes reuse emit()
// building for height comparison
const bldg = new THREE.Group(); S.add(bldg);
for (let f = 0; f < 6; f++) { const fl = new THREE.Mesh(new THREE.BoxGeometry(5, 2.4, 4), new THREE.MeshStandardMaterial({color: 0xd9d2c3})); fl.position.y = 1.2 + f * 2.45; bldg.add(fl);
  for (let w = 0; w < 3; w++) { const win = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.1, 0.05), new THREE.MeshStandardMaterial({color: 0x5f7f99, emissive: 0x111820})); win.position.set(-1.5 + w * 1.5, 1.3 + f * 2.45, 2.03); bldg.add(win); } }
const pressArrows = new THREE.Group(); S.add(pressArrows);
for (let i = 0; i < 5; i++) { const a = new THREE.Mesh(new THREE.ConeGeometry(0.35, 1.0, 12), new THREE.MeshBasicMaterial({color: 0x7fe3ff})); a.rotation.z = Math.PI / 2; pressArrows.add(a); }

function env(mode, cut = false) { nearObjs.forEach(o => o.visible = !cut); baseEnv(mode === 'xray' ? 'xray' : 'above'); surfTop.visible = false; locks.visible = true; culverts.visible = mode === 'xray'; if (mode === 'xray') nearObjs.forEach(o => { if (o.geometry && o.geometry.parameters && o.geometry.parameters.depth === 40) o.visible = false; }); bldg.visible = false; pressArrows.visible = false; waiting.forEach(w => w.visible = false); ship.visible = true;
  concrete.opacity = mode === 'xray' ? 0.25 : 1; concrete.depthWrite = mode !== 'xray'; waterMat.opacity = mode === 'xray' ? 0.55 : 0.88; S.background = mode === 'xray' ? xrayTex : skyTex; S.fog = mode === 'xray' ? null : new THREE.Fog(0xd6e8f2, 60, 260);
  bank.position.y = LV[3] - 6.6; lake.position.y = LV[3]; }
function levels(a, b, c) { setChamber(0, a); setChamber(1, b); setChamber(2, c); }
function shipAt(x, y, t) { ship.position.set(x, y + 0.75 + Math.sin(t * 1.2) * 0.03, 0); mules.forEach(({m, s, dx}) => { const k = clamp(Math.floor((x + dx) / L), 0, 2); m.position.set(x + dx, LV[3] + 1.95, s * (CW / 2 + 1.25)); }); }
function allGates(o) { for (let k = 0; k <= NCH; k++) setGate(k, o[k] || 0); }

const shots = [
  // 0 hook: ship rising in chamber 1
  (u, D, t) => { env('above', true); const lv = lerp(0, 3, sm(u)); levels(lv, 3, 6); allGates([0, 0, 0, 0]); shipAt(L * 0.5, lv, t); orb(L * 0.5, lv - 1, 0, 30, 88 - u * 10, 12, 42); return {}; },
  // 1 here's how: wide staircase
  (u, D, t) => { env('above'); levels(3, 3, 6); allGates([0, 0, 0, 0]); shipAt(L * 0.5, 3, t); orb(L * 1.5, 3, 0, 62, 60 - u * 10, 40, 40); return {}; },
  // 2 side elevation: lake 26 m above sea
  (u, D, t) => { env('above', true); levels(0, 3, 6); allGates([0, 0, 0, 0]); ship.visible = false; mules.forEach(({m}) => m.visible = false); look(L * 1.5, 4, 95, L * 1.5, 3, 0, 34);
    return {stat: u > 0.25 ? {big: '26 M', sub: 'ABOVE SEA LEVEL', t0: 0.25 * D, tt: t} : null, pins: [{text: 'SEA', pos: new THREE.Vector3(-12, 0, 0)}, {text: 'GATUN LAKE', pos: new THREE.Vector3(NCH * L + 14, LV[3], 0)}]}; },
  // 3 staircase of three chambers
  (u, D, t) => { env('above'); levels(0, 3, 6); allGates([0, 0, 0, 0]); ship.visible = false; orb(L * 1.5, 2, 0, 64, 125 + u * 20, 42, 40);
    return {tag: 'THREE LOCKS', pins: u > 0.3 ? [{text: '1', pos: new THREE.Vector3(L * 0.5, 1, 0)}, {text: '2', pos: new THREE.Vector3(L * 1.5, 4, 0)}, {text: '3', pos: new THREE.Vector3(L * 2.5, 7, 0)}] : []}; },
  // 4 ship enters, gate closes behind
  (u, D, t) => { env('above'); levels(0, 3, 6); const x = lerp(-10, L * 0.5, sm(u * 1.3)); shipAt(x, 0, t); allGates([1 - sm((u - 0.65) / 0.3), 0, 0, 0]); orb(x + 3, 1, 0, 26, 190 + u * 10, 28, 40); return {tag: 'GATES CLOSE'}; },
  // 5 culverts x-ray
  (u, D, t) => { env('xray'); levels(0, 3, 6); allGates([0, 0, 0, 0]); shipAt(L * 0.5, 0, t); bubbles.visible = true; bubbles.material.color.set(0x7fe3ff); bubbles.material.size = 0.3;
    emit(t, [{pos: new THREE.Vector3(L * 0.2, FLOOR - 1.8, CW / 2 + 1.25), dir: new THREE.Vector3(-1, 0, 0), spread: 0.6, speed: 9, life: 1.2, rate: 1.5}, {pos: new THREE.Vector3(L * 0.2, FLOOR - 1.8, -CW / 2 - 1.25), dir: new THREE.Vector3(-1, 0, 0), spread: 0.6, speed: 9, life: 1.2, rate: 1.5}]);
    orb(L * 0.7, -2, 0, 34, 60, 22, 40); return {tag: 'HIDDEN TUNNELS', pins: [{text: 'CULVERT', pos: new THREE.Vector3(L * 0.9, FLOOR - 1, CW / 2 + 1.25)}]}; },
  // 6 water bubbles up through floor
  (u, D, t) => { env('xray'); const lv = lerp(0, 0.8, u); levels(lv, 3, 6); allGates([0, 0, 0, 0]); shipAt(L * 0.5, lv, t); bubbles.visible = true; bubbles.material.color.set(0xbff4ff); bubbles.material.size = 0.25;
    const em = []; for (let i = 0; i < 6; i++) em.push({pos: new THREE.Vector3(1.5 + i * 2.2, FLOOR, (i % 2 ? 1 : -1) * 1.5), dir: new THREE.Vector3(0, 1, 0), spread: 0.5, speed: 5, life: 1.1, rate: 1.3, cut: lv}); emit(t, em);
    orb(L * 0.5, -2, 0, 24, 75, 8, 40); return {tag: 'GRAVITY DOES THE WORK'}; },
  // 7 26.7M gallons
  (u, D, t) => { env('above'); const lv = lerp(0.8, 1.8, u); levels(lv, 3, 6); allGates([0, 0, 0, 0]); shipAt(L * 0.5, lv, t); orb(L * 0.5, lv, 0, 34, 30, 48, 40);
    return {stat: u > 0.2 ? {big: '26.7 MILLION', sub: 'GALLONS PER CHAMBER', t0: 0.2 * D, tt: t} : null}; },
  // 8 ship floats up
  (u, D, t) => { env('above', true); const lv = lerp(1.8, 3, sm(u)); levels(lv, 3, 6); allGates([0, 0, 0, 0]); shipAt(L * 0.5, lv, t); orb(L * 0.5, lv - 1, 0, 24, 90, 8, 40); return {tag: 'RISING'}; },
  // 9 gate ahead opens, ship moves up a step
  (u, D, t) => { env('above'); levels(3, 3, 6); allGates([0, sm(u * 2), 0, 0]); const x = lerp(L * 0.5, L * 1.5, sm((u - 0.35) / 0.65)); shipAt(x, 3, t); orb(x - 2, 4, 0, 30, 200, 32, 40); return {tag: 'NEXT STEP'}; },
  // 10 lake in the jungle
  (u, D, t) => { env('above'); levels(0, 3, 6); allGates([0, 0, 0, 1]); const x = lerp(NCH * L + 6, NCH * L + 30, u); shipAt(x, LV[3], t); orb(x, LV[3] + 2, 0, 40, 140 - u * 30, 22, 40); return {tag: 'GATUN LAKE'}; },
  // 11 reverse: lowering
  (u, D, t) => { env('above', true); const lv = lerp(3, 0, sm(u)); levels(lv, 3, 6); allGates([0, 0, 0, 0]); shipAt(L * 0.5, lv, t); ship.rotation.y = Math.PI; orb(L * 0.5, lv - 1, 0, 28, 92, 10, 40); return {tag: 'AND BACK DOWN'}; },
  // 12 miter gates V from above with pressure arrows
  (u, D, t) => { env('above'); levels(3, 3, 6); allGates([0, 0, 0, 0]); ship.visible = false; mules.forEach(({m}) => m.visible = false); pressArrows.visible = true;
    pressArrows.children.forEach((a, i) => { a.position.set(L + 2.5 - ((t * 1.2 + i * 0.2) % 1) * 1.6, 6.5, -2 + i); a.rotation.set(0, 0, Math.PI / 2); });
    look(L - 0.5, 26, 0.01, L, 0, 0, 38); return {tag: 'MITER GATES', pins: u > 0.3 ? [{text: 'WATER PUSHES THEM SHUT', pos: new THREE.Vector3(L + 2.5, 6.5, 0)}] : []}; },
  // 13 six-story building comparison
  (u, D, t) => { env('above', true); levels(0, 3, 6); allGates([0, 0, 0, 0]); ship.visible = false; bldg.visible = true; bldg.position.set(L * 2 - 2, FLOOR + 3, CW / 2 + 6); orb(L * 2, 3, 0, 40, 95, 6, 40);
    return {pins: u > 0.3 ? [{text: '~6 STORIES', pos: new THREE.Vector3(L * 2 - 2, FLOOR + 18, CW / 2 + 6)}] : []}; },
  // 14 52 million gallons
  (u, D, t) => { env('above'); levels(0, 3, 6); allGates([0, 0, 0, 1]); const x = lerp(NCH * L + 20, NCH * L + 30, u); shipAt(x, LV[3], t); orb(NCH * L + 20, LV[3], 0, 60, 160, 30, 40);
    return {stat: u > 0.2 ? {big: '52 MILLION', sub: 'GALLONS PER SHIP', t0: 0.2 * D, tt: t} : null}; },
  // 15 drought: lake drops, ships wait
  (u, D, t) => { env('above'); const drop = 2.2 * sm(u); lake.position.y = LV[3] - drop; levels(0, 3, 6); allGates([0, 0, 0, 0]); ship.visible = false; mules.forEach(({m}) => m.visible = false);
    waiting.forEach((w, i) => { w.visible = true; w.position.set(-14 - i * 12, 0.75, (i % 2 ? 8 : -8)); });
    orb(-10, 2, 0, 70, 160, 28, 40); return {tag: 'DROUGHT', pins: u > 0.4 ? [{text: 'SHIPS WAIT', pos: new THREE.Vector3(-26, 3, 8)}] : []}; },
  // 16 outro
  (u, D, t) => { env('above'); levels(3, 3, 6); allGates([0, 1, 0, 0]); shipAt(L * 1.2 + u * 4, 3, t); orb(L * 1.4, 4, 0, 48, 40 + u * 20, 42, 40); return {}; },
];
function resetScene(t) { ship.rotation.y = 0; mules.forEach(({m}) => m.visible = true); }
