// The pin of the waitlist is a wrecking ball now (5.111). You put the helmet on, two more weights come down on their ropes (5.113) and all three fall (5.114). The floor holds, but it draws together like wet leather (5.115).
import { art, form, lin, mix, orb, personF, rgba, ring, s2, sh, type, xo } from '../../../../bausatz/index.mjs';
import { chances, clod, floorEdge, placed, TONE, WHO } from './signs.mjs';
import { filmed, rect, settle, sleeveArm, track } from './s4_parts.mjs';
import { dashed, INK, lit, stars } from './s5c_parts.mjs';

const TOP = 770;
const THICK = 150;
const MID = 960; // the middle of the floor and of the ball
const HANG = 330;
const LONG = { full: 1700, less: 1700 * (13 / 23) }; // the slab is drawn to scale: 2,300 and 1,300

/** Helmet, origin in the middle of the head that wears it, in units of the body */
const helmet = (c) => {
  form(c, (q) => { q.moveTo(-96, -14); q.bezierCurveTo(-98, -132, 98, -132, 96, -14); q.closePath(); }, '#dfe8ee', sh(-110, -120, 10, -20, '#ffffff', 0.9), sh(110, 0, 20, -60, '#5f7fa6', 0.7));
  form(c, (q) => q.roundRect(-16, -112, 32, 100, 12), '#c8d6e2', sh(-18, 0, 6, 0, '#ffffff', 0.8));
  form(c, (q) => q.roundRect(-116, -24, 232, 24, 12), '#dfe8ee', sh(0, -26, 0, 4, '#ffffff', 0.8), sh(120, 0, 0, 0, '#5f7fa6', 0.6));
};
/** You with the helmet: up 0..1 = from the belly to the head, off 0..1 = the hands go down again */
function you(ctx, x, y, h, { t, up, off, nod, lean = 0, sit = 0 }) {
  const k = h / 1000;
  const at = (px, py) => [x + px * k, y + py * k];
  const lift = [0, mix(-560, -960, up)];
  personF(ctx, x, y, h, { t, ...WHO.you, arms: 'none', nod, turn: 0.55, lean, sit, l: 0.4, r: 1 });
  placed(ctx, ...at(lift[0] + 5 + lean, lift[1] + 24 * (up >= 1 ? -nod : 0)), k, 0.04 * Math.sin(t * 2) * (1 - off), helmet);
  for (const side of [-1, 1]) {
    const held = [side * 112, lift[1] - 8];
    const hand = [mix(held[0], side * 134, off), mix(held[1], -440, off)];
    const elbow = [mix(side * mix(176, 196, up), side * 138, off), mix(mix(-560, -800, up), -606, off)];
    sleeveArm(ctx, [at(side * 98, -760), at(...elbow), at(...hand)], h, WHO.you.look, { lit: side > 0 ? 1 : 0.4 });
  }
}

