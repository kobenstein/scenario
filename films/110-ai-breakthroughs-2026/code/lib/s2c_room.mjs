// 2.58 and 2.59: he wakes up. Milk first, then one thing after the other gets sharp: the fold in the curtain, the pen in the pocket, three crumbs on the plate, and his words on the lit wall.
// Then the same room backwards: crumbs, pen and curtain blur and sink into the dark, only his hand on the rail stays, and it holds on. The crossed bars below it become the nerves of 2.60.
import {
  art, at, blob, circlePts, form, H, halo, lin, limb, memo, mix, orb, osc, plate, q4, rgba, s2, scaled, sh, spoken, type, W, words,
} from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { greatLampAt } from './s2c_ceiling.mjs';
import { WHO } from './look.mjs';
import { focused, gloom, graded, swelling, through, sheet, tube, way } from './s2c_parts.mjs';

const DARK = '#17153c';
/** Where the bars cross, and the framing that shows the hand: { s, x, y } */
const CROSS = [1330, 985];
const RAIL = 800;
const CLOSE = 1.62;

// ── the wall with the light of the window on it ──
const wall = () => memo('2c ward wall', () => plate(W + 240, 1400, (x, y) => {
  const [px, py] = [x - 120, y - 120];
  return 0.3 + 0.2 * Math.exp(-((Math.hypot(px - 500, py - 300) / 700) ** 2)) - 0.12 * lin(700, 1300, py);
}, [[0, '#2f2a5c'], [0.35, '#6b649c'], [0.6, '#a79dc4'], [1, '#d9cfe0']], { grain: 0.3, seed: 31 }));
/** The patch of sun with the shadow of the glazing bars in it */
const PATCH = [[[644, 84], [1440, 48], [1449, 290], [653, 330]], [[654, 346], [1450, 306], [1460, 590], [666, 646]]];
const patch = () => art('2c ward patch', 900, 700, (c) => {
  c.translate(-600, -10);
  for (const pane of PATCH) form(c, pane, '#f3dfb4', sh(640, 90, 1100, 400, '#fff6dc', 0.9), sh(1480, 640, 1100, 380, '#d9a874', 0.6));
});

