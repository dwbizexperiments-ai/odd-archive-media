// ===================== KIT BASE =====================
// Everything lives under K to avoid clashing with scene files. Units are metres, real-world scale.
const K = {};
K.TAU = Math.PI * 2;
K.V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
// ---------- noise ----------
K.h2 = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
K.noise = (x, z) => { const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi; const u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
  const a = K.h2(xi, zi), b = K.h2(xi + 1, zi), c = K.h2(xi, zi + 1), d = K.h2(xi + 1, zi + 1); return lerp(lerp(a, b, u), lerp(c, d, u), v); };
K.fbm = (x, z, oct = 4) => { let s = 0, a = 0.5, f = 1; for (let i = 0; i < oct; i++) { s += a * K.noise(x * f, z * f); f *= 2.03; a *= 0.5; } return s; };
K.rnd = seed => { let s = seed * 9301 + 49297; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; };
// ---------- palette & materials ----------
K.C = { concrete: 0xb9b4aa, concreteDark: 0x8c877e, asphalt: 0x3a3b3e, steel: 0x8d949b, steelDark: 0x4b5157, rust: 0x8a4a2a, white: 0xf0efea, offwhite: 0xe2ddd2,
  red: 0xb8352a, navy: 0x1f2f4a, yellow: 0xf2b62a, orange: 0xe0712a, green: 0x3f7a3a, grass: 0x6b8f45, dirt: 0x7a6248, sand: 0xd8c49a, water: 0x2a6a8a, glass: 0x7fa8c4,
  brick: 0x8a4a36, wood: 0x7a5a3a, black: 0x16181b, rubber: 0x1c1c1e, copper: 0xb8733a, gold: 0xd4af37, signal: 0xffc42e };
K._mats = {};
K.mat = (c, o = {}) => { const key = c + JSON.stringify(o); if (!o.unique && K._mats[key]) return K._mats[key]; const m = new THREE.MeshStandardMaterial(Object.assign({color: c, roughness: 0.8, metalness: 0}, o)); delete m.unique; if (!o.unique) K._mats[key] = m; return m; };
K.metal = (c, r = 0.35) => K.mat(c, {metalness: 0.75, roughness: r});
K.glow = (c, i = 1) => K.mat(c, {emissive: c, emissiveIntensity: i});
K.basic = (c, o = {}) => new THREE.MeshBasicMaterial(Object.assign({color: c}, o));
// ---------- canvas textures ----------
K.canvas = (w, h, draw, rep = [1, 1], srgb = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.anisotropy = 4; return t; };
K.speckle = (x, w, h, n, a0, a1, col = '0,0,0', sz = 3, seed = 1) => { const r = K.rnd(seed); for (let i = 0; i < n; i++) { x.fillStyle = `rgba(${col},${a0 + r() * (a1 - a0)})`; x.fillRect(r() * w, r() * h, sz * (0.5 + r()), sz * (0.5 + r())); } };
K.T = {};
K.T.concrete = (rep = [4, 4]) => K.canvas(256, 256, (x, w, h) => { x.fillStyle = '#b9b4aa'; x.fillRect(0, 0, w, h); K.speckle(x, w, h, 2500, 0.02, 0.08, '0,0,0', 3, 2); K.speckle(x, w, h, 800, 0.03, 0.08, '255,255,255', 3, 3);
  x.strokeStyle = 'rgba(0,0,0,0.12)'; x.lineWidth = 2; x.strokeRect(0, 0, w, h); }, rep);
