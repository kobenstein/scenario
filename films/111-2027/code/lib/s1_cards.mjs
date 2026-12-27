// 1.03 to 1.05 · The ring of the empty year is the circle of light under a card lamp. A man in aubergine lays six years of cards round the machine, then it beats four of the best.
import {
  art, at, blob, circlePts, clamp, form, H, halo, limb, lin, memo, mix, mixHex, orb, P, personF, plate, prng, rgba, s2, scaled, sh, type, W, widthOf, withUnit, xo,
} from '../../../../bausatz/index.mjs';
import { handShape } from '../../../../bausatz/person-parts.mjs';
import { turbine } from './machine.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { hoop, yearRing } from './ring.mjs';
import { ringNow, millPlan, theMill } from './s1_mill.mjs';
import { card, onCircle, turned } from './s1_teile.mjs';
import { rolling } from './signs.mjs';

const TURN = 2 * Math.PI;

export function cardPlan(s) {
  const w = (phrase, nth = 0) => s.T.G(phrase, nth, s.r('1.03') - 0.1);
  return {
    ask: s.r('1.03'), noam: w('Noam Brown'), rises: w('He spent') - 0.18, spent: w('spent six'), six: w('six years of'), poker: w('poker'), end: w('In the end'), beat: w('beat the'), best: w('best players'), world: w('world One'), one: s.r('1.06'),
  };
}

// ── the camera over the table: r = px for its radius of 500 units, squash 1 = straight from above ──
const BEHIND = { x: 1080, y: 640, r: 735, squash: 0.4 };
const ABOVE = { x: 742, y: 540, r: 500, squash: 1 };
const HIGHER = { x: 672, y: 540, r: 384, squash: 1 };
const blend = (from, to, u) => Object.fromEntries(Object.keys(from).map((key) => [key, mix(from[key], to[key], u)]));
export function tableCamera(t, p) {
  const behind = { ...BEHIND, r: BEHIND.r * (1 + 0.025 * (t - p.noam)) };
  const above = { ...ABOVE, r: ABOVE.r * (1 + 0.008 * (t - p.six)) };
  const higher = { ...HIGHER, r: HIGHER.r * (1 + 0.012 * (t - p.beat)) };
  return blend(blend(behind, above, smooth(p.rises, p.rises + 1.05, t)), higher, smooth(p.end - 0.62, p.beat - 0.08, t));
}

// ── room and table ──
export const room = () => memo('room of the card table', () => plate(W + 80, H + 80, (x, y) => 0.95 * Math.exp(-((Math.hypot((x - 800) / 1020, (y - 580) / 760)) ** 2.2)), [[0, '#0d0a34'], [0.35, '#1b1250'], [0.7, '#33206e'], [1, '#4c2f88']], { grain: 0.3, seed: 21 }));
const felt = () => art('violet felt', 1240, 1240, (c) => {
  c.translate(620, 620);
  form(c, hoop(0, 0, 590, 480), '#2a1450', orbIn0(590), sh(-420, -420, 80, 80, '#7a4a9e', 0.8), sh(420, 420, -80, -80, '#120a30', 0.9));
  form(c, hoop(0, 0, 503, 0.1), '#5c3fc0', orb(0, 0, 470, '#a988ff', 0.95), orb(0, 0, 210, '#d9c4ff', 0.6));
  form(c, hoop(0, 0, 503, 440), null, sh(300, 380, 60, 80, '#22125a', 0.75));
}, 1);
const orbIn0 = (r) => orb(0, 0, r, '#4a2670', 0.5);
/** Draws in the units of the table: radius 500, origin in its middle */
export function onTable(ctx, cam, draw) {
  ctx.save();
  ctx.translate(cam.x, cam.y);
  ctx.scale(cam.r / 500, (cam.r / 500) * cam.squash);
  withUnit(cam.r / 500, () => draw(ctx));
  ctx.restore();
}
/** The table with its padded rim and its brass ring. light 0..1 = the lamp over it */
export function table(ctx, cam, { light = 1, brass = 1 } = {}) {
  const thick = 46 * (cam.r / 500) * Math.sqrt(1 - cam.squash ** 2);
  if (thick > 1) { // its side, as long as we see it from the side
    form(ctx, (c) => { c.ellipse(cam.x, cam.y + thick, 1.18 * cam.r, 1.18 * cam.r * cam.squash, 0, 0, Math.PI); c.ellipse(cam.x, cam.y, 1.18 * cam.r, 1.18 * cam.r * cam.squash, 0, Math.PI, 0, true); c.closePath(); }, '#1a0d3a', sh(cam.x - 1.2 * cam.r, 0, cam.x - 0.5 * cam.r, 0, '#6a3f8e', 0.6));
  }
  onTable(ctx, cam, (c) => {
    c.drawImage(felt(), -620, -620);
    if (light > 0) halo(c, 0, -20, 520, '#ffb877', 0.42 * light, { grain: 0.4 });
    if (light < 1) form(c, hoop(0, 0, 592, 0.1), rgba('#0e0a35', 0.9 * (1 - light)));
    if (brass > 0) {
      c.save();
      c.globalAlpha *= brass;
      yearRing(c, 0, 0, 506, { gold: 0.12, marks: 0, glow: 0.35 });
      c.restore();
    }
  });
}

