// lib/f126_home.mjs · film 126 · your home as a dollhouse section, and the row of houses. Re-exported by lib/f126_kit.mjs.
//
//   COORDINATES   metres, x right, y up, cut plane z = 0, rooms go back to z = -3.2. Upper floor y = 0, lower floor y = -2.72.
//                 columns x: -7.72 | -3.86 | 0   ->   upper: BEDROOM | HALL | BATH      lower: LIVING | KITCHEN | ENTRY (front door in the right wall)
//   home(S, o)    the whole house. o: { mess: fn(i) -> 0 tidy … 1 mess (per thing, see THINGS), bed: 0 made … 1 rumpled, gap: child's door gap 0..1, light: { bed, hall, bath, living, kitchen, entry } 0..1,
//                 child: light behind the child's door 0..1, parts: ['bed', …] (default all), t }
//   SPOTS         world points of the things the film talks about: bed, pills, door (child), bath, front door, kitchen counter
//   row(S, o)     narrow gabled houses side by side (H.02 and anything that means "people's homes")
import { S, M, V } from './solid.mjs';
import { createCanvas } from '@napi-rs/canvas';
import { R3, PLASTER, FLOORT, CERAM, CUT, WOOD, METAL, TILE, clamp, lerp, hsh } from './f126_base.mjs';
import { bath } from './f126_kit.mjs';

export const COLX = [-7.72, -3.86, 0], LOW = -2.72;
const W2 = R3.w / 2, RH = R3.h, RD = R3.d;
export const SPOTS = { bed: [-7.75, .62, -1.9], pills: [-3.62, LOW + .98, -1.02], door: [-3.86, 1.05, -7.7], bath: [0, 1.2, -1.6], front: [1.85, LOW + 1.0, -1.3], counter: [-3.86, LOW + .92, -1.1] };
export const PLANK = { col: '#5c5f9c', stip: .3, pat: { k: 'planks', su: 1.5, sv: .17, g: .007, tone: .16, col: '#2c3170' } };
export const WALLS = { bed: { col: '#857fae', stip: .3 }, hall: { col: '#7a83ad', stip: .3 }, living: { col: '#7f84b0', stip: .3 }, kitchen: { col: '#8796b2', stip: .3 }, entry: { col: '#858bad', stip: .3 } };
const FAB = (col, stip = .4) => ({ col, stip, wrap: .25 });
export const LINEN = FAB('#c9d2ea'), DUVET = FAB('#8f9ede'), PILLOW = FAB('#dbe2f3');

// ---------- a plain room: floor, back wall, side walls, ceiling. o: { d, floor, wall, back: material, skirt }
export function shell(S, m, o = {}) {
  const d = o.d ?? RD, wall = o.wall || PLASTER, h = o.h ?? RH, w = o.w ?? W2, B = (x, y, z, hx, hy, hz, mat) => S.box(m.t(x, y, z), [hx, hy, hz], mat);
  B(0, -.03, -d / 2, w, .03, d / 2, o.floor || PLANK); if (!o.noBack) B(0, h / 2, -d - .03, w, h / 2, .03, o.back || wall); if (!o.noL) B(-w - .02, h / 2, -d / 2, .02, h / 2, d / 2, wall); if (!o.noR) B(w + .02, h / 2, -d / 2, .02, h / 2, d / 2, wall);
  S.noShadow(() => B(0, h + .02, -d / 2, w, .02, d / 2, o.ceil || { col: '#434e8a', stip: .2 })); if (o.skirt !== false) B(0, .055, -d + .008, w, .055, .012, { col: '#7583bb', stip: .2 }); return B;
}
export function windowAt(S, m, w, h, glow = '#cfdcff', i = .55) { S.box(m, [w + .05, h + .05, .03], CERAM); S.box(m.t(0, 0, .02), [w, h, .015], { unlit: true, col: '#000000', emi: glow, emiI: i }); S.box(m.t(0, 0, .04), [w, .016, .012], CERAM); S.box(m.t(0, 0, .04), [.016, h, .012], CERAM); S.box(m.t(0, -h - .06, .06), [w + .09, .02, .07], CERAM); }
export const picture = (S, m, w, h, c = '#8a97d6') => { S.box(m, [w, h, .015], { col: '#7280bd', stip: .2 }); S.box(m.t(0, 0, .012), [w - .035, h - .035, .008], { col: c, stip: .4 }); };

