// solid.c · film 126 · a small CPU ray caster (WASM SIMD, 4 rays at a time) for forms that are lit by real light: the robot, hands,
// the figures, rooms in section, the city. The look is illustration, not CGI: matte ramps, no speculars, light that breaks up into stipple.
// Boxes are intersected exactly, everything round is a signed distance field (tapered capsules, ellipsoids, lofts, …) with smooth unions.
// Everything is set per frame from lib/solid.mjs through the struct arrays below. Build: bash lib/solid/build.sh (clang + wasm-ld).
#include <wasm_simd128.h>
typedef unsigned char u8; typedef unsigned int u32; typedef int i32;
typedef float f4 __attribute__((__vector_size__(16), __aligned__(16)));
typedef i32 i4 __attribute__((__vector_size__(16), __aligned__(16)));
#define INL static inline __attribute__((always_inline))
#define EX(n) __attribute__((export_name(n)))
INL f4 S1(float x) { return (f4){x, x, x, x}; }
INL i4 I1(i32 x) { return (i4){x, x, x, x}; }
INL f4 sqrt4(f4 x) { return (f4)wasm_f32x4_sqrt((v128_t)x); }
INL f4 min4(f4 a, f4 b) { return (f4)wasm_f32x4_pmin((v128_t)a, (v128_t)b); }
INL f4 max4(f4 a, f4 b) { return (f4)wasm_f32x4_pmax((v128_t)a, (v128_t)b); }
INL f4 abs4(f4 a) { return (f4)wasm_f32x4_abs((v128_t)a); }
INL f4 floor4(f4 a) { return (f4)wasm_f32x4_floor((v128_t)a); }
INL f4 round4(f4 a) { return (f4)wasm_f32x4_nearest((v128_t)a); }
INL f4 sel(i4 m, f4 a, f4 b) { return (f4)wasm_v128_bitselect((v128_t)a, (v128_t)b, (v128_t)m); }
INL i4 seli(i4 m, i4 a, i4 b) { return (i4)wasm_v128_bitselect((v128_t)a, (v128_t)b, (v128_t)m); }
INL int any(i4 m) { return wasm_v128_any_true((v128_t)m); }
INL int all(i4 m) { return wasm_i32x4_all_true((v128_t)m); }
INL f4 sat4(f4 x) { return min4(max4(x, S1(0)), S1(1)); }
INL f4 mix4(f4 a, f4 b, f4 t) { return a + (b - a) * t; }
INL f4 ss4(f4 x) { return x * x * (S1(3) - S1(2) * x); }
INL float fsqrt(float x) { return __builtin_sqrtf(x); }
INL float ffloor(float x) { return __builtin_floorf(x); }
INL float fabs1(float x) { return __builtin_fabsf(x); }
INL float minf(float a, float b) { return a < b ? a : b; }
INL float maxf(float a, float b) { return a > b ? a : b; }
INL float satf(float x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
INL f4 sin4(f4 x) { x = x * S1(.15915494f); x = x - round4(x); f4 y = S1(8) * x - S1(16) * x * abs4(x); return S1(.225f) * (y * abs4(y) - y) + y; }
INL f4 exp4(f4 x) { // e^x, good to ~1e-3
  x = max4(x, S1(-60)) * S1(1.44269504f); f4 f = floor4(x), r = x - f; i4 i = (i4)wasm_i32x4_trunc_sat_f32x4((v128_t)f);
  f4 p = S1(1.f) + r * (S1(.6951786f) + r * (S1(.2276f) + r * S1(.0782f)));
  return p * (f4)((i + 127) << 23);
}
typedef struct { f4 x, y, z; } v3;
INL v3 V3(f4 x, f4 y, f4 z) { v3 r = {x, y, z}; return r; }
INL v3 vadd(v3 a, v3 b) { return V3(a.x + b.x, a.y + b.y, a.z + b.z); }
INL v3 vsub(v3 a, v3 b) { return V3(a.x - b.x, a.y - b.y, a.z - b.z); }
INL v3 vmul(v3 a, f4 s) { return V3(a.x * s, a.y * s, a.z * s); }
INL f4 vdot(v3 a, v3 b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
INL f4 vlen(v3 a) { return sqrt4(vdot(a, a)); }

#define W_MAX 1920
#define H_MAX 1080
#define TS 16
#define MAXP 4096
#define MAXM 2048
#define MAXL 24
#define MAXG 32
#define MAXLOFT 768
#define NSEG 8
#define NSZ 512
#define TEXBYTES (48 * 1024 * 1024)
#define MAXT 24
#define MAXLIST 512
#define BIG 1e9f
enum { T_CAP = 0, T_ELL, T_RBOX, T_BOX, T_CYL, T_TORUS, T_LOFT, T_ARC };
enum { OP_UNION = 0, OP_SUB, OP_PAINT };
enum { F_VIS = 1, F_SHADOW = 2, F_NOAO = 4, F_AXIS = 8, F_HOLE = 32 };
enum { M_UNLIT = 1, M_GLOW = 2, M_HOLLOW = 4, M_NOSHADOW = 8, M_NOFOG = 16, M_TEXALPHA = 32 };

typedef struct {
  i32 type, group, op, mat, flags; float k; i32 spl; i32 gate; // 8
  float m[12];                                                  // world -> local, rows
  float p[16];
  float bc[3], br;                                              // bounding sphere
  float rc[4];                                                  // screen rect of boxes (px)
  float lo[3]; float pad2;                                      // ray origin in local space (boxes)
} Prim; // 48 words
typedef struct {
  float alb[3], stip; float emi[3], wrap; float rim[3], rimp; i32 flags, pat, tex, faces;
  float pp[8]; float col2[3], amb; float tm[4]; float sh[3], shk; float ex[4];
} Mat; // 40 words
typedef struct {
  i32 type, shadow, gobo, group; float pos[3], range; float dir[3], size; float col[3], cosI; float zmin[3], cosO; float zmax[3], stip;
  float gc[3], gw; float gu[3], gh; float gv[3], gm; float nx, ny, wrap, pw; float maxd, soft, pad[6];
} Light; // 48 words
typedef struct { float pos[3], r; float col[3], a; i32 group; float pad[3]; } Spot; // 12 words

static Prim prims[MAXP]; static Mat mats[MAXM]; static Light lights[MAXL]; static Spot spots[MAXG];
static float splines[MAXLOFT][NSEG][16] __attribute__((aligned(16)));
static float env[96] __attribute__((aligned(16)));
static u8 color[W_MAX * H_MAX * 4] __attribute__((aligned(16)));
static float tbuf[W_MAX * H_MAX]; static i32 idbuf[W_MAX * H_MAX];
static u8 edgeb[W_MAX * H_MAX * 4];
static float noise[NSZ * NSZ];
static u8 texmem[TEXBYTES]; static i32 texinfo[MAXT][32]; // w, h, levels, off[]
static struct { float c[2][4]; i32 has[2]; } tcl[(W_MAX / TS + 2) * (H_MAX / TS + 2)];
static i32 stats[8];
EX("p_prims") void *p_prims(void) { return prims; }
EX("p_mats") void *p_mats(void) { return mats; }
EX("p_lights") void *p_lights(void) { return lights; }
EX("p_spots") void *p_spots(void) { return spots; }
EX("p_splines") void *p_splines(void) { return splines; }
EX("p_env") void *p_env(void) { return env; }
EX("p_color") void *p_color(void) { return color; }
EX("p_t") void *p_t(void) { return tbuf; }
EX("p_id") void *p_id(void) { return idbuf; }
EX("p_edge") void *p_edge(void) { return edgeb; }
EX("p_noise") void *p_noise(void) { return noise; }
EX("p_tex") void *p_tex(void) { return texmem; }
EX("p_texinfo") void *p_texinfo(void) { return texinfo; }
EX("p_stats") void *p_stats(void) { return stats; }

// env layout (floats): 0 o, 3 R, 6 U, 9 F, 12..14 ax bx cx, 15..17 ay by cy (pixel -> image plane), 18..20, 21..23 inverse (image plane -> pixel),
// 24 pxAng, 25 exposure, 26..28 ambTop, 29..31 ambBot, 32..34 fogCol, 35 fogDensity, 36 fogStart, 37 nPrims, 38 nLights, 39 nSpots, 40 noise ox, 41 noise oy,
// 42 aoStrength, 43 aoRadius, 44 rim gain, 45 stipple gain, 46 noise scale, 47..49 ambient side dir, 50 ambient side amount, 51..53 fog height: y0, falloff, amount
#define E_O 0
#define E_R 3
#define E_U 6
#define E_F 9

// ------------------------------------------------------------------ distance functions
INL v3 toL(const float *m, v3 p) {
  return V3(S1(m[0]) * p.x + S1(m[1]) * p.y + S1(m[2]) * p.z + S1(m[3]), S1(m[4]) * p.x + S1(m[5]) * p.y + S1(m[6]) * p.z + S1(m[7]), S1(m[8]) * p.x + S1(m[9]) * p.y + S1(m[10]) * p.z + S1(m[11]));
}
INL f4 smin4(f4 a, f4 b, float k) { f4 h = max4(S1(k) - abs4(a - b), S1(0)) * S1(1.f / k); return min4(a, b) - h * h * S1(k * .25f); }
static f4 loft4(const Prim *P, v3 q) {
  // p: 0 L, 1 nseg, 2 capTop, 3 capBottom, 4 rounding, 5 squareness flag, 6 flute amp, 7 flute phase, 8 flute y0, 9 flute y1, 10 flute n1, 11 disp amp, 12 disp freq, 13 disp seed
  const float *p = P->p; const float L = p[0], rr = p[4]; const int ns = (int)p[1];
  f4 lo = S1(p[3] > 0 ? 0 : rr), hi = S1(p[2] > 0 ? L : L - rr);
  f4 yc = min4(max4(q.y, lo), hi), dy = q.y - yc;
  f4 u = yc * S1((float)ns / L); f4 rx, rz, ox, oz, dr;
  { f4 a[4]; float d[4];
    for (int l = 0; l < 4; l++) {
      int s = (int)u[l]; if (s < 0) s = 0; if (s > ns - 1) s = ns - 1; float f = u[l] - (float)s; const f4 *c = (const f4 *)splines[P->spl][s];
      a[l] = ((c[0] * S1(f) + c[1]) * S1(f) + c[2]) * S1(f) + c[3];
      f4 dd = (c[0] * S1(3 * f) + S1(2) * c[1]) * S1(f) + c[2]; float g = maxf(fabs1(dd[0]) + fabs1(dd[2]), fabs1(dd[1]) + fabs1(dd[3])) * (float)ns / L; d[l] = 1.f / fsqrt(1.f + g * g);
    }
    f4 t0 = __builtin_shufflevector(a[0], a[1], 0, 1, 4, 5), t1 = __builtin_shufflevector(a[2], a[3], 0, 1, 4, 5), t2 = __builtin_shufflevector(a[0], a[1], 2, 3, 6, 7), t3 = __builtin_shufflevector(a[2], a[3], 2, 3, 6, 7);
    rx = __builtin_shufflevector(t0, t1, 0, 2, 4, 6); rz = __builtin_shufflevector(t0, t1, 1, 3, 5, 7); ox = __builtin_shufflevector(t2, t3, 0, 2, 4, 6); oz = __builtin_shufflevector(t2, t3, 1, 3, 5, 7);
    dr = (f4){d[0], d[1], d[2], d[3]}; }
  f4 x = q.x - ox, z = q.z - oz;
  if (p[6] != 0) { // folds: the radius waves round the axis, stronger towards y0
    f4 nx = x / rx, nz = z / rz, il = S1(1) / max4(sqrt4(nx * nx + nz * nz), S1(1e-4f)); nx = nx * il; nz = nz * il;
    f4 c2 = nx * nx - nz * nz, s2 = S1(2) * nx * nz, c4 = c2 * c2 - s2 * s2, s4 = S1(2) * c2 * s2; f4 c3 = c2 * nx - s2 * nz, s3 = s2 * nx + c2 * nz;
    f4 c7 = c4 * c3 - s4 * s3, s7 = s4 * c3 + c4 * s3; f4 c11 = c7 * c4 - s7 * s4, s11 = s7 * c4 + c7 * s4;
    float ph = p[7];
    f4 w = sat4((q.y - S1(p[9])) * S1(1.f / (p[8] - p[9]))); f4 a1 = sin4(S1(ph)), b1 = sin4(S1(ph + 1.5708f)), a2 = sin4(S1(ph * 1.7f + 1)), b2 = sin4(S1(ph * 1.7f + 2.5708f));
    f4 fl = S1(1) + S1(p[6]) * w * (S1(.62f) * (c7 * b1 - s7 * a1) + S1(.38f) * (c11 * b2 - s11 * a2) + S1(.3f) * (c3 * b2 + s3 * a1)); rx = rx * fl; rz = rz * fl;
  }
  if (rr > 0) { rx = max4(rx - S1(rr), S1(1e-3f)); rz = max4(rz - S1(rr), S1(1e-3f)); }
  f4 qx = x / rx, qz = z / rz, d;
  i4 out = abs4(dy) > S1(0);
  f4 k0, g;
  if (p[5] > .5f) { f4 a = qx * qx, b = qz * qz; k0 = sqrt4(sqrt4(a * a + b * b)); f4 ik3 = S1(1) / max4(k0 * k0 * k0, S1(1e-6f)); f4 gx = abs4(qx) * a / rx, gz = abs4(qz) * b / rz; g = sqrt4(gx * gx + gz * gz) * ik3; }
  else { k0 = sqrt4(qx * qx + qz * qz); f4 gx = qx / rx, gz = qz / rz; g = sqrt4(gx * gx + gz * gz) / max4(k0, S1(1e-5f)); }
  f4 d2 = (k0 - S1(1)) / max4(g, S1(1e-4f)) * dr; // distance in the slice plane, corrected for the slope
  d2 = max4(d2, -min4(rx, rz));
  f4 capv = sel(dy > S1(0), S1(p[2]), S1(p[3]));
  f4 flat = sqrt4(max4(d2, S1(0)) * max4(d2, S1(0)) + dy * dy);
  { // flat ends: inside, the end faces also bound the distance
    f4 ends = max4(sel(I1(p[2] > 0 ? -1 : 0), S1(-BIG), q.y - S1(L - rr)), sel(I1(p[3] > 0 ? -1 : 0), S1(-BIG), S1(rr) - q.y)); d = sel(out, flat, max4(d2, ends)); }
  i4 dome = out & (capv > S1(0));
  if (any(dome)) { f4 cv = max4(capv, S1(1e-3f)), qy = dy / cv, e0 = sqrt4(k0 * k0 + qy * qy), gxz = k0 * g, gy = qy / cv, e1 = sqrt4(gxz * gxz + gy * gy); d = sel(dome, e0 * (e0 - S1(1)) / max4(e1, S1(1e-4f)), d); }
  if (rr > 0) d = d - S1(rr);
  if (p[11] != 0) { float f = p[12], s = p[13]; d = d - S1(p[11]) * (sin4(q.x * S1(f) + S1(s) + S1(1.7f) * sin4(q.z * S1(f * .7f) + S1(s * 1.3f))) * sin4(q.z * S1(f * 1.13f) + S1(s * .7f) + S1(1.3f) * sin4(q.y * S1(f * .8f)))); }
  return d;
}
static f4 sdf4(const Prim *P, v3 w) {
  const float *p = P->p;
  switch (P->type) {
  case T_CAP: { // a (0..2) ra (3) ba (4..6) rb-ra (7) 1/|ba|^2 (8)
    f4 x = w.x - S1(p[0]), y = w.y - S1(p[1]), z = w.z - S1(p[2]); f4 h = sat4((x * S1(p[4]) + y * S1(p[5]) + z * S1(p[6])) * S1(p[8]));
    x = x - S1(p[4]) * h; y = y - S1(p[5]) * h; z = z - S1(p[6]) * h; return (sqrt4(x * x + y * y + z * z) - S1(p[3]) - S1(p[7]) * h) * S1(p[9]); }
  case T_ELL: { v3 q = toL(P->m, w); f4 ax = q.x * S1(p[3]), ay = q.y * S1(p[4]), az = q.z * S1(p[5]); f4 k0 = sqrt4(ax * ax + ay * ay + az * az), bx = ax * S1(p[3]), by = ay * S1(p[4]), bz = az * S1(p[5]); return k0 * (k0 - S1(1)) / max4(sqrt4(bx * bx + by * by + bz * bz), S1(1e-4f)); }
  case T_RBOX: case T_BOX: { v3 q = toL(P->m, w); float r = p[3]; f4 x = abs4(q.x) - S1(p[0] - r), y = abs4(q.y) - S1(p[1] - r), z = abs4(q.z) - S1(p[2] - r);
    f4 ax = max4(x, S1(0)), ay = max4(y, S1(0)), az = max4(z, S1(0)); f4 d = sqrt4(ax * ax + ay * ay + az * az) + min4(max4(x, max4(y, z)), S1(0)) - S1(r);
    if (p[4] != 0) { float f = p[5], s = p[6]; d = d - S1(p[4]) * (sin4(q.x * S1(f) + S1(s) + S1(1.9f) * sin4(q.z * S1(f * .63f) + S1(s * 1.3f))) * sin4(q.z * S1(f * 1.21f) + S1(s * .7f) + S1(1.6f) * sin4(q.x * S1(f * .55f) + S1(s)))) * sat4(q.y * S1(8.f) + S1(1)); d = d * S1(.8f); }
    return d; }
  case T_CYL: { v3 q = toL(P->m, w); float r = p[2]; f4 a = sqrt4(q.x * q.x + q.z * q.z) - S1(p[0] - r), b = abs4(q.y) - S1(p[1] - r); f4 ma = max4(a, S1(0)), mb = max4(b, S1(0)); return min4(max4(a, b), S1(0)) + sqrt4(ma * ma + mb * mb) - S1(r); }
  case T_TORUS: { v3 q = toL(P->m, w); f4 a = sqrt4(q.x * q.x + q.z * q.z) - S1(p[0]); f4 b = q.y; return sqrt4(a * a + b * b) - S1(p[1]); }
  case T_LOFT: { f4 dx = w.x - S1(P->bc[0]), dy = w.y - S1(P->bc[1]), dz = w.z - S1(P->bc[2]); f4 lb = sqrt4(dx * dx + dy * dy + dz * dz) - S1(P->br); if (all(lb > S1(P->k + .05f))) return lb; return loft4(P, toL(P->m, w)); }
  case T_ARC: { // capped torus in the local xy plane: R (0) r (1) sin,cos of the half aperture (2,3), opening round +y
    v3 q = toL(P->m, w); f4 ax = abs4(q.x), sx = S1(p[2]), cx = S1(p[3]); f4 k = sel(cx * ax > sx * q.y, ax * sx + q.y * cx, sqrt4(ax * ax + q.y * q.y)); return sqrt4(max4(vdot(q, q) + S1(p[0] * p[0]) - S1(2 * p[0]) * k, S1(0))) - S1(p[1]); }
  }
  return S1(BIG);
}
static f4 map4(const i32 *L, int n, v3 p) {
  f4 best = S1(BIG), gd = S1(BIG); int g = -1;
  for (int i = 0; i < n; i++) {
    const Prim *P = &prims[L[i]]; if (P->op == OP_PAINT) continue;
    if (P->group != g) { best = min4(best, gd); gd = S1(BIG); g = P->group; }
    f4 d = sdf4(P, p);
    if (P->op == OP_UNION) gd = P->k > 0 ? smin4(gd, d, P->k) : min4(gd, d); else gd = P->k > 0 ? -smin4(-gd, d, P->k) : max4(gd, -d);
  }
  return min4(best, gd);
}
static f4 mapid4(const i32 *L, int n, v3 p, i4 *id) { // like map4, plus which primitive owns the surface
  f4 best = S1(BIG), gd = S1(BIG), nd = S1(BIG); i4 bi = I1(-1), gi = I1(-1); int g = -1;
  for (int i = 0; i <= n; i++) {
    const Prim *P = i < n ? &prims[L[i]] : 0; if (P && P->op == OP_PAINT) continue;
    if (!P || P->group != g) { i4 m = gd < best; bi = seli(m, gi, bi); best = min4(best, gd); if (!P) break; gd = nd = S1(BIG); gi = I1(-1); g = P->group; }
    f4 d = sdf4(P, p);
    if (P->op == OP_UNION) { i4 m = d < nd; gi = seli(m, I1(L[i]), gi); nd = min4(nd, d); gd = P->k > 0 ? smin4(gd, d, P->k) : min4(gd, d); }
    else { i4 m = -d > gd - S1(1e-4f); gi = seli(m, I1(L[i]), gi); nd = sel(m, S1(-BIG), nd); gd = P->k > 0 ? -smin4(-gd, d, P->k) : max4(gd, -d); }
  }
  *id = bi; return best;
}

// ------------------------------------------------------------------ culling
typedef struct { i32 n; i32 v[MAXLIST]; } List;
static List Lsdf, Lbox, Lao[2], Lsh[2][MAXL], Lsb[2][MAXL]; // Lsh: round occluders (marched), Lsb: boxes (closed form)
static void cam_ray(float px, float py, float *d) {
  float X = env[12] * px + env[13] * py + env[14], Y = env[15] * px + env[16] * py + env[17];
  for (int k = 0; k < 3; k++) d[k] = env[E_F + k] + env[E_R + k] * X + env[E_U + k] * Y;
  float il = 1.f / fsqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]); d[0] *= il; d[1] *= il; d[2] *= il;
}
static float tnear, tfar;
static void cull_tile(int x0, int y0, int x1, int y1) {
  float c[4][3], a[3] = {0, 0, 0}; cam_ray(x0, y0, c[0]); cam_ray(x1, y0, c[1]); cam_ray(x0, y1, c[2]); cam_ray(x1, y1, c[3]);
  for (int i = 0; i < 4; i++) for (int k = 0; k < 3; k++) a[k] += c[i][k];
  float il = 1.f / fsqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]); a[0] *= il; a[1] *= il; a[2] *= il; float cs = 1;
  for (int i = 0; i < 4; i++) cs = minf(cs, a[0] * c[i][0] + a[1] * c[i][1] + a[2] * c[i][2]); float sn = fsqrt(maxf(0, 1 - cs * cs)) + 1e-5f;
  Lsdf.n = Lbox.n = 0; tnear = BIG; tfar = 0; const int n = (int)env[37]; const float *o = env;
  for (int i = 0; i < n; i++) {
    const Prim *P = &prims[i]; if (!(P->flags & F_VIS)) continue;
    if (P->type == T_BOX) { if (P->rc[0] <= x1 && P->rc[2] >= x0 && P->rc[1] <= y1 && P->rc[3] >= y0 && Lbox.n < MAXLIST) Lbox.v[Lbox.n++] = i; continue; }
    float v[3] = {P->bc[0] - o[0], P->bc[1] - o[1], P->bc[2] - o[2]}, al = v[0] * a[0] + v[1] * a[1] + v[2] * a[2], d2 = v[0] * v[0] + v[1] * v[1] + v[2] * v[2], r = P->br + P->k * 1.02f; // a neighbour bends the surface as far away as k: leave it out and the tile edge shows
    if (al < -r) continue; float b = fsqrt(maxf(0, d2 - al * al)); if (b * cs - al * sn > r) continue;
    if (Lsdf.n < MAXLIST) Lsdf.v[Lsdf.n++] = i; if (P->op == OP_UNION) { float dc = fsqrt(d2); tnear = minf(tnear, dc - r); tfar = maxf(tfar, dc + r); }
  }
  tnear = maxf(tnear, .02f);
}
static void cull_shade(int cl, const float *c, float r) { // lists for shading a cluster of points: near things (ao), occluders per light
  const int n = (int)env[37], nl = (int)env[38]; const float ar = env[43] * 1.05f; List *A = &Lao[cl]; A->n = 0; for (int l = 0; l < nl; l++) Lsh[cl][l].n = Lsb[cl][l].n = 0;
  for (int i = 0; i < n; i++) {
    const Prim *P = &prims[i]; if (P->op == OP_PAINT) continue; float v[3] = {P->bc[0] - c[0], P->bc[1] - c[1], P->bc[2] - c[2]}; float d2 = v[0] * v[0] + v[1] * v[1] + v[2] * v[2], pr = P->br + P->k * 1.02f; // a neighbour bends the surface as far away as k: leave it out and the tile edge shows
    if (!(P->flags & F_NOAO) && (P->flags & F_VIS)) { float lim = ar + r + pr; if (d2 < lim * lim) {
      int ok = 1; if (P->type == T_BOX) { // long walls have huge spheres: test the box itself
        f4 dd = sdf4(P, V3(S1(c[0]), S1(c[1]), S1(c[2]))); ok = dd[0] < ar + r; }
      if (ok && A->n < MAXLIST) A->v[A->n++] = i; } }
    if (!(P->flags & F_SHADOW)) continue;
    for (int l = 0; l < nl; l++) {
      const Light *T = &lights[l]; if (!T->shadow) continue; float L[3], D = BIG;
      if (T->type == 0) { L[0] = T->dir[0]; L[1] = T->dir[1]; L[2] = T->dir[2]; } else { for (int k = 0; k < 3; k++) L[k] = T->pos[k] - c[k]; D = fsqrt(L[0] * L[0] + L[1] * L[1] + L[2] * L[2]) + 1e-5f; L[0] /= D; L[1] /= D; L[2] /= D; if (D - r > T->range * 1.02f && T->range > 0) continue; }
      float al = v[0] * L[0] + v[1] * L[1] + v[2] * L[2]; if (al < -(pr + r) || al > minf(D, T->maxd) + pr + r) continue;
      float b = fsqrt(maxf(0, d2 - al * al)); if (b > pr + r + maxf(al, 0) * T->size) continue;
      if (P->type == T_BOX) { // the tile's sphere swept towards the light against the box, grown by the penumbra
        const float *m = P->m; float e = r * 1.02f + (maxf(al, 0) + pr) * T->size * .5f + .01f, tn = -BIG, tf = BIG; for (int k = 0; k < 3; k++) { float ro = m[k * 4] * c[0] + m[k * 4 + 1] * c[1] + m[k * 4 + 2] * c[2] + m[k * 4 + 3], rd = m[k * 4] * L[0] + m[k * 4 + 1] * L[1] + m[k * 4 + 2] * L[2], h = P->p[k] + e; if (fabs1(rd) < 1e-6f) { if (fabs1(ro) > h) tn = BIG; continue; } float ir = 1.f / rd, a = -ro * ir, b = fabs1(ir) * h; tn = maxf(tn, a - b); tf = minf(tf, a + b); }
        if (tn > tf || tf < 0 || tn > minf(D, T->maxd) + r) continue; List *S = &Lsb[cl][l]; if (S->n < MAXLIST) S->v[S->n++] = i; continue; }
      List *S = &Lsh[cl][l]; if (S->n < MAXLIST) S->v[S->n++] = i;
    }
  }
}