K.T.asphalt = (rep = [1, 1]) => K.canvas(256, 256, (x, w, h) => { x.fillStyle = '#3a3b3e'; x.fillRect(0, 0, w, h); K.speckle(x, w, h, 4000, 0.03, 0.12, '255,255,255', 2, 4); K.speckle(x, w, h, 1500, 0.05, 0.15, '0,0,0', 3, 5); }, rep);
// road: lanes per direction, width metres; markings drawn along v (length) axis
K.T.road = (lanes = 2, rep = 20, style = 'us') => K.canvas(256, 256, (x, w, h) => { x.fillStyle = '#38393c'; x.fillRect(0, 0, w, h); K.speckle(x, w, h, 3000, 0.03, 0.1, '255,255,255', 2, 6);
  const n = lanes * 2, lw = w / n; x.fillStyle = '#f2f2ee'; x.fillRect(4, 0, 5, h); x.fillRect(w - 9, 0, 5, h);
  x.fillStyle = style === 'us' ? '#f2c230' : '#f2f2ee'; x.fillRect(w / 2 - 7, 0, 5, h); x.fillRect(w / 2 + 2, 0, 5, h);
  x.fillStyle = '#f2f2ee'; for (let k = 1; k < n; k++) { if (k === lanes) continue; for (let y = 0; y < h; y += 64) x.fillRect(k * lw - 2, y, 4, 32); } }, [1, rep]);
K.T.brick = (rep = [4, 4], col = '#8a4a36') => K.canvas(256, 256, (x, w, h) => { x.fillStyle = '#9a9086'; x.fillRect(0, 0, w, h); const r = K.rnd(7);
  for (let row = 0; row < 16; row++) for (let k = -1; k < 9; k++) { const sh = (row % 2) * 16; x.fillStyle = col; x.globalAlpha = 0.8 + r() * 0.2; x.fillRect(k * 32 + sh + 1, row * 16 + 1, 30, 14); } x.globalAlpha = 1; K.speckle(x, w, h, 900, 0.03, 0.1, '0,0,0', 3, 8); }, rep);
K.T.planks = (rep = [2, 2], col = '#7a5a3a') => K.canvas(256, 256, (x, w, h) => { const r = K.rnd(9); for (let i = 0; i < 8; i++) { x.fillStyle = col; x.globalAlpha = 0.75 + r() * 0.25; x.fillRect(0, i * 32, w, 31); } x.globalAlpha = 1;
  x.strokeStyle = 'rgba(0,0,0,0.25)'; for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(0, i * 32); x.lineTo(w, i * 32); x.stroke(); } K.speckle(x, w, h, 600, 0.03, 0.1, '0,0,0', 4, 10); }, rep);
K.T.corrugated = (rep = [4, 1], col = '#8d949b') => K.canvas(128, 128, (x, w, h) => { for (let i = 0; i < w; i++) { const v = 0.75 + 0.25 * Math.sin(i / w * Math.PI * 16); x.fillStyle = col; x.fillRect(i, 0, 1, h); x.fillStyle = `rgba(0,0,0,${0.3 * (1 - v)})`; x.fillRect(i, 0, 1, h); } K.speckle(x, w, h, 200, 0.02, 0.08, '80,40,20', 3, 11); }, rep);
K.T.grass = (rep = [40, 40]) => K.canvas(256, 256, (x, w, h) => { x.fillStyle = '#6b8f45'; x.fillRect(0, 0, w, h); K.speckle(x, w, h, 5000, 0.04, 0.14, '20,40,10', 3, 12); K.speckle(x, w, h, 2000, 0.04, 0.12, '200,220,120', 2, 13); }, rep);
K.T.sand = (rep = [40, 40]) => K.canvas(256, 256, (x, w, h) => { x.fillStyle = '#d8c49a'; x.fillRect(0, 0, w, h); K.speckle(x, w, h, 5000, 0.03, 0.1, '120,90,50', 2, 14); }, rep);
K.T.dirt = (rep = [20, 20]) => K.canvas(256, 256, (x, w, h) => { x.fillStyle = '#7a6248'; x.fillRect(0, 0, w, h); K.speckle(x, w, h, 5000, 0.04, 0.14, '40,30,20', 3, 15); K.speckle(x, w, h, 1500, 0.04, 0.1, '200,180,150', 3, 16); }, rep);
K.T.ballast = (rep = [1, 30]) => K.canvas(256, 256, (x, w, h) => { x.fillStyle = '#8a857c'; x.fillRect(0, 0, w, h); K.speckle(x, w, h, 6000, 0.05, 0.2, '40,40,40', 3, 17); K.speckle(x, w, h, 2000, 0.05, 0.2, '230,230,220', 3, 18);
  x.fillStyle = '#5a4634'; for (let y = 8; y < h; y += 32) x.fillRect(w * 0.14, y, w * 0.72, 14); }, rep);