// ── the cards: six circles round the machine, one a year ──
const RINGS = [148, 206, 264, 322, 380, 438];
const DEALT = (() => {
  const random = prng(68);
  const list = [];
  RINGS.forEach((radius, year) => {
    const many = Math.round((TURN * radius) / 45);
    for (let i = 0; i < many; i++) list.push({ year, i, share: i / many, radius: radius + 3 * (random() - 0.5), angle: Math.PI / 2 + (i / many) * TURN + 0.04 * (random() - 0.5), turn: 0.24 * (random() - 0.5), kind: random() < 0.3 ? 1 + Math.floor(random() * 32) : 0, spin: 2.5 + 3 * random() });
  });
  return list;
})();
/** When circle number `year` is begun and full */
const yearStart = (year, p) => mix(p.six - 0.1, p.poker - 0.28, year / 6);
const yearLong = (p) => (p.poker - 0.28 - p.six + 0.1) / 6;

/** Where the hands are: [x, y] in units of the table. deal 0..1 = how far the hand that deals has gone out */
const handsAt = (t, p) => {
  const works = smooth(p.rises + 0.35, p.six - 0.1, t) * (1 - smooth(p.poker + 0.12, p.end - 0.25, t));
  const beat = Math.sin(t * 21);
  return { works, left: [-96, 512 + 330 * (1 - works)], right: [92 + 22 * beat, 486 - 14 * beat + 350 * (1 - works)] };
};

function cards(c, t, p, size) {
  const { left, right } = handsAt(t, p);
  const goes = (item) => lin(p.end - 0.5 + 0.06 * (5 - item.year), p.end + 0.34 + 0.05 * (5 - item.year), t); // in the end the machine takes them all in
  for (const item of DEALT) {
    const start = yearStart(item.year, p) + item.share * yearLong(p) * 0.94 - 0.2;
    const u = lin(start, start + 0.3, t);
    if (u <= 0) continue;
    const gone = goes(item);
    if (gone >= 1) continue;
    const fly = xo(u * 0.75) / xo(0.75);
    const swallow = gone * gone;
    const radius = mix(item.radius, 40, swallow);
    const angle = item.angle + 2.6 * swallow;
    const [x, y] = [mix(mix(left[0], right[0], 0.7), radius * Math.cos(angle), fly), mix(right[1], radius * Math.sin(angle), fly)];
    const lifted = Math.sin(Math.PI * Math.min(1, fly * 1.02));
    card(c, x, y - 26 * lifted, 38 * size * (1 + 0.35 * lifted) * mix(1, 0.4, swallow), angle + Math.PI / 2 + item.turn + item.spin * (1 - fly), item.kind, { shadow: 0.45 });
  }
}

