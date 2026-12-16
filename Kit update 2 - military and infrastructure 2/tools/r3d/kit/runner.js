// ===================== SPEC RUNNER =====================
// Turns window.SPEC (from spec.json via spec2js.py) into shots. No per-video JS needed.
// SPEC = {title:{top,big}, sets:{id:[type, opts]}, actors:{id:{make:"K.veh.ship('tanker')", set:'port'|'*', p:[x,y,z], ry, s, hide}},
//         beats:[{set, env, shot:{t, at, ...}, tag, stat:{big, sub, at}, pins:[{text, at}], show:[ids], hide:[ids], place:{id:{p, ry, s}},
//                 move:{id:{path, u:[a,b], y, bank, from:[x,y,z], to:[x,y,z]}}, fx:{xray:{id:[a,b]}, cut:{id:{axis, from, to}}, gear:{id:[a,b]}, open:{id:[a,b]}, grow:{arc:[a,b]}}, code:"js body (u,t,A,B,lt)"}]}
const SP = window.SPEC || {beats: []};
const TITLE = SP.title || {top: 'ODD ARCHIVE', big: ''};
const SETS = {}, A = {}; const BASE = {};
for (const [id, def] of Object.entries(SP.sets || {})) { const [type, opts = {}] = def; const g = K.set[type](opts); g.visible = false; S.add(g); SETS[id] = g; }
const evalJS = src => new Function('K', 'THREE', 'SETS', 'A', 'return (' + src + ');')(K, THREE, SETS, A);
for (const [id, def0] of Object.entries(SP.actors || {})) { const def = typeof def0 === 'string' ? {make: def0} : def0; const o = evalJS(def.make); o.userData.def = def;
  if (def.p) o.position.set(...def.p); if (def.ry !== undefined) o.rotation.y = def.ry * Math.PI / 180; if (def.s) o.scale.setScalar(def.s); o.visible = false; S.add(o); A[id] = o;
  BASE[id] = {p: o.position.clone(), r: o.rotation.clone(), s: o.scale.clone()}; }
// globe helpers: SPEC actors may reference SETS.g.userData.arc(...) in make
const V3 = a => new THREE.Vector3(...a);
const easeIO = x => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const lerpA = (v, u, f = easeIO) => Array.isArray(v) ? (typeof v[0] === 'number' && v.length === 2 ? lerp(v[0], v[1], f(u)) : v) : v;
const lerpV = (v, u, f = easeIO) => Array.isArray(v[0]) ? V3(v[0]).lerp(V3(v[v.length - 1]), f(u)) : V3(v);
// target resolution: 'actor' | '@anchor' | [x,y,z] | ['a','b'] (combined)
function tgt(at, set) { if (typeof at === 'string' && at.includes('#')) { const [a, n] = at.split('#'); const c = A[a].userData.cars[+n]; c.updateWorldMatrix(true, false); return {center: c.getWorldPosition(new THREE.Vector3()), radius: 10}; } if (at === undefined || at === null) { const ids = Object.keys(A).filter(k => A[k].visible); return ids.length ? tgt(ids, set) : {center: new THREE.Vector3(), radius: 50}; }
  if (typeof at === 'string' && at[0] === '$') { const g = SETS[set]; let o = g && g.userData[at.slice(1).split('.')[0]]; const ix = at.split('.')[1]; if (Array.isArray(o)) o = o[ix ? +ix : 0]; if (!o) return {center: new THREE.Vector3(), radius: 40}; const b = K.box(o); return {center: b.getCenter(new THREE.Vector3()), radius: b.getSize(new THREE.Vector3()).length() / 2, box: b}; }
  if (typeof at === 'string') { if (at[0] === '@') { const g = SETS[set]; const a = g && g.userData.anchors[at.slice(1)]; return {center: a ? a.clone() : new THREE.Vector3(), radius: 40}; }
    const o = A[at] || SETS[at]; if (!o) return {center: new THREE.Vector3(), radius: 40}; const b = K.box(o); return {center: b.getCenter(new THREE.Vector3()), radius: b.getSize(new THREE.Vector3()).length() / 2, box: b}; }
  if (Array.isArray(at) && typeof at[0] === 'number') return {center: V3(at), radius: at[3] || 40};
  if (Array.isArray(at)) { const b = new THREE.Box3(); at.forEach(k => { if (A[k]) b.union(K.box(A[k])); }); return {center: b.getCenter(new THREE.Vector3()), radius: b.getSize(new THREE.Vector3()).length() / 2, box: b}; }
  return {center: new THREE.Vector3(), radius: 40}; }
