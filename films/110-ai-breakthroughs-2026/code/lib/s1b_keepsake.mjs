// Row 1.50. The grown Samuel has opened the tin from the day he was born: his own tiny band lies in his hand, beside it a card with two inked feet. The band turns, and its back side says SPERM CELLS: 0.
// No child is in the picture. A newborn's arm stood here before, and it looked like the child that the two are hoping for.
import {
  art, blob, circlePts, flatLook, form, limb, lin, mix, mixHex, prng, q4, s2, sh, type, H, W,
} from '../../../../bausatz/index.mjs';
import { aim, hand, POSE } from '../../../../bausatz/hands.mjs';
import { WHO } from './look.mjs';
import { porchStep, porchTimes } from './s1b_jersey.mjs';
import { scopeTimes, underTheLens } from './s1b_sample.mjs';
import { ALL, box, grow, inside, lamp, motes, placed, way } from './s1b_kit.mjs';

const SKY = { warm: '#ffc792' };
/** The table on which he has opened the old tin: plum wood, one low evening light from the left */
const tableTop = () => art('1b keepsake table', W + 400, H + 300, (c) => {
  c.translate(200, 150);
  form(c, [[-200, -150], [W + 200, -150], [W + 200, H + 150], [-200, H + 150]], '#4b2f4e', sh(-200, 200, 900, 560, '#8f5a5c', 0.7), sh(W + 200, H, 900, 500, '#1c1230', 0.95));
  // boards run away to the upper right
  for (let i = -6; i < 9; i++) {
    const y = i * 230 + 60;
    form(c, limb([[-200, y + 420], [W + 200, y - 260]], [3.5, 3.5], 4), 'rgba(28,16,40,0.6)');
    form(c, limb([[-200, y + 426], [W + 200, y - 254]], [1.6, 1.6], 4), 'rgba(255,190,140,0.2)');
  }
  const random = prng(1501);
  for (let i = 0; i < 60; i++) { const [x, y, long] = [-200 + 2300 * random(), -150 + 1400 * random(), 60 + 240 * random()]; form(c, limb([[x, y], [x + long / 2, y - long * 0.15 + 3], [x + long, y - long * 0.3]], [0.6, 2.4, 0.6], 14), 'rgba(30,16,40,0.3)'); }
}, 1);
/** The sole of a newborn's foot in ink, about 100 wide and 190 high, heel at 0, 0. side 1 = the big toe on the left */
const inkFoot = (c, side, colour) => {
  c.save(); c.scale(side, 1);
  form(c, (q) => blob(q, [[-24, -6], [-34, -46], [-26, -92], [-44, -128], [-10, -154], [34, -140], [44, -104], [22, -62], [26, -22], [2, 4]]), colour, sh(-50, -170, 0, -80, '#8d86a8', 0.5));
  for (const [x, y, rx, ry] of [[-34, -166, 15, 18], [-9, -178, 10, 13], [11, -175, 9, 12], [29, -166, 8.5, 11], [44, -152, 8, 10]]) form(c, (q) => q.ellipse(x, y, rx, ry, 0.1, 0, 6.29), colour);
  c.restore();
};
/** The things from the tin: its lid, old papers in it, the card with two inked feet */
const keptThings = () => art('1b keepsake things', W + 400, H + 300, (c) => {
  c.translate(200, 150);
  // the tin, open, seen from above and cut off by the frame
  c.save(); c.translate(318, 262); c.rotate(-0.16); c.scale(0.84, 0.84);
  form(c, (q) => q.roundRect(-330, -270, 760, 560, 60), 'rgba(18,10,30,0.55)');
  form(c, (q) => q.roundRect(-390, -320, 760, 560, 56), '#3f5a78', sh(-420, -300, -60, 0, '#f3c79c', 0.9), sh(400, 260, 120, 60, '#14203a', 0.9));
  form(c, (q) => q.roundRect(-362, -292, 704, 504, 40), '#1a1530', sh(360, 220, 60, 20, '#5a3b52', 0.75));
  inside(c, (q) => q.roundRect(-362, -292, 704, 504, 40), (q) => {
    for (const [x, y, w, h, a, tone] of [[-300, -200, 420, 300, 0.12, '#a98a78'], [-120, -240, 400, 290, -0.2, '#c7aa8a'], [-260, 10, 440, 300, -0.06, '#b89a84']]) { q.save(); q.translate(x + w / 2, y + h / 2); q.rotate(a); form(q, box(-w / 2 + 14, -h / 2 + 16, w, h), 'rgba(16,8,26,0.5)'); form(q, box(-w / 2, -h / 2, w, h), tone, sh(-w / 2, -h / 2, 0, 0, '#ffe2b8', 0.6), sh(w / 2, h / 2, 0, 0, '#5a3b52', 0.8)); for (let i = 0; i < 6; i++) form(q, box(-w / 2 + 34, -h / 2 + 44 + i * 38, (w - 68) * [0.96, 0.9, 1, 0.84, 0.94, 0.5][i], 5), 'rgba(70,46,84,0.6)'); q.restore(); }
    // letters, tied with a ribbon
    for (const [x0, y0, x1, y1] of [[-362, 40, 342, -30], [-60, -292, 20, 212]]) { form(q, limb([[x0 + 8, y0 + 12], [x1 + 8, y1 + 12]], [13, 13], 4), 'rgba(16,8,26,0.45)'); form(q, limb([[x0, y0], [x1, y1]], [13, 13], 4), '#a8443f', sh(-300, -200, 60, 40, '#ff9f78', 0.8)); }
  });
  form(c, limb([[-388, 236], [-388, -262], [-332, -318], [360, -318]], [4, 6, 6, 4], 40), '#ffd9ae');
  c.restore();
  // the card
  c.save(); c.translate(1500, 330); c.rotate(0.13);
  form(c, box(-262, -196, 560, 430), 'rgba(18,10,30,0.5)');
  form(c, box(-290, -226, 560, 430), '#c9aa84', sh(-300, -230, 40, 0, '#fff0cc', 0.95), sh(290, 230, 60, 60, '#6b4860', 0.85));
  form(c, (q) => { q.rect(-268, -204, 516, 386); q.rect(262 - 14, 182 - 14, -516 + 28 - 14, -386 + 28 - 14); }, 'rgba(120,84,86,0)');
  for (const [x0, y0, x1, y1] of [[-264, -200, 244, -200], [-264, 178, 244, 178], [-264, -200, -264, 178], [244, -200, 244, 178]]) form(c, limb([[x0, y0], [x1, y1]], [2, 2], 4), 'rgba(96,62,80,0.55)');
  c.save(); c.translate(-92, 108); c.rotate(-0.1); c.scale(1.32, 1.32); inkFoot(c, -1, '#3b3560'); c.restore();
  c.save(); c.translate(82, 104); c.rotate(0.12); c.scale(1.32, 1.32); inkFoot(c, 1, '#3b3560'); c.restore();
  c.restore();
}, 1);
const BAND = { r: 228, h: 126, y: 520, x: 880, flat: 0.3 };
/** What is printed round the band: the name in front, the count behind */
const print = () => art('1b band print 3', Math.round(BAND.r * 6.2832), BAND.h, (c) => {
  const long = BAND.r * 6.2832;
  form(c, box(0, 0, long, BAND.h), '#f3ead9');
  form(c, box(0, 9, long, 3), '#b59f9c'); form(c, box(0, BAND.h - 12, long, 3), '#b59f9c');
  type(c, 'SAMUEL', long * 0.25, 95, { size: 100, align: 'center', color: '#2a1f48' });
  type(c, 'SPERM CELLS: 0', long * 0.742, 86, { size: 69, align: 'center', color: '#2a1f48' });
  for (let i = 0; i < 16; i++) form(c, box(long * 0.465 + i * 6, 32, i % 3 ? 2.2 : 4, 62), '#5a4a72');
  form(c, circlePts(long * 0.985, BAND.h / 2, 13, 24), '#b8a3a4');
}, 2.2);
/** The band as a ring: angle = how far it has turned, front | back = the half in front of or behind what stands in it */
function ringBand(ctx, x, y, angle, half) {
  const { r, h, flat } = BAND;
  const picture = print();
  if (half === 'back') {
    form(ctx, (c) => { c.ellipse(x, y - h / 2, r, r * flat, 0, Math.PI, 0); c.lineTo(x + r, y + h / 2); c.ellipse(x, y + h / 2, r, r * flat, 0, 0, Math.PI, true); c.closePath(); }, '#c3adac', sh(x + r, y, x - r * 0.3, y, '#fff2da', 0.85), sh(x - r, y, x - r * 0.1, y, '#6d5070', 0.75));
    return;
  }
  const n = 120;
  for (let i = 0; i < n; i++) {
    const a = Math.PI * (i / n); // from the left edge over the front to the right one
    const [xa, xb] = [x - r * Math.cos(a), x - r * Math.cos(a + Math.PI / n)];
    const drop = r * flat * Math.sin(a + Math.PI / n / 2);
    const from = (((a / 6.2832 + angle / 6.2832) % 1) + 1) % 1;
    const sw = picture.width / (2 * n);
    const sx = Math.min(picture.width - sw - 0.5, from * picture.width);
    ctx.drawImage(picture, sx, 0, sw + 0.4, picture.height, xa - 0.4, y - h / 2 + drop, xb - xa + 0.9, h);
  }
  const strip = (c) => { c.ellipse(x, y - h / 2, r, r * flat, 0, Math.PI, 0, true); c.lineTo(x + r, y + h / 2); c.ellipse(x, y + h / 2, r, r * flat, 0, 0, Math.PI); c.closePath(); };
  form(ctx, strip, null, sh(x + r * 1.02, y, x + r * 0.66, y, '#5e4168', 0.9), sh(x - r * 1.02, y, x - r * 0.7, y, '#ffffff', 0.7));
}
export const bandTimes = (s) => ({ start: s.a, end: s.b, born: s.w('was born'), left: s.w('left him'), without: s.w('without sperm') });
/** The eye goes closer to the band, once. The way out needs to know where the band is on the screen */
const nearer = (t, when) => {
  const u = s2(lin(when.start - 0.4, when.without + 0.3, t));
  return { z: mix(1, 1.34, u), from: [BAND.x, BAND.y], to: [mix(BAND.x, 930, u), mix(BAND.y, 486, u)] };
};
const PALM = { ...POSE.relaxed, thumb: [44, 26, 6, 10, 12] };

