// core.cc · the light renderer of The Good Takeoff. CPU only, 16 pixels at a time, one process per core.
// A scene is a list of triangles with materials (a material is a PALETTE RAMP, light only decides the place on the ramp, and every transition breaks up
// into printed grain). One frame = N sub-samples (time, sub-pixel and lens jitter) summed in linear light: edges, motion blur and small depth of field in one go.
// Passes per sample: shadow map -> mirror image for the water -> picture. Once per frame: blurred front layers, light shafts, bloom, tone, print grain, YUV.
// No scenes and no motifs in here. A film adds its own pixel shaders in a file that is compiled in (FILM_SHADERS).
#include "simd.h"
#include <node_api.h>
#include <vector>
#include <algorithm>
#include <cstdlib>
#include <cstdio>
#include <chrono>

// ---------------------------------------------------------------------------------------------------------------- state
struct Cam { float R[9], C[3], f, cx, cy, nearz; };                                  // rows: right, up, forward
struct Mesh { std::vector<float> v; std::vector<uint32_t> i; float c[3], r; };           // v: x y z nx ny nz u v; bounding ball
struct Mat {                                                                          // 64 floats, see index.mjs MAT for the order
  float dark[3], mid[3], lit[3], hot[3], emi[3], trans;                               // 0..15
  float amb0, amb1, side, key, wrap, stip, stipA, haze;                               // 16..23
  float rim, rimP, transK, twoSided, unlit, noShadow, ax, ay;                         // 24..31
  float tex, texMode, blend, alpha, pattern, pp[8], id;                               // 32..45  (tex -1 = none)
  float ptK, shade, aoY, aoK, grainS, pad[13];
};
struct Item { int mesh, mat, flags, layer; float M[12]; uint32_t i0, i1; float wc[3], wr, dist; };           // mesh -1 = dynamic arena range
enum { FL_SHADOW = 1, FL_MIRROR = 2, FL_MAIN = 4, FL_LINE = 8, FL_DOT = 16 };
struct Light { float p[3], c[3], r, i; };
struct Tex { int w, h, ch, lv; std::vector<std::vector<float>> m; std::vector<int> mw, mh; };
enum { E_N = 160 };
static float E[E_N];                                                                 // environment, order in index.mjs ENV
#define EV(name, i) static const int name = i;
EV(E_SUN, 0) EV(E_SUNCOL, 3) EV(E_GLOWDIR, 6) EV(E_HAZED, 9) EV(E_HAZEK, 10) EV(E_HAZECOOL, 11) EV(E_HAZEWARM, 14)
EV(E_ZEN, 17) EV(E_MID, 20) EV(E_HOR, 23) EV(E_SKYH, 26) EV(E_DISC, 28) EV(E_DISCR, 31) EV(E_DISCC0, 32) EV(E_DISCC1, 35) EV(E_GLOW1, 38) EV(E_GLOW2, 42) EV(E_GLOW3, 46)
EV(E_STARS, 50) EV(E_TIME, 51) EV(E_WATER, 52) EV(E_WDEEP, 53) EV(E_WLIGHT, 56) EV(E_WGOLD, 59) EV(E_WAMP, 62) EV(E_WSCALE, 63) EV(E_WREFL, 64) EV(E_WGLIT, 65) EV(E_SKYGRAIN, 66) EV(E_CLOUD, 67) EV(E_SHBIAS, 72) EV(E_SHSOFT, 73) EV(E_WGRAIN, 74) EV(E_WSTREAK, 75) EV(E_CLOUDC, 76) EV(E_FREE, 96)
static const float *sunD = E + E_SUN;
static int W = 0, H = 0, ST = 0, W2, H2, ST2;                                          // full size, stride; mirror buffers are half size
static float SC = 1;                                                                  // pixels per design pixel
static float *cr, *cg, *cb, *cm, *zb;                                                 // current sample: colour, sky mask, 1/depth
static float *mr, *mg, *mb, *mz;                                                      // mirror image (half size)
struct Layer { float *r, *g, *b, *a, *m; float w; bool used; }; static Layer lay[4];
static const int SHN = 2048; static float *shm; static float SU[3], SV[3], SO[3], SS;    // shadow map and its frame
static bool shOn = false;
static Cam cam, cam2;
static std::vector<Mesh> meshes; static std::vector<Mat> mats; static std::vector<Tex> texs; static std::vector<Light> lights;
static const int NG = 512; static float *g1, *g2;                                     // two printed-grain tiles, uniform 0..1, padded by 16 columns
static float *arenaV; static uint32_t *arenaI;
static float rings[64][6]; static int nrings = 0;                                     // water rings: x z age strength speed width
static float wakes[8][8]; static int nwakes = 0;                                      // wakes: x z dirx dirz speed length strength width
static float tm_[8];
static double now() { return std::chrono::duration<double, std::milli>(std::chrono::steady_clock::now().time_since_epoch()).count(); }
static float *al(size_t n) { void *p = nullptr; if (posix_memalign(&p, 64, n * 4 + 256)) abort(); memset(p, 0, n * 4 + 256); return (float *)p; }

// ------------------------------------------------------------------------------------------------------------- printed grain
// Uniform 0..1 values without low frequencies (high-passed noise, then rank-equalised), so "density > grain" prints exactly the density.
static void makeGrain(float *dst, uint32_t seed, float s0, float s1) {
  const int N = NG; std::vector<float> w(N * N), a(N * N), b(N * N), t(N * N); uint64_t s = seed * 2654435761ull + 12345;
  auto rnd = [&]() { s = s * 6364136223846793005ull + 1442695040888963407ull; return (float)((s >> 40) & 0xffffff) / 16777216.f; };
  for (auto &x : w) x = rnd() + rnd() + rnd() - 1.5f;
  auto blur = [&](std::vector<float> &src, std::vector<float> &out, float sig) { int R = (int)ceilf(sig * 3); std::vector<float> k; float sum = 0; for (int i = -R; i <= R; i++) { float v = expf(-i * i / (2 * sig * sig)); k.push_back(v); sum += v; }
    for (int y = 0; y < N; y++) for (int x = 0; x < N; x++) { float v = 0; for (int i = -R; i <= R; i++) v += src[y * N + ((x + i) & (N - 1))] * k[i + R]; t[y * N + x] = v / sum; }
    for (int y = 0; y < N; y++) for (int x = 0; x < N; x++) { float v = 0; for (int i = -R; i <= R; i++) v += t[((y + i) & (N - 1)) * N + x] * k[i + R]; out[y * N + x] = v / sum; } };
  blur(w, a, s0); blur(w, b, s1); for (int i = 0; i < N * N; i++) a[i] -= b[i];
  std::vector<int> id(N * N); for (int i = 0; i < N * N; i++) id[i] = i; std::sort(id.begin(), id.end(), [&](int x, int y) { return a[x] < a[y]; });
  for (int i = 0; i < N * N; i++) b[id[i]] = (i + .5f) / (N * N);
  for (int y = 0; y < N; y++) for (int x = 0; x < N + 16; x++) dst[y * (N + 16) + x] = b[y * N + (x & (N - 1))];
}
INL vf grain(const float *g, int x, int y) { return ld(g + ((y & (NG - 1)) * (NG + 16)) + (x & (NG - 1))); }
// density d (0..1) printed with grain n; st 0 = smooth, 1 = all grain
INL vf spray(vf d, vf n, vf stp) { d = sat(d); vf q = d * 1.36f - .18f, t = sat((q - n) * (1.f / .36f) + .5f); t = t * t * (3.f - 2.f * t); return d + (t - d) * stp; }