// ------------------------------------------------------------------ primary rays
typedef struct { f4 t; i4 prim, face, mat, id; v3 N; } Hit;
static void primary(v3 d, Hit *H) {
  const float *o = env; f4 t = S1(BIG); i4 pr = I1(-1), fc = I1(0); v3 N = V3(S1(0), S1(0), S1(0));
  for (int i = 0; i < Lbox.n; i++) {
    const Prim *P = &prims[Lbox.v[i]]; const float *m = P->m; f4 lx, ly, lz;
    if (P->flags & F_AXIS) { lx = d.x; ly = d.y; lz = d.z; } else { lx = S1(m[0]) * d.x + S1(m[1]) * d.y + S1(m[2]) * d.z; ly = S1(m[4]) * d.x + S1(m[5]) * d.y + S1(m[6]) * d.z; lz = S1(m[8]) * d.x + S1(m[9]) * d.y + S1(m[10]) * d.z; }
    f4 e = S1(1e-9f); f4 ix = S1(1) / sel(abs4(lx) < e, e, lx), iy = S1(1) / sel(abs4(ly) < e, e, ly), iz = S1(1) / sel(abs4(lz) < e, e, lz);
    f4 ax = (S1(-P->p[0] - P->lo[0])) * ix, bx = (S1(P->p[0] - P->lo[0])) * ix, ay = (S1(-P->p[1] - P->lo[1])) * iy, by = (S1(P->p[1] - P->lo[1])) * iy, az = (S1(-P->p[2] - P->lo[2])) * iz, bz = (S1(P->p[2] - P->lo[2])) * iz;
    f4 nx = min4(ax, bx), ny = min4(ay, by), nz = min4(az, bz), tn = max4(nx, max4(ny, nz)), tf = min4(max4(ax, bx), min4(max4(ay, by), max4(az, bz)));
    i4 hit = (tn <= tf) & (tn > S1(.001f)) & (tn < t); if (!any(hit)) continue;
    if (P->flags & F_HOLE) { f4 qx = S1(P->lo[0] - P->p[4]) + lx * tn, qy = S1(P->lo[1] - P->p[5]) + ly * tn; hit &= ~(qx * qx + qy * qy < S1(P->p[6] * P->p[6])); if (!any(hit)) continue; } // a round opening through the thin side (z)
    t = sel(hit, tn, t); pr = seli(hit, I1(Lbox.v[i]), pr);
    i4 isx = (nx >= ny) & (nx >= nz), isy = ~isx & (ny >= nz); i4 f = seli(isx, seli(lx > S1(0), I1(0), I1(1)), seli(isy, seli(ly > S1(0), I1(2), I1(3)), seli(lz > S1(0), I1(4), I1(5))));
    fc = seli(hit, f, fc);
  }
  i4 box = pr >= I1(0);
  if (any(box)) for (int l = 0; l < 4; l++) if (pr[l] >= 0) { const float *m = prims[pr[l]].m; int a = fc[l] >> 1; float s = fc[l] & 1 ? 1.f : -1.f; N.x[l] = m[a * 4] * s; N.y[l] = m[a * 4 + 1] * s; N.z[l] = m[a * 4 + 2] * s; }
  i4 id = seli(box, (pr << 3) | fc | I1(0x40000000), I1(0)); i4 mt = I1(0); if (any(box)) for (int l = 0; l < 4; l++) if (pr[l] >= 0) mt[l] = prims[pr[l]].mat;
  if (Lsdf.n) {
    v3 O = V3(S1(o[0]), S1(o[1]), S1(o[2])); f4 s = S1(tnear), tm = min4(t, S1(tfar)), ds = S1(BIG); i4 act = s < tm, hit = I1(0); const float pa = env[24]; float rel = .92f;
    for (int i = 0; i < 110 && any(act); i++) {
      ds = map4(Lsdf.v, Lsdf.n, vadd(O, vmul(d, s))); f4 eps = max4(s * S1(pa * .35f), S1(.00012f)); i4 hh = (ds < eps) & act; hit |= hh; act &= ~hh; s = sel(act, s + ds * S1(rel), s); act &= s < tm; if (i == 60) rel = 1.05f;
    }
    hit |= act & (ds < s * S1(pa * 3)); // not converged but at the surface (grazing)
    if (any(hit)) {
      v3 p = vadd(O, vmul(d, s)); i4 hi; mapid4(Lsdf.v, Lsdf.n, p, &hi); hit &= hi >= I1(0); f4 e = max4(s * S1(pa * .6f), S1(.0004f));
      f4 a = map4(Lsdf.v, Lsdf.n, V3(p.x + e, p.y - e, p.z - e)), b = map4(Lsdf.v, Lsdf.n, V3(p.x - e, p.y - e, p.z + e)), c = map4(Lsdf.v, Lsdf.n, V3(p.x - e, p.y + e, p.z - e)), g = map4(Lsdf.v, Lsdf.n, V3(p.x + e, p.y + e, p.z + e));
      v3 n = V3(a - b - c + g, -a - b + c + g, -a + b - c + g); f4 il = S1(1) / max4(vlen(n), S1(1e-12f)); n = vmul(n, il);
      t = sel(hit, s, t); N.x = sel(hit, n.x, N.x); N.y = sel(hit, n.y, N.y); N.z = sel(hit, n.z, N.z); pr = seli(hit, hi, pr); fc = seli(hit, I1(-1), fc);
      for (int l = 0; l < 4; l++) if (hit[l]) { mt[l] = prims[hi[l]].mat; id[l] = 1 + (prims[hi[l]].group << 9) + mt[l]; }
      for (int i = 0; i < Lsdf.n; i++) { const Prim *P = &prims[Lsdf.v[i]]; if (P->op != OP_PAINT) continue; i4 gm = I1(0); for (int l = 0; l < 4; l++) if (hit[l] && prims[hi[l]].group == P->group) gm[l] = -1; if (!any(gm)) continue; // painted regions
        f4 pd = sdf4(P, p); i4 in = gm & (pd < S1(0)); for (int l = 0; l < 4; l++) if (in[l]) { mt[l] = P->mat; id[l] = 1 + (P->group << 9) + P->mat; pr[l] = Lsdf.v[i]; } }
    }
  }
  H->t = t; H->prim = pr; H->face = fc; H->mat = mt; H->id = id; H->N = N;
}

