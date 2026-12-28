// Rows 2.45 and 2.46: your window sill in the evening, everything the film has found so far stands there. The line runs along it, and behind it one thing after the other turns gold.
// Over the flask with the thirteen it runs as if there were nothing. Then a finger taps the glass: wait a moment.
// Everything stands on one long board, x in px along it. The camera follows the line.
import {
  art, blob, form, halo, limb, lin, memo, mix, osc, plate, prng, q4, ring, s2, sh, W,
} from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { keepsakes as first } from './s1a_numbers.mjs';
import { keepsakes as second } from './s1b_parts.mjs';
import { keepsakes as third } from './s2a_parts.mjs';
import { line, lit } from './line.mjs';
import { GOLD, WHO } from './look.mjs';
import { box, contact, gloom, grow, heard, inside, page, placed, put, through, way } from './s2b_parts.mjs';
import { flask } from './s2b_numbers.mjs';
import { backSeat, FAR_PANE } from './s2b_doors.mjs';

const times = (s) => {
  const [a, b] = [heard(s, '2.45'), heard(s, '2.46')];
  return { start: s.r('2.45') - 0.4, until: a('Until now'), saw: a('always saw'), missed: a('missed'), number: b('number'), thirteen: b('thirteen'), other: b('other way'), e: s.r('2.47') };
};
const { record, parrot, stone } = first;
/** Where each one stands on the board: x, y of its foot, height. All of them behind the front edge */
const THINGS = [
  { key: 'record', draw: record, x: 330, y: 872, h: 640 }, { key: 'parrot', draw: parrot, x: 850, y: 838, h: 520 }, { key: 'stone', draw: stone, x: 1290, y: 890, h: 270 },
  { key: 'slide', draw: second.slide, x: 1700, y: 846, h: 380 }, { key: 'dice', draw: third.dice, x: 2110, y: 886, h: 350 }, { key: 'bottle', draw: third.bottle, x: 2480, y: 846, h: 560 },
  { key: 'plaster', draw: third.plaster, x: 2840, y: 884, h: 330 },
];
const THIRTEEN = { x: 3420, y: 900, h: 790 };
const PAD = 1.5; // the sprites are a little wider than the things
/** One of them as a sprite: as it is, cast in gold, the light on that gold, or only its shadow */
const sprite = ({ key, draw, h }, kind) => art(`2b sill ${key} ${kind}`, h * PAD * 1.4, h * 1.2, (c) => {
  const [w, high] = [h * PAD * 1.4, h * 1.2];
  const all = box(-20, -20, w + 40, high + 40);
  const thing = (x = 0, y = 0) => c.drawImage(sprite({ key, draw, h }, 'plain'), x, y, w, high);
  if (kind === 'plain') { draw(c, w / 2, h * 1.12, h); return; }
  if (kind === 'gold') { // metal: the drawing stays as light and dark, only its colour becomes gold. Deep at the foot and on the right, bright where the lamp is
    form(c, all, '#eda92c');
    c.globalCompositeOperation = 'luminosity'; c.globalAlpha = 0.58; thing(); c.globalAlpha = 1;
    c.globalCompositeOperation = 'multiply'; form(c, all, null, sh(w * 0.84, h * 1.05, w * 0.46, h * 0.5, '#8a4516', 0.95), sh(0, h * 1.2, 0, h * 0.86, '#7a3a14', 0.55));
    c.globalCompositeOperation = 'screen'; form(c, all, null, sh(w * 0.2, h * 0.16, w * 0.55, h * 0.6, '#a86a1c', 0.9));
  } else if (kind === 'rim') { // the edge towards the lamp: the thing without itself, moved a little to the right
    form(c, all, '#ffe391');
    c.globalCompositeOperation = 'destination-out'; thing(5, 3);
  } else form(c, all, kind === 'shine' ? '#fff0b8' : '#1a0c26');
  c.globalCompositeOperation = 'destination-in'; thing();
  c.globalCompositeOperation = 'source-over';
}, kind === 'shadow' ? 0.4 : 1);
const flaskShadow = () => art('2b sill flask shadow', 900, 1060, (c) => { c.translate(450, 1040); flask(c, { number: null }); c.globalCompositeOperation = 'source-atop'; form(c, box(-500, -1060, 1000, 1100), '#1a0c26'); }, 0.4);