// ------------------------------------------------------------------------------------------------------------- sky
struct Px { vf X, Y; int x, y; };                                                      // pixel centre in render pixels
INL v3 rayDir(const Cam &c, vf X, vf Y) { vf a = (X - c.cx) * (1 / c.f), b = (c.cy - Y) * (1 / c.f); return V3(c.R[0] * a + c.R[3] * b + c.R[6], c.R[1] * a + c.R[4] * b + c.R[7], c.R[2] * a + c.R[5] * b + c.R[8]); }
// d need not be normalised. disc: draw the sun itself. Returns linear colour; mask = how much of it is bright sky (feeds the light shafts)
INL v3 sky(v3 d, vf n1, vf n2, bool disc, bool stars, vf *mask) {
  vf il = rsqrt(dot(d, d)); d = d * il;
  vf el = d.y, h = sat(el * E[E_SKYH]), h2 = sat(el * E[E_SKYH + 1]);
  vf t1 = 1.f - (1.f - h) * (1.f - h) * (1.f - h); vf t2 = sat(1.f - vexp(-h2 * 3.2f)); t2 = spray(t2, n1, F(E[E_SKYGRAIN]));
  v3 c = mix(mix(V3(E + E_HOR), V3(E + E_MID), t2), V3(E + E_ZEN), spray(t1, n2, F(E[E_SKYGRAIN] * .8f)));
  const float *S = E + E_DISC; vf cs = d.x * S[0] + d.y * S[1] + d.z * S[2];              // S: direction to the centre of the sun
  vf ang = vsqrt(vmax(2.f - 2.f * cs, F(0)));                                            // ~ angle to the centre
  float R = E[E_DISCR]; vf e = vmax(ang - R, F(0));
  for (int k = 0; k < 3; k++) { const float *G = E + E_GLOW1 + 4 * k; vf a = vexp(-e * G[3]); a = spray(a, k & 1 ? n2 : n1, F(E[E_SKYGRAIN] * (k == 2 ? .9f : .6f))); c = c + V3(G) * a; }
  if (E[E_CLOUD] > 0) {                                                                  // long flat cloud bands, lit from the sun's side
    vf az = d.x / vmax(vabs(d.z), F(.05f)), q = el * E[E_CLOUD + 1]; vf b = fbm(az * E[E_CLOUD + 2] + E[E_TIME] * E[E_CLOUD + 3], q * 9.f, 4); vf env = smooth(.10f, .45f, q) * smooth(1.f, .55f, q);
    vf m = smooth(.50f, .62f, b * (.72f + .5f * env)) * env * E[E_CLOUD]; vf warm = vexp(-e * 3.2f); m = spray(m, n2, F(.35f)); c = mix(c, mix(V3(E + E_CLOUDC), V3(E + E_CLOUDC + 3), spray(warm, n1, F(.5f))), m * .85f);
  }
  vf dm = F(0);
  if (disc) { vf px = F(1.f / cam.f); dm = sat((R - ang) / px + .5f); vf q = ang * (1.f / R); vf t = spray(smooth(F(.35f), F(1.02f), q), n1, F(.55f)); c = mix(c, mix(V3(E + E_DISCC0), V3(E + E_DISCC1), t), dm); }
  if (stars && E[E_STARS] > 0) {                                                         // a few clean stars on a jittered grid of directions
    vf u = d.x / vmax(vabs(d.z), F(.05f)) * 26.f, v = el / vmax(vabs(d.z), F(.05f)) * 26.f; vf iu = vfloor(u), iv = vfloor(v); vi a = toi(iu), b = toi(iv);
    vf on = hash(a + 91, b + 17), ox = .2f + .6f * hash(a + 5, b + 77), oy = .2f + .6f * hash(a + 33, b + 3); vf dx = u - iu - ox, dy = v - iv - oy, r = vsqrt(dx * dx + dy * dy);
    vf rr = .010f + .022f * hash(a + 9, b + 44), tw = .75f + .25f * vsin(E[E_TIME] * 1.7f + on * 90.f), aa = F(26.f / cam.f); vf s = sat((rr - r) / aa + .5f) * smooth(.80f, .82f, on) * tw * smooth(.10f, .34f, el) * (1.f - dm); c = c + V3(.80f, .82f, .95f) * (s * E[E_STARS]); }
  if (mask) *mask = vmax(dm, vexp(-e * 5.f) * .55f);
  return c;
}
INL v3 hazeOf(v3 dn) { const float *S = E + E_DISC; vf cs = dn.x * S[0] + dn.y * S[1] + dn.z * S[2]; vf ang = vsqrt(vmax(2.f - 2.f * cs, F(0))); return mix(V3(E + E_HAZECOOL), V3(E + E_HAZEWARM), vexp(-vmax(ang - E[E_DISCR] * .6f, F(0)) * E[E_HAZEK])); }

// ------------------------------------------------------------------------------------------------------------- textures
INL vf texA(const Tex &T, int ch, vf u, vf v, float lod) {
  int l = (int)floorf(lod); float f = lod - l; if (l < 0) { l = 0; f = 0; } if (l >= T.lv - 1) { l = T.lv - 1; f = 0; }
  auto s = [&](int L) { int w = T.mw[L], h = T.mh[L]; vf x = vmin(vmax(u * (float)w - .5f, F(0)), F(w - 1.001f)), y = vmin(vmax(v * (float)h - .5f, F(0)), F(h - 1.001f)); vi ix = toi(x), iy = toi(y); vf fx = x - tof(ix), fy = y - tof(iy);
    const float *p = T.m[L].data() + (size_t)ch * w * h; vi k = iy * w + ix; vf a = gather(p, k), b = gather(p, k + 1), c = gather(p, k + w), d = gather(p, k + w + 1); return mix(mix(a, b, fx), mix(c, d, fx), fy); };
  vf r = s(l); if (f > .01f && l + 1 < T.lv) r = mix(r, s(l + 1), F(f)); return r;
}

// ------------------------------------------------------------------------------------------------------------- shading
struct Sf { v3 n, p; vf u, v, w; vf g1, g2; float lod; int x, y; };                     // surface point
#ifndef FILM_PATTERNS
INL void filmPattern(int id, const Mat &m, Sf &s, vf &amb, vf &key, v3 &emi, vf &alpha) {}
#endif
#ifdef FILM_SHADERS
#include FILM_SHADERS
#endif
static float shJx, shJy;
INL vf shadowAt(v3 p, vf n1, vf n2) {
  if (!shOn) return F(1);
  v3 q = p - V3(SO); vf x = (q.x * SU[0] + q.y * SU[1] + q.z * SU[2]) * SS + SHN * .5f, y = (q.x * SV[0] + q.y * SV[1] + q.z * SV[2]) * SS + SHN * .5f, d = q.x * sunD[0] + q.y * sunD[1] + q.z * sunD[2];
  float so = E[E_SHSOFT] * SS; x += (fract(n1 + shJx) - .5f) * so; y += (fract(n2 + shJy) - .5f) * so;
  vi in = (x > 1) & (x < SHN - 2) & (y > 1) & (y < SHN - 2); vi k = toi(vmin(vmax(y, F(0)), F(SHN - 1))) * SHN + toi(vmin(vmax(x, F(0)), F(SHN - 1)));
  vf z = gather(shm, k); return (in & (z > d + E[E_SHBIAS])) ? F(0) : F(1);
}
INL v3 shade(const Mat &m, Sf &s, vf &alpha) {
  v3 V = V3(cam.C) - s.p; vf dist = length(V); V = V * (1.f / vmax(dist, F(1e-4f)));
  v3 n = normalize(s.n); vf nv = dot(n, V); if (m.twoSided > 1.5f) { vi b = nv < 0; n = {b ? -n.x : n.x, b ? -n.y : n.y, b ? -n.z : n.z}; nv = vabs(nv); } else { vf q = vmin(nv, F(0)) * 2.f; n = n - V * q; nv = vabs(nv); }     // 2: thin sheets seen from both sides. Else: a normal that points away is only bent back over the edge, so a glowing rim stays on its side
  vf a = F(m.alpha); v3 emi = V3(m.emi); vf ink = F(1);
  if (m.tex >= 0) { const Tex &T = texs[(int)m.tex]; if (T.ch == 1) { vf t = texA(T, 0, s.u, s.v, s.lod); if (m.texMode > .5f) ink = t; else a = a * t; } else { vf ta = texA(T, 3, s.u, s.v, s.lod); a = a * ta; vf ia = 1.f / vmax(ta, F(1e-3f)); v3 tc = {texA(T, 0, s.u, s.v, s.lod) * ia, texA(T, 1, s.u, s.v, s.lod) * ia, texA(T, 2, s.u, s.v, s.lod) * ia}; if (m.unlit > 0) { alpha = a; return tc * V3(m.emi) + tc * F(0); } emi = tc * V3(m.emi); } }
  if (m.unlit > 0) { alpha = a; vf t = spray(s.v, s.g1, F(m.stip)); return mix(V3(m.emi), V3(m.hot), t) * F(1); }      // unlit: vertical ramp emi (top) -> hot (bottom)
  vf amb = m.amb0 + (m.amb1 - m.amb0) * (n.y * .5f + .5f) + m.side * vpow(sat((n.x * E[E_GLOWDIR] + n.y * E[E_GLOWDIR + 1] + n.z * E[E_GLOWDIR + 2]) * .5f + .5f), 2.f);
  vf ndl = n.x * sunD[0] + n.y * sunD[1] + n.z * sunD[2]; vf sh = m.noShadow > 0 ? F(1) : shadowAt(s.p + n * F(.02f), s.g1, s.g2);
  vf key = sat((ndl + m.wrap) * (1.f / (1.f + m.wrap))) * m.key;
  vf rim = vpow(1.f - sat(nv), m.rimP) * sat(ndl * .5f + .62f) * m.rim;                    // grazing light: the glowing edge
  vf tr = sat(-ndl) * m.trans;                                                         // light that comes through thin cloth
  key = (key + rim) * (.12f + .88f * sh) + tr * (.35f + .65f * sh);
  if (m.aoK > 0) { vf q = sat((s.p.y - m.aoY) * m.aoK); amb = amb * (.45f + .55f * q); }
  amb = amb * ink; key = key * ink;
  if (m.pattern > 0) filmPattern((int)m.pattern, m, s, amb, key, emi, a);
  vf A = spray(amb, s.g1, F(m.stipA)), K = spray(key, s.g2, F(m.stip)), Hh = spray(key - 1.f, s.g1, F(m.stip * .7f));
  v3 base = mix(V3(m.dark), V3(m.mid), A); v3 c = mix(base, V3(m.lit), K); c = mix(c, V3(m.hot), Hh);
  for (auto &L : lights) { v3 d = V3(L.p) - s.p; vf d2 = dot(d, d); vf i = L.i / (1.f + d2 * (1.f / (L.r * L.r))) * smooth(F(9.f * L.r * L.r), F(2.f * L.r * L.r), d2); vf nl = sat((dot(n, d) * rsqrt(vmax(d2, F(1e-6f))) + .25f) * .8f); vf q = i * nl * m.ptK; q = spray(sat(q), s.g2, F(m.stip * .8f)) + vmax(q - 1.f, F(0)); c = c + (V3(L.c) * (V3(m.mid) * .9f + V3(m.lit) * .10f + V3(.09f, .09f, .09f))) * q; }
  c = c + emi;
  if (m.haze > 0) { vf hz = (1.f - vexp(-dist * E[E_HAZED])) * m.haze; c = mix(c, hazeOf(V * -1.f), sat(hz)); }
  alpha = a; return c;
}

