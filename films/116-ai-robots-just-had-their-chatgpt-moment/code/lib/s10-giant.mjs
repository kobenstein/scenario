// 10.30 to 10.31, the sentence of the film: we are close to his shining head, two fists lie in the dark below it. Then we go back, the light runs down his arms, and both hands rise beside the head and open, larger than the head itself. You stand between them.
import { art, bk, form, H, halo, lin, mix, orb, P, personF, rgba, s2, sh, W } from '../../../../bausatz/index.mjs';
import { CAST, matter, openHand, part, plank, robotF, SHELL, shellBetween, trail } from './signs.mjs';
import { through } from './hook-parts.mjs';
import { moonPatch } from './hook-home.mjs';
import { flame } from './hook-stove.mjs';
import { glideTo } from './hook-parts.mjs';
import { come, field, NIGHT } from './s10.mjs';

const HE = { x: 960, y: 2010, h: 1880 };
const HOB = [1128, 934]; // the flame that is still on, beside you
const FACE = [960, HE.y - 0.882 * HE.h]; // the disc in his face
const NEAR = { s: 1.62, x: 960, y: 452 };
const FAR = { s: 1, x: 960, y: 540 };
const FOREARM = 1.22; // where his forearm goes from the hand: down, a little inwards

/** When the two words of the sentence fall, and when the hands stand open */
const beats = (s) => {
  const from = s.r('10.31') - 0.3;
  const [hands, next] = ['hands', 'next'].map((word) => s.T.G(word, 0, from));
  return { start: s.r('10.30'), hands, next, still: next + 1.1 };
};
const look = (t, b) => glideTo(NEAR, FAR, 0.05 * lin(b.start - 0.4, b.hands, t) + 0.95 * s2(lin(b.hands - 0.3, b.next + 0.3, t)));
/** The disc in his face as the way into this picture meets it: [x, y, r] */
export const eyeSpot = (t, s) => { const v = look(t, beats(s)); return [W / 2 + (FACE[0] - v.x) * v.s, H / 2 + (FACE[1] - v.y) * v.s, 25 * v.s]; };

