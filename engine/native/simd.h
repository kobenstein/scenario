// simd.h · 16 lanes of float, written like GLSL. Every pixel shader of the engine and of a film is plain C++ on these types.
// GCC vector extensions carry the arithmetic (+ - * / < > ?:), intrinsics only where the language has no operator (sqrt, gather, masked store).
#pragma once
#include <immintrin.h>
#include <cstdint>
#include <cstring>
#include <cmath>
typedef float vf __attribute__((vector_size(64)));
typedef int32_t vi __attribute__((vector_size(64)));
typedef uint32_t vu __attribute__((vector_size(64)));
#define INL static inline __attribute__((always_inline))
enum { LANES = 16 };
static const vf RAMP = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15};
static const vi IRAMP = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15};
INL vf F(float x) { return x - vf{}; }
INL vi I(int x) { return x - vi{}; }
INL vf tof(vi a) { return __builtin_convertvector(a, vf); }
INL vi toi(vf a) { return __builtin_convertvector(a, vi); }          // truncates
INL vf ld(const float *p) { vf r; memcpy(&r, p, 64); return r; }
INL void st(float *p, vf v) { memcpy(p, &v, 64); }
INL vf vmin(vf a, vf b) { return a < b ? a : b; }
INL vf vmax(vf a, vf b) { return a > b ? a : b; }
INL vf vabs(vf a) { return (vf)((vi)a & 0x7fffffff); }
INL vf sat(vf a) { return vmin(vmax(a, F(0)), F(1)); }
INL vf mix(vf a, vf b, vf t) { return a + (b - a) * t; }
INL vf vfloor(vf a) { vf r = tof(toi(a)); return r > a ? r - 1.f : r; }
INL vf fract(vf a) { return a - vfloor(a); }
INL vf smooth(vf a, vf b, vf x) { vf t = sat((x - a) / (b - a)); return t * t * (3.f - 2.f * t); }
INL vf smooth(float a, float b, vf x) { vf t = sat((x - a) * (1.f / (b - a))); return t * t * (3.f - 2.f * t); }
#ifdef __AVX512F__
INL vf vsqrt(vf a) { return (vf)_mm512_sqrt_ps((__m512)a); }
INL vf rsqrt(vf a) { __m512 x = _mm512_rsqrt14_ps((__m512)a); return (vf)x * (1.5f - .5f * a * (vf)x * (vf)x); }
INL vf gather(const float *b, vi i) { return (vf)_mm512_i32gather_ps((__m512i)i, b, 4); }
INL vi gatheri(const void *b, vi i) { return (vi)_mm512_i32gather_epi32((__m512i)i, b, 4); }
INL bool any(vi m) { return _mm512_movepi32_mask((__m512i)m) != 0; }
INL bool all(vi m) { return _mm512_movepi32_mask((__m512i)m) == 0xffff; }
INL void mst(float *p, vf v, vi m) { _mm512_mask_storeu_ps(p, _mm512_movepi32_mask((__m512i)m), (__m512)v); }
#else
INL vf join(__m256 a, __m256 b) { vf r; memcpy(&r, &a, 32); memcpy((char *)&r + 32, &b, 32); return r; }
INL __m256 lo8(vf a) { __m256 r; memcpy(&r, &a, 32); return r; }
INL __m256 hi8(vf a) { __m256 r; memcpy(&r, (char *)&a + 32, 32); return r; }
INL __m256i lo8i(vi a) { __m256i r; memcpy(&r, &a, 32); return r; }
INL __m256i hi8i(vi a) { __m256i r; memcpy(&r, (char *)&a + 32, 32); return r; }
INL vf vsqrt(vf a) { return join(_mm256_sqrt_ps(lo8(a)), _mm256_sqrt_ps(hi8(a))); }
INL vf rsqrt(vf a) { vf x = join(_mm256_rsqrt_ps(lo8(a)), _mm256_rsqrt_ps(hi8(a))); return x * (1.5f - .5f * a * x * x); }
INL vf gather(const float *b, vi i) { return join(_mm256_i32gather_ps(b, lo8i(i), 4), _mm256_i32gather_ps(b, hi8i(i), 4)); }
INL vi gatheri(const void *b, vi i) { return (vi)gather((const float *)b, i); }
INL bool any(vi m) { return _mm256_movemask_ps(lo8((vf)m)) | _mm256_movemask_ps(hi8((vf)m)); }
INL bool all(vi m) { return (_mm256_movemask_ps(lo8((vf)m)) & _mm256_movemask_ps(hi8((vf)m))) == 0xff; }
INL void mst(float *p, vf v, vi m) { vf d = ld(p); st(p, m ? v : d); }
#endif
INL vf vexp2(vf x) { x = vmin(vmax(x, F(-120)), F(120)); vf f = vfloor(x), r = x - f; vf p = 1.f + r * (.6931472f + r * (.2402265f + r * (.0555033f + r * .0096181f))); return p * (vf)((toi(f) + 127) << 23); }
INL vf vexp(vf x) { return vexp2(x * 1.44269504f); }
INL vf vlog2(vf x) { vi b = (vi)x; vf e = tof((b >> 23) - 127), m = (vf)((b & 0x7fffff) | 0x3f800000); return e + 1.44269504f * (-1.7417939f + (2.8212026f + (-1.4699568f + (.44717955f - .056570851f * m) * m) * m) * m); }
INL vf vpow(vf x, float p) { return vexp2(vlog2(vmax(x, F(1e-20f))) * p); }
INL vf vround(vf a) { return vfloor(a + .5f); }
INL vf vsin(vf x) { x = x * .15915494f; x = x - vround(x); vf y = 8.f * x - 16.f * x * vabs(x); return .225f * (y * vabs(y) - y) + y; }
INL vf vcos(vf x) { return vsin(x + 1.57079633f); }
struct v2 { vf x, y; };
struct v3 { vf x, y, z; };
INL v3 V3(vf x, vf y, vf z) { return {x, y, z}; }
INL v3 V3(float x, float y, float z) { return {F(x), F(y), F(z)}; }
INL v3 V3(const float *p) { return {F(p[0]), F(p[1]), F(p[2])}; }
INL v3 operator+(v3 a, v3 b) { return {a.x + b.x, a.y + b.y, a.z + b.z}; }
INL v3 operator-(v3 a, v3 b) { return {a.x - b.x, a.y - b.y, a.z - b.z}; }
INL v3 operator*(v3 a, v3 b) { return {a.x * b.x, a.y * b.y, a.z * b.z}; }
INL v3 operator*(v3 a, vf s) { return {a.x * s, a.y * s, a.z * s}; }
INL v3 operator*(v3 a, float s) { return {a.x * s, a.y * s, a.z * s}; }
INL vf dot(v3 a, v3 b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
INL vf length(v3 a) { return vsqrt(dot(a, a)); }
INL v3 normalize(v3 a) { return a * rsqrt(vmax(dot(a, a), F(1e-20f))); }
INL v3 mix(v3 a, v3 b, vf t) { return {mix(a.x, b.x, t), mix(a.y, b.y, t), mix(a.z, b.z, t)}; }
INL v3 sel(vi m, v3 a, v3 b) { return {m ? a.x : b.x, m ? a.y : b.y, m ? a.z : b.z}; }
// hash + value noise with derivative, quintic
INL vf hash(vi x, vi y) { vu n = ((vu)x * 1597334677u) ^ ((vu)y * 3812015801u); n = (n ^ (n >> 15)) * 2246822519u; n = n ^ (n >> 13); return tof((vi)(n >> 8)) * (1.f / 16777216.f); }
INL vf noise(vf x, vf y) { vf ix = vfloor(x), iy = vfloor(y), fx = x - ix, fy = y - iy; vi a = toi(ix), b = toi(iy); fx = fx * fx * (3.f - 2.f * fx); fy = fy * fy * (3.f - 2.f * fy); vf p = mix(hash(a, b), hash(a + 1, b), fx), q = mix(hash(a, b + 1), hash(a + 1, b + 1), fx); return mix(p, q, fy); }
INL vf noised(vf x, vf y, vf &dx, vf &dy) {                            // value 0..1 and its gradient
  vf ix = vfloor(x), iy = vfloor(y), fx = x - ix, fy = y - iy; vi a = toi(ix), b = toi(iy);
  vf ux = fx * fx * fx * (fx * (fx * 6.f - 15.f) + 10.f), uy = fy * fy * fy * (fy * (fy * 6.f - 15.f) + 10.f), gx = 30.f * fx * fx * (fx * (fx - 2.f) + 1.f), gy = 30.f * fy * fy * (fy * (fy - 2.f) + 1.f);
  vf A = hash(a, b), B = hash(a + 1, b), C = hash(a, b + 1), D = hash(a + 1, b + 1), k1 = B - A, k2 = C - A, k3 = A - B - C + D;
  dx = gx * (k1 + k3 * uy); dy = gy * (k2 + k3 * ux); return A + k1 * ux + k2 * uy + k3 * ux * uy;
}
INL vf fbm(vf x, vf y, int oct) { vf s = F(0); float a = .5f; for (int i = 0; i < oct; i++) { s += a * noise(x, y); vf nx = 1.6f * x + 1.2f * y + 7.3f; y = -1.2f * x + 1.6f * y + 3.1f; x = nx; a *= .5f; } return s; }