let LT = null; const objOf = (at, set) => { if (A[at]) return A[at]; if (typeof at === 'string' && at[0] === '$' && SETS[set]) { let o = SETS[set].userData[at.slice(1).split('.')[0]]; if (Array.isArray(o)) o = o[+(at.split('.')[1] || 0)]; return o; } return null; };
function camLook(p, c, fov) { LT = c.clone(); cam.position.copy(p); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(c); }
function fogFor(d) { if (S.fog && S.fog.isFog) { S.fog.near = Math.max(S.fog.near, d * 0.7); S.fog.far = Math.max(S.fog.far, d * 3); } if (cam.far < d * 6) { cam.far = d * 6; cam.updateProjectionMatrix(); } }
// ---------- shot templates ----------
const SHOT = {
  // orbit around target. az/el/fill may be numbers or [from,to]
  orbit: (s, u, T) => { const tg = tgt(s.at, T.set); if (s.r) tg.radius = s.r; LT = tg.center.clone(); K.fit(tg, lerpA(s.az ?? [20, 45], u, x => x), lerpA(s.el ?? 15, u), lerpA(s.fill ?? 0.85, u), s.fov || 38, {offset: s.off}); },
  push: (s, u, T) => SHOT.orbit(Object.assign({az: [30, 38], fill: [0.65, 1.05], el: [14, 10]}, s), u, T),
  pull: (s, u, T) => SHOT.orbit(Object.assign({az: [25, 45], fill: [1.6, 0.55], el: [8, 30]}, s), u, T),
  reveal: (s, u, T) => SHOT.orbit(Object.assign({az: [10, 50], fill: [2.4, 0.5], el: [4, 38]}, s), u, T),
  low: (s, u, T) => SHOT.orbit(Object.assign({az: [15, 30], fill: [0.75, 0.9], el: -6, off: [0, 0, 0]}, s), u, T),
  top: (s, u, T) => SHOT.orbit(Object.assign({az: [0, 25], fill: [0.8, 0.95], el: 82}, s), u, T),
  // dolly: explicit camera positions. p:[[x,y,z],[x,y,z]] (or more for a curve), l: target or [[..],[..]]
  dolly: (s, u, T) => { const f = s.linear ? (x => x) : easeIO; let p; if (s.p.length > 2) { const cv = new THREE.CatmullRomCurve3(s.p.map(V3)); p = cv.getPoint(f(u)); } else p = lerpV(s.p, u, f);
    const c = Array.isArray(s.l) && Array.isArray(s.l[0]) ? lerpV(s.l, u, f) : tgt(s.l ?? s.at, T.set).center; camLook(p, c, lerpA(s.fov ?? 40, u)); fogFor(p.distanceTo(c)); },
  // track: camera rides with a (moving) actor. off = offset in actor's local frame [back(+x fwd), up, side]
  track: (s, u, T) => { const o = objOf(s.at, T.set); if (!o) return; o.updateMatrixWorld(true); const tg = tgt(s.at, T.set); const r = s.r || tg.radius; const off = s.off ? V3(s.off) : V3([-1.1 * r, 0.35 * r, 0.9 * r]);
    const drift = lerpA(s.az ?? [0, 0], u, x => x) * Math.PI / 180; off.applyAxisAngle(new THREE.Vector3(0, 1, 0), drift); const wq = new THREE.Quaternion(); o.getWorldQuaternion(wq); const ry = new THREE.Euler().setFromQuaternion(wq, 'YXZ').y; const p = off.applyAxisAngle(new THREE.Vector3(0, 1, 0), ry).add(tg.center);
    camLook(p, tg.center.clone().add(V3(s.lookOff || [0, 0, 0])), s.fov || 40); fogFor(p.distanceTo(tg.center)); },
  chase: (s, u, T) => SHOT.track(Object.assign({off: null}, s, {off: s.off || [-(s.r || tgt(s.at, T.set).radius) * 1.6, (s.r || tgt(s.at, T.set).radius) * 0.35, 0.15]}), u, T),
  // flyby: camera slides past the target on a straight line, looking at it
  flyby: (s, u, T) => { const tg = tgt(s.at, T.set); const d = s.d || tg.radius * 2.2, L = s.len || tg.radius * 2.5, h = s.h ?? tg.radius * 0.25; const a = (s.az ?? 30) * Math.PI / 180;
    const side = new THREE.Vector3(Math.cos(a), 0, -Math.sin(a)), along = new THREE.Vector3(Math.sin(a), 0, Math.cos(a)); const k = lerp(-1, 1, s.linear ? u : easeIO(u));
    const p = tg.center.clone().addScaledVector(side, d).addScaledVector(along, k * L).add(new THREE.Vector3(0, h, 0)); camLook(p, tg.center, s.fov || 40); fogFor(d * 1.3); },
  // static: fixed camera
  still: (s, u, T) => { const tg = tgt(s.l ?? s.at, T.set); const p = s.p ? V3(s.p) : null; if (p) { camLook(p, tg.center, s.fov || 40); fogFor(p.distanceTo(tg.center)); } else K.fit(tg, s.az ?? 30, s.el ?? 15, s.fill ?? 0.85, s.fov || 38); },
  // globe: from [lat,lon] a to b, distance (in earth radii) d:[d0,d1]
  globe: (s, u, T) => { const g = SETS[T.set]; const a = s.a || [20, 0], b = s.b || a, f = easeIO(u); const la = lerp(a[0], b[0], f), lo = lerp(a[1], b[1], f); const d = lerpA(s.d ?? [3.0, 2.2], u);
    const p = g.userData.ll(la, lo, g.userData.R * d); cam.position.copy(p); cam.fov = s.fov || 36; cam.near = 0.5; cam.far = 5000; cam.updateProjectionMatrix(); cam.lookAt(g.userData.ll(la - (s.tilt || 0), lo, 0)); },
};
Object.assign(SHOT, K.SHOTS || {});
// ---------- motion & fx ----------
function placeActor(id, pl) { const o = A[id]; if (!o) return; if (pl.p) o.position.set(...pl.p); if (pl.ry !== undefined) o.rotation.y = pl.ry * Math.PI / 180; if (pl.s) o.scale.setScalar(pl.s); }
function moveActor(id, m, u, set, t) { const o = A[id]; if (!o) return; const uu = lerp(...(m.u || [0, 1]), m.linear === false ? easeIO(u) : u);
  if (m.path) { const cv = typeof m.path === 'string' ? (m.path[0] === '@' ? SETS[set].userData.paths[m.path.slice(1)] : null) : new THREE.CatmullRomCurve3(m.path.map(V3)); const c = Array.isArray(cv) ? cv[m.i || 0] : cv; if (c) { if (o.userData.place) o.userData.place(c, uu * c.getLength(), m.y || 0); else K.follow(o, c, uu, m.y || 0, m.bank || 0); } }
  else if (m.from) { o.position.copy(V3(m.from).lerp(V3(m.to), uu)); if (m.face !== false) { const d = V3(m.to).sub(V3(m.from)); o.rotation.y = Math.atan2(-d.z, d.x); } }
  if (m.rise) o.position.y += lerp(m.rise[0], m.rise[1], easeIO(u));
  if (m.spin && o.userData.spin) o.userData.spin(t); }
