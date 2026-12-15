const TITLE = {top: 'HOW IT WORKS', big: 'How Subs Dive'};
// ---------- submarine ----------
const L = 8; // half length
const prof = [];
// profile in (r, y) with y along length, bow at +L
for (let i = 0; i <= 40; i++) { const y = -L + 2 * L * i / 40; let r;
  if (y > L - 2.2) { const u = (y - (L - 2.2)) / 2.2; r = Math.sqrt(1 - u * u); }
  else if (y < -L + 4.5) { const u = (y - (-L)) / 4.5; r = 0.12 + 0.88 * Math.pow(Math.sin(u * Math.PI / 2), 0.85); }
  else r = 1; prof.push(new THREE.Vector2(Math.max(0.001, r), y)); }
prof.push(new THREE.Vector2(0.001, L));
function lathe(scale, mat) { const g = new THREE.LatheGeometry(prof.map(v => new THREE.Vector2(v.x * scale, v.y * (scale > .9 ? 1 : .86))), 64); g.rotateZ(-Math.PI / 2); return new THREE.Mesh(g, mat); }
const hullMat = new THREE.MeshStandardMaterial({color: 0x2a3136, roughness: 0.55, metalness: 0.35, transparent: true, opacity: 1});
const sub = new THREE.Group(); S.add(sub);
const outer = lathe(1, hullMat); sub.add(outer);
const edgeMat = new THREE.LineBasicMaterial({color: 0x8fe9ff, transparent: true, opacity: 0});
const outerEdges = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.LatheGeometry(prof, 24).rotateZ(-Math.PI / 2)), edgeMat); outerEdges.scale.set(1.002, 1.002, 1.002); sub.add(outerEdges);
// sail
const sailShape = new THREE.Shape(); sailShape.moveTo(-1.3, 0); sailShape.lineTo(1.0, 0); sailShape.quadraticCurveTo(1.6, 0, 1.6, 0.6); sailShape.lineTo(1.5, 1.9); sailShape.lineTo(-1.1, 1.9); sailShape.quadraticCurveTo(-1.6, 1.9, -1.5, 1.0); sailShape.lineTo(-1.3, 0);
const sailGeo = new THREE.ExtrudeGeometry(sailShape, {depth: 0.55, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 4}); sailGeo.translate(0, 0, -0.275);
const sail = new THREE.Mesh(sailGeo, hullMat); sail.position.set(2.6, 0.75, 0); sub.add(sail);
const sailEdges = new THREE.LineSegments(new THREE.EdgesGeometry(sailGeo, 30), edgeMat); sailEdges.position.copy(sail.position); sub.add(sailEdges);
const planeGeo = new THREE.BoxGeometry(0.9, 0.08, 1.5); planeGeo.translate(0, 0, 0.75);
function wingPair(x, y, w) { const g = new THREE.Group(); g.position.set(x, y, 0); const a = new THREE.Mesh(planeGeo, hullMat), b = new THREE.Mesh(planeGeo, hullMat);
  a.position.z = w; b.position.z = -w; b.rotation.y = Math.PI; const pa = new THREE.Group(); pa.add(a); const pb = new THREE.Group(); pb.add(b); g.add(pa, pb); g.userData = {pa, pb}; return g; }