// ------------------------------------------------------------------------------------------------------------- triangles
struct Vt { float x, y, iw, a[8]; };                                                 // a: n.xyz p.xyz u v, all divided by depth
struct Tgt { float *r, *g, *b, *m, *z; int w, h, st; const Cam *c; bool mirror; };
struct Pl { float a, b, c; };
template <int MODE>                                                                  // 0 picture, 1 mirror, 2 depth only
static void tri(const Tgt &T, const Mat &m, const Vt *v0, const Vt *v1, const Vt *v2, float lod) {
  float ar = (v1->x - v0->x) * (v2->y - v0->y) - (v2->x - v0->x) * (v1->y - v0->y); if (fabsf(ar) < 1e-7f) return; if (ar < 0) { std::swap(v1, v2); ar = -ar; }
  float ymin = std::min({v0->y, v1->y, v2->y}), ymax = std::max({v0->y, v1->y, v2->y}); int y0 = std::max(0, (int)ceilf(ymin - .5f)), y1 = std::min(T.h - 1, (int)floorf(ymax - .5f)); if (y0 > y1) return;
  float xmin = std::min({v0->x, v1->x, v2->x}), xmax = std::max({v0->x, v1->x, v2->x}); if (xmax < 0 || xmin > T.w) return;
  float ia = 1 / ar; Pl b[3]; const Vt *p[3] = {v0, v1, v2};
  for (int k = 0; k < 3; k++) { const Vt *q = p[(k + 1) % 3], *s = p[(k + 2) % 3]; b[k].a = (q->y - s->y) * ia; b[k].b = (s->x - q->x) * ia; b[k].c = (q->x * s->y - s->x * q->y) * ia; }
  auto pl = [&](float A, float B, float C) { Pl r = {b[0].a * A + b[1].a * B + b[2].a * C, b[0].b * A + b[1].b * B + b[2].b * C, b[0].c * A + b[1].c * B + b[2].c * C}; return r; };
  Pl iz = pl(v0->iw, v1->iw, v2->iw), at[8]; if (MODE != 2) for (int k = 0; k < 8; k++) at[k] = pl(v0->a[k], v1->a[k], v2->a[k]);
  const int ax = (int)m.ax, ay = (int)m.ay; const bool bl = m.blend > 0; Sf s; s.lod = lod;
  for (int y = y0; y <= y1; y++) {
    float Y = y + .5f, xs = 0, xe = (float)T.w; bool no = false;
    for (int k = 0; k < 3; k++) { float c = b[k].b * Y + b[k].c, a = b[k].a; if (a > 1e-12f) xs = std::max(xs, -c / a); else if (a < -1e-12f) xe = std::min(xe, -c / a); else if (c < -1e-6f) no = true; }
    if (no) continue; int ix0 = std::max(0, (int)ceilf(xs - .5f - 1e-3f)), ix1 = std::min(T.w - 1, (int)floorf(xe - .5f + 1e-3f)); if (ix0 > ix1) continue;
    float *zr = T.z + (size_t)y * T.st;
    for (int x = ix0 & ~15; x <= ix1; x += 16) {
      vi xi = IRAMP + x, mk = (xi >= ix0) & (xi <= ix1); vf X = tof(xi) + .5f; vf z = iz.a * X + (iz.b * Y + iz.c), zo = ld(zr + x); mk &= z > zo; if (!any(mk)) continue;
      if (MODE == 2) { mst(zr + x, z, mk); continue; }
      vf w = 1.f / z; auto A = [&](int k) { return (at[k].a * X + (at[k].b * Y + at[k].c)) * w; };
      s.n = {A(0), A(1), A(2)}; s.p = {A(3), A(4), A(5)}; s.u = A(6); s.v = A(7); s.w = w; s.x = x; s.y = y;
      if (MODE == 1) { mk &= s.p.y > 0.f; if (!any(mk)) continue; }
      s.g1 = grain(g1, x - ax, y - ay); s.g2 = grain(g2, x - ax, y - ay);
      vf al; v3 c = shade(m, s, al); size_t o = (size_t)y * T.st + x;
      if (bl) { vf a = mk ? sat(al) : F(0); vf R = ld(T.r + o), G = ld(T.g + o), B = ld(T.b + o); if (m.blend > 1.5f) { st(T.r + o, R + c.x * a); st(T.g + o, G + c.y * a); st(T.b + o, B + c.z * a); } else { st(T.r + o, mix(R, c.x, a)); st(T.g + o, mix(G, c.y, a)); st(T.b + o, mix(B, c.z, a)); if (T.m) { vf M = ld(T.m + o); st(T.m + o, M * (1.f - a)); } } }
      else { if (m.tex >= 0 || m.pattern > 0) { mk &= al > .5f; if (!any(mk)) continue; } mst(T.r + o, c.x, mk); mst(T.g + o, c.y, mk); mst(T.b + o, c.z, mk); mst(zr + x, z, mk); if (T.m) mst(T.m + o, F(0), mk); }
    }
  }
}
struct Cv { float c[3], n[3], p[3], u, v; };                                          // camera space, world normal and position
INL Vt proj(const Cam &c, const Cv &q) { Vt r; float iw = 1 / q.c[2]; r.iw = iw; r.x = c.cx + c.f * q.c[0] * iw; r.y = c.cy - c.f * q.c[1] * iw; for (int k = 0; k < 3; k++) { r.a[k] = q.n[k] * iw; r.a[3 + k] = q.p[k] * iw; } r.a[6] = q.u * iw; r.a[7] = q.v * iw; return r; }
static void ball(const float *v, size_t n, float *c, float &r) { float lo[3] = {1e9f, 1e9f, 1e9f}, hi[3] = {-1e9f, -1e9f, -1e9f}; for (size_t k = 0; k < n; k++) for (int a = 0; a < 3; a++) { float x = v[8 * k + a]; lo[a] = std::min(lo[a], x); hi[a] = std::max(hi[a], x); } float q = 0; for (int a = 0; a < 3; a++) { c[a] = (lo[a] + hi[a]) * .5f; q += (hi[a] - lo[a]) * (hi[a] - lo[a]); } r = .5f * sqrtf(q); }
// is the ball (centre c in world space, radius r) inside the picture of the camera?
static bool inView(const Tgt &T, const float *c, float r, bool mirror) { const Cam &k = *T.c; float d[3] = {c[0] - k.C[0], (mirror ? -c[1] : c[1]) - k.C[1], c[2] - k.C[2]}, p[3]; for (int a = 0; a < 3; a++) p[a] = k.R[3 * a] * d[0] + k.R[3 * a + 1] * d[1] + k.R[3 * a + 2] * d[2]; if (p[2] + r < k.nearz) return false;
  auto side = [&](float a, float b) { return (a * k.f + b * p[2]) / sqrtf(k.f * k.f + b * b) > -r; }; return side(p[0], k.cx) && side(-p[0], T.w - k.cx) && side(-p[1], k.cy) && side(p[1], T.h - k.cy); }
