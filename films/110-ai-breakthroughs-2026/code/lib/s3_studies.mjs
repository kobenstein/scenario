// Place five, row 3.30: a lunch break. We look over the shoulder of a doctor who holds page 5 of a study against the lamp, and a small factory shines through the paper.
// World: px of the wide picture. The camera starts close to the page and then goes back until we see her, with a sandwich in her hand.
import { hand, handPath, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import {
  art, blob, form, H, halo, kf, lin, limb, memo, mix, orb, personF, prng, q4, s2, scaled, sh, soft, type, W, zoomTo,
} from '../../../../bausatz/index.mjs';
import { AMBER, WHO } from './look.mjs';
import { screenAt } from './s3_badge.mjs';
import { sheet as ownPage } from './s3_parts.mjs';

const PAGE = { x: 1160, w: 430, h: 608, low: 640, high: 404 }; // low, high = its middle before and after she lifts it
const LAMP = { x: 1160, y: 330, r: 116 };
const HEAD = { x: 610, y: 2590, h: 2300 };
const INK = '#352c5c';
/** Colour of the forged papers and of the mark that gives them away */
export const MARK = '#7a4fc4';

const when = (s) => memo('moments of the lunch break', () => ({
  five: s.w('five'), lift: s.w('about') + 0.06, shines: s.w('fake') + 0.14, back: s.w('your doctor') - 0.24, bite: s.w('may') - 0.42, stops: s.w('read one') + 0.06,
}));

// ── the mark ──
/** What the machines leave behind in their papers: a small factory with an open gate. 200 wide, 260 high, the middle of its foot in the origin. t moves the smoke */
export const GATE = { w: 72, h: 40.5 };
export function mill(c, colour, t) {
  const { w, h } = GATE;
  form(c, [[-100, 0], [-100, -74], [-62, -98], [-62, -74], [-24, -98], [-24, -74], [14, -98], [14, -74], [40, -74], [46, -186], [76, -186], [82, -74], [100, -74], [100, 0], [w / 2, 0], [w / 2, -h], [-w / 2, -h], [-w / 2, 0]], colour);
  c.save();
  for (let i = 0; i < 3; i++) {
    const u = (i + ((t * 0.16) % 1)) / 3;
    c.globalAlpha = 1 - u ** 2;
    form(c, (q) => q.ellipse(61 - 46 * u ** 1.3, -196 - 74 * u, 13 + 17 * u, 11 + 12 * u, 0, 0, 7), colour);
  }
  c.restore();
}

// ── the page ──
/** Printed lines of page five as [x, y, width], the middle of the page in the origin */
const PRINT = memo('print of page five', () => {
  const random = prng(55);
  return [[-172, -214, 118], [14, -214, -96], [14, 40, 118]].flatMap(([x, from, to]) => Array.from({ length: Math.ceil((to - from) / 17) }, (_, i) => {
    const last = random() < 0.13;
    return [x, from + 17 * i, 158 * (last ? 0.35 + 0.4 * random() : 0.95 + 0.05 * random())];
  }));
});
function print(c) {
  c.fillStyle = INK;
  c.beginPath();
  for (const [x, y, w] of PRINT) c.rect(x, y, w, 5.4);
  c.fill();
  type(c, 'Results', -172, -238, { size: 34, font: 'italic', color: INK });
  c.strokeStyle = INK; // a small curve, too beautiful to be true
  c.lineWidth = 3.4;
  c.beginPath();
  c.moveTo(18, -70);
  c.lineTo(18, 14);
  c.lineTo(172, 14);
  c.moveTo(26, 6);
  c.bezierCurveTo(70, 2, 84, -58, 166, -62);
  c.stroke();
  form(c, [[-172, 146], [172, 146], [172, 148.5], [-172, 148.5]], INK);
  type(c, '5', 0, 274, { size: 158, font: 'serif', align: 'center', color: INK });
}
/** The page, its middle in the origin. lamp [x, y] = where the light stands behind it, flood 0..1 = lit all over, ink 0..1, mark 0..1 = how much of the factory shines through, behind(c) paints what is seen through it */
function page(c, t, { lamp: [lx, ly], flood = 0, ink = 1, mark = 0, w = PAGE.w, h = PAGE.h, corner = 2, behind = null }) {
  const shape = (q) => q.roundRect(-w / 2, -h / 2, w, h, corner);
  form(c, shape, '#e2b179', orb(lx, ly, 620, '#ffdfa6', 1), orb(lx, ly, 300, '#ffefcc', 1));
  c.save();
  c.beginPath();
  shape(c);
  c.clip();
  form(c, (q) => q.arc(lx, ly, LAMP.r, 0, 7), 'rgba(255,253,242,.92)'); // the lamp itself, through the paper
  if (behind) behind(c);
  if (flood > 0) form(c, shape, `rgba(255,253,242,${flood})`);
  if (mark > 0) {
    c.save();
    c.globalCompositeOperation = 'multiply';
    c.globalAlpha *= 0.86 * mark;
    c.translate(lx, ly + 92);
    mill(c, MARK, t);
    c.restore();
  }
  c.globalAlpha *= 0.8 * ink;
  c.scale(w / PAGE.w, h / PAGE.h);
  print(c);
  c.restore();
}

// ── lunch ──
/** Two slices of bread with cheese and cucumber, seen from the side, 370 × 210 with the middle in the origin. bites = how often she has bitten into its right end */
export const sandwich = (bites) => art(`sandwich ${bites}`, 370, 210, (c) => {
  c.translate(185, 105);
  const crumb = ['#edcf9b', '#fff3d3', '#a87a58'];
  const leaf = Array.from({ length: 15 }, (_, i) => [-170 + 24.5 * i, (i % 2 ? 22 : 3) + 5 * Math.sin(i * 2.7)]);
  form(c, (q) => blob(q, [[-160, 26], [-168, 48], [-150, 70], [0, 76], [150, 70], [168, 48], [160, 26]]), crumb[0], sh(0, 90, 0, 40, '#9a5f3c', 1), sh(180, 0, 40, 0, crumb[1], 0.9), sh(-190, 0, -40, 0, crumb[2], 0.8));
  form(c, [...leaf, [174, 34], [-170, 34]], '#5f9a5c', sh(180, 0, 0, 0, '#c9e8a4', 0.8), sh(0, 40, 0, 14, '#2b5a4a', 0.7));
  form(c, [[-158, -14], [156, -16], [172, 6], [120, 2], [104, 20], [84, 3], [-40, 4], [-58, 24], [-78, 4], [-164, 6]], '#f3dc9a', sh(180, 0, 20, 0, '#fffbe2', 0.9), sh(-180, 0, -30, 0, '#a8835c', 0.7));
  for (const x of [-128, -72, -12, 50, 108]) form(c, (q) => q.roundRect(x - 27, -29, 56, 14, 6), '#a8cf8a', sh(0, -32, 0, -20, '#eaf8cf', 0.9));
  form(c, (q) => blob(q, [[-162, -28], [-170, -58], [-140, -84], [0, -92], [142, -84], [170, -58], [162, -28]]), crumb[0], sh(0, -104, 0, -62, '#b8743f', 1), sh(180, 0, 40, 0, crumb[1], 0.9), sh(-190, 0, -40, 0, crumb[2], 0.8));
  c.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < bites; i++) for (const [x, y, r] of [[186, -60, 44], [168, -18, 40], [174, 30, 42], [192, 72, 40]]) form(c, (q) => q.arc(x - 44 * i, y + 7 * i, r, 0, 7), '#000');
}, 2);
/** Between the wide open hand and the pinch: thumb below, fingers on top */
const BITE_GRIP = mixPose(POSE.mug, POSE.pinch, 0.4);
/** Thumb in front of the paper, the other fingers flat behind it */
const PAPER_GRIP = { ...POSE.phone, index: [5, -4, 6, 4], middle: [0, -3, 8, 5], ring: [-4, -2, 10, 6], little: [-9, 0, 12, 7], thumb: [16, 44, 44, 42, 12], grip: { ...POSE.phone.grip, at: [10, -230, 96] } };
/** Her white coat against the light: mauve shadow with a warm edge */
const AGAINST = memo('doctor against the light', () => ({ ...WHO.doctor.look, coat: ['#8b7f93', '#fff0cc', '#443c63'], skin: ['#b77c58', '#ffe0b4', '#5b3547'], hair: '#160f28' }));
const PAPER_HAND = { x: 214, y: 196, size: 300, pose: PAPER_GRIP, yaw: 4, roll: -34, elbow: [330, 700] };
const paperHand = (c, t, only) => hand(c, PAPER_HAND.x, PAPER_HAND.y, PAPER_HAND.size, { ...PAPER_HAND, look: AGAINST, t, l: 0.9, r: 0.2, top: 0.5, shade: 0.9, only });
const fingersBehind = memo('fingers behind the page', () => handPath(PAPER_HAND.x, PAPER_HAND.y, PAPER_HAND.size, PAPER_HAND));

