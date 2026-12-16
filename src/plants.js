// Plant kinds that look like plants. Each kind is built from a few geometries merged into one mesh per
// material, so a plant costs two or three draw calls. Leaves are textured planes with alpha test (three.js r170 casts
// alpha-tested shadows by itself, so the shadows have leaf shapes). The textures are drawn once, in whites and greys, and
// the material's colour tints them, so `color` still sets the leaves.
//   palm   a fan palm (Trachycarpus): fibrous trunk, fan leaves on petioles, upper ones upright, lower ones drooping, two dead
//          ones hanging; `stems` > 1 makes a clump (Chamaerops), outer stems shorter and leaning out
//   banana a green pseudostem with long arching paddle leaves, torn along the veins
//   fern   feathery arching fronds from the ground
//   shrub  a leafy bush: lumpy blobs with a leaf texture and a broken leafy outline
//   grass  tapered arching blades
// plantParts(T, kind, size, { color, stems }, seed) returns [{ geo, mat }] in plant coordinates (origin at the base, metres).

const TAU = Math.PI * 2, GOLD = 2.39996;
const texCache = new WeakMap(), matCache = new WeakMap();

function plantTex(T, kind) {
  let k = texCache.get(T); if (!k) texCache.set(T, (k = {}));
  if (k[kind]) return k[kind];
  const [W, H] = kind === 'fan' ? [512, 512] : kind === 'banana' ? [512, 128] : kind === 'frond' ? [512, 256] : [256, 256];
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const grey = (a, b) => { const v = Math.round(a + rnd() * (b - a)); return `rgb(${v},${v},${v})`; };
  if (kind === 'fan') { // a palmate leaf: ~30 pointed segments over 270°, joined near the middle, split at the tips; the gap (toward -x) is where the petiole meets it
    const cx = W / 2, cy = H / 2, R = W / 2 - 3, n = 30, A0 = -0.75 * Math.PI, A = 1.5 * Math.PI, hw = A / n * 0.5;
    g.fillStyle = grey(225, 235); g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R * 0.3, A0, A0 + A); g.closePath(); g.fill();
    for (let i = 0; i < n; i++) {
      const a = A0 + A * (i + 0.5) / n, Rt = R * (0.8 + 0.2 * rnd()), at = (r, d) => [cx + Math.cos(a + d) * r, cy + Math.sin(a + d) * r];
      g.fillStyle = grey(215, 255); g.beginPath(); g.moveTo(...at(R * 0.05, 0));
      g.quadraticCurveTo(...at(Rt * 0.55, -hw * 1.35), ...at(Rt, 0)); g.quadraticCurveTo(...at(Rt * 0.55, hw * 1.35), ...at(R * 0.05, 0)); g.fill();
      g.strokeStyle = 'rgba(0,0,0,0.16)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(...at(R * 0.06, 0)); g.lineTo(...at(Rt * 0.9, 0)); g.stroke();
      g.globalCompositeOperation = 'destination-out'; g.lineWidth = 2; g.beginPath(); g.moveTo(...at(Rt * (0.8 + 0.08 * rnd()), 0)); g.lineTo(...at(Rt + 3, 0)); g.stroke();
      g.globalCompositeOperation = 'source-over';
    }
  } else if (kind === 'banana') { // x along the leaf: narrow at the stalk, full width by 12 %, a rounded tip; pale midrib, veins, a few tears
    const hwOf = t => H / 2 * 0.96 * Math.min(1, t / 0.12) ** 0.6 * (t > 0.82 ? Math.sqrt(Math.max(0, 1 - ((t - 0.82) / 0.18) ** 2)) : 1);
    g.fillStyle = grey(200, 210); g.beginPath(); g.moveTo(0, H / 2);
    for (let i = 0; i <= 80; i++) g.lineTo(i / 80 * W, H / 2 - hwOf(i / 80));
    for (let i = 80; i >= 0; i--) g.lineTo(i / 80 * W, H / 2 + hwOf(i / 80));
    g.fill(); g.globalCompositeOperation = 'source-atop';
    for (let x0 = 6; x0 < W; x0 += 4) for (const sd of [-1, 1]) { g.strokeStyle = rnd() < 0.5 ? `rgba(0,0,0,${0.05 + 0.06 * rnd()})` : `rgba(255,255,255,${0.08 + 0.1 * rnd()})`; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, H / 2); g.lineTo(x0 + H * 0.3, H / 2 + sd * H / 2); g.stroke(); }
    g.fillStyle = 'rgb(245,245,225)'; g.fillRect(0, H / 2 - 3, W, 6);
    g.globalCompositeOperation = 'destination-out'; g.lineWidth = 2.5;
    for (let i = 0; i < 11; i++) { const x0 = W * (0.18 + 0.78 * rnd()), sd = rnd() < 0.5 ? -1 : 1; g.beginPath(); g.moveTo(x0, H / 2 + sd * H * 0.1); g.lineTo(x0 + H * 0.27, H / 2 + sd * H * 0.52); g.stroke(); }
    g.globalCompositeOperation = 'source-over';
  } else if (kind === 'frond') { // x along the frond: a rachis with leaflets on both sides, sloping forward, shorter at the base and the tip
    for (let t = 0.03; t < 0.985; t += 0.021) {
      const L = H / 2 * 0.95 * Math.min(1, 0.45 + t / 0.25) * (1 - t) ** 0.5, w = W * 0.021 * 0.5;
      for (const sd of [-1, 1]) {
        g.save(); g.translate(t * W, H / 2); g.rotate(sd * (Math.PI / 2 - 0.55)); g.fillStyle = grey(205, 250);
        g.beginPath(); g.ellipse(L / 2, 0, L / 2, w, 0, 0, TAU); g.fill(); g.restore();
      }
    }
    g.strokeStyle = 'rgb(150,150,140)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W, H / 2); g.stroke();
  } else if (kind === 'bush' || kind === 'bushA') { // small leaves; opaque on a mid grey (the body), or on transparent (the leafy outline)
    if (kind === 'bush') { g.fillStyle = 'rgb(120,120,120)'; g.fillRect(0, 0, W, H); }
    for (let i = 0; i < (kind === 'bush' ? 1100 : 650); i++) {
      const x = rnd() * W, y = rnd() * H, a = rnd() * TAU, l = 5 + 6 * rnd();
      for (const [dx, dy] of [[0, 0], [W, 0], [-W, 0], [0, H], [0, -H]]) { g.fillStyle = grey(kind === 'bush' ? 110 : 150, 240); g.beginPath(); g.ellipse(x + dx, y + dy, l, l * 0.45, a, 0, TAU); g.fill(); }
    }
  } else if (kind === 'bark') { // the fibrous trunk of a fan palm: brown, the bands of old leaf bases, hairy fibres
    g.fillStyle = 'rgb(96,72,50)'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 1800; i++) {
      const x = rnd() * W, y = rnd() * H, a = Math.PI / 2 + (rnd() - 0.5) * 1.4, l = 6 + 14 * rnd(), v = rnd();
      g.strokeStyle = v < 0.5 ? `rgba(45,32,22,${0.3 + 0.4 * rnd()})` : `rgba(160,128,90,${0.25 + 0.35 * rnd()})`; g.lineWidth = 1 + rnd();
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
    }
    for (let y = 16; y < H; y += 32) { g.strokeStyle = 'rgba(40,28,18,0.65)'; g.lineWidth = 3; g.beginPath(); for (let x = 0; x <= W; x += 16) g.lineTo(x, y + Math.sin(x * 0.05 + y) * 3); g.stroke(); }
  }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4;
  return (k[kind] = t);
}

