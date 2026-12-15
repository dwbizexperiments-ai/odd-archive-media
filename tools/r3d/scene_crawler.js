const TITLE = {top: 'HOW IT WORKS', big: "NASA's Crawler"};
const gray = new THREE.MeshStandardMaterial({color: 0x8d9296, roughness: 0.7, metalness: 0.3}), dark = new THREE.MeshStandardMaterial({color: 0x2a2e33, roughness: 0.6, metalness: 0.5});
const whiteM = new THREE.MeshStandardMaterial({color: 0xf2f2ee, roughness: 0.5}), blackM = new THREE.MeshStandardMaterial({color: 0x111214, roughness: 0.6}), orangeM = new THREE.MeshStandardMaterial({color: 0xd9771e, roughness: 0.6});
const steelRed = new THREE.MeshStandardMaterial({color: 0x9a3a2a, roughness: 0.6, metalness: 0.4});
// ---------- crawler ----------
function makeTrack() { const g = new THREE.Group(); const body = new THREE.Mesh(new THREE.BoxGeometry(12, 3, 2.6), dark); body.position.y = 1.5; g.add(body); const shoes = [];
  for (let i = 0; i < 57; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.35, 2.8), new THREE.MeshStandardMaterial({color: 0xb9bcc0, metalness: 0.5, roughness: 0.4})); g.add(s); shoes.push(s); } g.userData.shoes = shoes; return g; }
function runTrack(tr, ph) { const sh = tr.userData.shoes; const L = 12, R = 1.6, per = 2 * L + 2 * Math.PI * R; sh.forEach((s, i) => { let d = ((i / sh.length + ph) % 1) * per;
  if (d < L) { s.position.set(-L / 2 + d, 0.15, 0); s.rotation.z = 0; } else if (d < L + Math.PI * R) { const a = (d - L) / R; s.position.set(L / 2 + Math.sin(a) * R, 1.6 - Math.cos(a) * R, 0); s.rotation.z = a; }
  else if (d < 2 * L + Math.PI * R) { d -= L + Math.PI * R; s.position.set(L / 2 - d, 3.2, 0); s.rotation.z = Math.PI; } else { const a = (d - 2 * L - Math.PI * R) / R; s.position.set(-L / 2 - Math.sin(a) * R, 1.6 + Math.cos(a) * R, 0); s.rotation.z = Math.PI + a; } }); }
const crawler = new THREE.Group(); S.add(crawler); const tracks = []; const jacksC = [];
const deck = new THREE.Group(); crawler.add(deck);
{ const top = new THREE.Mesh(new THREE.BoxGeometry(40, 3, 35), gray); top.position.y = 7.5; deck.add(top);
  const edge = new THREE.LineSegments(new THREE.EdgesGeometry(top.geometry), new THREE.LineBasicMaterial({color: 0x2a2e33})); edge.position.copy(top.position); deck.add(edge);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(3, 2.4, 3), whiteM); cab.position.set(-21, 6, 14); deck.add(cab); const cab2 = cab.clone(); cab2.position.set(21, 6, -14); deck.add(cab2);
  const house = new THREE.Mesh(new THREE.BoxGeometry(30, 3, 4), whiteM); house.position.set(0, 4.5, 15.5); deck.add(house); const house2 = house.clone(); house2.position.z = -15.5; deck.add(house2); }
for (const [x, z] of [[-14, 12], [14, 12], [-14, -12], [14, -12]]) { const truck = new THREE.Group(); truck.position.set(x, 0, z); crawler.add(truck);
  for (const dz of [-1.7, 1.7]) { const tr = makeTrack(); tr.position.z = dz; truck.add(tr); tracks.push(tr); }
  const jack = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 3.5, 16), new THREE.MeshStandardMaterial({color: 0xc9a227, metalness: 0.7, roughness: 0.3})); jack.position.y = 4.6; truck.add(jack); jacksC.push(jack); }
// ---------- launcher + rocket ----------
const stack = new THREE.Group(); S.add(stack);
{ const base = new THREE.Mesh(new THREE.BoxGeometry(48, 7, 40), steelRed); base.position.y = 12.5; stack.add(base);
  const tower = new THREE.Group(); tower.position.set(-14, 16, -10); stack.add(tower); const tm = new THREE.MeshStandardMaterial({color: 0x7a3a2a, roughness: 0.7});
  for (const [x, z] of [[-5, -5], [5, -5], [-5, 5], [5, 5]]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.8, 110, 0.8), tm); p.position.set(x, 55, z); tower.add(p); }
  for (let y = 0; y < 110; y += 6) for (const s of [-5, 5]) { const b = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.5, 0.5), tm); b.position.set(0, y, s); tower.add(b); const c = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 10.8), tm); c.position.set(s, y, 0); tower.add(c); }
  for (let k = 0; k < 4; k++) { const arm = new THREE.Mesh(new THREE.BoxGeometry(12, 1.2, 1.6), tm); arm.position.set(9, 30 + k * 22, 0); tower.add(arm); } }