const ROOM = { x: -350, y: -400, w: W + 700, h: 1600 };
/** The kitchen of the ward, a little out of focus: a cupboard, a microwave that knows what time it is, mugs on hooks. Below it the table and its dark front, there the room ends */
const room = () => soft('kitchen of the ward', ROOM.w, ROOM.h, (c) => {
  c.translate(-ROOM.x, -ROOM.y);
  form(c, [[-350, -400], [W + 350, -400], [W + 350, 1000], [-350, 1000]], '#1a4350', orb(LAMP.x, LAMP.y, 1050, '#2f6a6c', 0.95), orb(LAMP.x, LAMP.y, 560, '#a07f58', 0.85), sh(-350, 0, 420, 0, '#0b2331', 0.9), sh(0, -400, 0, 120, '#0b2331', 0.8));
  const box = (x, y, w, h, colour, light = '#e8a765') => form(c, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], colour, sh(x < LAMP.x ? x + w + 8 : x - 8, 0, x < LAMP.x ? x + w - 60 : x + 60, 0, light, 0.8), sh(0, y + h + 6, 0, y + h - 30, '#08202c', 0.7));
  box(1500, -60, 700, 330, '#245866');
  box(1512, -40, 236, 290, '#2c6573');
  box(1764, -40, 236, 290, '#2c6573');
  box(1440, 640, 800, 360, '#1f4f5d');
  box(1420, 606, 820, 36, '#7d6a62', '#ffd9a0');
  box(1520, 404, 372, 202, '#1b2a3c');
  form(c, [[1544, 428], [1756, 428], [1756, 582], [1544, 582]], '#0c1524', sh(1500, 420, 1660, 520, '#8a6a50', 0.6));
  type(c, '12:31', 1770, 470, { size: 38, font: 'sans', weight: 600, color: AMBER.light });
  for (const y of [500, 534]) box(1782, y, 74, 18, '#33465c');
  box(-60, 168, 640, 26, '#6d5344', '#ffcf8e');
  for (const [x, colour] of [[20, '#8d5f73'], [146, '#4a7d86'], [272, '#c8b48f'], [398, '#59508c'], [510, '#7f8f5f']]) {
    form(c, (q) => q.roundRect(x, 214, 84, 92, 14), colour, sh(x + 96, 0, x + 30, 0, '#ffd9a0', 0.85), sh(x - 10, 0, x + 40, 0, '#0b2331', 0.8));
    c.lineWidth = 11;
    c.strokeStyle = colour;
    c.beginPath();
    c.ellipse(x + 42, 210, 17, 20, 0, Math.PI * 1.05, Math.PI * 1.95);
    c.stroke();
  }
  for (const [x, h, colour] of [[40, 96, '#94644a'], [122, 120, '#335a66'], [206, 78, '#b0906a'], [330, 108, '#5b4a6d'], [446, 90, '#3f6d64']]) box(x, 168 - h, 66, h, colour, '#ffd9a0');
  form(c, [[-350, 934], [W + 350, 934], [W + 350, 1036], [-350, 1036]], '#8a5b46', sh(LAMP.x, 900, LAMP.x, 1080, '#ffd49a', 0.9), sh(-300, 0, 760, 0, '#33203a', 0.95), sh(W + 400, 0, 1560, 0, '#33203a', 0.7));
  form(c, [[-350, 1036], [W + 350, 1036], [W + 350, 1200], [-350, 1200]], '#10184e', sh(0, 1030, 0, 1100, '#6b4350', 0.9));
}, 4, 1);
const lunchbox = () => art('lunch box', 420, 220, (c) => {
  form(c, (q) => q.roundRect(20, 66, 330, 128, 22), '#2f5f9e', sh(0, 0, 150, 0, '#cfe4ff', 0.95), sh(0, 210, 0, 130, '#12285c', 0.9));
  form(c, (q) => q.roundRect(12, 52, 346, 26, 12), '#4c80c4', sh(0, 44, 0, 74, '#f2f8ff', 0.95));
  form(c, (q) => blob(q, [[372, 194], [336, 176], [326, 134], [350, 106], [376, 114], [402, 104], [420, 136], [408, 178]]), '#7fae57', sh(318, 120, 380, 150, '#efffc4', 0.95), sh(420, 200, 366, 140, '#2c5a3c', 0.8));
}, 2);
function lamp(c) {
  const { x, y, r } = LAMP;
  halo(c, x, y, 900, AMBER.light, 0.5, { grain: 0.5 });
  form(c, [[x - 5, -400], [x + 5, -400], [x + 5, y - r - 30], [x - 5, y - r - 30]], '#0c1a28', sh(x - 8, 0, x + 4, 0, '#7a5a44', 0.8));
  form(c, [[x - 42, y - r + 12], [x + 42, y - r + 12], [x + 30, y - r - 36], [x - 30, y - r - 36]], '#4a3440', sh(x, y - r + 20, x, y - r - 20, AMBER.light, 0.9));
  form(c, (q) => q.arc(x, y, r, 0, 7), '#ffe9bf', orb(x, y, r * 0.95, '#fffdf2', 1), sh(x, y - r - 20, x, y - r + 46, '#f0b672', 0.7));
}

