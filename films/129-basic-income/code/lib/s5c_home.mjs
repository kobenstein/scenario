// The kitchen of the old couple: their model railway brings the two envelopes (5.68, 5.69), drives them under the gauge of the plan (5.70, 5.71), he shrugs (5.72) and you leave (5.73). One room, one shot.
import { art, form, halo, kf, lin, mix, orb, P, personF, personS, personT, rgba, s2, sh, STRIDE, type, words, xo } from '../../../../bausatz/index.mjs';
import { envelope, placed, rail, TONE, train, WHO } from './signs.mjs';
import { enamelSign } from './s3b_parts.mjs';
import { filmed, rect, settle, track } from './s4_parts.mjs';
import { couple, coupleBox, dashed, HEARTH, INK, lit, turnInto } from './s5c_parts.mjs';

const ROOM = { x: -300, w: 4100, h: 1400, floor: 850 };
const PAIR = { x: 560, y: 906, h: 610 };
const RAIL = 1060;
const CAR = { w: 390, deck: 58 };
const DOLLAR = 0.11; // px of height per dollar: envelopes and gauge are drawn to scale
const EACH = 2100 * DOLLAR;
const POST = { x: 2280, reach: 470, y: RAIL - CAR.deck - 3400 * DOLLAR };
const OPENING = { w: 380, y: 200 };
const DOOR = 3230;