/** Both sleeves and hands of the man in aubergine, from above */
function hands(c, t, p) {
  const { works, left, right } = handsAt(t, p);
  if (works <= 0.01) return;
  const look = CAST.brown;
  for (const [side, palm] of [[-1, left], [1, right]]) {
    const shoulder = [side * 235, 900];
    const elbow = [side * 262, 700];
    const wrist = [mix(palm[0], elbow[0], 0.26), mix(palm[1], elbow[1], 0.26)];
    if (side < 0) { // the pack in his left hand
      for (let i = 5; i >= 0; i--) card(c, palm[0] + 12 + i * 1.6, palm[1] - 22 - i * 2.2, 50, -0.5, 0, { shadow: i === 5 ? 0.6 : 0 });
    }
    handShape(c, look, palm[0], palm[1], Math.atan2(palm[1] - wrist[1], palm[0] - wrist[0]), side, 1.75, side);
    form(c, limb([shoulder, elbow, wrist], [86, 74, 46]), look.coat[0], sh(elbow[0] + side * 90, elbow[1] + 60, elbow[0] - side * 10, elbow[1] - 20, look.coat[2], 0.9), sh(wrist[0], wrist[1] - 70, wrist[0] + side * 30, wrist[1] + 60, look.coat[1], 0.85));
  }
}

