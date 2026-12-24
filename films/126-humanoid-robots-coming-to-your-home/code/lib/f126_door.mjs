// lib/f126_door.mjs · film 126 · people as silhouettes with a body, "you" in the yellow coat, and the key image: the giant front door seen from your dark hallway. Re-exported by f126_kit.mjs.
//
//   person(S, m, o)      somebody standing or walking, never a face. m = point between the feet, z = where the person looks. o: { k: 1 = 1.66 m, coat: material | null, top, legs, skin, hair: 'bob' | 'short' | 'bun' | 'long' | 'none',
//                        hairMat, hood: true, lean, turn, head: [yaw, pitch, roll], armL / armR: { f, s, bend, to: world point }, legL / legR: { z, y }, hem: height of the hem (m at k = 1) }
//                        returns { head, neck, hands: { L, R }, shoulders: { L, R } } in world space
//   you(S, m, o)         person() in the yellow raincoat with the black bob: the only yellow in the film
//   cracks(ctx, S, k, who) soft light through the cracks of the closed door (2D, after S.render). who: { x, r, feet: [x1, x2] } = somebody stands behind it, the light goes dark there
//   DOORSET              { w, h (half width, height of the opening), leaf } · robot scale: the robot is 1.72 m, you are .60 m and stand at z >= 1.0, outside the swing of the leaf
//   frontDoor(S, o)      hallway, door frame, leaf, threshold, outside light. o: { open: 0 closed … 1 wide open, out: 0..1 light outside, chime: 0..1 glow of the bell unit, press, inside: 0..1 hallway lamp }
//                        ORDER: doorway(ctx, S, …) paints the light behind the opening, then render the robot with frontLight(S), haze(ctx, S), then a second S.begin with frontDoor() + you(): what is not hit stays see-through.
//                        wall plane z = 0, you stand at +z, the robot comes from -z. CHIME = world position of the bell unit's round light
import { S as _S, M, V, ik2 } from './solid.mjs';
import { clamp, lerp, AMBER, METAL, CERAM } from './f126_base.mjs';
import { glow } from './f126_kit.mjs';

