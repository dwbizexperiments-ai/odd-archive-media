const TITLE = {top: 'SIBERIA · 1908', big: 'No Crater'};
// ---------- forest (instanced) ----------
const NT = 2600; const trunkG = new THREE.CylinderGeometry(0.12, 0.2, 1, 6); trunkG.translate(0, 0.5, 0); const crownG = new THREE.ConeGeometry(1, 1, 7); crownG.translate(0, 0.5, 0);
const trunks = new THREE.InstancedMesh(trunkG, new THREE.MeshStandardMaterial({color: 0x5a4030, roughness: 1}), NT); const crowns = new THREE.InstancedMesh(crownG, new THREE.MeshStandardMaterial({color: 0x2f4f2a, roughness: 1, flatShading: true}), NT);
const forest = new THREE.Group(); forest.add(trunks, crowns); S.add(forest);
const TR = []; for (let i = 0; i < NT; i++) { const a = hash(i * 1.7) * Math.PI * 2, r = Math.sqrt(hash(i * 2.3 + 1)) * 150; TR.push({x: Math.cos(a) * r, z: Math.sin(a) * r, h: 7 + hash(i + 3) * 6, a, r}); }
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3();
// fall: 0..1 knocked-down front radius; centerR: standing-but-bare radius
function setForest(fall, burnt = 0, centerR = 10) { for (let i = 0; i < NT; i++) { const t = TR[i]; let tilt = 0, bare = false;
    if (t.r < centerR) { bare = fall > 0; } else { const k = clamp((fall * 160 - t.r) / 8); tilt = k * (Math.PI / 2 - 0.05); }
    _e.set(0, 0, 0); const ax = new THREE.Vector3(-Math.sin(t.a), 0, Math.cos(t.a)); _q.setFromAxisAngle(ax, -tilt);
    _p.set(t.x, 0, t.z); _s.set(1, t.h, 1); _m.compose(_p, _q, _s); trunks.setMatrixAt(i, _m);
    const cs = bare ? 0.001 : 1; _s.set(2.2 * cs, t.h * 0.75 * cs, 2.2 * cs); const off = new THREE.Vector3(0, t.h * 0.35, 0).applyQuaternion(_q); _p.set(t.x + off.x, off.y, t.z + off.z); _m.compose(_p, _q, _s); crowns.setMatrixAt(i, _m); }
  trunks.instanceMatrix.needsUpdate = true; crowns.instanceMatrix.needsUpdate = true; crowns.material.color.setHex(burnt > 0.5 ? 0x3a3020 : 0x2f4f2a); trunks.material.color.setHex(burnt > 0.5 ? 0x2a2420 : 0x5a4030); }