static std::vector<Cv> cvb; static std::vector<Vt> vtb; static std::vector<uint8_t> okb, bkb;
template <int MODE>
static void drawItem(const Tgt &T, const Item &it) {
  const Mat &m = mats[it.mat]; const Cam &c = *T.c; const float *V; const uint32_t *I; size_t n, v0 = 0, v1;
  if (it.mesh >= 0) { V = meshes[it.mesh].v.data(); I = meshes[it.mesh].i.data(); n = meshes[it.mesh].i.size(); v1 = meshes[it.mesh].v.size() / 8; }
  else { V = arenaV; I = arenaI + it.i0; n = it.i1 - it.i0; v0 = ~0u; v1 = 0; for (size_t k = 0; k < n; k++) { v0 = std::min<size_t>(v0, I[k]); v1 = std::max<size_t>(v1, I[k] + 1); } }
  if (!n) return; if (cvb.size() < v1 - v0) { cvb.resize(v1 - v0 + 1024); vtb.resize(v1 - v0 + 1024); okb.resize(v1 - v0 + 1024); bkb.resize(v1 - v0 + 1024); }
  const float *M = it.M; float my = MODE == 1 ? -1.f : 1.f;
  if (MODE == 2) { const float *c = it.wc; float q[3] = {c[0] - SO[0], c[1] - SO[1], c[2] - SO[2]}, x = (q[0] * SU[0] + q[1] * SU[1] + q[2] * SU[2]) * SS + SHN * .5f, y = (q[0] * SV[0] + q[1] * SV[1] + q[2] * SV[2]) * SS + SHN * .5f, r = it.wr * SS; if (x < -r || y < -r || x > SHN + r || y > SHN + r) return; } else if (!inView(T, it.wc, it.wr, MODE == 1)) return;
  const bool solid = MODE != 2 && m.twoSided < .5f && m.blend <= 0;                      // closed bodies: faces that look away are never seen
  if (MODE == 2) {
    for (size_t k = v0; k < v1; k++) { const float *q = V + 8 * k; float p[3]; for (int a = 0; a < 3; a++) p[a] = M[4 * a] * q[0] + M[4 * a + 1] * q[1] + M[4 * a + 2] * q[2] + M[4 * a + 3] - SO[a]; Vt &r = vtb[k - v0]; r.x = (p[0] * SU[0] + p[1] * SU[1] + p[2] * SU[2]) * SS + SHN * .5f; r.y = (p[0] * SV[0] + p[1] * SV[1] + p[2] * SV[2]) * SS + SHN * .5f; r.iw = p[0] * sunD[0] + p[1] * sunD[1] + p[2] * sunD[2]; }
    for (size_t k = 0; k < n; k += 3) tri<2>(T, m, &vtb[I[k] - v0], &vtb[I[k + 1] - v0], &vtb[I[k + 2] - v0], 0); return; }
  bool allok = true, none = true;
  for (size_t k = v0; k < v1; k++) { const float *q = V + 8 * k; Cv &r = cvb[k - v0];
    for (int a = 0; a < 3; a++) { r.p[a] = M[4 * a] * q[0] + M[4 * a + 1] * q[1] + M[4 * a + 2] * q[2] + M[4 * a + 3]; r.n[a] = M[4 * a] * q[3] + M[4 * a + 1] * q[4] + M[4 * a + 2] * q[5]; }
    float d[3] = {r.p[0] - c.C[0], my * r.p[1] - c.C[1], r.p[2] - c.C[2]}; for (int a = 0; a < 3; a++) r.c[a] = c.R[3 * a] * d[0] + c.R[3 * a + 1] * d[1] + c.R[3 * a + 2] * d[2]; r.u = q[6]; r.v = q[7];
    if (solid) { float e[3] = {c.C[0] - r.p[0], (MODE == 1 ? -c.C[1] : c.C[1]) - r.p[1], c.C[2] - r.p[2]}; bkb[k - v0] = r.n[0] * e[0] + r.n[1] * e[1] + r.n[2] * e[2] < -.02f * (fabsf(e[0]) + fabsf(e[1]) + fabsf(e[2])); }
    bool ok = r.c[2] > c.nearz; okb[k - v0] = ok; if (ok) { vtb[k - v0] = proj(c, r); none = false; } else allok = false; }
  if (none) return; float lod = 0; if (m.tex >= 0) { const Tex &X = texs[(int)m.tex]; for (size_t k = 0; k < n; k += 3) { const Cv *a = &cvb[I[k] - v0], *b = &cvb[I[k + 1] - v0], *d = &cvb[I[k + 2] - v0]; if (!(okb[I[k] - v0] && okb[I[k + 1] - v0] && okb[I[k + 2] - v0])) continue; const Vt *p = &vtb[I[k] - v0], *q = &vtb[I[k + 1] - v0], *s = &vtb[I[k + 2] - v0]; float pa = fabsf((q->x - p->x) * (s->y - p->y) - (s->x - p->x) * (q->y - p->y)), ta = fabsf((b->u - a->u) * (d->v - a->v) - (d->u - a->u) * (b->v - a->v)) * X.w * X.h; if (pa > 1e-3f) { lod = .5f * log2f(std::max(ta / pa, 1e-6f)); break; } } lod = std::max(0.f, lod); }
  for (size_t k = 0; k < n; k += 3) { uint32_t a = I[k] - v0, b = I[k + 1] - v0, d = I[k + 2] - v0; int ok = okb[a] + okb[b] + okb[d]; if (!ok || (solid && bkb[a] && bkb[b] && bkb[d])) continue;
    if (ok == 3) { tri<MODE>(T, m, &vtb[a], &vtb[b], &vtb[d], lod); continue; }
    Cv in[3] = {cvb[a], cvb[b], cvb[d]}, out[4]; int no = 0;                              // clip against the near plane
    for (int e = 0; e < 3; e++) { const Cv &p = in[e], &q = in[(e + 1) % 3]; bool po = p.c[2] > c.nearz, qo = q.c[2] > c.nearz; if (po) out[no++] = p; if (po != qo) { float t = (c.nearz - p.c[2]) / (q.c[2] - p.c[2]); Cv r; const float *pp = (const float *)&p, *qq = (const float *)&q; float *rr = (float *)&r; for (int j = 0; j < 11; j++) rr[j] = pp[j] + (qq[j] - pp[j]) * t; r.c[2] = c.nearz * 1.0001f; out[no++] = r; } }
    Vt vo[4]; for (int j = 0; j < no; j++) vo[j] = proj(c, out[j]); for (int j = 2; j < no; j++) tri<MODE>(T, m, &vo[0], &vo[j - 1], &vo[j], lod); }
}
// thin things and light points: V holds per element 12 floats (see index.mjs seg / dot). Depth tested, coverage by distance, blended.
static bool camPt(const Cam &c, const float *p, float my, float *o) { float d[3] = {p[0] - c.C[0], my * p[1] - c.C[1], p[2] - c.C[2]}; for (int a = 0; a < 3; a++) o[a] = c.R[3 * a] * d[0] + c.R[3 * a + 1] * d[1] + c.R[3 * a + 2] * d[2]; return o[2] > c.nearz; }
static void drawLines(const Tgt &T, const Item &it) {                                   // x y z  x y z  width(m)  r g b a  soft
  const Cam &c = *T.c; float my = T.mirror ? -1.f : 1.f; const Mat &m = mats[it.mat];
  for (uint32_t e = it.i0; e < it.i1; e++) { const float *q = arenaV + (size_t)e * 12; float A[3], B[3]; bool a = camPt(c, q, my, A), b = camPt(c, q + 3, my, B); if (!a && !b) continue; if (a != b) { float t = (c.nearz * 1.001f - A[2]) / (B[2] - A[2]); float P[3]; for (int k = 0; k < 3; k++) P[k] = A[k] + (B[k] - A[k]) * t; memcpy(a ? B : A, P, 12); }
    float iza = 1 / A[2], izb = 1 / B[2], xa = c.cx + c.f * A[0] * iza, ya = c.cy - c.f * A[1] * iza, xb = c.cx + c.f * B[0] * izb, yb = c.cy - c.f * B[1] * izb, wa = q[6] * c.f * iza * .5f, wb = q[6] * c.f * izb * .5f, al = q[10], mn = .55f;
    float soft = std::max(.5f, q[11]); float wm = std::max(std::max(wa, wb), mn) + soft + 1; int y0 = std::max(0, (int)(std::min(ya, yb) - wm)), y1 = std::min(T.h - 1, (int)(std::max(ya, yb) + wm)), x0 = std::max(0, (int)(std::min(xa, xb) - wm)), x1 = std::min(T.w - 1, (int)(std::max(xa, xb) + wm)); if (y0 > y1 || x0 > x1) continue;
    float dx = xb - xa, dy = yb - ya, l2 = dx * dx + dy * dy + 1e-6f; v3 col = V3(q + 7); if (m.haze > 0) { float d = .5f * (A[2] + B[2]); float hz = (1 - expf(-d * E[E_HAZED])) * m.haze; v3 hc = hazeOf(normalize(rayDir(c, F((xa + xb) * .5f), F((ya + yb) * .5f)))); col = mix(col, hc, F(hz)); }
    for (int y = y0; y <= y1; y++) { float sx0 = x0, sx1 = x1; if (fabsf(dy) > 1.f) { float ta = (y - wm - ya) / dy, tb = (y + wm - ya) / dy; if (ta > tb) std::swap(ta, tb); ta = std::max(0.f, ta); tb = std::min(1.f, tb); if (ta > tb) continue; float xx0 = xa + dx * ta, xx1 = xa + dx * tb; if (xx0 > xx1) std::swap(xx0, xx1); sx0 = std::max(sx0, xx0 - wm); sx1 = std::min(sx1, xx1 + wm); } if (sx0 > sx1) continue; size_t o0 = (size_t)y * T.st;
      for (int x = (int)sx0 & ~15; x <= (int)sx1; x += 16) { vf X = tof(IRAMP + x) + .5f - xa; float Y = y + .5f - ya; vf t = sat((X * dx + Y * dy) * (1 / l2)), ex = X - t * dx, ey = Y - t * dy, d = vsqrt(ex * ex + ey * ey), wd = wa + (wb - wa) * t, we = vmax(wd, F(mn)); vf cov = sat((we + soft * .5f - d) * (1 / soft)) * vmin(wd / we, F(1)) * al; vf z = iza + (izb - iza) * t, zo = ld(T.z + o0 + x); cov = z > zo ? cov : F(0); if (!any(cov > 0)) continue; size_t o = o0 + x; vf R = ld(T.r + o), G = ld(T.g + o), Bc = ld(T.b + o);
        if (m.blend > 1.5f) { st(T.r + o, R + col.x * cov); st(T.g + o, G + col.y * cov); st(T.b + o, Bc + col.z * cov); } else { st(T.r + o, mix(R, col.x, cov)); st(T.g + o, mix(G, col.y, cov)); st(T.b + o, mix(Bc, col.z, cov)); if (T.m) { vf M = ld(T.m + o); st(T.m + o, M * (1.f - cov)); } } } } }
}
static void drawDots(const Tgt &T, const Item &it) {                                    // x y z  radius(m)  r g b a  soft(0 disc .. 1 glow)  minpx  stretchy  -
  const Cam &c = *T.c; float my = T.mirror ? -1.f : 1.f; const Mat &m = mats[it.mat];
  for (uint32_t e = it.i0; e < it.i1; e++) { const float *q = arenaV + (size_t)e * 12; float A[3]; if (!camPt(c, q, my, A)) continue; float iz = 1 / A[2], xa = c.cx + c.f * A[0] * iz, ya = c.cy - c.f * A[1] * iz, r = q[3] * c.f * iz, al = q[7], mn = std::max(.6f, q[9] * SC * (T.mirror ? .5f : 1.f)); if (r < mn) { al *= (r * r) / (mn * mn); if (q[9] > 0) al = q[7]; r = mn; }
    float sy = 1 + q[10]; int y0 = std::max(0, (int)(ya - r * sy - 1)), y1 = std::min(T.h - 1, (int)(ya + r * sy + 1)), x0 = std::max(0, (int)(xa - r - 1)), x1 = std::min(T.w - 1, (int)(xa + r + 1)); if (y0 > y1 || x0 > x1) continue; float sf = q[8];
    for (int y = y0; y <= y1; y++) { size_t o0 = (size_t)y * T.st; float Y = (y + .5f - ya) / sy; for (int x = x0 & ~15; x <= x1; x += 16) { vf X = tof(IRAMP + x) + .5f - xa; vf d = vsqrt(X * X + Y * Y); vf cov; if (sf > 0) { vf u = sat(1.f - d * (1 / r)); cov = mix(sat(r - d + .5f), u * u * u, F(sf)); } else cov = sat(r - d + .5f); vf zo = ld(T.z + o0 + x); cov = iz > zo ? cov * al : F(0); if (!any(cov > 0)) continue; size_t o = o0 + x; vf R = ld(T.r + o), G = ld(T.g + o), B = ld(T.b + o);
        if (m.blend > 1.5f) { st(T.r + o, R + q[4] * cov); st(T.g + o, G + q[5] * cov); st(T.b + o, B + q[6] * cov); } else { st(T.r + o, mix(R, F(q[4]), cov)); st(T.g + o, mix(G, F(q[5]), cov)); st(T.b + o, mix(B, F(q[6]), cov)); if (T.m) { vf M = ld(T.m + o); st(T.m + o, M * (1.f - cov)); } } } } }
}

