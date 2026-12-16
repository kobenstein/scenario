// Film 99 · c07 (3.25–4.10, B2): MONEY ISN'T THE ONLY ANSWER → WHO PAYS. One field: the club lamp → the club room in Viet Nam → its window
// → Tuyen's small house → her door: the volunteers → the quote → the house becomes one dot on Viet Nam → a dot becomes a lantern by a lit door
// → the family inside → a plate becomes THE A.I. ECONOMY disc → the disc becomes the company's sign → its window: the payroll sheet → the two
// lines become two pipes → pull back into the slice: the disc at K.ECON (seam c07 → c08).
// H1 '3.25' THE CLUB (3.25): evening, one round paper lantern (c06's hour ring lands on it), older people on low stools round a tea table, one
//    pours tea: THOUSANDS OF CLUBS · OLDER PEOPLE LOOK AFTER EACH OTHER (HELPAGE · WORLD BANK). The camera turns to the window: her house.
//                                                     carrier: PORTAL into the club's window →
// H2 '3.26' TUYEN (3.26–3.28): her small house at dusk, open like a doll's house; she sits alone at her table (indigo, white hair), one cup;
//    name card NGUYEN THI TUYEN · 78 · LIVING ALONE WITH PARKINSON'S (WORLD BANK, 2024); her door opens, three volunteers from her club come in:
//    BATHING (a towel) · THE HOUSE (a broom) · HER MEDICINE (a pill box); the quote “Like our family members.” (NGUYEN THI HIEN, HER DAUGHTER).
//                                                     carrier: PULL — the house shrinks into one dot of the map →
// H3 '3.29' THE CLUBS (3.29): the outline of Viet Nam (no flag), the clubs as cream dots, +12,000 CLUBS PLANNED BY 2035 spread as gold dots from her
//    dot (STATE PLAN, 1 AUG 2025 · HELPAGE).            carrier: circleMatch — one gold dot → the lantern by a lit door →
// H4 '3.30' THE DOOR (3.30): night lane, a lit doorway, the warmth inside; the disc-head helper waits outside with a box (it never goes in).
//                                                     carrier: PORTAL through the door →
// H5 '3.31' OUR OWN TIME (3.31–3.32): the hour ring closes round the family table (OUR OWN TIME); the grandmother tells a story; at the sink
//    a father washes, his adult son dries a plate.     carrier: circleMatch — the plate → the A.I. economy disc →
// J1 '4.01' WHO PAYS (4.01–4.05): the disc (cyan rim) is cut into slices: WHO PAYS? · OWNERS light up · their slices narrow and the gold
//    PENSIONS slice is cut out between them (at the seam angles) · IS THAT SOCIALISM? · the disc shrinks into the sign of a company building,
//    the owners stay in front of it: NO COMPANY CHANGES HANDS.   carrier: PORTAL into its lit window →
// J2 '4.06' THE PAYROLL (4.06–4.09): a payroll sheet: PENSION CONTRIBUTION · WORKERS, the second line types itself: PENSION CONTRIBUTION ·
//    MACHINES (gold) (WOW); the two lines become two pipes: the old one (full) pays TODAY'S RETIREES, the new one fills the NEW SHARE tank
//    slowly: FOR YEARS; two pay meters run at once: THE BILL COMES TWICE (SCHEMATIC, no amounts).
//                                                     carrier: PULL back into the gold slice →
// J3 '4.10' NO FREE SWITCH: the stamp lands on the disc and drops off; the frame ends on exactly c08's first picture: K.ground + the disc at
//    K.ECON (960, 500, r 260) with the gold slice a0 −π/2 … a1 −π/2 + .9 (econDisc slices, default colour).  out: crossfade (seam rule).
// REGELN §1.9: the helper only carries (and waits outside); people give the time. No flags, no logos, no red, no amounts on the payroll.
import { createCanvas } from '@napi-rs/canvas';
import * as K from '../lib/f99_kit.mjs';
import * as B from '../lib/f99_b2.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, caps, drift, prng, halo, lin, rad, T, stars,
  GOLD, CYAN, STEEL, NIGHT, SUN, VIOLET, PAPER, INK, AMBER, ROOM } = K;
const PI = Math.PI;
export const C07_LAMP = [960, 300, 70];               // c06's hour ring lands here (circleMatch target)
const SEAM = { a0: K.SEAM_WEDGE.a0, a1: K.SEAM_WEDGE.a1 };
const HAIR = ['#d9d5e8', '#b9b5cc', '#cfcbe0', '#a9a5bd'];
const WARM_RIM = mixHex(GOLD.lit, P.blue0, .3);

// ======================================================================= small things
function lantern(ctx, x, y, r, t, o = {}) {   // a round paper lantern on a cord (the hero light of the club and of the door)
  const on = o.on ?? 1, by = y + drift(t, r * .02, x * .01);
  ctx.strokeStyle = rgba(P.night0, .85); ctx.lineWidth = Math.max(1.5, r * .03); ctx.beginPath(); ctx.moveTo(x, by - r); ctx.lineTo(x, by - r * (o.cord ?? 6)); ctx.stroke();
  halo(ctx, x, by, r * (o.glow ?? 6), .5 * on, SUN.hot, SUN.core);
  ctx.fillStyle = rad(ctx, x - r * .25, by - r * .25, r * 1.25, [[0, mixHex(SUN.core, '#ffffff', .35)], [.45, SUN.hot], [.85, SUN.gold], [1, SUN.deep]]);
  ctx.beginPath(); ctx.arc(x, by, r, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(SUN.deep, .4); ctx.lineWidth = Math.max(1, r * .03);
  for (const k of [-.6, -.2, .2, .6]) { ctx.beginPath(); ctx.ellipse(x, by + r * k, r * Math.sqrt(1 - k * k), r * .09, 0, 0, PI); ctx.stroke(); }
  ctx.fillStyle = mixHex(NIGHT.a, GOLD.shade, .4); ctx.fillRect(x - r * .32, by - r * 1.04, r * .64, r * .14); ctx.fillRect(x - r * .26, by + r * .92, r * .52, r * .12);
}
function teapot(ctx, x, y, s, tilt, dir) {     // (x, y) = the grip in the hand; returns the spout tip
  ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1); ctx.rotate(tilt);
  const bx = s * 1.05, by = s * .25;
  ctx.strokeStyle = mixHex(PAPER.edge, GOLD.shade, .4); ctx.lineWidth = s * .16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(bx - s * .95, by, s * .42, PI * .55, PI * 1.45); ctx.stroke();
  ctx.strokeStyle = mixHex(PAPER.body, GOLD.base, .25); ctx.lineWidth = s * .2; ctx.beginPath(); ctx.moveTo(bx + s * .8, by + s * .1); ctx.quadraticCurveTo(bx + s * 1.3, by - s * .05, bx + s * 1.55, by - s * .5); ctx.stroke();
  ctx.fillStyle = rad(ctx, bx - s * .3, by - s * .35, s * 1.3, [[0, PAPER.lit], [.6, mixHex(PAPER.body, GOLD.base, .25)], [1, mixHex(PAPER.edge, NIGHT.b, .3)]]); ctx.beginPath(); ctx.ellipse(bx, by, s, s * .78, 0, 0, 7); ctx.fill();
  ctx.fillStyle = mixHex(PAPER.edge, GOLD.shade, .3); ctx.beginPath(); ctx.ellipse(bx, by - s * .72, s * .42, s * .14, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(bx, by - s * .86, s * .1, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(GOLD.lit, .5); ctx.fillRect(bx - s * .8, by - s * .05, s * 1.6, s * .07);
  ctx.restore();
  const tx = s * 2.6, ty = -s * .25, c = Math.cos(tilt), sn = Math.sin(tilt);
  return [x + dir * (tx * c - ty * sn), y + tx * sn + ty * c];
}
function teacup(ctx, x, y, s, t, steam = 0) {  // (x, y) = the cup's foot on the table
  ctx.fillStyle = lin(ctx, x - s, 0, x + s, 0, [[0, mixHex(PAPER.edge, NIGHT.b, .35)], [.6, PAPER.lit], [1, PAPER.body]]);
  ctx.beginPath(); ctx.moveTo(x - s, y - s * 1.1); ctx.lineTo(x + s, y - s * 1.1); ctx.quadraticCurveTo(x + s * .9, y, x, y); ctx.quadraticCurveTo(x - s * .9, y, x - s, y - s * 1.1); ctx.fill();
  ctx.fillStyle = mixHex(AMBER.shade, GOLD.deep, .4); ctx.beginPath(); ctx.ellipse(x, y - s * 1.1, s * .92, s * .22, 0, 0, 7); ctx.fill();
  for (let i = 0; i < 2 && steam > 0; i++) { const ph = (t * .45 + i * .5 + x * .001) % 1, sx = x + (i - .5) * s * .5; ctx.strokeStyle = rgba(P.cream, .2 * steam * Math.sin(PI * ph)); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx, y - s * 1.3 - ph * s * 2); ctx.bezierCurveTo(sx + s * .4, y - s * 1.8 - ph * s * 2, sx - s * .4, y - s * 2.3 - ph * s * 2, sx, y - s * 2.8 - ph * s * 2); ctx.stroke(); }
}
function stool(ctx, x, y, h, floor) {          // a low wooden stool under a seated figure (hip at x, y)
  ctx.fillStyle = mixHex(ROOM.wood, NIGHT.a, .25); ctx.fillRect(x - h * .1, y + h * .03, h * .025, floor - y - h * .03); ctx.fillRect(x + h * .07, y + h * .03, h * .025, floor - y - h * .03);
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h * .06, [[0, ROOM.woodLit], [1, ROOM.wood]]); ctx.beginPath(); ctx.roundRect(x - h * .13, y + h * .015, h * .26, h * .045, h * .01); ctx.fill();
}
function tableSide(ctx, x, y, w, floor, o = {}) {   // a table seen from the side: top at y, legs to the floor
  ctx.fillStyle = mixHex(ROOM.wood, NIGHT.a, .3); ctx.fillRect(x + 14, y + 10, 14, floor - y - 10); ctx.fillRect(x + w - 28, y + 10, 14, floor - y - 10);
  ctx.fillStyle = lin(ctx, 0, y, 0, y + 22, [[0, o.lit ?? ROOM.woodLit], [1, ROOM.wood]]); ctx.beginPath(); ctx.roundRect(x, y, w, 18, 4); ctx.fill();
  ctx.fillStyle = rgba(SUN.hot, .25); ctx.fillRect(x + 6, y, w - 12, 2);
}
// a medallion: a round vignette with an icon, a caps label under it and a hairline down to what it names
function medallion(ctx, x, y, r, u, label, icon, to, t) {
  if (u <= 0) return; const e = expoOut(clamp(u)), a = clamp(u * 3);
  ctx.save(); ctx.globalAlpha *= a;
  if (to) { ctx.strokeStyle = rgba(GOLD.lit, .45); ctx.lineWidth = 1.5; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.moveTo(x, y + r); ctx.lineTo(x + (to[0] - x) * e, y + r + (to[1] - y - r) * e); ctx.stroke(); ctx.setLineDash([]); }
  halo(ctx, x, y, r * 2, .3, GOLD.lit, GOLD.core);
  ctx.fillStyle = mixHex(NIGHT.a, P.night0, .3); ctx.beginPath(); ctx.arc(x, y, r * (.6 + .4 * e), 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.lit, .85); ctx.lineWidth = 3; ctx.stroke();
  ctx.save(); ctx.translate(x, y); ctx.scale(e, e); icon(ctx, r); ctx.restore();
  caps(ctx, label, x, y + r + 30, clamp(u * 1.5 - .3), { size: 19, col: P.cream, align: 'center', spacing: .2 });
  ctx.restore();
}
const iconTowel = (ctx, r) => { ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(-r * .55, -r * .35, r * 1.1, r * .72, r * .1); ctx.fill(); ctx.fillStyle = mixHex(PAPER.edge, NIGHT.b, .25); ctx.fillRect(-r * .55, r * .08, r * 1.1, r * .1); ctx.fillStyle = GOLD.lit; ctx.fillRect(-r * .55, -r * .2, r * 1.1, r * .07); ctx.fillRect(-r * .55, r * .22, r * 1.1, r * .05); };
const iconBroom = (ctx, r) => { ctx.save(); ctx.rotate(-.5); ctx.fillStyle = mixHex(ROOM.woodLit, GOLD.base, .4); ctx.fillRect(-r * .05, -r * .8, r * .1, r * .9); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.moveTo(-r * .12, r * .1); ctx.lineTo(r * .12, r * .1); ctx.lineTo(r * .32, r * .7); ctx.lineTo(-r * .32, r * .7); ctx.closePath(); ctx.fill(); ctx.strokeStyle = rgba(GOLD.shade, .8); ctx.lineWidth = 1.5; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * r * .04, r * .15); ctx.lineTo(i * r * .12, r * .68); ctx.stroke(); } ctx.restore(); };
const iconPills = (ctx, r) => { ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(-r * .62, -r * .3, r * 1.24, r * .6, r * .08); ctx.fill(); ctx.fillStyle = GOLD.lit; ctx.fillRect(-r * .62, -r * .3, r * 1.24, r * .14); ctx.strokeStyle = rgba(PAPER.ink2, .5); ctx.lineWidth = 1.5; for (let i = 1; i < 7; i++) { const x = -r * .62 + i * r * 1.24 / 7; ctx.beginPath(); ctx.moveTo(x, -r * .16); ctx.lineTo(x, r * .3); ctx.stroke(); } ctx.fillStyle = AMBER.base; for (let i = 0; i < 7; i += 2) { ctx.beginPath(); ctx.arc(-r * .62 + (i + .5) * r * 1.24 / 7, r * .08, r * .05, 0, 7); ctx.fill(); } };
// small things the volunteers hold (drawn at the hand)
function towelAt(ctx, x, y, s) { ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(x - s * .5, y - s * .1, s, s * .5, s * .08); ctx.fill(); ctx.fillStyle = GOLD.lit; ctx.fillRect(x - s * .5, y + s * .05, s, s * .06); ctx.fillStyle = rgba(PAPER.edge, .9); ctx.fillRect(x - s * .5, y + s * .3, s, s * .08); }
function broomAt(ctx, x, y, h, floor) { ctx.strokeStyle = mixHex(ROOM.woodLit, GOLD.base, .35); ctx.lineWidth = h * .018; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - h * .06, y - h * .32); ctx.lineTo(x + h * .04, floor - h * .1); ctx.stroke(); ctx.fillStyle = mixHex(GOLD.base, PAPER.edge, .3); ctx.beginPath(); ctx.moveTo(x + h * .02, floor - h * .11); ctx.lineTo(x + h * .07, floor - h * .11); ctx.lineTo(x + h * .13, floor); ctx.lineTo(x - h * .04, floor); ctx.closePath(); ctx.fill(); }
function pillsAt(ctx, x, y, s) { ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(x - s * .5, y - s * .16, s, s * .32, 3); ctx.fill(); ctx.fillStyle = GOLD.lit; ctx.fillRect(x - s * .5, y - s * .16, s, s * .08); ctx.fillStyle = rgba(PAPER.ink2, .5); for (let i = 1; i < 7; i++) ctx.fillRect(x - s * .5 + i * s / 7, y - s * .08, 1, s * .24); }

