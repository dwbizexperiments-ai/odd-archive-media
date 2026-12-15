const TITLE = {top: 'HOLLAND · 1637', big: 'Tulip Mania'};
function stripeTex(striped) { const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d');
  x.fillStyle = striped ? '#fbf3ee' : '#c8202a'; x.fillRect(0, 0, 256, 256);
  if (striped) { x.fillStyle = '#b3121f'; for (let i = 0; i < 14; i++) { const cx = i * 19 + 4; x.beginPath(); x.moveTo(cx, 256); for (let y = 256; y > 0; y -= 8) x.lineTo(cx + Math.sin(y * 0.05 + i) * 6 + (256 - y) * 0.02, y); for (let y = 0; y <= 256; y += 8) x.lineTo(cx + 5 + Math.sin(y * 0.05 + i) * 6 + (256 - y) * 0.02 - (256 - y) * 0.015, y); x.fill(); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const texStriped = stripeTex(true), texPlain = stripeTex(false);
function makeTulip(striped = true, s = 1) { const g = new THREE.Group();
  const stemC = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.05, 1.5, 0), new THREE.Vector3(0, 3, 0)]);
  g.add(new THREE.Mesh(new THREE.TubeGeometry(stemC, 12, 0.06, 8), new THREE.MeshStandardMaterial({color: 0x4c7a34})));
  for (const sgn of [1, -1]) { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.quadraticCurveTo(0.45 * sgn, 0.9, 0.12 * sgn, 2.0); sh.quadraticCurveTo(0.05 * sgn, 1.0, 0, 0);
    const lf = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshStandardMaterial({color: 0x5b8a3c, side: 2})); lf.rotation.y = sgn * 0.6; g.add(lf); }
  const mat = new THREE.MeshStandardMaterial({map: striped ? texStriped : texPlain, side: 2, roughness: 0.5});
  const head = new THREE.Group(); head.position.y = 3; g.add(head);
  const prof = []; for (let i = 0; i <= 16; i++) { const v = i / 16; prof.push(new THREE.Vector2(0.08 + 0.55 * Math.sin(Math.PI * 0.55 * v + 0.15) * (1 - 0.25 * v * v), v * 1.4)); }
  const cg = new THREE.LatheGeometry(prof, 48); const p = cg.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const th = Math.atan2(z, x); const k = y / 1.4; p.setY(i, y + Math.pow(k, 3) * 0.28 * Math.cos(3 * th)); const rr = 1 + 0.06 * Math.cos(6 * th) * k; p.setX(i, x * rr); p.setZ(i, z * rr); }
  cg.computeVertexNormals(); head.add(new THREE.Mesh(cg, mat));
  g.scale.setScalar(s); g.userData.head = head; return g; }
function makeBulb(striped) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 12), new THREE.MeshStandardMaterial({color: 0xc9a27a, roughness: 0.8})); b.scale.set(1, 1.2, 1); const tip = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.5, 10), b.material); tip.position.y = 0.75; b.add(tip); return b; }
function makeHouse(col = 0x7a3b2a, h = 5) { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({color: col, roughness: 0.9});
  const body = new THREE.Mesh(new THREE.BoxGeometry(3, h, 3), m); body.position.y = h / 2; g.add(body);
  const gs = new THREE.Shape(); gs.moveTo(-1.5, 0); gs.lineTo(-1.5, 0.6); gs.lineTo(-1.0, 0.6); gs.lineTo(-1.0, 1.2); gs.lineTo(-0.5, 1.2); gs.lineTo(-0.5, 1.8); gs.lineTo(0.5, 1.8); gs.lineTo(0.5, 1.2); gs.lineTo(1.0, 1.2); gs.lineTo(1.0, 0.6); gs.lineTo(1.5, 0.6); gs.lineTo(1.5, 0);
  const gable = new THREE.Mesh(new THREE.ExtrudeGeometry(gs, {depth: 3, bevelEnabled: false}), m); gable.position.set(0, h, -1.5); g.add(gable);
  const wm = new THREE.MeshStandardMaterial({color: 0xf3ead2, emissive: 0x2a2416});
  for (let r = 0; r < Math.floor(h / 1.3); r++) for (let c = 0; c < 2; c++) { const w = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.8, 0.05), wm); w.position.set(-0.7 + c * 1.4, 1 + r * 1.3, 1.52); g.add(w); }
  return g; }