K.T.runway = (rep = 1) => K.canvas(256, 2048, (x, w, h) => { x.fillStyle = '#404144'; x.fillRect(0, 0, w, h); K.speckle(x, w, h, 20000, 0.03, 0.1, '255,255,255', 2, 19); x.fillStyle = '#f2f2ee';
  x.fillRect(6, 0, 4, h); x.fillRect(w - 10, 0, 4, h); for (let y = 140; y < h - 140; y += 90) x.fillRect(w / 2 - 2, y, 4, 50);
  for (const y0 of [10, h - 110]) for (let k = 0; k < 8; k++) x.fillRect(20 + k * 28, y0, 14, 100);
  for (const y0 of [300, h - 360]) { x.fillRect(40, y0, 50, 60); x.fillRect(w - 90, y0, 50, 60); } }, [1, rep]);
// windows: modern curtain wall / office grid / residential / historic
K.T.windows = (cols, rows, o = {}) => { const base = o.base || '#9aa4ae', frame = o.frame || '#5a646e', lit = o.lit ?? 0.35, style = o.style || 'office', seed = o.seed || 1;
  return K.canvas(Math.min(1024, 32 * cols), Math.min(2048, 40 * rows), (x, w, h) => { const cw = w / cols, rh = h / rows, r = K.rnd(seed); x.fillStyle = base; x.fillRect(0, 0, w, h);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const on = r() < lit; const gx = i * cw, gy = j * rh;
      if (style === 'curtain') { x.fillStyle = on ? '#d8e4ea' : (r() < 0.5 ? '#5d7a90' : '#6f8ca2'); x.fillRect(gx + 1, gy + 1, cw - 2, rh - 2); }
      else if (style === 'office') { x.fillStyle = frame; x.fillRect(gx, gy, cw, rh * 0.22); x.fillStyle = on ? '#f4e6b8' : '#3b4a58'; x.fillRect(gx + cw * 0.06, gy + rh * 0.25, cw * 0.88, rh * 0.68); }
      else { x.fillStyle = frame; x.fillRect(gx + cw * 0.2, gy + rh * 0.15, cw * 0.6, rh * 0.68); x.fillStyle = on ? '#ffd27a' : '#2a323a'; x.fillRect(gx + cw * 0.26, gy + rh * 0.2, cw * 0.48, rh * 0.58);
        x.fillStyle = frame; x.fillRect(gx + cw * 0.48, gy + rh * 0.2, cw * 0.04, rh * 0.58); } }
    K.speckle(x, w, h, w * h / 60, 0.02, 0.06, '0,0,0', 3, seed + 3); }, [1, 1]); };