// ======================================================================= H1 · the club room (world = design space at z 1)
const CLUB = { win: [170, 232, 380, 330], floor: 790, table: [780, 688, 380] };
function clubRoom(ctx, t, inWin) {
  ctx.fillStyle = lin(ctx, 0, -300, 0, 800, [[0, mixHex(ROOM.wall, P.night0, .45)], [.55, mixHex(ROOM.wall, SUN.deep, .16)], [1, mixHex(ROOM.wallLit, SUN.deep, .26)]]); ctx.fillRect(-900, -700, 3720, 1500);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 960, 330, 900, [[0, rgba(SUN.hot, .2)], [.5, rgba(SUN.gold, .07)], [1, rgba(SUN.deep, 0)]]); ctx.fillRect(-900, -700, 3720, 1500); ctx.restore();
  ctx.fillStyle = mixHex(ROOM.wood, NIGHT.a, .45); ctx.fillRect(-900, 30, 3720, 26);   // the ceiling beam
  // the window (left): the lane at dusk and her house across it (= H2's first frame, drawn into the window)
  const [wx, wy, ww, wh] = CLUB.win;
  ctx.fillStyle = mixHex(ROOM.wood, NIGHT.a, .25); ctx.beginPath(); ctx.roundRect(wx - 16, wy - 16, ww + 32, wh + 32, 6); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); inWin(ctx); ctx.restore();
  for (const [x0, s] of [[wx - 16, -1], [wx + ww + 16, 1]]) { ctx.fillStyle = lin(ctx, x0, 0, x0 + s * 70, 0, [[0, mixHex(ROOM.woodLit, SUN.deep, .2)], [1, ROOM.wood]]); ctx.beginPath(); ctx.moveTo(x0, wy - 16); ctx.lineTo(x0 + s * 64, wy - 4); ctx.lineTo(x0 + s * 64, wy + wh + 4); ctx.lineTo(x0, wy + wh + 16); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = mixHex(ROOM.woodLit, SUN.deep, .2); ctx.fillRect(wx - 30, wy + wh + 14, ww + 60, 14);
  // a scroll on the right wall (paper, a gold circle: no writing) and a shelf with a thermos and two bowls
  ctx.fillStyle = mixHex(PAPER.body, SUN.deep, .25); ctx.fillRect(1800, 300, 110, 300); ctx.fillStyle = mixHex(ROOM.wood, NIGHT.a, .3); ctx.fillRect(1788, 292, 134, 12); ctx.fillRect(1788, 596, 134, 12);
  ctx.fillStyle = rgba(GOLD.base, .7); ctx.beginPath(); ctx.arc(1855, 400, 30, 0, 7); ctx.fill(); ctx.fillStyle = rgba(PAPER.ink2, .3); ctx.fillRect(1838, 460, 34, 80);
  ctx.fillStyle = mixHex(ROOM.wood, NIGHT.a, .2); ctx.fillRect(1440, 560, 220, 12);
  ctx.fillStyle = mixHex(STEEL.base, SUN.deep, .35); ctx.beginPath(); ctx.roundRect(1466, 470, 40, 90, 10); ctx.fill(); ctx.fillStyle = mixHex(PAPER.edge, SUN.deep, .3); ctx.beginPath(); ctx.ellipse(1556, 550, 30, 10, 0, 0, PI); ctx.fill(); ctx.beginPath(); ctx.ellipse(1626, 550, 30, 10, 0, 0, PI); ctx.fill();
  // a plant in a pot (left corner)
  ctx.fillStyle = mixHex(GOLD.shade, NIGHT.b, .45); ctx.beginPath(); ctx.roundRect(40, 700, 90, 90, 10); ctx.fill();
  ctx.fillStyle = mixHex(NIGHT.d, VIOLET.b, .25); for (let i = 0; i < 7; i++) { const q = -PI / 2 + (i - 3) * .28 + drift(t, .03, i); ctx.beginPath(); ctx.ellipse(85 + Math.cos(q) * 70, 690 + Math.sin(q) * 90, 16, 48, q + PI / 2, 0, 7); ctx.fill(); }
  // the floor and a woven mat
  ctx.fillStyle = lin(ctx, 0, CLUB.floor - 20, 0, 1100, [[0, mixHex(ROOM.wood, SUN.deep, .2)], [.35, mixHex(ROOM.wood, NIGHT.a, .45)], [1, P.night0]]); ctx.fillRect(-900, CLUB.floor - 20, 3720, 900);
  ctx.fillStyle = rgba(mixHex(GOLD.shade, VIOLET.b, .4), .55); ctx.beginPath(); ctx.ellipse(960, 818, 640, 46, 0, 0, 7); ctx.fill();
}
function clubPeople(ctx, t, pour) {
  const h0 = 300, fl = CLUB.floor, [tx, ty, tw] = CLUB.table;
  const seat = (x, y, dir, i, o = {}) => { stool(ctx, x, y, h0, fl); return B.seated(ctx, x, y, h0, t, { who: 'person', view: 'side', dir, floor: fl, hair: HAIR[i], bun: i % 2 === 0, rim: WARM_RIM, light: dir, back: .25, look: drift(t, .05, i * 2) + (o.look ?? .05), lean: o.lean ?? .03, armR: o.armR, armL: o.armL, cup: o.cup }); };
  seat(560, 652, 1, 0, { armR: [.5, 1.3], armL: [.35, 1.05] });
  seat(1360, 652, -1, 3, { armR: [.45, 1.2], armL: [.3, 1.0], look: .12 });
  // the pourer (left, inner): leans in, the pot in her right hand
  const lift = Math.sin(t * 1.25), hands = seat(706, 648, 1, 1, { lean: .13, armR: [.98 + .05 * lift, 1.48], armL: [.4, 1.1] });
  seat(1214, 650, -1, 2, { armR: [.75, 2.35], armL: [.35, 1.1], cup: 'R', look: .02 });
  // the table, the cups, the pour
  tableSide(ctx, tx, ty, tw, fl);
  const cx = 872; teacup(ctx, 1000, ty, 14, t, 1); teacup(ctx, 1070, ty, 14, t, 1); teacup(ctx, 930, ty, 13, t, .6);
  if (hands.R) {
    const tip = teapot(ctx, hands.R[0], hands.R[1], 22, .46 + .1 * Math.sin(t * 1.25 + .6), 1), pu = pour;
    if (pu > 0) { ctx.strokeStyle = rgba(mixHex(AMBER.base, GOLD.lit, .4), .85 * pu); ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(tip[0], tip[1]); ctx.quadraticCurveTo(tip[0] + 18, tip[1] + 8, cx, ty - 14); ctx.stroke(); }
  }
  teacup(ctx, cx, ty, 14, t, .8);
}