// ------------------------------------------------------------------ light
// sc = 1 in a room, smaller in close-ups: start and shortest step shrink with the distance to the camera, or rays start behind thin things and leave black dots
static f4 shadow4(const List *S, v3 p, v3 L, f4 maxd, float size, f4 nz, f4 res, f4 sc) {
  f4 t = S1(.012f) * sc * (S1(1.3f) + nz * sc), w = S1(maxf(size, .004f)); i4 act = (t < maxd) & (res > S1(-1)); if (!S->n) act = I1(0);
  for (int i = 0; i < 56 && any(act); i++) {
    f4 h = map4(S->v, S->n, vadd(p, vmul(L, t))); f4 r = h / (w * t); res = sel(act, min4(res, r), res); t = t + min4(max4(h * (S1(.72f) + S1(.2f) * nz), S1(.006f) * sc + t * S1(.018f)), S1(.5f)); act = act & (res > S1(-1)) & (t < maxd);
  }
  res = max4(res, S1(-1)); f4 a = S1(1) + res; return S1(.25f) * a * a * (S1(2) - res);
}
// soft shadow of boxes in closed form: how far the ray clears the nearest edge, against the width of the light at that distance
static f4 boxshadow4(const List *S, v3 p, v3 L, f4 maxd, float size, f4 res) {
  const f4 w = S1(maxf(size, .004f) * .75f);
  for (int i = 0; i < S->n; i++) {
    const Prim *P = &prims[S->v[i]]; const float *m = P->m; v3 o = toL(m, p); f4 rx, ry, rz; if (P->flags & F_AXIS) { rx = L.x; ry = L.y; rz = L.z; } else { rx = S1(m[0]) * L.x + S1(m[1]) * L.y + S1(m[2]) * L.z; ry = S1(m[4]) * L.x + S1(m[5]) * L.y + S1(m[6]) * L.z; rz = S1(m[8]) * L.x + S1(m[9]) * L.y + S1(m[10]) * L.z; }
    f4 e = S1(1e-5f); f4 ax = max4(abs4(rx), e), ay = max4(abs4(ry), e), az = max4(abs4(rz), e); f4 ix = S1(1) / ax, iy = S1(1) / ay, iz = S1(1) / az; f4 nx = sel(rx < S1(0), -o.x, o.x) * ix, ny = sel(ry < S1(0), -o.y, o.y) * iy, nz = sel(rz < S1(0), -o.z, o.z) * iz, kx = S1(P->p[0]) * ix, ky = S1(P->p[1]) * iy, kz = S1(P->p[2]) * iz;
    f4 ex = -nx - kx, ey = -ny - ky, ez = -nz - kz, fx = kx - nx, fy = ky - ny, fz = kz - nz; f4 tf = min4(fx, min4(fy, fz)), tn = max4(ex, max4(ey, ez)); i4 on = (tf > S1(.004f)) & (tn < maxd); if (!any(on)) continue;
    f4 sxy = ax * ay / sqrt4(ax * ax + ay * ay), sxz = ax * az / sqrt4(ax * ax + az * az), syz = ay * az / sqrt4(ay * ay + az * az); f4 d = max4(max4(ex - fy, ey - fx) * sxy, max4(max4(ex - fz, ez - fx) * sxz, max4(ey - fz, ez - fy) * syz));
    f4 tm = max4((max4(tn, S1(0)) + min4(tf, maxd)) * S1(.5f), S1(.004f)); tm = max4(min4(tm, max4(tn, S1(0)) + S1(.35f)), S1(.004f)); f4 r = d / (w * tm); res = sel(on, min4(res, r), res);
  }
  return res;
}
static u32 hashi(i32 a, i32 b, i32 c) { u32 h = (u32)a * 374761393u + (u32)b * 668265263u + (u32)c * 2147483647u; h = (h ^ (h >> 13)) * 1274126177u; return h ^ (h >> 16); }
INL float h01(i32 a, i32 b, i32 c) { return (float)(hashi(a, b, c) & 0xffffff) / 16777216.f; }
INL float smf(float a, float b, float x) { x = satf((x - a) / (b - a)); return x * x * (3 - 2 * x); }
static void texsample(int ti, float u, float v, float fp, float *out) { // rgba 0..1 (display space), trilinear-ish: nearest mip, bilinear
  const i32 *I = texinfo[ti]; int w = I[0], h = I[1], nl = I[2]; float px = fp * (float)w; int lv = 0; while (px > 1.4f && lv < nl - 1) { px *= .5f; lv++; w = w > 1 ? w >> 1 : 1; h = h > 1 ? h >> 1 : 1; }
  float x = u * w - .5f, y = v * h - .5f; int x0 = (int)ffloor(x), y0 = (int)ffloor(y); float fx = x - x0, fy = y - y0; const u8 *T = texmem + I[4 + lv];
  int xa = x0 < 0 ? 0 : x0 >= w ? w - 1 : x0, xb = x0 + 1 < 0 ? 0 : x0 + 1 >= w ? w - 1 : x0 + 1, ya = y0 < 0 ? 0 : y0 >= h ? h - 1 : y0, yb = y0 + 1 < 0 ? 0 : y0 + 1 >= h ? h - 1 : y0 + 1;
  const u8 *a = T + (ya * w + xa) * 4, *b = T + (ya * w + xb) * 4, *c = T + (yb * w + xa) * 4, *d = T + (yb * w + xb) * 4;
  for (int k = 0; k < 4; k++) { float p = a[k] + (b[k] - a[k]) * fx, q = c[k] + (d[k] - c[k]) * fx; out[k] = (p + (q - p) * fy) / 255.f; }
}
INL float s2l(float c) { return c * (c * (c * .305306011f + .682171111f) + .012522878f); }
// surface pattern in the local space of the primitive: changes albedo / emission of one lane
static void pattern(const Mat *M, const Prim *P, int prim, float lx, float ly, float lz, int face, float fw, float ndv, float *alb, float *emi) {
  float u, v; int fb = face < 0 ? 32 : 1 << face; if (face >= 0 && M->faces && !(M->faces & fb)) return;
  if (face < 0) { u = lx; v = ly; } else if (face < 2) { u = lz; v = ly; } else if (face < 4) { u = lx; v = lz; } else { u = lx; v = ly; }
  const float *p = M->pp; float f = fw / maxf(ndv, .2f);
  if (M->tex >= 0 && M->tex < MAXT) {
    if (P->type == T_CYL) { float q = ly; ly = -lz; lz = q; } // the round face of a disc carries the picture
    float c[4], hx = P->p[0], hy = P->p[1]; if (P->type != T_BOX && P->type != T_RBOX) { hx = M->tm[2]; hy = M->tm[3]; }
    float tu, tv, sz; if (face >= 0 && face < 2) { tu = .5f + (face == 0 ? 1 : -1) * lz / (2 * P->p[2]); tv = .5f - ly / (2 * hy); sz = 2 * P->p[2]; } else if (face >= 0 && face < 4) { tu = .5f + lx / (2 * hx); tv = .5f + (face == 3 ? 1 : -1) * lz / (2 * P->p[2]); sz = 2 * hx; } else { tu = .5f + (face == 4 ? -1 : 1) * lx / (2 * hx); tv = .5f - ly / (2 * hy); sz = 2 * hx; }
    if (M->tm[2] > 0 && (P->type == T_BOX || P->type == T_RBOX)) { tu = M->tm[0] + tu * M->tm[2]; tv = M->tm[1] + tv * M->tm[3]; }
    if (tu >= 0 && tu <= 1 && tv >= 0 && tv <= 1 && (face >= 0 || lz > 0)) { texsample(M->tex, tu, tv, f / sz, c); float a = c[3], g = M->ex[0]; for (int k = 0; k < 3; k++) { float L = s2l(c[k]); alb[k] += (L - alb[k]) * a * (1 - g); emi[k] += L * a * g * M->ex[1]; if (g > 0) alb[k] *= 1 - a * g; } }
  }
  switch (M->pat) {
  case 1: { // tiles / bricks: su sv grout(half) offu offv tone bond
    float su = p[0], sv = p[1], g = p[2]; v += p[4]; float cv = ffloor(v / sv); u += p[3] + p[6] * su * (((i32)cv & 1) ? .5f : 0); float cu = ffloor(u / su); float du = u - cu * su, dv = v - cv * sv; du = minf(du, su - du); dv = minf(dv, sv - dv);
    float lu = 1 - smf(g - f * .7f, g + f * .7f + 1e-5f, du), lv = 1 - smf(g - f * .7f, g + f * .7f + 1e-5f, dv), l = maxf(lu, lv); float fade = satf(g * 3 / maxf(f, 1e-5f)); l = l * fade + (1 - fade) * minf(1, 2 * g / su + 2 * g / sv);
    float tn = 1 + (h01((i32)cu, (i32)cv, prim & 0) - .5f) * p[5]; for (int k = 0; k < 3; k++) alb[k] = alb[k] * tn * (1 - l) + M->col2[k] * l; break; }
  case 2: { // planks along x: width sv, length su, seam g
    float su = p[0], sv = p[1], g = p[2]; float cv = ffloor(v / sv), dv = v - cv * sv; dv = minf(dv, sv - dv); u += h01((i32)cv, 7, 3) * su; float cu = ffloor(u / su), du = u - cu * su; du = minf(du, su - du);
    float l = maxf(1 - smf(g - f * .7f, g + f * .7f + 1e-5f, dv), 1 - smf(g - f * .7f, g + f * .7f + 1e-5f, du)) * satf(g * 3 / maxf(f, 1e-5f)); float tn = 1 + (h01((i32)cu, (i32)cv, 5) - .5f) * p[5]; for (int k = 0; k < 3; k++) alb[k] = alb[k] * tn * (1 - l) + M->col2[k] * l; break; }
  case 3: { // facade: windows su sv, half size wu wv, lit share, seed, emission
    if (face == 2 || face == 3) return; float su = p[0], sv = p[1]; float hu = face < 2 ? P->p[2] : P->p[0]; u += hu; v += P->p[1]; float nu = ffloor(2 * hu / su + .001f); u -= (2 * hu - nu * su) * .5f; float cu = ffloor(u / su), cv = ffloor(v / sv); if (cu < 0 || cu >= nu || cv < 1 || (cv + 1) * sv > 2 * P->p[1] - sv * .4f) return;
    float du = fabs1(u - (cu + .5f) * su), dv = fabs1(v - (cv + .5f) * sv); float w = (1 - smf(p[2] - f, p[2] + f, du)) * (1 - smf(p[3] - f, p[3] + f, dv)); i32 sd = (i32)(P->bc[0] * 13.7f) * 31 + (i32)(P->bc[2] * 5.3f) + (i32)p[5]; float h = h01((i32)cu + face * 31, (i32)cv, sd);
    int lit = h < p[4]; float e = lit ? p[6] * (.45f + .55f * h01((i32)cu, (i32)cv + 77, sd)) : 0; for (int k = 0; k < 3; k++) { alb[k] *= 1 - w * .55f; emi[k] += M->col2[k] * e * w; } break; }
  case 4: { // stripes along local y (or the capsule axis): period, duty, phase
    float a = (P->type == T_CAP ? ((lx - P->p[0]) * P->p[4] + (ly - P->p[1]) * P->p[5] + (lz - P->p[2]) * P->p[6]) * fsqrt(P->p[8]) : p[3] > .5f ? lx : ly) / p[0] + p[2]; float q = a - ffloor(a); float e = f / p[0]; float s = smf(0, e, q) * (1 - smf(p[1] - e, p[1] + e, q)); for (int k = 0; k < 3; k++) alb[k] += (M->col2[k] - alb[k]) * s; break; }
  case 5: { float s = smf(p[0], p[1], ly); for (int k = 0; k < 3; k++) alb[k] += (M->col2[k] - alb[k]) * s; break; } // vertical blend to col2
  case 6: { // panelled door / drawer fronts: one or more recessed fields; pp: inset u, inset v, line half width, rows
    float hx = P->p[0], hy = P->p[1]; if (face < 4) return; int rows = (int)p[3] < 1 ? 1 : (int)p[3]; float H = 2 * hy / rows, vv = v + hy; float r = ffloor(vv / H); vv -= (r + .5f) * H; float du = hx - p[0] - fabs1(u), dv = H * .5f - p[1] - fabs1(vv); float d = minf(du, dv); float l = 1 - smf(p[2] - f, p[2] + f, fabs1(d)); float in = smf(-f, f, d); for (int k = 0; k < 3; k++) { alb[k] *= 1 - .12f * in; alb[k] += (M->col2[k] - alb[k]) * l * .8f; } break; }
  }
}
static void shade(v3 d, const Hit *H, const i4 cl, f4 nz, f4 *out, f4 *alpha) {
  const float *o = env; i4 hit = H->prim >= I1(0); *alpha = sel(hit, S1(1), S1(0)); if (!any(hit)) { out[0] = out[1] = out[2] = S1(0); return; }
  f4 t = sel(hit, H->t, S1(1)); v3 P = V3(S1(o[0]) + d.x * t, S1(o[1]) + d.y * t, S1(o[2]) + d.z * t), N = H->N; f4 ndv = max4(-vdot(N, d), S1(0));
  f4 alb[3], emi[3], rim[3], stip, wrap, rimp, unlit, glowm, ambm, hollow, nofog, shc[3], shk;
  for (int l = 0; l < 4; l++) {
    if (!hit[l]) { for (int k = 0; k < 3; k++) alb[k][l] = emi[k][l] = rim[k][l] = shc[k][l] = 0; stip[l] = wrap[l] = glowm[l] = hollow[l] = shk[l] = 0; rimp[l] = 2; unlit[l] = 1; ambm[l] = 0; nofog[l] = 1; continue; }
    const Mat *M = &mats[H->mat[l]]; float a[3] = {M->alb[0], M->alb[1], M->alb[2]}, e[3] = {M->emi[0], M->emi[1], M->emi[2]};
    if (M->pat || M->tex >= 0) { const Prim *Q = &prims[H->prim[l]]; const float *m = Q->m; float x = P.x[l], y = P.y[l], z = P.z[l]; float q[3]; if (Q->type == T_CAP) { q[0] = x; q[1] = y; q[2] = z; } else { q[0] = m[0] * x + m[1] * y + m[2] * z + m[3]; q[1] = m[4] * x + m[5] * y + m[6] * z + m[7]; q[2] = m[8] * x + m[9] * y + m[10] * z + m[11]; } pattern(M, Q, H->prim[l], q[0], q[1], q[2], H->face[l], t[l] * env[24], ndv[l], a, e); }
    for (int k = 0; k < 3; k++) { alb[k][l] = a[k]; emi[k][l] = e[k]; rim[k][l] = M->rim[k]; shc[k][l] = M->sh[k]; }
    stip[l] = M->stip * env[45]; wrap[l] = M->wrap; rimp[l] = M->rimp; unlit[l] = M->flags & M_UNLIT ? 1 : 0; glowm[l] = M->flags & M_GLOW ? 1 : 0; hollow[l] = M->flags & M_HOLLOW ? 1 : 0; ambm[l] = M->amb; nofog[l] = M->flags & M_NOFOG ? 1 : 0; shk[l] = M->shk;
  }
  // ambient: a sky/ground gradient plus a side fill, darkened where things meet
  f4 ao = S1(1); const float ar = env[43];
  if (env[42] > 0) for (int c = 0; c < 2; c++) { i4 m = cl == I1(c); if (!any(m & hit) || !Lao[c].n) continue; f4 occ = S1(0); const float hs[3] = {ar * .12f, ar * .4f, ar}, ws[3] = {.45f, .33f, .30f};
      for (int i = 0; i < 3; i++) { f4 h = S1(hs[i]); f4 q = map4(Lao[c].v, Lao[c].n, vadd(P, vmul(N, h))); occ = occ + S1(ws[i]) * (S1(1) - sat4(q / h)); } ao = sel(m, sat4(S1(1) - occ * S1(env[42])), ao); }
  f4 up = S1(.5f) + S1(.5f) * N.y, side = max4(N.x * S1(env[47]) + N.y * S1(env[48]) + N.z * S1(env[49]), S1(0)) * S1(env[50]); f4 acc[3];
  f4 aos = sat4(ao + nz * stip * S1(.16f) * ao * (S1(1) - ao) * S1(4));
  for (int k = 0; k < 3; k++) acc[k] = (S1(env[29 + k]) + (S1(env[26 + k]) - S1(env[29 + k])) * up + side * S1(env[54 + k])) * ambm * aos;
  v3 Pn = vadd(P, vmul(N, S1(.004f) + t * S1(env[24] * 1.2f)));
  const int nl = (int)env[38];
  for (int l = 0; l < nl; l++) {
    const Light *T = &lights[l]; v3 L; f4 att = S1(1), dist = S1(T->maxd); i4 on = hit & (unlit < S1(.5f));
    if (T->group >= 0) { for (int q = 0; q < 4; q++) if (on[q] && prims[H->prim[q]].gate != T->group) on[q] = 0; }
    if (T->zmin[0] < T->zmax[0]) on &= (P.x > S1(T->zmin[0])) & (P.x < S1(T->zmax[0])) & (P.y > S1(T->zmin[1])) & (P.y < S1(T->zmax[1])) & (P.z > S1(T->zmin[2])) & (P.z < S1(T->zmax[2]));
    if (!any(on)) continue;
    if (T->type == 0) L = V3(S1(T->dir[0]), S1(T->dir[1]), S1(T->dir[2]));
    else { L = V3(S1(T->pos[0]) - P.x, S1(T->pos[1]) - P.y, S1(T->pos[2]) - P.z); dist = vlen(L); f4 il = S1(1) / max4(dist, S1(1e-4f)); L = vmul(L, il); f4 q = dist * S1(1.f / T->range); f4 w = sat4(S1(1) - q * q); att = w * w / (S1(1) + S1(T->pw) * q * q); dist = dist - S1(T->soft); }
    if (T->type == 2) { f4 cs = -(L.x * S1(T->dir[0]) + L.y * S1(T->dir[1]) + L.z * S1(T->dir[2])); att = att * ss4(sat4((cs - S1(T->cosO)) * S1(1.f / maxf(T->cosI - T->cosO, 1e-5f)))); }
    f4 wr = max4(wrap, S1(T->wrap)); f4 nl4 = (vdot(N, L) + wr) / (S1(1) + wr); f4 lam = sat4(nl4), sh = S1(1); i4 use = on & (lam > S1(0)) & (att > S1(.002f)); if (!any(use)) continue;
    if (T->gobo) { // light through a window: rectangle with bars, edges soften with distance
      float n[3] = {T->gu[1] * T->gv[2] - T->gu[2] * T->gv[1], T->gu[2] * T->gv[0] - T->gu[0] * T->gv[2], T->gu[0] * T->gv[1] - T->gu[1] * T->gv[0]};
      f4 dn = L.x * S1(n[0]) + L.y * S1(n[1]) + L.z * S1(n[2]); f4 s = ((S1(T->gc[0]) - P.x) * S1(n[0]) + (S1(T->gc[1]) - P.y) * S1(n[1]) + (S1(T->gc[2]) - P.z) * S1(n[2])) / sel(abs4(dn) < S1(1e-5f), S1(1e-5f), dn);
      f4 hx = P.x + L.x * s - S1(T->gc[0]), hy = P.y + L.y * s - S1(T->gc[1]), hz = P.z + L.z * s - S1(T->gc[2]); f4 a = hx * S1(T->gu[0]) + hy * S1(T->gu[1]) + hz * S1(T->gu[2]), b = hx * S1(T->gv[0]) + hy * S1(T->gv[1]) + hz * S1(T->gv[2]); f4 w = S1(.004f) + abs4(s) * S1(T->size * .5f);
      f4 ma = sat4((S1(T->gw) - abs4(a)) / w * S1(.5f) + S1(.5f)), mb = sat4((S1(T->gh) - abs4(b)) / w * S1(.5f) + S1(.5f)); f4 g = ma * mb * sel(s > S1(0), S1(1), S1(0));
      for (int ax = 0; ax < 2; ax++) { int c = (int)(ax ? T->ny : T->nx); f4 q = ax ? b : a; float hw = ax ? T->gh : T->gw; for (int i = 1; i < c; i++) { float at = -hw + 2 * hw * i / c; g = g * sat4((abs4(q - S1(at)) - S1(T->gm)) / w * S1(.5f) + S1(.5f)); } }
      att = att * g; use &= att > S1(.002f); if (!any(use)) continue; dist = min4(dist, abs4(s));
    }
    if (T->shadow) for (int c = 0; c < 2; c++) { i4 m = (cl == I1(c)) & use; if (!any(m) || !(Lsh[c][l].n + Lsb[c][l].n)) continue; f4 md = min4(dist, S1(T->maxd)), s = shadow4(&Lsh[c][l], Pn, L, md, T->size, nz, boxshadow4(&Lsb[c][l], Pn, L, md, T->size, S1(1)), min4(S1(1), max4(H->t * S1(.3f), S1(.08f)))); sh = sel(m, s, sh); }
    f4 a = att * sh, q = lam * a; i4 flat = H->face >= I1(0); f4 fq = min4(sel(flat, a, q), S1(1)), iq = S1(1) - fq, g = S1(6.75f) * fq * iq * iq * sel(flat, lam, S1(1)); q = max4(q + nz * stip * S1(T->stip) * g * S1(.5f), S1(0)); q = sel(use, q, S1(0)); // stipple lives in the falloff only
    for (int k = 0; k < 3; k++) acc[k] = acc[k] + q * S1(T->col[k]);
  }
  f4 lum = acc[0] * S1(.3f) + acc[1] * S1(.5f) + acc[2] * S1(.2f), sk = shk * (S1(1) - sat4(lum * S1(1.4f)));
  f4 rm = S1(1) - ndv; rm = rm * rm; f4 rmh = rm * rm; rm = sel(rimp > S1(3), rmh, rm) * S1(env[44]); rm = rm * (S1(.45f) + S1(.55f) * up) * (S1(.4f) + S1(.6f) * ao); rm = max4(rm + nz * stip * S1(.4f) * rm * (S1(1) - min4(rm, S1(1))), S1(0));
  for (int k = 0; k < 3; k++) { f4 c = alb[k] * acc[k]; c = c + (shc[k] - c) * sk; out[k] = sel(unlit > S1(.5f), alb[k], c + rim[k] * rm) + emi[k]; }
  const int ng = (int)env[39];
  for (int i = 0; i < ng; i++) { // light under the skin (the chest, the joints)
    const Spot *G = &spots[i]; f4 dx = P.x - S1(G->pos[0]), dy = P.y - S1(G->pos[1]), dz = P.z - S1(G->pos[2]); f4 d2 = (dx * dx + dy * dy + dz * dz) * S1(1.f / (G->r * G->r)); i4 m = hit & (glowm > S1(.5f)) & (d2 < S1(9)); if (!any(m)) continue;
    if (G->group >= 0) for (int q = 0; q < 4; q++) if (m[q] && prims[H->prim[q]].group != G->group) m[q] = 0;
    f4 e = exp4(-d2 * S1(1.9f)); e = max4(e + nz * stip * S1(.8f) * e * (S1(1) - e) * S1(1.6f), S1(0)) * S1(G->a); e = sel(m, e, S1(0)); f4 core = e * e;
    for (int k = 0; k < 3; k++) out[k] = out[k] * (S1(1) - min4(e * S1(.35f), S1(1))) + e * S1(G->col[k]) + core * S1(k == 2 ? .30f : k == 1 ? .42f : .5f) * S1(G->pad[0]);
  }
  if (any(hollow > S1(.5f))) { i4 m = hollow > S1(.5f); for (int k = 0; k < 3; k++) out[k] = sel(m, alb[k] + rim[k] * sat4((S1(1) - ndv - S1(.72f)) * S1(6)), out[k]); }
  if (env[35] > 0) { f4 fd = max4(t - S1(env[36]), S1(0)) * S1(env[35]); f4 f = (S1(1) - exp4(-fd)) * (S1(1) - nofog); if (env[53] > 0) f = max4(f, S1(env[53]) * sat4((S1(env[51]) - P.y) * S1(env[52])) * (S1(1) - nofog)); f = sat4(f + nz * f * (S1(1) - f) * S1(.25f)); for (int k = 0; k < 3; k++) out[k] = out[k] + (S1(env[32 + k]) - out[k]) * f; }
}
INL f4 tone(f4 c) { c = max4(c * S1(env[25]), S1(0)); f4 k = S1(.72f), over = max4(c - k, S1(0)); c = min4(c, k) + S1(.28f) * (S1(1) - exp4(-over * S1(1.f / .28f))); // soft shoulder
  f4 a = sqrt4(c), b = sqrt4(a), g = sqrt4(b); return sat4(S1(.662002687f) * a + S1(.68412206f) * b - S1(.323583601f) * g - S1(.022541147f) * c); }

