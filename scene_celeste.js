const TITLE = {top: 'ATLANTIC · 1872', big: 'The Ghost Ship'};
const woodD = new THREE.MeshStandardMaterial({color: 0x3a2a1e, roughness: 0.8}), woodL = new THREE.MeshStandardMaterial({color: 0x9a7a52, roughness: 0.8});
const sailM = new THREE.MeshStandardMaterial({color: 0xe8e0cc, roughness: 0.9, side: 2}), ropeM = new THREE.LineBasicMaterial({color: 0x2a2018});
const hullX = new THREE.MeshStandardMaterial({color: 0x6fd3ff, transparent: true, opacity: 0.12, depthWrite: false, side: 2});
function makeShip(scale = 1, torn = false) { const g = new THREE.Group();
  const sh = new THREE.Shape(); sh.moveTo(-14, 3); sh.lineTo(15, 3); sh.quadraticCurveTo(14, -1, 10, -2.5); sh.lineTo(-12, -2.5); sh.quadraticCurveTo(-14, -1, -14, 3);
  const hg = new THREE.ExtrudeGeometry(sh, {depth: 7, bevelEnabled: true, bevelSize: 0.6, bevelThickness: 0.6, bevelSegments: 3}); hg.translate(0, 0, -3.5);
  const hull = new THREE.Mesh(hg, woodD); g.add(hull); const hullEdge = new THREE.LineSegments(new THREE.EdgesGeometry(hg, 30), new THREE.LineBasicMaterial({color: 0x6fd3ff, transparent: true, opacity: 0})); g.add(hullEdge);
  const deckM = new THREE.Mesh(new THREE.BoxGeometry(28, 0.3, 7), woodL); deckM.position.set(0.5, 3.2, 0); g.add(deckM);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(5, 2, 4), woodL); cabin.position.set(-9, 4.3, 0); g.add(cabin);
  const sails = []; for (const [mx, h] of [[6, 26], [-4, 24]]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.35, h, 8), woodD); m.position.set(mx, 3 + h / 2, 0); g.add(m);
    for (let k = 0; k < 3; k++) { const w = 9 - k * 2, sh2 = 5; const sg = new THREE.PlaneGeometry(w, sh2, 8, 4); const p = sg.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.8 * Math.cos(p.getX(i) / w * Math.PI));
      const s = new THREE.Mesh(sg, sailM); s.rotation.y = Math.PI / 2; s.position.set(mx, 7 + k * 6, 0.6); if (torn && k === 0 && mx < 0) s.scale.y = 0.4; g.add(s); sails.push(s); } }
  const bow = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 12, 6), woodD); bow.rotation.z = -1.2; bow.position.set(19, 6, 0); g.add(bow);
  const jib = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(6, 26, 0), new THREE.Vector3(24, 8, 0), new THREE.Vector3(8, 6, 0)]), sailM); jib.geometry.computeVertexNormals(); g.add(jib); sails.push(jib);
  const rig = []; for (const mx of [6, -4]) for (const s of [1, -1]) rig.push(new THREE.Vector3(mx, 27, 0), new THREE.Vector3(mx - 6, 3.2, s * 3.5)); g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(rig), ropeM));
  g.scale.setScalar(scale); g.userData = {hull, hullEdge, sails, deckM}; return g; }