K.T.text = (text, o = {}) => K.canvas(o.w || 512, o.h || 128, (x, w, h) => { x.fillStyle = o.bg || '#1f1a14'; x.fillRect(0, 0, w, h); if (o.border !== false) { x.strokeStyle = o.fg || '#e8d29a'; x.lineWidth = 6; x.strokeRect(8, 8, w - 16, h - 16); }
  x.fillStyle = o.fg || '#e8d29a'; x.font = o.font || 'bold 64px InterX, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, w / 2, h / 2 + 3); });
K.sign = (text, w, h, o = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({map: K.T.text(text, Object.assign({w: Math.round(512 * Math.max(1, w / h / 4)), h: 128}, o)), roughness: 0.7, side: o.double ? 2 : 0}));
// ---------- sky / lighting presets ----------
K.skyTex = stops => gradTex(stops);
K.ENV = {
  day: {sky: [[0, '#2f6fae'], [0.42, '#7fb3dc'], [0.6, '#cfe3ef'], [1, '#e6eef2']], fog: [0xcfe0ea, 250, 2200], hemi: [0xdfefff, 0x5a6a48, 1.15], sun: [0xfff6e6, 2.8, [80, 120, 60]], rim: [0x9fc7ff, 0.5]},
  golden: {sky: [[0, '#2a4a7a'], [0.4, '#d8905a'], [0.58, '#f2c27a'], [1, '#f6dcb0']], fog: [0xf0c894, 200, 1800], hemi: [0xffd9a8, 0x4a3a30, 1.0], sun: [0xffb870, 3.0, [-120, 40, 60]], rim: [0xff9a6a, 0.8]},
  dusk: {sky: [[0, '#14203e'], [0.45, '#6a4a7a'], [0.58, '#e0864a'], [1, '#f2c27a']], fog: [0x8a6a7a, 150, 1500], hemi: [0x8a9ac8, 0x2a2030, 0.7], sun: [0xff8a5a, 1.6, [-150, 20, 40]], rim: [0x6a8aff, 0.6]},
  night: {sky: [[0, '#04081a'], [0.5, '#0f1d3d'], [0.62, '#1d2b4e'], [1, '#0a1226']], fog: [0x0f1d3d, 120, 1200], hemi: [0x4a5a8a, 0x0a0a12, 0.45], sun: [0x9ab0ff, 0.35, [-60, 120, -80]], rim: [0x6a8aff, 0.3], stars: true},
  overcast: {sky: [[0, '#7a8590'], [0.55, '#a8b0b8'], [1, '#c8ccd0']], fog: [0xb8bec4, 150, 1400], hemi: [0xd8dde2, 0x5a5a52, 1.25], sun: [0xffffff, 1.0, [40, 120, 40]], rim: [0xc8d0d8, 0.3]},
  storm: {sky: [[0, '#2a3038'], [0.5, '#4a525c'], [1, '#6a7078']], fog: [0x4a525c, 80, 900], hemi: [0x8a929c, 0x2a2a2a, 0.9], sun: [0xc8d0e0, 0.8, [40, 120, 40]], rim: [0x8a9ab0, 0.4]},
  dawn: {sky: [[0, '#3a5a8a'], [0.45, '#c9a27a'], [0.6, '#e8d0b0'], [1, '#efe0c8']], fog: [0xe8d0b0, 150, 1600], hemi: [0xf2dcc0, 0x3a4a32, 1.0], sun: [0xffc890, 2.2, [150, 40, -40]], rim: [0xffb890, 0.6]},
  studio: {sky: [[0, '#2a2e33'], [1, '#121416']], fog: null, hemi: [0xf0f0f0, 0x303030, 1.1], sun: [0xffffff, 2.4, [60, 90, 70]], rim: [0x9fc7ff, 1.0]},
  xray: {sky: [[0, '#11181c'], [1, '#050708']], fog: null, hemi: [0xcfefff, 0x0a2a30, 0.9], sun: [0xffffff, 1.6, [20, 40, 15]], rim: [0x9fe7ff, 0.8], grid: true},
  blueprint: {sky: [[0, '#0c1f33'], [1, '#050c16']], fog: null, hemi: [0xcfefff, 0x0a2a30, 0.9], sun: [0xffffff, 1.6, [20, 40, 15]], rim: [0x9fe7ff, 0.8]},
  underwater: {sky: [[0, '#4fc3cc'], [0.3, '#178796'], [0.65, '#0b5662'], [1, '#03252c']], fogExp: [0x0f6672, 0.018], hemi: [0xcfefff, 0x0a2a30, 1.3], sun: [0xffffff, 1.4, [20, 40, 15]], rim: [0x9fe7ff, 0.6]},
  space: {sky: [[0, '#03040a'], [1, '#0a1022']], fog: null, hemi: [0x8090b0, 0x000000, 0.3], sun: [0xffffff, 3.0, [100, 20, 60]], rim: [0x4a6aff, 0.2], stars: true},
};
K._skyCache = {};
K.stars = (() => { const n = 1400, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = hash(i) * K.TAU, e = Math.asin(hash(i + 7) * 1.0); p[i * 3] = 1400 * Math.cos(e) * Math.cos(a); p[i * 3 + 1] = 1400 * Math.sin(e) - 100; p[i * 3 + 2] = 1400 * Math.cos(e) * Math.sin(a); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); const s = new THREE.Points(g, new THREE.PointsMaterial({map: dotTex, size: 3.2, sizeAttenuation: false, transparent: true, depthWrite: false, color: 0xdfe8ff, fog: false})); s.visible = false; S.add(s); return s; })();
K.env = (name, o = {}) => { const e = K.ENV[name]; baseEnv('xray'); grid.visible = !!e.grid; surfTop.visible = surfUnder.visible = snow.visible = shafts.visible = false;
  if (!K._skyCache[name]) K._skyCache[name] = K.skyTex(e.sky); S.background = K._skyCache[name];
  S.fog = e.fogExp ? new THREE.FogExp2(e.fogExp[0], o.fogDensity ?? e.fogExp[1]) : e.fog ? new THREE.Fog(e.fog[0], o.fogNear ?? e.fog[1], o.fogFar ?? e.fog[2]) : null;
  hemi.color.set(e.hemi[0]); hemi.groundColor.set(e.hemi[1]); hemi.intensity = e.hemi[2]; sun.color.set(e.sun[0]); sun.intensity = e.sun[1]; sun.position.set(...e.sun[2]); rim.color.set(e.rim[0]); rim.intensity = e.rim[1];
  K.stars.visible = !!e.stars; K.envName = name; cam.far = o.far || 5000; cam.updateProjectionMatrix(); return e; };
// ---------- ground & terrain ----------
K.plane = (w, d, mat, y = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat); m.rotation.x = -Math.PI / 2; m.position.y = y; return m; };
// heightFn(x,z) -> y ; returns mesh with vertex colors by height/slope
K.terrain = (size, seg, heightFn, colFn) => { const g = new THREE.PlaneGeometry(size, size, seg, seg); g.rotateX(-Math.PI / 2); const p = g.attributes.position, cols = new Float32Array(p.count * 3), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = heightFn(x, z); p.setY(i, y); c.set(colFn ? colFn(x, y, z) : 0x6b8f45); cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(cols, 3)); g.computeVertexNormals(); return new THREE.Mesh(g, new THREE.MeshStandardMaterial({vertexColors: true, roughness: 1, flatShading: true})); };
K.landCol = (x, y, z) => { const n = K.noise(x * 0.02, z * 0.02); if (y > 120) return 0xf2f2f2; if (y > 70) return n > 0.5 ? 0x8a8478 : 0x7a7468; if (y < 1.2) return 0xc8b88a; return n > 0.55 ? 0x5f8a3e : n > 0.3 ? 0x6b8f45 : 0x7a9a4e; };
// animated sea
K.sea = (size = 4000, seg = 160, col = 0x2a6a8a) => { const g = new THREE.PlaneGeometry(size, size, seg, seg); g.rotateX(-Math.PI / 2); const base = g.attributes.position.array.slice();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({color: col, roughness: 0.18, metalness: 0.25, flatShading: true})); m.userData = {base, amp: 1};
  m.userData.update = (t, amp = m.userData.amp) => { const p = g.attributes.position.array; for (let i = 0; i < p.length; i += 3) { const x = base[i], z = base[i + 2]; p[i + 1] = amp * (0.6 * Math.sin(x * 0.035 + t * 0.9) + 0.4 * Math.sin(z * 0.05 - t * 1.1) + 0.25 * Math.sin((x + z) * 0.11 + t * 1.7)); }
    g.attributes.position.needsUpdate = true; g.computeVertexNormals(); }; return m; };
