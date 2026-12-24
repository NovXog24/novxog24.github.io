/* The living background of novxog24.github.io: three old machines, each in its own nerve cell. You scroll, it flies.
   Copyright (C) 2026 Novid Atkinson, https://github.com/NovXog24. Drawn with three.js (MIT) and brain.js.
   World units are millimetres. y grows downward and z grows away from you, as in brain.js. */
import './brain.js';
import * as T from 'three';
import * as D from './devices.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = (t) => (t = clamp(t, 0, 1), t * t * (3 - 2 * t));
const seg = (t, a, b) => ease((t - a) / (b - a)), mix = (a, b, k) => a + (b - a) * k, wave = (t, s, p = 0) => Math.sin(t / s * 6.2832 + p);
const flicker = (t) => t < 0 ? 0 : t < .05 ? .55 : t < .12 ? .12 : t < .2 ? .8 : t < .26 ? .5 : mix(.8, 1, seg(t, .26, .6));
const picture = (url) => new Promise((done, fail) => { const i = new Image(); i.onload = () => done(i); i.onerror = () => fail(Error(url)); i.src = url; });

export async function start({ tissue, machines, stops, media, onFirst, onTooSlow }) {
  const W0 = () => machines.clientWidth, H0 = () => machines.clientHeight;
  let W = W0(), H = H0();
  const tall = W < H * .95, pick = (a, b) => tall ? a : b;
  const [homePicture, mapPicture, tiles] = await Promise.all([picture(media + 'home.webp'), picture(media + 'map.webp'), fetch(media + 'tiles.json').then((r) => r.json())]);

  // ---------------------------------------------------------------- where the three machines float
  const P = pick([720, 735, -150], [720, 600, -210]), B = pick([588, 455, 70], [440, 400, 80]), M = pick([868, 170, 150], [1015, 372, 120]);
  const nodes = [{ x: P[0], y: P[1] - 4, z: P[2] + 62, r: 23, arms: 11, len: 165 }, { x: B[0], y: B[1] - 10, z: B[2] + 150, r: 34, arms: 11, len: 270 }, { x: M[0], y: M[1] - 10, z: M[2] + 160, r: 34, arms: 11, len: 280 }];
  const around = (at, list, len) => list.forEach(([x, y, z, r]) => nodes.push({ x: at[0] + x, y: at[1] + y, z: at[2] + z, r, arms: 7, len }));
  around(P, pick([[-215, -165, 40, 11], [230, -70, 110, 10], [-190, 150, 60, 9], [225, 190, 30, 10], [40, -190, 230, 8], [-60, 235, 130, 9]], [[-235, -150, 40, 11], [240, -150, 90, 10], [-300, 95, 60, 10], [300, 100, 40, 10], [0, -250, 230, 9], [60, 170, 150, 9]]), 86);
  around(B, pick([[-330, -60, 120, 12], [-250, -250, 260, 10], [250, 40, 320, 9]], [[-330, -40, 140, 12], [-190, -280, 240, 11], [60, -300, 330, 10]]), 105);
  around(M, pick([[330, 60, 120, 12], [210, -210, 240, 10], [-260, -140, 300, 11]], [[330, 30, 120, 12], [200, -270, 240, 11], [120, 270, 260, 10]]), 105);
  const edges = [[3, 0, 5], [0, 1, 7], [1, 2, 7], [0, 2, 4, 120], [4, 0, 3], [5, 0, 3], [6, 0, 3], [7, 0, 2], [8, 0, 3], [9, 1, 4], [10, 1, 3], [11, 1, 2], [12, 2, 4], [13, 2, 3], [14, 2, 3], [3, 9, 2], [4, 12, 2], [6, 12, 2], [10, 14, 2], [5, 8, 2]]
    .map(([a, b, n, back = 0]) => ({ a, b, n, back }));
  const LEVELS = [Math.min(devicePixelRatio || 1, 1.6), 1.15, .85, .62].filter((v, i, all) => i === 0 || v < all[0]);
  let level = 0;
  const G = window.Brain(tissue, { nodes, edges, keep: true, ratio: LEVELS[0], far: 64, dust: 520, gain: 1.06, backlight: .22, start: 20 });
  if (!G) throw Error('no WebGL2');
  nodes.forEach((n, i) => G.set(i, { on: 1, hot: 0 })); edges.forEach((e, i) => G.link(i, { on: 1, hot: 0, show: 1, act: i < 4 ? .42 : .24 })); G.settle();

  // ---------------------------------------------------------------- the machines
  const gl = new T.WebGLRenderer({ canvas: machines, antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: true });
  gl.setPixelRatio(LEVELS[0]); gl.setSize(W, H, false); gl.toneMapping = T.ACESFilmicToneMapping; gl.toneMappingExposure = 1.12; gl.setClearColor(0, 0);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(40, W / H, 40, 9000); scene.environment = D.room(gl); cam.matrixAutoUpdate = false;
  const lens = () => { cam.fov = 2 * Math.atan(H / 2 / 1500) * 180 / Math.PI; cam.aspect = W / H; };
  lens();
  for (const [color, power, x, y, z] of [[0xffeaf4, 1.5, 260, 520, 900], [0xff3f93, 2, -700, -60, -240], [0x7a5cff, 1.6, 700, -90, -220]]) { const l = new T.DirectionalLight(color, power); l.position.set(x, y, z); scene.add(l); }
  const put = (d, at, off) => { d.hold = new T.Group(); d.turn = new T.Group(); d.hold.position.set(at[0], -at[1], -at[2]); d.g.position.set(...off); d.turn.add(d.g); d.hold.add(d.turn); scene.add(d.hold); return d; };
  const psp = put(D.psp(), P, [0, 0, 0]), tough = put(D.toughbook(), B, [0, -105, 55]), mac = put(D.macbook(), M, [0, -105, 50]);
  const texture = (t) => { t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t; };
  const home = texture(new T.Texture(homePicture)), map = texture(new T.Texture(mapPicture));
  tough.pic.map = psp.pic.map = home; mac.pic.map = map;
  { const uv = psp.picMesh.geometry.attributes.uv, a = 1 - (72 + 816) / 960, b = 1 - 72 / 960; for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) > .5 ? b : a); }
  let film = null;                                                       // the screens start to move once the page has nothing else to do
  function moving() {
    if (film) return; film = document.createElement('video'); film.muted = film.loop = film.playsInline = true; film.src = media + (tall ? 'home-small.mp4' : 'home.mp4');
    film.oncanplay = () => { film.oncanplay = null; const t = new T.VideoTexture(film); t.colorSpace = T.SRGBColorSpace; tough.pic.map = psp.pic.map = t; film.play().catch(() => { tough.pic.map = psp.pic.map = home; }); };
  }

  // ---------------------------------------------------------------- the market map: every tile can leave the screen
  const list = tiles.tiles.filter((t) => t.y < 892 && t.w > 2 && t.h > 2), n = list.length * 20, pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), col = new Float32Array(n * 3), idx = [];
  const PX = 331 / 1440, PY = 207 / 900, first = list.find((t) => t.s === 'NVDA') || list[0];
  list.forEach((t, i) => {
    const h = Math.min(t.h, 900 - t.y), X = [(t.x + .6 - 720) * PX, (t.x + t.w - .6 - 720) * PX], Y = [(450 - t.y - .6) * PY, (450 - t.y - h + .6) * PY], o = i * 20, U = (x, y) => [x / 1440, 1 - y / 900];
    t.up = Math.min(78, 6 + 46 * Math.pow(Math.min(Math.abs(t.g || 0), 5) / 5, .75) + Math.sqrt(t.w * h) * .085); t.far = Math.hypot(t.x + t.w / 2 - first.x - first.w / 2, t.y + h / 2 - first.y - first.h / 2) / 1500;
    const x = [X[0], X[1], X[1], X[0]], y = [Y[0], Y[0], Y[1], Y[1]], q = [U(t.x + .6, t.y + .6), U(t.x + t.w - .6, t.y + .6), U(t.x + t.w - .6, t.y + h - .6), U(t.x + .6, t.y + h - .6)], c = U(t.x + Math.min(3, t.w / 2), t.y + Math.min(3, h / 2));
    for (let k = 0; k < 4; k++) { pos.set([x[k], y[k], 0], (o + k) * 3); uv.set(q[k], (o + k) * 2); }
    for (let f = 0; f < 4; f++) { const v = o + 4 + f * 4; [f, (f + 1) % 4, (f + 1) % 4, f].forEach((k, j) => { pos.set([x[k], y[k], 0], (v + j) * 3); uv.set(c, (v + j) * 2); }); idx.push(v, v + 2, v + 1, v, v + 3, v + 2); }
    idx.push(o, o + 2, o + 1, o, o + 3, o + 2);
  });
  const shape = new T.BufferGeometry(); shape.setAttribute('position', new T.BufferAttribute(pos, 3)); shape.setAttribute('uv', new T.BufferAttribute(uv, 2)); shape.setAttribute('color', new T.BufferAttribute(col, 3)); shape.setIndex(idx);
  const city = new T.Mesh(shape, new T.MeshBasicMaterial({ map, vertexColors: true, toneMapped: false, side: T.DoubleSide })); city.position.set(0, 4, 2.25); city.frustumCulled = false; mac.lid.add(city);
  function rise(k, t, light) {
    city.visible = k > 0 && light > .01; mac.sheen.visible = k <= 0; if (!city.visible) return;
    const pulse = (t * .13) % 1.5;                                       // a wave of light runs over the city again and again
    list.forEach((o, i) => {
      const u = ease((k * 1.9 - o.far) / .9), h = o.up * u + (u > .01 ? 1.6 * Math.sin(t * 1.7 + o.far * 9) * u : 0), w = Math.exp(-Math.pow(pulse - o.far, 2) * 90) * u, a = (1 + .22 * u + .5 * w) * light, b = i * 20;
      for (let v = 0; v < 4; v++) pos[(b + v) * 3 + 2] = h; col.fill(a, b * 3, b * 3 + 12);
      for (let f = 0; f < 4; f++) { const s = [.62, .40, .30, .48][f] * light * (1 + w), v = b + 4 + f * 4; pos[v * 3 + 2] = pos[(v + 1) * 3 + 2] = h; col.fill(s, v * 3, v * 3 + 6); col.fill(s * .16, v * 3 + 6, v * 3 + 12); }
    });
    shape.attributes.position.needsUpdate = shape.attributes.color.needsUpdate = true;
  }

  // ---------------------------------------------------------------- the flight: where to look, how near, turn, tilt, place on the page
  const near = (at, x, y, z = 0) => [at[0] + x, at[1] + y, at[2] + z];
  const PLACES = pick([
    [near(P, 0, 0), 2.62, .56, -.26, .5, .30], [near(P, 0, 0), 2.7, -.28, .06, .5, .29], [near(B, 10, 14, -20), 1.52, .20, -.10, .5, .30], [near(M, 14, -16, 10), 1.56, -.44, -.20, .5, .31], [[722, 470, 40], .74, -.02, -.13, .5, .37]
  ], [
    [near(P, 0, 0), 3.75, .52, -.26, .69, .46], [near(P, 0, 0), 3.7, -.30, .05, .69, .49], [near(B, 14, 18, -20), 1.84, .22, -.10, .68, .49], [near(M, 24, -22, 10), 2.12, -.48, -.22, .68, .51], [[724, 440, -10], 1.10, -.03, -.13, .5, .45]
  ]);
  const flat = PLACES.map(([l, zoom, ...rest]) => [...l, Math.log(zoom), ...rest]);
  let progress = 0, shown = null, t = 0, light = { psp: -1, tough: -1, mac: -1 }, mouse = [0, 0], tilt = [0, 0], spin = { x: 0, y: 0, vx: 0, vy: 0, held: false };
  function wanted() {                                                    // 0 to 4: which stop is in the middle of the window
    const middle = scrollY + innerHeight / 2, at = stops.map((s) => { const r = s.getBoundingClientRect(); return r.top + scrollY + (tall ? Math.min(r.height, innerHeight) : r.height) / 2; });
    if (middle <= at[0]) return 0; for (let i = 1; i < at.length; i++) if (middle < at[i]) return i - 1 + seg((middle - at[i - 1]) / (at[i] - at[i - 1]), .2, .8); return at.length - 1;
  }
  function aim(v) {
    const [x, y, z, lz, yaw0, pit0, cx, cy] = v, unit = tall ? Math.min(W / 600, H / 1000) : Math.min(W / 1280, H / 720), zm = Math.exp(lz) * unit, yaw = yaw0 + tilt[0], pit = pit0 + tilt[1];
    Object.assign(G.cam, { x, y, z, cx: W * cx, cy: H * cy, zm, yaw, pit }); Object.assign(G.goal, G.cam);
    const C = Math.cos(yaw), s = Math.sin(yaw), d = Math.cos(pit), e = Math.sin(pit), F = new T.Vector3(s * d, e, -C * d);
    const m = new T.Matrix4().makeBasis(new T.Vector3(C, 0, s), new T.Vector3(-s * e, d, C * e), F.clone().negate()); m.setPosition(new T.Vector3(x, -y, -z).addScaledVector(F, -1500 / zm));
    cam.matrix.copy(m); cam.matrixWorld.copy(m); cam.matrixWorldInverse.copy(m).invert(); cam.setViewOffset(W, H, W * (.5 - cx), H * (.5 - cy), W, H);
  }
  const here = { tough: 0, mac: 0, group: 0 }; let high = 0, quiet = false;
  const wake = (who, edge) => { if (light[who] < 0) { light[who] = t + .75; G.spark(edge); } };
  function draw(dt) {
    t += dt; const k = 1 - Math.exp(-dt * 4.2), p = progress, i = Math.min(flat.length - 2, Math.floor(p)), u = p - i, goal = flat[i].map((a, j) => mix(a, flat[i + 1][j], u));
    shown = shown ? shown.map((a, j) => a + (goal[j] - a) * k) : goal; tilt[0] += (mouse[0] * .10 - tilt[0]) * k * .6; tilt[1] += (mouse[1] * .05 - tilt[1]) * k * .6; aim(shown);
    if (p > 1.45) wake('tough', 1); if (p > 2.4) { wake('tough', 1); wake('mac', 2); }
    const lp = flicker(t - light.psp), lt = light.tough < 0 ? 0 : flicker(t - light.tough), lm = light.mac < 0 ? 0 : flicker(t - light.mac);
    psp.light(lp); psp.pic.color.setScalar(lp * 1.22); tough.light(lt); mac.light(lm);
    here.tough += ((p > 1.12 ? 1 : 0) - here.tough) * (1 - Math.exp(-dt * 2.6)); here.mac += ((p > 2.1 ? 1 : 0) - here.mac) * (1 - Math.exp(-dt * 2.6)); here.group += ((p > 3.4 ? 1 : 0) - here.group) * (1 - Math.exp(-dt * 2.2));
    const upT = 380 * (1 - here.tough), upM = 420 * (1 - here.mac), g = here.group, off = [0, pick(-118, -156) * g, pick(-600, -330) * g];
    G.push(0, ...off); G.push(1, 0, -upT * .55, 0); G.push(2, 0, -upM * .55, 0);
    if (!spin.held) { spin.vx += (-spin.x * 22 - spin.vx * 5.2) * dt; spin.vy += (-spin.y * 22 - spin.vy * 5.2) * dt; spin.x += spin.vx * dt; spin.y += spin.vy * dt; }
    const by = Math.round(p), turn = (d, i, x, y, z) => d.turn.rotation.set(x + (by === i ? spin.x : 0), y + (by === i ? spin.y : 0), z);
    psp.hold.position.set(P[0] + off[0] + 1.5 * wave(t, 8), -P[1] - off[1] + 3.2 * wave(t, 6, .4), -P[2] - off[2]); turn(psp, by === 0 ? 0 : 1, .05 * wave(t, 8, 1), .10 * wave(t, 12, .3), .035 * wave(t, 8, 2.2));
    tough.hold.position.y = -B[1] + upT + 6 * wave(t, 8, 2); turn(tough, 2, .03 * wave(t, 12, 1), pick(.34, .30) + .05 * wave(t, 12, 2.4), .02 * wave(t, 8));
    mac.hold.position.y = -M[1] + upM + 6 * wave(t, 8, 4.1); turn(mac, 3, .03 * wave(t, 12, 2), pick(-.34, -.30) + .05 * wave(t, 12, .7), -.02 * wave(t, 8, 1));
    const c = seg(p, 2.55, 3) * (1 - seg(p, 3.25, 3.8)); high += (c - high) * (1 - Math.exp(-dt * 2)); rise(high < .004 ? 0 : high, t, lm);
    if (quiet) return G.skip(dt, 1);
    G.frame(dt); gl.render(scene, cam);
  }

  // ---------------------------------------------------------------- time, speed, and stopping when nobody looks
  let raf = 0, last = 0, slow = 0, began = 0, drawn = 0; const times = [];
  function loop(ms) {
    raf = requestAnimationFrame(loop); const d = ms - last; if (d < 14) return; last = ms; if (!began) began = ms;
    progress = wanted(); draw(Math.min(.05, d / 1000)); if (++drawn === 2) { light.psp = t + .35; G.spark(0); onFirst?.(); }
    if (ms - began < 900) return;                                         // the first pictures are always slow
    times.push(d); if (times.length < 6) return; const usual = times.slice().sort((a, b) => a - b)[3]; times.shift();
    if (usual > 160) { stop(); return onTooSlow?.(); }                    // no graphics chip at all
    slow = usual > 25 ? slow + d : 0; if (slow < 1100) return;
    slow = 0; times.length = 0; began = ms;
    if (++level < LEVELS.length) { G.quality(LEVELS[level]); gl.setPixelRatio(LEVELS[level]); } else { stop(); onTooSlow?.(); }
  }
  const go = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); film?.play().catch(() => {}); } }, stop = () => { cancelAnimationFrame(raf); raf = 0; film?.pause(); };
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') mouse = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1]; if (spin.held) { const x = (e.clientX - spin.px) * .007, y = (e.clientY - spin.py) * .005; spin.px = e.clientX; spin.py = e.clientY; spin.y += x; spin.x = clamp(spin.x + y, -.9, .9); spin.vy = x * 40; spin.vx = y * 40; } }, { passive: true });
  machines.addEventListener('pointerdown', (e) => { spin.held = true; spin.px = e.clientX; spin.py = e.clientY; machines.setPointerCapture?.(e.pointerId); });
  for (const end of ['pointerup', 'pointercancel']) addEventListener(end, () => { spin.held = false; });
  const resize = () => { W = W0(); H = H0(); gl.setSize(W, H, false); lens(); };
  addEventListener('resize', resize); document.addEventListener('visibilitychange', () => { last = began = performance.now(); times.length = 0; });
  return {
    go, stop, moving, tall, get running() { return !!raf; }, get quality() { return LEVELS[level]; },
    still(p, seconds) { progress = p ?? wanted(); if (light.psp < 0) light.psp = 0; quiet = true; for (let i = 0; i < seconds * 10; i++) draw(.1); quiet = false; draw(1 / 30); }   // for the pictures that tools make
  };
}