const ship = makeShip(1, true); S.add(ship);
const dei = makeShip(0.9); S.add(dei);
// hold contents: barrels
const hold = new THREE.Group(); ship.add(hold); const barrels = [];
const barrelGeo = new THREE.CylinderGeometry(0.45, 0.45, 1.1, 12); barrelGeo.rotateZ(Math.PI / 2); const barrelM = new THREE.MeshStandardMaterial({color: 0x8a5a2a, roughness: 0.7}), emptyM = new THREE.MeshStandardMaterial({color: 0xff5a3c, emissive: 0x5a1000});
for (let i = 0; i < 9 * 5 * 3; i++) { const b = new THREE.Mesh(barrelGeo, barrelM); const ix = i % 9, iy = Math.floor(i / 9) % 3, iz = Math.floor(i / 27); b.position.set(-6 + ix * 1.25, -1.6 + iy * 0.95, -2.6 + iz * 1.0); hold.add(b); barrels.push(b); }
const emptyIdx = [3, 17, 25, 40, 52, 61, 77, 90, 104];
const water = new THREE.Mesh(new THREE.BoxGeometry(24, 1.1, 6.6), new THREE.MeshStandardMaterial({color: 0x2b8fb0, transparent: true, opacity: 0.6})); water.position.set(-0.5, -1.95, 0); hold.add(water);
// people
const crewG = new THREE.Group(); S.add(crewG);
const capG = new THREE.CapsuleGeometry(0.3, 0.9, 3, 8); capG.translate(0, 0.75, 0);
for (let i = 0; i < 10; i++) { const kid = i === 2; const p = new THREE.Mesh(capG, new THREE.MeshStandardMaterial({color: i === 0 ? 0x1c2a44 : i === 1 ? 0x6a2a3a : kid ? 0xe0c080 : 0x4a4640})); p.scale.setScalar(kid ? 0.55 : 1); p.position.set(-4.5 + i * 1.0, 0, 0); crewG.add(p); }
// lifeboat
const boat = new THREE.Group(); S.add(boat); { const bs = new THREE.Shape(); bs.moveTo(-2.5, 0.6); bs.lineTo(2.5, 0.6); bs.quadraticCurveTo(2.3, -0.2, 1.5, -0.4); bs.lineTo(-1.8, -0.4); bs.quadraticCurveTo(-2.4, -0.2, -2.5, 0.6);
  const bg = new THREE.ExtrudeGeometry(bs, {depth: 1.6, bevelEnabled: false}); bg.translate(0, 0, -0.8); boat.add(new THREE.Mesh(bg, woodL)); for (let i = 0; i < 6; i++) { const p = new THREE.Mesh(capG, new THREE.MeshStandardMaterial({color: 0x3a3a3a})); p.scale.setScalar(0.5); p.position.set(-1.6 + i * 0.65, 0.4, (i % 2 - 0.5) * 0.5); boat.add(p); } }
const tether = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({color: 0xd8c8a0})); S.add(tether);
// rowboat from Dei Gratia
const row = boat.clone(); S.add(row);
// map: globe arc NY -> Genoa, Azores pin
const NY = llv(40.7, -74, 5), GEN = llv(44.4, 8.9, 5), FOUND = llv(38.3, -17.3, 5);
const pinNY = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), new THREE.MeshBasicMaterial({color: 0xffc42e})); pinNY.position.copy(NY); globePins.add(pinNY);
const pinG = pinNY.clone(); pinG.position.copy(GEN); globePins.add(pinG); const pinF = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), new THREE.MeshBasicMaterial({color: 0xff5a3c})); pinF.position.copy(FOUND); globePins.add(pinF);
// paper props: log, newspaper, book
function paperTex(lines, bg, fg, font, title) { const c = document.createElement('canvas'); c.width = 512; c.height = 680; const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, 512, 680);
  x.fillStyle = fg; if (title) { x.font = title[1]; x.textAlign = 'center'; x.fillText(title[0], 256, 80); x.fillRect(30, 100, 452, 4); } x.font = font; x.textAlign = 'left';
  lines.forEach((l, i) => x.fillText(l, 40, 150 + i * 38)); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const logBook = new THREE.Group(); S.add(logBook); { const cov = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.3, 5), woodD); logBook.add(cov);
  const pg = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 4.6).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({map: paperTex(['Nov 25 — 8 a.m. made', 'island of St. Mary', 'bearing S.S.W.', '', '', '', '', '', '', '— no further entries —'], '#efe4c8', '#3a2a1a', 'italic 30px serif')}));
  pg.position.y = 0.16; logBook.add(pg); }