// street of canal houses along a canal
const street = new THREE.Group(); S.add(street);
const hcols = [0x7a3b2a, 0x3b3f44, 0x8a6a3a, 0x5a2a22, 0x6b5a4a, 0x2f3a3f];
for (let i = 0; i < 12; i++) { const hs = makeHouse(hcols[i % hcols.length], 4.5 + hash(i) * 2.5); hs.position.set(-18 + i * 3.1, 0, -6); street.add(hs); }
const canal = new THREE.Mesh(new THREE.BoxGeometry(60, 0.2, 7), new THREE.MeshStandardMaterial({color: 0x2c4a52, roughness: 0.15, metalness: 0.3})); canal.position.set(0, -0.6, 0); street.add(canal);
const quay = new THREE.Mesh(new THREE.BoxGeometry(60, 0.6, 3), new THREE.MeshStandardMaterial({color: 0x8a8278})); quay.position.set(0, -0.2, -3.5); street.add(quay);
// hero tulip, bulbs
const hero = makeTulip(true, 1); S.add(hero); const plain = makeTulip(false, 1); S.add(plain);
const field = new THREE.Group(); S.add(field); for (let i = 0; i < 60; i++) { const t = makeTulip(hash(i) > 0.85, 0.55 + hash(i + 1) * 0.15); t.position.set((i % 10) * 1.4 - 6.3, 0, Math.floor(i / 10) * 1.5 - 4); t.rotation.y = hash(i) * 6; field.add(t); }
const soil = new THREE.Mesh(new THREE.BoxGeometry(16, 2, 10), new THREE.MeshStandardMaterial({color: 0x4a3426, roughness: 1})); soil.position.y = -1; field.add(soil);
const fieldBulbs = []; for (let i = 0; i < 10; i++) { const b = makeBulb(); b.scale.setScalar(0.5); b.position.set(i * 1.4 - 6.3, -0.6, 4.6); field.add(b); fieldBulbs.push(b); }
// virus particles
const virus = new THREE.Group(); S.add(virus); for (let i = 0; i < 18; i++) { const v = new THREE.Mesh(new THREE.IcosahedronGeometry(0.12, 0), new THREE.MeshStandardMaterial({color: 0x9b59ff, emissive: 0x3a1a66})); virus.add(v); }
// bulbs multiplying
const bulbsA = [], bulbsB = []; for (let i = 0; i < 9; i++) { const a = makeBulb(); S.add(a); bulbsA.push(a); } for (let i = 0; i < 2; i++) { const b = makeBulb(); S.add(b); bulbsB.push(b); }
// balance scale
const scale = new THREE.Group(); S.add(scale); const brassM = new THREE.MeshStandardMaterial({color: 0xb8913f, metalness: 0.85, roughness: 0.3});
const post = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.3, 6, 12), brassM); post.position.y = 3; scale.add(post);
const beam = new THREE.Group(); beam.position.y = 6; scale.add(beam); beam.add(new THREE.Mesh(new THREE.BoxGeometry(10, 0.18, 0.18), brassM));
const pans = []; for (const s of [1, -1]) { const pg = new THREE.Group(); pg.position.x = s * 4.8; beam.add(pg); const pan = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.4, 0.2, 24), brassM); pan.position.y = -3.4; pg.add(pan);
  for (let k = 0; k < 3; k++) { const a = k * 2.1; const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 3.4, 4), brassM); ch.position.set(Math.cos(a) * 0.8, -1.7, Math.sin(a) * 0.8); ch.rotation.set(Math.sin(a) * 0.23, 0, -Math.cos(a) * 0.23); pg.add(ch); } pans.push(pg); }