// ---------- things that can be tidy or not. pose = [x, y, z, rx, ry, rz]; u 0 tidy … 1 messy; on the way they hop
const mixP = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
export const place = (m, tidy, mess, u, hop = .3) => { const p = mixP(tidy, mess, u), h = hop * 4 * clamp(u) * (1 - clamp(u)); return m.t(p[0], p[1] + h, p[2]).ry(p[4]).rx(p[3]).rz(p[5]); };
export const sock = (S, m, col, band = { col: '#5a69c6', stip: .3 }) => S.group(.022, () => { S.ell(m.t(.045, .020, 0), [.082, .020, .035], col); S.ell(m.t(.118, .021, .014), [.040, .022, .042], col); S.ell(m.t(.142, .021, .078).ry(-66), [.078, .022, .035], col); S.paint(() => { S.box(m.t(-.026, .02, 0), [.026, .06, .07], band); S.box(m.t(.165, .02, .138).ry(-66), [.026, .06, .07], band); }); });
export const cushion = (S, m, mat, k = 1) => S.group(.03, () => { S.ell(m.t(0, 0, 0), [.20 * k, .19 * k, .075 * k], mat); S.rbox(m, [.185 * k, .175 * k, .035 * k], .034 * k, mat); });
export const plate = (S, m, r = .13) => S.cyl(m, r, .012, CERAM, .008);
export const cup = (S, m, col = '#a7b4e2') => { S.group(0, () => { S.cyl(m.t(0, .05, 0), .042, .05, FAB(col), .008); S.sub(() => S.cyl(m.t(0, .09, 0), .035, .045, FAB('#3b4684'), .004)); }); S.arc(m.t(.045, .05, 0).rz(-90), .026, .007, 95, FAB(col)); };
export const book = (S, m, col, w = .11, h = .15) => S.box(m, [w, .018, h], { col, stip: .3 });
export const shirt = (S, m, col, u = 1) => S.group(.07, () => { S.rbox(m.t(0, .03, 0), [.20, .022, .15], .02, FAB(col), { disp: .022 * u, freq: 15, seed: 3 }); S.cap(m.p([-.05, .05, -.08]), m.p([.13, .06 + .03 * u, .07]), .035 * u + .01, .05 * u + .01, FAB(col)); S.cap(m.p([-.15, .04, .08]), m.p([.02, .07 * u, .02]), .03 * u + .01, .045 * u + .01, FAB(col)); });