// ======================================================================= H2 · Tuyen's small house (world)
const TH = { x0: 560, x1: 1360, eave: 340, floor: 780, door: [1150, 470, 130, 310], table: [770, 606, 250], win: [640, 430, 130, 118] };
function tuyenHouse(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, -400, 0, 820, [[0, P.night0], [.5, mixHex(NIGHT.b, VIOLET.a, .5)], [.85, mixHex(VIOLET.b, SUN.deep, .3)], [1, mixHex(VIOLET.c, SUN.gold, .25)]]); ctx.fillRect(-1600, -900, 5120, 2000);
  stars(ctx, 31, 46, t, [-700, -300, 3320, 480], .55);
  // the neighbours: dark houses with pitched roofs, a few warm windows
  const r = prng(41);
  for (const [xa, xb] of [[-1300, 470], [1450, 3200]]) { let x = xa; while (x < xb) { const w = 230 + r() * 150, h = 260 + r() * 160, top = 800 - h;
    ctx.fillStyle = mixHex(NIGHT.a, VIOLET.a, .35 + r() * .1); ctx.fillRect(x, top, w, h + 40); ctx.beginPath(); ctx.moveTo(x - 20, top + 4); ctx.lineTo(x + w / 2, top - 90 - r() * 40); ctx.lineTo(x + w + 20, top + 4); ctx.closePath(); ctx.fill();
    if (r() < .75) { ctx.fillStyle = rgba(SUN.hot, .55 + .1 * Math.sin(t * .7 + x)); ctx.fillRect(x + w * .3, top + h * .3, 30, 36); }
    x += w + 40 + r() * 70; } }
  // the lane
  ctx.fillStyle = lin(ctx, 0, 790, 0, 1300, [[0, mixHex(NIGHT.c, VIOLET.a, .3)], [1, P.night0]]); ctx.fillRect(-1600, 790, 5120, 900);
  // her house: the back wall inside (dim, warm from her small lamp), the side walls, the floor, the roof
  const { x0, x1, eave, floor } = TH;
  ctx.fillStyle = lin(ctx, 0, eave, 0, floor, [[0, mixHex(ROOM.wall, P.night0, .35)], [1, mixHex(ROOM.wallLit, SUN.deep, .18)]]); ctx.fillRect(x0 + 30, eave, x1 - x0 - 60, floor - eave);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 990, 590, 420, [[0, rgba(SUN.hot, .2)], [1, rgba(SUN.hot, 0)]]); ctx.fillRect(x0 + 30, eave, x1 - x0 - 60, floor - eave); ctx.restore();
  // a small back window (the lane) and a framed photo
  const [bwx, bwy, bww, bwh] = TH.win; ctx.fillStyle = mixHex(ROOM.wood, NIGHT.a, .3); ctx.fillRect(bwx - 8, bwy - 8, bww + 16, bwh + 16); ctx.fillStyle = lin(ctx, 0, bwy, 0, bwy + bwh, [[0, mixHex(NIGHT.b, VIOLET.a, .5)], [1, mixHex(VIOLET.b, SUN.deep, .3)]]); ctx.fillRect(bwx, bwy, bww, bwh);
  ctx.fillStyle = mixHex(ROOM.wood, NIGHT.a, .3); ctx.fillRect(bwx + bww / 2 - 3, bwy, 6, bwh);
  ctx.fillStyle = rgba(GOLD.base, .8); ctx.fillRect(900, 452, 74, 58); ctx.fillStyle = mixHex(NIGHT.b, VIOLET.a, .4); ctx.fillRect(906, 458, 62, 46); ctx.fillStyle = rgba(P.ind2, .9); ctx.beginPath(); ctx.arc(925, 476, 7, 0, 7); ctx.arc(948, 478, 6, 0, 7); ctx.fill(); ctx.fillRect(917, 484, 16, 20); ctx.fillRect(941, 485, 14, 19);
  // the door (back wall, right): opens inward from o.open; outside: the lane at dusk
  const [dx, dy, dw, dh] = TH.door, op = clamp(o.open ?? 0);
  ctx.fillStyle = mixHex(ROOM.wood, NIGHT.a, .35); ctx.fillRect(dx - 10, dy - 10, dw + 20, dh + 10);
  ctx.fillStyle = lin(ctx, 0, dy, 0, dy + dh, [[0, mixHex(NIGHT.b, VIOLET.b, .5)], [1, mixHex(VIOLET.c, SUN.deep, .4)]]); ctx.fillRect(dx, dy, dw, dh);
  if (op > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, dx, 0, dx - 260, 0, [[0, rgba(VIOLET.c, .2 * op)], [1, rgba(VIOLET.c, 0)]]); ctx.beginPath(); ctx.moveTo(dx, dy + dh); ctx.lineTo(dx + dw * .2, dy + dh); ctx.lineTo(dx - 220, floor + 20); ctx.lineTo(dx - 300, floor + 20); ctx.closePath(); ctx.fill(); ctx.restore(); }
  const lw = dw * (1 - .82 * sineIO(op)); ctx.fillStyle = lin(ctx, dx, 0, dx + lw, 0, [[0, mixHex(ROOM.woodLit, SUN.deep, .3)], [1, mixHex(ROOM.wood, NIGHT.b, .3)]]); ctx.fillRect(dx + dw - lw, dy, lw, dh);
  ctx.fillStyle = rgba(GOLD.lit, .6); ctx.beginPath(); ctx.arc(dx + dw - lw + 14, dy + dh * .52, 4, 0, 7); ctx.fill();
  // the floor of the room
  ctx.fillStyle = lin(ctx, 0, floor, 0, floor + 30, [[0, mixHex(ROOM.woodLit, SUN.deep, .2)], [1, ROOM.wood]]); ctx.fillRect(x0, floor - 4, x1 - x0, 34);
  // side walls (cut open toward us) and the roof
  const plaster = mixHex(PAPER.edge, VIOLET.b, .55);
  ctx.fillStyle = plaster; ctx.fillRect(x0, eave - 6, 30, floor - eave + 36); ctx.fillRect(x1 - 30, eave - 6, 30, floor - eave + 36);
  ctx.fillStyle = mixHex(NIGHT.a, VIOLET.a, .45); ctx.beginPath(); ctx.moveTo(x0 - 50, eave + 6); ctx.lineTo(960, 168); ctx.lineTo(x1 + 50, eave + 6); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.shade, .45); ctx.lineWidth = 2; for (let k = 1; k < 6; k++) { const y = 168 + (eave + 6 - 168) * k / 6, hw = (x1 - x0 + 100) / 2 * k / 6; ctx.beginPath(); ctx.moveTo(960 - hw, y); ctx.lineTo(960 + hw, y); ctx.stroke(); }
  ctx.fillStyle = rgba(GOLD.lit, .35); ctx.fillRect(x0 - 50, eave + 4, x1 - x0 + 100, 4);
}

// ======================================================================= H3 · the outline of Viet Nam with the clubs (world = screen at z 1)
const VN = K.REGIONS.VIETNAM[0];
const MAPBOX = [560, 160, 400, 620];
const vnFit = (() => { let mnx = 1e9, mxx = -1e9, mny = 1e9, mxy = -1e9; for (const [lo, la] of VN) { mnx = Math.min(mnx, lo); mxx = Math.max(mxx, lo); mny = Math.min(mny, la); mxy = Math.max(mxy, la); }
  const [x, y, w, h] = MAPBOX, cl = Math.cos((mny + mxy) / 2 * PI / 180), sw = (mxx - mnx) * cl, sh = mxy - mny, k = Math.min(w / sw, h / sh), ox = x + (w - sw * k) / 2, oy = y + (h - sh * k) / 2;
  return ([lo, la]) => [ox + (lo - mnx) * cl * k, oy + (mxy - la) * k]; })();
const inVN = (lo, la) => { let c = false; for (let i = 0, j = VN.length - 1; i < VN.length; j = i++) { const [xi, yi] = VN[i], [xj, yj] = VN[j]; if ((yi > la) !== (yj > la) && lo < (xj - xi) * (la - yi) / (yj - yi) + xi) c = !c; } return c; };
const DOTS = (() => { const r = prng(707), old = [], nw = []; let g = 0; while ((old.length < 120 || nw.length < 160) && g++ < 40000) { const lo = 102.2 + r() * 7.2, la = 8.6 + r() * 14.6; if (!inVN(lo, la)) continue; const p = vnFit([lo, la]); if (r() < .45) { if (old.length < 120) old.push(p); } else if (nw.length < 160) nw.push(p); } return { old, nw }; })();
const ORIGIN = vnFit([105.6, 20.6]);
const NW_D = DOTS.nw.map(([x, y]) => Math.hypot(x - ORIGIN[0], y - ORIGIN[1])), NW_MAX = Math.max(...NW_D);
const HOT = (() => { let best = 0, bd = 1e9; DOTS.nw.forEach(([x, y], i) => { const d = Math.hypot(x - 858, y - 529); if (d < bd) { bd = d; best = i; } }); return best; })();