// ------------------------------------------------------------------------------------------------------------- water
// Slope of the surface at world (x, z). fp = size of a pixel on the water (m): everything smaller than that fades out, so the distance stays calm.
INL void waves(vf x, vf z, vf fp, vf &sx, vf &sz, vf &hgt) {
  float t = E[E_TIME], A = E[E_WAMP], S = E[E_WSCALE]; sx = F(0); sz = F(0); hgt = F(0);
  static const float D[6][5] = {{.18f, .98f, .55f, .020f, 1.0f}, {-.42f, .90f, .95f, .014f, 1.25f}, {.62f, .78f, 1.55f, .010f, 1.6f}, {-.20f, .97f, 2.6f, .0065f, 2.1f}, {.85f, .52f, 3.9f, .0042f, 2.5f}, {-.75f, .65f, 5.6f, .0028f, 3.0f}};
  for (int i = 0; i < 6; i++) { float k = D[i][2] * S; vf ph = (x * D[i][0] + z * D[i][1]) * k + t * D[i][4] + i * 1.7f; vf f = vexp(-(fp * k) * (fp * k) * 1.2f) * (D[i][3] * A); vf c = vcos(ph) * f * k; sx += c * D[i][0]; sz += c * D[i][1]; hgt += vsin(ph) * f; }
  static const float O[4][5] = {{.9f, 1.5f, .030f, .35f, -.22f}, {2.1f, 3.3f, .0135f, -.42f, .38f}, {4.6f, 7.6f, .0062f, .55f, .52f}, {9.5f, 16.f, .0030f, -.8f, -.7f}};     // wind ripples: noise, longer across than along
  for (int i = 0; i < 4; i++) { float kx = O[i][0] * S, kz = O[i][1] * S; vf dx, dz; vf n = noised(x * kx + t * O[i][3] + i * 31.f, z * kz + t * O[i][4] + i * 17.f, dx, dz); vf f = vexp(-(fp * kz) * (fp * kz) * .8f) * (O[i][2] * A); sx += dx * kx * f; sz += dz * kz * f; hgt += (n - .5f) * f; }
  for (int i = 0; i < nrings; i++) { const float *r = rings[i]; vf dx = x - r[0], dz = z - r[1], d = vsqrt(dx * dx + dz * dz + 1e-4f); float R = r[2] * r[4], wd = r[5] * (1 + .5f * r[2]); vf u = (d - R) * (1 / wd); vf env = vexp(-u * u) * (r[3] * expf(-r[2] * .9f)); vf c = env * vcos(u * 3.4f); vf id = 1.f / d; sx += c * dx * id; sz += c * dz * id; }
  for (int i = 0; i < nwakes; i++) { const float *r = wakes[i]; vf dx = x - r[0], dz = z - r[1], along = -(dx * r[2] + dz * r[3]), across = dx * r[3] - dz * r[2]; vf in = smooth(F(-.3f), F(.5f), along) * vexp(-along * (1 / r[5])); vf w = r[7] + along * .20f; vf u = (vabs(across) - w) * (2.6f / (r[7] * .8f + .3f)); vf arm = vexp(-u * u) * in * r[6]; vf ph = vcos(along * 2.6f - t * 1.2f + vabs(across) * 2.2f); vf s = across > 0 ? F(1) : F(-1); vf c = arm * (.6f + .4f * ph); sx += c * s * r[3] - c * .5f * r[2]; sz += -c * s * r[2] - c * .5f * r[3]; vf in2 = vexp(-across * across * (1 / (r[7] * r[7]))) * in; vf c2 = in2 * r[6] * .35f * vcos(along * 4.2f - t * 2.f); sx += c2 * r[2]; sz += c2 * r[3]; }
}
INL void mirAt(vf x, vf y, float hy, v3 &c) {                                           // mirror image at (x, y) of the full picture, bilinear, folded at the horizon
  y = hy + vabs(y - hy); x = vmin(vmax(x * .5f - .5f, F(0)), F(W2 - 1.01f)); y = vmin(vmax(y * .5f - .5f, F(0)), F(H2 - 1.01f)); vi ix = toi(x), iy = toi(y); vf fx = x - tof(ix), fy = y - tof(iy); vi k = iy * ST2 + ix;
  auto g = [&](const float *p) { return mix(mix(gather(p, k), gather(p, k + 1), fx), mix(gather(p, k + ST2), gather(p, k + ST2 + 1), fx), fy); }; c = {g(mr), g(mg), g(mb)}; }
// The background is soft and slow: it is worked out afresh only on every REUSE-th sample of a frame. In between, a pixel keeps the water or sky it had, and only what was hidden before is added.
static float *bgR, *bgG, *bgB, *bgM, *bgK;                                               // colour, open sky, kind (0 none, 1 sky, 2 water)
static void waterAndSky(bool fresh) {
  bool wat = E[E_WATER] > 0 && cam.C[1] > .02f; float hy = cam.cy; { v3 d = V3(cam.R[6], 0.f, cam.R[8]); float fx = cam.R[6], fz = cam.R[8], y = cam.R[3] * fx + cam.R[5] * fz, z = cam.R[6] * fx + cam.R[8] * fz; hy = cam.cy - cam.f * y / z; (void)d; }     // screen y of the horizon at the centre
  v3 deep = V3(E + E_WDEEP), lite = V3(E + E_WLIGHT), gold = V3(E + E_WGOLD);
  for (int y = 0; y < H; y++) { float Y = y + .5f; size_t o0 = (size_t)y * ST;
    for (int x = 0; x < W; x += 16) { vf X = tof(IRAMP + x) + .5f; v3 d = rayDir(cam, X, F(Y)); vf zo = ld(zb + o0 + x); size_t o = o0 + x; vf n1 = grain(g1, x, y), n2 = grain(g2, x, y);
      vi isw = wat ? (vi)(d.y < -1e-5f) : I(0); vf iw = -d.y * (1 / std::max(cam.C[1], .02f));                       // 1/depth of the water plane (depth along the view axis, d has unit forward part)
      vi w = isw & (iw > zo), s = ~isw & (zo <= 0.f);
      if (!fresh) { vf kd = ld(bgK + o); vi hs = s & (kd == 1.f), hw = w & (kd == 2.f), h = hs | hw; if (any(h)) { mst(cr + o, ld(bgR + o), h); mst(cg + o, ld(bgG + o), h); mst(cb + o, ld(bgB + o), h); mst(cm + o, ld(bgM + o), h); mst(zb + o, iw, hw); s &= ~hs; w &= ~hw; } } else st(bgK + o, F(0));
      if (any(s)) { vf mk; v3 c = sky(d, n1, n2, true, true, &mk); mst(cr + o, c.x, s); mst(cg + o, c.y, s); mst(cb + o, c.z, s); mst(cm + o, mk, s); mst(bgR + o, c.x, s); mst(bgG + o, c.y, s); mst(bgB + o, c.z, s); mst(bgM + o, mk, s); mst(bgK + o, F(1), s); }
      if (any(w)) { vf t = 1.f / vmax(iw, F(1e-5f)); vf wx = cam.C[0] + d.x * t, wz = cam.C[2] + d.z * t; vf hd = t * vsqrt(d.x * d.x + d.z * d.z), fp = hd * hd * (1.f / (cam.f * std::max(cam.C[1], .2f))) * .55f + hd * (1 / cam.f);
        vf sx, sz, hg; waves(wx, wz, fp, sx, sz, hg);
        vf nearK = vexp(-hd * .012f); float k = cam.f * E[E_WREFL]; vf rgh = F(.35f) + .65f * nearK; vf ox = (sx * cam.R[0] + sz * cam.R[2]), oy = (sx * cam.R[6] + sz * cam.R[8]);
        v3 c1, c2; mirAt(X + ox * k * 1.1f, Y + (oy * 2.f + .010f) * k * rgh, hy, c1); mirAt(X + ox * k * .6f, Y + (oy * 3.6f - .012f) * k * rgh, hy, c2); v3 rf = (c1 + c2) * .5f;
        vf dn = rsqrt(dot(d, d)); vf cosv = sat(-d.y * dn + oy * .8f); vf fr = .10f + .90f * vpow(1.f - cosv, 4.f); fr = sat(fr * .95f);
        vf face = sat(.5f + (oy * 9.f + hg * 2.f)); v3 body = mix(deep, lite, spray(face * .55f * (.35f + .65f * (1.f - nearK)) + .10f, n1, F(E[E_WGRAIN])));     // own colour of the water: lighter on the faces that look away from us
        v3 c = mix(body, rf, fr);
        vf lum = rf.x * .5f + rf.y * .4f + rf.z * .1f; vf gl = sat((oy * E[E_WGLIT] + lum * 1.15f - .55f) * 2.2f); c = mix(c, gold, spray(gl * sat(lum * 2.2f - .12f), n2, F(E[E_WGRAIN])) * .8f);      // glitter: only where the mirror image is already bright
        v3 hz = hazeOf(d * dn); c = mix(c, hz, sat(1.f - vexp(-hd * E[E_HAZED] * .7f)));
        mst(cr + o, c.x, w); mst(cg + o, c.y, w); mst(cb + o, c.z, w); mst(cm + o, F(0), w); mst(zb + o, iw, w); mst(bgR + o, c.x, w); mst(bgG + o, c.y, w); mst(bgB + o, c.z, w); mst(bgM + o, F(0), w); mst(bgK + o, F(2), w); } } }
}
static void mirrorSky() {
  for (int y = 0; y < H2; y++) { size_t o0 = (size_t)y * ST2; for (int x = 0; x < W2; x += 16) { size_t o = o0 + x; vi s = ld(mz + o) <= 0.f; if (!any(s)) continue; vf X = tof(IRAMP + x) + .5f; v3 d = rayDir(cam2, X, F(y + .5f)); d.y = vabs(d.y); vf n1 = F(.5f); v3 c = sky(d, n1, n1, true, false, nullptr); mst(mr + o, c.x, s); mst(mg + o, c.y, s); mst(mb + o, c.z, s); } }
}

