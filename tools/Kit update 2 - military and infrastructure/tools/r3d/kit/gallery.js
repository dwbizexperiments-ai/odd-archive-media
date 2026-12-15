// gallery: window.GALLERY = [[name, builderFn, env, az, el, fill]] -> one shot per item, auto-framed
const TITLE = {top: 'KIT', big: 'Gallery'};
const GAL = (window.GALLERY_ITEMS || []).map(([name, fn, env = 'studio', az = 35, el = 15, fill = 0.85, opt = {}]) => { const o = fn(); o.visible = false; S.add(o); return {name, o, env, az, el, fill, opt}; });
window.GAL = GAL; window.K = K; window.THREE = THREE;
const galFloor = K.plane(4000, 4000, K.mat(0x3a3d40, {roughness: 1}), 0); S.add(galFloor);
const shots = GAL.map(it => (u, D, t) => { GAL.forEach(g => g.o.visible = false); it.o.visible = true; if (it.o.userData.update) it.o.userData.update(t); K.env(it.env); galFloor.visible = it.opt.floor !== false; if (it.opt.tick) it.opt.tick(it.o, t);
  if (it.opt.cam) { const c = it.opt.cam; const P = K.V(...c.p), L = K.V(...c.l); cam.position.copy(P).lerp(K.V(...(c.p2 || c.p)), u); cam.fov = c.fov || 40; cam.near = c.near || 0.5; cam.far = Math.max(cam.far, c.far || 12000); cam.updateProjectionMatrix(); cam.lookAt(L); if (S.fog && c.fog !== false) { S.fog.near = c.fogN || 600; S.fog.far = c.fogF || 9000; } }
  else K.fit(it.o, it.az + u * 20, it.el, it.fill); return {tag: it.name}; });