// ======================================================================= H4 · the lit door at night (world)
const DOOR4 = [868, 400, 224, 400];
const LANT4 = [1182, 352, 40];
function doorNight(ctx, t, inDoor) {
  ctx.fillStyle = lin(ctx, 0, -300, 0, 800, [[0, P.night0], [.7, NIGHT.b], [1, mixHex(NIGHT.c, VIOLET.a, .4)]]); ctx.fillRect(-1200, -800, 4320, 1800);
  stars(ctx, 53, 50, t, [-500, -250, 2920, 430], .55);
  const r = prng(57); ctx.fillStyle = mixHex(NIGHT.a, VIOLET.a, .3);
  for (const x of [-520, -150, 1560, 1900]) { const h = 420 + r() * 120; ctx.fillRect(x, 800 - h, 330, h + 40); if (r() < .6) { ctx.fillStyle = rgba(SUN.hot, .4); ctx.fillRect(x + 120, 800 - h + 90, 28, 34); ctx.fillStyle = mixHex(NIGHT.a, VIOLET.a, .3); } }
  // the house front (plaster, night-shaded) and its roof edge
  ctx.fillStyle = lin(ctx, 480, 0, 1440, 0, [[0, mixHex(NIGHT.c, VIOLET.a, .4)], [.5, mixHex(NIGHT.d, VIOLET.b, .35)], [1, mixHex(NIGHT.c, VIOLET.a, .4)]]); ctx.fillRect(470, 230, 980, 600);
  ctx.fillStyle = mixHex(NIGHT.a, VIOLET.a, .2); ctx.fillRect(430, 196, 1060, 46); ctx.strokeStyle = rgba(GOLD.shade, .35); ctx.lineWidth = 2; for (let x = 440; x < 1490; x += 26) { ctx.beginPath(); ctx.moveTo(x, 198); ctx.lineTo(x, 240); ctx.stroke(); }
  // a small shuttered window left of the door, a plant right
  ctx.fillStyle = mixHex(NIGHT.a, P.night0, .3); ctx.fillRect(560, 430, 160, 150); ctx.fillStyle = rgba(SUN.hot, .22); ctx.fillRect(570, 440, 140, 130); ctx.fillStyle = mixHex(ROOM.wood, NIGHT.a, .4); for (let i = 0; i < 6; i++) ctx.fillRect(570, 446 + i * 22, 140, 9);
  // the lane
  ctx.fillStyle = lin(ctx, 0, 800, 0, 1300, [[0, mixHex(NIGHT.c, VIOLET.a, .3)], [1, P.night0]]); ctx.fillRect(-1200, 800, 4320, 900);
  // the doorway: the warm room (H5) lives in it
  const [dx, dy, dw, dh] = DOOR4;
  ctx.save(); ctx.beginPath(); ctx.rect(dx, dy, dw, dh); ctx.clip(); inDoor(ctx); ctx.restore();
  ctx.fillStyle = mixHex(ROOM.wood, NIGHT.a, .35); ctx.fillRect(dx - 16, dy - 16, dw + 32, 16); ctx.fillRect(dx - 16, dy, 16, dh); ctx.fillRect(dx + dw, dy, 16, dh);
  ctx.fillStyle = lin(ctx, dx + dw + 16, 0, dx + dw + 60, 0, [[0, mixHex(ROOM.wood, NIGHT.b, .4)], [1, mixHex(ROOM.wood, NIGHT.a, .6)]]); ctx.beginPath(); ctx.moveTo(dx + dw + 16, dy); ctx.lineTo(dx + dw + 58, dy + 22); ctx.lineTo(dx + dw + 58, dy + dh + 8); ctx.lineTo(dx + dw + 16, dy + dh); ctx.closePath(); ctx.fill();   // the door leaf, open outward
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = lin(ctx, 0, dy + dh, 0, dy + dh + 170, [[0, rgba(SUN.hot, .32)], [1, rgba(SUN.hot, 0)]]); ctx.beginPath(); ctx.moveTo(dx, dy + dh); ctx.lineTo(dx + dw, dy + dh); ctx.lineTo(dx + dw + 190, dy + dh + 170); ctx.lineTo(dx - 190, dy + dh + 170); ctx.closePath(); ctx.fill(); ctx.restore();
  halo(ctx, dx + dw / 2, dy + dh * .55, 460, .32, SUN.hot, SUN.core);
  ctx.fillStyle = mixHex(PAPER.edge, NIGHT.c, .55); ctx.fillRect(dx - 30, dy + dh, dw + 60, 12);   // the step
  ctx.fillStyle = mixHex(GOLD.shade, NIGHT.b, .5); ctx.beginPath(); ctx.roundRect(1290, 720, 76, 80, 8); ctx.fill(); ctx.fillStyle = mixHex(NIGHT.d, VIOLET.b, .3); for (let i = 0; i < 6; i++) { const q = -PI / 2 + (i - 2.5) * .3 + drift(t, .03, i); ctx.beginPath(); ctx.ellipse(1328 + Math.cos(q) * 56, 712 + Math.sin(q) * 70, 13, 38, q + PI / 2, 0, 7); ctx.fill(); }
  lantern(ctx, ...LANT4, t, { cord: 4, glow: 5 });
}

// ======================================================================= H5 · the family room (world)
const FAM = { table: [290, 612, 560], lamp: [570, 262, 32], floor: 800, ring: [585, 508, 318], sink: [1180, 560, 640] };
// the son's pose is fixed, so the plate in his hands is a constant (computed once on a scratch canvas: the carrier needs it before the draw)
const SON = { x: 1640, h: 352, o: { view: 'side', dir: -1, armR: [1.05, 2.05], armL: [.95, 1.95], hair: '#0d1236', rim: WARM_RIM, light: -1, back: .3, look: .04 } };
const PLATE = (() => { const hs = K.person(createCanvas(8, 8).getContext('2d'), SON.x, FAM.floor, SON.h, SON.o) || {}; return hs.R && hs.L ? [(hs.R[0] + hs.L[0]) / 2 - 18, (hs.R[1] + hs.L[1]) / 2 - 22] : [1560, 520]; })();
function kitchen(ctx, t) {
  ctx.fillStyle = lin(ctx, 0, -300, 0, 820, [[0, mixHex(ROOM.wall, P.night0, .4)], [.6, mixHex(ROOM.wall, GOLD.shade, .22)], [1, mixHex(ROOM.wallLit, GOLD.shade, .3)]]); ctx.fillRect(-900, -700, 3720, 1500);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 570, 300, 820, [[0, rgba(SUN.hot, .22)], [.6, rgba(SUN.gold, .05)], [1, rgba(SUN.deep, 0)]]); ctx.fillRect(-900, -700, 3720, 1500); ctx.restore();
  // the window over the sink (night, two stars) + a shelf of plates
  ctx.fillStyle = mixHex(ROOM.wood, NIGHT.a, .3); ctx.fillRect(1290, 196, 400, 250); ctx.fillStyle = lin(ctx, 0, 210, 0, 430, [[0, P.night0], [1, mixHex(NIGHT.b, VIOLET.a, .4)]]); ctx.fillRect(1304, 210, 372, 222);
  stars(ctx, 61, 8, t, [1304, 210, 372, 150], .7); ctx.fillStyle = mixHex(ROOM.wood, NIGHT.a, .3); ctx.fillRect(1486, 210, 8, 222);
  ctx.fillStyle = mixHex(ROOM.wood, NIGHT.a, .2); ctx.fillRect(1730, 300, 190, 12); for (let i = 0; i < 4; i++) { ctx.fillStyle = mixHex(PAPER.lit, SUN.deep, .2); ctx.beginPath(); ctx.ellipse(1752 + i * 44, 272, 9, 28, 0, 0, 7); ctx.fill(); }
  // the floor
  ctx.fillStyle = lin(ctx, 0, FAM.floor - 16, 0, 1100, [[0, mixHex(ROOM.wood, GOLD.shade, .25)], [.35, mixHex(ROOM.wood, NIGHT.a, .45)], [1, P.night0]]); ctx.fillRect(-900, FAM.floor - 16, 3720, 900);
  // the counter with the sink
  const [sx, sy, sw] = FAM.sink;
  ctx.fillStyle = lin(ctx, 0, sy, 0, FAM.floor, [[0, mixHex(ROOM.woodLit, NIGHT.c, .35)], [1, mixHex(ROOM.wood, NIGHT.a, .4)]]); ctx.fillRect(sx, sy + 16, sw, FAM.floor - sy - 16);
  ctx.strokeStyle = rgba(P.night0, .45); ctx.lineWidth = 2; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(sx + sw * i / 4, sy + 40); ctx.lineTo(sx + sw * i / 4, FAM.floor - 10); ctx.stroke(); }
  ctx.fillStyle = mixHex(PAPER.edge, SUN.deep, .3); ctx.fillRect(sx - 10, sy, sw + 20, 18);
  ctx.fillStyle = mixHex(STEEL.shade, NIGHT.b, .3); ctx.fillRect(1330, sy - 2, 250, 10);   // the basin's rim
  ctx.strokeStyle = mixHex(STEEL.lit, SUN.deep, .2); ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1455, sy); ctx.lineTo(1455, sy - 70); ctx.quadraticCurveTo(1455, sy - 92, 1430, sy - 92); ctx.stroke();   // the tap
  // the hanging lamp over the table (a second, smaller paper lantern: the same family of lights)
  lantern(ctx, ...FAM.lamp, t, { cord: 7, glow: 7 });
}
function famPeople(ctx, t) {
  const [tx, ty, tw] = FAM.table, fl = FAM.floor;
  // grandmother (left end of the table) tells a story: her right hand draws it in the air
  const g = Math.sin(t * 1.5), g2 = Math.sin(t * 1.5 + 1.1);
  B.seated(ctx, 392, 618, 300, t, { who: 'person', view: 'side', dir: 1, floor: fl, hair: HAIR[0], bun: true, rim: WARM_RIM, light: 1, back: .25, look: .14 + .04 * g2, lean: .05, armR: [.95 + .14 * g, 2.25 + .25 * g2], armL: [.55, 1.45] });
  // a grandchild listens at the other end
  B.seated(ctx, 812, 646, 220, t, { who: 'person', view: 'side', dir: -1, floor: fl, hair: '#0d1236', rim: WARM_RIM, light: -1, back: .25, look: .22 + drift(t, .04, 3), lean: .07, armR: [.75, 1.7], armL: [.6, 1.5] });
  tableSide(ctx, tx, ty, tw, fl);
  ctx.fillStyle = mixHex(PAPER.lit, SUN.deep, .2); for (const [x, s] of [[520, 40], [640, 34]]) { ctx.beginPath(); ctx.ellipse(x, ty - 2, s, s * .22, 0, 0, 7); ctx.fill(); }
  teacup(ctx, 470, ty, 12, t, .7); teacup(ctx, 720, ty, 11, t, .5);
  // at the sink: the father washes (seen from behind), his adult son dries a plate beside him
  const wash = Math.sin(t * 2.4);
  K.person(ctx, 1400, fl, 340, { view: 'back', armR: [.38 + .06 * wash, .75], armL: [-.38 - .06 * wash, -.75], hair: '#2a2f55', rim: WARM_RIM, light: -1, back: .3, look: -.1 });
  K.person(ctx, SON.x, fl, SON.h, { ...SON.o, look: .04 + drift(t, .03, 9) });
  // the basin's front over the father's hands, water glints
  ctx.fillStyle = mixHex(PAPER.edge, SUN.deep, .3); ctx.fillRect(FAM.sink[0] - 10, FAM.sink[1], FAM.sink[2] + 20, 18);
  for (let i = 0; i < 4; i++) { const ph = (t * .9 + i * .25) % 1; ctx.fillStyle = rgba(P.cream, .5 * Math.sin(PI * ph)); ctx.beginPath(); ctx.arc(1370 + i * 34 + ph * 10, FAM.sink[1] - 6 - ph * 10, 3, 0, 7); ctx.fill(); }
  // the plate in the son's hands (it turns as he dries it)
  { const [px, py] = PLATE;
    ctx.fillStyle = rad(ctx, px - 12, py - 12, 60, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.arc(px, py, 44, 0, 7); ctx.fill();
    ctx.strokeStyle = rgba(GOLD.base, .7); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(px, py, 34, 0, 7); ctx.stroke();
    const q = t * 1.6; ctx.fillStyle = rgba(PAPER.edge, .95); ctx.beginPath(); ctx.moveTo(px + Math.cos(q) * 44, py + Math.sin(q) * 44); ctx.lineTo(px + Math.cos(q + .9) * 44, py + Math.sin(q + .9) * 44); ctx.lineTo(px + 20, py + 56); ctx.lineTo(px - 6, py + 54); ctx.closePath(); ctx.fill(); }
}

// ======================================================================= J1 · the company building (world, slides up as one group)
const BLD = { x: 650, w: 620, top: 196, base: 840, win: [760, 540, 400, 225], sign: [740, 214, 440, 96], emblem: [960, 262, 44] };
function building(ctx, t, inWin) {
  const { x, w, top, base } = BLD;
  ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, mixHex(NIGHT.d, STEEL.shade, .25)], [.6, mixHex(NIGHT.edge, STEEL.shade, .3)], [1, mixHex(NIGHT.c, STEEL.deep, .4)]]); ctx.fillRect(x, top, w, base - top);
  ctx.fillStyle = rgba(CYAN.body, .35); ctx.fillRect(x + w - 3, top, 3, base - top);
  const [sx, sy, sw, sh] = BLD.sign; ctx.fillStyle = mixHex(NIGHT.a, P.night0, .3); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, 10); ctx.fill(); ctx.strokeStyle = rgba(CYAN.body, .5); ctx.lineWidth = 2; ctx.stroke();
  for (let r0 = 0; r0 < 3; r0++) for (let c = 0; c < 6; c++) { const wx = x + 50 + c * 92, wy = 340 + r0 * 62, lit = (r0 * 7 + c * 3) % 5; ctx.fillStyle = lit < 2 ? rgba(CYAN.body, .25 + .1 * Math.sin(t * .8 + c + r0)) : lit === 2 ? rgba(SUN.hot, .35) : rgba(P.night0, .6); ctx.fillRect(wx, wy, 64, 40); }
  const [wx, wy, ww, wh] = BLD.win; ctx.fillStyle = mixHex(NIGHT.a, P.night0, .4); ctx.fillRect(wx - 12, wy - 12, ww + 24, wh + 24);
  ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); inWin(ctx); ctx.restore();
  ctx.fillStyle = mixHex(STEEL.shade, NIGHT.b, .4); ctx.fillRect(wx + ww / 2 - 3, wy, 6, wh);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, wy + wh, 0, base + 60, [[0, rgba(P.cream, .12)], [1, rgba(P.cream, 0)]]); ctx.fillRect(wx - 60, wy + wh, ww + 120, base + 60 - wy - wh); ctx.restore();
  ctx.fillStyle = mixHex(NIGHT.c, STEEL.shade, .3); ctx.fillRect(x - 400, base, w + 800, 14);   // the pavement edge
}