// ── things ──
const paneOfSky = (c) => {
  form(c, [[0, 0], [440, 0], [440, 780], [0, 780]], '#4a4580', sh(440, 0, 300, 0, '#cbbfe0', 0.6));
  for (const [x, y] of [[20, 24], [20, 306], [20, 560]]) form(c, (q) => q.roundRect(x, y, 372, 250, 4), '#ffeec6', orb(200, y + 120, 330, '#fffdf2', 1), sh(0, y + 260, 0, y + 120, '#f3c98a', 0.35));
};
const curtain = (c) => {
  const folds = [[30, 0], [92, 8], [150, -4], [214, 10], [282, 2], [338, 12], [396, 0]];
  form(c, (q) => blob(q, [[20, 0, 1], [400, 0, 1], [420, 300], [388, 640], [432, 850, 1], [340, 838], [250, 856], [150, 836], [60, 850], [-6, 838, 1], [24, 500], [10, 240]]), '#8d86bd', sh(-20, 0, 230, 0, '#ffe9bf', 0.95), sh(440, 0, 260, 0, '#4a4381', 0.7));
  for (const [x, off] of folds) {
    form(c, limb([[x, -20], [x + off, 260], [x - off, 560], [x + off * 2, 860]], [7, 15, 12, 20]), '#5a528f');
    form(c, limb([[x - 17, -20], [x + off - 25, 260], [x - off - 20, 560], [x + off * 2 - 30, 860]], [4, 7, 5, 9]), '#fff0cb');
  }
  form(c, (q) => q.roundRect(-20, -8, 470, 22, 11), '#2f2a5e');
};
/** The coat of the nurse beside the bed, with the pen: one arm hangs down on the side of the light, a stethoscope lies round the neck */
const coat = (c) => {
  form(c, (q) => blob(q, [[120, -40, 1], [640, -40, 1], [640, 1100, 1], [70, 1100, 1], [66, 600], [70, 330], [70, 120]]), '#c3cad9', sh(60, 300, 330, 330, '#fffdf4', 0.95), sh(640, 0, 330, 0, '#67718f', 0.95));
  form(c, [[330, -40], [560, -40], [470, 330], [326, 180]], '#3f7f86', sh(330, 0, 470, 100, '#a6e0d8', 0.7), sh(560, 300, 430, 100, '#1f4450', 0.8));
  form(c, limb([[352, 210], [344, 520], [352, 1100]], [4, 3, 4]), '#7d84a8');
  form(c, [[196, -40], [330, -40], [352, 214], [262, 128]], '#dfe3ee', sh(196, 0, 300, 0, '#ffffff', 0.8), sh(352, 210, 280, 100, '#8d93b4', 0.7)); // lapel
  form(c, limb([[250, -40], [246, 90], [292, 214], [372, 262]], [9, 9, 9, 9]), '#2c2654', sh(240, 0, 262, 0, '#9d94d8', 0.8));
  form(c, (q) => q.ellipse(392, 270, 30, 30, 0, 0, 7), '#8e88ba', orb(384, 260, 26, '#ffffff', 0.9));
  form(c, limb([[70, 10], [26, 330], [34, 640], [70, 900]], [66, 62, 54, 48]), '#b4bccf', sh(-40, 300, 60, 330, '#fffdf4', 1), sh(110, 300, 40, 320, '#67718f', 0.75)); // the sleeve
  form(c, (q) => q.roundRect(116, 330, 178, 210, [4, 4, 26, 26]), '#aeb5cc', sh(110, 330, 220, 420, '#f7f4ee', 0.85), sh(300, 560, 200, 470, '#6f789a', 0.6));
  form(c, (q) => q.roundRect(110, 322, 190, 30, 6), '#d5d9e6', sh(110, 0, 230, 0, '#fffef8', 0.8));
  scaled(c, 206, 330, 1, (q) => { // the pen
    form(q, (p) => p.roundRect(-13, -118, 26, 150, 10), '#1f3a7c', sh(-15, 0, 4, 0, '#8fb0f0', 0.9));
    form(q, (p) => p.roundRect(-13, -84, 26, 8, 2), '#e9d9a4');
    form(q, (p) => p.roundRect(3, -108, 9, 92, 4), '#f0c86a', sh(2, 0, 9, 0, '#fff6d0', 0.9));
  }, 0.09);
  form(c, (q) => q.roundRect(112, 338, 186, 40, 4), '#c3cad9', sh(110, 0, 220, 0, '#fffef8', 0.75)); // the pocket's edge lies over it
};
/** The tray over the bed: a plate with exactly three crumbs, a cup */
const TRAY = [1220, 620];
const tray = (c) => {
  form(c, [[0, 150], [1080, 92], [1210, 620], [0, 620]], '#6a5a86', sh(0, 90, 0, 420, '#cdb3c4', 0.75), sh(1210, 0, 700, 100, '#38305f', 0.8));
  form(c, [[1080, 92], [1210, 620], [1236, 620], [1104, 96]], '#2c2654');
  form(c, [[60, 150], [560, 122], [900, 330], [330, 420]], '#f0cf9c', orb(400, 220, 420, '#ffeac0', 0.9)); // sun on the tray
  form(c, (q) => q.ellipse(560, 318, 350, 96, -0.03, 0, 7), '#3b3163'); // shadow of the plate
  form(c, (q) => q.ellipse(482, 286, 340, 98, -0.03, 0, 7), '#cfc6de', sh(150, 210, 520, 300, '#fffdf4', 1), sh(860, 340, 600, 290, '#8f86b6', 0.8));
  form(c, (q) => q.ellipse(486, 284, 250, 66, -0.03, 0, 7), '#beb4d4', sh(740, 300, 500, 285, '#fff8e4', 0.9), sh(230, 250, 420, 280, '#8c83b4', 0.7));
  for (const [x, y, r, turn] of [[392, 276, 25, 0.3], [512, 304, 31, 1.4], [592, 262, 21, 2.2]]) { // three crumbs, each with its shadow
    form(c, (q) => q.ellipse(x + r * 1.5, y + r * 0.55, r * 1.7, r * 0.5, 0.12, 0, 7), '#7a70a4');
    form(c, (q) => blob(q, circlePts(x, y, r, 7).map(([px, py], i) => [px + 7 * Math.sin(i * 2.6 + turn * 5), y + (py - y) * 0.82 + 5 * Math.cos(i * 1.9 + turn * 3)])), '#b9793f', sh(x - r, y - r, x + r * 0.3, y + r * 0.2, '#ffdf9f', 1), sh(x + r, y + r, x, y, '#6b3b2c', 0.75));
  }
  form(c, (q) => q.ellipse(1000, 236, 110, 30, 0, 0, 7), '#3b3163');
  form(c, [[850, 60], [1006, 60], [986, 222], [958, 236], [898, 236], [870, 222]], '#4f7f86', sh(850, 0, 950, 0, '#d8f2e4', 0.9), sh(1010, 0, 930, 0, '#1f4450', 0.8));
  form(c, (q) => q.ellipse(928, 60, 78, 18, 0, 0, 7), '#a8d5cc', sh(850, 0, 1000, 0, '#3a2a2c', 0.8));
};

