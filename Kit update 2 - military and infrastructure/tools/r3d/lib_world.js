// ---------- shared world models ----------
const texLoader = new THREE.TextureLoader();
const earthTex = texLoader.load('file:///root/channel/r3d/assets/earth.jpg'); earthTex.colorSpace = THREE.SRGBColorSpace;
const spaceTex = gradTex([[0, '#03040a'], [1, '#0a1022']]);
function llv(lat, lon, r) { const la = lat * Math.PI / 180, lo = lon * Math.PI / 180; return new THREE.Vector3(r * Math.cos(la) * Math.cos(lo), r * Math.sin(la), -r * Math.cos(la) * Math.sin(lo)); }
const globe = new THREE.Group(); S.add(globe);
const earth = new THREE.Mesh(new THREE.SphereGeometry(5, 64, 32), new THREE.MeshStandardMaterial({map: earthTex, roughness: 0.9})); globe.add(earth);
const atmo = new THREE.Mesh(new THREE.SphereGeometry(5.15, 48, 24), new THREE.MeshBasicMaterial({color: 0x6fb8ff, transparent: true, opacity: 0.12, side: THREE.BackSide})); globe.add(atmo);
// texture u=0 at lon -180; SphereGeometry u=0 at -x axis... align: rotate so llv matches texture
earth.rotation.y = 0;
function arcPts(a, b, h = 1.2, n = 64) { const pts = []; for (let i = 0; i <= n; i++) { const t = i / n; const v = new THREE.Vector3().copy(a).lerp(b, t).normalize(); const r = 5 + h * Math.sin(Math.PI * t); pts.push(v.multiplyScalar(r)); } return pts; }
const arcLine = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineDashedMaterial({color: 0xffc42e, dashSize: 0.25, gapSize: 0.15})); globe.add(arcLine);
function setArc(a, b, prog, h = 1.2) { const pts = arcPts(a, b, h); const k = Math.max(2, Math.round(pts.length * clamp(prog))); arcLine.geometry.setFromPoints(pts.slice(0, k)); arcLine.computeLineDistances(); arcLine.visible = prog > 0; return pts[k - 1]; }
const globePins = new THREE.Group(); globe.add(globePins);
// ---------- birds ----------
function makeStork(spear = true) {
  const g = new THREE.Group(); const white = new THREE.MeshStandardMaterial({color: 0xf2efe8, roughness: 0.7}), black = new THREE.MeshStandardMaterial({color: 0x15171a, roughness: 0.6}), orange = new THREE.MeshStandardMaterial({color: 0xd9431e, roughness: 0.5});
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), white); body.scale.set(1.35, 0.7, 0.65); g.add(body);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.9, 12), white); tail.rotation.z = Math.PI / 2; tail.position.set(-1.5, 0.05, 0); g.add(tail);
  const neckCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(0.9, 0.3, 0), new THREE.Vector3(1.35, 0.9, 0), new THREE.Vector3(1.45, 1.6, 0), new THREE.Vector3(1.6, 2.1, 0)]);
  const neck = new THREE.Mesh(new THREE.TubeGeometry(neckCurve, 20, 0.2, 10), white); g.add(neck);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), white); head.position.set(1.65, 2.2, 0); g.add(head);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.1, 1.2, 10), orange); beak.rotation.z = -Math.PI / 2 - 0.35; beak.position.set(2.25, 2.0, 0); g.add(beak);
  for (const z of [0.1, -0.1]) { const eye = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), black); eye.position.set(1.8, 2.28, z * 2.4); g.add(eye); }
  const legs = new THREE.Group(); g.add(legs);
  for (const z of [0.2, -0.2]) { const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.2, 8), orange); leg.position.set(0.1, -1.5, z); legs.add(leg); }
  const wings = []; for (const s of [1, -1]) { const w = new THREE.Group(); w.position.set(0.2, 0.3, s * 0.45); g.add(w);
    const shape = new THREE.Shape(); shape.moveTo(0.9, 0); shape.lineTo(-0.9, 0); shape.lineTo(-1.2, 2.8); shape.lineTo(0.2, 3.2); shape.lineTo(0.9, 0);
    const wg = new THREE.ShapeGeometry(shape); wg.rotateX(s * Math.PI / 2); const wm = new THREE.Mesh(wg, new THREE.MeshStandardMaterial({color: 0xf2efe8, side: 2})); w.add(wm);
    const tipS = new THREE.Shape(); tipS.moveTo(-0.95, 1.6); tipS.lineTo(-1.2, 2.8); tipS.lineTo(0.2, 3.2); tipS.lineTo(0.4, 1.6); const tg = new THREE.ShapeGeometry(tipS); tg.rotateX(s * Math.PI / 2); tg.translate(0, s * 0.002, 0);
    w.add(new THREE.Mesh(tg, new THREE.MeshStandardMaterial({color: 0x15171a, side: 2}))); wings.push({w, s}); }
  let sp = null; if (spear) { sp = new THREE.Group(); const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 3.6, 8), new THREE.MeshStandardMaterial({color: 0x6b4a2b, roughness: 0.8})); sp.add(shaft);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.35, 8), new THREE.MeshStandardMaterial({color: 0x8d8d8d, metalness: 0.8, roughness: 0.3})); tip.position.y = 1.95; sp.add(tip);
    sp.position.set(1.4, 1.35, 0); sp.rotation.z = -0.55; g.add(sp); }
  g.userData = {wings, legs, spear: sp, body};
  g.flap = (t, amp = 1) => { wings.forEach(({w, s}) => { w.scale.set(1, 1, 1); w.rotation.z = 0; w.position.y = 0.3; w.rotation.x = s * (-0.1 + Math.sin(t * 5) * 0.45 * amp); }); };
  g.fold = () => { wings.forEach(({w, s}) => { w.rotation.x = s * 1.42; w.rotation.z = 0.12; w.scale.set(1.05, 1, 0.42); w.position.y = 0.45; }); };
  return g;
}
function makeSmallBird(bodyCol, breastCol, tailCol) {
  const g = new THREE.Group(); const m = c => new THREE.MeshStandardMaterial({color: c, roughness: 0.7});
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 14), m(bodyCol)); body.scale.set(1.3, 0.95, 0.9); g.add(body);
  const breast = new THREE.Mesh(new THREE.SphereGeometry(0.44, 20, 14), m(breastCol)); breast.scale.set(0.95, 0.95, 0.95); breast.position.set(0.36, -0.04, 0); g.add(breast);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), m(bodyCol)); head.position.set(0.6, 0.38, 0); g.add(head);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.25, 8), m(0x222222)); beak.rotation.z = -Math.PI / 2; beak.position.set(0.95, 0.36, 0); g.add(beak);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.08, 0.3), m(tailCol)); tail.position.set(-0.85, 0.05, 0); tail.rotation.z = 0.25; g.add(tail);
  for (const z of [0.18, -0.18]) { const eye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), m(0x050505)); eye.position.set(0.78, 0.45, z); g.add(eye); }
  return g;
}
// ---------- land ----------
const groundGeo = new THREE.PlaneGeometry(400, 400, 80, 80); groundGeo.rotateX(-Math.PI / 2);
{ const p = groundGeo.attributes.position.array; for (let i = 0; i < p.length; i += 3) { const x = p[i], z = p[i + 2]; p[i + 1] = 0.8 * Math.sin(x * 0.05) * Math.cos(z * 0.06) + 0.4 * Math.sin(x * 0.13 + z * 0.09); } groundGeo.computeVertexNormals(); }
const ground = new THREE.Mesh(groundGeo, new THREE.MeshStandardMaterial({color: 0x5f8a3e, roughness: 1})); ground.position.y = -0.3; S.add(ground);
function makeTree(s = 1) { const g = new THREE.Group(); const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.15 * s, 0.22 * s, 1.6 * s, 8), new THREE.MeshStandardMaterial({color: 0x5a4030}));
  tr.position.y = 0.8 * s; g.add(tr); const c = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1 * s, 1), new THREE.MeshStandardMaterial({color: 0x3f6e33, flatShading: true, roughness: 1})); c.position.y = 2.2 * s; g.add(c); return g; }
const trees = new THREE.Group(); S.add(trees);
for (let i = 0; i < 70; i++) { const t = makeTree(0.8 + hash(i) * 0.9); const a = hash(i + 1) * Math.PI * 2, r = 18 + hash(i + 2) * 70; t.position.set(Math.cos(a) * r, -0.3, Math.sin(a) * r); trees.add(t); }
const dayTex = gradTex([[0, '#3f7fc0'], [0.5, '#9cc6e6'], [0.62, '#e6eef2'], [1, '#e6eef2']]);
function landEnv() { baseEnv('above'); surfTop.visible = false; S.background = dayTex; S.fog = new THREE.Fog(0xdde9f0, 40, 200); ground.visible = true; trees.visible = true; }
function worldReset() { ground.visible = false; trees.visible = false; globe.visible = false; arcLine.visible = false; }