// ------------------------------------------------------------------ frame
INL f4 noiseat(i4 x, i4 y) { f4 r; int ox = (int)env[40], oy = (int)env[41]; for (int l = 0; l < 4; l++) r[l] = noise[((y[l] + oy) & (NSZ - 1)) * NSZ + ((x[l] + ox) & (NSZ - 1))]; return r; }
static v3 rays(f4 px, f4 py) {
  f4 X = S1(env[12]) * px + S1(env[13]) * py + S1(env[14]), Y = S1(env[15]) * px + S1(env[16]) * py + S1(env[17]);
  v3 d = V3(S1(env[9]) + S1(env[3]) * X + S1(env[6]) * Y, S1(env[10]) + S1(env[4]) * X + S1(env[7]) * Y, S1(env[11]) + S1(env[5]) * X + S1(env[8]) * Y); return vmul(d, S1(1) / vlen(d));
}
static void prep(int W, int H) { // screen rects + local ray origins of the boxes
  const int n = (int)env[37]; const float *o = env;
  for (int i = 0; i < n; i++) { Prim *P = &prims[i]; if (P->type != T_BOX) continue; const float *m = P->m;
    for (int k = 0; k < 3; k++) P->lo[k] = m[k * 4] * o[0] + m[k * 4 + 1] * o[1] + m[k * 4 + 2] * o[2] + m[k * 4 + 3];
    float x0 = 1e9f, y0 = 1e9f, x1 = -1e9f, y1 = -1e9f; int nearp = 0, behind = 0;
    float C[3]; for (int k = 0; k < 3; k++) C[k] = -(m[k] * m[3] + m[4 + k] * m[7] + m[8 + k] * m[11]);
    for (int c = 0; c < 8; c++) { float s[3] = {c & 1 ? P->p[0] : -P->p[0], c & 2 ? P->p[1] : -P->p[1], c & 4 ? P->p[2] : -P->p[2]}, w[3]; for (int k = 0; k < 3; k++) w[k] = C[k] + m[k] * s[0] + m[4 + k] * s[1] + m[8 + k] * s[2] - o[k];
      float z = w[0] * o[9] + w[1] * o[10] + w[2] * o[11]; if (z < .02f) { nearp = 1; if (z < 0) behind++; continue; } float X = (w[0] * o[3] + w[1] * o[4] + w[2] * o[5]) / z, Y = (w[0] * o[6] + w[1] * o[7] + w[2] * o[8]) / z; float px = o[18] * X + o[19] * Y + o[20], py = o[21] * X + o[22] * Y + o[23]; x0 = minf(x0, px); x1 = maxf(x1, px); y0 = minf(y0, py); y1 = maxf(y1, py); }
    if (behind == 8) { P->rc[0] = P->rc[1] = 1e9f; P->rc[2] = P->rc[3] = -1e9f; } else if (nearp) { P->rc[0] = P->rc[1] = -1e9f; P->rc[2] = P->rc[3] = 1e9f; } else { P->rc[0] = x0 - 1; P->rc[1] = y0 - 1; P->rc[2] = x1 + 1; P->rc[3] = y1 + 1; } }
}
INL u8 q8(float x) { x = x * 255.f + .5f; return x < 0 ? 0 : x > 255 ? 255 : (u8)x; }
EX("render") void render(int W, int H, int X0, int Y0, int X1, int Y1, int aa) {
  prep(W, H); int tw = W / TS + 2; i32 ne = 0, ns = 0;
  for (int y = Y0; y < Y1; y++) for (int x = X0; x < X1; x++) idbuf[y * W + x] = 0;
  for (int ty = Y0 - Y0 % TS; ty < Y1; ty += TS) for (int tx = X0 - X0 % TS; tx < X1; tx += TS) {
    int x0 = tx < X0 ? X0 : tx, y0 = ty < Y0 ? Y0 : ty, x1 = tx + TS > X1 ? X1 : tx + TS, y1 = ty + TS > Y1 ? Y1 : ty + TS; int ti = (ty / TS) * tw + tx / TS;
    cull_tile(x0, y0, x1, y1); tcl[ti].has[0] = tcl[ti].has[1] = 0;
    if (!Lsdf.n && !Lbox.n) { for (int y = y0; y < y1; y++) for (int x = x0; x < x1; x++) { ((i32 *)color)[y * W + x] = 0; tbuf[y * W + x] = BIG; } continue; }
    static Hit hs[(TS / 2 + 1) * (TS / 2 + 1)]; static v3 ds[(TS / 2 + 1) * (TS / 2 + 1)]; int nq = 0; float lo[2][3] = {{BIG, BIG, BIG}, {BIG, BIG, BIG}}, hi[2][3] = {{-BIG, -BIG, -BIG}, {-BIG, -BIG, -BIG}};
    for (int y = y0; y < y1; y += 2) for (int x = x0; x < x1; x += 2) {
      f4 px = {x + .5f, x + 1.5f, x + .5f, x + 1.5f}, py = {y + .5f, y + .5f, y + 1.5f, y + 1.5f}; v3 d = rays(px, py); Hit *h = &hs[nq]; ds[nq++] = d; primary(d, h);
      for (int l = 0; l < 4; l++) if (h->prim[l] >= 0) { int c = h->face[l] < 0 ? 0 : 1; tcl[ti].has[c] = 1; float p[3] = {env[0] + d.x[l] * h->t[l], env[1] + d.y[l] * h->t[l], env[2] + d.z[l] * h->t[l]}; for (int k = 0; k < 3; k++) { lo[c][k] = minf(lo[c][k], p[k]); hi[c][k] = maxf(hi[c][k], p[k]); } }
    }
    for (int c = 0; c < 2; c++) if (tcl[ti].has[c]) { float r2 = 0; for (int k = 0; k < 3; k++) { tcl[ti].c[c][k] = (lo[c][k] + hi[c][k]) * .5f; float e = (hi[c][k] - lo[c][k]) * .5f; r2 += e * e; } tcl[ti].c[c][3] = fsqrt(r2) + .002f; cull_shade(c, tcl[ti].c[c], tcl[ti].c[c][3]); }
    nq = 0;
    for (int y = y0; y < y1; y += 2) for (int x = x0; x < x1; x += 2) {
      const Hit *h = &hs[nq]; v3 d = ds[nq++]; i4 xs = {x, x + 1, x, x + 1}, ys = {y, y, y + 1, y + 1}; f4 c[3], a; shade(d, h, seli(h->face < I1(0), I1(0), I1(1)), noiseat(xs, ys), c, &a); f4 r = tone(c[0]), g = tone(c[1]), b = tone(c[2]); ns += 4;
      for (int l = 0; l < 4; l++) { int X = xs[l], Y = ys[l]; if (X >= x1 || Y >= y1) continue; int i = Y * W + X; idbuf[i] = h->prim[l] >= 0 ? h->id[l] : 0; tbuf[i] = h->prim[l] >= 0 ? h->t[l] : BIG; u8 *q = color + i * 4; q[0] = q8(r[l]); q[1] = q8(g[l]); q[2] = q8(b[l]); q[3] = h->prim[l] >= 0 ? 255 : 0; }
    }
  }
  if (aa) for (int ty = Y0 - Y0 % TS; ty < Y1; ty += TS) for (int tx = X0 - X0 % TS; tx < X1; tx += TS) { // edges again, 4 rays per pixel (rotated grid)
    int x0 = tx < X0 ? X0 : tx, y0 = ty < Y0 ? Y0 : ty, x1 = tx + TS > X1 ? X1 : tx + TS, y1 = ty + TS > Y1 ? Y1 : ty + TS; int ti = (ty / TS) * tw + tx / TS, ready = 0;
    for (int y = y0; y < y1; y++) for (int x = x0; x < x1; x++) {
      int i = y * W + x; i32 id = idbuf[i]; float t = tbuf[i], lim = t * .035f; int e = 0;
#define NB(c, j) if (!e && (c)) { if (idbuf[j] != id) e = 1; else if (id && fabs1(tbuf[j] - t) > lim) e = 1; }
      NB(x > X0, i - 1) NB(x < X1 - 1, i + 1) NB(y > Y0, i - W) NB(y < Y1 - 1, i + W)
      if (!e) continue; ne++;
      if (!ready) { ready = 1; cull_tile(x0, y0, x1, y1); float c[2][4]; int has[2] = {0, 0}; // clusters of this tile and its neighbours
        for (int q = 0; q < 2; q++) { float lo[3] = {BIG, BIG, BIG}, hi[3] = {-BIG, -BIG, -BIG}; for (int yy = -1; yy <= 1; yy++) for (int xx = -1; xx <= 1; xx++) { int ux = tx / TS + xx, uy = ty / TS + yy; if (ux < X0 / TS || uy < Y0 / TS || ux > (X1 - 1) / TS || uy > (Y1 - 1) / TS) continue; const float *k = tcl[uy * tw + ux].c[q]; if (!tcl[uy * tw + ux].has[q]) continue; if ((xx || yy) && tcl[ti].has[q] && k[3] > tcl[ti].c[q][3] * 4) continue; has[q] = 1; for (int z = 0; z < 3; z++) { lo[z] = minf(lo[z], k[z] - k[3] * .6f); hi[z] = maxf(hi[z], k[z] + k[3] * .6f); } }
          if (has[q]) { float r2 = 0; for (int z = 0; z < 3; z++) { c[q][z] = (lo[z] + hi[z]) * .5f; float ee = (hi[z] - lo[z]) * .5f; r2 += ee * ee; } c[q][3] = fsqrt(r2) + .003f; cull_shade(q, c[q], c[q][3]); } else { Lao[q].n = 0; for (int z = 0; z < MAXL; z++) Lsh[q][z].n = Lsb[q][z].n = 0; } } }
      f4 px = S1(x) + (f4){.375f, .875f, .125f, .625f}, py = S1(y) + (f4){.125f, .375f, .625f, .875f}; v3 d = rays(px, py); Hit h; primary(d, &h); f4 c[3], a; float nv = noise[((y + (int)env[41]) & (NSZ - 1)) * NSZ + ((x + (int)env[40]) & (NSZ - 1))];
      shade(d, &h, seli(h.face < I1(0), I1(0), I1(1)), S1(nv), c, &a); f4 r = tone(c[0]) * a, g = tone(c[1]) * a, b = tone(c[2]) * a; float A = a[0] + a[1] + a[2] + a[3], ia = A > 0 ? 1.f / A : 0; u8 *q = color + i * 4; q[0] = q8((r[0] + r[1] + r[2] + r[3]) * ia); q[1] = q8((g[0] + g[1] + g[2] + g[3]) * ia); q[2] = q8((b[0] + b[1] + b[2] + b[3]) * ia); q[3] = q8(A * .25f);
    }
  }
  stats[0] = ne; stats[1] = ns;
}
// line drawing of the last render: alpha = distance to the nearest change of id (or depth), line radius rad px. mode 1: only the outer silhouette.
EX("edges") void edges(int W, int H, int X0, int Y0, int X1, int Y1, float rad, int mode) {
  int R = (int)(rad + 1.5f);
  for (int y = Y0; y < Y1; y++) for (int x = X0; x < X1; x++) {
    int i = y * W + x; i32 id = idbuf[i]; float t = tbuf[i], best = 99;
    int far = 1; { static const int o8[8][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}, {1, 1}, {-1, 1}, {1, -1}, {-1, -1}}; for (int r = R; r > 0 && far; r = r > 2 ? r - 2 : r - 1) for (int k = 0; k < 8; k++) { int X = x + o8[k][0] * r, Y = y + o8[k][1] * r; if (X < X0 || Y < Y0 || X >= X1 || Y >= Y1) continue; int j = Y * W + X; if (idbuf[j] != id || (id && fabs1(tbuf[j] - t) > t * .03f)) { far = 0; break; } } }
    if (!far) for (int dy = -R; dy <= R; dy++) for (int dx = -R; dx <= R; dx++) { int X = x + dx, Y = y + dy; if (X < X0 || Y < Y0 || X >= X1 || Y >= Y1) continue; int j = Y * W + X; int diff = mode ? (idbuf[j] == 0) != (id == 0) : idbuf[j] != id || (id && fabs1(tbuf[j] - t) > t * .03f); if (diff) { float d = fsqrt((float)(dx * dx + dy * dy)); if (d < best) best = d; } }
    float a = satf(rad + .5f - (best - .5f)); u8 *q = edgeb + i * 4; q[0] = q[1] = q[2] = 255; q[3] = q8(a);
  }
}