const paper = new THREE.Mesh(new THREE.PlaneGeometry(5, 6.6), new THREE.MeshStandardMaterial({side: 2, map: paperTex(['GHOST SHIP FOUND', 'ADRIFT — CREW', 'VANISHED', '', 'PIRATES?', 'MUTINY?', '', '———— ———', '——— —————', '———— ————'], '#e9e2d0', '#111', 'bold 40px serif', ['1872', 'bold 46px serif'])})); S.add(paper);
const book = new THREE.Group(); S.add(book); { const cov = new THREE.Mesh(new THREE.BoxGeometry(3.4, 4.6, 0.5), new THREE.MeshStandardMaterial({color: 0x1f3a2a}));
  book.add(cov); const face = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 4.6), new THREE.MeshStandardMaterial({map: paperTex(['', '', '', 'J. Habakuk', "Jephson's", 'Statement', '', '', '1884'], '#1f3a2a', '#e0c070', 'bold 48px serif')})); face.position.z = 0.26; book.add(face); }
const nameBoard = new THREE.Mesh(new THREE.PlaneGeometry(8, 1.6), new THREE.MeshBasicMaterial({transparent: true, map: (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 100; const x = c.getContext('2d');
  x.fillStyle = '#ffc42e'; x.font = 'bold 50px serif'; x.textAlign = 'center'; x.fillText('MARY  →  MARIE', 256, 68); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })()})); S.add(nameBoard);
// fumes
const NF = 300; const fumes = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(NF * 3), 3)), new THREE.PointsMaterial({map: dotTex, color: 0x9bff6a, size: 0.6, transparent: true, opacity: 0.45, depthWrite: false, blending: THREE.AdditiveBlending})); ship.add(fumes);
function fume(t) { const p = fumes.geometry.attributes.position.array; for (let i = 0; i < NF; i++) { const b = barrels[emptyIdx[i % 9]].position; const a = (t * 0.3 + hash(i)) % 1; p[i * 3] = b.x + Math.sin(i + t) * a * 1.5; p[i * 3 + 1] = b.y + a * 5; p[i * 3 + 2] = b.z + Math.cos(i * 2 + t) * a * 1.5; } fumes.geometry.attributes.position.needsUpdate = true; }
// pump + sounding rod
const pump = new THREE.Group(); ship.add(pump); { const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 6, 12), new THREE.MeshStandardMaterial({color: 0x6a6a6a, metalness: 0.6})); p1.position.set(1, 0.4, 2.2); pump.add(p1);
  const rod = new THREE.Mesh(new THREE.BoxGeometry(0.12, 6, 0.12), new THREE.MeshStandardMaterial({color: 0xffc42e, emissive: 0x4a3000})); rod.position.set(3, 0.4, -2.2); pump.add(rod); }
const nightTex = gradTex([[0, '#1c2a3a'], [0.6, '#56708a'], [1, '#8aa0b0']]);
const ALL = [ship, dei, crewG, boat, row, logBook, paper, book, nameBoard, tether];
function env(mode) { worldReset(); ALL.forEach(o => o.visible = false); hold.visible = false; fumes.visible = false; pump.visible = false; ship.userData.hull.material = woodD; ship.userData.hullEdge.material.opacity = 0;
  if (mode === 'sea') { baseEnv('above'); S.background = nightTex; S.fog = new THREE.Fog(0x8aa0b0, 60, 260); } else baseEnv(mode); }
function bob(o, t, k = 1) { o.position.y = Math.sin(t * 0.9 + k) * 0.35 - 0.6; o.rotation.z = Math.sin(t * 0.7 + k) * 0.04; o.rotation.x = Math.sin(t * 0.6 + k * 2) * 0.03; }
function xrayShip() { ship.userData.hull.material = hullX; ship.userData.hullEdge.material.opacity = 0.8; hold.visible = true; }
function resetScene(t) { ship.position.set(0, 0, 0); ship.rotation.set(0, 0, 0); dei.position.set(-120, 0, -60); crewG.position.set(0, 0, 0); ship.userData.sails.forEach(s => s.visible = true); barrels.forEach(b => b.material = barrelM); water.visible = true; }

