// 6.07 to 6.12: the test kit on the doormat, the verdict in its lid, the drop he gave himself, and nine envelopes for one mailbox.
import { art, circlePts, clamp, form, halo, H, limb, lin, mix, personS, plate, prng, q4, s2, scaled, soft, type, W } from '../../../../bausatz/index.mjs';
import { aim, hand, POSE } from '../../../../bausatz/hands.mjs';
import { drop } from './a_blood.mjs';
import { dog, MATT, snoutFromAbove } from './e_dog.mjs';
import { faded, lamplight, lineOf, near, smooth } from './e_kit.mjs';
import { body, fade, rim } from './signs.mjs';

// ── 6.07, 6.08 · from above ──
export const KIT = { x: 1010, y: 500, w: 1040, h: 440 }; // hinge at its upper edge: middle, width, depth
const mat = () => art('e doormat', W + 240, H + 240, (c) => {
  c.drawImage(plate(W + 240, H + 240, (x, y) => (0.2 + 0.7 * near(x - 120, y - 120, 1250, 300, 1200, 0.8, 1.1)) * ((x + 40) % 236 < 5 ? 0.75 : 1), [[0, '#4d4482'], [0.4, '#8a6fa4'], [0.75, '#cfa3a8'], [1, '#f6d6b8']], { grain: 0.32, seed: 151 }), 0, 0);
  c.translate(120, 120);
  const rug = (q) => q.roundRect(170, 330, 1640, 860, 26);
  form(c, (q) => q.roundRect(186, 350, 1640, 860, 26), 'rgba(30,16,60,.35)');
  body(c, rug, '#6a5a94', fade(1700, 330, 700, 900, '#c4a4bc', 0.7), rim(rug, '#3a2f66', 26, 0.7));
  const random = prng(12);
  for (let i = 0; i < 1500; i++) { const [x, y] = [196 + random() * 1590, 352 + random() * 800]; lineOf(c, [[x, y], [x + 5 * (random() - 0.5), y + 13]], [[2, random() < 0.5 ? '#8f7cb8' : '#4a3f7c', 0.7]]); }
  form(c, (q) => q.roundRect(206, 366, 1568, 790, 14), null, (q) => { q.strokeStyle = '#e8c9b4'; q.lineWidth = 9; q.globalAlpha *= 0.7; q.stroke(); });
}, 1);
/** label 0..1 = what is printed on the lid · lift 0 = the lid is closed … 1 = it stands open towards the top of the page · hands 0..1 = they have come · verdict, name 0..1 · snout 0..1 */
export function kitOnMat(ctx, t, { lift, label = 1, hands, verdict, name, snout }) {
  ctx.drawImage(mat(), -120, -120);
  lamplight(ctx, 'mat', 1080, 480, 850, { flat: 0.8, power: 1.6, floor: 0.05 }); // the lamp over the front door
  const { x, y, w, h } = KIT;
  const [left, right] = [x - w / 2, x + w / 2];
  form(ctx, (c) => c.roundRect(left + 26, y + 30, w, h, 16), 'rgba(24,12,50,.45)');
  // the box with its inside: tubes, a lancet, a card
  body(ctx, (c) => c.roundRect(left, y, w, h, 14), '#e9dcc8', fade(right, y, left, y + h, '#fffaf0', 0.7), rim((c) => c.roundRect(left, y, w, h, 14), '#8a6a94', 9, 0.6, { fall: 1 }));
  if (lift > 0) {
    body(ctx, (c) => c.roundRect(left + 26, y + 22, w - 52, h - 48, 10), '#4a3f7c', fade(x, y + h, x, y, '#1f1a4c', 0.7));
    for (let i = 0; i < 3; i++) { const ty = y + 92 + i * 92; body(ctx, (c) => c.roundRect(left + 90, ty, 330, 48, 24), '#c9d4ee', fade(0, ty, 0, ty + 48, '#ffffff', 0.7)); body(ctx, (c) => c.roundRect(left + 76, ty - 5, 66, 58, 10), ['#b04a7c', '#e2a63f', '#4fa3b4'][i], fade(0, ty, 0, ty + 50, '#fff0d8', 0.5)); }
    body(ctx, (c) => c.roundRect(right - 460, y + 74, 380, 250, 10), '#fbead0', fade(right - 80, y + 74, right - 400, y + 320, '#ffffff', 0.6));
    form(ctx, circlePts(right - 270, y + 176, 62, 50), '#e7b7a4', fade(right - 230, y + 130, right - 300, y + 200, '#ffe2c8', 0.7));
    drop(ctx, right - 270, y + 186, 26, 1);
    for (let i = 0; i < 2; i++) form(ctx, (c) => c.rect(right - 390, y + 266 + i * 22, 240 - i * 60, 9), '#b89ab4');
  }
  // the lid: height on the page follows the cosine of its angle, first over the box, then above it
  const angle = Math.PI * lift;
  const reach = h * Math.cos(angle); // positive = still covers the box
  const bulge = 60 * Math.sin(angle);
  const far = y + reach * (lift < 0.5 ? 1 : 1.02);
  const lid = [[left - 6, y], [right + 6, y], [right + 6 + bulge, far], [left - 6 - bulge, far]];
  if (lift < 0.5) {
    body(ctx, lid, '#efe2cc', fade(right, y, left, far, '#fffaf0', 0.85), rim(lid, '#8a6a94', 9, 0.6, { fall: 1 }));
    const s = Math.cos(angle);
    if (s > 0.12 && label > 0) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(1, s);
      ctx.globalAlpha *= label;
      form(ctx, (c) => c.rect(left - x + 40, 40, w - 80, 14), '#6d3a78');
      type(ctx, 'AGE TEST KIT', 0, 224, { size: 122, font: 'sans', weight: 800, sp: 8, align: 'center', color: '#3a2a6e' });
      form(ctx, (c) => c.roundRect(-190, 284, 380, 74, 37), '#6d3a78');
      for (const [px, dir] of [[-122, 1], [-80, 1]]) form(ctx, [[px - 22 * dir, 321], [px + 18, 296], [px + 18, 346]], '#f7d29a');
      type(ctx, 'AT HOME', -32, 332, { size: 34, font: 'sans', weight: 700, sp: 3, color: '#f7e6cc' });
      ctx.restore();
    }
  } else {
    body(ctx, lid, '#fbeed6', fade(right, far, left + 200, y, '#fffdf6', 0.85), rim(lid, '#8a6a94', 10, 0.6, { fall: 1 }));
    const s = -Math.cos(angle);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, s);
    if (verdict > 0) { type(ctx, '“statistically', 0, -286, { size: 170, align: 'center', color: '#3a2a6e', a: clamp(verdict * 2) }); type(ctx, 'meaningless”', 0, -138, { size: 170, align: 'center', color: '#8a2f6a', a: clamp(verdict * 2 - 1) }); }
    if (name > 0) type(ctx, 'MATT KAEBERLEIN', 0, -58, { size: 38, font: 'sans', weight: 700, sp: 7, align: 'center', color: '#6d3a78', a: name });
    ctx.restore();
  }
  if (snout > 0) snoutFromAbove(ctx, mix(-160, 452, snout), 716, 330, Math.PI / 2 + 0.08 * Math.sin(t * 2.3), t);
  if (hands > 0) for (const side of [-1, 1]) { // both hands at the front corners of the lid, they go up with it and let go
    const hold = 1 - s2(lin(0.62, 0.9, lift));
    const at = [x + side * (w / 2 - 110 + bulge * 0.6 + 340 * (1 - hold)), mix(1300, mix(1060, far + 6, hold), hands) + 40 * (1 - hold)];
    const options = { look: MATT, pose: POSE.pinch, side: side < 0 ? 'left' : undefined, yaw: 130, roll: side * 14, l: 0.4, r: 0.8, top: 0.8 };
    hand(ctx, ...aim(at, 'grip', 300, options), 300, { ...options, elbow: [at[0] + side * 160, at[1] + 1000] });
  }
}