// ── the window ──
const evening = () => memo('2b sill evening', () => plate(W / 2, 420, (x, y) => 0.1 + 0.55 * Math.exp(-(((420 - y) / 190) ** 1.4)) + 0.42 * Math.exp(-(((x - 230) / 210) ** 2 + ((y - 330) / 130) ** 2)), [[0, '#241848'], [0.35, '#5a326c'], [0.62, '#b0586c'], [0.82, '#ff9f58'], [1, '#ffe0a2']], { grain: 0.25, seed: 245 }));
const roofs = () => art('2b sill roofs', 3200, 420, (c) => {
  const random = prng(452);
  for (const [row, colour, edge] of [[0, '#5b2f5e', '#c9687a'], [1, '#331d48', '#8a4666']]) {
    let x = -40;
    while (x < 3200) {
      const [w, h] = [150 + 150 * random(), 110 + 90 * random() - row * 40];
      const y = 230 + row * 90 - h * 0.4;
      form(c, [[x, 420], [x, y], [x + w / 2, y - 40 - 50 * random()], [x + w, y], [x + w, 420]], colour, sh(x, 0, x + w * 0.4, 0, edge, 0.6));
      for (let i = 0; i < 3; i++) if (random() > 0.45) form(c, box(x + 24 + i * (w / 3.4), y + 26 + 34 * random(), 20, 28), '#ffc87e');
      x += w + 10 + 30 * random();
    }
  }
});
/** The board repeats every 480 px, so that it can run on without an end. Its light and its dark end stand still, see sill() */
const sillBoard = () => art('2b sill board', 2880, 420, (c) => {
  form(c, box(0, 0, 2880, 420), '#7a4a5e', sh(0, 0, 0, 170, '#ffc99a', 0.65));
  const random = prng(46);
  for (let i = 0; i < 9; i++) {
    const [x, y, w, bend] = [random() * 480, 14 + random() * 205, 160 + 300 * random(), 4 * random()];
    for (let n = -1; n < 6; n++) form(c, limb([[x + n * 480, y], [x + n * 480 + w / 2, y + bend], [x + n * 480 + w, y]], [0.8, 1.8, 0.8], 12), 'rgba(50,22,52,0.4)');
  }
  form(c, box(0, 226, 2880, 200), '#432440', sh(0, 226, 0, 262, '#e8a083', 0.8), sh(0, 420, 0, 280, '#180c22', 0.8));
});

/** The line as one long run: evenly over the things, a little slower over the flask, and out on the right */
const runs = (t, m) => {
  const [a, b, c] = [m.until - 0.1, m.missed + 0.1, m.other - 0.25];
  if (t < b) return mix(-180, 3020, lin(a, b, t) ** 1.06);
  return mix(3020, 4560, lin(b, c, t) ** 1.02);
};
const cameraX = (t, m) => {
  const near = mix(0, 2560, s2(lin(m.until - 0.1, m.thirteen + 0.45, t)));
  return near + 40 * s2(lin(m.thirteen, m.e, t));
};
const taps = (m) => [m.other - 0.12, m.other + 0.36];