const shots = [
  // 0 hook: ghost ship drifting, no one aboard
  (u, D, t) => { env('sea'); waves(t, 1); ship.visible = true; bob(ship, t); orb(0, 10, 0, lerp(82, 70, u), 40 + u * 20, 10, 40); return {pins: u > 0.4 ? [{text: 'NOBODY ON BOARD', pos: wpos(ship, [-2, 4, 0])}] : []}; },
  // 1 clue in the hold: x-ray
  (u, D, t) => { env('xray'); ship.visible = true; xrayShip(); orb(0, 2, 0, lerp(55, 44, u), 75, 16, 40); return {tag: 'THE CLUE: THE HOLD'}; },
  // 2 route NY -> Genoa
  (u, D, t) => { env('space'); globe.visible = true; S.background = spaceTex; const p = llv(42, -30, 13); look(p.x, p.y, p.z, 0, 0, 0, 36); setArc(NY, GEN, ease(u * 1.4), 0.6);
    return {pins: [{text: 'NEW YORK', pos: wpos(pinNY)}, {text: 'GENOA', pos: wpos(pinG)}, ...(u > 0.6 ? [{text: 'FOUND ADRIFT', pos: wpos(pinF)}] : [])], stat: u > 0.35 ? {big: '1,700', sub: 'BARRELS OF ALCOHOL', t0: 0.35 * D, tt: t} : null}; },
  // 3 the ten aboard
  (u, D, t) => { env('xray'); crewG.visible = true; hemi.intensity = 1.8; crewG.children.forEach((p, i) => { p.position.x = -1.8 + (i % 5) * 0.9 + (i >= 5 ? 0.45 : 0); p.position.z = i >= 5 ? -1.3 : 0; p.position.y = Math.max(0, 1 - ease(u * 3 - i * 0.12)) * 3; }); look(0, 2.2, 13, 0, 0.9, 0, 40);
    return {pins: [{text: 'CAPT. BRIGGS', pos: wpos(crewG.children[0], [0, 1.8, 0])}, {text: 'SARAH', pos: wpos(crewG.children[1], [0, 1.4, 0])}, ...(u > 0.4 ? [{text: 'SOPHIA, 2', pos: wpos(crewG.children[2], [0, 1.0, 0])}] : [])], tag: '10 ON BOARD'}; },
  // 4 Dei Gratia spots her
  (u, D, t) => { env('sea'); waves(t, 1); ship.visible = true; dei.visible = true; bob(ship, t); bob(dei, t, 2); dei.position.x = lerp(-45, -25, u); dei.position.z = -70; orb(-10, 10, -20, 130, 90, 8, 40);
    return {tag: 'DECEMBER 4 · DEI GRATIA', pins: [{text: 'MARY CELESTE', pos: wpos(ship, [0, 28, 0])}]}; },
  // 5 row over, empty deck
  (u, D, t) => { env('sea'); waves(t, 1); ship.visible = true; bob(ship, t); row.visible = true; row.position.set(lerp(-30, -4, ease(u * 1.2)), -0.3 + Math.sin(t) * 0.2, 9); row.rotation.set(0, 0.3, 0); orb(-6, 4, 2, lerp(42, 34, u), 140, 14, 40); return {tag: 'NO ONE THERE'}; },
  // 6 seaworthy, supplies
  (u, D, t) => { env('xray'); ship.visible = true; xrayShip(); orb(-4, 2, 0, 34, 60 + u * 40, 24, 40); return {pins: [{text: 'FOOD & WATER', pos: wpos(ship, [-9, 4, 0])}, ...(u > 0.45 ? [{text: 'BELONGINGS LEFT', pos: wpos(ship, [3, 1, 0])}] : [])]}; },
  // 7 lifeboat gone, 3.5 ft water
  (u, D, t) => { env('xray'); ship.visible = true; xrayShip(); water.scale.y = 1 + Math.sin(t * 2) * 0.05; orb(0, -1, 0, lerp(32, 26, u), 90, 6, 40);
    return {stat: u > 0.35 ? {big: '3.5 FT', sub: 'OF WATER IN THE HOLD', t0: 0.35 * D, tt: t} : null, tag: 'LIFEBOAT: GONE'}; },
  // 8 the log
  (u, D, t) => { env('xray'); logBook.visible = true; logBook.rotation.set(0.9 - u * 0.2, 0, 0); logBook.scale.setScalar(0.62); look(0, 8, 10, 0, 0, 0, 40); return {tag: 'THE LAST LOG ENTRY'}; },
  // 9 newspapers
  (u, D, t) => { env('xray'); paper.visible = true; paper.rotation.set(0, lerp(-0.6, 0.2, u), Math.sin(t) * 0.03); paper.position.set(0, 0, 0); paper.scale.setScalar(0.62); look(0, 0, lerp(10.5, 9.5, u), 0, 0, 0, 40); return {}; },
  // 10 Conan Doyle story
  (u, D, t) => { env('xray'); book.visible = true; book.rotation.y = lerp(-0.8, 0.3, u); look(0, 0, 9, 0, 0, 0, 40); return {tag: 'ARTHUR CONAN DOYLE · 1884'}; },
  // 11 Mary -> Marie
  (u, D, t) => { env('xray'); nameBoard.visible = true; nameBoard.material.opacity = ease(u * 3); nameBoard.scale.setScalar(0.32); look(0, 0, 9, 0, 0, 0, 40); return {}; },
  // 12 nine empty barrels
  (u, D, t) => { env('xray'); ship.visible = true; xrayShip(); water.visible = false; emptyIdx.forEach((k, j) => { if (u > 0.3 + j * 0.05) barrels[k].material = emptyM; }); orb(0, -1, 0, lerp(26, 20, u), 80, 30, 40);
    return {stat: u > 0.3 ? {big: '9 EMPTY', sub: 'BARRELS · GENOA', t0: 0.3 * D, tt: t} : null}; },
  // 13 fumes theory
  (u, D, t) => { env('xray'); ship.visible = true; xrayShip(); water.visible = false; emptyIdx.forEach(k => barrels[k].material = emptyM); fumes.visible = true; fume(t); orb(0, 1, 0, 30, 75, 18, 40); return {tag: 'THEORY 1: FUMES'}; },
  // 14 pump / sounding theory
  (u, D, t) => { env('xray'); ship.visible = true; xrayShip(); pump.visible = true; water.scale.y = 1 + u * 1.5; orb(2, 0, 0, 24, 100, 12, 40); return {tag: 'THEORY 2: "SINKING"', pins: [{text: 'PUMP', pos: wpos(pump.children[0], [0, 3, 0])}, {text: 'DEPTH ROD', pos: wpos(pump.children[1], [0, 3, 0])}]}; },
  // 15 payoff: lifeboat drifts away as ship sails on
  (u, D, t) => { env('sea'); waves(t, 1.2); ship.visible = true; boat.visible = true; bob(ship, t); ship.position.x = lerp(0, 30, u); boat.position.set(-24 - u * 4, -0.4 + Math.sin(t * 1.2) * 0.3, 12); boat.rotation.y = 0.5;
    const stern = wpos(ship, [-14, 2, 0]); tether.visible = u < 0.45; tether.geometry.setFromPoints([stern, boat.position.clone().add(new THREE.Vector3(2, 0.6, 0))]);
    orb(-10, 4, 6, lerp(60, 80, u), 135, 10, 40); return {tag: u > 0.5 ? 'NEVER SEEN AGAIN' : 'THE LIFEBOAT'}; },
];