const rope = (ctx, x, y, share = 1) => form(ctx, rect(x - 12, y - 2600 * share, 24, 2600 * share), '#3a3f66', sh(x - 17, 0, x + 6, 0, '#aab6e6', 0.8));
const lines = (ctx, texts, y, size, a, color) => { if (a > 0) texts.forEach((text, i) => type(ctx, text, 0, y + i * size * 0.98, { size, align: 'center', color, a })); };
const ballArt = () => art('129h ball', 480, 480, (c) => { c.translate(240, 240); const r = 210; form(c, (q) => q.arc(0, 0, r, 0, 7), TONE.brass[0], sh(0.9 * r, r, -0.1 * r, -0.1 * r, TONE.brass[2], 0.9), orb(-0.32 * r, -0.35 * r, 0.78 * r, TONE.brass[1], 1)); }, 1.5);
const ironArt = () => art('129h iron', 520, 460, (c) => {
  form(c, (q) => { q.arc(260, 74, 54, 0, 7); q.arc(260, 74, 30, 0, 7, true); }, TONE.steel[2], sh(200, 30, 270, 90, TONE.steel[1], 0.8));
  form(c, [[110, 104], [410, 104], [500, 440], [20, 440]], '#5b699f', sh(20, 60, 260, 330, '#c6d2ff', 0.85), sh(520, 450, 300, 250, '#1c2350', 0.9));
  form(c, [[110, 104], [410, 104], [418, 134], [102, 134]], '#7f8dc4', sh(0, 100, 0, 140, '#eef2ff', 0.8));
}, 1.5);
const blockArt = () => art('129h block', 480, 460, (c) => {
  form(c, (q) => q.roundRect(10, 30, 460, 420, 26), '#2f7f86', sh(0, 0, 250, 300, '#a8ecdc', 0.8), sh(490, 460, 260, 240, '#0e3346', 0.9));
  Object.assign(c, { strokeStyle: rgba('#0e3346', 0.45), lineWidth: 7 });
  c.beginPath(); c.roundRect(34, 54, 412, 372, 16); c.stroke();
  for (const [x, y] of [[58, 78], [422, 78], [58, 402], [422, 402]]) form(c, (q) => q.arc(x, y, 11, 0, 7), '#8fd8cf', orb(x - 3, y - 3, 10, '#ffffff', 0.8));
}, 1.5);
/** x, half its height, the words on it, how it comes down: [seconds it falls, seconds it hits] */
const WEIGHTS = [
  { x: MID, half: 210, text: ['HALF', 'THE WAGES', 'GONE'], size: 92, from: -60, color: '#4a2412', word: 'Half the', fall: 'wages', hit: 'gone' },
  { x: 1560, half: 215, text: ['PROFITS', 'SLIP AWAY'], size: 88, from: 40, color: '#f3efe2', word: 'some of', fall: 'slip', hit: 'away' },
  { x: 2130, half: 225, text: ['A TENTH', 'LESS', 'IS MADE'], size: 94, from: -64, color: '#f3efe2', word: 'a tenth', fall: 'tenth', hit: 'less' },
];
const hitAt = (s, i) => s.w(WEIGHTS[i].hit) + [0, 0, -0.05][i];
const goneUp = (t, s) => settle(s.r('5.115') - 0.15, s.w('twenty-three') + 0.35, t);