const roomArt = () => art('129g kitchen', ROOM.w, ROOM.h, (c) => {
  c.translate(-ROOM.x, 0);
  c.drawImage(lit('kitchen wall', ROOM.w, ROOM.h, [[900, 560, 560, 1.4, 0.62], [2250, 620, 520, 1.5, 0.42]], { stops: HEARTH, seed: 681, left: ROOM.x }), ROOM.x, 0, ROOM.w, ROOM.h);
  // panelling, skirting, floor
  form(c, rect(ROOM.x, 610, ROOM.w, 240), rgba('#4a2836', 0.42));
  for (let x = ROOM.x + 60; x < ROOM.x + ROOM.w; x += 150) form(c, rect(x, 634, 118, 190), null, sh(x - 4, 0, x + 26, 0, '#2a1628', 0.4), sh(x + 122, 0, x + 92, 0, '#ffd7a0', 0.18));
  form(c, rect(ROOM.x, 604, ROOM.w, 14), '#8a5540', sh(0, 600, 0, 616, '#ffd9a4', 0.6));
  form(c, rect(ROOM.x, ROOM.floor - 26, ROOM.w, 26), '#5e3638', sh(0, ROOM.floor - 30, 0, ROOM.floor, '#e0a070', 0.5));
  form(c, rect(ROOM.x, ROOM.floor, ROOM.w, 560), '#6b4038', sh(0, ROOM.floor - 10, 0, ROOM.floor + 380, '#d79a62', 0.55), sh(0, 1400, 0, 1120, '#24142a', 0.7));
  for (const [i, y] of [ROOM.floor + 44, ROOM.floor + 108, ROOM.floor + 196, ROOM.floor + 318, ROOM.floor + 470].entries()) { form(c, rect(ROOM.x, y, ROOM.w, 3 + i), rgba('#2a1628', 0.5)); for (let x = ROOM.x + (i * 170) % 400; x < ROOM.x + ROOM.w; x += 460) form(c, rect(x, y, 3 + i, [64, 88, 122, 152, 90][i]), rgba('#2a1628', 0.4)); }
  // a window with the night in it
  form(c, rect(-60, 150, 300, 380), '#7a4a3c', sh(-80, 140, 160, 340, '#ffd9a4', 0.7));
  form(c, rect(-36, 174, 252, 332), '#101a44', sh(0, 520, 0, 260, '#33407e', 0.8));
  for (const [x, y] of [[20, 230], [90, 300], [170, 215], [140, 380], [40, 410]]) form(c, (q) => q.arc(x, y, 4, 0, 7), '#dfe6ff');
  form(c, rect(82, 174, 14, 332), '#7a4a3c');
  form(c, rect(-36, 330, 252, 14), '#7a4a3c');
  for (const side of [-1, 1]) form(c, (q) => { const x = 90 + side * 170; q.moveTo(x, 120); q.lineTo(x + side * 60, 120); q.lineTo(x + side * 66, 600); q.quadraticCurveTo(x + side * 20, 606, x - side * 6, 590); q.quadraticCurveTo(x - side * 40, 380, x, 120); q.closePath(); }, '#8a5f74', sh(90 + side * 110, 0, 90 + side * 230, 0, '#f2c9b8', 0.6));
  // the wedding photograph
  form(c, rect(812, 216, 210, 262), P.g3, sh(800, 206, 940, 360, P.g0, 0.9), sh(1040, 490, 930, 380, P.g5, 0.7));
  form(c, rect(834, 238, 166, 218), '#e9d6b8', sh(820, 230, 960, 400, '#fff8e4', 0.7));
  c.save(); c.beginPath(); c.rect(834, 238, 166, 218); c.clip();
  personF(c, 948, 560, 290, { look: WHO.bergmann.look, hair: 'short', turn: -0.35, arms: 'down' });
  personF(c, 884, 562, 272, { look: { ...WHO.grandma.look, coat: ['#f4ead8', '#ffffff', '#b9a4a0'] }, hair: 'bun', turn: 0.35, arms: 'carry' });
  c.restore();
  // the seat they share
  form(c, (q) => q.roundRect(PAIR.x - 330, 566, 660, 170, 22), '#9a4f3e', sh(0, 556, 0, 690, '#ffbf8c', 0.8));
  for (let i = 0; i < 6; i++) form(c, (q) => q.roundRect(PAIR.x - 312 + i * 106, 582, 94, 132, 16), null, sh(PAIR.x - 320 + i * 106, 570, PAIR.x - 250 + i * 106, 700, '#ffd9ae', 0.3));
  form(c, (q) => q.roundRect(PAIR.x - 350, 722, 700, 52, 16), '#b0604a', sh(0, 716, 0, 760, '#ffd3a4', 0.85));
  form(c, rect(PAIR.x - 334, 772, 668, 106), '#6b3f34', sh(0, 768, 0, 880, '#2c1830', 0.6));
  // the blackboard with the shopping list, until it gets something else to say
  form(c, rect(1210, 128, 620, 368), '#8a5a3c', sh(1200, 120, 1500, 300, '#ffd9a4', 0.8));
  form(c, rect(1232, 150, 576, 324), '#243c44', sh(1220, 140, 1560, 360, '#4c7478', 0.6));
}, 1);
/** A flat wagon, x = its middle */
const flatCar = (ctx, x, roll) => {
  form(ctx, rect(x - CAR.w / 2, RAIL - CAR.deck, CAR.w, 24), '#a4573f', sh(0, RAIL - CAR.deck - 4, 0, RAIL - CAR.deck + 16, '#ffd0a0', 0.9));
  form(ctx, rect(x - CAR.w / 2 + 14, RAIL - 36, CAR.w - 28, 12), '#3a1e30');
  for (const dx of [-120, 120]) { const r = 25; form(ctx, (c) => c.arc(x + dx, RAIL - r, r, 0, 7), '#141036'); form(ctx, (c) => c.arc(x + dx, RAIL - r, 19, 0, 7), TONE.brass[0], sh(x + dx - r, RAIL - 50, x + dx + 8, RAIL - 10, TONE.brass[1], 0.8)); for (let i = 0; i < 3; i++) { const a = roll / r + (i * Math.PI) / 3; ctx.strokeStyle = '#141036'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + dx - 17 * Math.cos(a), RAIL - r - 17 * Math.sin(a)); ctx.lineTo(x + dx + 17 * Math.cos(a), RAIL - r + 17 * Math.sin(a)); ctx.stroke(); } }
};
const load = (ctx, x, foot, rot = 0) => {
  envelope(ctx, x, foot - EACH / 2, (EACH * 600) / 380, { face: true, rot, den: 1 });
  placed(ctx, x, foot - EACH / 2, 1, rot, (c) => ['SOCIAL', 'SECURITY'].forEach((word, i) => type(c, word, -14, i ? 74 : 4, { size: 76, align: 'center', color: '#35264f' })));
};
/** Where the locomotive is */
const locoAt = (t, s) => kf(t, [[s.a - 0.7, 330], [s.r('5.69') - 0.1, 830, (u) => u], [s.w('together') - 0.2, 1450], [s.w('a month') + 0.2, 1540, (u) => u], [s.r('5.70') + 0.9, 1860], [s.w('counts') + 0.1, 2150, (u) => u], [s.w('so they get') - 0.1, 2390], [s.b + 0.8, 2410, (u) => u]]);
const homeCam = track((s) => [
  [s.a - 0.7, 610, 726, 1.2], [s.r('5.69') + 0.2, 720, 700, 1.1, (u) => u], [s.w('together') + 0.1, 1060, 628, 0.94], [s.w('a month'), 1110, 628, 0.95, (u) => u], [s.r('5.70') + 1.1, 2050, 606, 1.03], [s.w('so they get'), 2047, 592, 1.09, (u) => u],
  [s.w('on top') + 0.35, 2045, 586, 1.115, (u) => u], [s.r('5.72') + 0.12, 1100, 620, 0.86], [s.r('5.73') - 0.1, 1080, 620, 0.88, (u) => u], [s.w('to me') + 0.3, 2760, 600, 0.98], [s.b + 0.7, 2900, 600, 1.04, (u) => u]]);