const hisKitchen = () => art('s10 his kitchen', W + 240, H + 240, (c) => {
  c.translate(120, 120);
  field(c, 'his kitchen', NIGHT, 0.14, [960, 300, 1000, 760, 0.6, 1.2]);
  moonPatch(c, { pt: (X, Y) => [960 + X * 150, 1010 - Y * 150] }, { strength: 0.6, x: 1.1, y: 2.2, w: 6.2, h: 4.4, lean: 1.4 });
  form(c, plank(-120, 640, W + 240, 600), null, sh(0, 1120, 0, 600, '#050720', 0.95));
});
/** One of his hands: a fist low in the dark, then up beside the head and open. side −1 = left in the picture */
function handAt(t, b, side) {
  const late = side > 0 ? 0.12 : 0; // the second one comes a moment later
  const raise = s2(lin(b.hands - 0.12 + late, b.next + 0.12 + late, t));
  const open = lin(b.hands + 0.3 + late, b.next + 0.5 + late, t);
  const breath = Math.sin(t * 1.1 + side) * (1 - lin(b.still + 0.4, b.still + 1, t)); // it holds its breath before the way to the street
  return {
    at: [960 + side * mix(372, 560, raise), mix(850, 652, raise) - 34 * Math.sin(Math.PI * raise) + 5 * breath * raise],
    size: mix(1.12, 1.34, raise), angle: -side * (FOREARM + 0.807 + 0.16 * (1 - raise)), open: mix(0.06, 1, s2(open)) - 0.05 * Math.sin(Math.PI * open),
    lit: s2(lin(b.hands + 0.2 + late, b.next + 0.3 + late, t)),
  };
}
const DIM = { shell: matter('#1d2258', '#5a62b4', '#0b0f36', '#8f9ae0'), joint: matter('#0a0d2c', '#1c2458', '#060820', '#27306c') };
const onHim = ([x, y]) => [HE.x + (x * HE.h) / 1000, HE.y + (y * HE.h) / 1000];
/** The hob, its flame, and you, from behind: that small you are beside him */
function you(ctx, t, lit) {
  part(ctx, plank(1040, 936, 178, 500, 6), matter('#141d5a', '#8a6a86', '#070b2c', '#ffd28a'), HOB, { edge: 0.03, wrap: 0.4 });
  form(ctx, plank(1040, 932, 178, 7), P.g2);
  flame(ctx, HOB[0], 934, 108, 46, t, { count: 7 });
  personF(ctx, 934, 1196, 420, { ...CAST.you, t, back: 1, nod: 0.6, arms: 'down', l: mix(0.4, 1, lit), r: 1 });
}
/** Both sentences are one picture */
export function giantFront(ctx, t, s) {
  const b = beats(s);
  const run = s2(lin(b.hands - 0.2, b.next + 0.1, t)); // the light on its way from the head to the fingers
  const both = [handAt(t, b, -1), handAt(t, b, 1)];
  const shine = (both[0].lit + both[1].lit) / 2;
  through(ctx, look(t, b), (c) => {
    c.drawImage(hisKitchen(), -120, -120, W + 240, H + 240);
    halo(c, FACE[0], FACE[1] - 20, 620, P.c2, 0.5, { grain: 0.5 }); // his mind lights the wall
    const elbowAt = (side) => ({ to: [side * 240, -412], bend: side, pose: 'closed' }); // behind the large forearm
    robotF(c, HE.x, HE.y, HE.h, {
      who: SHELL.flame, lamp: [HOB[0] - 500, 700], nod: 1.5 * Math.sin(t * 0.9) * (1 - lin(b.still, b.still + 0.6, t)), eye: 1, mind: 1, flow: 0.02 + 0.98 * run,
      left: elbowAt(-1), right: elbowAt(1), apron: '#26264f', light: { edge: 0.05, wrap: 0.36 },
    });
    halo(c, ...FACE, 170, P.g2, 0.5, { grain: 0.3 });
    // what the light has not reached lies in the dark, and that edge sinks
    form(c, plank(-200, -200, W + 400, H + 400), null, sh(0, mix(830, 1500, run), 0, mix(520, 960, run), '#04061c', 0.96));
    if (run > 0) for (const side of [-1, 1]) trail(c, [[side * 34, -826], [side * 84, -790], [side * 118, -738], [side * 150, -600], [side * 168, -520]].map(onHim), { from: 0, to: clamp01(run * 1.8), w: 19 * lin(0, 0.14, run), alpha: 0.8 * lin(0, 0.14, run), colour: P.c0, glow: P.c2, smooth: false });
    both.forEach(({ at: [x, y], size, angle, open, lit }, i) => {
      const side = i ? 1 : -1;
      if (lit > 0) halo(c, x, y - 80, 640, P.c2, 0.7 * lit, { grain: 0.4 });
      const lamp = [mix(960, x - side * 500, lit), mix(300, y - 600, lit)];
      openHand(c, x, y, size, { who: shellBetween(DIM, SHELL.flame, Math.round(lit * 14) / 14), lamp, angle, flip: side > 0, open, reach: 760, flow: lit > 0 ? 1 : 0, glow: 0.8 * lit, light: { edge: 0.06 } });
      if (run > 0.5) { // up the forearm into the palm
        const way = Array.from({ length: 6 }, (_, k) => { const far = 700 - k * 118; return [x + -side * Math.cos(FOREARM) * far * size * 0.9 + -side * -40 * size, y + Math.sin(FOREARM) * far * size * 0.9]; });
        trail(c, way, { from: 0, to: clamp01(run * 2 - 1), w: 19, alpha: 0.8 * (1 - 0.35 * lit), colour: P.c0, glow: P.c2 });
      }
      if (lit <= 0) return;
      halo(c, x, y - 6, 330, P.c1, 0.6 * lit, { grain: 0.3 });
      halo(c, x, y - 6, 130, P.c0, 0.9 * lit, { grain: 0.2 });
    });
    you(c, t, shine);
  });
}
const clamp01 = (x) => Math.max(0, Math.min(1, x));
/** Both hands open, as a kept picture for the way out. The spot of light in his hands: side −1 | 1 → [x, y] */
export const openHands = (s) => art('s10 open hands', W, H, (c) => giantFront(c, beats(s).still + 1.2, s), 1.15);
export const palmSpot = (side) => [960 + side * 560, 646];