const panBulb = makeBulb(); panBulb.position.y = -2.7; pans[0].add(panBulb); const panHouse = makeHouse(0x7a3b2a, 3); panHouse.scale.setScalar(0.55); panHouse.position.y = -3.3; pans[1].add(panHouse);
// chart
const chart = new THREE.Group(); S.add(chart); chart.scale.setScalar(0.62);
const axes = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-6, -4, 0), new THREE.Vector3(6, -4, 0), new THREE.Vector3(-6, -4, 0), new THREE.Vector3(-6, 6, 0)]), new THREE.LineBasicMaterial({color: 0x8a959c})); chart.add(axes);
const priceFn = x => { if (x < 0.62) return -3.6 + 0.6 * x + 9.5 * Math.pow(x / 0.62, 3); if (x < 0.7) return lerp(5.9, 5.6, (x - 0.62) / 0.08); return lerp(5.6, -3.3, ease((x - 0.7) / 0.3)); };
let chartLine = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({color: 0xffc42e})); chart.add(chartLine);
const chartDot = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), new THREE.MeshBasicMaterial({color: 0xffffff})); chart.add(chartDot);
function drawChart(p0, p1) { const pts = []; const n = 60; for (let i = 0; i <= n; i++) { const x = lerp(p0, p1, i / n); pts.push(new THREE.Vector3(-6 + 12 * x, priceFn(x), 0)); }
  chartLine.geometry.dispose(); chartLine.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, 0.09, 8); const last = pts[pts.length - 1]; chartDot.position.copy(last); return last; }
// papers
const papers = new THREE.Group(); S.add(papers); const paperM = new THREE.MeshStandardMaterial({color: 0xf1e6c8, side: 2, roughness: 0.9});
for (let i = 0; i < 24; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.2), paperM); papers.add(p); }
function paperFlight(t, mode, y0 = 3) { papers.children.forEach((p, i) => { const ph = (t * 0.25 + hash(i)) % 1;
  if (mode === 'trade') { const a = hash(i + 3) * Math.PI * 2; p.position.set(lerp(-5, 5, ph), y0 + Math.sin(ph * Math.PI) * 2.5 + hash(i) * 1.5, Math.sin(a) * 2); }
  else { p.position.set((hash(i) - .5) * 14, lerp(9, -3, ph), (hash(i + 2) - .5) * 6); }
  p.rotation.set(t * (0.7 + hash(i)) + i, t * 0.5 + i, i); }); }
// tavern
const tavern = new THREE.Group(); S.add(tavern); const wood = new THREE.MeshStandardMaterial({color: 0x5a3a22, roughness: 0.85});
{ const top = new THREE.Mesh(new THREE.BoxGeometry(8, 0.3, 4), wood); top.position.y = 1.5; tavern.add(top);
  for (const x of [-3.5, 3.5]) for (const z of [-1.6, 1.6]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.25, 1.5, 0.25), wood); leg.position.set(x, 0.75, z); tavern.add(leg); }
  const pewter = new THREE.MeshStandardMaterial({color: 0xa7a9ac, metalness: 0.8, roughness: 0.35});
  for (let i = 0; i < 4; i++) { const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.7, 16), pewter); mug.position.set(-2.4 + i * 1.6, 2.0, (i % 2 ? 0.8 : -0.6)); tavern.add(mug); }
  const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.6, 8), new THREE.MeshStandardMaterial({color: 0xf2ead8})); candle.position.set(0.2, 1.95, 0); tavern.add(candle);
  const fl = new THREE.Sprite(new THREE.SpriteMaterial({map: dotTex, color: 0xffb347, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending})); fl.scale.set(1.4, 1.4, 1); fl.position.set(0.2, 2.4, 0); tavern.add(fl);
  for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.3), paperM); p.rotation.x = -Math.PI / 2; p.rotation.z = i * 0.4 - 0.4; p.position.set(-1.2 + i * 1.3, 1.67, 0.2); tavern.add(p); } }