/** One clean framing: world point x, y at the screen point px, py */
const onto = (x, y, s, px = W / 2, py = H / 2) => ({ s, x: px - x * s, y: py - y * s });
const lifted = (t, m) => s2(lin(m.lift, m.lift + 0.75, t));
function cameraAt(t, m) {
  const up = lifted(t, m);
  const push = 1 + 0.03 * lin(m.five, m.back, t);
  const close = onto(PAGE.x, mix(PAGE.low, PAGE.high, up), 1.5 * push, mix(960, 985, up), mix(505, 452, up));
  return zoomTo(close, { s: 1, x: 0, y: 0 }, q4(lin(m.back, m.back + 0.92, t)));
}
/** How the page lies in the world: [x, y, rotation] */
const pageAt = (t, m) => [PAGE.x, mix(PAGE.low, PAGE.high, lifted(t, m)) + 3 * Math.sin(t * 1.3), -0.035 + 0.02 * lifted(t, m) + 0.006 * Math.sin(t * 0.9)];

/**
 * The whole picture. For the way into it: come 0..1 = how far she and her hands are in it already · above = px of the screen that the room still hangs too high
 * sheet = { x, y, w, h, turn, corner } of the page on the screen, if it is not in its place yet · flood, ink see page()
 */
function lunch(ctx, t, m, { come = 1, above = 0, sheet = null, flood = 0, ink = 1, cam = cameraAt(t, m) } = {}) {
  const world = (dx, dy, draw) => scaled(ctx, cam.x + dx, cam.y + dy, cam.s, draw);
  const away = 1 - come;
  world(0, -above, (c) => {
    c.drawImage(room(), ROOM.x, ROOM.y, ROOM.w, ROOM.h);
    lamp(c);
    c.drawImage(lunchbox(), 1450, 800, 420, 220);
  });

  // her left hand with the sandwich
  const toMouth = kf(t, [[m.bite - 0.42, 0], [m.bite, 1, s2], [m.bite + 0.2, 1], [m.bite + 0.66, -0.16, s2]]);
  world(-520 * away, 260 * away, (c) => {
    c.translate(mix(286, 486, toMouth), mix(664, 566, toMouth) + 4 * Math.sin(t * 1.1));
    c.rotate(mix(-0.1, -0.3, toMouth));
    c.save();
    c.scale(-1, 1);
    hand(c, 118, 18, 300, { look: AGAINST, pose: BITE_GRIP, yaw: 97, roll: -62, elbow: [mix(230, 420, toMouth), 640], t, l: 0.9, r: 0.1, top: 0.3, shade: 0.9 });
    c.restore();
    c.drawImage(sandwich(t > m.bite + 0.12 ? 2 : 1), -130, -96, 370, 210);
  });

  // her right arm, the page and the hand that holds it
  const [px, py, turn] = pageAt(t, m);
  const raised = lifted(t, m);
  world(300 * away, 640 * away, (c) => {
    form(c, limb([[850, 850], [1090, mix(1070, 990, raised)], [1330, mix(1290, 1130, raised)]], [100, 90, 84], 30), AGAINST.coat[0], sh(1000, 800, 1000, 960, AGAINST.coat[1], 0.95), sh(960, 1160, 980, 1000, AGAINST.coat[2], 0.9));
  });
  const holding = (only) => world(px * cam.s + 240 * away, py * cam.s + 700 * away, (c) => {
    c.rotate(turn);
    paperHand(c, t, only);
  });
  holding('behind');
  const place = sheet ?? { x: cam.x + px * cam.s, y: cam.y + py * cam.s, w: PAGE.w * cam.s, h: PAGE.h * cam.s, turn, corner: 2 };
  scaled(ctx, place.x, place.y, cam.s, (c) => {
    c.rotate(place.turn);
    page(c, t, {
      lamp: [(cam.x + LAMP.x * cam.s - place.x) / cam.s, (cam.y + LAMP.y * cam.s - above - place.y) / cam.s], w: place.w / cam.s, h: place.h / cam.s, corner: place.corner,
      flood, ink, mark: s2(lin(m.shines, m.shines + 0.55, t)),
      behind: come <= 0.6 ? null : (q) => {
        q.save();
        q.globalAlpha *= lin(0.6, 1, come);
        q.globalCompositeOperation = 'multiply';
        form(q, fingersBehind, 'rgba(196,128,98,.6)');
        q.restore();
      },
    });
  });
  holding('before');

  // she herself, between us and the lamp
  const chew = t < m.bite + 0.2 ? 0 : 5 * Math.abs(Math.sin((t - m.bite - 0.2) * 7)) * (1 - lin(m.stops - 0.15, m.stops, t));
  const closer = s2(lin(m.stops, m.stops + 0.4, t));
  world(-620 * away, 420 * away, (c) => {
    form(c, limb([[370, 830], [230, 980], [170, 1180]], [100, 92, 84], 30), AGAINST.coat[0], sh(300, 780, 330, 960, AGAINST.coat[1], 0.35), sh(180, 1160, 330, 1000, AGAINST.coat[2], 0.95));
    personF(c, HEAD.x + 16 * closer, HEAD.y + chew, HEAD.h, { look: AGAINST, hair: 'bun', back: 1, arms: 'none', t, turn: kf(t, [[m.back, 0.32], [m.bite, 0.05, s2], [m.bite + 0.25, 0.05], [m.stops + 0.35, 0.42, s2]]), nod: 0.16 * Math.max(0, toMouth) - 0.14 * closer, l: 0.12, r: 1, shade: 0.95 });
  });
}
export function sceneLunch(ctx, t, s) {
  const m = when(s);
  lunch(ctx, t, m, { flood: 0.5 * (1 - s2(lin(m.five, m.five + 0.6, t))) });
}

