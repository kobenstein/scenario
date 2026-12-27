// 2.37, second half · Down on the grey stretch of the road. The last two lights burn there, over an empty couch and in a microscope. We stop at one after the other, large, and each of them goes out.
// World: metres, y = 0 is the asphalt, x runs along the road to the right, z goes away from us. The things are painted from the side, in units of 8 millimetres, (0, 0) = their foot.
import { art, blob, clamp, form, H, halo, limb, lin, memo, mix, mixHex, orb, plate, prng, rgba, s2, scaled, sh, soft, trace, W } from '../../../../bausatz/index.mjs';
import { ampouleShape } from './ampoule.mjs';
import { eye } from './eye.mjs';
import { smooth, zoomBetween } from './passage.mjs';

const TURN = 2 * Math.PI;
const F = 1500;
const UNIT = 0.008; // metres
/** Where the things stand in the picture of the whole road: couch and microscope with their foot, the van that is caught between them with its wheels */
export const STAND = { couch: [805, 824], scope: [1160, 824], van: [955, 787], vanSize: 0.86 };
const [SMALL, LARGE] = [0.62, 2.9]; // px per unit there, and down here
const NEAR = (F * UNIT) / LARGE; // metres from our eye to the couch
const HIGH = 1.15; // of our eye
const SHOT = { x: 900, y: 847, r: LARGE }; // where the couch stands when we are down
const GROWS = LARGE / SMALL;
const SCOPE_X = (STAND.scope[0] - STAND.couch[0]) * GROWS * (NEAR / F);
const VAN_Z = (HIGH * F) / ((HIGH * F) / NEAR + (STAND.van[1] - STAND.couch[1]) * GROWS);
const VAN_X = (STAND.van[0] - STAND.couch[0]) * GROWS * (VAN_Z / F);
const ALONG = SCOPE_X - (1075 - SHOT.x) * (NEAR / F); // so far we go along the road: the microscope then stands a little right of the middle, and the van can be seen beside it

/** 0 = the whole road lies before us, 1 = we stand on it. q = roadPlan(s) */
export const downAt = (t, q) => { const share = s2(lin(...q.down, t)); return share + 0.03 * lin(q.a + 0.42, q.down[0] + 0.2, t) * (1 - share); };
/** Where the foot of the couch is on the screen as long as we do not go along the road, and how many px one unit has there */
export const couchAt = (t, q) => { const { x, y, r } = zoomBetween({ x: STAND.couch[0], y: STAND.couch[1], r: SMALL }, SHOT, downAt(t, q)); return { x, y, k: r }; };
/** The circle to go with through() when the picture of the whole road is to follow that way: [seen, now] */
export const wideThrough = (t, q) => { const { x, y, k } = couchAt(t, q); return [{ x: STAND.couch[0], y: STAND.couch[1], r: SMALL }, { x, y, r: k }]; };
/** Our eye. From far away it shows the same things at the same place, only small. On the way into the next picture it looks down more and more (tilt 0..1 of `pitch`) and goes `back` metres away from the road */
export function roadLens(t, q, { tilt = 0, pitch = 0, back = 0 } = {}) {
  const { x, y, k } = couchAt(t, q);
  const f = (F * k) / LARGE;
  const at = [ALONG * smooth(...q.travel, t) + 0.05 * Math.max(0, t - q.down[1] + 0.2), HIGH, -back];
  return eye({ at, pitch: pitch * tilt, f, cx: mix(x, W / 2, tilt), cy: mix(y - (HIGH * f) / NEAR, H / 2, tilt), near: 0.2 });
}
/** The same eye for whoever paints something on this side of the road: how high it is, its middle of the picture, and where the asphalt begins, metres in front of it */
export const STANDING = { high: HIGH, cx: SHOT.x, cy: SHOT.y - (HIGH * F) / NEAR, kerb: 0.9 };

// ── colours that have lost their light ──
const lightOf = (hex) => [1, 3, 5].reduce((sum, at, i) => sum + [0.3, 0.59, 0.11][i] * (parseInt(hex.slice(at, at + 2), 16) / 255), 0);
/** gone 0 = the colour as it is, 1 = grey like everything on this stretch */
const pale = (hex, gone) => { const step = Math.round(8 * gone) / 8; return memo(`pale ${hex} ${step}`, () => mixHex(hex, mixHex('#29264a', '#dcd8e8', lightOf(hex)), 0.92 * step)); };