// ── the four players ──
const PLAYERS = [
  { angle: -0.82, look: CAST.dark, hair: '#2a1a2e' }, { angle: 0.8, look: { ...CAST.dark, coat: ['#2d4482', '#ffdf9c', '#121e4b'], skin: ['#694435', '#ffd598', '#36232b'] }, hair: '#0d0a1c' },
  { angle: 2.3, look: { ...CAST.dark, coat: ['#3b2b68', '#ffd67a', '#1a1340'], skin: ['#c98f69', '#ffd3a2', '#74483a'] }, hair: '#4a2c22' }, { angle: 3.95, look: { ...CAST.dark, coat: ['#1c2662', '#ffd67a', '#0c1138'], skin: ['#b67d57', '#f4c18b', '#68402f'] }, hair: '#1b1230' },
];
/** One of them from above, sitting outside the rim. The x axis looks to the middle of the table */
function player(c, i, t, p) {
  const { angle, look, hair } = PLAYERS[i];
  const comes = xo(lin(p.end - 0.4 + 0.07 * i, p.beat + 0.1 + 0.06 * i, t));
  const lays = p.beat - 0.12 + 0.11 * i;
  const out = s2(lin(lays - 0.32, lays, t)) * (1 - 0.6 * s2(lin(lays + 0.25, lays + 0.75, t)));
  const down = s2(lin(p.best - 0.1, p.world, t)); // the head sinks
  c.save();
  c.rotate(angle);
  const leaves = smooth(p.one - 0.75 + 0.04 * i, p.one + 0.02, t); // they get up and are gone
  c.translate(mix(1340, 650, comes) + 7 * Math.sin(t * 0.9 + i * 2) + 26 * down + 560 * leaves, 0);
  c.rotate(Math.PI);
  form(c, (q) => q.roundRect(-150, -96, 130, 192, 50), '#150c36', sh(20, 0, -80, 0, '#5a3a86', 0.5)); // the chair
  const reach = mix(196, 300, out);
  for (const side of [-1, 1]) {
    const palm = [reach, side * mix(74, 34, out)];
    handShape(c, look, palm[0], palm[1], -side * 0.35, 0, 1.55, side);
    form(c, limb([[0, side * 118], [mix(92, 130, out), side * 122], [palm[0] - 34, palm[1] + side * 12]], [58, 50, 34]), look.coat[0], sh(palm[0] + 10, side * 10, palm[0] - 90, side * 70, look.coat[1], 0.6), sh(-60, side * 170, 60, side * 80, look.coat[2], 0.9));
  }
  form(c, (q) => blob(q, [[62, 0], [54, 96], [8, 164], [-52, 150], [-78, 60], [-80, 0], [-78, -60], [-52, -150], [8, -164], [54, -96]]), look.coat[0], sh(-90, 0, 10, 0, look.coat[2], 0.85), sh(84, 0, 34, 0, look.coat[1], 0.7));
  const nod = 16 * down;
  form(c, circlePts(26 + nod, 0, 50, 40), look.skin[0], sh(84 + nod, 0, 50 + nod, 0, look.skin[1], 0.9));
  form(c, (q) => blob(q, [[56 + nod, 0], [44 + nod, 42], [4 + nod, 56], [-40 + nod, 36], [-50 + nod, 0], [-40 + nod, -36], [4 + nod, -56], [44 + nod, -42]]), hair, sh(70 + nod, 0, 16 + nod, 0, mixHex(hair, '#ffd9a0', 0.6), 0.85));
  c.restore();
}
/** What a player had in front of him: two cards that he lays down, and his chips, which slide to the machine */
const CHIPS = [['#f3c65a', '#7a4a1c'], ['#efe6da', '#5b4a9e'], ['#54479e', '#efe6da']];
function stakes(c, i, t, p, taken = 0) {
  const { angle } = PLAYERS[i];
  const lays = p.beat - 0.12 + 0.11 * i;
  const u = s2(lin(lays - 0.2, lays, t));
  if (u > 0) {
    for (const side of [-1, 1]) {
      if (side === taken) continue;
      const [r, off] = [mix(415, 318, u), side * 26];
      card(c, r * Math.cos(angle) - off * Math.sin(angle), r * Math.sin(angle) + off * Math.cos(angle), 52 * (1 + 0.25 * (1 - u)), angle - Math.PI / 2 + side * 0.1, 0, { shadow: 0.5 });
    }
  }
  const random = prng(31 + i);
  for (let n = 0; n < 7; n++) {
    const [ox, oy, high, tone] = [56 * (random() - 0.5) + (n % 3) * 54 - 54, 66 + Math.floor(n / 3) * 50 + 10 * random(), 3 + Math.floor(5 * random()), Math.floor(3 * random())];
    const go = smooth(p.best - 0.06 + 0.035 * n + 0.05 * i, p.best + 0.72 + 0.05 * n + 0.05 * i, t);
    const comes = s2(lin(p.end - 0.1 + 0.03 * n, p.end + 0.28 + 0.03 * n, t));
    if (comes <= 0) continue;
    const from = [mix(560, 408, comes) + ox * 0.3, (i % 2 ? 1 : -1) * oy];
    const spread = (n - 3) * 0.17;
    const r = mix(from[0], 158 + 26 * (n % 2), go);
    const a = angle + mix(from[1] / 430, spread, go);
    chips(c, r * Math.cos(a), r * Math.sin(a), 26, high, CHIPS[tone], 0.6 * n);
  }
}
/** A pile of chips from above, a little from the side so that one sees how high it is */
function chips(c, x, y, r, high, [colour, mark], turn) {
  form(c, circlePts(x + 7, y + 9, r + 2, 30), rgba('#160b34', 0.55));
  for (let i = 0; i < high; i++) {
    const [px, py] = [x + 0.6 * Math.sin(i * 5), y - i * 3.6];
    form(c, circlePts(px, py, r, 30), mixHex(colour, '#160b34', 0.35 * (1 - i / high)), i === high - 1 && sh(px - r, py - r, px + 4, py + 4, '#ffffff', 0.65), i === high - 1 && sh(px + r, py + r, px, py, '#2a1450', 0.5));
  }
  const top = y - (high - 1) * 3.6;
  c.save();
  c.translate(x + 0.6 * Math.sin((high - 1) * 5), top);
  c.rotate(turn);
  c.strokeStyle = mark;
  c.lineWidth = r * 0.24;
  for (let i = 0; i < 6; i++) {
    c.beginPath();
    c.arc(0, 0, r * 0.86, (i / 6) * TURN, (i / 6) * TURN + 0.42);
    c.stroke();
  }
  c.lineWidth = r * 0.07;
  c.beginPath();
  c.arc(0, 0, r * 0.55, 0, TURN);
  c.stroke();
  c.restore();
}

