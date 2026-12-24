// lib/f126_world.mjs · film 126 · the world outside your home: night city, the windowless block, the operator's room, headset, gloves, chair. Re-exported by f126_kit.mjs.
//
//   city(S, o)            night city along -z (metres). o: { z0, z1 rows, block: the windowless building or null, street: false leaves out the gabled houses near z = 30 … -30, lit: share of lit windows, amb }. Free corridor for a flight along x = 0.
//   BLOCK                 { z (front wall), w, h } of the windowless building
//   opRoom(S, o)          the operator's room without windows: walls, table, chair, strip light. o: { strip: 0..1 ceiling light, chair: 0..1 pushed back }
//   headset(S, m, o)      goggles without brand: m = centre of the front, glass looks along +z. o: { heat: 0..1 (vents amber, body: how much of it glows too, default 1), glass: material }
//   GLOVE                 material of the data gloves; glove(S, H, { side, curl, fill: 0..1 somebody is in it }) = hand() in a glove with a cuff
import { S, M, V } from './solid.mjs';
import { clamp, lerp, hsh, AMBER, METAL } from './f126_base.mjs';
import { hand, wallHole } from './f126_kit.mjs';

export const BLOCK = { x: 0, y: 14, z: -72, w: 33, h: 25, d: 30 };
export const CONCRETE = { col: '#6d7ab4', stip: .4, rim: '#5b74d8', rimI: .1, pat: { k: 'tiles', su: 4.7, sv: 2.7, ou: -.8, g: .07, tone: .16, col: '#27316a' } };
// two slabs of the front wall meet at x = .8 (one row of tiles, as high as the room behind it: from its floor to its ceiling). They can move back and slide apart
export const SLAB = { x: .8, w: 4.7, y0: 12.5, y1: 15.2 };
export function city(S, o = {}) { // o.hole: { a, b, k } the two slabs of the front wall (SLAB) have slid apart, the gap goes from x = a to x = b; k 0 … 1: how far they have moved back first. Nothing else changes, so it may open far away; draw the room afterwards, clipped to the gap
  const B = (x, y, z, hx, hy, hz, m, q) => S.box(M.at(x, y, z), [hx, hy, hz], m, q), lit = o.lit ?? .5, fac = ['#40509c', '#38468f', '#4a59a6', '#323f86'], ho = o.hole || null;
  B(0, -1, -260, 600, 1, 420, { col: '#131b4c', stip: .2 });
  const P = 27; for (let r = 0; r < 15; r++) for (let c = -9; c <= 9; c++) {
    const i = r * 40 + c + 20, z = -34 - r * P - (hsh(i, 1) - .5) * 5, x = c * P + (r % 2 ? 6 : -4) + (hsh(i, 2) - .5) * 5, near = clamp((-z - 30) / 170), hw = 7.5 + hsh(i, 3) * 3.6, hd = 7.5 + hsh(i, 4) * 3.6; if (Math.abs(x - BLOCK.x) < BLOCK.w / 2 + hw + 9 && z < BLOCK.z + 34 && z > BLOCK.z - BLOCK.d - 24) continue;
    const mid = Math.exp(-((x / 26) ** 2)), h = lerp(5 + 3.5 * hsh(i, 5), 15 + 40 * hsh(i, 5) ** 1.6 + 8 * near, near ** .8) * (1 - .74 * mid * (z > BLOCK.z + 20 ? 1 : 0)), f = fac[i % 4];
    const sv = 3.1, su = 2.7; B(x, h / 2, z, hw, h / 2, hd, { col: f, stip: .2, rim: '#5b74d8', rimI: .12, pat: { k: 'windows', su, sv, wu: .34, wv: .40, lit: lit * (.5 + .8 * hsh(i, 6)), seed: i, e: 1.35, col: '#f7dfb2', faces: ['f', 'l', 'r'] } }); if (hsh(i, 7) > .45) B(x + (hsh(i, 8) - .5) * hw, h + .9, z, 1.4 + hsh(i, 9) * 1.6, .9, 1.6, { col: f, stip: .2 }); if (hsh(i, 10) > .8) B(x, h + 3, z, .12, 3, .12, { col: '#26316f' });
  }
  // your street in front of the city: steep gables left and right of the flight path (left out once the flight is far beyond them)
  if (o.street !== false) for (let r = 0; r < 5; r++) for (const c of [-3, -2, -1, 1, 2, 3]) { const i = 900 + r * 10 + c, sg = Math.sign(c), hw = 3.5 + hsh(i, 3) * .6, hd = 4.4 + hsh(i, 4) * .8, h = 3.6 + hsh(i, 5) * 1.5, x = sg * (9.4 + (Math.abs(c) - 1) * 9.6) + (hsh(i, 1) - .5) * 1.4, z = 24 - r * 12.5 + (hsh(i, 2) - .5) * 2, f = fac[(i + r) % 4], L = Math.SQRT1_2, e = .38;
    B(x, h / 2, z, hw, h / 2, hd, { col: f, stip: .25, rim: '#5b74d8', rimI: .12, pat: { k: 'windows', su: 2.1, sv: 2.6, wu: .36, wv: .44, lit: .42, seed: i, e: 1.2, col: '#f7dfb2', faces: ['f', 'l', 'r'] } }); S.box(M.at(x, h, z).rz(45), [hw * L, hw * L, hd - .02], { col: f, stip: .25 });
    for (const q of [-1, 1]) S.box(M.at(x + q * (hw + e) / 2, h + (hw - e) / 2 + .14, z).rz(-q * 45), [(hw + e) * L, .13, hd + .45], { col: '#2b377c', stip: .35, rim: '#8fa4f0', rimI: .25 }); if (hsh(i, 7) > .4) B(x + hw * .45, h + hw * .8, z - hd * .3, .42, .9, .42, { col: '#2b377c', stip: .3 }); }
  if (o.block !== null) { const { x, y, z, w, h, d } = BLOCK;
    if (!ho) B(x, h / 2, z - d / 2, w / 2, h / 2, d / 2, CONCRETE); else {
      const { x: sx, w: sw, y0, y1 } = SLAB, L = sx - sw, R = sx + sw, ym = (y0 + y1) / 2, hy = (y1 - y0) / 2, W = (cx, cy, cz, hx, ky, ux = cx) => B(cx, cy, cz, hx, ky, .10, { ...CONCRETE, pat: { ...CONCRETE.pat, ou: CONCRETE.pat.ou + ux, ov: cy - h / 2 } });
      W((L - w / 2) / 2, h / 2, z - .10, (L + w / 2) / 2, h / 2); W((R + w / 2) / 2, h / 2, z - .10, (w / 2 - R) / 2, h / 2); W(sx, y0 / 2, z - .10, sw, y0 / 2); W(sx, (y1 + h) / 2, z - .10, sw, (h - y1) / 2);        // the wall round the opening
      const zs = z - .10 - .23 * ho.k; W(ho.a - sw / 2, ym, zs, sw / 2, hy, sx - sw / 2); W(ho.b + sw / 2, ym, zs, sw / 2, hy, sx + sw / 2);                                                                      // the slabs carry their own piece of the pattern along
      for (const s of [-1, 1]) B(x + s * (w / 2 - .5), h / 2, z - .2 - (d - .2) / 2, .5, h / 2, (d - .2) / 2, CONCRETE); B(x, h - .2, z - .2 - (d - .2) / 2, w / 2, .2, (d - .2) / 2, CONCRETE); B(x, h / 2, z - 3, w / 2 - 1, h / 2 - .4, .1, { col: '#0a0f33', stip: 0 });
      const c = { col: '#8d99bd', stip: .5 }; B(sx, y0 - .10, z - .55, sw, .10, .55, c); B(sx, y1 + .10, z - .55, sw, .10, .55, c); }                                                                                   // sill and lintel, as deep as the wall
    B(x, h + .6, z - d / 2, w / 2 + .8, .6, d / 2 + .8, { col: '#46548f', stip: .3, rim: '#9fb2f5', rimI: .3 }); for (const s of [-1, 1]) B(x + s * w * .26, h + 3, z - 12, w * .10, 2.0, 4, { col: '#38457f', stip: .3 }); }
}
// ---------- headset and gloves
export const NOSE = { y: .0685, r: .0290, top: .0395 };                                                   // circle that cuts the nose bridge out of the lower edge
export function headset(S, m, o = {}) {
  const h = o.heat ?? 0, body = { col: o.col || '#97a5dc', stip: .35, wrap: .25, rim: '#8fa4f0', rimI: .25, glow: true }, dark = { col: '#141c50', stip: .3, rim: '#6d8cf5', rimI: .3 }, band = { col: '#38458f', stip: .35, rim: '#8fa4f0', rimI: .2 }; let g;
  const nose = (r) => S.sub(() => S.cyl(m.t(0, -NOSE.y, 0).rx(90), r, .12, dark));                       // cut-out for the nose: goggles, not a watch
  g = S.group(.012, () => { S.rbox(m.t(0, 0, 0), [.096, .053, .036], .032, body); S.rbox(m.t(0, .004, -.018), [.088, .046, .034], .03, body); nose(NOSE.r); }); S.group(0, () => { S.rbox(m.t(0, 0, .022), [.0885, .0455, .0225], .0215, o.glass || { col: '#0b1140', stip: .25, rim: '#8fa4f0', rimI: .55, wrap: .1 }); nose(NOSE.r + .004); });
  S.group(0, () => { S.rbox(m.t(0, -.002, -.056), [.080, .045, .012], .012, dark); nose(NOSE.r - .003); });   // face foam
  for (const s of [-1, 1]) S.rbox(m.t(s * .0915, .004, -.055).ry(s * -5), [.0050, .0115, .052], .005, { col: '#121846', stip: .3, rim: '#8fa4f0', rimI: .12 });   // side arms: dark and thin, they lead into the strap
  if (o.strap !== false) { S.group(0, () => { S.arc(m.t(0, .014, -.10).rx(-90), .091, .0085, 92, band); S.arc(m.t(0, .001, -.10).rx(-90), .0915, .0085, 92, band); }); S.arc(m.t(0, .022, -.095).ry(90).rz(0), .087, .0095, 82, band); }
  for (let i = -3; i <= 3; i++) S.rbox(m.t(i * .0165, .0525, -.004), [.0048, .0022, .014], .002, h > .01 ? { col: '#2a2140', stip: 0, emi: '#ffb35c', emiI: 1.5 * h } : { col: '#1b2458', stip: 0 });
  if (h > 0 && (o.body ?? 1) > 0) { S.glow({ pos: m.p([0, .02, 0]), r: .085, col: AMBER, a: 1.1 * h * (o.body ?? 1), group: g }); } return g;
}
export const GLOVE = { col: '#8b9ad8', stip: .4, wrap: .3, rim: '#8fa4f0', rimI: .22, glow: true };
export function glove(S, H, o = {}) { // an empty glove or one with somebody in it (amber from inside)
  const k = o.k ?? 1.06, f = o.fill ?? 0, mat = o.mat || GLOVE, r = hand(S, H, { side: o.side ?? 1, curl: o.curl ?? .2, spread: o.spread ?? .35, thumbIn: o.thumbIn, blend: o.blend, skin: f > 0 ? { ...mat, emi: AMBER, emiI: .16 * f, rim: '#ffcf8c', rimI: .22 + .5 * f } : mat, k });
  const c = M.along(H.p([0, -.012 * k, 0]), V.mul(H.y, -1), H.z); S.group(0, () => { S.loft(c, { L: .072 * k, r: [[.036 * k, .029 * k], [.041 * k, .034 * k], [.043 * k, .037 * k]], round: .005 * k }, { col: '#4350a4', stip: .35, rim: '#8fa4f0', rimI: .2 }); S.sub(() => S.cyl(c.t(0, .072 * k, 0), .030 * k, .012 * k, { col: '#141b4c', stip: .2 })); }); S.cyl(c.t(0, .0635 * k, 0), .029 * k, .002 * k, { col: '#0d1238', stip: 0, amb: .5 });   // cuff with a dark opening
  S.rbox(H.t(0, .061 * k, -.0150 * k), [.0165 * k, .0145 * k, .0040 * k], .004 * k, { col: f > .5 ? '#8a5a3a' : '#4350a4', stip: .3, emi: '#ffd08a', emiI: 1.15 * f }); return r;
}
// ---------- the room you will never see. Table top at y = .76, headset spot HS, gloves GL (left), GR (right)
export const OPR = { w: 2.6, h: 2.7, d: 2.4, top: .76, hs: [.16, .828, -.47], gl: [-.315, .785, -.195], gr: [-.030, .785, -.150] };
export function opRoom(S, o = {}) {
  const { w, h, d } = OPR, B = (x, y, z, hx, hy, hz, m) => S.box(M.at(x, y, z), [hx, hy, hz], m), con = { col: '#6d7ba8', stip: .4, pat: { k: 'tiles', su: 1.3, sv: 1.35, g: .012, tone: .08, col: '#3b477e', ou: .2 } };
  B(0, -.03, -.2, w, .03, d + 1, { col: '#47538c', stip: .3 }); B(0, h / 2, -d - .03, w, h / 2, .03, con); B(-w - .03, h / 2, -.2, .03, h / 2, d + 1, con); B(w + .03, h / 2, -.2, .03, h / 2, d + 1, con); S.noShadow(() => B(0, h + .02, -.2, w, .02, d + 1, { col: '#3a4680', stip: .3 }));
  for (const s of [-1, 1]) for (const y of [.68, 2.02]) for (const x of [.35, 1.6]) S.cyl(M.at(s * x, y, -d + .001).rx(90), .022, .004, { col: '#333f78', stip: .1 }, .002);   // tie holes of raw concrete
  // table
  S.rbox(M.at(0, OPR.top - .02, -.42), [.92, .02, .46], .012, { col: '#46528f', stip: .35 }); for (const x of [-.84, .84]) for (const z of [-.80, -.05]) S.cap([x, .02, z], [x * .97, OPR.top - .03, z], .016, .02, { col: '#38458a', stip: .3 }); B(0, .10, -.80, .84, .016, .012, { col: '#38458a', stip: .3 });
  // chair, pushed back and turned: somebody has just got up
  const c = M.at(-1.20, 0, -.95).ry(38 + (o.swing ?? 0)), ch = { col: '#4d5ba6', stip: .4, wrap: .25 }, dk = { col: '#28336f', stip: .3 }; S.rbox(c.t(0, .47, 0), [.23, .045, .22], .04, ch); S.rbox(c.t(0, .86, -.22).rx(-8), [.21, .27, .035], .035, ch); S.cap(c.p([0, .1, 0]), c.p([0, .43, 0]), .022, .026, dk); S.cap(c.p([0, .45, -.2]), c.p([0, .72, -.25]), .016, .016, dk); for (let i = 0; i < 5; i++) { const a = i * 72 * Math.PI / 180; S.cap(c.p([0, .10, 0]), c.p([Math.sin(a) * .27, .055, Math.cos(a) * .27]), .022, .015, dk); S.sph(c.p([Math.sin(a) * .28, .03, Math.cos(a) * .28]), .028, dk); } for (const s of [-1, 1]) { S.rbox(c.t(s * .27, .66, .0), [.028, .016, .14], .014, dk); S.cap(c.p([s * .25, .48, -.05]), c.p([s * .27, .65, -.05]), .012, .012, dk); }
  // one strip light: a cone on the table, the walls stay in the dark
  const L = o.strip ?? 1; S.noShadow(() => B(0, h - .10, -.45, .62, .02, .04, { unlit: true, col: '#000000', emi: '#e6eeff', emiI: .05 + 1.0 * L })); if (L > 0) { S.spot({ pos: [0, h - .14, -.45], dir: [0, -1, -.03], inner: 5, outer: 32, col: '#d3deff', i: 2.7 * L, range: 6, pw: 1.4, size: .10, stip: .5 }); S.point({ pos: [0, h - .3, -.45], col: '#b9c8ff', i: .28 * L, range: 5, pw: 1.6, size: .2, stip: .5, shadow: false }); }
}