// ── 6.09, 6.10 ──
export const TIP = [1010, 330]; // the fingertip in the close picture
const bedroom = () => art('e his room', W + 240, H + 240, (c) => {
  c.drawImage(plate(W + 240, H + 240, (x, y) => 0.12 + 0.88 * near(x - 120, y - 120, 1420, 380, 1050, 0.8, 1.1), [[0, '#231f5a'], [0.35, '#4e3d84'], [0.7, '#b0708a'], [1, '#ffc88c']], { grain: 0.3, seed: 155 }), 0, 0);
  c.translate(120, 120);
  form(c, [[-120, 880], [W + 120, 880], [W + 120, 1200], [-120, 1200]], '#382c6a', fade(1420, 880, 800, 1140, '#d98f80', 0.8));
  // a lamp on the night table
  body(c, [[1560, 700], [1800, 700], [1800, 940], [1560, 940]], '#7a5a8c', fade(1560, 700, 1760, 900, '#ffd9ac', 0.75));
  form(c, [[1672, 560], [1688, 560], [1688, 700], [1672, 700]], '#4a3a6c');
  body(c, [[1610, 420], [1750, 420], [1800, 570], [1560, 570]], '#ffd98a', fade(1680, 570, 1680, 430, '#fff8dc', 0.9));
  // the headboard and a picture of a dog
  body(c, (q) => q.roundRect(60, 430, 60, 520, 20), '#5a4684', fade(120, 430, 60, 700, '#ffd0a4', 0.7));
  form(c, (q) => q.rect(300, 130, 240, 200), '#5a4684');
  form(c, (q) => q.rect(316, 146, 208, 168), '#e8c4ac', fade(520, 146, 330, 300, '#fff0d8', 0.7));
  form(c, smooth([[340, 300, 1], [380, 236], [450, 220], [500, 260], [510, 300, 1]]), '#8f6fa6');
}, 1);
/** He sits on the edge of the bed. roll 0..1 = the sleeve goes up · cover 0..1 = the blanket lies on the bed (it was the lid) */
export function onTheBed(ctx, t, { roll, cover = 1 }) {
  ctx.drawImage(bedroom(), -120, -120);
  halo(ctx, 1680, 500, 620, '#ffdc94', 0.65, { grain: 0.35 });
  body(ctx, [[90, 700], [1040, 700], [1040, 930], [90, 930]], '#8f7cb0', fade(1040, 700, 480, 900, '#ffe2c0', 0.85));
  body(ctx, smooth([[130, 700], [150, 620], [280, 596], [400, 620], [420, 700]]), '#b9a0c4', fade(430, 600, 230, 690, '#fff0dc', 0.8));
  if (cover > 0) faded(ctx, cover, (c) => { const cloth = [[330, 690], [1056, 690], [1066, 850], [320, 850]]; body(c, cloth, '#8a5a9c', fade(1066, 690, 500, 850, '#ffcfac', 0.75), rim(cloth, '#4a2f6c', 10, 0.5)); lineOf(c, [[330, 722], [1058, 722]], [[14, '#f3dcc4', 0.85]]); });
  const [x, y, h] = [830, 990, 930];
  personS(ctx, x, y, h, { t, look: MATT, hair: 'short', sit: 1, arms: 'none', bow: 0.1, nod: -0.45, l: 0.15, r: 1, shade: 0.6 });
  // one bare forearm held out, the other hand pushes the sleeve up
  const [sx, sy] = [x - 10, y - h * 0.545];
  const elbow = [sx + 120, sy + 170];
  const wrist = [sx + 350, sy + 60];
  const upper = limb([[sx, sy], [mix(sx, elbow[0], 0.6), mix(sy, elbow[1], 0.6)], elbow], [58, 52, 44], 24);
  const bare = limb([elbow, [mix(elbow[0], wrist[0], 0.5), mix(elbow[1], wrist[1], 0.5) + 4], wrist], [38, 34, 24], 24);
  body(ctx, bare, '#d49a7c', fade(wrist[0], wrist[1] - 60, elbow[0], elbow[1] + 30, '#ffe4c4', 0.85), rim(bare, '#8a4a5c', 7, 0.4));
  body(ctx, circlePts(wrist[0] + 26, wrist[1] - 8, 31, 40), '#d49a7c', fade(wrist[0] + 60, wrist[1] - 40, wrist[0], wrist[1] + 20, '#ffe4c4', 0.85));
  body(ctx, upper, '#6d3a78', fade(elbow[0] + 40, sy, sx - 50, elbow[1], '#ffc9a0', 0.6), rim(upper, '#341a4c', 9, 0.5));
  const edge = mix(0.86, 0.2, roll);
  const cuff = [mix(elbow[0], wrist[0], edge), mix(elbow[1], wrist[1], edge)];
  const sleeve = limb([elbow, cuff], [47, 46], 12);
  body(ctx, sleeve, '#6d3a78', fade(cuff[0], cuff[1] - 60, elbow[0] - 30, elbow[1] + 30, '#ffc9a0', 0.7));
  form(ctx, limb([[cuff[0] - 7, cuff[1] - 46], [cuff[0] + 13, cuff[1] + 42]], [13, 13], 10), '#8f5596', fade(cuff[0] + 20, 0, cuff[0] - 20, 0, '#ffd9b8', 0.7));
  const other = limb([[sx + 10, sy + 10], [sx + 90, sy + 40], [cuff[0] - 6, cuff[1] - 52]], [48, 38, 26], 24);
  body(ctx, other, '#7a4486', fade(cuff[0], sy - 20, sx, sy + 90, '#ffc9a0', 0.7), rim(other, '#341a4c', 8, 0.5));
  body(ctx, circlePts(cuff[0] + 6, cuff[1] - 42, 30, 40), '#d49a7c', fade(cuff[0] + 40, cuff[1] - 70, cuff[0] - 20, cuff[1] - 20, '#ffe4c4', 0.85));
  dog(ctx, 1330, 1000, 380, { t, sit: 1, nod: 0.75 + 0.08 * Math.sin(t * 1.9), wag: 0.7, side: 1, flip: true });
  return [wrist[0] + 50, wrist[1] - 10];
}
export const HISHAND = [1220, 535]; // where his hand is in that picture
/** The drop as it hangs at his fingertip: [x, y, r] */
export const hanging = (grow) => [TIP[0] - 6, TIP[1] + 34 + 62 * grow, 58 * grow];
/** Close: his finger from the left, the drop at its tip grows. grow 0..1 · up = px his hand has gone up · at = [x, y, r] of the drop once it has let go */
export function hisDrop(ctx, t, { grow, up = 0, at = null }) {
  ctx.drawImage(soft('e drop ground', W + 240, H + 240, (c) => { c.drawImage(bedroom(), 800, 300, 1280, 780, 0, 0, W + 240, H + 240); }, 17), -120, -120, W + 240, H + 240); // the same room, out of focus, with its lamp
  halo(ctx, 1560, 410, 560, '#ffb865', 0.42 + 0.02 * Math.sin(t * 1.9), { grain: 0.35 });
  lamplight(ctx, 'drop', 1240, 440, 800, { flat: 0.85, power: 1.4, floor: 0.06, dark: '#38296c', half: '#bb869c' });
  const options = { look: MATT, pose: POSE.point, yaw: 60, roll: 108, l: 0.3, r: 0.9, top: 0.9 };
  const tip = [TIP[0], TIP[1] - up];
  if (up < 900) hand(ctx, ...aim(tip, 'index', 760, options), 760, { ...options, elbow: [-900, 120 - up] });
  const [x, y, r] = at ?? hanging(grow);
  if (r > 1.5) { halo(ctx, x, y, 260, '#ffb04a', 0.55 * grow, { grain: 0.3 }); drop(ctx, x, y, r, 0.95); }
}