/** 3.29 → 3.30: the light leaves the screen as a sheet of paper. The phone sinks below the edge of a table, and above it hangs the lamp */
export const screenToPage = (next) => ({
  k: 'fn',
  lead: 0.56,
  dur: 0.82,
  fn(ctx, u, before, after, t) {
    const m = when(next);
    const cam = cameraAt(t, m);
    const [px, py, turn] = pageAt(t, m);
    const screen = screenAt(t);
    const way = (ROOM.y + ROOM.h) * cam.s + cam.y; // the room ends where the old picture begins
    const tilt = s2(u);
    ctx.save();
    ctx.translate(0, way * tilt);
    before(ctx);
    const dark = lin(0.02, 0.2, u);
    if (dark > 0) form(ctx, (q) => q.roundRect(screen.x - screen.w / 2, screen.y - screen.h / 2, screen.w, screen.h, screen.corner), `rgba(13,19,64,${dark})`);
    ctx.restore();
    const go = s2(lin(0, 0.86, u));
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.16, u); // the light of the press grows into the white page
    lunch(ctx, t, m, {
      come: s2(lin(0.3, 1, u)), above: way * (1 - tilt), flood: mix(1, 0.5, s2(lin(0.45, 1, u))), ink: s2(lin(0.32, 0.8, u)),
      sheet: {
        x: mix(screen.x, cam.x + px * cam.s, go), y: mix(screen.y, cam.y + py * cam.s, go) - 26 * Math.sin(Math.PI * go),
        w: mix(screen.w, PAGE.w * cam.s, go), h: mix(screen.h, PAGE.h * cam.s, go), turn: mix(0, turn, go) + 0.05 * Math.sin(Math.PI * go), corner: mix(screen.corner / cam.s, 2, go),
      },
    });
    ctx.restore();
  },
});