const taiga = new THREE.Mesh(new THREE.PlaneGeometry(1200, 1200).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({color: 0x4a5a38, roughness: 1})); S.add(taiga);
const river = new THREE.Mesh(new THREE.PlaneGeometry(800, 9).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({color: 0x6a8aa0, roughness: 0.2, metalness: 0.3})); river.position.set(0, 0.05, 90); river.rotation.y = 0.3; S.add(river);
// ---------- fireball, flash, shockwave ----------
const fire = new THREE.Group(); S.add(fire);
const ball = new THREE.Sprite(new THREE.SpriteMaterial({map: dotTex, color: 0xfff2c0, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending})); ball.scale.set(30, 30, 1); fire.add(ball);
const core = new THREE.Mesh(new THREE.SphereGeometry(3, 16, 12), new THREE.MeshBasicMaterial({color: 0xffffff})); fire.add(core); core.visible = false;
const NTR = 200; const trail = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(NTR * 3), 3)), new THREE.PointsMaterial({map: dotTex, color: 0xffa040, size: 10, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending})); S.add(trail);
const P0 = new THREE.Vector3(-420, 320, -260), P1 = new THREE.Vector3(0, 80, 0);
function fireAt(k) { const p = P0.clone().lerp(P1, k); fire.position.copy(p); const a = trail.geometry.attributes.position.array; for (let i = 0; i < NTR; i++) { const q = P0.clone().lerp(P1, Math.max(0, k - i * 0.0025)); a.set([q.x + (hash(i) - .5) * 6, q.y + (hash(i + 1) - .5) * 6, q.z], i * 3); } trail.geometry.attributes.position.needsUpdate = true; }
const flash = new THREE.Sprite(new THREE.SpriteMaterial({map: dotTex, color: 0xffffff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending})); S.add(flash);
const pillar = new THREE.Mesh(new THREE.CylinderGeometry(6, 14, 160, 24, 1, true), new THREE.MeshBasicMaterial({color: 0xff7a2a, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending, side: 2})); pillar.position.y = 80; S.add(pillar);
const shock = new THREE.Mesh(new THREE.TorusGeometry(1, 0.03, 6, 64), new THREE.MeshBasicMaterial({color: 0xfff0d0, transparent: true, opacity: 0.7})); shock.rotation.x = Math.PI / 2; S.add(shock);
const cone = new THREE.Mesh(new THREE.ConeGeometry(150, 80, 48, 1, true), new THREE.MeshBasicMaterial({color: 0xffc42e, transparent: true, opacity: 0.18, depthWrite: false, side: 2})); cone.position.y = 40; S.add(cone);
const arrows = new THREE.Group(); S.add(arrows); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; const d = new THREE.Vector3(Math.cos(a) * 120, -80, Math.sin(a) * 120).normalize(); const ar = new THREE.ArrowHelper(d, new THREE.Vector3(0, 80, 0), 95, 0xffc42e, 8, 5); arrows.add(ar); }
const down = new THREE.ArrowHelper(new THREE.Vector3(0, -1, 0), new THREE.Vector3(0, 80, 0), 72, 0xff5a3c, 10, 6); S.add(down);
// ---------- trading post ----------
const post = new THREE.Group(); S.add(post); { const logM = new THREE.MeshStandardMaterial({color: 0x6a4a30, roughness: 0.9});
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(8, 4, 6), logM); cabin.position.y = 2; post.add(cabin); const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 5.5, 2.5, 4, 1), new THREE.MeshStandardMaterial({color: 0x3a2a1e})); roof.rotation.y = Math.PI / 4; roof.scale.set(1.1, 1, 0.8); roof.position.y = 5.2; post.add(roof);
  const porch = new THREE.Mesh(new THREE.BoxGeometry(8, 0.3, 2.5), logM); porch.position.set(0, 0.5, 4.2); post.add(porch); for (const x of [-3.6, 3.6]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 3.4, 6), logM); c.position.set(x, 2.2, 5.2); post.add(c); }
  const bench = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.2, 0.7), logM); bench.position.set(0.5, 1.2, 4.2); post.add(bench); }
const man = new THREE.Group(); post.add(man); { const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.8, 3, 8), new THREE.MeshStandardMaterial({color: 0x4a3a5a})); b.position.y = 0.75; man.add(b); const h = new THREE.Mesh(new THREE.SphereGeometry(0.25, 10, 8), new THREE.MeshStandardMaterial({color: 0xd9b08c})); h.position.y = 1.6; man.add(h); }
// ---------- globe glow over Europe ----------
const glowEU = new THREE.Sprite(new THREE.SpriteMaterial({map: dotTex, color: 0xffd9a0, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending})); glowEU.scale.set(4, 4, 1); glowEU.position.copy(llv(52, 15, 5.3)); globe.add(glowEU);
const pinTun = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), new THREE.MeshBasicMaterial({color: 0xff5a3c})); pinTun.position.copy(llv(60.9, 101.9, 5)); globePins.add(pinTun);
// ---------- newspaper + calendar ----------
function txtPlane(lines, w, h, bg, fg, font) { const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height); x.fillStyle = fg; x.textAlign = 'center';
  lines.forEach(([t, f, y]) => { x.font = f; x.fillText(t, 256, y); }); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({map: tx, side: 2})); }
const years = txtPlane([['1908', 'bold 120px serif', 160], ['→', 'bold 90px serif', 280], ['1927', 'bold 120px serif', 420]], 4, 4, '#1a1612', '#e8d29a'); S.add(years);
// ---------- Kulik ----------
const kulik = new THREE.Group(); S.add(kulik); { const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.35, 0.9, 3, 8), new THREE.MeshStandardMaterial({color: 0x5a5a3a})); b.position.y = 0.8; kulik.add(b); const h = new THREE.Mesh(new THREE.SphereGeometry(0.27, 10, 8), new THREE.MeshStandardMaterial({color: 0xd9b08c})); h.position.y = 1.7; kulik.add(h);
  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.8, 0.4), new THREE.MeshStandardMaterial({color: 0x6a4a2a})); pack.position.set(0, 1.0, -0.4); kulik.add(pack); }