// ── 6.11 ──
export const SCREEN = [416, 148, 1088]; // left upper corner and width of the open letter: 16:9
const BOXAT = { x: 1660, y: 560 };
const RACK = [84, 1424, 846]; // his rack on the garden wall: left end, right end, where it stands
const beam = (c, x, y, w, h, tone = '#6a4468') => body(c, (q) => q.roundRect(x, y, w, h, 8), tone, fade(x + w, y, x + w * 0.35, y + h, '#ffc08a', 0.75), rim((q) => q.roundRect(x, y, w, h, 8), '#2c1c50', 7, 0.6));
/** Dusk behind his house: hills, the garden wall with the rack, and the ground on which the mailbox stands */
const garden = () => art('e letters', W + 240, H + 240, (c) => {
  c.drawImage(plate(W + 240, H + 240, (x, y) => 0.06 + 0.94 * near(x - 120, y - 120, 1500, 690, 1050, 0.72, 1.25), [[0, '#211d58'], [0.3, '#46367e'], [0.6, '#9c5f88'], [0.84, '#ef9f7c'], [1, '#ffd79c']], { grain: 0.3, seed: 159 }), 0, 0);
  c.translate(120, 120);
  body(c, smooth([[-120, 640, 1], [240, 560], [620, 650], [1010, 600], [1400, 690], [1760, 620], [2040, 660, 1], [2040, 1200, 1], [-120, 1200, 1]]), '#5b4488', fade(1500, 600, 900, 820, '#f2a184', 0.7));
  body(c, smooth([[-120, 760, 1], [420, 700], [960, 770], [1460, 742], [2040, 780, 1], [2040, 1200, 1], [-120, 1200, 1]]), '#3a2d6c', fade(1540, 730, 1180, 1000, '#d98474', 0.65));
  const random = prng(33);
  for (let i = 0; i < 90; i++) { const [x, y] = [1440 + random() * 560, 840 + random() * 230]; lineOf(c, [[x, y], [x + 8 * (random() - 0.5), y - 18 - (y - 800) * 0.09]], [[3, random() < 0.45 ? '#e59a80' : '#2a2058', 0.7]]); }
  // the wall: a lit top and two rows of stones
  body(c, [[-120, RACK[2] + 26], [1486, RACK[2] + 26], [1486, 1200], [-120, 1200]], '#40316f', fade(1486, 860, 900, 1050, '#c9786e', 0.6));
  for (let row = 0; row < 3; row++) for (let i = 0; i < 9; i++) lineOf(c, [[-100 + i * 196 + (row % 2) * 98, 884 + row * 78], [-100 + i * 196 + (row % 2) * 98, 950 + row * 78]], [[5, '#2a2058', 0.7]]);
  for (let row = 1; row < 3; row++) lineOf(c, [[-120, 876 + row * 78], [1484, 876 + row * 78]], [[5, '#2a2058', 0.7]]);
  beam(c, -140, RACK[2] - 4, 1650, 34, '#7d5a86');
  // the rack, all of it that is behind the tubes
  for (const x of [RACK[0], RACK[1] - 34]) beam(c, x, 396, 34, RACK[2] - 396);
  beam(c, RACK[0], 412, RACK[1] - RACK[0], 26, '#553560');
}, 1);
const rail = () => art('e rack rail', W, 60, (c) => beam(c, RACK[0] - 12, 6, RACK[1] - RACK[0] + 24, 40), 1);
/** An envelope, (x, y) = its middle, w = px, open 0..1 = its flap stands up · part 'back' = only that flap, 'front' = all the rest */
export function letter(c, x, y, w, { open = 0, rot = 0, part = null } = {}) {
  scaled(c, x, y, w / 160, (q) => {
    if (open > 0 && part !== 'front') form(q, [[-80, -48], [0, -48 - 56 * open], [80, -48]], '#e2c6b0', fade(0, -100, 0, -48, '#fff4e0', 0.6));
    if (part === 'back') return;
    const sheet = (p) => p.roundRect(-80, -50, 160, 100, 5);
    form(q, (p) => p.roundRect(-76, -43, 162, 102, 5), 'rgba(30,16,60,.3)');
    body(q, sheet, '#f7e2c6', fade(80, -50, -60, 50, '#fffaf0', 0.85), rim(sheet, '#a87a94', 4, 0.6, { fall: 1 }));
    if (open < 1) form(q, [[-80, -50], [0, mix(18, -50, open)], [80, -50]], '#ecd0b4', fade(0, 18, 0, -50, '#fff4e0', 0.5));
    form(q, (p) => p.arc(0, 8, 11, 0, 7), '#8a2f6a', fade(8, 0, -6, 14, '#e8a0c4', 0.6));
  }, rot);
}
/** A tube with some of the same drop in it, h = px */
export function tube(c, x, y, h, full, rot = 0) {
  scaled(c, x, y, h / 100, (q) => {
    const glass = (p) => { p.roundRect(-15, -50, 30, 100, 14); };
    body(q, glass, '#d8def4', fade(15, 0, -14, 0, '#ffffff', 0.8), rim(glass, '#7a78b8', 3, 0.7, { fall: 1 }));
    if (full > 0) { q.save(); q.beginPath(); glass(q); q.clip(); form(q, (p) => p.rect(-15, 47 - 62 * full, 30, 70), '#e0813c', fade(15, 0, -14, 0, '#ffd27a', 0.7)); q.restore(); }
    body(q, (p) => p.roundRect(-18, -58, 36, 18, 5), '#8a2f6a', fade(18, 0, -16, 0, '#e8a0c4', 0.6));
  }, rot);
}
const spotOf = (i) => [170 + i * 146, 0];
/**
 * one = [x, y, r] the falling drop or null · split 0..1 = it has become nine · fill 0..1 · into 0..1 = the tubes go into their letters · post(i) 0..1 = letter i flies into the mailbox · screen 0..1 = the last one opens into a bright 16:9 rectangle
 */