// ── what the picture of the whole road needs, too ──
/** A street lamp, 100 units high, foot at (0, 0). The light itself is drawn by others */
export const lampPost = () => art('street lamp of the road', 60, 120, (c) => {
  c.translate(24, 114);
  form(c, limb([[0, 2], [0, -60], [2, -90], [16, -98]], [3.4, 2.6, 2.4, 2.2], 24), '#2a2464', sh(-5, 0, 1, 0, '#a892e0', 0.8));
  form(c, (q) => blob(q, [[8, -98, 1], [12, -106], [20, -107], [26, -98, 1]], { k: 0.4 }), '#3a3280', sh(6, -108, 18, -100, '#c9b6f0', 0.7));
  form(c, (q) => q.ellipse(17, -97.5, 8, 3.4, 0, 0, TURN), '#6d6a88');
}, 2);
export const VAN = { w: 156, h: 112 };
/** A small delivery van that drives to the right, 150 units long, its wheels at (0, 0). In its round window stands the medicine */
const drawVan = (c) => {
  c.translate(VAN.w / 2, VAN.h - 12);
  form(c, (q) => q.ellipse(0, 3, 72, 7, 0, 0, TURN), rgba('#0c0b2c', 0.45));
  form(c, (q) => blob(q, [[24, -10, 1], [24, -74, 1], [48, -72], [62, -44], [72, -36], [74, -10, 1]], { k: 0.4 }), '#efe6d6', sh(80, 0, 40, -20, '#8a7abf', 0.9), sh(0, -2, 0, -34, '#7a6cb4', 0.7));
  form(c, (q) => blob(q, [[33, -40, 1], [33, -64, 1], [47, -62], [57, -40, 1]], { k: 0.4 }), '#2a2a72', sh(30, -66, 48, -46, '#8fe6ff', 0.6));
  form(c, (q) => q.roundRect(-74, -90, 100, 82, 12), '#fbf4e4', sh(30, 0, -20, 0, '#9a8cc8', 0.85), sh(0, -4, 0, -44, '#8a7abf', 0.6), sh(-78, -92, -40, -60, '#ffffff', 0.9));
  form(c, (q) => { q.rect(-74, -24, 148, 9); }, '#6a55c0', sh(74, 0, 0, 0, '#352a80', 0.7));
  vanWindow(c);
  form(c, (q) => q.roundRect(68, -22, 9, 11, 4), '#fff3cc');
  for (const x of [-44, 46]) {
    form(c, (q) => q.arc(x, -9, 16, 0, TURN), '#17143f', sh(x - 14, -24, x, -10, '#6d62ab', 0.7));
    form(c, (q) => q.arc(x, -9, 6.5, 0, TURN), '#c9c2e4', sh(x + 6, -2, x - 3, -11, '#6d62ab', 0.8));
  }
};
function vanWindow(c) {
  form(c, (q) => q.arc(-24, -55, 27, 0, TURN), '#3b2f86');
  form(c, (q) => q.arc(-24, -55, 23, 0, TURN), '#4a2f5e', orb(-24, -52, 26, '#ffb84a', 1));
  form(c, (q) => ampouleShape(q, -24, -54, 40), '#f6cf62', sh(-10, 0, -26, 0, '#c07a2c', 0.8), sh(-36, 0, -26, 0, '#fffbe2', 0.9));
  form(c, (q) => q.roundRect(-30.5, -79, 13, 9, 2.5), '#7a5fd0');
}
const painted = (key, density, gone) => art(`${key} ${gone}`, VAN.w, VAN.h, (c) => {
  c.save();
  drawVan(c);
  c.restore();
  if (!gone) return;
  c.globalCompositeOperation = 'source-atop';
  c.globalAlpha = 0.16 * gone; // it looks dusty
  c.fillStyle = '#b8b3cc';
  c.fillRect(0, 0, VAN.w, VAN.h);
  c.globalAlpha = 0.95 * gone;
  c.globalCompositeOperation = 'saturation';
  c.fillStyle = 'rgb(122,122,134)';
  c.fillRect(0, 0, VAN.w, VAN.h);
  c.globalAlpha = 1;
  c.globalCompositeOperation = 'destination-in';
  c.drawImage(art(`${key}, its outline`, VAN.w, VAN.h, drawVan, density), 0, 0, VAN.w, VAN.h); // one outline per density: a shared one would be as sharp as the first van that a render machine draws
  c.globalCompositeOperation = 'source-over';
  c.translate(VAN.w / 2, VAN.h - 12);
  vanWindow(c); // only the medicine keeps its colour
}, density);
/** The van with its wheels at (0, 0), size = px per unit. gone 0..1 = how grey it has become, near = it is seen from near */
export function drawTheVan(ctx, size, gone = 0, near = false) {
  ctx.drawImage(painted(near ? 'van from near' : 'van with a medicine', near ? 5 : 2, Math.round(8 * gone) / 8), (-VAN.w / 2) * size, (12 - VAN.h) * size, VAN.w * size, VAN.h * size);
}