// ── the rail of the bed with its crossed bars, and his hand ──
const METAL = ['#8e88ba', '#f5efff', '#2b2759'];
/** The two bars that cross below the rail, as [[from, to], [from, to]] */
export const BARS = [[[CROSS[0] - 420, RAIL - 10], [CROSS[0] + 420, 2 * CROSS[1] - RAIL + 10]], [[CROSS[0] + 420, RAIL - 10], [CROSS[0] - 420, 2 * CROSS[1] - RAIL + 10]]];
export const BAR = 34;
function rail(ctx, warm) {
  const metal = [METAL[0], METAL[1], METAL[2]];
  tube(ctx, ...BARS[1], BAR, metal, sh(1900, 0, 1500, 0, DARK, 0.6));
  tube(ctx, ...BARS[0], BAR, metal, sh(700, 0, 1100, 0, '#ffe2ac', 0.5 * warm));
  for (const x of [CROSS[0] - 440, CROSS[0] + 440]) tube(ctx, [x, RAIL - 10], [x, 1300], 40, metal);
  tube(ctx, [CROSS[0] - 480, RAIL], [W + 200, RAIL], 46, metal, sh(780, 0, 1200, 0, '#ffe2ac', 0.7 * warm), sh(1980, 0, 1600, 0, DARK, 0.7));
}