const warmTex = gradTex([[0, '#2a1a10'], [1, '#0d0805']]);
// auction room: empty chairs
const room = new THREE.Group(); S.add(room); for (let i = 0; i < 20; i++) { const ch = new THREE.Group(); const seat = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.12, 0.9), wood); seat.position.y = 0.9; ch.add(seat); const back = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.0, 0.1), wood); back.position.set(0, 1.4, -0.4); ch.add(back);
  for (const x of [-0.38, 0.38]) for (const z of [-0.38, 0.38]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.9, 0.08), wood); l.position.set(x, 0.45, z); ch.add(l); } ch.position.set((i % 5) * 1.8 - 3.6, 0, Math.floor(i / 5) * 2 - 3); room.add(ch); }
const floorM = new THREE.Mesh(new THREE.PlaneGeometry(20, 20).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({color: 0x3a2a1c})); room.add(floorM);
const lectern = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.2, 0.9), wood); lectern.position.set(0, 1.1, -6); room.add(lectern);
// archive shelves
const archive = new THREE.Group(); S.add(archive);
for (let sx = 0; sx < 3; sx++) { const shelf = new THREE.Group(); shelf.position.set(sx * 4 - 4, 0, -sx * 2); archive.add(shelf);
  for (let r = 0; r < 5; r++) { const board = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.1, 1), wood); board.position.y = r * 1.4; shelf.add(board);
    for (let b = 0; b < 9; b++) { const bk = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.9 + hash(sx * 50 + r * 9 + b) * 0.3, 0.8), new THREE.MeshStandardMaterial({color: [0x6b3a2a, 0x3a4a5a, 0x4a5a3a, 0x7a6a4a][(b + r) % 4]})); bk.position.set(-1.5 + b * 0.37, r * 1.4 + 0.55, 0); shelf.add(bk); } } }
// book 1841 + pamphlets
const book = new THREE.Group(); S.add(book);
{ const cover = new THREE.Mesh(new THREE.BoxGeometry(3, 4, 0.6), new THREE.MeshStandardMaterial({color: 0x4a1f1a, roughness: 0.7})); book.add(cover);
  const c = document.createElement('canvas'); c.width = 256; c.height = 340; const x = c.getContext('2d'); x.fillStyle = '#4a1f1a'; x.fillRect(0, 0, 256, 340); x.strokeStyle = '#c9a24a'; x.lineWidth = 6; x.strokeRect(14, 14, 228, 312);
  x.fillStyle = '#e0c070'; x.font = 'bold 30px serif'; x.textAlign = 'center'; x.fillText('POPULAR', 128, 120); x.fillText('DELUSIONS', 128, 160); x.font = 'bold 40px serif'; x.fillText('1841', 128, 250);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const face = new THREE.Mesh(new THREE.PlaneGeometry(3, 4), new THREE.MeshStandardMaterial({map: t})); face.position.z = 0.31; book.add(face); }
// legend vs reality bars
const bars = new THREE.Group(); S.add(bars); const legendBar = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1, 2.2), new THREE.MeshStandardMaterial({color: 0x8a8f94})); legendBar.geometry.translate(0, 0.5, 0); legendBar.position.x = -2; bars.add(legendBar);
const realBar = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1, 2.2), new THREE.MeshStandardMaterial({color: 0xffc42e})); realBar.geometry.translate(0, 0.5, 0); realBar.position.x = 2; bars.add(realBar);
const coins = new THREE.Group(); S.add(coins); for (let i = 0; i < 30; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.12, 24), new THREE.MeshStandardMaterial({color: 0xd4af37, metalness: 0.9, roughness: 0.25})); c.position.set((i % 3) * 1.1 - 1.1, Math.floor(i / 3) * 0.13, 0); coins.add(c); }