const rocket = new THREE.Group(); rocket.position.set(4, 16, 0); stack.add(rocket);
{ const segs = [[5, 42, whiteM], [5, 3, blackM], [5, 25, whiteM], [3.3, 18, whiteM], [3.3, 2, blackM], [2.2, 10, whiteM]]; let y = 0;
  segs.forEach(([r, h, m], i) => { const prev = i ? segs[i - 1][0] : r; const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 32), m); c.position.y = y + h / 2; rocket.add(c);
    if (prev !== r) { const ad = new THREE.Mesh(new THREE.CylinderGeometry(r, prev, 4, 32), whiteM); ad.position.y = y - 2; rocket.add(ad); } y += h; });
  const nose = new THREE.Mesh(new THREE.ConeGeometry(2.2, 8, 32), whiteM); nose.position.y = y + 4; rocket.add(nose); const esc = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 8, 8), orangeM); esc.position.y = y + 11; rocket.add(esc);
  for (let i = 0; i < 4; i++) { const fin = new THREE.Mesh(new THREE.BoxGeometry(0.4, 6, 3), blackM); const a = i * Math.PI / 2 + 0.78; fin.position.set(Math.cos(a) * 5.6, 3, Math.sin(a) * 5.6); fin.rotation.y = -a; rocket.add(fin); } }
stack.add(crawler); crawler.position.y = 0;
// ---------- VAB ----------
const vab = new THREE.Group(); S.add(vab);
{ const b = new THREE.Mesh(new THREE.BoxGeometry(160, 160, 220), new THREE.MeshStandardMaterial({color: 0xd9d6cf, roughness: 0.9})); b.position.y = 80; vab.add(b);
  const door = new THREE.Mesh(new THREE.BoxGeometry(46, 140, 0.5), new THREE.MeshStandardMaterial({color: 0x8a8f95})); door.position.set(0, 70, 110.3); vab.add(door);
  for (let i = 0; i < 12; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(46, 0.4, 0.6), dark); l.position.set(0, 8 + i * 11, 110.5); vab.add(l); }
  const side = new THREE.Mesh(new THREE.BoxGeometry(120, 60, 120), new THREE.MeshStandardMaterial({color: 0xcfccc4})); side.position.set(-130, 30, 20); vab.add(side); }