const sailPlanes = wingPair(3.1, 1.85, 0.25); sub.add(sailPlanes);
const sternPlanes = wingPair(-6.9, 0, 0.3); sub.add(sternPlanes);
const rudder = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.6, 0.08), hullMat); rudder.position.set(-6.9, 0, 0); sub.add(rudder);
const prop = new THREE.Group(); prop.position.set(-8.05, 0, 0); sub.add(prop);
for (let i = 0; i < 7; i++) { const bl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.55, 0.2), new THREE.MeshStandardMaterial({color: 0x8a7a55, metalness: 0.8, roughness: 0.3})); bl.position.y = 0.3; const p = new THREE.Group(); p.rotation.x = i * Math.PI * 2 / 7; bl.rotation.y = 0.5; p.add(bl); prop.add(p); }
// x-ray internals
const xr = new THREE.Group(); sub.add(xr);
const innerMat = new THREE.MeshStandardMaterial({color: 0x6b7c86, roughness: 0.6, metalness: 0.2, transparent: true, opacity: 0.55});
const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 9.2, 48, 1, false).rotateZ(Math.PI / 2), innerMat); inner.position.x = 0.3; xr.add(inner);
const innerEnds = [4.9, -4.3].map(x => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.72, 32, 16), innerMat); m.position.x = x; m.scale.x = 0.35; xr.add(m); return m; });
// ballast tanks: shells between hulls, bow (x 5..7) and stern (x -6..-4.4)
const tanks = [];
function tank(x0, x1, rIn, rOut) {
  const len = x1 - x0, cx = (x0 + x1) / 2; const g = new THREE.Group(); g.position.x = cx;
  const shell = new THREE.Mesh(new THREE.CylinderGeometry(rOut * 0.98, rOut * 0.98, len, 48, 1, true).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({color: 0xbff6ff, transparent: true, opacity: 0.22, side: 2, depthWrite: false}));
  const clipW = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), clipA = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const water = new THREE.Mesh(new THREE.CylinderGeometry(rOut * 0.95, rOut * 0.95, len * 0.96, 48).rotateZ(Math.PI / 2), new THREE.MeshStandardMaterial({color: 0x1aa6e0, emissive: 0x0a5a80, transparent: true, opacity: 0.85, clippingPlanes: [clipW], roughness: 0.2}));
  const air = new THREE.Mesh(new THREE.CylinderGeometry(rOut * 0.95, rOut * 0.95, len * 0.96, 48).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({color: 0xeaffff, transparent: true, opacity: 0.32, clippingPlanes: [clipA], depthWrite: false}));
  const ring = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.CylinderGeometry(rOut, rOut, len, 24, 1, true).rotateZ(Math.PI / 2)), new THREE.LineBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.8}));
  g.add(shell, water, air, ring); xr.add(g);
  const vent = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.12, 16), new THREE.MeshStandardMaterial({color: 0xffc42e, emissive: 0x553300})); vent.position.set(0, rOut + 0.02, 0); g.add(vent);
  const ventTop = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.04, 16), new THREE.MeshStandardMaterial({color: 0xffc42e})); ventTop.position.set(0, rOut + 0.1, 0); g.add(ventTop);
  const t = {g, water, air, clipW, clipA, len, r: rOut, cx, vent: ventTop, level: 0}; tanks.push(t); return t;
}
const bowTank = tank(5.0, 6.9, 0.74, 0.97), sternTank = tank(-5.9, -4.3, 0.74, 0.97);
function setLevel(t, lv) { // lv 0..1 water fraction ; planes in world coords
  t.level = lv; const wp = new THREE.Vector3(); t.g.getWorldPosition(wp); const y = wp.y - t.r + 2 * t.r * lv;
  t.clipW.constant = y; t.clipA.constant = -y; t.water.visible = lv > 0.001; t.air.visible = lv < 0.999; }
// trim tanks
const trims = [];
for (const x of [3.6, -3.0]) { const g = new THREE.Group(); g.position.set(x, -0.45, 0);
  const box = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.9, 0.42, 0.9)), new THREE.LineBasicMaterial({color: 0xffffff}));
  const fill = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.4, 0.86), new THREE.MeshStandardMaterial({color: 0x1aa6e0, emissive: 0x0a5a80, transparent: true, opacity: 0.9}));
  fill.geometry.translate(0, 0.2, 0); fill.position.y = -0.2; g.add(box, fill); xr.add(g); trims.push(fill); }
const trimPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 6.6, 8).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({color: 0x9fe9ff})); trimPipe.position.set(0.3, -0.62, 0); xr.add(trimPipe);
// air flasks
const flasks = new THREE.Group(); xr.add(flasks); const flaskMat = new THREE.MeshStandardMaterial({color: 0xffc42e, emissive: 0x000000, roughness: 0.4, metalness: 0.4});
for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.9, 6, 12).rotateZ(Math.PI / 2), flaskMat); f.position.set(0.3 + (i % 2) * 1.2, 0.45, (i < 2 ? 0.3 : -0.3)); flasks.add(f); }
const airLineMat = new THREE.LineDashedMaterial({color: 0xffd76a, dashSize: 0.25, gapSize: 0.18, transparent: true, opacity: 0});
const airLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(5.95, 0.85, 0), new THREE.Vector3(5.95, 0.6, 0), new THREE.Vector3(0.9, 0.6, 0), new THREE.Vector3(-5.1, 0.6, 0), new THREE.Vector3(-5.1, 0.85, 0)]), airLineMat); airLine.computeLineDistances(); xr.add(airLine);
// arrows for flow
const arrowMat = new THREE.MeshBasicMaterial({color: 0x7fe3ff, transparent: true, opacity: 0.9});
const arrows = new THREE.Group(); xr.add(arrows);
for (const x of [5.4, 6.4, -5.5, -4.7]) { const a = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.32, 12), arrowMat); a.position.set(x, -1.4, 0); arrows.add(a); }