export function nineLetters(ctx, t, { one, split, fill, into, post, screen }) {
  ctx.drawImage(garden(), -120, -120);
  halo(ctx, 1500, 640, 520, '#ffb070', 0.4, { grain: 0.35 });
  // the mailbox
  const { x: mx, y: my } = BOXAT;
  form(ctx, (c) => c.ellipse(mx - 60, 1002, 170, 18, 0, 0, 7), 'rgba(24,14,60,.5)');
  body(ctx, [[mx - 22, my + 180], [mx + 22, my + 180], [mx + 22, 1000], [mx - 22, 1000]], '#4a3f7c', fade(mx - 24, 0, mx + 16, 0, '#d9b0b8', 0.6));
  const shell = (c) => { c.moveTo(mx - 150, my + 190); c.lineTo(mx - 150, my - 70); c.arc(mx, my - 70, 150, Math.PI, 0); c.lineTo(mx + 150, my + 190); c.closePath(); };
  body(ctx, shell, '#5a6ab8', fade(mx - 150, my - 160, mx + 60, my + 120, '#c9d4ff', 0.75), fade(mx + 150, my + 190, mx, my, '#2c2a6a', 0.6), rim(shell, '#262460', 9, 0.6, { fall: 1 }));
  form(ctx, (c) => c.roundRect(mx - 108, my - 70, 216, 34, 12), '#17143f');
  type(ctx, 'MAIL', mx, my + 74, { size: 52, font: 'sans', weight: 800, sp: 10, align: 'center', color: '#fbead0' });
  const order = split > 0 ? [0, 1, 2, 3, 5, 6, 7, 8, 4].filter((i) => i !== 4 || screen <= 0.3) : [];
  const states = order.map((i) => {
    const e = q4(clamp(split * 1.25 - Math.abs(i - 4) * 0.05));
    const go = post(i);
    const px = mix(754, spotOf(i)[0], e);
    const at = [mix(px, mx - 20 + 14 * (i % 3), s2(go)), mix(800, my - 54, s2(go)) - 230 * Math.sin(Math.PI * go) * (1 - 0.4 * go)];
    const down = s2(clamp(into * 1.5 - i * 0.055));
    return { i, e, go, px, at, down, seen: go < 1 ? clamp(into * 4) * (1 - s2(lin(0.9, 1, go))) : 0, fold: { open: 1 - s2(lin(0.75, 1, down)), rot: 0.5 * Math.sin(Math.PI * go) - 0.04 * ((i % 3) - 1) } };
  });
  // from back to front: the flaps, the tubes in their rack, its front rail, the envelopes that take them in
  for (const { at, go, seen, fold } of states) if (seen > 0 && fold.open > 0) faded(ctx, seen, (c) => letter(c, ...at, mix(142, 104, go), { ...fold, part: 'back' }));
  for (const { i, e, px, at, down } of states) {
    if (down >= 1) continue;
    ctx.save();
    if (down > 0) { ctx.beginPath(); ctx.rect(-50, -50, W + 100, at[1] + 80); ctx.clip(); }
    tube(ctx, px, mix(530, 820, down) - 26 * Math.sin(Math.PI * e), mix(4, 300, e) * mix(1, 0.56, down), fill, 0.1 * Math.sin(Math.PI * e) * (i - 4));
    ctx.restore();
  }
  ctx.drawImage(rail(), 0, 566, W, 60);
  if (one) drop(ctx, ...one, 0.95);
  for (const { at, go, seen, fold } of states) if (seen > 0) faded(ctx, seen, (c) => letter(c, ...at, mix(142, 104, go), { ...fold, part: 'front' }));
  if (screen > 0) faded(ctx, screen * 5, (c) => openLetter(c, screen));
}
/** The last letter opens into SCREEN, share 0..1 */
function openLetter(ctx, screen) {
  const edge = mix(2, 18, q4(screen));
  const [sx, sy, sw] = SCREEN;
  const [x] = spotOf(4);
  const e = q4(screen);
  const [cx, cy, w] = [mix(x, sx + sw / 2, e), mix(800, sy + (sw * 9) / 32, e), mix(136, sw, e)];
  const high = mix((136 * 100) / 160, (sw * 9) / 16, e);
  form(ctx, [[cx - w / 2 - edge, cy - high / 2 - 10], [cx, cy - high / 2 - 10 - 130 * Math.min(1, screen * 1.6)], [cx + w / 2 + edge, cy - high / 2 - 10]], '#e2c6b0', fade(cx, cy - high / 2 - 140, cx, cy - high / 2, '#fff4e0', 0.6));
  form(ctx, [[cx - w / 2 - 2, cy - high / 2 + 14], [cx + w / 2 + edge * 1.9, cy - high / 2 + 14], [cx + w / 2 + edge * 1.9, cy + high / 2 + edge * 2], [cx - w / 2 - 2, cy + high / 2 + edge * 2]], 'rgba(30,16,60,.35)');
  body(ctx, [[cx - w / 2 - edge, cy - high / 2 - edge], [cx + w / 2 + edge, cy - high / 2 - edge], [cx + w / 2 + edge, cy + high / 2 + edge], [cx - w / 2 - edge, cy + high / 2 + edge]], '#f3dcc4', fade(cx + w / 2, cy - high / 2, cx - w / 2, cy + high / 2, '#fffaf0', 0.8));
  body(ctx, [[cx - w / 2, cy - high / 2], [cx + w / 2, cy - high / 2], [cx + w / 2, cy + high / 2], [cx - w / 2, cy + high / 2]], '#fff6e0', fade(cx, cy, cx - w / 2, cy + high / 2, '#ffe4b8', 0.7));
  halo(ctx, cx, cy, w * 0.75, '#fff0c8', 0.5 * e, { grain: 0.2 });
}