export const awake = graded(ward, { x: 1000, y: 380, r: 1250, near: '#dcd2d8', far: '#5f5286' });
function ward(ctx, t, s) {
  const [again, wakes] = [s.r('2.59'), s.a];
  // when each thing is found, and when it is lost again
  const find = { curtain: s.w('up,') - 0.05, coat: s.w('could') - 0.05, tray: s.w('see') + 0.2 };
  const lose = { tray: again + 0.3, coat: s.w('thing') + 0.3, curtain: s.w('if') - 0.1 };
  const seen = (name) => at(t, find[name], 0.55, s2) * (1 - at(t, lose[name], 0.7, s2));
  const gone = (name) => 0.93 * at(t, lose[name] + 0.15, 0.8, s2);
  const night = at(t, lose.curtain, 1.1, s2);
  const go = q4(lin(s.w('you\'ve') - 0.35, s.w('of') + 0.35, t));
  const drift = lin(wakes, again + 2, t);
  const zoom = mix(1.02 + 0.15 * drift, CLOSE, go);
  const look = [mix(906 + 150 * drift, CROSS[0], go), mix(540 - 34 * drift, CROSS[1] - 98, go)];
  scaled(ctx, 960 - look[0] * zoom, 540 - look[1] * zoom, zoom, (c) => {
    c.drawImage(wall(), -120, -120);
    if (night < 1) {
      c.save();
      c.globalAlpha *= 1 - night;
      c.drawImage(patch(), 600, 10);
      c.restore();
    }
    // his words stand in the patch of sun, written with its light
    const ink = { size: 110, color: '#2a2454', dur: 0.45 };
    const away = 1 - at(t, lose.coat - 0.1, 0.7, s2);
    c.save();
    c.globalAlpha *= away;
    c.rotate(-0.043);
    words(c, t, spoken(s.T, 'everything', 'the', s.a, { 0: '“everything', 1: 'in', 2: 'the' }), 698, 286, ink);
    words(c, t, spoken(s.T, 'room', 'clearly', s.a, { 0: 'room', 1: 'clearly”' }), 698, 462, ink);
    type(c, 'RHYS HIBBERT', 704, 572, { size: 34, font: 'sans', weight: 600, sp: 7, color: '#5b3f5c', a: at(t, s.w('everything') - 0.15, 0.4) });
    c.restore();
    const breeze = (y) => 0.004 * Math.sin(t * 1.1) * y;
    focused(c, 'ward window', -110, -40, 440, 780, 0.55 * seen('curtain'), paneOfSky, { blur: 20, dark: 0.86 * night, tone: DARK });
    halo(c, 80, 330, 760, '#ffe9bd', 0.5 * (1 - night));
    c.save();
    c.transform(1, 0, breeze(1) * 1.4, 1, 0, 0);
    focused(c, 'ward curtain', 250, -30, 470, 880, seen('curtain'), curtain, { blur: 34, dark: gone('curtain'), tone: DARK });
    c.restore();
    c.save();
    c.translate(osc(t, 5, 3), 4 * Math.sin(t * 1.9));
    focused(c, 'ward coat', 1430, -30, 640, 900, seen('coat'), coat, { blur: 34, dark: gone('coat'), tone: DARK });
    c.restore();
    focused(c, 'ward tray', -150, 560, ...TRAY, seen('tray'), tray, { blur: 30, dark: gone('tray'), tone: DARK });
    steam(c, t, 778, 600, (1 - gone('tray')) * 0.5);
    rail(c, 1 - 0.4 * night);
    const tight = at(t, s.w('afraid') - 0.05, 0.35, s2);
    hand(c, CROSS[0] + 6, RAIL + 74 + 2 * tight, 372, {
      look: WHO.hibbert.look, pose: mixPose(mixPose(POSE.hook, POSE.relaxed, 0.35), POSE.grip, tight), yaw: 180, pitch: 24, roll: -8, elbow: [CROSS[0] + 190, 1420], l: 1, r: 0.15, top: 0.7, shade: 0.7, t,
    });
  });
  if (night > 0) gloom(ctx, 960, 400, { near: 200, far: 1050, a: 0.62 * night, tone: '#25225c' });
  // the milk of the first seconds
  const milk = (1 - s2(lin(wakes + 0.1, wakes + 1.25, t))) * 0.8;
  if (milk > 0) form(ctx, [[0, 0], [W, 0], [W, H], [0, H]], rgba('#f4ecf2', Math.round(milk * 100) / 100));
}
/** Thin steam over a cup */
function steam(c, t, x, y, a) {
  if (a <= 0) return;
  for (let i = 0; i < 3; i++) {
    const u = (((t * 0.32 + i / 3) % 1) + 1) % 1;
    halo(c, x + 14 * Math.sin(t * 1.2 + i * 2), y - 130 * u, 24 + 44 * u, '#f3ecff', a * Math.sin(Math.PI * u) * 0.8, { grain: 0 });
  }
}

/** 2.57 → 2.58: the great lamp swells until its milk glass holds the whole picture, and in the milk stands the room */
export const lampToMilk = way(0.5, 1.15, (ctx, u, { before, after, t, s }) => {
  before(ctx);
  const { x, y, r } = greatLampAt(t, s);
  const grow = q4(lin(0, 0.92, u));
  halo(ctx, x, y, r * (2.4 + 6 * grow), '#fff6e6', 0.5 * lin(0, 0.3, u));
  const outline = swelling(circlePts(x, y, r * 0.86, 64), grow, [x, y]);
  through(ctx, outline, sheet(0, (c) => {
    after(c);
    form(c, [[0, 0], [W, 0], [W, H], [0, H]], rgba('#fff7ea', Math.round(80 * (1 - s2(lin(0.45, 1, u)))) / 100));
  }), lin(0, 0.12, u));
});

/** Where bars and hand stand on the screen at the end of 2.59, so that 2.60 can take the bars over: maps a point of the room */
export const onScreen = ([x, y]) => [960 + (x - CROSS[0]) * CLOSE, 540 + (y - (CROSS[1] - 98)) * CLOSE];
export { CLOSE };