// ── the lamp and the man ──
function lamp(ctx, x, y, size, light) {
  if (y > -900 && y < 900) {
    halo(ctx, x, y + 30 * size, 620 * size, P.amber, 0.7 * light, { grain: 0.4 });
    scaled(ctx, x, y, size, (c) => {
      form(c, limb([[0, -700], [0, -150]], [5, 5], 6), '#1a0d3a');
      form(c, (q) => { q.moveTo(-54, -176); q.bezierCurveTo(-60, -196, 60, -196, 54, -176); q.bezierCurveTo(90, -90, 190, -40, 236, 14); q.lineTo(-236, 14); q.bezierCurveTo(-190, -40, -90, -90, -54, -176); q.closePath(); }, '#5b2450', sh(250, -40, 60, -80, '#24103a', 0.9), sh(-250, -20, -110, -70, '#d98a6a', 0.75), sh(0, 30, 0, -40, '#ffb866', 0.6 * light));
      form(c, (q) => q.ellipse(0, 14, 236, 34, 0, 0, 7), mixHex('#3a1c48', '#ffe2a0', light), orb(0, 14, 150, '#fff8df', light));
      form(c, (q) => { q.ellipse(0, 14, 238, 35, 0, 0, Math.PI); q.ellipse(0, 10, 238, 35, 0, Math.PI, 0, true); q.closePath(); }, '#f2b45c', sh(240, 0, 60, 0, '#7a3a3a', 0.7));
    });
  }
}
/** Noam Brown from behind, his pack of cards in the light */
function brown(ctx, t, p, up) {
  if (up >= 1) return;
  const h = 1560 * mix(1, 1.5, up ** 1.3);
  const [x, y] = [mix(430, 600, up), 2010 + 1500 * up ** 1.25 + 26 * (1 - s2(lin(p.ask - 0.2, p.noam, t)))];
  const riffle = Math.sin(t * 9);
  personF(ctx, x, y, h, {
    t, back: 1, arms: 'hold', raise: 0.2 + 0.03 * riffle, look: CAST.brown, l: 0.75, r: 1, shade: 0.9, sit: 0, away: 0.86, turn: 0.35, nod: -0.2,
    thing: (c) => { for (let i = 7; i >= 0; i--) card(c, 18 + i * 2.4, -46 - i * 3.4 - (i < 4 ? 5 * (1 + riffle) : 0), 86, 0.22 + 0.045 * i, i === 0 ? 1 : 0, { shadow: 0 }); },
  });
}