// ---------- the person at the other end: head and shoulders with the headset on, a silhouette without a face. m = between the eyes, z = viewing direction. Returns the frame of the headset
export const FOLK = { col: '#8d7a8c', stip: .5, wrap: .1 };
export function operatorHead(S, m, o = {}) {
  const sk = o.skin || FOLK, hair = o.hair || { col: '#4a3f5c', stip: .5, wrap: .05 }, cloth = o.cloth || { col: '#4a4f8c', stip: .5, wrap: .1 }, E3 = (x, y, z, a, b, c, mat) => S.ell(m.t(x, y, z), [a, b, c], mat);
  S.group(.026, () => { E3(0, .026, -.106, .088, .104, .100, sk); E3(0, -.054, -.074, .070, .076, .072, sk); E3(0, -.114, -.050, .036, .026, .036, sk); S.cap(m.p([0, -.09, -.125]), m.p([0, -.24, -.14]), .050, .058, sk); }); S.group(.010, () => { S.cap(m.p([0, -.022, -.004]), m.p([0, -.052, .014]), .009, .0125, sk); S.ell(m.t(0, -.055, .004), [.018, .010, .013], sk); });   // no face, only its outline: the nose shows in the cut-out
  S.group(.018, () => { E3(0, .060, -.114, .104, .094, .106, hair); for (const [x, y, z, r] of [[-.062, .118, -.060, .040], [-.022, .140, -.052, .041], [.022, .138, -.056, .042], [.062, .114, -.066, .039], [.0, .156, -.106, .046], [-.094, .072, -.086, .031], [.094, .068, -.090, .031], [-.044, .150, -.092, .039], [.050, .148, -.095, .038], [-.098, -.030, -.104, .024], [.098, -.033, -.106, .024], [-.090, -.058, -.112, .021], [.090, -.061, -.114, .021]]) S.sph(m.p([x, y, z]), r, hair); });
  S.group(.05, () => { if (o.body) S.loft(m.t(0, -1.16, -.14), { L: .91, r: [[.170, .104], [.166, .102], [.174, .106], [.190, .112], [.207, .118], [.188, .111], [.092, .085]], round: .03, top: .03 }, cloth); else S.loft(m.t(0, -.52, -.14), { L: .27, r: [[.205, .115], [.215, .12], [.185, .11], [.092, .085]], round: .03, top: .03 }, cloth);
    for (const s of [-1, 1]) { S.ell(m.t(s * .175, -.345, -.14), [.085, .078, .09], cloth); if (o.body) S.cap(m.p([s * .212, -.372, -.145]), m.p([s * .300, -.78, -.12]), .064, .052, cloth); } });   // o.body: chest and upper arms, for the crane up from the hands
  S.loft(m.t(0, -.275, -.136).rx(4), { L: .064, r: [[.078, .076], [.069, .068], [.065, .064]], round: .011 }, cloth);
  const h = m.t(0, 0, .018); headset(S, h, { strap: false, heat: o.heat, col: o.col || '#6f7fc4', glass: o.glass }); const band = { col: '#27326f', stip: .35, rim: '#ffcf8c', rimI: .18 };
  // the strap: a flat band from the sides of the goggles round the head, and one over the top
  S.group(.007, () => { for (const y of [-.0125, -.0042, .0042, .0125]) S.arc(m.t(0, .012 + y, -.110).rx(-94), .1055, .0062, 122, { col: '#0d1239', stip: .3, rim: '#6d8cf5', rimI: .12 }); }); S.group(.006, () => { for (const x of [-.0085, 0, .0085]) S.arc(m.t(x, .058, -.106).ry(90), .1255, .0062, 100, band); });
  return h;
}