const D2R = Math.PI / 180, dirOf = (a, s) => { const f = (a.f ?? 4) * D2R, q = (a.s ?? 7) * D2R; return [s * Math.sin(q), -Math.cos(q) * Math.cos(f), Math.cos(q) * Math.sin(f)]; };
export const YELLOW = { col: '#f2b632', stip: .28, wrap: .25, rim: '#ffd98a', rimI: .3 }, NIGHTCLOTH = { col: '#1b2560', stip: .45, wrap: .15, rim: '#5b7cf0', rimI: .25 }, HAIR = { col: '#0b0f30', stip: .4, wrap: .1, rim: '#7f9cff', rimI: .5 };
export function person(S, m, o = {}) {
  const k = o.k ?? 1, P = (x, y, z) => m.p([x * k, y * k, z * k]), skin = o.skin || { col: '#c89480', stip: .35, wrap: .3, rim: '#ffb98a', rimI: .28 }, legs = o.legs || NIGHTCLOTH, top = o.top || NIGHTCLOTH, coat = o.coat, hairM = o.hairMat || HAIR, shoes = o.shoes || { col: '#0c1138', stip: .4, rim: '#6d8cf5', rimI: .25 }, out = { hands: {}, shoulders: {} }, kn = (r) => r.map((q) => q.map((v) => v * k));
  const hip = m.t(0, .86 * k, 0).ry(o.turn ?? 0).rx(o.lean ?? 0).rz(o.tilt ?? 0), H = (x, y, z) => hip.p([x * k, (y - .86) * k, z * k]), gr = o.grown ? 1 : 0, hem = o.hem ?? (coat ? (gr ? .505 : .37) : .80), T0 = 1.37, L = T0 - hem, lk = gr ? .84 : 1, sx = gr ? .160 : .150;
  // legs: straight trousers, shoes turned out
  for (const [n, s] of [['R', -1], ['L', 1]]) { const G = o['leg' + n] || {}, a = P(s * .082, .84, 0), f = P(s * (G.x ?? .098), .080 + (G.y ?? 0), G.z ?? 0), q = ik2(a, f, .40 * k, .385 * k, V.add(V.mix(a, f, .5), m.v([0, 0, 1]))); S.group(.03 * k, () => { S.cap(a, q.e, .080 * lk * k, .064 * lk * k, legs); S.loft(M.along(q.e, V.sub(q.b, q.e), m.v([0, 0, 1])), { L: V.len(V.sub(q.b, q.e)) + .016 * k, r: kn([[.063 * lk, .063 * lk], [.061 * lk ** 1.3, .062 * lk], [.062 * lk ** 1.3, .066 * lk]]), round: .005 * k }, legs); }); const g = new M(m.x, m.y, m.z, q.b, false).ry(s * (G.out ?? 24)).rx(G.pitch ?? 0); S.group(.018 * k, () => { S.ell(g.t(0, -.046 * k, .048 * k), [.052 * k, .034 * k, .112 * k], shoes); S.ell(g.t(0, -.046 * k, -.010 * k), [.054 * k, .034 * k, .060 * k], shoes); }); }
  // body: an A-line raincoat (or a plain top)
  const F = coat ? (o.flare ?? 1) : 0, body = coat || top;
  const hk = gr ? .84 : 1, nk = hip.t(0, (1.375 - .86) * k, -.005 * k), c = nk.t(.004 * k, -.018 * k, 0).rz(o.hoodTilt ?? -6);
  S.group(.05 * k, () => {
    S.loft(hip.t(0, (hem - .86) * k, 0), { L: L * k, r: kn(gr && coat ? [[.196 + .050 * F, .138 + .030 * F], [.188 + .030 * F, .134 + .018 * F], [.178 + .008 * F, .128 + .006 * F], [.137, .104], [.168, .118], [.100, .082]] : coat ? [[.232 + .055 * F, .160 + .030 * F], [.220 + .036 * F, .152 + .020 * F], [.204 + .018 * F, .143 + .010 * F], [.187, .132], [.166, .118], [.100, .082]] : [[.150, .105], [.140, .098], [.158, .104], [.170, .106], [.110, .084]]), round: .010 * k, top: .030 * k, folds: coat ? { a: .05, ph: o.ph ?? .7, y0: 0, y1: L * (gr ? .50 : .72) * k } : undefined }, body);
    for (const s of [-1, 1]) S.cap(H(s * .050, 1.325, 0), H(s * .132, 1.292, 0), .060 * k, .066 * k, body);
    if (o.hood && o.shade) S.paint(() => S.ell(c.t(-.010 * k, -.100 * k * hk, -.090 * k * hk).rx(12), [.196 * hk * k, .104 * hk * k, .110 * hk * k], o.shade)); });
  if (gr && coat) { const bt = { ...coat, col: o.belt || '#d8921c', rimI: .15 }; S.loft(hip.t(0, (1.003 - .86) * k, 0), { L: .050 * k, r: kn([[.150, .116], [.150, .116]]), round: .010 * k }, bt); S.loft(hip.t(.030 * k, (.865 - .86) * k, -.142 * k).rx(-6).rz(5), { L: .150 * k, r: kn([[.022, .006], [.018, .006]]), round: .003 * k }, bt); }   // a grown-up's coat: belted, the hem at the knee
  // arms: wide sleeves with a flat cuff, the hand comes out of it
  for (const [n, s] of [['R', -1], ['L', 1]]) { const A = o['arm' + n] || {}, sh = H(s * sx, 1.285, 0), l1 = .285 * k, l2 = .255 * k; let e, w; if (A.to) { const q = ik2(sh, A.to, l1, l2, A.pole || V.add(sh, hip.v([s * .5, -1, -.4]))); e = q.e; w = q.b; } else { const d = hip.v(dirOf(A, s)); e = V.add(sh, V.mul(d, l1)); w = V.add(e, V.mul(hip.v(dirOf({ f: (A.f ?? 4) + (A.bend ?? 12), s: (A.s ?? 7) + (A.fs ?? 0) }, s)), l2)); }
    const q1 = V.mix(e, w, .92), D = V.sub(q1, sh), B = M.along(sh, D, m.v([0, 0, 1])), bd = B.inv(V.mix(sh, e, .95)), wide = coat ? (gr ? .80 : 1) : .66;
    S.group(.026 * k, () => { S.sph(sh, .070 * k, body); S.loft(B, { L: V.len(D), r: [[.066 * k, .066 * k, 0, 0], [.074 * wide * k, .071 * wide * k, bd[0] * .92, bd[2] * .92], [.092 * wide * k, .083 * wide * k, 0, 0]], round: .006 * k }, body); if (o.hood && o.shade) S.paint(() => S.ell(c.t(-.010 * k, -.100 * k * hk, -.090 * k * hk).rx(12), [.196 * hk * k, .104 * hk * k, .110 * hk * k], o.shade)); });
    const dn = V.norm(V.sub(w, e)), hd = V.add(w, V.mul(dn, .062 * k)); if (A.hand !== false) S.group(.012 * k, () => { S.cap(w, V.add(w, V.mul(dn, .050 * k)), .030 * k, .034 * k, skin); S.cap(V.add(w, V.mul(dn, .055 * k)), V.add(w, V.mul(dn, .112 * k)), .033 * k, .025 * k, skin); }); out.hands[n] = hd; out.shoulders[n] = sh; }
  // neck, head
  let hd; { const k = (o.k ?? 1) * hk, kn = (r) => r.map((q) => q.map((v) => v * k)), h = o.head || [0, 0, 0]; hd = nk.t(0, .055 * k / hk, 0).ry(h[0]).rx(h[1]).rz(h[2] || 0).t(0, .098 * k, .012 * k); const hair = o.hair || 'short', E = (x, y, z, a, b, c, mat = hairM) => S.ell(hd.t(x * k, y * k, z * k), [a * k, b * k, c * k], mat), Q = (x, y, z) => hd.p([x * k, y * k, z * k]);
  S.cap(nk.p([0, -.02 * k, 0]), hd.p([0, -.06 * k, -.01 * k]), .052 * k, .046 * k, skin); S.group(.02 * k, () => { E(0, .008, 0, .078, .102, .090, skin); E(0, -.055, .018, .052, .050, .062, skin); });
  if (hair === 'bob') { // the haircut of the thumbnail: a glossy black bell down to the chin, tips that turn out, on one side tucked behind the ear
    for (const s of [-1, 1]) S.group(.006 * k, () => { E(s * .084, -.004, -.012, .012, .031, .020, skin); });
    S.group(.024 * k, () => { E(.010, .030, -.022, .108, .106, .112); E(.058, -.026, -.034, .078, .082, .086); E(-.046, -.030, -.050, .066, .078, .076); E(0, -.046, -.062, .098, .062, .062);
      for (const [a, b, ra] of [[[.092, -.050, -.036], [.176, -.100, -.030], .050], [[.050, -.076, -.070], [.088, -.124, -.072], .042], [[-.012, -.078, -.078], [.004, -.120, -.084], .038], [[-.068, -.066, -.066], [-.124, -.112, -.070], .040]]) S.cap(Q(...a), Q(...b), ra * k, .007 * k, hairM);
      S.sub(() => { S.rbox(hd.t(-.122 * k, -.062 * k, .058 * k).ry(18), [.062 * k, .108 * k, .086 * k], .03 * k, hairM); S.rbox(hd.t(.050 * k, -.090 * k, .112 * k), [.120 * k, .094 * k, .074 * k], .03 * k, hairM); }); }); }
  else if (hair !== 'none') S.group(.022 * k, () => { E(0, .034, -.022, .098, .096, .098); if (hair === 'long') { E(0, -.020, -.050, .104, .150, .070); for (const s of [-1, 1]) E(s * .076, -.030, -.012, .034, .140, .058); } if (hair === 'bun') S.sph(Q(0, .118, -.062), .046 * k, hairM); if (hair === 'short') { E(.022, .082, .012, .062, .042, .062); E(-.034, .078, -.012, .058, .044, .066); } });
  if (o.hood) { // a wide cowl round the neck; its bag hangs down the back in one broad curve
    const hm = o.hoodMat || body; S.group(.016 * k, () => { S.torus(c.t(0, .010 * k, -.012 * k).rx(-10), .108 * k, .030 * k, hm); S.loft(c.t(0, -.105 * k, 0), { L: .120 * k, r: kn([[.176, .138, 0, -.012], [.158, .132, 0, -.014], [.130, .116, 0, -.012]]), round: .020 * k }, hm); S.ell(c.t(0, -.066 * k, -.086 * k).rx(14), [.186 * k, .088 * k, .078 * k], hm); }); }
  }
  out.head = hd; out.neck = nk; return out;
}
export const you = (S, m, o = {}) => person(S, m, { coat: YELLOW, hoodMat: { ...YELLOW, col: '#fac650' }, shade: { ...YELLOW, col: '#a9701c', rimI: 0 }, hair: 'bob', hood: true, ...o });