// ---------- camera: auto-framing for the vertical frame ----------
K.fovH = fovV => 2 * Math.atan(Math.tan(fovV * Math.PI / 360) * W / H) * 180 / Math.PI;
K.box = obj => { const b = new THREE.Box3(); obj.updateMatrixWorld(true); const walk = o => { if (o.userData.noFit || !o.visible && o !== obj) return; if (o.isMesh || o.isLine || o.isPoints) { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    if (o.isInstancedMesh) { const bb = new THREE.Box3().setFromObject(o); b.union(bb); } else b.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)); } o.children.forEach(walk); }; walk(obj); return b; };
// frame target (Object3D | Box3 | {center,radius}) ; az/el degrees ; fill 0..1 of the narrow (horizontal) axis
K.fit = (target, az = 35, el = 18, fill = 0.8, fov = 38, o = {}) => { let c, r;
  if (target.isBox3) { c = target.getCenter(new THREE.Vector3()); r = target.getSize(new THREE.Vector3()).length() / 2; }
  else if (target.isObject3D) { const b = K.box(target); c = b.getCenter(new THREE.Vector3()); r = b.getSize(new THREE.Vector3()).length() / 2; }
  else { c = target.center.clone(); r = target.radius; }
  if (o.offset) c.add(new THREE.Vector3(...o.offset)); const half = Math.min(fov, K.fovH(fov)) * Math.PI / 360; const d = r / Math.sin(half) / fill * (o.distMul || 1);
  orb(c.x, c.y, c.z, d, az, el, fov); if (S.fog && S.fog.isFog && !o.keepFog) { S.fog.near = Math.max(S.fog.near, d * 0.7); S.fog.far = Math.max(S.fog.far, d * 3); } if (cam.far < d * 4) { cam.far = d * 4; cam.updateProjectionMatrix(); } return {c, r, d}; };