const vabX = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(160, 160, 220)), new THREE.LineBasicMaterial({color: 0x6fd3ff})); vabX.position.y = 80; S.add(vabX);
// ---------- crawlerway ----------
const roadM = new THREE.MeshStandardMaterial({color: 0xb7aa96, roughness: 1});
const road = new THREE.Group(); S.add(road);
for (const z of [-15, 15]) { const lane = new THREE.Mesh(new THREE.BoxGeometry(2000, 0.3, 12), roadM); lane.position.set(600, 0.15, z); road.add(lane); }
const median = new THREE.Mesh(new THREE.BoxGeometry(2000, 0.2, 18), new THREE.MeshStandardMaterial({color: 0x6f8a4a})); median.position.set(600, 0.1, 0); road.add(median);
const scrub = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({color: 0x5f7a44, roughness: 1})); scrub.position.y = -0.05; S.add(scrub);
// road cross-section layers
const layers = new THREE.Group(); S.add(layers); const layerDefs = [['RIVER ROCK', 0xb9ad99, 0.4], ['GRADED STONE', 0x8f8476, 1.2], ['ASPHALT', 0x2b2b2d, 0.3], ['CRUSHED STONE', 0x9a8e7e, 0.8], ['FILL', 0x8a6a48, 1.4]];
{ let y = 0; layerDefs.forEach(([n, c, h]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(14, h, 8), new THREE.MeshStandardMaterial({color: c, roughness: 1})); m.position.y = y - h / 2; m.userData.name = n; layers.add(m); y -= h; }); }
const pebbles = new THREE.Group(); layers.add(pebbles); for (let i = 0; i < 220; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.12 + hash(i) * 0.1, 8, 6), new THREE.MeshStandardMaterial({color: [0xd8cfc0, 0xb8ab98, 0xa39480, 0xcdbfa8][i % 4], roughness: 0.6})); p.scale.y = 0.6; p.position.set(-6.8 + hash(i + 1) * 13.6, 0.05, -3.8 + hash(i + 2) * 7.6); pebbles.add(p); }
// powertrain (x-ray)
const power = new THREE.Group(); S.add(power);
const engM = new THREE.MeshStandardMaterial({color: 0xffc42e, emissive: 0x4a3000}), genM = new THREE.MeshStandardMaterial({color: 0x6fd3ff, emissive: 0x0a3550}), motM = new THREE.MeshStandardMaterial({color: 0x9b6bff, emissive: 0x2a1060});
const engines = [], motors = [];
for (const x of [-6, 6]) { const e = new THREE.Mesh(new THREE.BoxGeometry(5, 3, 3), engM); e.position.set(x, 8, 0); power.add(e); engines.push(e); const g = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 3, 16).rotateZ(Math.PI / 2), genM); g.position.set(x + (x > 0 ? 4.5 : -4.5), 8, 0); power.add(g); }
[[-14, 12], [14, 12], [-14, -12], [14, -12]].forEach(([x, z]) => { for (const dz of [-1.7, 1.7]) for (const dx of [-3, 3]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 1.4, 12), motM); m.position.set(x + dx, 3.5, z + dz); power.add(m); motors.push(m); } });
const wires = new THREE.Group(); power.add(wires);
motors.forEach((m, i) => { const a = new THREE.Vector3(i % 2 ? 10.5 : -10.5, 8, 0), b = m.position.clone(); const c = new THREE.CatmullRomCurve3([a, new THREE.Vector3((a.x + b.x) / 2, 9, (a.z + b.z) / 2), b]); wires.add(new THREE.Mesh(new THREE.TubeGeometry(c, 16, 0.08, 4), new THREE.MeshBasicMaterial({color: 0x6fd3ff, transparent: true, opacity: 0.7}))); });
// fuel: gallon can
const can = new THREE.Group(); S.add(can); { const b = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2, 0.9), new THREE.MeshStandardMaterial({color: 0xc0392b, roughness: 0.5})); b.position.y = 1; can.add(b); const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.7, 10), dark); sp.position.set(0.5, 2.25, 0); sp.rotation.z = -0.5; can.add(sp); }
// people for scale
const ppl = new THREE.Group(); S.add(ppl); for (let i = 0; i < 6; i++) { const p = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 1.1, 3, 8), new THREE.MeshStandardMaterial({color: [0xf2f2ee, 0x2a4a8a, 0xe6b800][i % 3]})); p.position.set(-22 + i * 1.4, 0.85, 22); ppl.add(p); }
// infield diamond
const infield = new THREE.Mesh(new THREE.PlaneGeometry(27.4, 27.4).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({color: 0xc9a06a, transparent: true, opacity: 0.85})); infield.rotation.y = Math.PI / 4; S.add(infield);
// pad + ramp
const pad = new THREE.Group(); S.add(pad);
{ const hill = new THREE.Mesh(new THREE.BoxGeometry(160, 14, 140), new THREE.MeshStandardMaterial({color: 0x9a9284, roughness: 1})); hill.position.set(130, 7, 0); pad.add(hill);
  const rampG = new THREE.BufferGeometry(); const L0 = 0, L1 = 50, W2 = 22; const v = new Float32Array([L0, 0, -W2, L1, 14, -W2, L1, 14, W2, L0, 0, -W2, L1, 14, W2, L0, 0, W2, L0, 0, W2, L1, 14, W2, L1, 0, W2, L0, 0, -W2, L1, 0, -W2, L1, 14, -W2]);
  rampG.setAttribute('position', new THREE.BufferAttribute(v, 3)); rampG.computeVertexNormals(); const ramp = new THREE.Mesh(rampG, new THREE.MeshStandardMaterial({color: 0xb7aa96, roughness: 1, side: 2})); pad.add(ramp); }
const RAMP_A = Math.atan2(14, 50);
// level indicator (bubble)
const level = new THREE.Group(); S.add(level);
const ALL = [crawler, stack, vab, vabX, road, layers, power, can, ppl, infield, pad, scrub, level];
function env(mode) { worldReset(); ALL.forEach(o => o.visible = false); crawler.visible = true; deck.visible = true; tracks.forEach(t => t.visible = true); jacksC.forEach(j => j.visible = true); stack.add(crawler);
  stack.rotation.set(0, 0, 0); stack.position.set(0, 0, 0); rocket.rotation.set(0, 0, 0); crawler.position.set(0, 0, 0); crawler.rotation.set(0, 0, 0); jacksC.forEach(j => { j.scale.y = 1; j.position.y = 4.6; });
  if (mode === 'land') { landEnv(); ground.visible = false; trees.visible = false; scrub.visible = true; S.fog = new THREE.Fog(0xdde9f0, 300, 1600); } else baseEnv(mode); }