/** 1.03 to 1.05 */
export function cardTable(ctx, t, s, { over = null, light = 1, taken = 0, pot = 1, haze = 1 } = {}) {
  const p = cardPlan(s);
  const cam = over ?? tableCamera(t, p);
  const up = smooth(p.rises, p.rises + 1.05, t);
  if (!over) ctx.drawImage(room(), -40, -40, W + 80, H + 80);
  if (haze > 0) halo(ctx, cam.x, cam.y, 1.7 * cam.r, '#6a45c8', 0.5 * light * haze, { grain: 0.4 });
  table(ctx, cam, { light });
  const turn = turned(t, [[p.noam, 1.6], [p.poker, 5.5], [p.end, 9], [p.beat, 6], [p.world, 6]]);
  onTable(ctx, cam, (c) => {
    if (t < p.poker) onCircle(c, 'NOAM BROWN', 0, 0, 318, -Math.PI / 2 + 0.16 * (1 - up), { size: 148, color: '#ffe7b4', sp: 6, a: at(t, p.noam - 0.06, 0.2, s2) * (1 - smooth(p.six + 0.2, p.poker - 0.6, t)) });
    if (t > p.six - 0.5 && t < p.beat) cards(c, t, p, 1);
    if (t > p.end - 0.2 && pot > 0) {
      c.save();
      c.globalAlpha *= pot;
      PLAYERS.forEach((_, i) => stakes(c, i, t, p, i === 1 ? taken : 0));
      c.restore();
    }
    if (over) return;
    const eats = smooth(p.end - 0.45, p.end + 0.2, t);
    const [big, glows] = [mix(92, 122, eats), 0.55 + 0.45 * eats];
    form(c, circlePts(9, 12, big * 1.05, 60), rgba('#160b34', 0.5));
    turbine(c, 0, 0, big, { turn, blur: 0.25 + 0.5 * eats, lit: 1, glow: glows });
  });
  if (t > p.end - 0.5 && t < p.one + 0.1) onTable(ctx, cam, (c) => PLAYERS.forEach((_, i) => player(c, i, t, p)));
  if (over) return;
  onTable(ctx, cam, (c) => hands(c, t, p));
  lamp(ctx, mix(1060, 900, up), mix(168, -900, up ** 1.4), mix(1, 1.8, up), 1);
  brown(ctx, t, p, up);
  count(ctx, t, p);
}
/** Where the card lies that stands up for the next picture: [x, y] on the table, its rotation, its width in units */
export const chosen = () => { const a = PLAYERS[1].angle; return { x: 318 * Math.cos(a) + 26 * Math.sin(a), y: 318 * Math.sin(a) - 26 * Math.cos(a), turn: a - Math.PI / 2 - 0.1, size: 52 }; };
/** What stands in the dark beside the table: 6 YEARS, then 2017 · FOUR TOP PROS */
export function count(ctx, t, p) {
  const there = at(t, p.six - 0.06, 0.4) * (1 - smooth(p.end - 0.55, p.end - 0.2, t));
  if (there > 0) {
    let years = 1;
    for (let i = 1; i < 6; i++) years += s2(lin(yearStart(i, p) - 0.05, yearStart(i, p) + 0.16, t));
    ctx.save();
    ctx.beginPath();
    ctx.rect(1290, 250, 640, 330);
    ctx.clip();
    ctx.globalAlpha *= clamp(there * 2);
    rolling(ctx, years, 1586, 552 + 90 * (1 - there), { size: 400, font: 'serif', color: '#ffe7b4', align: 'center' });
    ctx.restore();
    const look = { size: 132, font: 'serif', sp: 6, color: P.cream };
    const [one, many] = ['YEAR', 'YEARS'].map((word) => widthOf(ctx, word, look));
    const plural = s2(lin(yearStart(1, p) - 0.12, yearStart(1, p) + 0.2, t));
    const left = 1586 - mix(one, many, plural) / 2;
    type(ctx, 'YEAR', left, 700, { ...look, a: clamp(there * 2) });
    if (plural > 0) type(ctx, 'S', left + one, 700, { ...look, a: clamp(there * 2) * plural });
  }
  const second = at(t, p.beat - 0.06, 0.45);
  const leaves = smooth(p.one - 0.5, p.one - 0.06, t);
  if (second > 0 && leaves < 1) {
    ctx.save();
    ctx.translate(760 * leaves, 0);
    ctx.save();
    ctx.beginPath();
    ctx.rect(1240, 330, 700, 242); // it comes up behind an edge just under its own line, so it never stands there all at once
    ctx.clip();
    type(ctx, '2017', 1566, 560 + 220 * (1 - second), { size: 250, font: 'serif', align: 'center', color: '#ffe7b4' });
    ctx.restore();
    const third = at(t, p.best - 0.06, 0.45);
    if (third > 0) type(ctx, 'FOUR TOP PROS', 1566, 660 + 26 * (1 - third), { size: 54, font: 'sans', weight: 700, align: 'center', sp: 5, color: P.cream, a: clamp(third * 1.6) });
    ctx.restore();
  }
}