function mats(T) { let m = matCache.get(T); if (!m) matCache.set(T, (m = {})); return m; }
const leafMat = (T, kind, c) => (mats(T)['leaf:' + kind + ':' + c] ||= new T.MeshStandardMaterial({ color: c, map: plantTex(T, kind), alphaTest: 0.5, side: T.DoubleSide, roughness: 0.8 }));
const texMat = (T, kind, c) => (mats(T)['tex:' + kind + ':' + c] ||= new T.MeshStandardMaterial({ color: c, map: plantTex(T, kind), roughness: 0.95 }));
const plainMat = (T, c, double) => (mats(T)['plain:' + c + ':' + !!double] ||= new T.MeshStandardMaterial({ color: c, roughness: 0.85, side: double ? T.DoubleSide : T.FrontSide }));
const shade = (T, c, k) => { const o = new T.Color(c); o.multiplyScalar(k); return o.getHex(); };

// indexed geometries with position, normal and uv, merged into one
function merge(T, gs) {
  let nv = 0, ni = 0; for (const g of gs) { nv += g.attributes.position.count; ni += g.index.count; }
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), idx = new Uint32Array(ni);
  let v = 0, i = 0;
  for (const g of gs) {
    pos.set(g.attributes.position.array, v * 3); nor.set(g.attributes.normal.array, v * 3); uv.set(g.attributes.uv.array, v * 2);
    const ix = g.index.array; for (let k = 0; k < ix.length; k++) idx[i + k] = ix[k] + v;
    i += ix.length; v += g.attributes.position.count; g.dispose();
  }
  const out = new T.BufferGeometry();
  out.setAttribute('position', new T.BufferAttribute(pos, 3)); out.setAttribute('normal', new T.BufferAttribute(nor, 3)); out.setAttribute('uv', new T.BufferAttribute(uv, 2));
  out.setIndex(new T.BufferAttribute(idx, 1)); out.computeBoundingSphere(); return out;
}
const scaleUV = (g, su, sv) => { const u = g.attributes.uv; for (let k = 0; k < u.count; k++) u.setXY(k, u.getX(k) * su, u.getY(k) * sv); return g; };