K.camPath = (pts, u, look) => { const cv = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))); const p = cv.getPoint(clamp(u)); cam.position.copy(p); cam.lookAt(...look); cam.updateProjectionMatrix(); };
// ---------- generic helpers ----------
K.box3 = (w, h, d, mat, x = 0, y = 0, z = 0, parent) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); if (parent) parent.add(m); return m; };
K.cyl = (rt, rb, h, mat, seg = 16, x = 0, y = 0, z = 0, parent) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat); m.position.set(x, y, z); if (parent) parent.add(m); return m; };
K.tube = (pts, r, mat, seg = 32, rad = 8, closed = false) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => p.isVector3 ? p : new THREE.Vector3(...p)), closed), seg, r, rad, closed), mat);
K.beam = (a, b, r, mat, rad = 6) => { const A = a.isVector3 ? a : new THREE.Vector3(...a), B = b.isVector3 ? b : new THREE.Vector3(...b); const len = A.distanceTo(B);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, rad), mat); m.position.copy(A).lerp(B, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); return m; };
K.boxBeam = (a, b, w, h, mat) => { const A = a.isVector3 ? a : new THREE.Vector3(...a), B = b.isVector3 ? b : new THREE.Vector3(...b); const len = A.distanceTo(B);
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, len, h), mat); m.position.copy(A).lerp(B, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); return m; };
K.line = (pts, col = 0x222222, op = 1) => new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts.map(p => p.isVector3 ? p : new THREE.Vector3(...p))), new THREE.LineBasicMaterial({color: col, transparent: op < 1, opacity: op}));
K.sag = (a, b, sag, n = 16) => { const pts = []; for (let i = 0; i <= n; i++) { const u = i / n; pts.push(new THREE.Vector3(lerp(a.x, b.x, u), lerp(a.y, b.y, u) - Math.sin(u * Math.PI) * sag, lerp(a.z, b.z, u))); } return pts; };
K.lathe = (prof, mat, seg = 32) => new THREE.Mesh(new THREE.LatheGeometry(prof.map(p => new THREE.Vector2(p[0], p[1])), seg), mat);
K.extrude = (pts2, depth, mat, bevel = 0) => { const s = new THREE.Shape(pts2.map(p => new THREE.Vector2(p[0], p[1]))); const g = new THREE.ExtrudeGeometry(s, {depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2}); g.translate(0, 0, -depth / 2); return new THREE.Mesh(g, mat); };
K.sprite = (col, size, op = 1, add = true) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({map: dotTex, color: col, transparent: true, opacity: op, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, fog: false})); s.scale.set(size, size, 1); return s; };
K.light = (col, size = 2) => K.sprite(col, size, 1, true);
// instancing: build InstancedMesh from list of {p:[x,y,z], r:rotY, s:scale|[sx,sy,sz]}
K.inst = (geo, mat, items) => { const im = new THREE.InstancedMesh(geo, mat, items.length); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3();
  items.forEach((it, i) => { e.set(it.rx || 0, it.r || 0, it.rz || 0); q.setFromEuler(e); const s = it.s ?? 1; sc.set(...(Array.isArray(s) ? s : [s, s, s])); m4.compose(new THREE.Vector3(...it.p), q, sc); im.setMatrixAt(i, m4); if (it.c !== undefined) im.setColorAt(i, new THREE.Color(it.c)); });
  im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; return im; };
