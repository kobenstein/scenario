// engine/math.mjs · vectors, 3x4 transforms, time helpers. Plain arrays, no state.
export const V = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k], mad: (a, b, k) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len: (a) => Math.hypot(a[0], a[1], a[2]), dist: (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]),
  norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, mix: (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u],
};
// a transform is 12 numbers, row by row: x' = m0 x + m1 y + m2 z + m3 ...
export const I34 = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
export const M = {
  at: (x, y, z) => [1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z], scale: (x, y = x, z = x) => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0],
  rx: (a) => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, 0, c, -s, 0, 0, s, c, 0]; }, ry: (a) => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, s, 0, 0, 1, 0, 0, -s, 0, c, 0]; }, rz: (a) => { const c = Math.cos(a), s = Math.sin(a); return [c, -s, 0, 0, s, c, 0, 0, 0, 0, 1, 0]; },
  mul: (...m) => m.reduce((a, b) => { const r = new Array(12); for (let i = 0; i < 3; i++) { for (let j = 0; j < 4; j++) r[4 * i + j] = a[4 * i] * b[j] + a[4 * i + 1] * b[4 + j] + a[4 * i + 2] * b[8 + j]; r[4 * i + 3] += a[4 * i + 3]; } return r; }),
  p: (m, q) => [m[0] * q[0] + m[1] * q[1] + m[2] * q[2] + m[3], m[4] * q[0] + m[5] * q[1] + m[6] * q[2] + m[7], m[8] * q[0] + m[9] * q[1] + m[10] * q[2] + m[11]], v: (m, q) => [m[0] * q[0] + m[1] * q[1] + m[2] * q[2], m[4] * q[0] + m[5] * q[1] + m[6] * q[2], m[8] * q[0] + m[9] * q[1] + m[10] * q[2]],
  axes: (x, y, z, o) => [x[0], y[0], z[0], o[0], x[1], y[1], z[1], o[1], x[2], y[2], z[2], o[2]], X: (m) => [m[0], m[4], m[8]], Y: (m) => [m[1], m[5], m[9]], Z: (m) => [m[2], m[6], m[10]], O: (m) => [m[3], m[7], m[11]],
};
export const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, lerp = (a, b, u) => a + (b - a) * u, smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }, prog = (t, a, b) => clamp((t - a) / (b - a)), TAU = Math.PI * 2;
export const ease = { inOut: (u) => { u = clamp(u); return u * u * u * (u * (u * 6 - 15) + 10); }, out: (u) => 1 - (1 - clamp(u)) ** 3, outQ: (u) => 1 - (1 - clamp(u)) ** 5, in: (u) => clamp(u) ** 3, back: (u, s = 1.6) => { u = clamp(u) - 1; return u * u * ((s + 1) * u + s) + 1; } };
// a hit that settles: 0 before t0, then a damped spring to 1
export const spring = (t, t0, f = 2.2, z = .42) => { const x = t - t0; if (x <= 0) return 0; const w = TAU * f, d = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * x) * (Math.cos(d * x) + z * w / d * Math.sin(d * x)); };
// smooth curve through keys [[t, value | [values]], ...] without overshoot (monotone cubic): camera and body paths have no corners and never stop at a key by accident
export function curve(keys) {
  const n = keys.length, T = keys.map((k) => k[0]), A = keys.map((k) => Array.isArray(k[1]) ? k[1] : [k[1]]), dim = A[0].length, S = A.map(() => new Array(dim).fill(0)), one = !Array.isArray(keys[0][1]);
  for (let d = 0; d < dim; d++) { const s = []; for (let i = 0; i < n - 1; i++) s.push((A[i + 1][d] - A[i][d]) / (T[i + 1] - T[i])); for (let i = 0; i < n; i++) { if (i === 0 || i === n - 1) { S[i][d] = keys[i][2] === 'go' ? s[Math.min(i, n - 2)] : 0; continue; } const a = s[i - 1], b = s[i]; if (a * b <= 0) { S[i][d] = 0; continue; } const h0 = T[i] - T[i - 1], h1 = T[i + 1] - T[i], w1 = 2 * h1 + h0, w2 = h1 + 2 * h0; S[i][d] = (w1 + w2) / (w1 / a + w2 / b); } }
  return (t) => { let i = 0; if (t <= T[0]) i = -1; else if (t >= T[n - 1]) i = n - 1; else while (i < n - 2 && t >= T[i + 1]) i++; let r; if (i < 0) r = A[0].map((v, d) => v + S[0][d] * (keys[0][2] === 'go' ? t - T[0] : 0)); else if (i >= n - 1) r = A[n - 1].map((v, d) => v + S[n - 1][d] * (keys[n - 1][2] === 'go' ? t - T[n - 1] : 0)); else { const h = T[i + 1] - T[i], u = (t - T[i]) / h, u2 = u * u, u3 = u2 * u; r = A[i].map((v, d) => (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * h * S[i][d] + (-2 * u3 + 3 * u2) * A[i + 1][d] + (u3 - u2) * h * S[i + 1][d]); } return one ? r[0] : r; };
}
export const rand = (seed) => { let s = (seed * 2654435761 + 12345) >>> 0; return () => { s = (Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9) >>> 0; const x = (s ^ (s >>> 13)) >>> 0; return x / 4294967296; }; };
export const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
// slow, smooth, endless wander (-1..1): life in things that stand still
export const wander = (t, seed = 0) => .5 * Math.sin(t * 1.13 + seed * 5.1) + .3 * Math.sin(t * 1.97 + seed * 2.3 + 1) + .2 * Math.sin(t * 3.1 + seed * 7.7 + 2);