// a strip `len` long and `wid` wide along +x, leaving the origin at `elev` (radians above level) and bending down by `curl`
// over its length; `fold` lifts its edges along its normal (negative: the edges hang, a Λ), `taper` narrows it toward the tip
function strip(T, len, wid, elev, curl, { segs = 8, fold = 0, taper = 0 } = {}) {
  const g = new T.PlaneGeometry(len, wid, segs, 2); g.translate(len / 2, 0, 0); g.rotateX(-Math.PI / 2);
  const ds = len / segs, cx = [0], cy = [0]; let px = 0, py = 0;
  for (let i = 1; i <= segs; i++) { const am = elev - curl * (i - 0.5) / segs; px += Math.cos(am) * ds; py += Math.sin(am) * ds; cx.push(px); cy.push(py); }
  const p = g.attributes.position;
  for (let k = 0; k < p.count; k++) {
    const i = Math.round(p.getX(k) / ds), t = i / segs, am = elev - curl * t, zz = p.getZ(k) * (1 - taper * t), f = fold * Math.abs(zz) * 2;
    p.setXYZ(k, cx[i] - Math.sin(am) * f, cy[i] + Math.cos(am) * f, zz);
  }
  g.computeVertexNormals(); return g;
}
const place = (T, g, az, x, y, z) => { g.rotateY(az); g.translate(x, y, z); return g; };