const wl = new THREE.Mesh(new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({color: 0x3fb8d8, transparent: true, opacity: 0.18, side: 2, depthWrite: false})); wl.position.y = 0.9; S.add(wl);
const wlLines = new THREE.GridHelper(60, 60, 0x5fd0ea, 0x2c7c90); wlLines.position.y = 0.9; wl.add(wlLines); wlLines.position.y = 0;
// ---------- grid floor for x-ray ----------

// ---------- Drebbel boat (blueprint) ----------
const boat = new THREE.Group(); S.add(boat);
{ const bp = []; for (let i = 0; i <= 20; i++) { const y = -3 + 6 * i / 20; const u = (y + 3) / 6; bp.push(new THREE.Vector2(0.001 + 1.0 * Math.sin(Math.PI * u), y)); }
  const g = new THREE.LatheGeometry(bp, 20); g.rotateZ(-Math.PI / 2); g.scale(1, 0.75, 1);
  boat.add(new THREE.LineSegments(new THREE.WireframeGeometry(g), new THREE.LineBasicMaterial({color: 0x8fd8ff, transparent: true, opacity: 0.55})));
  for (let i = 0; i < 6; i++) { const o = new THREE.Group(); o.position.set(-1.8 + i % 3 * 1.8, 0, i < 3 ? 0.7 : -0.7);
    const oar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 1.3), new THREE.MeshBasicMaterial({color: 0xffc42e})); oar.position.z = (i < 3 ? 1 : -1) * 0.65; o.rotation.x = (i < 3 ? 1 : -1) * 0.45; o.add(oar); boat.add(o); boat.userData['o' + i] = o; } }

// ---------- environment modes ----------
function env(mode) {
  const under = mode === 'under', above = mode === 'above', xray = mode === 'xray', bp = mode === 'bp';
  S.background = above ? skyTex : under ? underTex : xray ? xrayTex : bpTex;
  S.fog = above ? new THREE.Fog(0xd6e8f2, 30, 160) : under ? new THREE.FogExp2(0x0f6672, 0.022) : null;
  surfTop.visible = above; surfTop.material.opacity = 1; surfTop.material.depthWrite = true; surfUnder.visible = under; snow.visible = under; shafts.visible = under;
  grid.visible = xray; boat.visible = bp; sub.visible = !bp;
  hemi.intensity = under ? 1.3 : above ? 1.2 : 0.9; sun.intensity = under ? 1.4 : above ? 2.6 : 1.6;
  xr.visible = xray; hullMat.opacity = 1; edgeMat.opacity = 0; hullMat.depthWrite = true;
  bubbles.visible = false; bubbles.material.color.set(0xffffff);
}
function xrayAmt(a) { hullMat.opacity = lerp(1, 0.12, a); hullMat.depthWrite = a < 0.5; edgeMat.opacity = 0.35 * a; xr.visible = a > 0.02;
  [innerMat].forEach(m => m.opacity = 0.55 * a); }
function pose(x, y, z, pitch = 0, roll = 0, yaw = 0) { sub.position.set(x, y, z); sub.rotation.set(roll, yaw, pitch); sub.updateMatrixWorld(true); }
function planes(a) { sailPlanes.userData.pa.rotation.x = 0; [sailPlanes, sternPlanes].forEach(g => { g.userData.pa.rotation.z = a; g.userData.pb.rotation.z = a; }); }

// ---------- shots: each returns overlay info {tag, pins:[{text, pos}], stat} ----------
// camera: orbit around target; az measured from bow (+x) toward +z, el up, degrees
function _old_orb(tx, ty, tz, dist, az, el, fov = 38) { const A = az * Math.PI / 180, E = el * Math.PI / 180;
  look(tx + dist * Math.cos(E) * Math.cos(A), ty + dist * Math.sin(E), tz + dist * Math.cos(E) * Math.sin(A), tx, ty, tz, fov); }