// ── the way in: the ring tips over and is the rim of the light ──
export const ringToTable = {
  k: 'fn', lead: 0.62, dur: 1.24,
  fn(ctx, u, before, after, t, s) {
    const [old, p] = [millPlan(s), cardPlan(timesOf(s, '1.03', '1.06'))];
    const tips = smooth(p.ask - 0.62, p.noam - 0.04, t);
    const dark = smooth(p.ask - 0.6, p.ask - 0.24, t); // the lamp of the mill goes out, only the ring keeps its light
    const cam = tableCamera(t, p);
    const from = ringNow(Math.min(t, p.ask), old);
    const flat = { x: cam.x, y: cam.y, a: [cam.r, 0], b: [0, cam.r * cam.squash] };
    const now = { x: mix(from.x, flat.x, tips), y: mix(from.y, flat.y, tips), a: [0, 1].map((i) => mix(from.a[i], flat.a[i], tips)), b: [0, 1].map((i) => mix(from.b[i], flat.b[i], tips)) };
    if (dark < 1) theMill(ctx, t, s);
    const glowNow = mix(0.75 * dark, 0.35, smooth(p.ask - 0.1, p.noam, t)); // as the mill sinks into the dark, this ring takes over its glow
    form(ctx, (c) => c.rect(-40, -40, W + 80, H + 80), rgba('#0d0a34', dark));
    ctx.save();
    ctx.globalAlpha *= dark * smooth(p.ask - 0.35, p.ask + 0.15, t);
    ctx.drawImage(room(), -40, -40, W + 80, H + 80);
    ctx.restore();
    // inside the ring the lamp comes on: felt
    const glows = smooth(p.ask - 0.45, p.ask + 0.12, t);
    const laid = (draw) => {
      ctx.save();
      ctx.transform(now.a[0] / 500, now.a[1] / 500, now.b[0] / 500, now.b[1] / 500, now.x, now.y);
      withUnit(Math.hypot(...now.a) / 500, () => draw(ctx));
      ctx.restore();
    };
    halo(ctx, now.x, now.y, 1.7 * cam.r, '#6a45c8', 0.5 * glows, { grain: 0.4 });
    if (tips > 0.55) { // its side, when it lies
      const thick = 46 * (cam.r / 500) * Math.sqrt(1 - cam.squash ** 2) * lin(0.55, 1, tips);
      const [rx, ry] = [1.18 * now.a[0], 1.18 * now.b[1]];
      form(ctx, (c) => { c.ellipse(now.x, now.y + thick, rx, ry, 0, 0, Math.PI); c.ellipse(now.x, now.y, rx, ry, 0, Math.PI, 0, true); c.closePath(); }, rgba('#1a0d3a', lin(0.55, 0.8, tips)), sh(now.x - 1.02 * rx, 0, now.x - 0.42 * rx, 0, '#6a3f8e', 0.6 * lin(0.6, 1, tips)));
    }
    laid((c) => {
      c.save();
      c.globalAlpha *= glows;
      c.drawImage(felt(), -620, -620);
      halo(c, 0, -20, 520, '#ffb877', 0.42, { grain: 0.4 });
      c.restore();
      const slim = smooth(p.ask - 0.4, p.ask + 0.2, t);
      c.save();
      c.globalAlpha *= lin(0, 0.12, u); // it comes over the ring of the mill, on which the light of your knocking still lies
      yearRing(c, 0, 0, mix(500, 506, tips), { gold: mix(1, 0.12, slim), marks: 1 - lin(0, 0.6, slim), glow: glowNow });
      c.restore();
      if (t > p.noam - 0.2) onCircle(c, 'NOAM BROWN', 0, 0, 318, -Math.PI / 2 + 0.16, { size: 148, color: '#ffe7b4', sp: 6, a: at(t, p.noam - 0.06, 0.2, s2) });
      if (glows > 0.4) {
        c.save();
        c.globalAlpha *= lin(0.4, 0.8, glows);
        form(c, circlePts(9, 12, 97, 60), rgba('#160b34', 0.5));
        turbine(c, 0, 0, 92, { turn: turned(t, [[p.noam, 1.6], [p.poker, 5.5]]), blur: 0.25, lit: 1, glow: 0.55 });
        c.restore();
      }
    });
    const comes = smooth(p.ask - 0.4, p.noam, t);
    lamp(ctx, 1060, mix(-420, 168, comes), 1, glows);
    scaled(ctx, 0, mix(900, 0, comes), 1, (c) => brown(c, t, p, 0));
  },
};