function applyFx(fx, u, B) { if (!fx) return; for (const [id, r] of Object.entries(fx.xray || {})) if (A[id]) K.xray(A[id], lerpA(r, u));
  for (const [id, c] of Object.entries(fx.cut || {})) if (A[id]) { const n = {x: [-1, 0, 0], y: [0, -1, 0], z: [0, 0, -1]}[c.axis || 'x']; K.cut(A[id], new THREE.Plane(V3(n), lerpA([c.from, c.to], u))); }
  for (const [id, r] of Object.entries(fx.gear || {})) if (A[id] && A[id].userData.setGear) A[id].userData.setGear(lerpA(r, u));
  for (const [id, r] of Object.entries(fx.open || {})) if (A[id] && A[id].userData.open) A[id].userData.open(lerpA(r, u));
  for (const [id, r] of Object.entries(fx.grow || {})) if (A[id] && A[id].userData.grow) A[id].userData.grow(lerpA(r, u));
  if (fx.takeoff && SETS[B.set]) SETS[B.set].userData.takeoff(lerpA(fx.takeoff, u, x => x)); }
let lastBeat = -1;
const resetScene = t => { };
const shots = (SP.beats || []).map((B0, bi) => (u, D, t) => {
  // carry set/env from previous beat when omitted
  let B = B0; if (!B.set || !B.env) { for (let k = bi - 1; k >= 0; k--) { const P = SP.beats[k]; B = Object.assign({}, B, {set: B.set ?? P.set, env: B.env ?? P.env}); if (B.set && B.env) break; } }
  B.set = B.set || Object.keys(SETS)[0]; for (const [id, g] of Object.entries(SETS)) g.visible = id === B.set; if (SETS[B.set]) SETS[B.set].userData.update(t);
  const env = B.env || (SETS[B.set] && SETS[B.set].userData.env) || 'day'; K.env(env); cam.near = 0.3;
  for (const [id, o] of Object.entries(A)) { const d = o.userData.def; o.visible = !d.hide && (d.set === '*' || d.set === undefined || d.set === B.set); if (B.show && B.show.includes(id)) o.visible = true; if (B.hide && B.hide.includes(id)) o.visible = false;
    if (bi !== lastBeat) { o.position.copy(BASE[id].p); o.rotation.copy(BASE[id].r); o.scale.copy(BASE[id].s); if (o.userData._m || o.userData._mc) { K.xray(o, 0); K.cut(o, null); } } }
  lastBeat = bi; for (const [id, pl] of Object.entries(B.place || {})) placeActor(id, pl); for (const [id, m] of Object.entries(B.move || {})) moveActor(id, m, u, B.set, t);
  for (const id of Object.keys(A)) if (A[id].visible && A[id].userData.spin && A[id].userData.def.spin !== false) A[id].userData.spin(t);
  applyFx(B.fx, u, B); if (B.code) new Function('u', 't', 'A', 'B', 'SETS', 'K', 'THREE', B.code)(u, t, A, B, SETS, K, THREE);
  LT = null; const sh = B.shot || {t: 'orbit'}; (SHOT[sh.t] || SHOT.orbit)(sh, u, B);
  if (S.fog && S.fog.isFog) { const fm = B.fog ?? 1; S.fog.near *= 1.3 * fm; S.fog.far *= 1.6 * fm; if (cam.far < S.fog.far * 1.5) { cam.far = S.fog.far * 1.5; cam.updateProjectionMatrix(); } } else if (S.fog && S.fog.isFogExp2) { if (LT) S.fog.density = Math.min(S.fog.density, 0.9 / Math.max(1, cam.position.distanceTo(LT))); if (B.fog) S.fog.density /= B.fog; }
  const info = {tag: B.tag}; if (B.stat && bi > 0) info.stat = Object.assign({t0: B.stat.at ?? 0.3}, B.stat, {tt: t});
  if (B.pins) info.pins = B.pins.map(p => { const tg = tgt(p.at, B.set); const c = tg.center.clone(); if (tg.box && p.top !== false) c.y = tg.box.max.y; if (p.off) c.add(V3(p.off)); return {text: p.text, pos: c}; });
  return info; });
if (!shots.length) shots.push(() => ({}));
window.DBG = {S, cam, K, A, SETS, R};