/** 3.30 → 3.31: straight into the paper and through the gate of the small factory. Behind it lies the hall */
export const throughTheGate = {
  k: 'fn',
  lead: 0.7,
  dur: 1.4,
  fn(ctx, u, before, after, t, s) {
    const m = when(s);
    const from = cameraAt(t, m);
    const [px, py, turn] = pageAt(t, m);
    // the gate lies in the turned page, so its middle has turned with it
    const [dx, dy] = [LAMP.x - px, LAMP.y + 92 - GATE.h / 2 - py];
    const e = s2(u);
    const straight = turn * (1 - e);
    const [gx, gy] = [px + dx * Math.cos(straight) - dy * Math.sin(straight), py + dx * Math.sin(straight) + dy * Math.cos(straight)];
    const cam = zoomTo(from, onto(gx, gy, W / GATE.w), e);
    lunch(ctx, t, m, { cam, ink: 1 - 0.8 * s2(lin(0.34, 0.72, u)), sheet: { x: cam.x + px * cam.s, y: cam.y + py * cam.s, w: PAGE.w * cam.s, h: PAGE.h * cam.s, turn: straight, corner: 2 } });
    const size = (GATE.w * cam.s) / W;
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.14, u);
    ctx.translate(cam.x + gx * cam.s, cam.y + gy * cam.s);
    ctx.rotate(straight);
    ctx.beginPath();
    ctx.rect((-W / 2) * size, (-H / 2) * size, W * size, H * size);
    ctx.clip();
    ctx.scale(size, size);
    ctx.drawImage(ownPage(3, after), -W / 2, -H / 2);
    ctx.restore();
  },
};

export const studiesShots = (out = throughTheGate) => [{ id: '3.30', draw: sceneLunch, out }];