// ------------------------------------------------------------------------------------------------------------- one sample
static std::vector<Item> items;
static std::vector<int> order;
static void drawAll(const Tgt &T, int layer, int mode) {
  for (int oi : order) { const Item &it = items[oi]; if (mode == 2) { if (it.flags & FL_SHADOW) drawItem<2>(T, it); continue; } if (mode == 1) { if (!(it.flags & FL_MIRROR)) continue; } else if (it.layer != layer || !(it.flags & FL_MAIN)) continue;
    if (mats[it.mat].blend > 0 && !(it.flags & (FL_LINE | FL_DOT))) continue; if (it.flags & FL_LINE) { continue; } if (it.flags & FL_DOT) continue; if (mode == 1) drawItem<1>(T, it); else drawItem<0>(T, it); } }
static void drawSoft(const Tgt &T, int layer, int mode) {                                // blended things, in the order of the scene, after sky and water
  for (auto &it : items) { if (mode == 1) { if (!(it.flags & FL_MIRROR)) continue; } else if (it.layer != layer || !(it.flags & FL_MAIN)) continue;
    if (it.flags & FL_LINE) drawLines(T, it); else if (it.flags & FL_DOT) drawDots(T, it); else if (mats[it.mat].blend > 0) { if (mode == 1) drawItem<1>(T, it); else drawItem<0>(T, it); } } }
static void renderSample(int idx, int n, int nl, int reuse) {
  double t0 = now(); const bool fresh = idx % reuse == 0;                              // shadow map, mirror image and background: only on fresh samples
  order.resize(items.size()); for (size_t k = 0; k < items.size(); k++) { Item &it = items[k]; order[k] = (int)k; if (it.flags & (FL_LINE | FL_DOT)) { it.dist = 0; continue; } float c[3], r; if (it.mesh >= 0) { memcpy(c, meshes[it.mesh].c, 12); r = meshes[it.mesh].r; } else { uint32_t a = ~0u, b = 0; for (uint32_t q = it.i0; q < it.i1; q++) { a = std::min(a, arenaI[q]); b = std::max(b, arenaI[q] + 1); } ball(arenaV + 8 * (size_t)a, b > a ? b - a : 0, c, r); }
    const float *M = it.M; float sc = 0; for (int a = 0; a < 3; a++) { it.wc[a] = M[4 * a] * c[0] + M[4 * a + 1] * c[1] + M[4 * a + 2] * c[2] + M[4 * a + 3]; float l = M[a] * M[a] + M[4 + a] * M[4 + a] + M[8 + a] * M[8 + a]; sc = std::max(sc, l); } it.wr = r * sqrtf(sc) * 1.01f; float d = 0; for (int a = 0; a < 3; a++) d += (it.wc[a] - cam.C[a]) * (it.wc[a] - cam.C[a]); it.dist = sqrtf(d) - it.wr; }
  std::stable_sort(order.begin(), order.end(), [](int a, int b) { return items[a].dist < items[b].dist; });
  shJx = fmodf(idx * .754877666f, 1.f); shJy = fmodf(idx * .569840291f, 1.f);
  bool anySh = false; for (auto &i : items) anySh |= (i.flags & FL_SHADOW) != 0; shOn = anySh && SS > 0;
  if (shOn && fresh) { for (size_t i = 0; i < (size_t)SHN * SHN; i++) shm[i] = -1e9f; Tgt T = {nullptr, nullptr, nullptr, nullptr, shm, SHN, SHN, SHN, &cam, false}; drawAll(T, 0, 2); }
  double t1 = now(); bool wat = E[E_WATER] > 0 && cam.C[1] > .02f;
  if (wat && fresh) { memset(mz, 0, (size_t)ST2 * H2 * 4); Tgt T = {mr, mg, mb, nullptr, mz, W2, H2, ST2, &cam2, true}; drawAll(T, 0, 1); mirrorSky(); drawSoft(T, 0, 1); }
  double t2 = now(); float wgt = 1.f / n;
  for (int l = 0; l < nl; l++) { memset(zb, 0, (size_t)ST * H * 4); Tgt T = {cr, cg, cb, cm, zb, W, H, ST, &cam, false}; Layer &Lr = lay[l]; bool has = l == 0; for (auto &i : items) has |= i.layer == l && (i.flags & FL_MAIN); if (!has) continue;
    if (l) { memset(cr, 0, (size_t)ST * H * 4); memset(cg, 0, (size_t)ST * H * 4); memset(cb, 0, (size_t)ST * H * 4); for (size_t i = 0; i < (size_t)ST * H; i++) cm[i] = 1; }
    double q0 = now(); drawAll(T, l, 0); double q1 = now(); if (!l) waterAndSky(fresh); double q2 = now(); drawSoft(T, l, 0); double q3 = now(); tm_[2] += q1 - q0; tm_[3] += q2 - q1; tm_[4] += q3 - q2;
    if (idx == 0 || !Lr.used) { Lr.used = true; memset(Lr.r, 0, (size_t)ST * H * 4); memset(Lr.g, 0, (size_t)ST * H * 4); memset(Lr.b, 0, (size_t)ST * H * 4); memset(Lr.m, 0, (size_t)ST * H * 4); }
    for (size_t i = 0; i < (size_t)ST * H; i += 16) { vf m = ld(cm + i), k = F(wgt); if (l) k = wgt * (1.f - m); st(Lr.r + i, ld(Lr.r + i) + ld(cr + i) * k); st(Lr.g + i, ld(Lr.g + i) + ld(cg + i) * k); st(Lr.b + i, ld(Lr.b + i) + ld(cb + i) * k); st(Lr.m + i, ld(Lr.m + i) + (l ? k : m * wgt)); } }
  double t3 = now(); tm_[0] += t1 - t0; tm_[1] += t2 - t1; tm_[5] += t3 - t2;                 // shadow, mirror, solid things, water + sky, soft things, picture as a whole, then post in two parts
}

// ------------------------------------------------------------------------------------------------------------- once per frame
static void boxH(const float *s, float *d, int w, int h, int stp, int r) { float k = 1.f / (2 * r + 1); for (int y = 0; y < h; y++) { const float *a = s + (size_t)y * stp; float *b = d + (size_t)y * stp; float v = a[0] * (r + 1); for (int i = 1; i <= r; i++) v += a[std::min(i, w - 1)]; for (int x = 0; x < w; x++) { b[x] = v * k; v += a[std::min(x + r + 1, w - 1)] - a[std::max(x - r, 0)]; } } }
static void boxV(const float *s, float *d, int w, int h, int stp, int r) { float k = 1.f / (2 * r + 1); std::vector<float> v(stp + 16); for (int x = 0; x < stp; x += 16) { vf q = ld(s + x) * (float)(r + 1); for (int i = 1; i <= r; i++) q += ld(s + (size_t)std::min(i, h - 1) * stp + x); st(&v[x], q); }
  for (int y = 0; y < h; y++) { const float *a = s + (size_t)std::min(y + r + 1, h - 1) * stp, *b = s + (size_t)std::max(y - r, 0) * stp; float *o = d + (size_t)y * stp; for (int x = 0; x < stp; x += 16) { vf q = ld(&v[x]); st(o + x, q * k); st(&v[x], q + ld(a + x) - ld(b + x)); } } }