// ---------- London comparison ----------
const cmp = new THREE.Group(); S.add(cmp); const dmg = new THREE.Mesh(new THREE.CircleGeometry(26, 64), new THREE.MeshBasicMaterial({color: 0xff5a3c, transparent: true, opacity: 0.55})); cmp.add(dmg);
const ldnPts = []; for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; const r = 13.5 * (1 + 0.15 * Math.sin(a * 3) + 0.08 * Math.sin(a * 7 + 1)); ldnPts.push(new THREE.Vector2(Math.cos(a) * r * 1.2, Math.sin(a) * r * 0.9)); }
const ldn = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(ldnPts)), new THREE.MeshBasicMaterial({color: 0x6fd3ff, transparent: true, opacity: 0.75})); ldn.position.z = 0.1; cmp.add(ldn);
// ---------- airburst rock ----------
const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(4, 1), new THREE.MeshStandardMaterial({color: 0x6a645a, roughness: 1, flatShading: true})); S.add(rock);
[ball.material, core.material, trail.material, flash.material, pillar.material].forEach(m => m.fog = false);
const ALL = [forest, taiga, river, fire, trail, flash, pillar, shock, cone, arrows, down, post, years, kulik, cmp, rock];
const dawnTex = gradTex([[0, '#3a5a8a'], [0.5, '#c9a27a'], [0.62, '#e8d0b0'], [1, '#e8d0b0']]);
function env(mode) { worldReset(); ALL.forEach(o => o.visible = false); if (mode === 'land') { landEnv(); ground.visible = false; trees.visible = false; taiga.visible = true; forest.visible = true; river.visible = true; S.background = dawnTex; S.fog = new THREE.Fog(0xe8d0b0, 120, 700); } else baseEnv(mode); }
function resetScene(t) { flash.material.opacity = 1; pillar.material.opacity = 0.5; hemi.intensity = 1.2; sun.intensity = 2.6; }