/** Length of the slab right now, and its number */
const longAt = (t, s) => {
  const show = settle(s.r('5.115') - 0.1, s.w('twenty-three') + 0.3, t);
  const shrink = lin(s.w('shrinks') - 0.05, s.w('thirteen') + 0.1, t);
  const pull = s2(shrink) + 0.05 * Math.sin(shrink * 9) * (1 - shrink) * lin(0, 0.2, shrink);
  return { long: mix(mix(5200, LONG.full, show), LONG.less, pull), show, pull: s2(shrink) };
};
const cam = track((s) => [
  [s.a + 0.65, 960, 540, 1], [s.r('5.113') - 0.1, 940, 560, 1.06], [s.w('at once') - 0.1, 1290, 500, 0.72], [s.w('country'), 1330, 520, 0.76, (u) => u],
  [s.w('Then') + 0.1, 1240, 560, 0.8], [s.w('shrinks'), 960, 640, 1.0], [s.b + 0.7, 960, 690, 1.16],
]);
export const breakShot = filmed(cam, (ctx, t, s) => {
  ctx.drawImage(lit('wrecking night', 3600, 1900, [[1000, 640, 640, 2.1, 0.5], [2100, 500, 420, 1.4, 0.22]], { stops: [[0, INK], [0.32, '#13204f'], [0.62, '#454a86'], [0.85, '#a9718a'], [1, '#f2b98a']], seed: 1301, left: -700, den: 0.5 }), -700, -480, 3600, 1900);
  stars(ctx, t, { x: -650, y: -420, w: 3400, h: 700, count: 120, seed: 1302 });
  for (const [x, y, w, kind, seed] of [[150, 470, 230, 'houses', 3], [1980, 400, 210, 'town', 6], [2560, 520, 260, 'shop', 5]]) clod(ctx, x, y + 8 * Math.sin(t * 0.8 + seed), w, { kind, seed, haze: 0.55, den: 1 });
  const { long, pull } = longAt(t, s);
  const hits = WEIGHTS.map((_, i) => hitAt(s, i));
  const load = hits.reduce((sum, hit) => sum + (t < hit ? 0 : 1 - Math.exp(-(t - hit) * 9)), 0) * (1 - goneUp(t, s));
  const shake = hits.reduce((sum, hit) => sum + ring(t - hit, 5, 7), 0) + 0.5 * ring(t - s.w('shrinks') - 0.6, 4, 5);
  const [left, thick] = [MID - long / 2, THICK * (1 + 0.16 * pull)];
  const wrinkle = (x) => 5 * pull * (1 - 0.6 * lin(s.w('thirteen'), s.b, t)) * Math.sin(x / 26 + t * 2);
  // what is missing now keeps its outline
  if (pull > 0.02) dashed(ctx, rect(MID - LONG.full / 2, TOP, LONG.full, THICK), { a: pull * 0.9, t, width: 6, color: '#fff3dc' });
  ctx.save();
  ctx.translate(0, 10 * shake);
  const spread = Math.min(1, long / 3000);
  const F = floorEdge(ctx, left, TOP + wrinkle(left), long, { thick, sag: 22 * load + 14 * Math.sin(pull * Math.PI), foot: 420, den: 1, light: [MID, 700], beams: 40, pillars: [-2, -1, 0, 1, 2].map((i) => ({ x: MID + i * mix(210, 560, spread), kind: ['gold', 'glass', 'checks', 'glass', 'gold'][i + 2], w: 104 })) });
  number(ctx, t, s, pull, TOP + thick * 0.5);
  // dust where they hit
  hits.forEach((hit, i) => puff(ctx, WEIGHTS[i].x + (i === 1 ? 40 : 0), F.top(WEIGHTS[i].x) + 4, t - hit, i));
  WEIGHTS.forEach((weight, i) => drawWeight(ctx, weight, i, t, s, F));
  const x = mix(470, 640, settle(s.w('shrinks') - 0.2, s.w('thirteen'), t));
  const hop = hits.reduce((sum, hit) => sum + Math.max(0, Math.sin(Math.PI * lin(hit, hit + 0.34, t))) * 34, 0);
  const sure = s.w('sure');
  form(ctx, (c) => c.ellipse(x, F.top(x) + 6, 74 - hop, 11, 0, 0, 7), rgba(INK, 0.4));
  you(ctx, x, F.top(x) + 8 - hop, 420, {
    t, up: settle(sure + 0.12, sure + 0.62, t), off: settle(sure + 0.72, sure + 1.15, t), nod: 0.35 - 0.95 * Math.sin(Math.PI * lin(sure - 0.05, sure + 0.32, t)) - 0.4 * settle(s.w('shrinks') - 0.2, s.w('thirteen'), t),
    lean: 14 * shake + 10 * Math.sin(t * 6) * Math.sin(Math.PI * lin(s.w('shrinks'), s.b, t)),
  });
  ctx.restore();
}, (t, s) => [960, 520, mix(1500, 1250, longAt(t, s).show), 0.5, INK]);