function palm(T, s, c, stems, r01) {
  const n = Math.max(1, Math.min(7, Math.round(stems) || 1)), trunks = [], blades = [], dead = [], pets = [];
  for (let k = 0; k < n; k++) {
    const main = k === 0, sk = main ? 1 : 0.55 + 0.3 * r01(k + 40), th = 1.5 * s * sk;
    const laz = n === 1 ? r01(50) * TAU : main ? r01(50) * TAU : (k - 1) * TAU / (n - 1) + r01(k + 50), lean = main ? 0.05 : 0.32 + 0.15 * r01(k + 60);
    const off = main || n === 1 ? 0 : 0.2 * s;
    const m = new T.Matrix4().makeTranslation(Math.cos(laz) * off, 0, -Math.sin(laz) * off).multiply(new T.Matrix4().makeRotationY(laz)).multiply(new T.Matrix4().makeRotationZ(-lean));
    const rt = (main ? 0.11 : 0.085) * s, trunk = new T.CylinderGeometry(rt * 1.1, rt * 0.9, th, 12, 1, true); trunk.translate(0, th / 2, 0);
    scaleUV(trunk, 2, th / 0.45).applyMatrix4(m); trunks.push(trunk);
    const boot = new T.SphereGeometry(rt * 1.2, 12, 8); boot.scale(1, 1.2, 1); boot.translate(0, th, 0); scaleUV(boot, 2, 1).applyMatrix4(m); trunks.push(boot);
    const top = new T.Vector3(0, th + 0.04 * s, 0).applyMatrix4(m), nl = main ? 15 : 11;
    for (let i = 0; i < nl + (main ? 2 : 1); i++) {
      const old = i >= nl, u = old ? 1 : i / (nl - 1), az = i * GOLD + r01(i + 7 * k) * 0.5;
      const elev = old ? -1.25 - 0.2 * r01(i + 3) : 1.2 - 1.75 * u + 0.2 * (r01(i + 11 * k) - 0.5);
      const P = (0.3 + 0.15 * u) * s * sk, D = (0.8 + 0.25 * r01(i + 5)) * s * sk, droop = 0.18 + 0.2 * u;
      const pet = new T.CylinderGeometry(0.008 * s, 0.016 * s, P, 4); pet.translate(0, P / 2, 0); pet.rotateZ(elev - Math.PI / 2);
      place(T, pet, az, top.x, top.y, top.z); pets.push(pet);
      const b = new T.PlaneGeometry(D, D, 6, 6); b.rotateX(-Math.PI / 2);
      const p = b.attributes.position;
      for (let v = 0; v < p.count; v++) { const r = Math.hypot(p.getX(v), p.getZ(v)) / (D / 2); p.setY(v, -droop * D * r * r * 0.5); } // dished: the tips droop
      b.computeVertexNormals(); b.rotateZ(old ? -1.1 : elev * 0.55);
      b.translate(Math.cos(elev) * P, Math.sin(elev) * P, 0); place(T, b, az, top.x, top.y, top.z);
      (old ? dead : blades).push(b);
    }
  }
  return [
    { geo: merge(T, trunks), mat: texMat(T, 'bark', 0xffffff) },
    { geo: merge(T, pets), mat: plainMat(T, shade(T, c, 0.75)) },
    { geo: merge(T, blades), mat: leafMat(T, 'fan', c) },
    { geo: merge(T, dead), mat: leafMat(T, 'fan', 0x8a6a3c) },
  ];
}

function banana(T, s, c, r01) {
  const h = 0.75 * s, stem = new T.CylinderGeometry(0.06 * s, 0.09 * s, h, 10); stem.translate(0, h / 2, 0);
  const sucker = new T.CylinderGeometry(0.035 * s, 0.05 * s, h * 0.45, 8); sucker.translate(0.16 * s, h * 0.225, 0.05 * s);
  const blades = [];
  for (let i = 0; i < 9; i++) {
    const small = i >= 7, u = small ? 0.3 : i / 6, L = (small ? 0.5 : 1.1 + 0.3 * r01(i)) * s;
    const g = strip(T, L, (small ? 0.2 : 0.4) * s, 1.15 - 0.55 * u, 1.3 + 1.1 * u + 0.4 * r01(i + 3), { segs: 12, fold: -0.08 });
    if (small) place(T, g, i * 2.1 + r01(i + 7), 0.16 * s, h * 0.45, 0.05 * s); else place(T, g, i * GOLD + r01(i + 7) * 0.4, 0, h * (0.9 + 0.1 * r01(i + 9)), 0);
    blades.push(g);
  }
  return [{ geo: merge(T, [stem, sucker]), mat: plainMat(T, 0x7d8f4a) }, { geo: merge(T, blades), mat: leafMat(T, 'banana', c) }];
}