function roll(t, sp = 0.15) { tracks.forEach((tr, i) => runTrack(tr, t * sp)); }
function showStack(on = true) { stack.visible = on; }
// tilt on ramp: crawler pitches, jacks level the deck
function rampPose(p, leveled) { const x = lerp(-60, 45, p); let ang = 0; if (x > 0 && x < 50) ang = RAMP_A; const y = x <= 0 ? 0 : x >= 50 ? 14 : x * 14 / 50;
  stack.position.set(x, y, 0); crawler.rotation.z = 0; const tilt = ang * sm((x + 15) / 20) * (1 - sm((x - 40) / 15));
  stack.rotation.z = leveled ? 0 : tilt; tracks.forEach(tr => tr.parent.rotation.z = leveled ? tilt : 0);
  jacksC.forEach((j, i) => { const front = i % 2 === 1; const d = leveled ? (front ? -1 : 1) * Math.sin(tilt) * 14 : 0; j.scale.y = 1 + d / 3.5; j.position.y = 4.6 + d / 2; }); return {x, y, tilt}; }

const shots = [
  // 0 hook: full stack crawling, speedometer
  (u, D, t) => { env('land'); showStack(); road.visible = true; ppl.visible = false; stack.position.x = lerp(0, 3, u); roll(t); orb(stack.position.x, 50, 0, lerp(240, 210, u), 60, 6, 40);
    return {pins: u > 0.3 ? [{text: 'TOP SPEED: 1 MPH', pos: wpos(crawler, [0, 9, 18])}] : []}; },
  // 1 last few hundred feet: pad ramp in distance
  (u, D, t) => { env('land'); showStack(); pad.visible = true; road.visible = true; rampPose(0.05, true); roll(t); orb(0, 35, 0, lerp(420, 380, u), 90, 8, 40); return {tag: 'THE LAST FEW HUNDRED FEET', pins: [{text: '?', pos: new THREE.Vector3(35, 15, 22)}]}; },
  // 2 VAB x-ray with rocket inside
  (u, D, t) => { env('land'); vab.visible = u < 0.35; vabX.visible = u >= 0.35; showStack(); stack.position.set(0, 0, 40); orb(0, 80, 0, lerp(520, 460, u), 75, 8, 40); return {tag: 'VEHICLE ASSEMBLY BUILDING'}; },
  // 3 roll out of VAB down the road
  (u, D, t) => { env('land'); vab.visible = true; vab.position.set(-200, 0, 0); vabX.visible = false; showStack(); road.visible = true; roll(t); stack.position.x = lerp(-60, 30, u); orb(stack.position.x - 20, 50, 0, 300, 105, 8, 40);
    return {stat: u > 0.2 ? {big: '3–4 MILES', sub: 'TO THE PAD', t0: 0.2 * D, tt: t} : null}; },
  // 4 crawler alone, reveal
  (u, D, t) => { env('land'); road.visible = true; ppl.visible = true; stack.visible = true; stack.children.forEach(c => c.visible = c === crawler); roll(t, 0.3); orb(0, 4, 0, lerp(110, 85, u), 30 + u * 30, 14, 40); return {tag: 'CRAWLER-TRANSPORTER · 1960s'}; },
  // 5 6.6 million lb / infield
  (u, D, t) => { env('land'); stack.visible = true; stack.children.forEach(c => c.visible = c === crawler); infield.visible = u > 0.5; infield.position.set(0, 9.2, 0); ppl.visible = true; orb(0, 4, 0, 110, 45, 38, 40);
    return {stat: u > 0.15 ? {big: '6.6M LB', sub: u > 0.5 ? '≈ A BASEBALL INFIELD' : 'EMPTY WEIGHT', t0: 0.15 * D, tt: t} : null}; },
  // 6 tracks close-up
  (u, D, t) => { env('land'); stack.visible = true; stack.children.forEach(c => c.visible = c === crawler); roll(t, 0.12); orb(-14, 2, 14, lerp(36, 30, u), 62, 12, 40);
    return {stat: u > 0.3 ? {big: '57 SHOES', sub: 'PER TRACK · ~1 TON EACH', t0: 0.3 * D, tt: t} : null}; },
  // 7 x-ray powertrain
  (u, D, t) => { env('xray'); power.visible = true; crawler.visible = true; deck.visible = false; tracks.forEach(tr => tr.visible = true); stack.visible = true; stack.children.forEach(c => c.visible = c === crawler); roll(t, 0.12);
    motors.forEach((m, i) => m.rotation.y = t * 4 + i); engines.forEach((e, i) => e.position.y = 8 + Math.sin(t * 30 + i) * 0.05); orb(0, 5, 0, 90, 55, 32, 40);
    return {pins: [{text: 'DIESEL ENGINES', pos: engines[0].position.clone()}, {text: 'GENERATORS', pos: new THREE.Vector3(10.5, 8, 0)}, ...(u > 0.45 ? [{text: '16 ELECTRIC MOTORS', pos: motors[5].position.clone()}] : [])]}; },
  // 8 feet per gallon
  (u, D, t) => { env('xray'); can.visible = true; can.rotation.y = t * 0.6; look(0, 1.4, 9, 0, 1.2, 0, 40); return {stat: {big: 'FEET', sub: 'PER GALLON', t0: 0.2 * D, tt: t}}; },
  // 9 road layers
  (u, D, t) => { env('xray'); layers.visible = true; layers.children.forEach((m, i) => { if (m.userData.name) m.position.x = lerp(-30, 0, ease(u * 2.2 - i * 0.18)); }); orb(0, -1.5, 0, 22, 60, 18, 40);
    return {stat: u > 0.2 ? {big: '7 FT DEEP', sub: 'RIVER ROCK ON TOP', t0: 0.2 * D, tt: t} : null}; },
  // 10 rounded stones close
  (u, D, t) => { env('xray'); layers.visible = true; layers.children.forEach(m => m.position.x = 0); orb(0, 0, 0, lerp(7, 5, u), 70, 30, 40); return {tag: 'SOAKS UP VIBRATION · FEWER SPARKS'}; },
  // 11 history: Saturn-like stack rolling at dusk
  (u, D, t) => { env('land'); S.background = gradTex([[0, '#203a6a'], [0.55, '#e0864a'], [1, '#f2c27a']]); showStack(); road.visible = true; roll(t); stack.position.x = lerp(-10, 10, u); orb(stack.position.x, 60, 0, 260, 110 - u * 25, 4, 40);
    return {tag: u < 0.33 ? 'SATURN V' : u < 0.66 ? 'SPACE SHUTTLE · 30 YEARS' : "TODAY'S MOON ROCKET"}; },
  // 12 the ramp reveal
  (u, D, t) => { env('land'); pad.visible = true; showStack(); road.visible = true; rampPose(lerp(0.5, 0.62, u), true); roll(t); orb(5, 35, 0, lerp(400, 360, u), 95, 6, 40); return {tag: 'THE RAMP TO THE PAD'}; },
  // 13 without leveling: rocket leans (danger)
  (u, D, t) => { env('land'); pad.visible = true; showStack(); rampPose(lerp(0.7, 0.8, u), false); roll(t); orb(stack.position.x, 60, 0, 250, 90, 4, 40);
    return {tag: 'WITHOUT LEVELING', pins: [{text: 'LEANING', pos: wpos(rocket, [0, 100, 0])}]}; },
  // 14 jacks level the deck
  (u, D, t) => { env('land'); pad.visible = true; showStack(); rampPose(lerp(0.72, 0.85, u), true); roll(t); orb(stack.position.x, 14, 0, lerp(90, 70, u), 80, 4, 40);
    return {pins: [{text: 'HYDRAULIC JACKS', pos: wpos(jacksC[0])}], stat: u > 0.4 ? {big: 'LEVEL', sub: 'WITHIN A FRACTION OF A DEGREE', t0: 0.4 * D, tt: t} : null}; },
  // 15 payoff: crawler tilts, rocket doesn't
  (u, D, t) => { env('land'); pad.visible = true; showStack(); rampPose(lerp(0.75, 0.88, u), true); roll(t); orb(stack.position.x, 55, 0, 240, 90, 3, 40);
    return {pins: [{text: 'CRAWLER TILTS', pos: wpos(tracks[0])}, {text: 'ROCKET STAYS UPRIGHT', pos: wpos(rocket, [0, 90, 0])}]}; },
];
function resetScene(t) { vab.position.set(0, 0, 0); stack.children.forEach(c => c.visible = true); tracks.forEach(tr => tr.parent.rotation.z = 0); }