// ---------- the bed: long side to the viewer, head on the left. r = 0 made, 1 rumpled (slept in)
export function bed(S, m, r = 1, o = {}) {
  const wd = o.wood || { col: '#5a62a8', stip: .3 }; S.box(m.t(-1.02, .52, -.75), [.035, .52, .82], wd); S.box(m.t(1.02, .27, -.75), [.03, .27, .82], wd); S.box(m.t(0, .2, .03), [1.0, .09, .025], wd); S.rbox(m.t(0, .34, -.75), [.985, .13, .78], .05, LINEN);
  const e = r * r * (3 - 2 * r); // pillows: two in a row -> pushed about
  S.group(.05, () => { const p = m.t(-.74 + .05 * e, .55 + .03 * e, -.42 + .02 * e).rz(8 + 16 * e).ry(12 * e); S.rbox(p, [.20, .075, .30], .07, PILLOW); S.ell(p.t(0, .02, 0), [.17, .085, .24], PILLOW); });
  S.group(.05, () => { const p = m.t(-.76 + .16 * e, .55 + .06 * e, -1.12 + .10 * e).rz(8 - 30 * e).ry(-34 * e); S.rbox(p, [.20, .075, .30], .07, PILLOW); S.ell(p.t(0, .02, 0), [.17, .085, .24], PILLOW); });
  // duvet: flat and square when made; pushed to the foot, twisted in big soft folds when slept in
  S.group(.10, () => { const x0 = lerp(-.42, -.06, e), top = .505; S.rbox(m.t((x0 + .98) / 2, top + .01 * e, -.74), [(.98 - x0) / 2, .05, lerp(.80, .72, e)], .045, DUVET); S.rbox(m.t((x0 + 1.0) / 2, lerp(.36, .40, e), .035), [(1.0 - x0) / 2 * lerp(1, .82, e), lerp(.15, .11, e), .035], .03, DUVET);
    if (e > .01) { const R = (a, b, ra, rb, h) => S.cap(m.p([a[0], top + (a[1]) * e, a[2]]), m.p([b[0], top + (b[1]) * e, b[2]]), Math.max(.012, ra * (.35 + .65 * e)), Math.max(.012, rb * (.35 + .65 * e)), DUVET);
      R([-.02, .05, -.10], [.30, .15, -1.22], .085, .11); R([.16, .10, -.05], [.62, .19, -.86], .10, .125); R([.50, .06, .00], [.90, .17, -.62], .085, .10); R([.40, .13, -1.30], [.92, .11, -1.02], .09, .08); R([.02, .03, -.62], [.36, .16, -.34], .075, .10); R([.66, .20, -.98], [.30, .16, -1.12], .10, .08); R([.18, -.10, .075], [.44, .10, .02], .055, .085); R([.60, -.16, .07], [.72, .08, .02], .05, .075); } });
}
export function bedroom(S, m, o = {}) {
  const u = o.mess || (() => 1), B = shell(S, m, { floor: PLANK, wall: WALLS.bed }), r = o.bed ?? 1; bed(S, m.t(.05, 0, -1.55), r);
  windowAt(S, m.t(-.95, 1.62, -RD + .02), .42, .48, '#d6e0ff', o.win ?? .5); // curtains
  for (const s of [-1, 1]) S.group(.016, () => { for (let i = -2; i <= 2; i++) S.cap(m.p([-.95 + s * .56 + i * .050 + .004 * s, .97, -RD + .085 + (i & 1) * .012]), m.p([-.95 + s * .56 + i * .043, 2.30, -RD + .08 + (i & 1) * .010]), .034, .029, FAB('#6a76c8')); });
  B(-1.35, .27, -2.75, .2, .27, .2, { col: '#59609f', stip: .3 }); S.cap(m.p([-1.35, .54, -2.75]), m.p([-1.35, .78, -2.75]), .012, .012, METAL); S.loft(m.t(-1.35, .74, -2.75), { L: .2, r: [[.13, .13], [.075, .075]], round: .006 }, { col: '#c3cfea', stip: .3, emi: '#ffe7c0', emiI: .25 * (o.lamp ?? 1) }); // bedside table with a lamp
  picture(S, m.t(.55, 1.75, -RD + .03), .30, .22, '#95a3e6'); picture(S, m.t(1.12, 1.68, -RD + .03), .17, .22, '#7484cc');
  sock(S, place(m, [1.45, .02, -.95, 0, 30, 0], [1.28, .0, -.42, 0, 60, 0], u(0)), FAB('#c3cfea')); sock(S, place(m, [1.45, .02, -1.02, 0, 30, 0], [-1.25, .0, -.55, 0, -50, 0], u(1)), FAB('#c3cfea')); shirt(S, place(m, [1.48, .48, -2.7, 0, 0, 0], [.38, .0, -.42, 0, 25, 0], u(2), .5), '#9aa8ea', .3 + .7 * u(2)); B(1.48, .24, -2.7, .26, .24, .24, { col: '#59609f', stip: .3 });
}
const LET = {}; function letters() { if (LET.c) return LET.c; const c = createCanvas(896, 128), x = c.getContext('2d'); x.clearRect(0, 0, 896, 128); x.font = '600 74px Inter'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#25306f'; [...'SMTWTFS'].forEach((l, i) => x.fillText(l, 64 + i * 128, 68)); return (LET.c = c); }
// the pills: a weekly box (seven lids, two open) and a bottle. m = on the counter
export function pills(S, m, o = {}) {
  const k = o.k ?? 1, b = m; S.rbox(b.t(0, .022, 0), [.158, .022, .036], .01, { col: '#cdd7f0', stip: .35 }); for (let i = 0; i < 7; i++) { const x = (i - 3) * .0445, open = i < 5; const L = b.t(x, .0455, -.030).rx(open && (i === 1 || i === 3) ? -112 : 0); S.rbox(L.t(0, .003, .031), [.0202, .0036, .030], .003, { col: i % 6 ? '#8ea0e2' : '#a7b6ee', stip: .3 }); if (open && (i === 1 || i === 3)) { S.box(b.t(x, .0445, .001), [.0185, .0012, .028], { col: '#2c3775' }); S.cap(b.p([x - .005, .049, -.004]), b.p([x + .006, .049, .009]), .0052, .0052, { col: '#f3efe2', stip: .3 }); S.sph(b.p([x - .004, .049, .016]), .0056, { col: '#cfdaf6', stip: .3 }); } }
  S.box(b.t(0, .0215, .0362), [.1555, .0150, .0006], { col: '#cdd7f0', stip: .3, faces: ['f'], tex: S.tex('days', letters()) });
  const q = b.t(.255, 0, -.03); S.cyl(q.t(0, .055, 0), .036, .055, { col: '#a9b8ea', stip: .4, wrap: .3 }, .008); S.cyl(q.t(0, .055, 0), .0368, .030, { col: '#f3efe2', stip: .25 }, .003); S.cyl(q.t(0, .122, 0), .039, .016, { col: '#dfe6f7', stip: .3 }, .005);
  for (const [x, z, a] of [[.17, .055, .4], [.195, .075, 1.3], [.13, .072, 2.2]]) S.cap(b.p([x - .006 * Math.cos(a), .006, z - .006 * Math.sin(a)]), b.p([x + .006 * Math.cos(a), .006, z + .006 * Math.sin(a)]), .0056, .0056, { col: '#f3efe2', stip: .3 });
}
export function kitchen(S, m, o = {}) {
  const u = o.mess || (() => 1), B = shell(S, m, { floor: FLOORT, wall: WALLS.kitchen }), cab = { col: '#5a66ad', stip: .3, pat: { k: 'panel', iu: .05, iv: .05, lw: .004, rows: 1, col: '#2f3a80', faces: ['f'] } }, top = { col: '#b9c5e6', stip: .3 };
  for (let i = 0; i < 5; i++) { B(-1.48 + i * .74, .43, -RD + .32, .362, .43, .30, cab); if (i !== 2) B(-1.48 + i * .74, 1.86, -RD + .19, .362, .34, .18, cab); } B(0, .885, -RD + .33, W2, .022, .33, top); B(0, 1.2, -RD + .012, W2, .3, .012, { ...TILE, pat: { ...TILE.pat, su: .1, sv: .1, g: .006 } });
  B(0, 2.0, -RD + .22, .33, .16, .2, { col: '#7f8dc6', stip: .3 }); S.loft(m.t(0, 1.62, -RD + .24), { L: .24, r: [[.33, .22], [.14, .12]], sq: true, round: .01 }, { col: '#8a98cf', stip: .3 }); // hood
  // the island: the counter the pills are left on
  B(.24, .43, -1.10, 1.0, .43, .34, cab); B(.24, .885, -1.10, 1.06, .024, .40, top); pills(S, place(m, [1.22, .909, -2.90, 0, 0, 0], [.24, .909, -1.02, 0, 0, 0], u(6), .45));   // tidy: put away in the corner
  // dishes: a stack in the sink corner <-> spread over the island
  const D = [[[-1.35, .915, -2.95, 0, 0, 0], [-.46, .915, -1.18, 0, 0, 0]], [[-1.35, .940, -2.95, 0, 0, 0], [-.42, .940, -1.16, 0, 0, 5]], [[-1.35, .965, -2.95, 0, 0, 0], [-.50, .970, -1.18, 0, 0, -6]], [[-1.35, .990, -2.95, 0, 0, 0], [1.06, .915, -1.2, 0, 0, 0]]]; D.forEach(([a, b], i) => plate(S, place(m, a, b, u(3 + i), .4), .125 + .008 * (i % 2)));
  cup(S, place(m, [-.98, .908, -2.95, 0, 20, 0], [-.70, .908, -.95, 0, 60, 0], u(7), .35)); cup(S, place(m, [-.84, .908, -2.95, 0, 20, 0], [.98, .945, -1.2, 0, 200, 0], u(8), .35), '#8a9ae0'); S.group(0, () => { S.cyl(place(m, [.05, .955, -2.95, 0, 0, 0], [.72, .955, -1.22, 0, 40, 0], u(9), .4), .115, .055, { col: '#4a56a2', stip: .3 }, .01); });
  S.cap(m.p([1.2, RH, -1.1]), m.p([1.2, 2.0, -1.1]), .006, .006, METAL); S.cap(m.p([-.4, RH, -1.1]), m.p([-.4, 2.0, -1.1]), .006, .006, METAL); for (const x of [-.4, 1.2]) S.loft(m.t(x, 1.84, -1.1), { L: .17, r: [[.15, .15], [.11, .11], [.03, .03]], round: .004 }, { col: '#6f7dc6', stip: .3 });
}
export function living(S, m, o = {}) {
  const u = o.mess || (() => 1), B = shell(S, m, { wall: WALLS.living }), so = FAB('#6f7dcb'); // sofa
  S.rbox(m.t(-.25, .30, -2.35), [1.05, .15, .42], .06, so); S.rbox(m.t(-.25, .62, -2.72), [1.05, .32, .13], .09, so); for (const s of [-1, 1]) S.rbox(m.t(-.25 + s * 1.06, .42, -2.35), [.12, .25, .44], .09, so); B(-.25, .07, -2.35, .95, .07, .36, CUT);
  cushion(S, place(m, [-.85, .60, -2.45, -14, 8, 0], [-1.22, .10, -.75, -82, 20, 0], u(10), .5), FAB('#aab8ee')); cushion(S, place(m, [.30, .60, -2.45, -14, -8, 0], [.32, .10, -1.1, -84, -30, 0], u(11), .5), FAB('#c9d3f0')); shirt(S, place(m, [-.28, .46, -2.3, 0, 0, 0], [.95, .0, -.62, 0, -20, 0], u(12), .5), '#8c9ae0', .25 + .75 * u(12));
  S.cap(m.p([1.38, .02, -2.7]), m.p([1.38, 1.52, -2.7]), .013, .013, METAL); S.cyl(m.t(1.38, .012, -2.7), .15, .012, METAL, .006); S.loft(m.t(1.38, 1.46, -2.7), { L: .27, r: [[.2, .2], [.13, .13]], round: .006 }, { col: '#c3cfea', stip: .3, emi: '#ffe7c0', emiI: .22 }); // lamp
  S.cyl(m.t(-.2, .008, -1.15), 1.05, .008, FAB('#4f5aa6'), .004); const T = m.t(-.28, 0, -1.35); S.cyl(T.t(0, .36, 0), .42, .018, WOOD, .01); S.cyl(T.t(0, .17, 0), .05, .17, WOOD, .01); [['#8a97e0', 0], ['#6673c4', 1], ['#a9b6ee', 2]].forEach(([c, i]) => book(S, place(m, [-.36, .40 + i * .037, -1.35, 0, 8 - i * 9, 0], [[-.62, .02, -.45, 0, 50, 0], [.02, .02, -.62, 0, -30, 0], [-.22, .40, -1.28, 0, 25, 0]][i], u(13 + i), .35), c)); picture(S, m.t(-.7, 1.72, -RD + .03), .36, .26, '#8f9ee2'); picture(S, m.t(.1, 1.78, -RD + .03), .22, .30, '#7383cf');
}
export function entry(S, m, o = {}) {
  const u = o.mess || (() => 1), B = shell(S, m, { floor: FLOORT, noR: true, wall: WALLS.entry }), dz = -1.35, dw = .48, dh = 2.08; // the front door sits in the right outer wall
  B(W2 + .02, (dh + RH) / 2, dz, .02, (RH - dh) / 2, dw, WALLS.entry); B(W2 + .02, RH / 2, (dz + dw) / 2, .02, RH / 2, -(dz + dw) / 2, WALLS.entry); B(W2 + .02, RH / 2, (dz - dw - RD) / 2, .02, RH / 2, (RD + dz - dw) / 2, WALLS.entry); B(W2 + .05, dh / 2, dz, .04, dh / 2, dw, { col: '#7482ca', stip: .3, pat: { k: 'panel', iu: .1, iv: .1, lw: .006, rows: 2, col: '#3b478f', faces: ['l'] } }); for (const s of [-1, 1]) B(W2 + .0, dh / 2, dz + s * (dw + .03), .035, dh / 2 + .05, .03, CERAM); B(W2, dh + .03, dz, .035, .03, dw + .06, CERAM); S.sph(m.p([W2 - .03, 1.0, dz - dw + .1]), .032, METAL);
  // coat rail with your yellow coat, a bag, shoes
  B(-.35, 1.62, -RD + .03, .62, .035, .02, WOOD); for (const x of [-.78, -.35, .08]) S.cap(m.p([x, 1.60, -RD + .05]), m.p([x, 1.61, -RD + .13]), .010, .013, METAL); S.loft(m.t(-.35, .62, -RD + .14), { L: .98, r: [[.24, .075], [.21, .07], [.17, .068], [.13, .06], [.045, .04]], folds: { a: .11, ph: 2, y0: 0, y1: .9 }, round: .02, top: .03 }, { col: '#f2b632', stip: .4, wrap: .25 });
  S.group(.03, () => { S.rbox(place(m, [.08, 1.2, -RD + .12, 0, 0, 0], [-.95, .17, -1.0, -16, 30, 0], u(16), .5), [.17, .15, .06], .05, FAB('#5d69bb')); }); [[[.72, .05, -2.9, 0, 0, 0], [.62, .05, -.75, 0, 60, 0]], [[.92, .05, -2.9, 0, 0, 0], [.18, .05, -.62, 0, -35, 0]], [[1.16, .05, -2.9, 0, 0, 0], [1.12, .05, -.95, 0, 140, 0]]].forEach(([a, b], i) => { const q = place(m, a, b, u(17 + i), .28); S.group(.03, () => { S.ell(q.t(0, .0, .05), [.05, .05, .12], FAB('#8c9ae0')); S.cap(q.p([0, .02, -.05]), q.p([0, .1, -.06]), .045, .042, FAB('#8c9ae0')); }); }); S.cyl(m.t(-1.45, .28, -2.8), .13, .28, FAB('#5d69bb'), .02); S.cap(m.p([-1.42, .3, -2.8]), m.p([-1.36, .95, -2.78]), .02, .016, FAB('#a9b6ee')); S.box(m.t(.95, .005, -1.35), [.42, .006, .5], FAB('#4f5aa6'));
}
// the hallway: 8 m deep, the child's door at its end stands ajar. gap = 0 closed … 1 half open; child = light behind it
export const HALLD = 7.9;
export function hall(S, m, o = {}) {
  const d = HALLD, B = shell(S, m, { d, noBack: true, floor: PLANK, w: W2, skirt: false, wall: WALLS.hall }), nx = .78, z0 = -1.1, g = o.gap ?? .3, c = o.child ?? 1, wl = WALLS.hall; // the hall narrows behind the first metre
  for (const s of [-1, 1]) { B(s * (W2 + nx) / 2, RH / 2, z0 - .03, (W2 - nx) / 2, RH / 2, .03, wl); B(s * (nx + .03), RH / 2, (z0 - d) / 2, .03, RH / 2, (d + z0) / 2, wl); B(s * nx, .055, (z0 - d) / 2, .012, .055, (d + z0) / 2, { col: '#7583bb', stip: .2 }); }
  for (const z of [-3.0, -5.2]) for (const s of [-1, 1]) { B(s * (nx + .005), 1.02, z, .02, 1.02, .42, { col: '#6472ba', stip: .3, pat: { k: 'panel', iu: .08, iv: .08, lw: .006, rows: 2, col: '#333f86', faces: [s > 0 ? 'l' : 'r'] } }); for (const q of [-1, 1]) B(s * nx, 1.04, z + q * .45, .03, 1.06, .03, CERAM); B(s * nx, 2.11, z, .03, .03, .48, CERAM); }
  B(0, .008, -4.2, .42, .006, 3.0, FAB('#5562b4')); picture(S, m.t(-1.35, 1.5, z0 + .02), .24, .32, '#8f9ee2'); picture(S, m.t(1.3, 1.55, z0 + .02), .30, .22, '#7f8edb'); B(1.32, .36, z0 - .18 + .33, .34, .36, .15, { col: '#59609f', stip: .3, pat: { k: 'panel', iu: .04, iv: .04, lw: .004, rows: 3, col: '#2f3a80', faces: ['f'] } });
  // end wall with the child's door
  const dw = .42, dh = 2.0; B(-(nx + dw) / 2, RH / 2, -d - .03, (nx - dw) / 2, RH / 2, .03, wl); B((nx + dw) / 2, RH / 2, -d - .03, (nx - dw) / 2, RH / 2, .03, wl); B(0, (RH + dh) / 2, -d - .03, dw, (RH - dh) / 2, .03, wl); for (const s of [-1, 1]) B(s * (dw + .03), dh / 2, -d + .01, .035, dh / 2 + .03, .025, CERAM); B(0, dh + .03, -d + .01, dw + .06, .035, .025, CERAM);
  const G = m.t(-dw, 0, -d + .0).ry(g * 75); S.box(G.t(dw, dh / 2, .012), [dw, dh / 2, .02], { col: '#8090d8', stip: .3, pat: { k: 'panel', iu: .09, iv: .09, lw: .006, rows: 2, col: '#46539c', faces: ['f'] } }); S.sph(G.p([2 * dw - .09, 1.0, .055]), .028, METAL); [[-.17, 1.52], [0, 1.56], [.15, 1.51]].forEach(([x, y], i) => S.cyl(G.t(dw + x, y, .034).rx(90), .042 + .006 * i, .004, { col: ['#cfd9f5', '#a9b8f0', '#dfe6f8'][i], stip: .2 }, .002)); // three paper dots: a child lives here
  S.noShadow(() => S.box(m.t(0, dh / 2, -d - .62), [dw + .5, dh / 2 + .1, .02], { unlit: true, col: '#000000', emi: '#ffc070', emiI: 1.25 * c })); return { gapTop: m.p([dw, dh, -d]), gapX: m.p([lerp(dw, dw * .2, g), 1.0, -d]) };
}
// ---------- the house
export function frame(S, o = {}) { // cut walls, slabs, roof, ground
  const T = R3.wall, X0 = COLX[0] - W2, X1 = COLX[2] + W2, F = .006 /* the cut stands 6 mm proud of the rooms: same plane = flicker */, B = (x0, x1, y0, y1, z0, z1, mat) => S.box(M.at((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1 + F) / 2), [(x1 - x0) / 2, (y1 - y0) / 2, (z1 + F - z0) / 2], mat), cut = CUT, top = RH + .24;
  B(X0 - .24, X0 - .04, LOW - .22, top, -3.3, 0, cut); if (!o.openRight) B(X1 + .12, X1 + .28, LOW - .22, top, -3.3, 0, cut); for (const x of [COLX[0] + W2 + T / 2, COLX[1] + W2 + T / 2]) B(x - T / 2 + .04, x + T / 2 - .04, LOW - .2, top, -3.3, 0, cut); B(X0 - .24, X1 + .28, -.2, -.06, -3.3, 0, cut); B(X0 - .24, X1 + .28, RH + .05, top, -3.3, 0, cut); B(X0 - .24, X1 + .28, LOW - .3, LOW - .06, -3.3, 0, cut);
}
export const roomLamp = (S, x, y, i, o = {}) => { if (i > 0) S.point({ pos: [x + (o.dx ?? .2), y + 2.15, o.z ?? -1.1], col: o.col || '#ffe4ba', i: 2.3 * i, range: 4.8, pw: 2.4, stip: .24, shadow: !!o.shadow, size: .16, zone: [[x - W2 - .06, y - .1, o.z0 ?? -3.4], [x + W2 + .1, y + RH + .1, .6]] }); };
export function home(S, o = {}) {
  const has = (p) => !o.parts || o.parts.includes(p), L = { bed: 1, hall: 1, bath: 1, living: 1, kitchen: 1, entry: 1, ...(o.light || {}) }, u = o.mess; frame(S, o);
  if (has('bed')) { bedroom(S, M.at(COLX[0], 0, 0), { mess: u, bed: o.bed, win: .45 * L.bed + .06, lamp: L.bed }); roomLamp(S, COLX[0], 0, L.bed, { dx: -.5, shadow: o.shadows }); }
  if (has('hall')) { hall(S, M.at(COLX[1], 0, 0), { gap: o.gap, child: o.child }); roomLamp(S, COLX[1], 0, L.hall * .8, { z: -.8, z0: -8.4 }); const c = o.child ?? 1, g = o.gap ?? .3; if (c > 0) { S.spot({ pos: [COLX[1] + .30, 1.7, -HALLD - .5], dir: [.02, -.62, .8], inner: 16, outer: 44, col: '#ffb35c', i: 2.6 * c * clamp(g * 3), range: 5.2, pw: 1.4, size: .05, stip: .8, zone: [[COLX[1] - .8, -.1, -8.2], [COLX[1] + .8, RH, .1]] }); } }
  if (has('bath')) { bath(S, M.at(COLX[2], 0, 0), { sky: .4 * L.bath, ...(o.bathO || {}) }); roomLamp(S, COLX[2], 0, L.bath, { shadow: o.shadows }); }
  if (has('living')) { living(S, M.at(COLX[0], LOW, 0), { mess: u }); roomLamp(S, COLX[0], LOW, L.living, { dx: .8, shadow: o.shadows }); }
  if (has('kitchen')) { kitchen(S, M.at(COLX[1], LOW, 0), { mess: u }); roomLamp(S, COLX[1], LOW, L.kitchen, { z: -.9, shadow: o.shadows }); }
  if (has('entry')) { entry(S, M.at(COLX[2], LOW, 0), { mess: u }); roomLamp(S, COLX[2], LOW, L.entry, { shadow: o.shadows }); }
}

// ---------- people's homes: narrow gabled houses, one room per floor. houses: [{ x, y (ground offset), up: fn(S, m), low: fn(S, m), upL, lowL: room light 0..1, attic: light of the round attic window 0..1 }]
export const PITCH = 4.72, ATTIC = RH + .24 + .86; // centre height of the round attic window
export function row(S, houses, o = {}) { const amb = o.dim ?? 1;
  for (const H of houses) { const m = M.at(H.x, H.y ?? 0, 0), B = (x, y, z, hx, hy, hz, mat, q = m) => S.box(q.t(x, y, z), [hx, hy, hz], mat), t = .13, wx = W2 + .05 + t, top = RH + .24;
    for (const s of [-1, 1]) B(s * (wx - .01), (LOW - .3 + top) / 2, -1.657, t, (top - LOW + .3) / 2, 1.663, CUT); B(0, -.13, -1.657, wx, .07, 1.663, CUT); B(0, RH + .145, -1.657, wx, .095, 1.663, CUT); B(0, LOW - .18, -1.657, wx + .1, .12, 1.663, CUT);
    // gable: back wall = a square on its corner, two roof slabs, a round window
    const a = wx * Math.SQRT1_2, g = m.t(0, top, 0); S.noShadow(() => S.box(g.t(0, 0, -3.36).rz(45), [a, a, .03], { col: '#5d69a8', stip: .3 })); const L = wx * Math.SQRT2 + .34; for (const s of [-1, 1]) { const q = g.t(s * (wx / 2 + .02), wx / 2 + .06, -1.6).rz(-s * 45); S.box(q, [L / 2, .085, 1.78], { col: '#1a2358', stip: .3, rim: '#8fa4f0', rimI: .25 }); }
    const w = g.t(0, ATTIC - top, -3.29); S.cyl(w.rx(90), .43, .03, CERAM, .01); S.cyl(w.t(0, 0, .02).rx(90), .37, .02, { unlit: true, col: '#000000', emi: '#fff0d2', emiI: .16 + .95 * (H.attic ?? 0) }, .004); if ((H.attic ?? 0) > .02) { S.point({ pos: g.p([0, ATTIC - top, -2.6]), col: '#ffeccb', i: .7 * H.attic * (H.halo ?? 1), range: 3, size: .3, shadow: false, zone: [[H.x - 2.2, top + (H.y ?? 0), -3.4], [H.x + 2.2, top + 3 + (H.y ?? 0), .2]] }); }
    const bw = .013 * (H.bars ?? 1); if (bw > .0006) { S.box(w.t(0, 0, .05), [bw, .36, .01], CERAM); S.box(w.t(0, 0, .05), [.36, bw, .01], CERAM); }
    (H.up || ((S, m) => shell(S, m)))(S, m); (H.low || ((S, m) => shell(S, m)))(S, m.t(0, LOW, 0)); roomLamp(S, H.x, H.y ?? 0, H.upL ?? 0, { shadow: o.shadows }); roomLamp(S, H.x, LOW + (H.y ?? 0), H.lowL ?? 0, { shadow: o.shadows });
    // light that falls out of the open rooms onto the street
    for (const [k, y, z, r] of [[H.lowL ?? 0, LOW + .75, .95, 3.4], [H.upL ?? 0, LOW + 1.5, 2.1, 4.6]]) if (k > .02 && o.ground !== false) S.point({ pos: [H.x, y, z], col: '#ffdfae', i: 1.5 * k * amb, range: r, pw: 1.8, size: .3, stip: .5, shadow: false, zone: [[H.x - 6, LOW - 3, .02], [H.x + 6, LOW - .24, 9]] }); }
  if (o.ground !== false) S.box(M.at(0, LOW - 1.3 + (o.gy ?? 0), -1.5), [60, 1.0, 16], { col: '#39447f', stip: .3, amb: .55 });
}