static float *tA, *tB;
static void blur3(float *p, int w, int h, int stp, float sig) { int r = std::max(1, (int)lroundf(sig * 1.0f)); for (int i = 0; i < 2; i++) { boxH(p, tA, w, h, stp, r); boxV(tA, p, w, h, stp, r); } }
static std::vector<float *> bl[3]; static std::vector<int> bw, bh, bs;
static float *shR; static int SW4, SH4, SS4;
struct Post { float bloom, bloomTh, shafts, shaftLen, shX, shY, shCol[3], expo, vig, grain, blur[4], lift[3], fade, fadeCol[3], sat, contrast, seed, wide; };
static uint8_t *outRGB; static uint8_t *outYUV;
static void post(const Post &P, int nl, bool yuv) {
  double t0 = now(); float *R = lay[0].r, *G = lay[0].g, *B = lay[0].b;
  if (P.shafts > 0) {                                                                  // light shafts: the bright sky smeared away from the sun, broken by everything that stands in front of it
    for (int y = 0; y < SH4; y++) for (int x = 0; x < SW4; x++) { float s = 0; for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) s += lay[0].m[(size_t)std::min(y * 4 + j, H - 1) * ST + std::min(x * 4 + i, W - 1)]; shR[y * SS4 + x] = s * .0625f; }
    for (int pass = 0; pass < 2; pass++) { float len = pass ? P.shaftLen / 10.f : P.shaftLen; for (int y = 0; y < SH4; y++) for (int x = 0; x < SW4; x += 16) { vf X = tof(IRAMP + x), Y = F((float)y), dx = P.shX * .25f - X, dy = P.shY * .25f - Y, s = F(0), wt = F(0); for (int k = 0; k < 10; k++) { float u = (k + (pass ? .5f : 0.f)) * .1f * len; vf w = F(1.f - .62f * u); vi ix = toi(vmin(vmax(X + dx * u, F(0)), F(SW4 - 1))), iy = toi(vmin(vmax(Y + dy * u, F(0)), F(SH4 - 1))); s += gather(shR, iy * SS4 + ix) * w; wt += w; } st(tB + (size_t)y * SS4 + x, s / wt); } memcpy(shR, tB, (size_t)SS4 * SH4 * 4); }
    for (int y = 0; y < H; y++) { float fy = std::min(std::max(y * .25f - .375f, 0.f), SH4 - 1.01f); int iy = (int)fy; float ty = fy - iy; for (int x = 0; x < W; x += 16) { vf fx = vmin(vmax((tof(IRAMP + x)) * .25f - .375f, F(0)), F(SW4 - 1.01f)); vi ix = toi(fx); vf tx = fx - tof(ix); vi k = iy * SS4 + ix; vf a = mix(gather(shR, k), gather(shR, k + 1), tx), b = mix(gather(shR, k + SS4), gather(shR, k + SS4 + 1), tx), s = mix(a, b, F(ty)); size_t o = (size_t)y * ST + x; vf own = ld(lay[0].m + o); s = vmax(s - own * .9f, F(0)) * P.shafts; st(R + o, ld(R + o) + s * P.shCol[0]); st(G + o, ld(G + o) + s * P.shCol[1]); st(B + o, ld(B + o) + s * P.shCol[2]); } }
  }
  for (int l = 1; l < nl; l++) if (lay[l].used) { Layer &L = lay[l]; if (P.blur[l] > .3f) { float s = P.blur[l] * SC; blur3(L.r, W, H, ST, s); blur3(L.g, W, H, ST, s); blur3(L.b, W, H, ST, s); blur3(L.m, W, H, ST, s); } for (size_t i = 0; i < (size_t)ST * H; i += 16) { vf k = 1.f - ld(L.m + i); st(R + i, ld(R + i) * k + ld(L.r + i)); st(G + i, ld(G + i) * k + ld(L.g + i)); st(B + i, ld(B + i) * k + ld(L.b + i)); } L.used = false; }
  int NB = (int)bw.size(); float *src[3] = {R, G, B};
  if (P.bloom > 0) for (int c = 0; c < 3; c++) {
    for (int l = 0; l < NB; l++) { const float *s = l ? bl[c][l - 1] : src[c]; int sw = l ? bw[l - 1] : W, sh = l ? bh[l - 1] : H, ss = l ? bs[l - 1] : ST; float *d = bl[c][l]; for (int y = 0; y < bh[l]; y++) { const float *a = s + (size_t)std::min(2 * y, sh - 1) * ss, *b = s + (size_t)std::min(2 * y + 1, sh - 1) * ss; float *o = d + (size_t)y * bs[l]; for (int x = 0; x < bw[l]; x++) { int x0 = std::min(2 * x, sw - 1), x1 = std::min(2 * x + 1, sw - 1); float v = (a[x0] + a[x1] + b[x0] + b[x1]) * .25f; o[x] = l ? v : v; } } if (l) blur3(d, bw[l], bh[l], bs[l], 1.f); }
    for (int l = NB - 1; l > 0; l--) { float *s = bl[c][l], *d = bl[c][l - 1]; float k = l == NB - 1 ? P.wide : 1.f; for (int y = 0; y < bh[l - 1]; y++) { float fy = std::min(std::max(y * .5f - .25f, 0.f), bh[l] - 1.01f); int iy = (int)fy; float ty = fy - iy; const float *a = s + (size_t)iy * bs[l], *b = a + bs[l]; float *o = d + (size_t)y * bs[l - 1]; for (int x = 0; x < bw[l - 1]; x += 16) { vf fx = vmin(vmax(tof(IRAMP + x) * .5f - .25f, F(0)), F(bw[l] - 1.01f)); vi ix = toi(fx); vf tx = fx - tof(ix); vf v = mix(mix(gather(a, ix), gather(a, ix + 1), tx), mix(gather(b, ix), gather(b, ix + 1), tx), F(ty)); st(o + x, ld(o + x) + v * k); } } } }
  double t1 = now(); float kb = P.bloom / NB; int s4 = (int)(P.seed * 977) & 511;
  auto enc = [](vf x) { x = sat(x); vf a = 12.92f * x, b = 1.055f * vpow(x, 1 / 2.4f) - .055f; return x <= .0031308f ? a : b; };
  for (int y = 0; y < H; y++) { float ny = (y + .5f) / H * 2 - 1; for (int x = 0; x < W; x += 16) { size_t o = (size_t)y * ST + x; vf r = ld(R + o), g = ld(G + o), b = ld(B + o);
      if (P.bloom > 0) { float fy = std::min(std::max(y * .5f - .25f, 0.f), bh[0] - 1.01f); int iy = (int)fy; float ty = fy - iy; vf fx = vmin(vmax(tof(IRAMP + x) * .5f - .25f, F(0)), F(bw[0] - 1.01f)); vi ix = toi(fx); vf tx = fx - tof(ix); vf v[3]; for (int c = 0; c < 3; c++) { const float *a = bl[c][0] + (size_t)iy * bs[0], *d = a + bs[0]; v[c] = mix(mix(gather(a, ix), gather(a, ix + 1), tx), mix(gather(d, ix), gather(d, ix + 1), tx), F(ty)); } vf lum = v[0] * .4f + v[1] * .45f + v[2] * .15f; vf k = kb * smooth(F(P.bloomTh * .4f), F(P.bloomTh * 1.6f), lum * (1.f / NB)); r += v[0] * k; g += v[1] * k; b += v[2] * k; }
      vf nx = (tof(IRAMP + x) + .5f) * (2.f / W) - 1.f; vf vg = 1.f - P.vig * smooth(F(.55f), F(1.75f), nx * nx * .85f + ny * ny * .75f); r = r * P.expo * vg; g = g * P.expo * vg; b = b * P.expo * vg;
      vf mx = vmax(r, vmax(g, b)); vf kn = F(.78f); vf tmx = mx > kn ? kn + (1.f - kn) * (1.f - vexp(-(mx - kn) / (1.f - kn))) : mx; vf q = tmx / vmax(mx, F(1e-5f)); r = r * q; g = g * q; b = b * q; vf wh = sat((mx - 1.1f) * .18f); r = mix(r, F(1.f), wh * .55f); g = mix(g, F(.985f), wh * .55f); b = mix(b, F(.80f), wh * .55f);       // shoulder: bright gold runs to cream, never to white
      r += P.lift[0] * (1.f - r); g += P.lift[1] * (1.f - g); b += P.lift[2] * (1.f - b);
      vf gr = (grain(g1, x + s4, y + 3 * s4) - .5f) * P.grain; vf er = enc(r), eg = enc(g), eb = enc(b); vf l = er * .3f + eg * .55f + eb * .15f, am = gr * (.35f + 1.1f * l * (1.f - l) * 2.f); er += am; eg += am; eb += am;
      if (P.fade > 0) { er = mix(er, F(P.fadeCol[0]), F(P.fade)); eg = mix(eg, F(P.fadeCol[1]), F(P.fade)); eb = mix(eb, F(P.fadeCol[2]), F(P.fade)); }
      st(tA + o, er); st(tB + o, eg); st(lay[0].m + o, eb); } }
  const float *er = tA, *eg = tB, *eb = lay[0].m;
  if (!yuv) { for (int y = 0; y < H; y++) { uint8_t *d = outRGB + (size_t)y * W * 3; const float *gn = g2 + ((y & (NG - 1)) * (NG + 16)); for (int x = 0; x < W; x++) { size_t o = (size_t)y * ST + x; float q = gn[x & (NG - 1)]; auto c8 = [&](float v) { v = v * 255.f + q; return (uint8_t)(v < 0 ? 0 : v > 255 ? 255 : v); }; d[3 * x] = c8(er[o]); d[3 * x + 1] = c8(eg[o]); d[3 * x + 2] = c8(eb[o]); } } }
  else { uint8_t *Yp = outYUV, *U = outYUV + (size_t)W * H, *V = U + (size_t)(W / 2) * (H / 2);                 // BT.709, limited range, dithered
    for (int y = 0; y < H; y++) { const float *gn = g2 + ((y & (NG - 1)) * (NG + 16)); uint8_t *d = Yp + (size_t)y * W; size_t o = (size_t)y * ST; for (int x = 0; x < W; x++) { float v = 16.f + 219.f * (.2126f * er[o + x] + .7152f * eg[o + x] + .0722f * eb[o + x]) + gn[x & (NG - 1)]; d[x] = (uint8_t)(v < 16 ? 16 : v > 235 ? 235 : v); } }
    for (int y = 0; y < H / 2; y++) { size_t o = (size_t)(2 * y) * ST, p = o + ST; const float *gn = g1 + ((y & (NG - 1)) * (NG + 16)); for (int x = 0; x < W / 2; x++) { size_t a = o + 2 * x, b = p + 2 * x; float r = (er[a] + er[a + 1] + er[b] + er[b + 1]) * .25f, g = (eg[a] + eg[a + 1] + eg[b] + eg[b + 1]) * .25f, bb = (eb[a] + eb[a + 1] + eb[b] + eb[b + 1]) * .25f, l = .2126f * r + .7152f * g + .0722f * bb, q = gn[x & (NG - 1)]; float u = 128.f + 224.f * (bb - l) / 1.8556f + q, v = 128.f + 224.f * (r - l) / 1.5748f + q; U[(size_t)y * (W / 2) + x] = (uint8_t)std::min(240.f, std::max(16.f, u)); V[(size_t)y * (W / 2) + x] = (uint8_t)std::min(240.f, std::max(16.f, v)); } } }
  tm_[6] += t1 - t0; tm_[7] += now() - t1;
}