// ======================================================================= J2 · the payroll sheet, the pipes, the tank, the retirees (screen)
const SHW = 1040, SHH = 580;
const LINE1 = 'PENSION CONTRIBUTION · WORKERS', LINE2 = 'PENSION CONTRIBUTION · MACHINES';
function sheet(ctx, t, cx, cy, s, o) {   // the payroll sheet, local 1040 × 580; o { typed 0..1, glow2, mark1, both, caret }
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); ctx.translate(-SHW / 2, -SHH / 2); ctx.rotate(drift(t, .003, 4));
  ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(12, 16, SHW, SHH);
  ctx.fillStyle = lin(ctx, 0, 0, SHW, SHH, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(0, 0, SHW, SHH, 8); ctx.fill();
  caps(ctx, 'PAYROLL', 60, 76, 1, { size: 28, col: PAPER.ink2, spacing: .3 }); ctx.fillStyle = rgba(PAPER.ink2, .35); ctx.fillRect(60, 104, SHW - 120, 2);
  for (let i = 0; i < 3; i++) { ctx.fillStyle = rgba(PAPER.ink2, .22); ctx.beginPath(); ctx.roundRect(60, 142 + i * 52, 300 + (i * 70) % 120, 14, 7); ctx.fill(); ctx.beginPath(); ctx.roundRect(840, 142 + i * 52, 140, 14, 7); ctx.fill(); }
  ctx.fillStyle = rgba(PAPER.ink2, .35); ctx.fillRect(60, 300, SHW - 120, 2);
  // line 1: the workers' contribution (today)
  const m1 = clamp(o.mark1 ?? 0); if (m1 > 0) { ctx.fillStyle = rgba(STEEL.lit, .3 * m1); ctx.fillRect(108, 330, 760 * sineIO(m1), 46); }
  K.figGlyph(ctx, 78, 372, 40, PAPER.ink2);
  T(ctx, LINE1, 120, 364, { size: 34, weight: 600, col: PAPER.ink, spacing: .06 });
  ctx.fillStyle = rgba(PAPER.ink2, .3); ctx.beginPath(); ctx.roundRect(880, 346, 100, 16, 8); ctx.fill();
  // line 2: the machines' contribution types itself (gold)
  const ty = clamp(o.typed ?? 0), n = Math.round(LINE2.length * ty), sub = LINE2.slice(0, n), tw = K.measure(sub, 34, false) * 1.06 + (n ? 8 : 0);
  if (ty > 0) {
    const g = clamp(o.glow2 ?? 0); if (g > 0) halo(ctx, 120 + tw / 2, 440, 560, .75 * g, GOLD.lit, GOLD.core);
    ctx.fillStyle = rgba(mixHex(GOLD.lit, GOLD.core, .6 * g), .55 + .35 * g); ctx.beginPath(); ctx.roundRect(108, 416, tw + 14, 50, 6); ctx.fill();
    if (g > 0) { ctx.strokeStyle = rgba(GOLD.core, .9 * g); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(104 - 6 * g, 412 - 6 * g, tw + 22 + 12 * g, 58 + 12 * g, 8); ctx.stroke(); }
    ctx.fillStyle = mixHex(NIGHT.a, CYAN.deep, .4); ctx.beginPath(); ctx.arc(78, 440, 17, 0, 7); ctx.fill(); ctx.strokeStyle = CYAN.body; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(78, 440, 12, 0, 7); ctx.stroke();
    T(ctx, sub, 120, 452, { size: 34, weight: 600, col: mixHex(GOLD.deep, PAPER.ink, .25), spacing: .06 });
    if (ty < 1 || (o.caret ?? 0) > 0) { if (Math.floor(t * 4) % 2 === 0 || ty < 1) { ctx.fillStyle = GOLD.deep; ctx.fillRect(122 + tw, 420, 4, 40); } }
    if (ty >= 1) { const k = clamp(o.amt ?? 1); ctx.fillStyle = rgba(GOLD.base, .7 * k); ctx.beginPath(); ctx.roundRect(880, 434, 100 * k, 16, 8); ctx.fill(); }
  }
  // the bracket: the same way (both lines)
  const bo = clamp(o.both ?? 0); if (bo > 0) { ctx.strokeStyle = rgba(GOLD.base, .9); ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(44, 350); ctx.lineTo(30, 350); ctx.lineTo(30, 350 + 90 * sineIO(bo)); ctx.lineTo(44, 350 + 90 * sineIO(bo)); ctx.stroke(); }
  ctx.restore();
}
const PIPE_OLD = (a, b) => [[a[0], a[1]], [1050, a[1]], [1150, a[1]], [1200, 300], [1290, 300], [1700, 300]];
const PIPE_NEW = (a, b) => [[a[0], a[1]], [1020, a[1]], [1120, a[1]], [1160, 648], [1250, 648], [1446, 648]];
function pipePath(ctx, pts) { ctx.beginPath(); ctx.moveTo(...pts[0]); ctx.lineTo(...pts[1]); ctx.bezierCurveTo(...pts[2], ...pts[3], ...pts[4]); ctx.lineTo(...pts[5]); }
function pipeLen(pts) { let L = 0, prev = pts[0]; const pt = (u) => { const [p0, p1, p2, p3] = [pts[1], pts[2], pts[3], pts[4]], v = 1 - u; return [v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0], v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]]; };
  const seq = [pts[0], pts[1]]; for (let i = 1; i <= 24; i++) seq.push(pt(i / 24)); seq.push(pts[5]); for (const p of seq.slice(1)) { L += Math.hypot(p[0] - prev[0], p[1] - prev[1]); prev = p; } return { L, seq }; }