// ── the two things ──
/** An empty couch for somebody who is treated: drip and tube are ready, the paper is fresh, the lamp waits. k = px per unit, the couch is 230 units long. awake 1..0 = the light of its lamp, sunk 0..1 = the lamp hangs its head */
export function couch(ctx, x, y, k, t, awake, sunk = 0) {
  const tone = (hex) => pale(hex, 1 - awake);
  const [chrome, bright, dim] = [tone('#8f8cc6'), tone('#f0ebff'), tone('#322f74')];
  const bow = [104 + 40 * Math.cos(mix(-2.2, -2.7, sunk)), -218 + 40 * Math.sin(mix(-2.2, -2.7, sunk))];
  const head = [bow[0] + 52 * Math.cos(mix(-3.05, -4.3, sunk)), bow[1] + 52 * Math.sin(mix(-3.05, -4.3, sunk))];
  const wind = Math.sin(1.3 * t) + 0.4 * Math.sin(2.9 * t + 1);
  scaled(ctx, x, y, k, (c) => {
    halo(c, 14, 6, 340, '#ffc684', 0.8 * awake, { flat: 0.2, op: 'source-over', grain: 0.2 }); // its light on the road
    halo(c, 20, 4, 230, '#ffe6b4', 0.8 * awake, { flat: 0.17, op: 'source-over', grain: 0.2 });
    halo(c, 16, 1, 170, mixHex('#1b1846', '#5a3a5e', Math.round(8 * awake) / 8), 0.85, { flat: 0.085, op: 'source-over', grain: 0.3 });
    // the stand of the lamp, behind the couch
    form(c, (q) => q.roundRect(76, -8, 58, 8, 4), dim, sh(0, -9, 0, -3, bright, 0.5));
    form(c, limb([[104, -4], [104, -150]], [3.2, 2.8], 6), chrome, sh(100, 0, 105, 0, bright, 0.8), sh(108, 0, 104, 0, dim, 0.8));
    form(c, limb([[104, -148], [104, -218], bow, head], [2.7, 2.6, 2.5, 2.5], 40), chrome, sh(98, -240, 108, -214, bright, 0.7));
    form(c, (q) => q.roundRect(98, -156, 12, 12, 3), dim);
    // the drip, behind the head of the couch
    for (const [fx, fy] of [[-164, 0], [-112, 1], [-142, 3]]) { form(c, limb([[-134, -9], [fx, fy - 5]], [2.4, 2.1], 6), chrome, sh(0, -10, 0, -3, bright, 0.6)); form(c, (q) => q.arc(fx, fy - 2.5, 3.4, 0, TURN), dim); }
    form(c, limb([[-134, -8], [-134, -238]], [2.3, 2], 6), chrome, sh(-137, 0, -133.5, 0, bright, 0.8));
    form(c, limb([[-158, -231], [-153, -238], [-134, -239], [-115, -238], [-110, -231]], [1.8, 1.8, 1.8, 1.8, 1.8], 30), chrome);
    const swing = 0.8 * wind;
    const bag = [[-124 + 0.2 * swing, -228], [-96 + 0.2 * swing, -228], [-91 + 0.6 * swing, -198], [-96 + swing, -168], [-110 + swing, -160], [-124 + swing, -168], [-129 + 0.6 * swing, -198]];
    form(c, (q) => blob(q, bag, { k: 0.42 }), tone('#cfe6f2'), (q) => form(q, (o) => o.rect(-140, -208, 60, 60), tone('#f2b53f'), sh(-126, 0, -106, 0, tone('#fff0b8'), 0.85), sh(-90, 0, -104, 0, tone('#b06a2a'), 0.7)), sh(-130, -230, -112, -190, '#ffffff', 0.35), sh(-88, 0, -96, 0, tone('#5a6aa8'), 0.6));
    form(c, (q) => q.roundRect(-118 + 0.6 * swing, -200, 17, 13, 2), tone('#f8f2e6'));
    // its tube hangs down over the pillow, and nobody is there for it
    const loose = [[-110 + swing, -162], [-109 + 1.4 * swing, -146], [-116 + 2 * swing, -128], [-106 + 3 * swing, -112], [-90 + 3.6 * swing, -118], [-82 + 4 * swing, -134]];
    form(c, (q) => q.roundRect(-113.5 + swing, -163, 7, 12, 2), tone('#7a6fd0'));
    form(c, limb(loose, [1.5, 1.5, 1.5, 1.5, 1.5, 1.6], 60), tone('#e9dfc8'), sh(-112, 0, -104, 0, tone('#c08a4a'), 0.5));
    // legs and frame
    for (const px of [-58, 88]) {
      form(c, limb([[px, -66], [px, -8]], [4.2, 3.8], 6), chrome, sh(px - 5, 0, px + 0.5, 0, bright, 0.85), sh(px + 5, 0, px + 1, 0, dim, 0.8));
      form(c, (q) => q.roundRect(px - 24, -11, 48, 6, 3), chrome, sh(0, -12, 0, -7, bright, 0.7));
      for (const side of [-20, 20]) form(c, (q) => q.arc(px + side, -3.4, 4.6, 0, TURN), dim, sh(px + side - 5, -8, px + side, -3, chrome, 0.6));
    }
    form(c, limb([[-58, -26], [88, -26]], [2.8, 2.8], 6), chrome, sh(0, -29, 0, -25, bright, 0.6));
    form(c, (q) => q.roundRect(-66, -75, 190, 11, 4), dim, sh(0, -76, 0, -70, chrome, 0.5));
    // the cushion: its front, its upper side, the seams
    const [fabric, deep, shine] = [tone('#2f93a2'), tone('#143c68'), tone('#a9ecec')];
    form(c, [[-58, -95], [118, -95], [110, -104], [-52, -104]], tone('#5dbcc2'));
    form(c, (q) => q.roundRect(-62, -96, 186, 24, 8), fabric, sh(0, -70, 0, -92, deep, 0.9), sh(0, -98, 0, -88, shine, 0.85), sh(128, 0, 96, 0, deep, 0.6), sh(-66, 0, -46, 0, deep, 0.5));
    for (const seam of [0, 62]) form(c, limb([[seam, -95], [seam + 0.6, -84], [seam, -73]], [0.5, 1.1, 0.5], 10), rgba(deep, 0.7));
    // the head end is up, with a pillow that nobody has touched
    c.save();
    c.translate(-60, -86);
    c.rotate(0.62);
    form(c, limb([[-52, 8], [-20, 24]], [2.6, 2.6], 6), dim);
    form(c, [[-80, -9], [2, -9], [2, -18], [-73, -18]], tone('#5dbcc2'));
    form(c, (q) => q.roundRect(-86, -10, 92, 24, 8), fabric, sh(0, 15, 0, -6, deep, 0.9), sh(0, -12, 0, -2, shine, 0.85));
    form(c, [[-85, -13], [5, -13], [6, -4], ...Array.from({ length: 10 }, (_, i) => [2 - 9.6 * i, -4.6 + 1.3 * Math.sin(1.9 * i)])], tone('#f6efe2'), sh(0, -2, 0, -10, tone('#a59fce'), 0.6));
    form(c, (q) => blob(q, [[-84, -14, 1], [-83, -27], [-72, -36], [-52, -38], [-34, -35], [-25, -26], [-26, -14, 1]], { k: 0.45 }), tone('#fbf6ec'), sh(0, -10, 0, -30, tone('#9a94cc'), 0.8), sh(-20, 0, -44, 0, tone('#ffe9bd'), 0.75 * awake));
    form(c, limb([[-76, -30], [-60, -33], [-42, -31]], [0.4, 0.9, 0.4], 12), rgba(tone('#9a94cc'), 0.8));
    c.restore();
    // paper runs over all of it and hangs down at the foot end
    const paper = tone('#f6efe2');
    const hang = 3 * wind;
    form(c, [[-60, -106], [112, -106], [121, -97], ...Array.from({ length: 20 }, (_, i) => [118 - 9.4 * i, -89.5 + 1.4 * Math.sin(1.7 * i) + 0.7 * Math.sin(0.6 * i)])], paper, sh(0, -86, 0, -101, tone('#a59fce'), 0.6), sh(40, -110, 40, -92, tone('#ffedc2'), 0.8 * awake));
    form(c, (q) => blob(q, [[108, -106, 1], [119, -102], [124, -90], [125 + 0.3 * hang, -66], [126 + 0.8 * hang, -46], [122 + hang, -36, 1], [116 + hang, -39, 1], [111 + hang, -35, 1], [104 + 0.9 * hang, -38, 1], [106 + 0.4 * hang, -62], [106, -88]], { k: 0.4 }), paper, sh(130, 0, 112, 0, tone('#a59fce'), 0.75), sh(0, -34, 0, -70, tone('#a59fce'), 0.5));
    // the shade of the lamp and the light that falls out of it
    if (awake > 0) {
      c.save();
      c.globalCompositeOperation = 'screen';
      const beam = c.createLinearGradient(0, head[1], 0, 0);
      for (const [at, a] of [[0, 0.62], [0.35, 0.3], [0.68, 0.14], [1, 0]]) beam.addColorStop(at, rgba('#ffd48a', a * awake));
      c.fillStyle = beam;
      c.beginPath();
      trace(c, [[head[0] - 30, head[1] + 10], [head[0] + 28, head[1] + 14], [186, 0], [-150, 0]]);
      c.fill();
      c.restore();
    }
    c.save();
    c.translate(...head);
    c.rotate(mix(-0.1, 0.9, sunk));
    form(c, (q) => blob(q, [[-34, 11, 1], [-27, -8], [-11, -20], [11, -20], [27, -8], [34, 11, 1]], { k: 0.45 }), tone('#5a54a4'), sh(-34, -18, 4, 0, tone('#e4defa'), 0.85), sh(36, 12, 6, 0, tone('#262260'), 0.8));
    form(c, (q) => q.roundRect(-7, -27, 14, 9, 3), dim, sh(-8, 0, 0, 0, chrome, 0.6));
    form(c, (q) => q.ellipse(0, 11, 34, 5.6, 0, 0, TURN), mixHex('#3f3b66', '#fff3cc', Math.round(12 * awake) / 12));
    halo(c, 0, 13, 92, '#ffc870', 0.9 * awake, { grain: 0.25 });
    c.restore();
  });
}
/** A microscope, 312 units high. lit 1..0 = the little lamp in its foot: it shines up through the glass, through the tube and out at the top */
export function scope(ctx, x, y, k, t, lit) {
  const tone = (hex) => pale(hex, 1 - lit);
  const [metal, light, dark] = [tone('#3b3e9c'), tone('#b0adf2'), tone('#15143f')];
  const brass = [tone('#d99f36'), tone('#fff2c0'), tone('#6a3f24')];
  const round = (c, path, colour, left, right, low = 0.7) => form(c, path, colour, sh(right, 0, mix(right, left, 0.45), 0, colour === brass[0] ? brass[2] : dark, 0.9), sh(left, 0, mix(left, right, 0.42), 0, colour === brass[0] ? brass[1] : light, low + 0.1));
  const AXIS = -34;
  scaled(ctx, x, y, k, (c) => {
    halo(c, -10, 6, 300, '#ffc684', 0.75 * lit, { flat: 0.2, op: 'source-over', grain: 0.2 });
    halo(c, AXIS, 4, 190, '#ffe6b4', 0.75 * lit, { flat: 0.17, op: 'source-over', grain: 0.2 });
    halo(c, 4, 1, 160, mixHex('#1b1846', '#5a3a5e', Math.round(8 * lit) / 8), 0.9, { flat: 0.09, op: 'source-over', grain: 0.3 });
    // the light above it, in the fog
    if (lit > 0) {
      c.save();
      c.globalCompositeOperation = 'screen';
      const beam = c.createLinearGradient(0, -306, 0, -470);
      beam.addColorStop(0, rgba('#ffdc98', 0.6 * lit));
      beam.addColorStop(1, rgba('#ffdc98', 0));
      c.fillStyle = beam;
      c.beginPath();
      trace(c, [[AXIS - 11, -308], [AXIS + 11, -308], [AXIS + 46, -470], [AXIS - 46, -470]]);
      c.fill();
      c.restore();
    }
    // the arm goes up behind everything else
    form(c, limb([[66, -22], [92, -78], [94, -146], [72, -206], [22, -238]], [23, 20, 18, 18, 21], 60), metal, sh(122, 0, 84, 0, dark, 0.9), sh(40, -252, 78, -190, light, 0.7), sh(0, -4, 0, -50, dark, 0.6));
    form(c, limb([[80, -60], [87, -110], [82, -160]], [1, 2.2, 1], 20), rgba(light, 0.6));
    // the foot
    form(c, (q) => blob(q, [[-104, 0, 1], [-106, -14], [-92, -25], [-30, -28], [30, -30], [78, -40], [104, -28], [110, -12], [108, 0, 1]], { k: 0.4 }), metal, sh(0, 4, 0, -24, dark, 0.9), sh(-108, -34, -50, -10, light, 0.85));
    form(c, (q) => blob(q, [[-94, -24], [-30, -29], [30, -31], [72, -39], [20, -25], [-40, -21]], { k: 0.4 }), rgba(light, 0.55));
    // the lamp in the foot, and its light up to the glass
    round(c, (q) => q.roundRect(AXIS - 24, -46, 48, 20, 4), brass[0], AXIS - 25, AXIS + 25);
    form(c, (q) => blob(q, [[AXIS - 17, -46, 1], [AXIS - 13, -54], [AXIS, -58], [AXIS + 13, -54], [AXIS + 17, -46, 1]], { k: 0.45 }), mixHex('#6c6888', '#fff6d6', Math.round(12 * lit) / 12), sh(AXIS + 18, 0, AXIS, 0, tone('#c98a3a'), 0.5));
    if (lit > 0) {
      c.save();
      c.globalCompositeOperation = 'screen';
      form(c, [[AXIS - 15, -54], [AXIS + 15, -54], [AXIS + 9, -114], [AXIS - 9, -114]], rgba('#ffe7b0', 0.85 * lit));
      c.restore();
      halo(c, AXIS, -58, 84, '#ffc870', 0.95 * lit, { grain: 0.2 });
    }
    round(c, [[AXIS - 20, -100], [AXIS + 20, -100], [AXIS + 13, -84], [AXIS - 13, -84]], brass[0], AXIS - 20, AXIS + 20);
    // the stage, with a slip of glass on it
    form(c, [[-100, -113], [52, -113], [58, -120], [-92, -120]], tone('#8784d8'));
    form(c, (q) => q.roundRect(-102, -114, 160, 13, 4), metal, sh(0, -99, 0, -110, dark, 0.85), sh(-104, 0, -40, 0, light, 0.8));
    form(c, [[AXIS - 44, -119], [AXIS + 40, -119], [AXIS + 45, -124], [AXIS - 38, -124]], tone('#bfeaf6'), orb(AXIS + 2, -121, 20, tone('#fffbe6'), lit), sh(AXIS - 46, 0, AXIS - 20, 0, '#ffffff', 0.4));
    form(c, (q) => blob(q, [[AXIS - 10, -121.5], [AXIS - 3, -123.6], [AXIS + 8, -123], [AXIS + 12, -121], [AXIS + 2, -119.6]], { k: 0.5 }), tone('#a83a62'));
    form(c, limb([[AXIS - 40, -118], [AXIS - 26, -126]], [1.6, 1.4], 8), light);
    // what looks at it: three lenses on their disc
    for (const [lean, long, wide] of [[0.62, 40, 8], [-0.66, 32, 7]]) {
      c.save();
      c.translate(AXIS, -188);
      c.rotate(lean);
      round(c, (q) => q.roundRect(-wide, 8, 2 * wide, long, 2), tone('#77749a'), -wide, wide);
      round(c, (q) => q.roundRect(-wide * 0.62, long + 6, 1.24 * wide, 7, 2), brass[0], -wide * 0.62, wide * 0.62);
      c.restore();
    }
    round(c, (q) => q.roundRect(AXIS - 11, -184, 22, 34, 2), tone('#a7a4c8'), AXIS - 11, AXIS + 11);
    round(c, (q) => q.roundRect(AXIS - 12, -170, 24, 6, 1.5), brass[0], AXIS - 12, AXIS + 12);
    round(c, [[AXIS - 9, -150], [AXIS + 9, -150], [AXIS + 5.4, -131], [AXIS - 5.4, -131]], brass[0], AXIS - 9, AXIS + 9);
    if (lit > 0) halo(c, AXIS, -124, 40, '#fff0c0', 0.85 * lit, { flat: 0.7, grain: 0.15 });
    round(c, (q) => q.roundRect(AXIS - 26, -196, 52, 13, 5), brass[0], AXIS - 26, AXIS + 26);
    // the head and its tube
    form(c, (q) => blob(q, [[AXIS - 26, -196, 1], [AXIS - 29, -224], [AXIS - 22, -246], [40, -252], [56, -232], [44, -206], [AXIS + 26, -196, 1]], { k: 0.38 }), metal, sh(0, -192, 0, -226, dark, 0.8), sh(AXIS - 30, -250, 10, -216, light, 0.85));
    round(c, (q) => q.roundRect(AXIS - 16, -290, 32, 46, 3), metal, AXIS - 16, AXIS + 16);
    round(c, (q) => q.roundRect(AXIS - 18, -262, 36, 6, 2), brass[0], AXIS - 18, AXIS + 18);
    round(c, (q) => q.roundRect(AXIS - 13, -309, 26, 21, 3), brass[0], AXIS - 13, AXIS + 13);
    form(c, (q) => q.ellipse(AXIS, -309, 13, 3.6, 0, 0, TURN), mixHex('#1b1a48', '#fff3cc', Math.round(12 * lit) / 12));
    if (lit > 0) halo(c, AXIS, -310, 44, '#ffd890', 0.85 * lit, { grain: 0.2 });
    // the two wheels to focus it
    for (const [px, py, r] of [[84, -128, 22], [90, -74, 13]]) {
      form(c, (q) => q.arc(px + 2, py + 3, r, 0, TURN), rgba(dark, 0.6));
      form(c, (q) => q.arc(px, py, r, 0, TURN), brass[0], sh(px + r, py + r, px - 0.2 * r, py - 0.2 * r, brass[2], 0.85), sh(px - r, py - r, px, py, brass[1], 0.8));
      for (let i = 0; i < 22; i++) { const angle = (i / 22) * TURN; form(c, limb([[px + 0.84 * r * Math.cos(angle), py + 0.84 * r * Math.sin(angle)], [px + 0.98 * r * Math.cos(angle), py + 0.98 * r * Math.sin(angle)]], [0.7, 0.7], 4), rgba(brass[2], 0.7)); }
      form(c, (q) => q.arc(px, py, 0.5 * r, 0, TURN), brass[0], sh(px + 0.5 * r, py + 0.5 * r, px - 0.2 * r, py - 0.2 * r, brass[1], 0.7), sh(px - 0.5 * r, py - 0.5 * r, px, py, brass[2], 0.6));
    }
  });
}

