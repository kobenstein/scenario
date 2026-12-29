// Station C: the mouse that sits in the light of the projector, and the three pictures over the mantelpiece.
import { hand, makeThing, board, POSE, space, turnedBody } from '../../../../bausatz/hands.mjs';
import { art, blob, circlePts, dress, form, halo, limb, mixHex, P, personF, prng, scaled, spline } from '../../../../bausatz/index.mjs';
import { body, fade, relief, rim } from './signs.mjs';
import { box, near } from './c_kit.mjs';

const smooth = (points) => (c) => blob(c, points);
const open = (points) => (c) => blob(c, points, { close: false });

// ── the mouse, 100 units high at its back, looking to the right, feet at y = 0 ──
const MOUSE = [[-92, 0, 1], [-112, -34], [-98, -78], [-52, -104], [-2, -98], [34, -84], [58, -86], [86, -72], [116, -44], [121, -36], [112, -29], [84, -24], [66, -18], [70, 0, 1]];
/** The mouse, (x, y) = the ground under it, size = px of its back. flat = only the silhouette in this colour. breath with t */
export function mouse(ctx, x, y, size, { t = 0, flat = null } = {}) {
  scaled(ctx, x, y, size / 100, (c) => {
    const breath = 1.6 * Math.sin(t * 5.2);
    const sniff = 1.5 * Math.sin(t * 11) * Math.max(0, Math.sin(t * 1.7));
    const outline = MOUSE.map(([px, py, corner], i) => [px + (i > 6 && i < 12 ? sniff : 0), py - (i > 0 && i < 5 ? breath : 0), corner]);
    const tail = spline([[-96, -8], [-140, -4], [-190, -14 + 4 * Math.sin(t * 1.3)], [-236, -4], [-262, -20 + 6 * Math.sin(t * 1.3 + 1)]], 24);
    const [fur, lit, dark] = flat ? [flat, flat, flat] : ['#6d6484', '#ffe9bd', '#241c46'];
    form(c, limb(tail, [6, 5, 3.6, 2.4, 1.2]), flat ?? '#a0788a', ...(flat ? [] : [fade(0, 0, 0, -14, '#33244e', 0.7)]));
    const ear = (ex, ey, r, back) => form(c, (q) => q.ellipse(ex, ey, r * 0.86, r, 0.3, 0, 7), back ? mixHex(fur, dark, 0.4) : fur, ...(flat ? [] : [fade(ex + r, ey + r, ex - r * 0.3, ey - r * 0.4, '#a9727c', 0.85), rim((q) => q.ellipse(ex, ey, r * 0.86, r, 0.3, 0, 7), lit, 6, 0.8)]));
    ear(72, -100, 20, true);
    if (flat) {
      form(c, smooth(outline), flat);
      ear(48, -104, 24);
      return;
    }
    body(c, smooth(outline), fur, fade(0, 6, 0, -62, dark, 0.95), fade(130, 0, 10, -20, dark, 0.35), rim(open(outline.slice(1, 8)), lit, 26, 0.85, { open: true }), (q) => { // fur: short strokes along the back
      const random = prng(12);
      q.lineCap = 'round';
      for (let i = 0; i < 260; i++) {
        const [fx, fy] = [-104 + random() * 190, -96 + random() * 92];
        q.strokeStyle = random() < 0.5 ? '#a79ab8' : '#3a305c';
        q.globalAlpha = 0.34;
        q.lineWidth = 1.5;
        q.beginPath();
        q.moveTo(fx, fy);
        q.lineTo(fx - 8 - 4 * random(), fy + 4 + 5 * random());
        q.stroke();
      }
    });
    const haunch = [[-96, -14], [-86, -54], [-48, -66], [-18, -42], [-22, -8], [-40, 0]];
    body(c, smooth(haunch), fur, fade(0, 4, 0, -40, dark, 0.9), rim(open(haunch.slice(1, 4)), '#cbbcd0', 13, 0.7, { open: true }));
    form(c, smooth([[-66, 2, 1], [-60, -9], [-20, -8], [-8, 2, 1]]), '#b98a92', fade(0, 3, 0, -8, '#4a3058', 0.7));
    form(c, smooth([[52, 2, 1], [54, -14], [68, -14], [84, 0, 1]]), '#b98a92', fade(0, 3, 0, -10, '#4a3058', 0.7));
    ear(48, -104, 24);
    form(c, (q) => q.arc(91, -55, 5.6, 0, 7), '#0b0a22');
    form(c, (q) => q.arc(89.4, -57.4, 1.9, 0, 7), P.g0);
    form(c, (q) => q.arc(119 + sniff, -39, 4, 0, 7), '#c98d92');
    c.strokeStyle = '#ffe9bd';
    c.globalAlpha *= 0.65;
    c.lineWidth = 1;
    for (const [dx, dy] of [[34, -12], [40, 0], [34, 12], [-4, 20]]) {
      c.beginPath();
      c.moveTo(108, -38);
      c.quadraticCurveTo(108 + dx * 0.6, -38 + dy * 0.4 + sniff, 108 + dx, -38 + dy + 2 * sniff);
      c.stroke();
    }
  });
}