export const homeShot = filmed(homeCam, (ctx, t, s) => {
  ctx.drawImage(roomArt(), ROOM.x, 0, ROOM.w, ROOM.h);
  // the lamp over the two
  const sway = 0.02 * Math.sin(t * 1.3);
  placed(ctx, PAIR.x + 60, -40, 1, sway, (c) => { form(c, rect(-4, 0, 8, 250), '#3a1e30'); halo(c, 0, 330, 420, P.g1, 0.55); form(c, [[-34, 240], [34, 240], [118, 330], [-118, 330]], '#c0623e', sh(-120, 230, 40, 320, '#ffd3a0', 0.9)); form(c, (q) => q.ellipse(0, 330, 104, 13, 0, 0, 7), P.g0); });
  // what is written on the blackboard
  const chalked = { size: 60, color: '#fff3dc' };
  words(ctx, t, [{ w: 'TOGETHER', t: s.w('together') }, { w: 'ABOUT', t: s.w('about') }], 1520, 232, { ...chalked, align: 'center' });
  words(ctx, t, [{ w: '$4,200', t: s.w('forty-two') }], 1520, 366, { size: 148, color: P.g1, align: 'center' });
  words(ctx, t, [{ w: 'A', t: s.w('a month') - 0.1 }, { w: 'MONTH', t: s.w('a month') }], 1520, 440, { ...chalked, align: 'center' });
  // the two of them
  const shrug = settle(s.r('5.72') - 0.04, s.r('5.72') + 0.16, t) * (1 - settle(s.r('5.72') + 0.42, s.r('5.72') + 0.75, t));
  const eyes = 0.75 * Math.tanh((locoAt(t, s) - 1000) / 600);
  if (!homeShot.gone) couple(ctx, PAIR.x, PAIR.y, PAIR.h, { t, l: 0.7, r: 0.9, her: { turn: eyes }, him: { turn: eyes * (1 - shrug), sit: 1 - 0.26 * shrug, nod: -0.05 + 0.4 * shrug, lean: 24 * shrug, arms: shrug > 0.02 ? 'carry' : 'down', hold: shrug } });
  form(ctx, [[986, 790], [1046, 790], [1036, 846], [996, 846]], TONE.enamel[0], sh(980, 0, 1020, 0, TONE.enamel[1], 0.9), sh(1052, 0, 1026, 0, TONE.enamel[2], 0.8));
  form(ctx, rect(940, 846, 180, 14), '#a4573f', sh(0, 842, 0, 858, '#ffd0a0', 0.9));
  form(ctx, rect(1022, 860, 16, 40), '#5a3234');
  drawDoor(ctx, t);
  // the gauge
  const x = locoAt(t, s);
  const front = x - 430 + (EACH * 300) / 380;
  const top = RAIL - CAR.deck - 2 * EACH;
  const beyond = POST.x - front;
  const thrown = lin(s.w('so they get') - 0.1, s.w('so they get') + 0.35, t);
  const pushed = beyond < POST.reach ? Math.atan2(POST.y + 16 - top, Math.max(60, beyond)) * s2(lin(POST.reach, POST.reach - 40, beyond)) : 0;
  const lift = mix(pushed, 1.38, xo(thrown)) + 0.05 * Math.sin(22 * (t - s.w('so they get'))) * Math.exp(-4 * Math.max(0, t - s.w('so they get'))) * (thrown > 0 ? 1 : 0);
  form(ctx, rect(POST.x - 26, 250, 52, 720), '#e0b04a', sh(POST.x - 30, 0, POST.x + 14, 0, '#fff0b8', 0.9), sh(POST.x + 32, 0, POST.x + 8, 0, '#7a4a28', 0.7));
  for (let i = 0; i < 48; i++) form(ctx, rect(POST.x - 26, 262 + i * 14.6, i % 5 ? 14 : 26, 3), '#4a2c2a');
  for (const y of [420, 640, 860]) form(ctx, (c) => c.arc(POST.x + 14, y, 8, 0, 7), TONE.brass[0], orb(POST.x + 11, y - 4, 8, TONE.brass[1], 1));
  // you look at it from the other side
  const leaving = s.r('5.73') - 0.12;
  const walked = lin(leaving + 0.42, s.b + 0.75, t);
  const me = { t, look: WHO.you.look, l: 0.85, r: 0.5, shade: 0.55 };
  const [myX, myY, myH] = youAt(t, s);
  form(ctx, (c) => c.ellipse(myX, myY, 130, 18, 0, 0, 7), rgba('#24142a', 0.45));
  if (homeShot.gone); // the way on draws you
  else if (t < leaving) personS(ctx, myX, myY, myH, { ...me, flip: true, l: 0.5, r: 0.85, nod: -0.1 });
  else if (walked <= 0) { const u = lin(leaving, leaving + 0.42, t); if (u < 0.5) personT(ctx, myX, myY, myH, { ...me, u: 2 * u, side: -1 }); else personT(ctx, myX, myY, myH, { ...me, u: 2 - 2 * u, side: 1 }); }
  else personS(ctx, myX, myY, myH, { ...me, ph: leaverPhase(t, s), amp: Math.min(1, walked * 8) });
  placed(ctx, 2462, 420, 1, 0.012 * Math.sin(t * 2) + 0.05 * lift * Math.sin(t * 16), (c) => {
    form(c, rect(-170, -6, 40, 12), '#7a4a28');
    enamelSign(c, 10, 0, 330, 210, '', { base: '#1f2f7a' });
    type(c, 'PLAN GUARANTEES', 10, -48, { size: 27, font: 'sans', weight: 700, align: 'center' });
    type(c, 'A COUPLE', 10, -14, { size: 27, font: 'sans', weight: 700, align: 'center' });
    words(c, t, [{ w: '$3,400', t: s.w('thirty-four') }], 10, 72, { size: 88, align: 'center', color: P.g1 });
  });
  // rail, train, what it carries
  rail(ctx, ROOM.x, ROOM.x + ROOM.w, RAIL, 1.3);
  const roll = x;
  const [a, b] = [x - 430, x - 860];
  for (const from of [x - 215, x - 645]) form(ctx, rect(from - 46, RAIL - 46, 92, 9), '#241a3a');
  flatCar(ctx, a, roll);
  flatCar(ctx, b, roll);
  load(ctx, a, RAIL - CAR.deck);
  const hop = lin(s.w('together') - 0.15, s.w('together') + 0.5, t);
  const landed = Math.max(0, t - s.w('together') - 0.5);
  const over = s2(hop);
  load(ctx, mix(b, a, over), RAIL - CAR.deck - EACH * xo(hop) - 120 * Math.sin(Math.PI * hop) + 6 * Math.sin(landed * 24) * Math.exp(-7 * landed), 0.16 * Math.sin(Math.PI * hop) * (1 - hop));
  train(ctx, x, RAIL, CAR.w, { roll, t, lights: 0.5, den: 1.5 });
  // its arm hangs where the guarantee ends
  placed(ctx, POST.x, POST.y, 1, 0, (c) => {
    c.save();
    c.rotate(lift);
    form(c, rect(-POST.reach, -13, POST.reach + 20, 26), '#e0a236', sh(0, -16, 0, 8, '#fff0b8', 0.85));
    for (let i = 0; i < 4; i++) form(c, [[-440 + i * 116, -13], [-396 + i * 116, -13], [-412 + i * 116, 13], [-456 + i * 116, 13]], '#26306a');
    c.restore();
    form(c, (q) => q.arc(0, 0, 22, 0, 7), TONE.brass[0], orb(-7, -8, 20, TONE.brass[1], 1));
  });
  // so nothing is laid on top
  const none = settle(s.w('nothing on') - 0.12, s.w('nothing on') + 0.3, t) * (1 - settle(s.r('5.72') + 0.4, s.r('5.72') + 0.9, t));
  if (none > 0) {
    const y = top - 18 - 20 * (1 - none);
    dashed(ctx, rect(a - 146, y - 128, 292, 124), { a: none, t, color: '#fff3dc', width: 6 });
    type(ctx, '+ $0', a, y - 34, { size: 100, align: 'center', a: none, color: '#fff3dc' });
  }
}, () => [960, 560, 1600, 0.5, '#1c0f22']);
/** The door to the night, its threshold at y 960. at = its middle */
export const drawDoor = (ctx, t, at = DOOR) => {
  const DOOR = { ...OPENING, x: at };
  form(ctx, rect(DOOR.x - DOOR.w / 2 - 34, DOOR.y - 34, DOOR.w + 68, 960 - DOOR.y + 34), '#8a5540', sh(DOOR.x - 240, 170, DOOR.x, 420, '#ffd9a4', 0.75));
  form(ctx, rect(DOOR.x - DOOR.w / 2, DOOR.y, DOOR.w, 960 - DOOR.y), INK, sh(0, 980, 0, 420, '#3a3f86', 0.8), orb(DOOR.x + 90, 330, 110, '#8f9ce0', 0.35));
  for (const [x, y] of [[-120, 60], [-60, 180], [20, 90], [130, 220], [80, 30]]) form(ctx, (c) => c.arc(DOOR.x + x, DOOR.y + 60 + y, 3 + Math.sin(t * 2 + x), 0, 7), '#dfe6ff');
  form(ctx, [[DOOR.x + DOOR.w / 2, DOOR.y], [DOOR.x + DOOR.w / 2 + 130, DOOR.y - 60], [DOOR.x + DOOR.w / 2 + 130, 1050], [DOOR.x + DOOR.w / 2, 960]], '#a4573f', sh(DOOR.x + 190, 0, DOOR.x + 300, 0, '#ffd0a0', 0.6));
};
const youAt = (t, s) => { const go = lin(s.r('5.73') + 0.3, s.b + 0.75, t); return [2780 + 450 * go, 996, 740]; };
/** The two stay where they are, and the night round them becomes their kitchen */
export const comeHome = (place, outside) => turnInto({
  from: (t, s) => [coupleBox(...place(t, s))], to: (t, s) => [homeShot.on(coupleBox(PAIR.x, PAIR.y, PAIR.h))(t, s)], hide: [homeShot, outside], lead: 0.5, dur: 1.15,
  paint: (ctx, outline, i, share, t) => { const [[x0, y0], [x1], [, y1]] = outline; couple(ctx, (x0 + x1) / 2, y1, (y1 - y0) / 0.82, { t, l: 0.7, r: mix(0.6, 0.9, share) }); },
});
/** You in front of the door, on the screen: [x, y, height] */
export const leaver = (t, s) => { const [x, y, h] = youAt(t, s); const [foot, head] = homeShot.on([[x, y], [x, y - h]])(t, s); return [...foot, foot[1] - head[1]]; };
export const leaverPhase = (t, s) => { const [x, , h] = youAt(t, s); return (x - 2780) / (STRIDE * h); };
