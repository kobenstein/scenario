// Matt Kaeberlein and his old dog, the two people of rows 6.03 to 6.15. The dog has a grey muzzle and is drawn from the side and from the front.
import { circlePts, dress, form, limb, mix, scaled } from '../../../../bausatz/index.mjs';
import { smooth } from './e_kit.mjs';
import { body, fade, rim } from './signs.mjs';

export const MATT = dress(['#6d3a78', '#ffc9a0', '#341a4c'], 'light', { hair: '#8d8a9c' });
const FUR = '#8a5a48';
const FUR_LIT = '#ffd3a0';
const FUR_DARK = '#3c2140';
const GREY = '#e2dbe2';
const leg = (c, x, top, swing, near, bend = 0) => {
  const foot = [x + 62 * swing, -4 - 22 * Math.max(0, bend)];
  const path = limb([[x, top], [x + 26 * swing - 8, top * 0.5], foot], [27, 15, 13], 18);
  form(c, path, near ? FUR : '#5e3a44', fade(foot[0] - 14, 0, foot[0] + 22, 0, FUR_DARK, 0.5));
  form(c, (q) => q.ellipse(foot[0] + 9, foot[1], 23, 11, 0, 0, 7), near ? GREY : '#a79aae');
};
/**
 * dog(ctx, x, y, h, options): an old dog from the side, facing right, (x, y) = the ground between its feet, h = px from there to its ears.
 * ph = walk cycle, amp 0..1 · sit 0..1 · nod −1 down … 1 up · t = the tail wags, wag 0..1 · side of the light −1 | 1 · wind 0..1 = ears and fur fly · flip = faces left
 */
export function dog(ctx, x, y, h, { t = 0, ph = 0, amp = 0, sit = 0, nod = 0, wag = 0.5, side = 1, wind = 0, flip = false } = {}) {
  const light = flip ? -side : side;
  scaled(ctx, x, y, h / 400, (c) => {
    form(c, (q) => q.ellipse(0, 0, 200, 16, 0, 0, 7), 'rgba(30,14,60,.3)');
    const wave = (p) => amp * Math.sin((ph + p) * 2 * Math.PI);
    const back = 150 * sit; // its hind part sinks to the ground
    const breath = 3 * Math.sin(t * 2.2);
    const tail = Math.sin(t * 8) * 0.35 * wag;
    form(c, limb([[-150, -200 + back * 0.75], [-215, mix(-215, -60, sit) - 60 * tail], [-262, mix(-262, -40, sit) - 110 * tail]], [18, 14, 7], 20), FUR, fade(-270, -260, -150, -160, FUR_LIT, 0.5));
    if (sit < 0.5) { leg(c, -118, -170, wave(0.5), false, wave(0.75)); leg(c, 108, -170, wave(0), false, wave(0.25)); }
    else leg(c, 128, -200, -0.1, false);
    const trunk = smooth([[-176, -196 + back], [-120, -258 + back * 0.8 - breath], [20, -262 + back * 0.12 - breath], [132, -272], [176, -224], [158, -150], [60, mix(-116, -90, sit)], [-90, mix(-124, -14, sit)], [-172, mix(-140, -24, sit)]]);
    body(c, trunk, FUR, fade(190 * light, -260, -60 * light, -150, FUR_LIT, 0.7), fade(0, -90, 0, -190, FUR_DARK, 0.75), rim(trunk, FUR_DARK, 9, 0.4));
    if (sit < 0.5) { leg(c, -140, -170, wave(0), true, wave(0.25)); leg(c, 128, -170, wave(0.5), true, wave(0.75)); }
    else { body(c, circlePts(-104, -64, 72, 50), FUR, fade(-104 + 70 * light, -120, -120, -50, FUR_LIT, 0.55)); form(c, (q) => q.ellipse(-46, -12, 54, 14, 0, 0, 7), GREY); leg(c, 146, -200, 0, true); }
    // neck and head
    const [hx, hy] = [196, -322 - 34 * nod + 3 * Math.sin(ph * 4 * Math.PI) * amp];
    const neck = limb([[118, -214], [160, -268], [hx - 14, hy + 6]], [62, 46, 40], 20);
    body(c, neck, FUR, fade(190 * light, -300, 100, -220, FUR_LIT, 0.6));
    c.save();
    c.translate(hx, hy);
    c.rotate(-0.42 * nod + 0.06);
    const head = smooth([[-52, -10], [-36, -52], [14, -62], [48, -34], [112, -14], [124, 12], [106, 32], [40, 40], [-24, 38]]);
    body(c, head, FUR, fade(80 * light, -60, -30 * light, 20, FUR_LIT, 0.65));
    const muzzle = smooth([[34, -22], [76, -22], [114, -12], [125, 12], [106, 33], [56, 42], [26, 26]]);
    body(c, muzzle, GREY, fade(70, 44, 70, -10, '#8f86a4', 0.6));
    form(c, smooth([[-6, -30], [16, -40], [34, -30], [20, -22]]), GREY); // grey brow, the eye is only a dark spot under it
    form(c, circlePts(18, -18, 5.5, 16), '#1c1030');
    form(c, (q) => q.ellipse(119, 0, 12, 10, 0, 0, 7), '#1c1030');
    const fly = 34 * wind * (0.8 + 0.2 * Math.sin(t * 13));
    const ear = smooth([[-34, -44], [-2, -50], [-6 - fly * 0.6, 6 - fly * 0.8], [-30 - fly * 1.6, 42 - fly * 1.5], [-58 - fly, 20 - fly * 0.8]]);
    body(c, ear, '#5e3a44', fade(0, -50, -50, 20, FUR_LIT, 0.45));
    c.restore();
    form(c, limb([[128, -250], [168, -232], [196, -262]], [9, 9, 9], 16), '#d9a13c'); // its collar
  }, 0, flip);
}
/** Its snout and paws from above, resting at the edge of something, (x, y) = the tip of its nose, h = px of the head, it points along rot */
export function snoutFromAbove(ctx, x, y, h, rot, t) {
  scaled(ctx, x, y, h / 300, (c) => {
    const sniff = 5 * Math.sin(t * 9) * Math.max(0, Math.sin(t * 1.3));
    c.translate(0, sniff);
    for (const side of [-1, 1]) body(c, smooth([[side * 62, 190], [side * 118, 210], [side * 134, 320], [side * 84, 330]]), '#5e3a44', fade(120 * side, 200, 70 * side, 300, FUR_LIT, 0.4));
    const skull = smooth([[0, 60], [54, 92], [92, 190], [96, 300], [60, 420], [-60, 420], [-96, 300], [-92, 190], [-54, 92]]);
    body(c, skull, FUR, fade(90, 80, -50, 260, FUR_LIT, 0.65), rim(skull, FUR_DARK, 14, 0.5));
    const muzzle = smooth([[0, 0], [42, 16], [58, 80], [50, 160], [0, 190], [-50, 160], [-58, 80], [-42, 16]]);
    body(c, muzzle, GREY, fade(50, 0, -40, 160, '#ffffff', 0.7), rim(muzzle, '#8f86a4', 12, 0.6));
    form(c, (q) => q.ellipse(0, 14, 26, 17, 0, 0, 7), '#1c1030', fade(12, 0, -6, 20, '#8d7fae', 0.7));
  }, rot);
}