function fern(T, s, c, r01) {
  const fr = [];
  for (let i = 0; i < 16; i++) {
    const g = strip(T, (0.75 + 0.3 * r01(i)) * s, 0.42 * s, 0.95 + 0.4 * r01(i + 2), 1.7 + 0.6 * r01(i + 4), { segs: 10, fold: 0.12 });
    fr.push(place(T, g, i * GOLD + r01(i) * 0.4, 0, 0.03, 0));
  }
  return [{ geo: merge(T, fr), mat: leafMat(T, 'frond', c) }];
}

function grass(T, s, c, r01) {
  const a = [], b = [];
  for (let i = 0; i < 44; i++) {
    const g = strip(T, (0.5 + 0.35 * r01(i)) * s, 0.028 * s, 1.15 + 0.35 * r01(i + 7), 0.8 + 0.9 * r01(i + 13), { segs: 5, taper: 1, fold: 0.3 });
    const az = i * GOLD, rr = 0.06 * s * r01(i + 21);
    (i % 3 ? a : b).push(place(T, g, az, Math.cos(az) * rr, 0, -Math.sin(az) * rr));
  }
  return [{ geo: merge(T, a), mat: plainMat(T, c, true) }, { geo: merge(T, b), mat: plainMat(T, shade(T, c, 1.25), true) }];
}

function shrub(T, s, c, r01) {
  const inner = [], shell = [], seed = r01(1) * 100;
  const lump = v => 1 + 0.09 * Math.sin(v.x * 11 + v.y * 7 + seed) + 0.07 * Math.sin(v.z * 13 - v.x * 5 + seed * 2) + 0.05 * Math.sin(v.y * 17 + v.z * 9);
  for (const [bx, by, bz, br] of [[0, 0.36, 0, 0.42], [0.25, 0.27, -0.14, 0.3], [-0.22, 0.25, 0.15, 0.28], [0.05, 0.22, 0.26, 0.24]]) {
    for (const [arr, k] of [[inner, 1], [shell, 1.1]]) {
      const g = new T.SphereGeometry(br * s * k, 16, 12), p = g.attributes.position, v = new T.Vector3();
      for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const f = lump(v.clone().normalize()); p.setXYZ(i, v.x * f, v.y * f * 0.85, v.z * f); }
      g.computeVertexNormals(); scaleUV(g, 4, 2); g.translate(bx * s, by * s, bz * s); arr.push(g);
    }
  }
  return [{ geo: merge(T, inner), mat: texMat(T, 'bush', c) }, { geo: merge(T, shell), mat: leafMat(T, 'bushA', shade(T, c, 1.15)) }];
}

export function plantParts(T, kind, s = 1, { color, stems } = {}, seed = 0) {
  const r01 = k => { const v = Math.sin(seed * 12.9898 + k * 37.719 + 1.3) * 43758.5453; return v - Math.floor(v); }; // the same shape every time for the same spot
  if (kind === 'palm') return palm(T, s, color ?? 0x3d6b35, stems, r01);
  if (kind === 'banana') return banana(T, s, color ?? 0x5fae3b, r01);
  if (kind === 'fern') return fern(T, s, color ?? 0x2f6b34, r01);
  if (kind === 'grass') return grass(T, s, color ?? 0x8aa35a, r01);
  if (kind === 'shrub') return shrub(T, s, color ?? 0x3f7d3a, r01);
  return null;
}