// ── the grey stretch from near ──
const FOG = '#a9a0c0'; // the fog of an evening, not of a morning: the two lights have to be the brightest things down here
const sky = () => memo('sky over the grey stretch', () => plate(W + 120, 1120, (x, y) => clamp(y / 1100 + 0.022 * Math.sin(x / 260) + 0.014 * Math.sin(x / 97 + 2)), [[0, '#25225a'], [0.36, '#40387c'], [0.62, '#635796'], [0.82, '#8f83ae'], [0.93, FOG], [1, FOG]], { grain: 0.2, seed: 2374 }));
/** The hills at both ends of the dead stretch. The road goes on there, and its lamps burn */
const hillsBeyond = () => art('hills beyond the grey stretch', 2700, 300, (c) => {
  const random = prng(2376);
  form(c, (q) => blob(q, [[0, 262, 1], [0, 120], [180, 84], [430, 96], [700, 170], [980, 226], [1350, 244], [1700, 226], [1980, 160], [2240, 78], [2480, 62], [2700, 88], [2700, 262, 1]], { k: 0.5 }), '#7d72a2', sh(0, 262, 0, 120, FOG, 0.95));
  for (const [x, y, h] of [[130, 92, 62], [170, 88, 74], [212, 90, 66], [2330, 72, 78], [2378, 68, 90], [2424, 66, 74], [2600, 74, 70]]) form(c, (q) => q.ellipse(x, y - 0.42 * h, 0.2 * h, 0.52 * h, 0, 0, TURN), '#6b6094', sh(0, y, 0, y - 0.6 * h, '#867ba8', 0.7));
  for (const [a, b, d, e] of [[[60, 116], [300, 110], [560, 160], [800, 214]], [[1880, 214], [2080, 150], [2280, 104], [2640, 92]]]) {
    const at = (u) => [0, 1].map((axis) => (1 - u) ** 3 * a[axis] + 3 * (1 - u) ** 2 * u * b[axis] + 3 * (1 - u) * u * u * d[axis] + u ** 3 * e[axis]);
    const line = Array.from({ length: 13 }, (_, i) => at(i / 12));
    form(c, limb(line.map(([x, y]) => [x, y + 9]), [9, 7, 7, 9], 60), '#40377c', sh(0, 60, 0, 230, '#6c6298', 0.5));
    for (const [x, y] of line) {
      form(c, limb([[x, y + 4], [x, y - 14]], [1.3, 1.1], 4), '#3a3174');
      halo(c, x, y - 15, 25 + 6 * random(), '#ffb24e', 0.95, { op: 'source-over', grain: 0.2 });
      form(c, (q) => q.arc(x, y - 15, 3.2, 0, TURN), '#fff0c0');
    }
  }
}, 1);
const fogBank = () => soft('fog on the grey stretch', 1100, 260, (c) => {
  for (const [x, y, r, flat, a] of [[330, 140, 300, 0.24, 0.6], [640, 120, 340, 0.2, 0.7], [520, 165, 220, 0.28, 0.6], [830, 150, 230, 0.22, 0.5]]) halo(c, x, y, r, '#c2bad4', a, { flat, op: 'source-over', grain: 0.1 });
}, 10, 4);
const CRACKS = () => memo('cracks of the dead road', () => {
  const random = prng(2377);
  return Array.from({ length: 19 }, (_, i) => {
    let [x, z, way] = [-4.6 + 0.78 * i + 0.5 * random(), 2.1 + 6.4 * random(), TURN * random()];
    const line = [[x, z]];
    for (let n = 0; n < 5; n++) { way += 1.7 * (random() - 0.5); x += 0.36 * Math.cos(way); z += 0.42 * Math.sin(way); line.push([x, Math.max(1.4, z)]); }
    return { line, weed: random() < 0.6, wide: 0.012 + 0.014 * random() };
  });
});
function tuft(ctx, see, x, z, high, seed, colours, t) {
  const [px, py, k, deep] = see([x, 0, z]);
  if (deep < 0.3 || px < -260 || px > W + 260 || py > H + 1.2 * high * k || py < -40) return;
  const random = prng(seed);
  for (let i = 0; i < 9; i++) {
    const lean = -0.8 + 1.6 * random() + 0.05 * Math.sin(1.1 * t + seed + i);
    const tall = high * k * (0.5 + 0.5 * random());
    const from = px + 0.16 * high * k * (random() - 0.5);
    form(ctx, limb([[from, py + 2], [from + 0.3 * lean * tall, py - 0.6 * tall], [from + 0.9 * lean * tall, py - tall * (1 - 0.25 * lean * lean)]], [0.028 * high * k, 0.022 * high * k, 0.004 * high * k], 12), colours[i % colours.length]);
  }
}
/** The asphalt and what lies on it */
export function asphalt(ctx, see, t) {
  const cam = see.at[0];
  const horizon = see([cam, HIGH, 5000])[1];
  const flat = (x0, x1, z0, z1) => [[x0, z1], [x1, z1], [x1, z0], [x0, z0]].map(([x, z]) => see([x, 0, z]).slice(0, 2));
  form(ctx, (c) => c.rect(-60, horizon - 1, W + 120, H + 180 + Math.max(0, -horizon)), '#8a82a8', sh(0, horizon, 0, horizon + 150, FOG, 1));
  const [far, near] = [see([cam, 0, 9.4])[1], see([cam, 0, 2.2])[1]];
  form(ctx, flat(cam - 26, cam + 26, STANDING.kerb, 9.4), '#6f698e', sh(0, far, 0, mix(far, near, 0.5), '#8f88aa', 0.95), sh(0, near + 60, 0, mix(far, near, 0.42), '#454070', 0.85), (c) => {
    for (const [x, z, wide, tone] of [[-2.4, 6.4, 1.5, '#7f799c'], [1.7, 3.3, 1.2, '#5b557c'], [4.6, 7.2, 1.8, '#7f799c'], [6.6, 3.7, 1.4, '#5b557c'], [-0.6, 2.7, 0.9, '#5f5984']]) { const [px, py, k] = see([x, 0, z]); halo(c, px, py, wide * k, tone, 0.7, { flat: clamp(HIGH / z + 0.5 * Math.abs(see.pitch)), op: 'source-over', grain: 0.5 }); }
  });
  for (const [from, to] of [[1.06, 1.2], [8.98, 9.14]]) form(ctx, flat(cam - 26, cam + 26, from, to), rgba('#c9c2dc', 0.7));
  for (let i = 0; i < 9; i++) { const x = -6.4 + 2.3 * i; form(ctx, flat(x, x + 1.15, 5.52, 5.7), rgba('#c9c2dc', 0.75)); }
  for (const [i, { line, weed, wide }] of CRACKS().entries()) {
    const points = line.map(([x, z]) => see([x, 0, z]));
    if (points.some((point) => point[3] < 0.5)) continue;
    form(ctx, limb(points.map(([x, y]) => [x, y]), points.map(([, , k], n) => Math.max(0.5, wide * k * (n === 0 || n === points.length - 1 ? 0.25 : 1) * clamp(HIGH / line[n][1] + 0.25))), 22), rgba('#363158', 0.85));
    if (weed) tuft(ctx, see, line[2][0], line[2][1], 0.16, 40 + i, ['#484370', '#5d5884', '#524d7a'], t);
  }
}
/** How far the two lights have gone out: the lamp over the couch, the one in the microscope */
const outAt = (t, q) => [smooth(q.treated + 0.16, q.treated + 0.46, t), smooth(q.tested + 0.18, q.tested + 0.46, t)];
/** How bright they are. Each of them flickers once before it goes out */
const awakeAt = (t, q) => (1 - 0.35 * smooth(q.treated, q.treated + 0.06, t) * (1 - smooth(q.treated + 0.06, q.treated + 0.14, t))) * (1 - outAt(t, q)[0]);
const litAt = (t, q) => (1 - 0.35 * smooth(q.tested + 0.02, q.tested + 0.08, t) * (1 - smooth(q.tested + 0.08, q.tested + 0.16, t))) * (1 - outAt(t, q)[1]);
/** The two things that are left on the road. grown 0..1 = how far they have come out of the ground */
export function lastLights(ctx, t, q, { see = roadLens(t, q), grown = 1 } = {}) {
  if (grown <= 0) return;
  const [cx, cy, ck] = see([0, 0, NEAR]);
  if (cx > -700 && cx < W + 700) couch(ctx, cx, cy, ck * UNIT * grown, t, awakeAt(t, q), smooth(q.treated + 0.2, q.treated + 0.72, t));
  const [mx, my, mk] = see([SCOPE_X, 0, NEAR]);
  if (mx > -700 && mx < W + 700) scope(ctx, mx, my, 0.85 * mk * UNIT * grown, t, litAt(t, q)); // so that we see all of it, also the light that comes out at the top
}
/** The van that is caught, as soon as it has come to rest */
function caughtVan(ctx, t, q, see) {
  if (t < q.stop) return;
  const [x, y, k] = see([VAN_X, 0, VAN_Z]);
  ctx.save();
  ctx.translate(x, y);
  drawTheVan(ctx, (STAND.vanSize * GROWS * k * VAN_Z) / F, 1, downAt(t, q) > 0.05);
  ctx.restore();
}
/** Everything down there. air 0..1 = the sky and the fog lie over the picture of the whole road, clear 0..1 = the road comes out of the fog, look = as in roadLens() */
export function onTheRoad(ctx, t, q, { air = 1, clear = 1, look = {} } = {}) {
  const see = roadLens(t, q, look);
  const cam = see.at[0];
  const horizon = see([cam, HIGH, 5000])[1];
  ctx.save();
  ctx.globalAlpha *= air;
  form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), FOG);
  if (horizon > -20) ctx.drawImage(sky(), -60, horizon - 1100);
  ctx.restore();
  if (clear > 0) {
    ctx.save();
    ctx.globalAlpha *= clear;
    if (horizon > -20) ctx.drawImage(hillsBeyond(), -420 - 22 * cam, horizon - 258);
    asphalt(ctx, see, t);
    for (let i = 0; i < 7; i++) { // the dead lamps on the far side
      const [x, y, k] = see([-5.2 + 3.1 * i, 0, 9.9]);
      const high = 3.6 * k;
      if (x > -200 && x < W + 200 && y > -20) ctx.drawImage(deadPost(), x - 0.24 * high, y - 1.14 * high, 0.6 * high, 1.2 * high);
    }
    if (horizon > -400) for (const [x, up, wide, a, speed, moves] of [[-300, 30, 1300, 0.85, 12, 150], [900, 44, 1500, 0.9, -9, 150]]) fogAt(ctx, x + speed * (t - q.a) - moves * cam, horizon + up, wide, a);
    ctx.restore();
  }
  caughtVan(ctx, t, q, see);
  if (clear > 0 && horizon > -400) {
    ctx.save();
    ctx.globalAlpha *= clear;
    for (const [x, up, wide, a, speed, moves] of [[-520, 150, 1500, 0.7, 20, 230], [760, 176, 1500, 0.8, 14, 230], [1900, 160, 1500, 0.7, 17, 230]]) fogAt(ctx, x + speed * (t - q.a) - moves * cam, horizon + up, wide, a);
    ctx.restore();
  }
  // the light in front of us goes out, and the fog around it gets dark, too. Before the microscope, that still burns, it is bright again
  const night = 0.28 * clear * mix(...outAt(t, q), smooth(...q.travel, t));
  if (night > 0) form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), rgba('#17133f', night));
  lastLights(ctx, t, q, { see });
  if (clear > 0) {
    ctx.save();
    ctx.globalAlpha *= clear;
    for (const [i, [x, z, high]] of [[-1.55, 2.62, 0.3], [-1.2, 2.5, 0.22], [1.72, 2.55, 0.26], [2.1, 2.45, 0.34], [2.9, 2.6, 0.24], [5.1, 2.5, 0.3], [5.42, 2.62, 0.22]].entries()) tuft(ctx, see, x, z, high, 70 + i, ['#2a2750', '#37335f', '#201d44'], t);
    ctx.restore();
  }
}
const deadPost = () => art('dead street lamp', 60, 120, (c) => {
  c.drawImage(lampPost(), 0, 0, 60, 120);
  c.globalCompositeOperation = 'source-atop';
  c.fillStyle = rgba('#6e6791', 0.86);
  c.fillRect(0, 0, 60, 120);
}, 4);
function fogAt(ctx, x, y, wide, a) {
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.drawImage(fogBank(), x, y - 0.12 * wide, wide, 0.236 * wide);
  ctx.restore();
}