// ------------------------------------------------------------------------------------------------------------- N-API
#define ARGS(n) size_t argc = n; napi_value av[n]; napi_get_cb_info(env, info, &argc, av, nullptr, nullptr);
static double num(napi_env env, napi_value v) { double d = 0; napi_get_value_double(env, v, &d); return d; }
template <class T> static T *arr(napi_env env, napi_value v, size_t *len = nullptr) { void *p = nullptr; size_t n = 0, off; napi_typedarray_type ty; napi_value ab; bool is = false; napi_is_typedarray(env, v, &is); if (is) napi_get_typedarray_info(env, v, &ty, &n, &p, &ab, &off); else napi_get_buffer_info(env, v, &p, &n); if (len) *len = n; return (T *)p; }
static napi_value jnum(napi_env env, double d) { napi_value r; napi_create_double(env, d, &r); return r; }
static napi_value init(napi_env env, napi_callback_info info) {                         // w, h, scale. One picture size per process: a second call starts afresh
  ARGS(3) bw.clear(); bh.clear(); bs.clear(); for (auto &b : bl) b.clear(); meshes.clear(); mats.clear(); W = (int)num(env, av[0]); H = (int)num(env, av[1]); SC = (float)num(env, av[2]); ST = (W + 31) & ~15; W2 = W / 2; H2 = H / 2; ST2 = (W2 + 31) & ~15; size_t n = (size_t)ST * (H + 2);
  bgR = al(n); bgG = al(n); bgB = al(n); bgM = al(n); bgK = al(n); cr = al(n); cg = al(n); cb = al(n); cm = al(n); zb = al(n); size_t n2 = (size_t)ST2 * (H2 + 2); mr = al(n2); mg = al(n2); mb = al(n2); mz = al(n2); for (auto &L : lay) { L.r = al(n); L.g = al(n); L.b = al(n); L.m = al(n); L.a = nullptr; L.used = false; } shm = al((size_t)SHN * SHN); tA = al(n); tB = al(n);
  g1 = al((size_t)NG * (NG + 16)); g2 = al((size_t)NG * (NG + 16)); float gs = std::max(.36f, .50f * SC); makeGrain(g1, 11, gs, gs * 7.f); makeGrain(g2, 47, gs, gs * 7.f);
  SW4 = W / 4; SH4 = H / 4; SS4 = (SW4 + 31) & ~15; shR = al((size_t)SS4 * (SH4 + 2)); int w = W, h = H; for (int l = 0; l < 7; l++) { w = (w + 1) / 2; h = (h + 1) / 2; bw.push_back(w); bh.push_back(h); bs.push_back((w + 31) & ~15); for (auto &b : bl) b.push_back(al((size_t)bs[l] * (h + 2))); }
  outRGB = (uint8_t *)al((size_t)W * H * 3 / 4 + 64); outYUV = (uint8_t *)al((size_t)W * H * 3 / 8 + 64); return nullptr; }
static napi_value setArena(napi_env env, napi_callback_info info) { ARGS(2) arenaV = arr<float>(env, av[0]); arenaI = arr<uint32_t>(env, av[1]); return nullptr; }
static napi_value addMesh(napi_env env, napi_callback_info info) { ARGS(3) size_t n, m; float *v = arr<float>(env, av[0], &n); uint32_t *i = arr<uint32_t>(env, av[1], &m); int id = argc > 2 ? (int)num(env, av[2]) : -1; if (id < 0) { id = (int)meshes.size(); meshes.emplace_back(); } meshes[id].v.assign(v, v + n); meshes[id].i.assign(i, i + m); ball(v, n / 8, meshes[id].c, meshes[id].r); return jnum(env, id); }
static napi_value lerpArena(napi_env env, napi_callback_info info) { ARGS(5) float *d = arr<float>(env, av[0]), *a = arr<float>(env, av[1]), *b = arr<float>(env, av[2]); size_t n = (size_t)num(env, av[3]); float u = (float)num(env, av[4]); size_t i = 0; for (; i + 16 <= n; i += 16) { vf x = ld(a + i), y = ld(b + i); st(d + i, x + (y - x) * u); } for (; i < n; i++) d[i] = a[i] + (b[i] - a[i]) * u; return nullptr; }
static napi_value setMat(napi_env env, napi_callback_info info) { ARGS(2) int id = (int)num(env, av[0]); float *p = arr<float>(env, av[1]); if (id >= (int)mats.size()) mats.resize(id + 1); memcpy((void *)&mats[id], p, sizeof(Mat)); return nullptr; }
static napi_value setEnv(napi_env env, napi_callback_info info) { ARGS(1) memcpy(E, arr<float>(env, av[0]), sizeof E); return nullptr; }
static napi_value setTex(napi_env env, napi_callback_info info) {                       // id, w, h, ch (1 | 4), rgba8 premultiplied. Colour goes to linear light
  ARGS(5) int id = (int)num(env, av[0]), w = (int)num(env, av[1]), h = (int)num(env, av[2]), ch = (int)num(env, av[3]); uint8_t *p = arr<uint8_t>(env, av[4]); if (id >= (int)texs.size()) texs.resize(id + 1); Tex &T = texs[id]; T.w = w; T.h = h; T.ch = ch; T.m.clear(); T.mw.clear(); T.mh.clear();
  static float lin[256]; if (!lin[255]) for (int i = 0; i < 256; i++) { float c = i / 255.f; lin[i] = c <= .04045f ? c / 12.92f : powf((c + .055f) / 1.055f, 2.4f); }
  std::vector<float> a((size_t)w * h * ch); for (size_t i = 0; i < (size_t)w * h; i++) { if (ch == 1) a[i] = p[4 * i + 3] / 255.f; else { float al = p[4 * i + 3] / 255.f; for (int c = 0; c < 3; c++) { float s = al > 0 ? std::min(255.f, p[4 * i + c] / al) : 0; a[(size_t)c * w * h + i] = lin[(int)s] * al; } a[(size_t)3 * w * h + i] = al; } }
  T.m.push_back(std::move(a)); T.mw.push_back(w); T.mh.push_back(h); while (w > 4 && h > 4) { int nw = w / 2, nh = h / 2; const auto &s = T.m.back(); std::vector<float> d((size_t)nw * nh * ch); for (int c = 0; c < ch; c++) for (int y = 0; y < nh; y++) for (int x = 0; x < nw; x++) { const float *q = s.data() + (size_t)c * w * h; d[(size_t)c * nw * nh + (size_t)y * nw + x] = (q[(size_t)(2 * y) * w + 2 * x] + q[(size_t)(2 * y) * w + 2 * x + 1] + q[(size_t)(2 * y + 1) * w + 2 * x] + q[(size_t)(2 * y + 1) * w + 2 * x + 1]) * .25f; } T.m.push_back(std::move(d)); T.mw.push_back(nw); T.mh.push_back(nh); w = nw; h = nh; } T.lv = (int)T.m.size(); return nullptr; }
// render(cam Float32[18], shadow frame Float32[11], items Float64 rows of 18, n, lights, nLights, rings, nRings, wakes, nWakes, sample, samples, layers, reuse)
static napi_value render(napi_env env, napi_callback_info info) {
  ARGS(14) float *c = arr<float>(env, av[0]); memcpy(cam.R, c, 36); memcpy(cam.C, c + 9, 12); cam.f = c[12] * SC; cam.cx = c[13] * SC; cam.cy = c[14] * SC; cam.nearz = c[15]; cam2 = cam; cam2.f *= .5f; cam2.cx *= .5f; cam2.cy *= .5f;
  float *s = arr<float>(env, av[1]); memcpy(SU, s, 12); memcpy(SV, s + 3, 12); memcpy(SO, s + 6, 12); SS = s[9]; double *it = arr<double>(env, av[2]); int n = (int)num(env, av[3]); items.resize(n); for (int i = 0; i < n; i++) { double *q = it + 18 * i; Item &t = items[i]; t.mesh = (int)q[0]; t.mat = (int)q[1]; t.flags = (int)q[2]; t.layer = (int)q[3]; for (int k = 0; k < 12; k++) t.M[k] = (float)q[4 + k]; t.i0 = (uint32_t)q[16]; t.i1 = (uint32_t)q[17]; }
  float *l = arr<float>(env, av[4]); int nl = (int)num(env, av[5]); lights.resize(nl); for (int i = 0; i < nl; i++) memcpy(&lights[i], l + 8 * i, 32); nrings = std::min(64, (int)num(env, av[7])); memcpy(rings, arr<float>(env, av[6]), nrings * 24); nwakes = std::min(8, (int)num(env, av[9])); memcpy(wakes, arr<float>(env, av[8]), nwakes * 32);
  renderSample((int)num(env, av[10]), (int)num(env, av[11]), (int)num(env, av[12]), std::max(1, (int)num(env, av[13]))); return nullptr; }
static napi_value doPost(napi_env env, napi_callback_info info) {                        // post Float32, layers, yuv -> Buffer (a view on the engine's own memory, valid until the next frame)
  ARGS(3) Post P; memcpy(&P, arr<float>(env, av[0]), sizeof P); bool yuv = num(env, av[2]) > 0; P.shX *= SC; P.shY *= SC; post(P, (int)num(env, av[1]), yuv); napi_value r; void *d; size_t n = yuv ? (size_t)W * H * 3 / 2 : (size_t)W * H * 3; napi_create_buffer_copy(env, n, yuv ? outYUV : outRGB, &d, &r); return r; }
static napi_value depthAt(napi_env env, napi_callback_info info) { ARGS(2) int x = (int)(num(env, av[0]) * SC), y = (int)(num(env, av[1]) * SC); if (x < 0 || y < 0 || x >= W || y >= H) return jnum(env, 0); float z = zb[(size_t)y * ST + x]; return jnum(env, z > 0 ? 1 / z : 0); }
static napi_value times(napi_env env, napi_callback_info info) { napi_value r; napi_create_array(env, &r); for (int i = 0; i < 8; i++) { napi_set_element(env, r, i, jnum(env, tm_[i])); tm_[i] = 0; } return r; }
static napi_value Init(napi_env env, napi_value ex) {
  struct { const char *n; napi_callback f; } fs[] = {{"init", init}, {"arena", setArena}, {"mesh", addMesh}, {"mat", setMat}, {"env", setEnv}, {"tex", setTex}, {"render", render}, {"post", doPost}, {"depthAt", depthAt}, {"times", times}, {"lerp", lerpArena}};
  for (auto &q : fs) { napi_value v; napi_create_function(env, q.n, NAPI_AUTO_LENGTH, q.f, nullptr, &v); napi_set_named_property(env, ex, q.n, v); } return ex; }
NAPI_MODULE(core, Init)