// ---------- the key image. Robot scale: a door the robot just fits through, you are small in front of it
export const DOORSET = { w: .52, h: 1.80, d: .10, you: .60 / 1.66 }, CHIME = [.92, .66, .030];
const IN = [[-4, -1, -.02], [4, 4, 6]], OUTZ = [[-4, -1, -6], [4, 4, .02]];
export const HALLWALL = { col: '#4a5794', stip: .35 };
export function frontDoor(S, o = {}) {
  const { w, h, d } = DOORSET, B = (x, y, z, a, b, c, mat, q) => S.box(M.at(x, y, z), [a, b, c], mat, q), wall = HALLWALL, H = 3.1, X0 = -3.3, X1 = 3.0, tr = { col: '#7f8dc9', stip: .35, rim: '#ffcf8c', rimI: .0 };
  B((X0 - w) / 2, H / 2, -d / 2, (-w - X0) / 2, H / 2, d / 2, wall); B((X1 + w) / 2, H / 2, -d / 2, (X1 - w) / 2, H / 2, d / 2, wall); B(0, (H + h) / 2, -d / 2, w, (H - h) / 2, d / 2, wall);                      // wall with the opening
  B(0, -.02, 2.4, 3.6, .02, 2.5, { col: '#4b5590', stip: .3, pat: { k: 'planks', su: 1.1, sv: .105, g: .0045, tone: .16, col: '#1d2558' } }); for (const s of [-1, 1]) B(s > 0 ? X1 + .02 : X0 - .02, H / 2, 2.4, .02, H / 2, 2.6, wall); S.noShadow(() => B(0, H + .02, 2.4, 3.6, .02, 2.6, { col: '#2f3a74', stip: .3 }));
  for (const [x0, x1] of [[X0, -w - .10], [w + .10, X1]]) B((x0 + x1) / 2, .062, .012, (x1 - x0) / 2, .062, .012, tr);                                                                       // skirting
  for (const s of [-1, 1]) B(s * (w + .05), h / 2, .018, .05, h / 2 + .045, .018, tr); B(0, h + .05, .018, w + .10, .05, .018, tr); B(0, .006, -d / 2, w, .008, d / 2 + .02, { col: '#8b97cc', stip: .3 });                // frame, threshold
  // the leaf: hinged on the right, opens into the hallway. A gap all round lets the light through
  const a = -(o.open ?? 0) * 112, g = .012, L = M.at(w - .006, 0, -.022).ry(-a), wd = w - g, leaf = L.t(-wd, 0, 0), lm = { col: '#5a68b0', stip: .35, pat: { k: 'panel', iu: .10, iv: .10, lw: .010, rows: 2, col: '#1c2560', faces: ['f', 'bk'] } }; S.box(leaf.t(0, .050 + (h - .062) / 2, 0), [wd - .004, (h - .062) / 2, .022], lm); for (const y of [.86, .74]) for (const s of [-1, 1]) { S.cyl(leaf.t(-wd + .085, y, s * .032).rx(90), .038, .010, METAL, .004); } S.sph(leaf.p([-wd + .085, .86, .062]), .029, METAL); S.sph(leaf.p([-wd + .085, .86, -.062]), .029, METAL);
  // the bell unit on the wall: the same plate and round button as outside
  const c = M.at(...CHIME), gl = o.chime ?? 1; S.rbox(c.t(0, -.020, -.018), [.078, .118, .014], .010, { col: '#7f8dc9', stip: .3, rim: '#c9d6ff', rimI: .2 }); S.cyl(c.rx(90).t(0, 0, 0), .042, .006, { col: '#e9dfc6', stip: .2, emi: '#ffd89a', emiI: 1.15 * gl }, .004); for (let i = 0; i < 3; i++) S.rbox(c.t(0, -.075 - i * .018, -.003), [.040, .0035, .002], .0015, { col: '#2b366f', stip: 0 }); if (gl > 0) S.point({ pos: [CHIME[0], CHIME[1], .16], col: AMBER, i: .55 * gl, range: .95, pw: 2.2, size: .1, stip: .7, shadow: false });
  if (o.props !== false) { // small things that say: somebody lives here
    B(-2.35, .30, .20, .52, .016, .17, { col: '#5663a8', stip: .35 }); for (const x of [-2.80, -1.90]) for (const z of [.08, .32]) S.cap([x, 0, z], [x, .29, z], .014, .016, { col: '#46529a', stip: .3 }); S.loft(M.at(-2.52, .316, .20), { L: .26, r: [[.045, .045], [.085, .085], [.070, .070], [.030, .030], [.040, .040]], round: .008 }, { col: '#8794cf', stip: .4 });
    B(2.02, .98, .016, .36, .022, .016, { col: '#6573b6', stip: .3 }); for (const x of [1.78, 2.02, 2.26]) S.cap([x, .965, .03], [x, .972, .075], .008, .010, METAL); S.loft(M.at(2.02, .42, .075), { L: .54, r: [[.115, .040], [.105, .038], [.085, .036], [.030, .025]], folds: { a: .10, ph: 2, y0: 0, y1: .5 }, round: .01, top: .02 }, { col: '#3f4c97', stip: .45, wrap: .2 }); S.loft(M.at(2.27, .56, .07), { L: .40, r: [[.06, .03], [.055, .028], [.02, .02]], folds: { a: .08, ph: 1, y0: 0, y1: .4 }, round: .01, top: .02 }, { col: '#4d5aa8', stip: .45, wrap: .2 }); }
  // light from outside: through the opening only, never on what stands outside (frontLight does that)
  const ou = o.out ?? 1; if (ou > 0) { S.dir({ dir: [.03, .42, -1], col: '#ffc277', i: 1.9 * ou, size: .05, stip: .7, zone: IN, gobo: { c: [0, h / 2, -d], u: [1, 0, 0], v: [0, 1, 0], w, h: h / 2, nx: 1, ny: 1, bar: 0 } }); if ((o.open ?? 0) > .02) S.point({ pos: [0, 1.0, .12], col: '#ffb766', i: .55 * ou * clamp((o.open ?? 0) * 1.4), range: 1.9, pw: 2.4, size: .4, stip: .7, shadow: false, zone: IN }); }
  return { leaf };
}
// what lies behind the opening: a sheet of warm light (2D, call after S.begin so that it sits in the opening), and the haze that lies round the robot's ankles (top = its upper edge in metres; the feet stay visible as dark shapes on the threshold)
const rectOf = (S) => { const { w, h } = DOORSET, a = S.project([-w - .14, h + .14, 0]), b = S.project([w + .14, -.10, 0]); return a && b ? [a[0], a[1], b[0] - a[0], b[1] - a[1]] : [-200, -200, 2320, 1480]; };
export function doorway(ctx, S, o = {}) { const a = o.a ?? 1, [x, y, w, h] = rectOf(S), cx = x + w / 2, cy = y + h * .30, R = Math.max(w, h) * .72, g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R); g.addColorStop(0, '#ffe3a6'); g.addColorStop(.34, '#ffcf80'); g.addColorStop(.72, '#f7ad4c'); g.addColorStop(1, '#d98a35'); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = g; ctx.fillRect(x, y, w, h); ctx.restore(); }
// soft light that comes through the cracks of the closed door (2D, on top of the render). k = strength; who { x, r, feet: [x1, x2] } = somebody walks or stands behind it (metres):
// the crack under the door goes dark at the feet, the side cracks go dark while the body passes them
export function cracks(ctx, S, k = 1, who = null) {
  if (k <= 0) return; const { w, h } = DOORSET, P = [[-w, .012], [-w, h], [w, h], [w, .012]].map(([x, y]) => S.project([x, y, 0])); if (P.some((q) => !q)) return;
  const near = (x, c, r) => clamp((r + .035 - Math.abs(x - c)) / .07), side = (x) => (who ? 1 - .9 * near(x, who.x, who.r ?? .27) : 1), foot = (x) => (who ? (who.feet || []).reduce((a, c) => a * (1 - .97 * near(x, c, .055)), 1) * (1 - .25 * near(x, who.x, .30)) : 1);
  const line = (g, a, b, lw, st) => { g.strokeStyle = st; g.lineWidth = lw; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }, col = (a) => `rgba(255,190,108,${clamp(a)})`, sill = (g, a) => { const G = g.createLinearGradient(P[0][0], 0, P[3][0], 0); for (let i = 0; i <= 64; i++) G.addColorStop(i / 64, col(a * foot(lerp(-w, w, i / 64)))); return G; };
  const all = (g, lw, a) => { g.lineCap = 'round'; line(g, P[0], P[1], lw, col(a * side(-w))); line(g, P[1], P[2], lw, col(a * .72)); line(g, P[2], P[3], lw, col(a * .72 * side(w))); g.lineCap = 'butt'; line(g, P[3], P[0], lw * 1.2, sill(g, a)); };
  glow(ctx, (g) => all(g, 30, .9), { r: 46, a: .42 * k }); glow(ctx, (g) => all(g, 12, 1), { r: 13, a: .55 * k });
  ctx.save(); ctx.globalAlpha *= k; ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; line(ctx, P[1], P[2], 2.5, col(.75)); line(ctx, P[2], P[3], 2.2, col(.7 * side(w))); ctx.restore();
}
export function haze(ctx, S, a = 1, top = .95) { if (a <= 0) return; const [x, y, w, h] = rectOf(S), p = S.project([0, top, -.4]), q = S.project([0, .02, -.4]); if (!p || !q) return; const g = ctx.createLinearGradient(0, p[1], 0, q[1]); g.addColorStop(0, 'rgba(250,184,92,0)'); g.addColorStop(.55, 'rgba(250,184,92,.11)'); g.addColorStop(1, 'rgba(252,196,112,.13)'); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = g; ctx.fillRect(x, y, w, h); ctx.restore(); }
// light on whoever stands outside: from behind, along the edges. k: strength, front: 0..1 cool light from your hallway on the front
export function frontLight(S, o = {}) { const k = o.k ?? 1; for (const s of [-1, 1]) S.dir({ dir: [s * .80, .42, -1.7], col: '#ffc06e', i: 2.6 * k, size: .08, stip: .7, shadow: false, zone: o.zone || (o.free ? undefined : OUTZ) }); if (o.front > 0) S.dir({ dir: [-.35, .45, .85], col: '#b9c8ff', i: .9 * o.front, size: .1, stip: .6, zone: o.zone }); }