/** plain drawing of the flask with everything that happens to it. steam = 0..1 */
function thirteen(c, t, m) {
  const [one, two] = taps(m);
  const wobble = 0.014 * ring(t - one, 4.5, 5) + 0.02 * ring(t - two, 4.5, 5);
  const slosh = 26 * ring(t - one, 2.2, 2.4) + 34 * ring(t - two, 2.2, 2.4) + 3 * osc(t, 1, 0, 1.6);
  put(c, THIRTEEN.x, THIRTEEN.y, THIRTEEN.h / 1000, (q) => flask(q, { slosh, lit: 0.75 }), wobble);
}
export function sill(ctx, t, s, { tap = true } = {}) {
  const m = times(s);
  const cx = cameraX(t, m);
  const close = 1 + 0.1 * s2(lin(m.thirteen - 0.2, m.other, t));
  const at = runs(t, m);
  put(ctx, 960 - 960 * close, 600 - 600 * close, close, (c) => {
    // far away: sky, roofs, the low lamp of the evening
    c.drawImage(evening(), -0.02 * cx, -20, W + 80, 860);
    halo(c, 430 - 0.04 * cx, 520, 640, '#ffb45e', 0.5, { grain: 0.3 });
    c.drawImage(roofs(), -30 - 0.14 * cx, 330);
    c.save();
    c.translate(-cx, 0);
    // the frame of the window
    for (let x = -260; x < 4600; x += 900) {
      form(c, box(x, -40, 54, 780), '#4c2a4e', sh(x, 0, x + 30, 0, '#ffb98a', 0.8), sh(x + 54, 0, x + 26, 0, '#1a0e28', 0.7));
    }
    form(c, box(-400, 188, 5200, 34), '#4c2a4e', sh(0, 222, 0, 200, '#ffb98a', 0.5));
    form(c, box(-400, 704, 5200, 60), '#5a3352', sh(0, 704, 0, 730, '#ffcf9f', 0.75), sh(0, 764, 0, 736, '#1a0e28', 0.6));
    c.restore();
    c.drawImage(sillBoard(), -(cx % 480) - 40, 744);
    form(c, box(-40, 744, W + 80, 420), null, sh(W + 420, 0, 860, 0, '#2c1638', 0.75));
    c.save();
    c.translate(-cx, 0);
    // long shadows, away from the lamp and towards us
    const shadow = (picture, x, y, w, h, foot, a = 0.55) => {
      c.save();
      c.globalAlpha *= a;
      c.beginPath(); c.rect(x - 1200, 764, 3000, 210); c.clip();
      c.transform(1, 0, -1.05, -0.24, x, y);
      c.drawImage(picture, -w / 2, -foot, w, h);
      c.restore();
    };
    for (const thing of THINGS) if (Math.abs(thing.x - cx - 960) < 1700) shadow(sprite(thing, 'shadow'), thing.x, thing.y - 2, thing.h * PAD * 1.4, thing.h * 1.2, thing.h * 1.12);
    if (cx > 1000) shadow(flaskShadow(), THIRTEEN.x, THIRTEEN.y - 2, 900 * 0.79, 1060 * 0.79, 1040 * 0.79, 0.5);
    for (const thing of THINGS) {
      if (Math.abs(thing.x - cx - 960) > 1500) continue;
      const [w, h] = [thing.h * PAD * 1.4, thing.h * 1.2];
      const [left, top] = [thing.x - w / 2, thing.y - thing.h * 1.12];
      contact(c, thing.x, thing.y, thing.h * 0.4, '#160a20', 0.6, 0.16);
      c.drawImage(sprite(thing, 'plain'), left, top, w, h);
      const gold = lin(left + w * 0.15, left + w * 0.9, at - 26);
      if (gold > 0) { // gold comes behind the line, never ahead of it
        halo(c, thing.x, thing.y - thing.h * 0.5, thing.h * 0.85, GOLD.base, 0.42 * gold, { grain: 0.25 });
        inside(c, box(left, top - 10, Math.min(w, at - 26 - left), h + 20), (q) => { q.drawImage(sprite(thing, 'gold'), left, top, w, h); q.drawImage(sprite(thing, 'rim'), left, top, w, h); });
        const gleam = left + w * 0.1 + (at - 26 - (left + w * 0.9)) * 0.62; // a slanting light runs over the metal once, behind the line
        if (gleam > left - 80 && gleam < left + w + 80) {
          c.save();
          c.globalAlpha *= 0.62 * lin(left - 80, left + w * 0.2, gleam) * (1 - lin(left + w * 0.8, left + w + 80, gleam));
          inside(c, [[gleam - 34, top + h], [gleam + 26, top + h], [gleam + 26 + h * 0.34, top], [gleam - 34 + h * 0.34, top]], (q) => q.drawImage(sprite(thing, 'shine'), left, top, w, h));
          c.restore();
        }
      }
    }
    if (cx > 1000) { contact(c, THIRTEEN.x, THIRTEEN.y, 330, '#160a20', 0.65, 0.16); thirteen(c, t, m); }
    if (at > -170 && at < 4400) {
      const bend = Array.from({ length: 40 }, (_, i) => [at + 10 * Math.sin(i * 0.16 + t * 3), mix(96, 924, i / 39)]);
      lit(c, [at, 60], [at, 940], { reach: 210, behind: 1, strength: 0.75 });
      line(c, bend, { t, w: 5.5, a: 1 });
    }
    if (tap) finger(c, t, m);
    c.restore();
    // the edge of the curtain passes in front of us
    const px = -1.5 * cx;
    for (const [x, side] of [[px - 330, 1], [px + 5830, -1]]) form(c, (q) => blob(q, [[x, -60, 1], [x + side * 310, -60, 1], [x + side * 270, 360], [x + side * 330, 760], [x + side * 290, 1140, 1], [x, 1140, 1]]), '#2a1438', sh(x + side * 330, 0, x + side * 230, 0, '#e08a70', side > 0 ? 0.7 : 0.4));
  });
  gloom(ctx, 820, 560, { near: 560, far: 1500, a: 0.52, tone: '#33204c' });
}
/** Your finger comes in from the right and knocks twice on the glass */
function finger(c, t, m) {
  const [one, two] = taps(m);
  const inn = q4(lin(one - 0.75, one - 0.18, t));
  const out = s2(lin(m.e - 0.42, m.e - 0.05, t));
  if (inn <= 0 || out >= 1) return;
  const knock = (when) => { const d = t - when; return d < -0.16 || d > 0.2 ? 0 : d < 0 ? (1 + d / 0.16) ** 3 : 1 - q4(d / 0.2); };
  const hit = Math.max(knock(one), knock(two));
  const x = THIRTEEN.x + 520 - 78 * hit + 900 * (1 - inn) + 900 * out;
  const y = 560 + 10 * osc(t, 1, 0, 2);
  hand(c, x + 60, y, 520, { look: WHO.you.look, pose: POSE.point, side: 'right', yaw: 96, pitch: 0.6, roll: -90, elbow: [x + 900, y + 190], l: 1, r: 0.12, shade: 0.8, sleeve: 60, t });
  for (const when of [one, two]) {
    const d = t - when;
    if (d < 0 || d > 0.34) continue;
    c.save();
    c.globalAlpha *= 1 - d / 0.34;
    for (const a of [-0.9, -0.3, 0.3]) { const r = 40 + 260 * d; const [px, py] = [THIRTEEN.x + 206, 556]; form(c, limb([[px + r * Math.cos(a - 1.2), py + r * Math.sin(a - 1.2)], [px + r * 1.45 * Math.cos(a - 1.2), py + r * 1.45 * Math.sin(a - 1.2)]], [5, 3], 6), '#fff2d6'); }
    c.restore();
  }
}
/** Mouth of the flask on the screen, the steam rises from there */
export const flaskMouth = (t, s) => { const m = times(s); const k = 1 + 0.1 * s2(lin(m.thirteen - 0.2, m.other, t)); return [960 + (THIRTEEN.x - cameraX(t, m) - 960) * k, 600 + (THIRTEEN.y - THIRTEEN.h - 600) * k]; };

/** The far window of the car comes nearer until it is the window over your sill */
export const paneToWindow = way(0.4, 1.15, (ctx, u, { t, s, next }) => {
  const e = q4(lin(0.02, 0.97, u));
  const middle = [990, 360];
  const k = grow(1, 5.4, e);
  const lands = [mix(990, 960, e), mix(360, 540, e)];
  placed(ctx, (c) => backSeat(c, t, s), k, middle, lands);
  const pane = FAR_PANE.map(([x, y]) => [lands[0] + (x - middle[0]) * k, lands[1] + (y - middle[1]) * k]);
  const smaller = mix(0.62, 1, e);
  const picture = page(1, (c) => placed(c, (q) => sill(q, t, next), smaller, [960, 540], lands));
  const r = 60 * k;
  through(ctx, (c) => c.roundRect(pane[0][0], pane[0][1], pane[1][0] - pane[0][0], pane[2][1] - pane[0][1], r), picture, lin(0.05, 0.26, u));
});