function drawPipe(ctx, pts, u, t, o) {   // u 0..1: grows from the sheet; o { w, col, flow (dash colour), speed, full }
  if (u <= 0) return; const { L } = pipeLen(pts);
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.setLineDash([L * u, L * 2]);
  ctx.strokeStyle = rgba(P.night0, .6); ctx.lineWidth = o.w + 8; pipePath(ctx, pts); ctx.stroke();
  ctx.strokeStyle = o.col; ctx.lineWidth = o.w; pipePath(ctx, pts); ctx.stroke();
  ctx.strokeStyle = rgba(P.night0, .55); ctx.lineWidth = o.w * .5; pipePath(ctx, pts); ctx.stroke();
  ctx.restore();
  if (u >= .98 && (o.full ?? 1) > 0) { ctx.save(); ctx.lineCap = 'round'; ctx.setLineDash([o.dash ?? 14, o.gap ?? 22]); ctx.lineDashOffset = -t * (o.speed ?? 120); ctx.strokeStyle = rgba(o.flow, .9 * (o.full ?? 1)); ctx.lineWidth = o.w * .36; pipePath(ctx, pts); ctx.stroke(); ctx.restore(); }
}
function tank(ctx, x, y, w, h, t, fill, u) {   // the NEW SHARE tank (x, y top left); fill 0..1
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(0, (1 - expoOut(clamp(u))) * 40);
  ctx.fillStyle = rgba(NIGHT.a, .85); ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.fill();
  const f = clamp(fill); if (f > 0) { const fh = (h - 16) * f, wave = 4 * Math.sin(t * 2.2); ctx.save(); ctx.beginPath(); ctx.roundRect(x + 8, y + 8, w - 16, h - 16, 12); ctx.clip();
    ctx.fillStyle = lin(ctx, 0, y + h - fh, 0, y + h, [[0, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.moveTo(x, y + h - 8 - fh + wave); for (let i = 0; i <= 10; i++) ctx.lineTo(x + w * i / 10, y + h - 8 - fh + wave * Math.sin(i * .9 + t * 2)); ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.stroke();
  ctx.strokeStyle = rgba(GOLD.lit, .35); ctx.lineWidth = 2; for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x + w - 26, y + h * k / 4); ctx.lineTo(x + w - 8, y + h * k / 4); ctx.stroke(); }
  ctx.restore();
}

// ======================================================================= the shots
export default async function c07(Tm, R) {
  const memo = new Map(), Wd = (ph, row, nth = 0) => { const k = ph + '|' + row + '|' + nth; if (!memo.has(k)) memo.set(k, Tm.G(ph, nth, R[row] - .25)); return memo.get(k); };
  const r325 = R['3.25'], r326 = R['3.26'], r327 = R['3.27'], r328 = R['3.28'], r329 = R['3.29'], r330 = R['3.30'], r331 = R['3.31'], r332 = R['3.32'];
  const r401 = R['4.01'], r402 = R['4.02'], r403 = R['4.03'], r404 = R['4.04'], r405 = R['4.05'], r406 = R['4.06'], r407 = R['4.07'], r408 = R['4.08'], r409 = R['4.09'], r410 = R['4.10'], r411 = R['4.11'];
  const w = {
    thousands: Wd('thousands', '3.25'), older: Wd('older people', '3.25'),
    nguyen: Wd('Nguyen', '3.26'), alone: Wd('alone', '3.26'),
    vol: Wd('Volunteers', '3.27'), bathe: Wd('bathe', '3.27'), house: Wd('house', '3.27'), med: Wd('medicine', '3.27'),
    like: Wd('like our', '3.28'), our: Wd('our family', '3.28'), family: Wd('family', '3.28'), members: Wd('members', '3.28'),
    twelve: Wd('twelve', '3.29'), clubs2: Wd('clubs by', '3.29'),
    asks: Wd('asks', '3.31'), own: Wd('own time', '3.31'),
    sons: Wd('sons', '3.32'), daughters: Wd('daughters', '3.32'),
    who: Wd('who pays', '4.01'), owners: Wd('owners', '4.02'),
    slice: Wd('slice', '4.03'), smaller: Wd('smaller', '4.03'), social: Wd('socialism', '4.04'),
    company: Wd('company', '4.05'), hands: Wd('hands', '4.05'),
    pay: Wd('pay in', '4.06'), machines: Wd('machines', '4.06'), already: Wd('already', '4.06'), worker: Wd('worker', '4.06'),
    tension: Wd('tension', '4.07'), years: Wd('years', '4.08'), fills: Wd('fills', '4.08'),
    window: Wd('window', '4.09'), bill: Wd('bill', '4.09'),
    no: Wd('no free', '4.10'), free: Wd('free', '4.10'),
  };

  // ------------------------------------------------------------- H1 THE CLUB (3.25)
  const camH1 = B.camKeys([{ t: 0, z: 1, cx: 960, cy: 540 }, { t: r325 + 1.35, z: 1.1, cx: 960, cy: 600, d: 3.0 }, { t: r326 - 1.05, z: 1.2, cx: 430, cy: 430, d: 1.5 }]);   // the push starts only after the caption has gone (the lantern sweeps through its place)
  const winH1 = (t) => B.camRect(camH1(t), ...CLUB.win);
  const inClubWin = (ctx, t) => { const [wx, wy, ww, wh] = CLUB.win, k = Math.max(ww / W, wh / H); ctx.save(); ctx.translate(wx + ww / 2 - W / 2 * k, wy + wh / 2 - H / 2 * k); ctx.scale(k, k); drawH2(ctx, t); ctx.restore(); };
  function drawH1(ctx, t) {
    ctx.save(); B.camApply(ctx, camH1(t));
    clubRoom(ctx, t, (c) => inClubWin(c, t));
    lantern(ctx, ...C07_LAMP, t, { cord: 5 });
    clubPeople(ctx, t, span(t, r325 + .6, r325 + 1.1));
    ctx.restore();
    // the caption holds still while it is read; once the push to the window starts it rides with the room (the lantern keeps its distance)
    const out = r326 - .75, tp = r326 - 1.5, c0 = camH1(tp), aw = [c0.cx + (1120 - 960) / c0.z, c0.cy + (238 - 540) / c0.z];
    const p0 = B.camPt(c0, ...aw), p1 = B.camPt(camH1(Math.max(t, tp)), ...aw), dx = p1[0] - p0[0], dy = p1[1] - p0[1];
    B.capsIn(ctx, 'THOUSANDS OF CLUBS', 1120 + dx, 238 + dy, t, w.thousands - .05, out, { size: 30, col: GOLD.lit, align: 'left', spacing: .24 });
    B.capsIn(ctx, 'OLDER PEOPLE LOOK AFTER EACH OTHER', 1122 + dx, 280 + dy, t, w.older, out, { size: 22, align: 'left', spacing: .2 });
    K.source(ctx, 'HELPAGE · WORLD BANK', span(t, w.thousands, w.thousands + .5) * (1 - span(t, out - .3, out)));
  }
  const H1 = { id: '3.25', out: { k: 'portal', win: (t) => winH1(t), lead: .6, dur: 1.3 }, draw: (ctx, t) => drawH1(ctx, t) };

  // ------------------------------------------------------------- H2 TUYEN (3.26–3.28)
  const camH2 = B.camKeys([{ t: 0, z: .82, cx: 960, cy: 480 }, { t: r326 + .55, z: 1.5, cx: 890, cy: 590, d: 3.6 }, { t: w.vol + .15, z: 1.42, cx: 990, cy: 575, d: 1.8 }, { t: r328 + .15, z: .92, cx: 1000, cy: 500, d: 2.2 }]);
  const VOL = [
    { x: 1010, y: 780, h: 285, t0: w.vol + .25, t1: w.vol + 1.6, mx: 1010, item: 'towel', lab: 'BATHING', at: w.bathe, icon: iconTowel, hair: HAIR[1] },
    { x: 1146, y: 780, h: 280, t0: w.vol + .65, t1: w.vol + 1.75, mx: 1200, item: 'broom', lab: 'THE HOUSE', at: w.house, icon: iconBroom, hair: '#2a2f55' },
    { x: 868, y: 800, h: 298, t0: w.vol + 1.05, t1: w.vol + 3.1, mx: 806, item: 'pills', lab: 'HER MEDICINE', at: w.med, icon: iconPills, hair: HAIR[3] },
  ];
  function drawH2(ctx, t) {
    const c = camH2(t);
    ctx.save(); B.camApply(ctx, c);
    tuyenHouse(ctx, t, { open: span(t, w.vol - .2, w.vol + .6) });
    // her small lamp, her chair, her table, one cup, the cane
    const [tx, ty, tw] = TH.table, fl = TH.floor;
    halo(ctx, 990, 590, 180, .55, SUN.hot, SUN.core);
    ctx.fillStyle = mixHex(ROOM.wood, NIGHT.a, .3); ctx.fillRect(668, 520, 12, 260); ctx.fillRect(668, 640, 84, 12); ctx.fillRect(740, 650, 10, 130);
    B.seated(ctx, 720, 642, 290, t, { who: 'person', view: 'side', dir: 1, floor: fl, hair: HAIR[0], bun: true, rim: WARM_RIM, light: 1, back: .2, look: .02 + drift(t, .04, 7) + .1 * span(t, w.vol, w.vol + 1), lean: .07, armR: [1.0, 1.62], armL: [.35, 1.0] });
    tableSide(ctx, tx, ty, tw, fl, { lit: mixHex(ROOM.woodLit, SUN.hot, .15) });
    ctx.fillStyle = mixHex(GOLD.shade, NIGHT.b, .4); ctx.fillRect(983, ty - 40, 14, 40); ctx.fillStyle = rad(ctx, 990, ty - 50, 18, [[0, SUN.core], [1, SUN.gold]]); ctx.beginPath(); ctx.arc(990, ty - 50, 15, 0, 7); ctx.fill();
    teacup(ctx, 905, ty, 12, t, .6);
    ctx.strokeStyle = mixHex(ROOM.woodLit, NIGHT.b, .3); ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(770, ty - 60); ctx.lineTo(752, fl - 4); ctx.stroke();
    // the volunteers come in through her door, one after another
    const items = [];
    for (const v of VOL) {
      const p = span(t, v.t0, v.t1); if (t < v.t0 - .05) continue;
      const x = lerp(1215, v.x, sineIO(p)), walking = p > 0 && p < 1, a = clamp((t - v.t0) / .3);
      const hands = K.person(ctx, x, v.y, v.h, { long: true, dir: -1, view: walking ? undefined : 'side', walk: walking ? (1215 - x) * .045 : undefined, hair: v.hair, bun: v.item !== 'broom', rim: WARM_RIM, light: -1, back: .25, look: walking ? 0 : .04 + drift(t, .03, v.x), armR: walking ? undefined : v.item === 'broom' ? [.25, .4] : [.85, 2.05], armL: walking ? undefined : [.25, .6] });
      if (a < 1) { /* stepping in from the dark doorway */ }
      const hR = hands && hands.R ? hands.R : [x - 20, v.y - v.h * .5];
      if (v.item === 'towel') { towelAt(ctx, hR[0] - 6, hR[1] - 4, 52); items.push([hR[0] - 6, hR[1] + 4]); }
      if (v.item === 'broom') { broomAt(ctx, hR[0], hR[1], v.h, v.y); items.push([hR[0] - 14, hR[1] - v.h * .25]); }
      if (v.item === 'pills') { pillsAt(ctx, hR[0] - 8, hR[1] - 4, 44); items.push([hR[0] - 8, hR[1] - 6]); }
    }
    // the vignettes: BATHING · THE HOUSE · HER MEDICINE (they rise and fade into the quote)
    const up = span(t, r328 - .15, r328 + .9);
    VOL.forEach((v, i) => { if (!items[i]) return; const u = span(t, v.at - .15, v.at + .45) * (1 - up); ctx.save(); ctx.translate(0, -50 * sineIO(up)); medallion(ctx, v.mx, 404, 50, u, v.lab, v.icon, items[i], t); ctx.restore(); });
    ctx.restore();
    // name card (screen), with a soft night shade
    const nu = span(t, w.nguyen + .25, w.nguyen + 1.0) * (1 - span(t, w.vol - .5, w.vol)); if (nu > 0) {
      ctx.save(); ctx.globalAlpha *= nu; ctx.fillStyle = lin(ctx, 40, 0, 980, 0, [[0, rgba(P.night0, .6)], [.7, rgba(P.night0, .35)], [1, rgba(P.night0, 0)]]); ctx.fillRect(40, 150, 940, 180); ctx.restore();
      K.nameCard(ctx, 'Nguyen Thi Tuyen', '78 · LIVING ALONE WITH PARKINSON’S', 130, 246, nu, { size: 62, sub: 21 }); }
    K.source(ctx, 'WORLD BANK, 2024', span(t, w.nguyen + .6, w.nguyen + 1.1) * (1 - span(t, r328 - .3, r328)));
    // the quote (3.28)
    const qu = span(t, w.like - .4, w.like) ; if (qu > 0) {
      ctx.save(); ctx.globalAlpha *= qu; ctx.fillStyle = lin(ctx, 40, 0, 1100, 0, [[0, rgba(P.night0, .5)], [.75, rgba(P.night0, .25)], [1, rgba(P.night0, 0)]]); ctx.fillRect(40, 90, 1060, 200); ctx.restore();
      K.quoteCard(ctx, t, { x: 160, y: 172, size: 60, w: 1000, u: qu, who: 'NGUYEN THI HIEN, HER DAUGHTER', src: 'WORLD BANK, 2024', words: [['Like', w.like, 0], ['our', w.our, 0], ['family', w.family, .95], ['members.”', w.members, 0]] }); }
  }
  const dotScreen = (t, p) => B.camPt(camH3(t), p[0], p[1]);
  const H2 = { id: '3.26', out: { k: 'pull', win: (t) => { const p = dotScreen(t, ORIGIN); return [p[0] - 160, p[1] - 90, 320, 180]; }, lead: .5, dur: 1.45, fadeFrom: .45, fadeTo: .9 }, draw: (ctx, t) => drawH2(ctx, t) };

  // ------------------------------------------------------------- H3 THE CLUBS (3.29)
  function camH3(t) { const dz = span(t, r329 + .9, r329 + 1.9), z = 1 + .05 * sineIO(span(t, r329 + 1.0, r330 + .4)); return { z, cx: 960 - 30 * sineIO(span(t, r329 + 1.0, r330 + .4)) + drift(t, 5, 2) * dz, cy: 520 + drift(t, 4, 5) * dz + 20 * (1 - dz) }; }
  function drawH3(ctx, t) {
    const c = camH3(t);
    K.ground(ctx, t, { glow: [800, 480, 760, .4] });
    ctx.save(); B.camApply(ctx, c);
    K.outline(ctx, 'VIETNAM', ...MAPBOX, t, { u: 1, label: 'VIET NAM' });
    // the clubs today (cream) and the new ones (gold), spreading from her dot
    ctx.fillStyle = rgba(P.cream, .55); for (const [x, y] of DOTS.old) { ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill(); }
    halo(ctx, ORIGIN[0], ORIGIN[1], 46, .7 * (1 - span(t, r329 + 1.5, r329 + 3)), GOLD.lit, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(ORIGIN[0], ORIGIN[1], 6, 0, 7); ctx.fill();
    const hotU = span(t, r330 - 1.1, r330 - .55);
    DOTS.nw.forEach(([x, y], i) => { const d = NW_D[i] / NW_MAX, u = span(t, w.twelve - .2 + d * 1.5, w.twelve + .15 + d * 1.5); if (u <= 0) return;
      if (u < 1) halo(ctx, x, y, 16, .5 * (1 - u), GOLD.lit, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(x, y, 3.6 * expoOut(u), 0, 7); ctx.fill(); });
    if (hotU > 0) { const [x, y] = DOTS.nw[HOT]; halo(ctx, x, y, 34 + 10 * hotU, .8 * hotU, SUN.hot, SUN.core); ctx.fillStyle = SUN.hot; ctx.beginPath(); ctx.arc(x, y, 4 + 5 * expoOut(hotU), 0, 7); ctx.fill(); }
    ctx.restore();
    K.bigNum(ctx, '+12,000', 1040, 506, 150, span(t, w.twelve - .1, w.twelve + .6), { align: 'left' });
    B.capsIn(ctx, 'CLUBS PLANNED BY 2035', 1048, 572, t, w.clubs2 - .1, r330 + 3, { size: 30, col: GOLD.lit, align: 'left', spacing: .24 });
    K.source(ctx, 'STATE PLAN, 1 AUG 2025 · HELPAGE', span(t, w.twelve, w.twelve + .5) * (1 - span(t, r330 - .7, r330 - .4)));
  }
  const hotAt = (t) => { const c = camH3(t), p = B.camPt(c, ...DOTS.nw[HOT]); return [p[0], p[1], 30 * c.z]; };
  const H3 = { id: '3.29', out: { k: 'fn', lead: .6, dur: 1.4, fn: K.circleMatch(hotAt, LANT4, { pushA: 2.2, open: .85, rim: SUN.hot }) }, draw: (ctx, t) => drawH3(ctx, t) };

  // ------------------------------------------------------------- H4 THE DOOR (3.30)
  const camH4 = B.camKeys([{ t: 0, z: 1, cx: 960, cy: 540 }, { t: r330 + 1.3, z: 1.55, cx: 985, cy: 590, d: 1.9 }]);
  const inDoorH4 = (ctx, t) => { const [dx, dy, dw, dh] = DOOR4, k = Math.max(dw / W, dh / H); ctx.save(); ctx.translate(dx + dw / 2 - W / 2 * k, dy + dh / 2 - H / 2 * k); ctx.scale(k, k); drawH5(ctx, t); ctx.restore(); };
  function drawH4(ctx, t) {
    ctx.save(); B.camApply(ctx, camH4(t));
    doorNight(ctx, t, (c) => inDoorH4(c, t));
    K.helper(ctx, 690, 812, 250, t, { carry: 'box', dir: 1 });   // it waits outside with the box; it never goes in
    ctx.restore();
  }
  const H4 = { id: '3.30', out: { k: 'portal', win: (t) => B.camRect(camH4(t), ...DOOR4), lead: .5, dur: 1.2 }, draw: (ctx, t) => drawH4(ctx, t) };

  // ------------------------------------------------------------- H5 OUR OWN TIME (3.31–3.32)
  const camH5 = B.camKeys([{ t: 0, z: 1.08, cx: 700, cy: 540 }, { t: r332 + .2, z: 1.0, cx: 1110, cy: 520, d: 2.0 }, { t: w.daughters + .2, z: 1.17, cx: 1370, cy: 485, d: 2.2 }]);   // gentler push to the son (calm)
  function drawH5(ctx, t) {
    const c = camH5(t);
    ctx.save(); B.camApply(ctx, c);
    kitchen(ctx, t);
    famPeople(ctx, t);
    const [rx, ry, rr] = FAM.ring, ru = span(t, w.asks, w.asks + 2.6);
    K.hourRing(ctx, rx, ry, rr, t, { u: ru, w: 5 });
    ctx.restore();
    const lp = B.camPt(c, rx, ry - rr - 46); B.capsIn(ctx, 'OUR OWN TIME', lp[0], lp[1], t, w.own - .1, r332 + 1.6, { size: 28, col: GOLD.lit, spacing: .3 });
  }
  const plateAt = (t) => { const c = camH5(t), p = B.camPt(c, PLATE[0], PLATE[1]); return [p[0], p[1], 44 * c.z]; };
  const H5 = { id: '3.31', out: { k: 'fn', lead: .7, dur: 1.5, fn: K.circleMatch(plateAt, [K.ECON.x, K.ECON.y, K.ECON.r], { pushA: 1.8, open: .85, rim: GOLD.lit }) }, draw: (ctx, t) => drawH5(ctx, t) };

  // ------------------------------------------------------------- J1 WHO PAYS (4.01–4.05)
  const N = 6, base = (i) => -PI / 2 + i * 2 * PI / N, comp = (i) => SEAM.a1 + i * (2 * PI - (SEAM.a1 - SEAM.a0)) / N;
  const inBldWin = (ctx, t) => { const [wx, wy, ww, wh] = BLD.win, k = Math.max(ww / W, wh / H); ctx.save(); ctx.translate(wx + ww / 2 - W / 2 * k, wy + wh / 2 - H / 2 * k); ctx.scale(k, k); drawJ2(ctx, t); ctx.restore(); };
  function drawJ1(ctx, t) {
    const push = span(t, r401 + 1, r405), z = 1 + .03 * sineIO(push), dz = span(t, r401 + .8, r401 + 1.8);
    const cam = { z, cx: 960 + drift(t, 5, 1) * dz, cy: 540 + drift(t, 4, 2) * dz };
    K.ground(ctx, t);
    ctx.save(); B.camApply(ctx, cam);
    // the company building rises with the street (the camera tilts down as the disc becomes its sign)
    const up = quartIO(span(t, r405 - .7, r405 + .5)), oy = 820 * (1 - up);
    if (up > 0) { ctx.save(); ctx.translate(0, oy); building(ctx, t, (c) => inBldWin(c, t));
      [[540, 300, .3], [616, 290, .5], [1372, 296, .7]].forEach(([x, h, ph], i) => K.person(ctx, x, BLD.base + 2, h, { dir: i < 2 ? 1 : -1, hair: '#1d2246', light: i < 2 ? 1 : -1, back: .3, look: .04 + drift(t, .03, ph * 9), armR: [.12, .1], armL: [-.12, -.1] }));
      ctx.restore(); }
    // the disc: cut into slices; the owners' slices light up, narrow; the gold PENSIONS slice is cut out; then it becomes the sign
    const em = quartIO(span(t, r405 - .65, r405 + .4)), dx = lerp(K.ECON.x, BLD.emblem[0], em), dy = lerp(K.ECON.y, BLD.emblem[1] + oy, em), dr = Math.exp(lerp(Math.log(K.ECON.r), Math.log(BLD.emblem[2]), em));
    const cq = quartIO(span(t, w.slice + .1, w.smaller + .3)), gold = sineIO(span(t, w.slice + .5, w.smaller + .55)), lit = span(t, w.owners - .1, w.owners + .5);
    K.econDisc(ctx, dx, dy, dr, t, { slices: [{ a0: SEAM.a0, a1: SEAM.a1, u: gold }] });
    for (let i = 0; i < N; i++) {   // owners' slices (pale steel) and the cut lines
      const a0 = lerp(base(i), comp(i), cq), a1 = lerp(base(i + 1), comp(i + 1), cq), cu = span(t, w.who - .12, w.who + .22), l = clamp(lit * 1.4 - i * .07);
      if (l > 0) { ctx.fillStyle = rgba(STEEL.lit, (.12 + .08 * (i % 2)) * l * (1 - em * .5)); ctx.beginPath(); ctx.moveTo(dx, dy); ctx.arc(dx, dy, dr * .985, a0, a1); ctx.closePath(); ctx.fill(); }
      if (cu > 0) { ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = Math.max(1.5, dr * .01); ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(dx + Math.cos(a0) * dr * sineIO(cu), dy + Math.sin(a0) * dr * sineIO(cu)); ctx.stroke(); }
    }
    if (lit > 0) { const a0 = lerp(base(0), comp(0), cq); ctx.strokeStyle = rgba(STEEL.lit, .8 * lit * (1 - em)); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(dx, dy, dr + 16, a0 + .04, lerp(a0 + .04, 3 * PI / 2 - .04, sineIO(lit))); ctx.stroke(); }
    ctx.restore();
    // type (screen)
    const qa = span(t, w.who - .2, w.who + .4) * (1 - span(t, w.owners - .4, w.owners)); if (qa > 0) K.question(ctx, 'Who pays?', 960, 150, 78, qa, { warm: 'pays' });
    const labOut = 1 - span(t, r404 - .3, r404 + .1);
    B.capsIn(ctx, 'OWNERS', 1262, 512, t, w.owners, r404 + .1, { size: 28, col: STEEL.lit, align: 'left', spacing: .3 });
    if (labOut > 0 && gold > .3) { ctx.save(); ctx.globalAlpha *= labOut; caps(ctx, 'PENSIONS', 1104, 222, span(t, w.smaller - .2, w.smaller + .4), { size: 28, col: GOLD.lit, spacing: .3 }); ctx.restore(); }
    const sa = span(t, r404 - .05, r404 + .5) * (1 - span(t, r405 - .55, r405 - .2)); if (sa > 0) K.question(ctx, 'Is that socialism?', 960, 150, 72, sa, {});
    B.capsIn(ctx, 'NO COMPANY CHANGES HANDS', 960, 150, t, w.company, r406 - .5, { size: 30, col: P.cream, spacing: .26 });
  }
  const winJ1 = (t) => { const z = 1 + .03 * sineIO(span(t, r401 + 1, r405)), dz = span(t, r401 + .8, r401 + 1.8), c = { z, cx: 960 + drift(t, 5, 1) * dz, cy: 540 + drift(t, 4, 2) * dz }; return B.camRect(c, ...BLD.win); };
  const J1 = { id: '4.01', out: { k: 'portal', win: (t) => winJ1(t), lead: .55, dur: 1.25 }, draw: (ctx, t) => drawJ1(ctx, t) };

  // ------------------------------------------------------------- J2 THE PAYROLL (4.06–4.09)
  const camJ2 = B.camKeys([{ t: 0, z: 1, cx: 960, cy: 540 }, { t: w.machines + .45, z: 1.07, cx: 930, cy: 520, d: 2.2 }, { t: r407 + .4, z: 1.0, cx: 960, cy: 520, d: 1.8 }]);
  function drawJ2(ctx, t) {
    const c = camJ2(t), mv = quartIO(span(t, r407 + .1, r407 + 1.5));
    K.ground(ctx, t, { glow: [960, 480, 900, .45] });
    ctx.save(); B.camApply(ctx, c);
    const scx = lerp(960, 520, mv), scy = lerp(470, 470, mv), ss = lerp(1, .58, mv);
    const typed = span(t, w.pay - .1, w.machines + .25), glow = span(t, w.machines + .2, w.machines + .5) * (1 - span(t, w.machines + 1.4, w.machines + 2.6));
    // the outlets of the two lines (screen-space ends of the sheet's rows)
    const o1 = [scx + (SHW / 2) * ss, scy + (352 - SHH / 2) * ss], o2 = [scx + (SHW / 2) * ss, scy + (440 - SHH / 2) * ss];
    const p1 = PIPE_OLD(o1), p2 = PIPE_NEW(o2), g1 = span(t, r407 + .7, r407 + 1.9), g2 = span(t, r407 + .85, r407 + 2.05);
    drawPipe(ctx, p1, g1, t, { w: 22, col: mixHex(STEEL.lit, P.cream, .3), flow: P.cream, speed: 140 });
    drawPipe(ctx, p2, g2, t, { w: 18, col: mixHex(GOLD.base, NIGHT.d, .25), flow: GOLD.lit, speed: 60, dash: 8, gap: 34 });
    // today's retirees under the old pipe: it keeps paying them (drops fall from its outlets)
    const ru = span(t, r407 + 1.2, r407 + 2.0);
    if (ru > 0) { [1330, 1440, 1550, 1660].forEach((x, i) => { K.figGlyph(ctx, x, 470, 108, mixHex(P.cream, STEEL.lit, .3), { elder: true, a: clamp(ru * 2 - i * .2) });
        if (g1 >= .98) for (let k = 0; k < 2; k++) { const ph = (t * .8 + i * .37 + k * .5) % 1; ctx.fillStyle = rgba(P.cream, .85 * Math.sin(PI * ph)); ctx.beginPath(); ctx.arc(x + 6, 318 + ph * 30, 4, 0, 7); ctx.fill(); } });
      B.capsIn(ctx, 'TODAY’S RETIREES', 1495, 528, t, r407 + 1.4, r410 + .5, { size: 22, spacing: .24 }); }
    const fill = .04 + .34 * smooth(span(t, w.years, w.window + 1.4));
    tank(ctx, 1446, 560, 250, 240, t, fill, span(t, r407 + 1.4, r407 + 2.2));
    B.capsIn(ctx, 'NEW SHARE', 1571, 840, t, r407 + 1.6, r410 + .5, { size: 22, col: GOLD.lit, spacing: .3 });
    // the two pay meters (4.09): on the pipes, both running at once
    const mu = span(t, w.window - .2, w.window + .5);
    if (mu > 0) { const v = .08 + .82 * span(t, w.window, r410 + .6); for (const [x, y] of [[1240, 262], [1290, 612]]) { halo(ctx, x, y - 30, 120, .35 * mu, P.cream, '#ffffff'); K.gauge(ctx, x, y, 74, t, { u: mu, v: v + .012 * Math.sin(t * 9 + x), line: .999 }); } }
    sheet(ctx, t, scx, scy, ss, { typed, glow2: glow, mark1: span(t, w.already - .1, w.already + .5), both: span(t, w.worker - .2, w.worker + .5), caret: 1 - span(t, w.machines + .6, w.machines + 1), amt: span(t, w.machines + .3, w.machines + .8) });
    ctx.restore();
    B.capsIn(ctx, 'FOR YEARS', 960, 182, t, w.years - .1, w.window - .4, { size: 32, col: P.cream, spacing: .3 });
    B.capsIn(ctx, 'THE BILL COMES TWICE', 960, 182, t, w.bill - .1, r410 + .7, { size: 32, col: P.cream, spacing: .3 });
    K.source(ctx, 'SCHEMATIC · NO AMOUNTS', span(t, r407 + 1.5, r407 + 2) * (1 - span(t, r410 - .2, r410 + .2)));
  }
  // J2 → J3: the camera pulls back into the gold slice; the stamp sits on top in screen space (it must not zoom with the disc)
  const STAMP = (ctx, t) => K.stamp(ctx, 'NO FREE SWITCH', 960, 600, span(t, w.no - .12, w.no + .22), { col: STEEL.lit, size: 62, rot: -.07, off: span(t, r411 - .72, r411 - .42) });
  const pullIn = (ctx, u, dA, dB, t) => { K.pull(ctx, u, [868, 268, 320, 180], dA, dB, { ease: sineIO, fadeFrom: .5, fadeTo: .92 }); STAMP(ctx, t); };
  const J2 = { id: '4.06', out: { k: 'fn', lead: .25, dur: 1.25, fn: pullIn }, draw: (ctx, t) => drawJ2(ctx, t) };

  // ------------------------------------------------------------- J3 NO FREE SWITCH (4.10) → exactly c08's first picture
  function drawJ3(ctx, t) {
    K.ground(ctx, t);
    K.econDisc(ctx, K.ECON.x, K.ECON.y, K.ECON.r, t, { slices: [{ a0: SEAM.a0, a1: SEAM.a1, u: 1 }] });
  }
  const J3 = { id: '4.10', out: { k: 'fn', lead: .4, dur: 1.0, fn: (ctx, u, dA, dB) => { dA(ctx); ctx.save(); ctx.globalAlpha = K.sineIO(u); dB(ctx); ctx.restore(); } },
    draw: (ctx, t) => { drawJ3(ctx, t); if (t >= r410 - .25 + 1.25) STAMP(ctx, t); } };

  return [H1, H2, H3, H4, H5, J1, J2, J3];
}