const OPEN = { look: WHO.samuel.look, side: 'right', pose: PALM, yaw: 0, pitch: -30, roll: -60, elbow: [2150, 1360], l: 1, r: 0.12, top: 0.4, shade: 0.85 };
const handShadow = () => art('1b keepsake hand shadow', W + 400, H + 300, (c) => hand(c, 1020, 590, 1000, { ...OPEN, look: flatLook('#140b22') }), 0.5);

/** 1.50: the grown Samuel has opened the tin from the day he was born. His own band lies in his hand, beside it the card with his two inked feet. No child is in the picture, then or now */
export function ownBand(ctx, t, when) {
  const eye = nearer(t, when);
  placed(ctx, (c) => {
    c.drawImage(tableTop(), -200, -150, W + 400, H + 300);
    // the low light of a window lies over the table and its bar in it. It moves a little: somebody's curtain
    const w = 14 * Math.sin(t * 1.1);
    c.save(); c.globalCompositeOperation = 'screen';
    for (const [a, b] of [[0, 0.46], [0.54, 1]]) form(c, [[mix(-240, 1500, a) + w, -160], [mix(-240, 1500, b) + w, -160], [mix(60, 2050, b) + w * 1.6, H + 160], [mix(60, 2050, a) + w * 1.6, H + 160]], 'rgba(255,150,90,0.2)', sh(-100, 100, 1400, 700, SKY.warm, 0.42));
    c.restore();
    c.drawImage(keptThings(), -200, -150, W + 400, H + 300);
    const breath = 5 * Math.sin(t * 1.5);
    const turn = q4(lin(when.left - 0.05, when.without + 0.45, t)) * Math.PI;
    const push = lin(when.left - 0.05, when.without + 0.2, t);
    const sink = 12 * Math.exp(-(((t - when.without - 0.5) / 0.3) ** 2)); // the hand gives way a little when he has read it
    // its shadow on the table, to the right and down
    c.save(); c.globalAlpha *= 0.5; c.drawImage(handShadow(), 74, 104 + breath, W + 400, H + 300); c.restore();
    hand(c, 1020, 590 + breath + sink, 1000, { ...OPEN, t });
    const [x, y] = [BAND.x, BAND.y + breath + sink];
    form(c, (q) => q.ellipse(x + 46, y + BAND.h * 0.62, BAND.r * 1.02, BAND.r * 0.36, 0.05, 0, 6.29), 'rgba(48,18,38,0.55)');
    ringBand(c, x, y, turn, 'back');
    ringBand(c, x, y, turn, 'front');
    // one finger of his other hand turns it, along its lower edge
    const come = s2(lin(when.left - 0.65, when.left - 0.08, t)) * (1 - s2(lin(when.without + 0.05, when.without + 0.6, t)));
    if (come > 0) {
      const a = mix(1.25, 2.35, s2(push)); // from the front to the left end
      const tip = [x + BAND.r * Math.cos(a) - 300 * (1 - come), y + BAND.h * 0.36 + BAND.r * BAND.flat * Math.sin(a) + 520 * (1 - come)];
      const finger = { look: WHO.samuel.look, side: 'left', pose: POSE.point, yaw: 168, pitch: 0, roll: mix(38, 30, push), elbow: [-60, 1700], l: 0.9, r: 0.35, top: 0.5, shade: 0.85, t };
      hand(c, ...aim(tip, 'index', 740, finger), 740, finger);
    }
    motes(c, t, { seed: 50, count: 30, from: [100, 60, 1500, 800], fly: [46, 30], life: 6, colour: '#ffdcae', a: 0.8 });
  }, eye.z, eye.from, eye.to);
  lamp(ctx, 860, 460, { a: 0.72, tone: '#3a2458', near: 330, far: 1250 });
}
/** 1.49 ⇒ 1.50: the wind throws the petals at us, they cover everything, it gets evening, and they fall away from the open tin */
export const petalsToTin = way(0.62, 1.35, (ctx, u, { t, s, next }) => {
  if (u < 0.54) porchStep(ctx, t, porchTimes(s)); else ownBand(ctx, t, bandTimes(next));
  const random = prng(4950);
  for (let i = 0; i < 150; i++) {
    const [a, b, late, size, spin, tone] = [random(), random(), random(), random(), random(), random()];
    const come = s2(lin(0.3 * late, 0.3 * late + 0.24, u));
    const go = s2(lin(0.54 + 0.16 * late, 0.84 + 0.16 * late, u));
    if (come <= 0 || go >= 1) continue;
    const [gx, gy] = [-60 + 2040 * ((i * 0.618) % 1), (-40 + 1160 * ((i + 0.5) / 150 + 0.02 * a)) % 1160];
    // they come from the tree and leave to all sides, over the edge of the picture: none of them fades
    const [ox, oy] = [gx - 930, gy - 500];
    const out = 1750 / Math.max(260, Math.hypot(ox, oy));
    const x = mix(1290 + 300 * (a - 0.5), gx, come) + ox * out * go;
    const y = mix(330 + 220 * (b - 0.5), gy, come) + oy * out * go - 160 * Math.sin(Math.PI * come) * (1 - b);
    const r = mix(8, 150 + 110 * size, come ** 1.5);
    const late2 = Math.round(8 * s2(lin(0.24, 0.6, u))) / 8;
    ctx.save(); ctx.translate(x, y); ctx.rotate(6 * spin + 7.2 * u * (spin - 0.5));
    form(ctx, (c) => blob(c, [[-r, 0, 1], [-r * 0.3, -r * 0.62], [r * 0.7, -r * 0.55], [r * 0.84, -r * 0.08, 1], [r, r * 0.06], [r * 0.7, r * 0.5], [-r * 0.2, r * 0.56]]), mixHex(['#f2aebd', '#e59ab0', '#f7c4c4'][i % 3], '#9a6078', late2), sh(-r, -r, r * 0.2, r * 0.2, mixHex('#fff0e4', '#ffc792', late2), 0.8), sh(r, r, 0, 0, mixHex('#c06c90', '#3c2350', late2), 0.8));
    void tone;
    ctx.restore();
  }
  lamp(ctx, 860, 460, { a: 0.72 * s2(lin(0.2, 0.52, u)) * (1 - s2(lin(0.54, 0.62, u))), tone: '#3a2458', near: 330, far: 1250 }); // the evening comes over the petals, the tin brings its own
});
/** 1.50 ⇒ 1.51: the band gets wider and clear, it is the strip of glass that we lie under */
export const bandToGlass = way(0.5, 1.25, (ctx, u, { t, s, next }) => {
  const old = bandTimes(s);
  const { z: near, to: [bx, by] } = nearer(t, old);
  const v = q4(lin(0, 0.85, u));
  placed(ctx, (c) => ownBand(c, t, old), mix(1, 1.5, v), [bx, by], [mix(bx, 960, v), mix(by, 540, v)]);
  const [w, h] = [grow(BAND.r * near * 1.04, 1300, v), grow(BAND.h * near * 0.52, 760, s2(lin(0.12, 0.85, u)))];
  const sag = BAND.r * near * BAND.flat * (1 - v);
  const [cx, cy] = [mix(bx, 960, v), mix(by + 4, 540, v)];
  const strip = (c) => { c.moveTo(cx - w, cy - h); c.quadraticCurveTo(cx, cy - h + 2 * sag, cx + w, cy - h); c.lineTo(cx + w, cy + h); c.quadraticCurveTo(cx, cy + h + 2 * sag, cx - w, cy + h); c.closePath(); };
  const paper = 1 - s2(lin(0.12, 0.5, u)); // first the print is gone, then the strip is dark glass with the lens behind it
  const there = s2(lin(0, 0.12, u));
  ctx.save(); ctx.globalAlpha *= there;
  inside(ctx, strip, (c) => {
    form(c, ALL, mixHex('#15121e', '#f3ead9', Math.round(paper * 20) / 20), sh(cx + w, 0, cx, 0, mixHex('#15121e', '#5e4168', Math.round(paper * 20) / 20), 0.7));
    const lens = s2(lin(0.34, 0.6, u));
    if (lens > 0) inside(c, circlePts(cx, mix(cy, 478, v), 30 + 1500 * lens, 90), (q) => placed(q, (r) => underTheLens(r, t, scopeTimes(next)), mix(0.62, 1, v), [960, 478], [cx, mix(cy, 478, v)]));
  });
  ctx.lineWidth = 7; ctx.globalAlpha *= 1 - s2(lin(0.7, 1, u)); ctx.strokeStyle = '#fff6e4'; ctx.beginPath(); strip(ctx); ctx.stroke(); ctx.restore();
});