const shots = [
  // 0 surfaced cruising (hook)
  (u, D, t) => { env('above'); waves(t); pose(u * 2.5, -0.55, 0, 0, Math.sin(t) * 0.02); planes(0);
    orb(u * 2.5 + 0.5, 0.3, 0, lerp(24, 21, u), lerp(32, 42, u), 9); return {}; },
  // 1 reveal two hulls
  (u, D, t) => { env('xray'); pose(0, 0, 0); xrayAmt(sm((u - 0.1) / 0.45)); for (const k of tanks) setLevel(k, 0); planes(0);
    orb(0.5, 0, 0, 27, lerp(50, 68, u), 18);
    return {tag: 'TWO HULLS', pins: u > 0.45 ? [{text: 'PRESSURE HULL', pos: wpos(inner, [-1.5, 0.72, 0])}, {text: 'BALLAST TANK', pos: wpos(bowTank.g, [0, 0.97, 0])}] : []}; },
  // 2 tanks full of air, floating at waterline
  (u, D, t) => { env('xray'); pose(0, 0.25 + Math.sin(t * 1.5) * 0.05, 0); xrayAmt(1); for (const k of tanks) setLevel(k, 0); planes(0); wl.visible = true;
    orb(0.3, 0.2, 0, 36, lerp(72, 80, u), 7); return {tag: 'SURFACED', pins: [{text: 'AIR', pos: wpos(bowTank.g, [0, 0.4, 0])}, {text: 'AIR', pos: wpos(sternTank.g, [0, 0.4, 0])}]}; },
  // 3 vents open (above, close on bow)
  (u, D, t) => { env('above'); waves(t, 0.6); pose(0, -0.55, 0); xr.visible = true; xrayAmt(0); xr.visible = true; inner.visible = false; innerEnds.forEach(m => m.visible = false); flasks.visible = false; trims.forEach(f => f.parent.visible = false); trimPipe.visible = false;
    for (const k of tanks) { k.vent.position.y = k.r + 0.1 + ease((u - 0.25) / 0.2) * 0.35; k.g.children.slice(0, 4).forEach(c => c.visible = false); }
    const vp = wpos(bowTank.g, [0, 1.1, 0]); const on = u > 0.3;
    bubbles.visible = on; bubbles.material.size = 0.22; emit(t, [{pos: vp, dir: new THREE.Vector3(0, 1, 0), spread: 0.35, speed: 5, life: 0.8, rate: 1.6, g: -4}, {pos: wpos(sternTank.g, [0, 1.1, 0]), dir: new THREE.Vector3(0, 1, 0), spread: 0.35, speed: 5, life: 0.8, rate: 1.6, g: -4}]);
    orb(4.5, 0.8, 0, lerp(13, 11, u), 48, 16, 40); return {tag: 'MAIN VENTS', pins: on ? [{text: 'VENT OPEN', pos: vp}] : []}; },
  // 4 flooding cutaway
  (u, D, t) => { env('xray'); pose(0, 0, 0); xrayAmt(1); for (const k of tanks) { k.vent.position.y = k.r + 0.45; setLevel(k, sm(u * 1.05)); } planes(0);
    arrows.visible = true; arrows.children.forEach((a, i) => { a.position.y = -1.6 + ((t * 0.8 + i * 0.25) % 1) * 0.7; a.rotation.z = 0; });
    bubbles.visible = true; bubbles.material.size = 0.12; emit(t, [{pos: wpos(bowTank.g, [0, 1.1, 0]), dir: new THREE.Vector3(0, 1, 0), spread: 0.2, speed: 2.5, life: 1.0, rate: 1.2}, {pos: wpos(sternTank.g, [0, 1.1, 0]), dir: new THREE.Vector3(0, 1, 0), spread: 0.2, speed: 2.5, life: 1.0, rate: 1.2}]);
    orb(5.4, 0, 0, lerp(13, 11.5, u), 78, 6, 40); return {tag: 'FLOODING', pins: [{text: 'AIR OUT', pos: wpos(bowTank.g, [0, 1.7, 0])}, {text: 'SEAWATER IN', pos: wpos(bowTank.g, [0, -1.2, 0])}]}; },
  // 5 slipping under (underwater view looking up)
  (u, D, t) => { env('under'); surfUnder.position.y = 8; waves(t, 0.8); const y = lerp(7.5, 2.5, sm(u)); pose(u * 3, y, 0, -0.06 * sm(u)); planes(-0.25);
    xr.visible = false; bubbles.visible = true; bubbles.material.size = 0.15; emit(t, [{pos: wpos(bowTank.g, [0, 1.1, 0]), dir: new THREE.Vector3(0, 1, 0), spread: 0.5, speed: 3, life: 1.2, rate: 0.9, cut: 8}, {pos: wpos(sternTank.g, [0, 1.1, 0]), dir: new THREE.Vector3(0, 1, 0), spread: 0.5, speed: 3, life: 1.2, rate: 0.9, cut: 8}]);
    snowDrift(t); shaftSway(t, 8); look(u * 3 + 12, -6, 22, u * 3, 4.5, 0, 42); return {}; },
  // 6 hover neutral
  (u, D, t) => { env('under'); surfUnder.position.y = 12; waves(t, 0.5); pose(0, Math.sin(t * 0.8) * 0.08, 0); planes(0); snowDrift(t); shaftSway(t, 12);
    orb(0, 1.5, 0, 27, lerp(40, 60, u), -6);
    return {stat: u > 0.35 ? {big: 'NEUTRAL', sub: 'BUOYANCY', t0: 0.35 * D, tt: t} : null}; },
  // 7 trim tanks
  (u, D, t) => { env('xray'); xrayAmt(1); for (const k of tanks) setLevel(k, 1); const s = Math.sin(u * Math.PI * 2);
    trims[0].scale.y = clamp(0.5 - 0.35 * s, 0.05, 1); trims[1].scale.y = clamp(0.5 + 0.35 * s, 0.05, 1); pose(0, 0, 0, -0.06 * s * (1 - u)); planes(0);
    orb(0.3, -0.2, 0, 34, 82, 10); return {tag: 'TRIM TANKS', pins: [{text: 'FORWARD', pos: wpos(trims[0], [0, 0.6, 0])}, {text: 'AFT', pos: wpos(trims[1], [0, 0.6, 0])}], level: -0.06 * s * (1 - u)}; },
  // 8 diving planes
  (u, D, t) => { env('under'); surfUnder.position.y = 14; waves(t, 0.4); const ang = -0.35 * sm(u * 2); planes(ang); const pit = -0.12 * sm((u - 0.3) / 0.5);
    pose(u * 4, -u * 1.2, 0, pit); prop.rotation.x = t * 6; snowDrift(t); shaftSway(t, 14);
    orb(u * 4 + 1, -u * 1.2 + 0.5, 0, 22, lerp(38, 48, u), 24, 38); return {tag: 'DIVING PLANES', pins: [{text: 'SAIL PLANES', pos: wpos(sailPlanes, [0, 0.1, 1.3])}, {text: 'STERN PLANES', pos: wpos(sternPlanes, [0, 0, 1.6])}]}; },
  // 9 high pressure air
  (u, D, t) => { env('xray'); xrayAmt(1); for (const k of tanks) { k.vent.position.y = k.r + 0.1; setLevel(k, lerp(1, 0.55, sm((u - 0.3) / 0.7))); } pose(0, 0, 0); planes(0);
    flaskMat.emissive.setRGB(0.6 * (0.5 + 0.5 * Math.sin(t * 6)), 0.4 * (0.5 + 0.5 * Math.sin(t * 6)), 0); airLineMat.opacity = sm(u * 3); airLineMat.dashOffset = -t * 2;
    orb(0.8, 0.2, 0, lerp(24, 21, u), 62, 28); return {tag: 'HIGH-PRESSURE AIR', pins: [{text: 'AIR FLASKS', pos: wpos(flasks, [0.6, 0.3, 0])}]}; },
  // 10 blowing water out
  (u, D, t) => { env('xray'); xrayAmt(1); for (const k of tanks) setLevel(k, lerp(0.55, 0.0, sm(u * 1.1))); pose(0, 0, 0); planes(0);
    flaskMat.emissive.setRGB(0.6, 0.4, 0); airLineMat.opacity = 1; airLineMat.dashOffset = -t * 3;
    arrows.visible = true; arrows.children.forEach((a, i) => { a.position.y = -1.3 - ((t * 0.8 + i * 0.25) % 1) * 0.7; a.rotation.z = Math.PI; });
    bubbles.visible = true; bubbles.material.color.set(0x56c8ff); bubbles.material.size = 0.12; emit(t, [{pos: wpos(bowTank.g, [0, -1.0, 0]), dir: new THREE.Vector3(0, -1, 0), spread: 0.5, speed: 2, life: 0.9, rate: 1.3}, {pos: wpos(sternTank.g, [0, -1.0, 0]), dir: new THREE.Vector3(0, -1, 0), spread: 0.5, speed: 2, life: 0.9, rate: 1.3}]);
    orb(5.6, -0.4, 0, lerp(13, 11.5, u), 76, -8, 40);
    return {stat: u > 0.25 ? {big: '3,000 PSI', sub: '≈200× AIR PRESSURE', t0: 0.25 * D, tt: t} : null, pins: [{text: 'WATER OUT', pos: wpos(bowTank.g, [0, -1.9, 0])}]}; },
  // 11 emergency blow breach
  (u, D, t) => { env('above'); waves(t, 0.8); surfTop.material.opacity = 0.72; surfTop.material.depthWrite = false; const e = ease(u * 1.15); const y = lerp(-5.5, 1.2, e) - Math.max(0, (u - 0.75) / 0.25) * 1.5;
    const pit = lerp(0.55, 0.25, sm((u - 0.5) / 0.5)); pose(2 + u * 2, y, 0, pit); planes(0);
    const breach = u > 0.28; bubbles.visible = breach; bubbles.material.size = 0.35; bubbles.material.color.set(0xffffff);
    const bowp = wpos(outer, [7.2, 0, 0]); emit(t, [{pos: new THREE.Vector3(bowp.x, 0.2, 0), dir: new THREE.Vector3(0.3, 1, 0), spread: 2.5, speed: 6, life: 0.9, rate: 1.1, g: -9}, {pos: new THREE.Vector3(bowp.x - 3, 0.2, 0), dir: new THREE.Vector3(-0.2, 1, 0.2), spread: 3, speed: 4.5, life: 0.9, rate: 1.4, g: -9}]);
    orb(4, 2.5, 0, 34, 68, 6, 40); return {tag: 'EMERGENCY BLOW'}; },
  // 12 Drebbel blueprint
  (u, D, t) => { env('bp'); boat.rotation.y = 0.5 + u * 0.6; for (let i = 0; i < 6; i++) boat.userData['o' + i].rotation.y = Math.sin(t * 3) * 0.35 * (i < 3 ? 1 : -1);
    look(0, 3.5, 13, 0, -0.3, 0, 40); return {tag: 'c. 1620 · RIVER THAMES'}; },
  // 13 outro
  (u, D, t) => { env('under'); surfUnder.position.y = 12; waves(t, 0.5); pose(-u * 3, -0.5, 0); prop.rotation.x = t * 6; planes(0); snowDrift(t); shaftSway(t, 12);
    orb(-u * 3, 0.5, 0, lerp(26, 32, u), lerp(140, 150, u), 4); return {}; },
];
function _old_snowDrift(t) { const p = snowGeo.attributes.position.array; for (let i = 0; i < NSNOW; i++) { p[i * 3] = snowBase[i * 3] + Math.sin(t * 0.3 + i) * 0.3 - t * 0.2; p[i * 3 + 1] = snowBase[i * 3 + 1] + Math.sin(t * 0.2 + i * 2) * 0.3; p[i * 3 + 2] = snowBase[i * 3 + 2]; } snowGeo.attributes.position.needsUpdate = true; }
function _old_shaftSway(t, top) { shafts.children.forEach((m, i) => { m.position.y = top - 20; m.rotation.z = (hash(i + 9) - .5) * 0.3 + Math.sin(t * 0.4 + i) * 0.04; m.material.opacity = (0.18 + 0.08 * Math.sin(t * 0.7 + i * 1.3)) * clamp((m.position.distanceTo(cam.position) - 14) / 12); m.lookAt(cam.position.x, m.position.y, cam.position.z); }); }


function resetScene(t) {
airLineMat.opacity = 0; flaskMat.emissive.setRGB(0, 0, 0); arrows.visible = false;
  for (const k of tanks) { k.vent.position.y = k.r + 0.1; k.g.children.forEach(c => c.visible = true); } trims.forEach(f => { f.scale.y = 0.5; f.parent.visible = true; }); wl.visible = false; inner.visible = true; innerEnds.forEach(m => m.visible = true); flasks.visible = true; trimPipe.visible = true; prop.rotation.x = t * 4;
}