// merge a group's static meshes by material into few meshes (big perf win for sets)
K.mergeStatic = group => { group.updateMatrixWorld(true); const byMat = new Map(); const inv = new THREE.Matrix4().copy(group.matrixWorld).invert(); const kill = [];
  group.traverse(o => { if (o.isMesh && !o.isInstancedMesh && !o.userData.keep && o.geometry.index !== undefined) { const g = o.geometry.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld)); const gg = g.index ? g.toNonIndexed() : g;
      ['uv2', 'color'].forEach(a => { if (gg.attributes[a]) gg.deleteAttribute(a); }); if (!gg.attributes.uv) gg.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(gg.attributes.position.count * 2), 2));
      const k = o.material.uuid; if (!byMat.has(k)) byMat.set(k, {m: o.material, gs: []}); byMat.get(k).gs.push(gg); kill.push(o); } });
  kill.forEach(o => o.parent.remove(o));
  byMat.forEach(({m, gs}) => { let total = 0; gs.forEach(g => total += g.attributes.position.count); const pos = new Float32Array(total * 3), nor = new Float32Array(total * 3), uv = new Float32Array(total * 2); let off = 0;
    gs.forEach(g => { pos.set(g.attributes.position.array, off * 3); nor.set(g.attributes.normal.array, off * 3); uv.set(g.attributes.uv.array, off * 2); off += g.attributes.position.count; });
    const mg = new THREE.BufferGeometry(); mg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); mg.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); mg.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); group.add(new THREE.Mesh(mg, m)); });
  return group; };
// x-ray / ghost a group: returns restore fn. parts with userData.inner stay solid & glow
K.xray = (group, amt = 1, col = 0x6fd3ff) => { group.traverse(o => { if (!o.isMesh) return; if (!o.userData._m) o.userData._m = o.material;
  if (amt <= 0) { o.material = o.userData._m; if (o.userData.edge) o.userData.edge.visible = false; return; }
  if (o.userData.inner) { o.material = o.userData._m; return; }
  if (!o.userData._x) o.userData._x = new THREE.MeshBasicMaterial({color: col, transparent: true, opacity: 0.08, depthWrite: false, side: 2}); o.userData._x.opacity = 0.1 * amt; o.material = o.userData._x;
  if (!o.userData.edge && o.geometry.attributes.position.count < 5000) { o.userData.edge = new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 30), new THREE.LineBasicMaterial({color: col, transparent: true, opacity: 0.5})); o.add(o.userData.edge); }
  if (o.userData.edge) { o.userData.edge.visible = true; o.userData.edge.material.opacity = 0.55 * amt; } }); };
// cutaway with clipping plane on everything in a group (normal points to the removed side's opposite)
K.cut = (group, plane) => { group.traverse(o => { if (o.isMesh) { if (!o.userData._mc) { o.userData._mc = o.material.clone(); o.userData._mc.side = 2; } o.material = plane ? o.userData._mc : (o.userData._m || o.material); if (plane) o.material.clippingPlanes = [plane]; } }); };
// shadows (moderate cost); call once per shot if wanted
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; sun.castShadow = false; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -0.0005;
K.shadows = (on, center = K.V(), span = 60) => { sun.castShadow = on; if (!on) return; const sc = sun.shadow.camera; sc.left = sc.bottom = -span; sc.right = sc.top = span; sc.near = 1; sc.far = span * 8; sc.updateProjectionMatrix();
  const dir = sun.position.clone().normalize(); sun.target.position.copy(center); sun.position.copy(center).add(dir.multiplyScalar(span * 3)); S.add(sun.target); };
K.castAll = (group, cast = true, recv = true) => { group.traverse(o => { if (o.isMesh) { o.castShadow = cast; o.receiveShadow = recv; } }); return group; };
// registry of things that animate: K.tickers.push(t => ...)
K.tickers = []; (window.preHooks = window.preHooks || []).push(t => K.tickers.forEach(f => f(t)));
