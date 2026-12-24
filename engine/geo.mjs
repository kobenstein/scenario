// engine/geo.mjs · builds triangles with smooth normals. Everything writes into one growing store (8 floats per point: position, normal, u, v).
// Forms: quad, box (bevelled: the bevel catches the light as a thin line), grid, loft (rings along a path: bodies, coats, hulls), tube, ell, extrude, lathe.
import { V, M, I34 } from './math.mjs';
const TAU = Math.PI * 2, spow = (c, e) => Math.sign(c) * Math.abs(c) ** e;
const CS = new Map(); const circle = (n) => { let c = CS.get(n); if (!c) { c = []; for (let k = 0; k <= n; k++) c.push([Math.cos(k / n * TAU), Math.sin(k / n * TAU)]); CS.set(n, c); } return c; };
export class Geo {
  constructor(nv) { this.v = new Float32Array(nv * 8); this.i = new Uint32Array(nv * 4); this.nv = 0; this.ni = 0; }
  reset() { this.nv = 0; this.ni = 0; }
  vert(x, y, z, nx, ny, nz, u = 0, w = 0) { const o = this.nv * 8, a = this.v; a[o] = x; a[o + 1] = y; a[o + 2] = z; a[o + 3] = nx; a[o + 4] = ny; a[o + 5] = nz; a[o + 6] = u; a[o + 7] = w; return this.nv++; }
  tri(a, b, c) { const o = this.ni; this.i[o] = a; this.i[o + 1] = b; this.i[o + 2] = c; this.ni += 3; }
  face(a, b, c, d) { this.tri(a, b, c); this.tri(a, c, d); }
  // four corners in order; uv 0..1 with v down, so a texture stands upright when p0 is its top left
  quad(p0, p1, p2, p3, uv = [0, 0, 1, 1]) { const n = V.norm(V.cross(V.sub(p1, p0), V.sub(p3, p0))), [a, b, c, d] = uv; this.face(this.vert(...p0, ...n, a, b), this.vert(...p1, ...n, c, b), this.vert(...p2, ...n, c, d), this.vert(...p3, ...n, a, d)); }
  // flat polygon (fan from its middle: star-shaped outlines only), points in 3D
  fan(pts, n = null) { const c = pts.reduce((a, p) => V.add(a, p), [0, 0, 0]).map((x) => x / pts.length); n = n || V.norm(V.cross(V.sub(pts[1], pts[0]), V.sub(pts[2], pts[0]))); const m = this.vert(...c, ...n, .5, .5), ids = pts.map((p) => this.vert(...p, ...n)); for (let k = 0; k < ids.length; k++) this.tri(m, ids[k], ids[(k + 1) % ids.length]); }
  box(m, [hx, hy, hz], b = .02) {
    b = Math.min(b, hx * .9, hy * .9, hz * .9); const id = {}, P = (sx, sy, sz, ax) => { const p = [sx * (ax === 0 ? hx : hx - b), sy * (ax === 1 ? hy : hy - b), sz * (ax === 2 ? hz : hz - b)], n = [ax === 0 ? sx : 0, ax === 1 ? sy : 0, ax === 2 ? sz : 0], u = ax === 0 ? p[2] : p[0], v = ax === 1 ? p[2] : p[1]; return this.vert(...M.p(m, p), ...M.v(m, n), u, v); };
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) id[`${x}${y}${z}`] = [P(x, y, z, 0), P(x, y, z, 1), P(x, y, z, 2)];
    const g = (x, y, z, a) => id[`${x}${y}${z}`][a];
    for (const s of [-1, 1]) { this.face(g(s, -1, -1, 0), g(s, 1, -1, 0), g(s, 1, 1, 0), g(s, -1, 1, 0)); this.face(g(-1, s, -1, 1), g(1, s, -1, 1), g(1, s, 1, 1), g(-1, s, 1, 1)); this.face(g(-1, -1, s, 2), g(1, -1, s, 2), g(1, 1, s, 2), g(-1, 1, s, 2)); }
    for (const a of [-1, 1]) for (const c of [-1, 1]) { this.face(g(a, c, -1, 0), g(a, c, 1, 0), g(a, c, 1, 1), g(a, c, -1, 1)); this.face(g(a, -1, c, 0), g(a, 1, c, 0), g(a, 1, c, 2), g(a, -1, c, 2)); this.face(g(-1, a, c, 1), g(1, a, c, 1), g(1, a, c, 2), g(-1, a, c, 2)); }
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) this.tri(...id[`${x}${y}${z}`]);
  }
  // rows of points (R rows, K points each) as one smooth skin. closed: the last point of a row meets the first. flip turns the normals
  grid(rows, { closed = false, flip = false, uv = null } = {}) {
    const R = rows.length, K = rows[0].length, b = this.nv, s = flip ? -1 : 1;
    for (let r = 0; r < R; r++) for (let k = 0; k < K; k++) { const p = rows[r][k], l = rows[r][closed ? (k ? k - 1 : K - 2) : Math.max(k - 1, 0)], q = rows[r][closed ? (k < K - 1 ? k + 1 : 1) : Math.min(k + 1, K - 1)], u = rows[Math.max(r - 1, 0)][k], d = rows[Math.min(r + 1, R - 1)][k];
      const ax = q[0] - l[0], ay = q[1] - l[1], az = q[2] - l[2], bx = d[0] - u[0], by = d[1] - u[1], bz = d[2] - u[2]; let nx = (ay * bz - az * by) * s, ny = (az * bx - ax * bz) * s, nz = (ax * by - ay * bx) * s; const L = Math.hypot(nx, ny, nz) || 1; this.vert(p[0], p[1], p[2], nx / L, ny / L, nz / L, uv ? uv(r, k)[0] : k / (K - 1), uv ? uv(r, k)[1] : r / (R - 1)); }
    for (let r = 0; r < R - 1; r++) for (let k = 0; k < K - 1; k++) { const a = b + r * K + k; this.face(a, a + 1, a + K + 1, a + K); }
    return b;
  }
  // rings: { o: centre, x: vector of the half width, z: vector of the half depth, n: 2 round .. 5 boxy, f: (angle) => scale (folds) }. dome0 / dome1: rounded ends of that height
  loft(rings, { seg = 14, dome0 = 0, dome1 = 0, cap0 = true, cap1 = true } = {}) {
    const C = circle(seg), row = (r, k = 1, lift = null) => C.map(([c, s], j) => { const e = 2 / (r.n || 2), a = spow(c, e) * k, b = spow(s, e) * k, f = r.f ? r.f(j / seg * TAU) : 1; return [r.o[0] + (r.x[0] * a + r.z[0] * b) * f + (lift ? lift[0] : 0), r.o[1] + (r.x[1] * a + r.z[1] * b) * f + (lift ? lift[1] : 0), r.o[2] + (r.x[2] * a + r.z[2] * b) * f + (lift ? lift[2] : 0)]; });
    const rows = [], n = rings.length, D0 = V.norm(V.sub(rings[0].o, rings[1].o)), D1 = V.norm(V.sub(rings[n - 1].o, rings[n - 2].o));
    if (dome0) for (const a of [1.45, 1.05, .6]) rows.push(row(rings[0], Math.cos(a), V.mul(D0, dome0 * Math.sin(a)))); else if (cap0) rows.push(row(rings[0], .02), row(rings[0], .97));
    for (const r of rings) rows.push(row(r));
    if (dome1) for (const a of [.6, 1.05, 1.45]) rows.push(row(rings[n - 1], Math.cos(a), V.mul(D1, dome1 * Math.sin(a)))); else if (cap1) rows.push(row(rings[n - 1], .97), row(rings[n - 1], .02));
    return this.grid(rows, { closed: true, flip: V.dot(V.cross(rings[n >> 1].x, rings[n >> 1].z), V.sub(rings[n - 1].o, rings[0].o)) < 0 });
  }
  // a limb: points and radii, smoothed between, frames carried along so nothing twists. flat: depth / width of the section
  tube(pts, rad, { seg = 10, sub = 3, flat = 1, side = null, round = true, n = 2 } = {}) {
    const P = [], R = [], N = pts.length, g = (i) => pts[Math.min(Math.max(i, 0), N - 1)], gr = (i) => rad[Math.min(Math.max(i, 0), N - 1)], cr = (a, b, c, d, u) => .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u);
    if (N === 2) { P.push(...pts); R.push(...rad); } else for (let i = 0; i < N - 1; i++) for (let k = 0; k < sub + (i === N - 2 ? 1 : 0); k++) { const u = k / sub; P.push([0, 1, 2].map((d) => cr(g(i - 1)[d], g(i)[d], g(i + 1)[d], g(i + 2)[d], u))); R.push(gr(i) + (gr(i + 1) - gr(i)) * u); }
    let T = V.norm(V.sub(P[1], P[0])), S = side || (Math.abs(T[1]) < .9 ? [0, 1, 0] : [0, 0, 1]); S = V.norm(V.sub(S, V.mul(T, V.dot(S, T)))); const rings = [];
    for (let i = 0; i < P.length; i++) { const t = V.norm(V.sub(P[Math.min(i + 1, P.length - 1)], P[Math.max(i - 1, 0)])); S = V.norm(V.sub(S, V.mul(t, V.dot(S, t)))); const B = V.cross(t, S); rings.push({ o: P[i], x: V.mul(S, R[i]), z: V.mul(B, R[i] * flat), n }); }
    this.loft(rings, { seg, dome0: round ? R[0] * .9 : 0, dome1: round ? R[R.length - 1] * .9 : 0 });
  }
  ell(m, [rx, ry, rz], { seg = 14, rows = 9 } = {}) { const g = [], C = circle(seg); for (let r = 0; r <= rows; r++) { const a = -Math.PI / 2 + (.02 + .96 * r / rows) * Math.PI, y = Math.sin(a), k = Math.cos(a); g.push(C.map(([c, s]) => M.p(m, [c * k * rx, y * ry, s * k * rz]))); } this.grid(g, { closed: true, flip: true }); }
  lathe(prof, m, { seg = 18 } = {}) { const C = circle(seg); this.grid(prof.map(([r, y]) => C.map(([c, s]) => M.p(m, [c * Math.max(r, .0005), y, s * Math.max(r, .0005)]))), { closed: true, flip: true }); }
  // outline [[x, y], ...] in the plane of m, pushed out along its z by d. Any simple polygon
  extrude(poly, m, d, { front = true, back = true, sides = true } = {}) {
    const T = ears(poly), A = V.norm(M.Z(m)), P = (p, z) => M.p(m, [p[0], p[1], z]); for (const [z, n, on] of [[0, V.mul(A, -1), front], [d, A, back]]) if (on) { const b = this.nv; for (const p of poly) this.vert(...P(p, z), ...n, p[0], p[1]); for (const t of T) this.tri(b + t[0], b + t[1], b + t[2]); }
    if (sides) { let ar = 0; poly.forEach((p, i) => { const q = poly[(i + 1) % poly.length]; ar += p[0] * q[1] - q[0] * p[1]; }); const s = ar > 0 ? 1 : -1; poly.forEach((p, i) => { const q = poly[(i + 1) % poly.length], n = V.norm(M.v(m, [(q[1] - p[1]) * s, (p[0] - q[0]) * s, 0])); this.face(this.vert(...P(p, 0), ...n, 0, 0), this.vert(...P(q, 0), ...n, 1, 0), this.vert(...P(q, d), ...n, 1, 1), this.vert(...P(p, d), ...n, 0, 1)); }); }
  }
}
function ears(p) { // ear clipping, enough for hand-drawn outlines
  const n = p.length, id = [...p.keys()], out = []; let ar = 0; for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n]; ar += a[0] * b[1] - b[0] * a[1]; } const s = ar > 0 ? 1 : -1, cr = (a, b, c) => ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) * s; let guard = 0;
  while (id.length > 3 && guard++ < 5000) { let ok = false; for (let i = 0; i < id.length; i++) { const a = id[(i + id.length - 1) % id.length], b = id[i], c = id[(i + 1) % id.length]; if (cr(p[a], p[b], p[c]) <= 0) continue; let inside = false; for (const q of id) if (q !== a && q !== b && q !== c && cr(p[a], p[b], p[q]) >= 0 && cr(p[b], p[c], p[q]) >= 0 && cr(p[c], p[a], p[q]) >= 0) { inside = true; break; } if (inside) continue; out.push([a, b, c]); id.splice(i, 1); ok = true; break; } if (!ok) break; }
  out.push(id.slice(0, 3)); return out;
}