// ------------------------------------------------------------------ finish: vignette, paper mottling and film grain over the whole picture
// px: rgba8 in color[] (the JS side copies the frame in and out), o: grain amplitude (0..255 units) mid tones / darks, vignette strength
EX("finish") void finish(int W, int H, float grain, float flo, float vig, float vr, float mott, float vx, float vy) {
  int ox = (int)env[40], oy = (int)env[41];
  for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) {
    u8 *q = color + (y * W + x) * 4; float r = q[0], g = q[1], b = q[2]; float l = maxf(r, maxf(g, b)) / 255.f; float n = noise[((y + ox * 3) & (NSZ - 1)) * NSZ + ((x + oy * 5) & (NSZ - 1))] * (flo + grain * 4 * l * (1 - l));
    float dx = ((float)x / W - vx), dy = ((float)y / H - vy) * .72f, d = fsqrt(dx * dx + dy * dy); float v = 1 - vig * smf(vr, .72f, d);
    if (mott > 0) { int mx = (int)(x * .042f * 1920.f / W), my = (int)(y * .042f * 1920.f / W); float fx = x * .042f * 1920.f / W - mx, fy = y * .042f * 1920.f / W - my; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); float a = noise[(my & (NSZ - 1)) * NSZ + (mx & (NSZ - 1))], c = noise[(my & (NSZ - 1)) * NSZ + ((mx + 1) & (NSZ - 1))], e = noise[((my + 1) & (NSZ - 1)) * NSZ + (mx & (NSZ - 1))], f = noise[((my + 1) & (NSZ - 1)) * NSZ + ((mx + 1) & (NSZ - 1))]; float m = a + (c - a) * fx, k = e + (f - e) * fx; v *= 1 + mott * (m + (k - m) * fy); }
    r = r * v + n; g = g * v + n; b = b * v + n * .92f; q[0] = r < 0 ? 0 : r > 255 ? 255 : (u8)(r + .5f); q[1] = g < 0 ? 0 : g > 255 ? 255 : (u8)(g + .5f); q[2] = b < 0 ? 0 : b > 255 ? 255 : (u8)(b + .5f);
  }
}