const shots = [
  // 0 hook: aerial of flattened radial forest
  (u, D, t) => { env('land'); setForest(lerp(0.2, 1, sm(u * 1.5))); orb(0, 0, 0, lerp(330, 280, u), 90 + u * 30, 62, 40); return {pins: u > 0.35 ? [{text: '80 MILLION TREES FLATTENED', pos: new THREE.Vector3(0, 2, 0)}] : []}; },
  // 1 no crater: center close, question
  (u, D, t) => { env('land'); setForest(1); orb(0, 0, 0, lerp(70, 50, u), 60, 40, 40); return {pins: [{text: 'CRATER?', pos: new THREE.Vector3(0, 0.5, 0)}], tag: u > 0.5 ? 'NOTHING HERE' : null}; },
  // 2 morning, deep forest, river
  (u, D, t) => { env('land'); setForest(0); orb(0, 8, 60, lerp(120, 100, u), 100, 10, 40); return {tag: 'JUNE 30 · TUNGUSKA RIVER'}; },
  // 3 ball of light streaking
  (u, D, t) => { env('land'); setForest(0); fire.visible = true; trail.visible = true; fireAt(lerp(0.25, 0.75, u)); look(60, 20, 260, -180, 180, -120, 42); return {tag: 'A SECOND SUN'}; },
  // 4 flash, pillar, shockwave
  (u, D, t) => { env('land'); setForest(u > 0.35 ? (u - 0.35) * 0.5 : 0); flash.visible = true; const f = Math.max(0, 1 - u * 2.2); flash.scale.setScalar(400 * (0.4 + u)); flash.material.opacity = f; flash.position.set(0, 80, 0);
    pillar.visible = u > 0.15; pillar.material.opacity = 0.55 * (1 - u * 0.6); shock.visible = u > 0.2; shock.scale.setScalar(lerp(5, 140, (u - 0.2) / 0.8)); shock.position.y = 2; hemi.intensity = 1.2 + f * 3;
    orb(0, 40, 0, 420, 120, 10, 40); return {}; },
  // 5 trading post 65 km
  (u, D, t) => { env('land'); setForest(0); forest.visible = false; post.visible = true; post.position.set(0, 0, 0); man.position.set(0.5, 1.2, 4.2); man.rotation.set(0, 0, 0); orb(0, 2.5, 3, lerp(18, 14, u), 70, 12, 40);
    return {stat: u > 0.3 ? {big: '65 KM', sub: 'FROM THE BLAST', t0: 0.3 * D, tt: t} : null, pins: [{text: 'SEMENOV', pos: wpos(man, [0, 2, 0])}]}; },
  // 6 sky splits, thrown
  (u, D, t) => { env('land'); setForest(0); forest.visible = false; post.visible = true; flash.visible = true; flash.position.set(-60, 60, -80); flash.scale.setScalar(160); flash.material.opacity = 0.9 * (1 - u * 0.5); hemi.intensity = 3;
    const k = sm((u - 0.5) / 0.3); man.position.set(0.5, 1.2 + Math.sin(k * Math.PI) * 1.2 - (k > 0.99 ? 0.7 : 0), 4.2 + k * 3); man.rotation.x = k * 1.4; orb(0, 2.5, 4, 16, 75, 10, 40); return {tag: 'THE SKY SPLIT IN TWO'}; },
  // 7 glowing skies over Europe
  (u, D, t) => { env('space'); globe.visible = true; S.background = spaceTex; const p = llv(50, 30, 13.5); look(p.x, p.y, p.z, 0, 0, 0, 36); glowEU.material.opacity = 0.5 + 0.3 * Math.sin(t * 2); hemi.intensity = 0.4; sun.intensity = 0.5;
    return {pins: [{text: 'EUROPE · BRIGHT AT MIDNIGHT', pos: wpos(glowEU)}, {text: 'TUNGUSKA', pos: wpos(pinTun)}]}; },
  // 8 nobody looked for 20 years
  (u, D, t) => { env('xray'); years.visible = true; years.rotation.y = lerp(-0.4, 0.2, u); look(0, 0, 8, 0, 0, 0, 40); return {tag: 'NOBODY WENT TO LOOK'}; },
  // 9 Kulik arrives
  (u, D, t) => { env('land'); setForest(1); kulik.visible = true; kulik.position.set(lerp(-80, -70, u), 0, 6); kulik.rotation.y = Math.PI / 2; orb(-72, 2, 6, lerp(30, 24, u), 160, 28, 40); return {tag: 'LEONID KULIK · 1927'}; },
  // 10 radial flattened, pointing away
  (u, D, t) => { env('land'); setForest(1); arrows.visible = u > 0.4; arrows.children.forEach(a => { a.position.y = -78; a.setLength(120 * ease((u - 0.4) * 2), 10, 6); }); orb(0, 0, 0, 300, 100, 80, 40); return {tag: 'ALL POINTING AWAY FROM ONE SPOT'}; },
  // 11 bigger than London
  (u, D, t) => { env('xray'); cmp.visible = true; grid.visible = false; ldn.visible = u > 0.4; look(0, -8, 150, 0, -8, 0, 40); return {stat: {big: '2,000+ KM²', sub: u > 0.4 ? 'BIGGER THAN LONDON' : 'FLATTENED', t0: 0.1 * D, tt: t}, pins: u > 0.4 ? [{text: 'LONDON', pos: new THREE.Vector3(0, 6, 0)}] : []}; },
  // 12 standing bare poles at center
  (u, D, t) => { env('land'); setForest(1, 1, 14); orb(0, 6, 0, lerp(40, 30, u), 40 + u * 30, 8, 40); return {pins: [{text: 'STILL STANDING', pos: new THREE.Vector3(3, 10, 3)}]}; },
  // 13 blast from above
  (u, D, t) => { env('land'); setForest(1, 1, 14); down.visible = true; down.setLength(72 * ease(u * 1.6), 10, 6); cone.visible = u > 0.45; cone.material.opacity = 0.18 * ease((u - 0.45) * 3); orb(0, 30, 0, 330, 90, 10, 40); return {tag: 'FROM STRAIGHT ABOVE'}; },
  // 14 airburst
  (u, D, t) => { env('land'); setForest(1, 1, 14); rock.visible = u < 0.5; rock.position.set(lerp(-160, 0, u * 2), lerp(200, 80, u * 2), 0); rock.rotation.set(t, t * 1.3, 0); flash.visible = u >= 0.5; flash.position.set(0, 80, 0); flash.scale.setScalar(300); flash.material.opacity = 1 - (u - 0.5) * 1.6;
    orb(0, 60, 0, 380, 90, 6, 40); return {pins: [{text: '5–10 KM UP', pos: new THREE.Vector3(0, 80, 0)}], stat: u > 0.55 ? {big: '100s ×', sub: 'HIROSHIMA', t0: 0.55 * D, tt: t} : null}; },
  // 15 payoff: never hit the ground — back to the hook view
  (u, D, t) => { env('land'); setForest(1, 1, 14); orb(0, 0, 0, lerp(60, 280, sm(u)), 90 + u * 30, lerp(30, 62, u), 40); return {tag: 'NO IMPACT · NO CRATER'}; },
];