// ── three pictures, each 400 × 710 ──
export const PANEL = { w: 400, h: 710 };
const whole = box(0, 0, PANEL.w, PANEL.h);
/** Somebody asleep under a blanket as big as a hill, the moon in the window. breath with t */
export function sleepPanel(c, t) {
  c.drawImage(art('c panel sleep', PANEL.w, PANEL.h, (q) => {
    form(q, whole, '#101a56', fade(0, 0, 0, 520, '#0a0f36', 0.9));
    form(q, box(196, 40, 160, 236), '#2c4cae', fade(196, 280, 330, 40, '#132a78', 0.9));
    form(q, (p) => p.arc(292, 122, 42, 0, 7), P.g0, fade(330, 160, 280, 110, P.g2, 0.7));
    halo(q, 292, 122, 210, '#bcd0ff', 0.55);
    for (const [x, y, w, h] of [[188, 32, 176, 10], [188, 274, 176, 14], [188, 32, 10, 250], [354, 32, 10, 250], [272, 40, 7, 236], [196, 152, 160, 7]]) form(q, box(x, y, w, h), '#070b2c');
    form(q, box(0, 560, 400, 150), '#0b1140', fade(0, 560, 0, 640, '#1f2f80', 0.6));
    const board = (p) => p.roundRect(-20, 330, 60, 300, 14);
    body(q, board, '#4a3560', fade(44, 0, 0, 0, '#c9a7a0', 0.6));
    const pillow = [[24, 470], [60, 436], [150, 440], [176, 480], [158, 520], [50, 526]];
    body(q, smooth(pillow), '#a8b4e2', fade(0, 530, 0, 460, '#3b4796', 0.9), rim(open(pillow.slice(1, 4)), '#f2f5ff', 14, 0.9, { open: true }));
    // the head lies on its side, face to the window
    form(q, (p) => p.ellipse(112, 444, 42, 34, -0.2, 0, 7), '#b67d57', fade(112, 486, 116, 430, '#5a3a4a', 0.9), fade(160, 410, 124, 440, '#ffd9b0', 0.9));
    form(q, smooth([[70, 452], [66, 420], [92, 400], [122, 404], [112, 424], [96, 440], [88, 466]]), '#0c1036', fade(130, 390, 96, 430, '#5668c0', 0.7));
  }, 1.5), 0, 0, PANEL.w, PANEL.h);
  const up = 5 * Math.sin(t * 1.25);
  const hill = [[96, 720, 1], [104, 560], [140, 486], [196, 420 - up], [268, 384 - up * 1.4], [336, 416 - up], [420, 500], [440, 720, 1]];
  form(c, whole, null, (q) => {
    body(q, smooth(hill), '#2a3f9e', fade(100, 700, 260, 440, '#0f1650', 0.95), rim(open(hill.slice(2, 7)), '#cdd9ff', 56, 0.85, { open: true }));
    for (const line of [[[200, 440 - up], [226, 540], [214, 710]], [[300, 410 - up], [306, 530], [330, 710]], [[150, 500], [160, 600], [140, 710]]]) rim(open(line), '#121a5c', 17, 0.7, { open: true, fall: 1 })(q);
  });
}
const LIFTER = dress('plum', 'brown', { hair: '#1a1030' });
/** A woman has a bar over her head, seen from low down against the morning. up 0..1 = how high the bar is */
export function trainPanel(c, t, up) {
  c.drawImage(art('c panel train', PANEL.w, PANEL.h, (q) => {
    form(q, whole, '#e0803a', fade(0, 0, 0, 430, '#6a2f5e', 0.95), fade(0, 720, 0, 380, '#ffd58a', 0.85));
    form(q, (p) => p.arc(200, 470, 150, 0, 7), '#ffeeb6', fade(200, 640, 200, 420, '#f7b75a', 0.9));
    halo(q, 200, 470, 330, '#ffdf98', 0.5);
    form(q, box(0, 628, 400, 90), '#3a1f50', fade(0, 626, 0, 690, '#c9743e', 0.8));
  }, 1.5), 0, 0, PANEL.w, PANEL.h);
  const bar = 330 - 188 * up + 3 * Math.sin(t * 7) * up;
  form(c, whole, null, (q) => {
    const bend = 1 - up;
    personF(q, 200, 664, 440, { t, look: LIFTER, hair: 'bun', arms: 'none', short: 1, nod: 0.2 * up, l: 0.8, r: 0.8, shade: 0.9, sit: 0.18 * bend });
    const drop = 0.18 * bend * 94;
    for (const s of [-1, 1]) {
      const [sx, sy] = [200 + s * 44, 326 + drop];
      const [hx, hy] = [200 + s * 74, bar + 6];
      const elbow = [200 + s * (92 + 26 * bend), (sy + hy) / 2 + 22 * bend];
      const arm = limb([[sx, sy], elbow, [hx, hy]], [20, 17, 12]);
      form(q, arm, LIFTER.coat[0], fade(200 + s * 130, 0, 200 + s * 70, 0, '#ffcf8a', 0.9), fade(200, 0, 200 + s * 74, 0, LIFTER.coat[2], 0.8));
      form(q, (p) => p.arc(hx, hy - 4, 12, 0, 7), LIFTER.skin[0], fade(hx + s * 14, 0, hx - s * 4, 0, '#ffd598', 0.8));
    }
    form(q, box(-20, bar - 4, 440, 8), '#2a1d4a', fade(0, bar + 6, 0, bar - 6, '#ffd9a0', 0.6));
    for (const s of [-1, 1]) {
      for (const [dx, tall, wide] of [[116, 150, 26], [146, 176, 28]]) {
        const slab = (p) => p.roundRect(200 + s * dx - (s < 0 ? wide : 0), bar - tall / 2, wide, tall, 9);
        body(q, slab, '#1d1748', fade(200 + s * (dx - 10), 0, 200 + s * (dx + 34), 0, '#ffbf74', 0.8), rim(slab, '#0b0b2c', 4, 0.6));
      }
    }
  });
}
const KNIFE = makeThing({ long: 760 }, (c, { tilt, turn, light, shade }) => {
  const view = space({ tilt, turn });
  board(c, { ...view, at: (x, y, z) => view.at(x + 300, y, z) }, [560, 120, 8], { corner: 30, colours: ['#b9c6ea', '#ffffff', '#4f5fa8'], light, shade });
  return turnedBody(c, view, [[-300, 26], [-260, 34], [40, 30]], { colours: ['#4a2f52', '#c98f7a', '#1a1236'], light, shade });
}).held();
const COOK = dress('slate', 'tan', { hair: '#20142e' });
/** Hands at a cutting board from right above. cut = phase of the knife */
export function foodPanel(c, t, cut) {
  c.drawImage(art('c panel food', PANEL.w, PANEL.h, (q) => {
    form(q, whole, '#123c46', fade(400, 710, 120, 160, '#071c2e', 0.95), fade(0, 0, 200, 260, '#2f7a70', 0.7));
    q.save();
    q.translate(204, 360);
    q.rotate(-0.12);
    form(q, (p) => p.roundRect(-142, -206, 308, 440, 26), 'rgba(3,10,26,.55)');
    const plank = (p) => p.roundRect(-154, -222, 308, 440, 26);
    body(q, plank, '#dba45c', fade(160, 230, -40, -60, '#7a4630', 0.9), fade(-160, -230, 10, 0, '#ffe6b0', 0.8), rim(plank, '#fff0c8', 6, 0.6));
    for (let i = 0; i < 7; i++) rim(open([[-130 + i * 44, -210], [-122 + i * 44, 0], [-134 + i * 44, 210]]), '#a5683a', 5, 0.4, { open: true })(q);
    const random = prng(5);
    for (let i = 0; i < 9; i++) { // rounds of carrot
      const [x, y, r] = [-108 + (i % 3) * 38 + random() * 12, -170 + Math.floor(i / 3) * 42 + random() * 12, 22 + random() * 5];
      form(q, circlePts(x + 4, y + 6, r, 30), 'rgba(70,30,30,.45)');
      form(q, circlePts(x, y, r, 30), '#f08a35', fade(x + r, y + r, x - 4, y - 4, '#a84e22', 0.7), fade(x - r, y - r, x, y, '#ffd091', 0.8));
      form(q, circlePts(x, y, r * 0.36, 20), '#ffc069');
    }
    for (let i = 0; i < 8; i++) { // leaves
      const [x, y, a] = [52 + (i % 3) * 34, -168 + Math.floor(i / 3) * 40, random() * 6];
      scaled(q, x, y, 1, (p) => form(p, smooth([[-30, 0], [-8, -14], [30, 0], [-8, 14]]), '#58a35f', fade(20, 16, -10, -6, '#1d5a4c', 0.85), fade(-24, -14, 4, 0, '#c9e98c', 0.6)), a);
    }
    q.restore();
  }, 1.5), 0, 0, PANEL.w, PANEL.h);
  const chop = Math.max(0, Math.sin(cut * 2 * Math.PI));
  form(c, whole, null, (q) => {
    // the long carrot that is being cut
    const carrot = [[70, 470], [110, 440], [250, 424], [300, 440], [250, 462], [116, 492]];
    body(q, smooth(carrot), '#ee8431', fade(0, 494, 0, 448, '#9c4522', 0.85), rim(open(carrot.slice(0, 4)), '#ffd9a0', 12, 0.8, { open: true }));
    q.drawImage(art('c cook left', 400, 400, (p) => hand(p, 170, 150, 180, { look: COOK, side: 'left', pose: POSE.rest, yaw: 170, roll: 32, l: 1, r: 0.2, top: 0.6 }), 1.5), -80, 380, 400, 400);
    q.drawImage(art('c cook right', 460, 560, (p) => hand(p, 250, 260, 190, { look: COOK, pose: POSE.knife, yaw: 20, roll: -34, l: 1, r: 0.2, top: 0.6, holds: KNIFE }), 1.5), 30 - 5 * chop, 300 - 16 * chop, 460, 560);
  });
}
export { near, relief };