const ALL = [street, hero, plain, field, virus, scale, chart, papers, tavern, room, archive, book, bars, coins, ...bulbsA, ...bulbsB];
function env(mode) { worldReset(); ALL.forEach(o => o.visible = false); if (mode === 'land') landEnv(); else baseEnv(mode); }
const IST = llv(41, 29, 5), AMS = llv(52.4, 4.9, 5);
const pinI = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), new THREE.MeshBasicMaterial({color: 0xffc42e})); pinI.position.copy(IST); globePins.add(pinI);
const pinM = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), new THREE.MeshBasicMaterial({color: 0xffc42e})); pinM.position.copy(AMS); globePins.add(pinM);

const shots = [
  // 0 hook: balance scale bulb = house
  (u, D, t) => { env('xray'); scale.visible = true; beam.rotation.z = Math.sin(t * 1.3) * 0.04 * (1 - u); pans.forEach(p => p.rotation.z = -beam.rotation.z); orb(0, 3.0, 0, lerp(36, 33, u), 78, 8, 40);
    return {pins: u > 0.3 ? [{text: '1 BULB', pos: wpos(panBulb, [0, 0.8, 0])}, {text: '1 HOUSE', pos: wpos(panHouse, [0, 6, 0])}] : []}; },
  // 1 crash chart
  (u, D, t) => { env('xray'); chart.visible = true; drawChart(0.45, lerp(0.6, 1, sm(u))); look(0, 1, 20, 0, 1, 0, 40); return {tag: 'THEN THE CRASH'}; },
  // 2 globe Istanbul -> Amsterdam
  (u, D, t) => { env('space'); globe.visible = true; S.background = spaceTex; const p = llv(44, 16, 14); look(p.x, p.y, p.z, 0, 0, 0, 34); setArc(IST, AMS, ease(u * 1.3), 0.8);
    return {tag: 'FROM THE OTTOMAN EMPIRE', pins: [{text: 'ISTANBUL', pos: wpos(pinI)}, {text: 'HOLLAND', pos: wpos(pinM)}]}; },
  // 3 striped hero tulip
  (u, D, t) => { env('xray'); hero.visible = true; hero.position.set(0, -3, 0); hero.rotation.y = t * 0.4; look(0, 0.9, lerp(5.5, 4.6, u), 0, 0.5, 0, 38); return {tag: 'BROKEN TULIPS'}; },
  // 4 virus
  (u, D, t) => { env('xray'); hero.visible = true; hero.position.set(0, -3, 0); hero.rotation.y = t * 0.4; virus.visible = true;
    virus.children.forEach((v, i) => { const a = i / 18 * Math.PI * 2 + t * 0.5; const r = 1.4 + Math.sin(t + i) * 0.3; v.position.set(Math.cos(a) * r, 0.2 + Math.sin(i * 1.7 + t) * 0.8, Math.sin(a) * r); v.rotation.set(t, t * 1.3, 0); });
    look(0, 0.6, 6, 0, 0.2, 0, 40); return {tag: 'A VIRUS', pins: u > 0.4 ? [{text: 'TULIP BREAKING VIRUS', pos: virus.children[3].position.clone()}] : []}; },
  // 5 plain bulbs multiply vs striped stays few
  (u, D, t) => { env('xray'); const n = Math.min(9, 1 + Math.floor(u * 10)); bulbsA.forEach((b, i) => { b.visible = i < n; b.position.set(-2.6 + (i % 3) * 0.95, -1 + Math.floor(i / 3) * 1.25, 0); b.scale.setScalar(0.8); });
    bulbsB.forEach((b, i) => { b.visible = i < (u > 0.7 ? 2 : 1); b.position.set(1.4 + i * 0.9, -1, 0); b.scale.setScalar(0.55); });
    look(-0.4, 0.5, 15, -0.4, 0.3, 0, 40); return {pins: [{text: 'PLAIN', pos: new THREE.Vector3(-1.8, 3.0, 0)}, {text: 'STRIPED', pos: new THREE.Vector3(2.0, 0.0, 0)}]}; },
  // 6 field with bulbs underground, papers traded
  (u, D, t) => { env('land'); field.visible = true; papers.visible = true; paperFlight(t, 'trade', 4); orb(0, 0, 0, 18, 80 + u * 20, 18, 40); return {tag: 'PAPER CONTRACTS', pins: [{text: 'BULBS STILL IN THE GROUND', pos: fieldBulbs[6].getWorldPosition(new THREE.Vector3())}]}; },
  // 7 tavern
  (u, D, t) => { env('xray'); S.background = warmTex; grid.visible = false; tavern.visible = true; hemi.intensity = 0.5; orb(0, 1.6, 0, lerp(9, 7.5, u), 70 + u * 15, 28, 40); return {tag: 'THE TAVERN TRADE'}; },
  // 8 12x chart
  (u, D, t) => { env('xray'); chart.visible = true; drawChart(0, lerp(0.05, 0.62, sm(u))); look(0, 1, 20, 0, 1, 0, 40); return {stat: u > 0.3 ? {big: '12×', sub: 'IN ABOUT TWO MONTHS', t0: 0.3 * D, tt: t} : null}; },
  // 9 5000 guilders = house
  (u, D, t) => { env('land'); street.visible = true; coins.visible = true; coins.position.set(4, 0, 2); coins.children.forEach((c, i) => c.visible = i < Math.floor(30 * sm(u * 1.5))); orb(2, 2, 0, 16, 70, 10, 40);
    return {stat: u > 0.3 ? {big: '5,000', sub: 'GUILDERS · A NICE HOUSE', t0: 0.3 * D, tt: t} : null}; },
  // 10 empty Haarlem auction
  (u, D, t) => { env('xray'); S.background = warmTex; grid.visible = false; room.visible = true; hemi.intensity = 0.6; orb(0, 1, -2, lerp(14, 12, u), 100, 22, 40); return {tag: 'FEBRUARY 1637 · HAARLEM'}; },
  // 11 crash + papers falling
  (u, D, t) => { env('xray'); chart.visible = true; papers.visible = true; paperFlight(t, 'fall'); drawChart(0.62, lerp(0.7, 1, sm(u))); look(0, 1, 20, 0, 1, 0, 40); return {tag: 'NOBODY PAID'}; },
  // 12 twist: pamphlets falling over street
  (u, D, t) => { env('land'); street.visible = true; papers.visible = true; paperFlight(t, 'fall'); orb(0, 4, 0, 24, 95, 12, 40); return {tag: 'THE TWIST'}; },
  // 13 archives
  (u, D, t) => { env('xray'); S.background = warmTex; grid.visible = false; archive.visible = true; orb(0, 3, -1, lerp(16, 13, u), 70, 10, 40); return {tag: 'THE DUTCH ARCHIVES', pins: u > 0.4 ? [{text: 'NO BANKRUPTCIES FOUND', pos: new THREE.Vector3(0, 6.5, -2)}] : []}; },
  // 14 1841 book + pamphlets
  (u, D, t) => { env('xray'); book.visible = true; papers.visible = true; paperFlight(t, 'fall'); book.rotation.y = -0.4 + u * 0.5; look(0, 0, 10, 0, 0, 0, 40); return {tag: 'WHERE THE MYTH CAME FROM'}; },
  // 15 legend vs reality
  (u, D, t) => { env('xray'); bars.visible = true; legendBar.scale.y = 7 * ease(u * 2); realBar.scale.y = 1.6 * ease((u - 0.3) * 2); orb(0, 3.5, 0, 24, 90, 10, 40);
    return {pins: [{text: 'THE LEGEND', pos: new THREE.Vector3(-2, legendBar.scale.y + 0.3, 0)}, {text: 'WHAT HAPPENED', pos: new THREE.Vector3(2, realBar.scale.y + 0.3, 0)}]}; },
  // 16 outro: tulip field by canal houses
  (u, D, t) => { env('land'); field.visible = true; street.visible = true; street.position.z = -10; orb(0, 1, 0, 16, 60 + u * 20, 14, 40); return {}; },
];
function resetScene(t) { street.position.z = 0; }