/** $2,300 on the front of the slab rolls on to ABOUT $1,300 */
function number(ctx, t, s, pull, y) {
  const come = settle(s.w('twenty-three') - 0.1, s.w('hundred'), t);
  if (come <= 0) return;
  const turn = xo(lin(s.w('about') - 0.12, s.w('about') + 0.4, t));
  ctx.save();
  ctx.beginPath();
  ctx.rect(MID - 700, y - 66, 1400, 132);
  ctx.clip();
  type(ctx, '$2,300', MID, y + 40 - 150 * turn, { size: 116, align: 'center', color: '#4a2412', a: come });
  type(ctx, 'ABOUT $1,300', MID, y + 40 + 150 * (1 - turn), { size: 116, align: 'center', color: '#4a2412', a: lin(0, 0.2, turn) });
  ctx.restore();
}
function puff(ctx, x, y, since, seed) {
  if (since <= 0 || since > 1.3) return;
  const v = chances(1310 + seed, 30);
  const go = xo(since / 1.3);
  const a = 0.7 * (1 - s2(since / 1.3));
  for (let i = 0; i < 14; i++) { const dir = i % 2 ? 1 : -1; const r = (12 + 26 * v[i]) * (0.4 + go); form(ctx, (c) => c.arc(x + dir * (130 + (90 + 260 * v[i + 14]) * go), y - 14 - 70 * v[(i * 3) % 30] * go, r, 0, 7), rgba(i % 3 ? '#e9c088' : '#b9a4d8', a)); }
}
function drawWeight(ctx, { x, half, text, size, from, color, word }, i, t, s, F) {
  const come = i ? s2(lin(s.w('everything') - 0.35 + 0.25 * i, s.w('at once') + 0.15 + 0.1 * i, t)) : 1;
  const hit = hitAt(s, i);
  const drop = lin(hit - 0.34, hit, t) ** 2;
  const rest = F.top(x) - half + 4;
  const up = goneUp(t, s);
  const y = mix(mix(HANG, rest, drop), -900, up ** 1.5) - 1500 * (1 - come);
  if (y < -850) return;
  const swing = (1 - drop) * 0.012 * Math.sin((t - s.a) * 1.5 + i) * lin(s.a + 0.65, s.a + 1.6, t) + 0.014 * ring(t - s.w('at once') - 0.2, 0.8, 1.2) * (i ? 1 : 0.4);
  const slip = i === 1 ? 40 * settle(hit, hit + 0.5, t) : 0;
  ctx.save();
  ctx.translate(x + slip, y - 1700);
  ctx.rotate(swing);
  ctx.translate(0, 1700);
  if (drop > 0.02 && up < 0.05) { const shade = 0.45 * drop; form(ctx, (c) => c.ellipse(0, half + 2, half * 1.02, 13, 0, 0, 7), rgba(INK, shade)); }
  rope(ctx, 0, -half + 12);
  if (i === 0) { form(ctx, rect(-36, -half - 34, 72, 50), TONE.brass[2], sh(-42, 0, 17, 0, TONE.brass[1], 0.7)); ctx.drawImage(ballArt(), -240, -240, 480, 480); }
  if (i === 1) ctx.drawImage(ironArt(), -260, -half - 25, 520, 460);
  if (i === 2) { form(ctx, rect(-30, -half - 24, 60, 40), '#1f5a66'); ctx.drawImage(blockArt(), -240, -half - 10, 480, 460); }
  const said = s.w(word) - 0.12;
  const before = i ? 0 : settle(s.a + 0.5, s.a + 0.75, t) * (1 - settle(s.w('and threw') - 0.1, s.w('everything'), t));
  if (before > 0) ['CAN YOU', 'STILL', 'BREAK IT?'].forEach((line, n) => type(ctx, line, 0, -62 + n * 88, { size: 88, align: 'center', color, a: before * settle(s.a + 0.5 + 0.28 * n, s.a + 0.72 + 0.28 * n, t) }));
  lines(ctx, text, from + 4, size, settle(said, said + 0.25, t), color);
  ctx.restore();
}
/** The slab on the screen, for the way out */
export const slabOutline = breakShot.on((t, s) => { const { long, pull } = longAt(t, s); return rect(MID - long / 2, TOP, long, THICK * (1 + 0.16 * pull)); });
