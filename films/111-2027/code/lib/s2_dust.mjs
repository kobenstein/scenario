// 2.05 and 2.06 · We turn round to the machine. It has stood here for a long time: your yellow sleeve wipes the dust off its rim, and under the dust an engraving comes to light. VERSION 1 · TEN YEARS AGO
import {
  art, blob, circlePts, clamp, form, H, halo, limb, lin, LOOK, mix, orb, P, prng, rgba, s2, sh, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { turbine } from './machine.mjs';
import { smooth, through, timesOf } from './passage.mjs';
import { onCircle } from './s1_teile.mjs';
import { cabinetPicture, mirroredAt } from './s2_cabinet.mjs';
import { clipped } from './s3_teile.mjs';

const TURN = 2 * Math.PI;
const TOP = -Math.PI / 2;
/** The rim of the machine reaches from here to 1, shares of its radius. The letters stand on the circle LINE */
export const INNER = 0.876;
const LINE = 0.917;
/** The rim close up: middle and radius of the machine on the screen */
export const RIM = { x: 884, y: 2146, r: 1780 };
const TEXT = { size: 124, sp: 3 };
const START = -905; // the sleeve sets in here, just inside the left edge of the picture

/** When what happens in 2.05 and 2.06 */
export function dustPlan(s) {
  const row = timesOf(s, '2.05', '2.07');
  return { a: row.a, near: row.a + 0.2, close: row.a + 1.3, touch: row.w('new') - 0.06, first: row.w('first'), done: row.w('was', 0) + 0.06, ten: row.w('ten') - 0.08, ago: row.w('ago') + 0.12, off: row.w('ago') + 0.3, end: row.b };
}

/** The machine on the screen: whole at first, then we go to the upper edge of its rim. close 0..1 says how far we are */
export function machineAt(t, s) {
  const p = dustPlan(s);
  const u = smooth(p.near, p.close, t);
  const r = Math.exp(mix(Math.log(486), Math.log(RIM.r), u)) * (1 + 0.02 * lin(p.close, p.end, t));
  const along = (r - 486) / (RIM.r - 486);
  return { x: mix(960, RIM.x, along) + 5 * Math.sin(0.7 * t), y: mix(548, RIM.y, along) + 4 * Math.sin(0.9 * t), r, close: u };
}

/** Where the inscriptions stand: distances along the rim from its highest point, px at RIM.r */
function lettering(ctx) {
  const wide = (text) => [...text].reduce((sum, letter) => sum + (letter === ' ' ? TEXT.size * 0.24 : widthOf(ctx, letter, { size: TEXT.size, font: 'serif', weight: 600 })) + TEXT.sp, 0);
  const [one, two, gap] = [wide('VERSION 1'), wide('TEN YEARS AGO'), 120];
  const from = -(one + gap + two) / 2 + 40;
  return { one: from + one / 2, dot: from + one + gap / 2, two: from + one + gap + two / 2, start: from, middle: from + one + gap / 2, end: from + one + gap + two };
}

/** How far the sleeve has wiped, px along the rim. The sleeve rubs to and fro, the clean piece only grows */
function wiped(t, p, places) {
  const keys = [[p.touch, START], [p.touch + 0.4, places.start - 140], [p.first + 0.06, places.start - 92], [p.done, places.middle - 6], [p.ten, places.middle + 20], [p.ago, places.end + 60], [p.off + 0.5, places.end + 420]];
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) return mix(keys[i - 1][1], keys[i][1], smooth(keys[i - 1][0], keys[i][0], t));
  return keys.at(-1)[1];
}

// ── the store ─────────────────────────────────────────────────

/** Forgotten things on a shelf, as dark shapes. x runs from the left edge of the picture, y = 0 is the board */
const THINGS = [
  (c) => c.roundRect(40, -128, 168, 128, 10),
  (c) => { c.moveTo(232, 0); c.lineTo(232, -96); c.lineTo(262, -96); c.lineTo(262, 0); c.moveTo(268, 0); c.lineTo(268, -112); c.lineTo(292, -112); c.lineTo(292, 0); c.moveTo(300, 0); c.lineTo(322, -92); c.lineTo(346, -86); c.lineTo(326, 0); },
  (c) => { c.ellipse(452, -74, 62, 74, 0, 0, 7); c.rect(430, -162, 44, 30); },
  (c) => { c.rect(556, -56, 190, 56); c.rect(580, -104, 128, 48); },
];
/** The dark store where the machine stands. A beam of light falls in from a small window at the top right. close 0..1 = how far we have gone to the rim */
function paintStore(ctx, close) {
  const near = 1 + 0.42 * close;
  form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), '#2a2264', sh(-60, H + 60, 820, 200, '#0c0a2e', 0.96), sh(W + 60, -60, 1080, 470, '#6d55a4', 0.85));
  ctx.save();
  ctx.translate(-30 - 60 * close, 262 + 14 * close);
  ctx.scale(near, near);
  for (const [i, thing] of THINGS.entries()) form(ctx, thing, '#120e3c', sh([220, 350, 520, 750][i], -140, [130, 270, 440, 600][i], -20, '#7a68b8', 0.75));
  form(ctx, (c) => c.rect(-60, 0, 2100, 18), '#3a2f7a', sh(0, 0, 0, 18, '#0f0c3a', 0.95), sh(1100, 0, 300, 0, '#8d78c4', 0.6));
  for (const x of [130, 640, 1150]) form(ctx, [[x, 18], [x + 30, 18], [x + 30, 96], [x + 20, 96]], '#120e3c');
  ctx.restore();
  // the window and its light. When we stand close to the rim the window is out of the picture, only its light is left
  const [wx, wy] = [1700 + 420 * close, 116 - 280 * close];
  form(ctx, (c) => c.roundRect(wx - 122 * near, wy - 84 * near, 244 * near, 168 * near, 8), '#4a3f8c');
  for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) form(ctx, (c) => c.rect(wx + (-108 + 112 * i) * near, wy + (-70 + 74 * j) * near, 104 * near, 66 * near), '#ffe0b4', sh(wx + 120 * near, wy - 90 * near, wx - 60 * near, wy + 60 * near, '#fff7e2', 0.9));
  halo(ctx, wx, wy, 420 * near, '#ffb890', 0.42, { grain: 0.4 });
  for (let i = 0; i < 6; i++) { // the beam: six sleeves of light one inside the other, so that it has no edge
    const out = 1 - i / 6;
    const [a, b] = [[wx - 116 * near, wy - 84 * near - 40 * out], [wx + 100 * near, wy + 84 * near + 40 * out]];
    form(ctx, [a, b, [mix(620, 760, close) + 330 * out, H + 200], [-420 - 300 * out, mix(760, 560, close) + 240 - 330 * out]], null, sh(wx, wy, 240, 900, '#ffc9a0', 0.13));
  }
}
/** The store behind the machine. Before and after our way to the rim nothing moves in it, then it is one finished picture */
function store(ctx, { close }) {
  if (close > 0 && close < 1) paintStore(ctx, close);
  else ctx.drawImage(art(`the store of the machine ${close}`, W + 120, H + 120, (c) => { c.translate(60, 60); paintStore(c, close); }), -60, -60);
}

/** Dust that floats in the light */
function floating(ctx, t) {
  const random = prng(205);
  for (let i = 0; i < 80; i++) {
    const [x0, y0, size, speed, phase] = [random(), random(), random(), random(), random()];
    const x = ((x0 * 2200 + t * (8 + 14 * speed)) % 2200) - 140;
    const y = 40 + 900 * y0 + 26 * Math.sin(t * (0.3 + 0.4 * speed) + 7 * phase);
    const inBeam = clamp(1.15 - Math.abs(y - (900 - 0.5 * x)) / 360);
    if (inBeam <= 0) continue;
    form(ctx, circlePts(x, y, 1.6 + 3.4 * size * size, 10), rgba('#fff0dc', (0.25 + 0.65 * size) * inBeam * (0.6 + 0.4 * Math.sin(t * 1.3 + 9 * phase))));
  }
}
/** What the sleeve sets free: soft clouds that rise into the light, and crumbs that fall */
function setFree(ctx, t, p, places, m) {
  if (t < p.touch) return;
  const puff = art('puff of dust', 240, 240, (c) => {
    form(c, circlePts(120, 120, 116, 40), null, orb(120, 120, 114, '#a99bbf', 0.85, 1.1), orb(136, 88, 64, '#ffe3cc', 0.75, 1.2));
  });
  const spot = (born, side) => {
    const angle = TOP + (wiped(born, p, places) + 70) / RIM.r;
    return [m.x + m.r * side * Math.cos(angle), m.y + m.r * side * Math.sin(angle)];
  };
  const spots = prng(77);
  for (let i = 0; i < 74; i++) {
    const [side, drift, size, up] = [spots(), spots(), spots(), spots()];
    const born = p.touch + i * 0.05;
    const age = t - born;
    if (age <= 0 || age > 1.7 || born > p.off) continue;
    const [x0, y0] = spot(born, mix(0.93, 1.03, side));
    const [x, y] = [x0 + (40 + 150 * drift) * age, y0 - (70 + 170 * up) * age + 40 * age * age];
    const r = 30 + 60 * size + 95 * age;
    ctx.save();
    ctx.globalAlpha *= 0.42 * Math.min(1, age * 8) * (1 - age / 1.7) ** 1.4;
    ctx.drawImage(puff, x - r, y - r, 2 * r, 2 * r);
    ctx.restore();
  }
  const crumbs = prng(78);
  for (let i = 0; i < 100; i++) {
    const [side, push, size, turn] = [crumbs(), crumbs(), crumbs(), crumbs()];
    const born = p.touch + i * 0.036;
    const age = t - born;
    if (age <= 0 || age > 1 || born > p.off) continue;
    const [x0, y0] = spot(born, mix(INNER, 0.98, side));
    const [x, y] = [x0 + (90 - 180 * push) * age, y0 + 40 * age + 820 * age * age];
    const r = 2.5 + 7 * size * size;
    form(ctx, circlePts(x, y, r, 7, turn * 6), rgba('#a598b6', 0.95 * (1 - age ** 3)));
  }
}

// ── the rim ───────────────────────────────────────────────────

/** Colours of the rim: [metal, its dark sides, the light on it, upper edge, inner edge, dark line] */
const CLEAN = ['#1c86a6', P.c5, P.c1, P.c1, P.c0, P.c4];
const DUSTY = ['#80769b', '#372f63', '#d8c6cb', '#d9cbd0', '#a89db4', '#544a78'];
/** One piece of the rim from angle `from` to angle `to`. The dusty and the clean rim are the same rim, only in other colours */
function piece(ctx, m, from, to, [metal, dark, light, edge, inner, line]) {
  const { x, y, r } = m;
  if (to - from < 1e-4) return;
  const sector = (outer, inside) => (c) => { c.arc(x, y, outer * r, from, to); c.arc(x, y, inside * r, to, from, true); c.closePath(); };
  form(ctx, sector(1, INNER), metal, sh(x + 0.62 * r, y - 0.2 * r, x + 0.06 * r, y - 0.98 * r, dark, 0.92), sh(x - 0.66 * r, y - 0.55 * r, x - 0.04 * r, y - 0.98 * r, dark, 0.72), orb(x + 0.05 * r, y - 0.95 * r, 0.3 * r, light, 0.8));
  form(ctx, sector(1, 0.987), edge, sh(x + 0.7 * r, y, x, y - r, dark, 0.75));
  form(ctx, sector(INNER + 0.012, INNER), line, sh(x - 0.35 * r, y - 0.9 * r, x + 0.4 * r, y - 0.6 * r, inner, 0.8));
}
/** Screws along the inner edge, turned every which way */
function screws(ctx, m, clean) {
  const k = m.r / RIM.r;
  for (let i = -5; i <= 5; i++) {
    const angle = TOP + i * 0.1571;
    if ((angle - TOP) * RIM.r > clean) continue;
    const [x, y] = [m.x + 0.8935 * m.r * Math.cos(angle), m.y + 0.8935 * m.r * Math.sin(angle)];
    form(ctx, circlePts(x, y, 9 * k, 20), P.c4, sh(x + 9 * k, y - 9 * k, x - 5 * k, y + 5 * k, P.c0, 0.9));
    form(ctx, limb([[x - 6 * k * Math.cos(i * 2.1), y - 6 * k * Math.sin(i * 2.1)], [x + 6 * k * Math.cos(i * 2.1), y + 6 * k * Math.sin(i * 2.1)]], [1.3 * k, 1.3 * k], 4), P.c5);
  }
}
/** The dust that still lies on the rim from angle `from` on: a grey film, a soft layer on the upper edge, darker and lighter patches */
function dustLayer(ctx, m, from, to) {
  const { x, y, r } = m;
  const at = (angle, share) => [x + r * share * Math.cos(angle), y + r * share * Math.sin(angle)];
  piece(ctx, m, from, to, DUSTY);
  const random = prng(2050);
  const bumps = Array.from({ length: 96 }, () => random());
  const thick = (angle, tempo) => { const i = ((angle * tempo) % 96 + 96) % 96; const j = Math.floor(i); return mix(bumps[j], bumps[(j + 1) % 96], s2(i - j)); };
  const steps = Math.max(8, Math.round((to - from) * 90));
  const list = (share) => Array.from({ length: steps + 1 }, (_, i) => { const a = mix(from, to, i / steps); return at(a, share(a)); });
  const high = (a) => 0.013 * clamp(-Math.sin(a) * 2.4 - 0.5); // it lies only where the rim faces up
  form(ctx, [...list((a) => 1 + high(a) * (0.45 + 0.4 * thick(a, 19) + 0.25 * thick(a, 83))), ...list((a) => 0.988 - 0.007 * thick(a, 24) - 0.004 * thick(a, 71)).reverse()], '#a89ab2', sh(x, y - 1.016 * r, x, y - 0.98 * r, '#f0dcd2', 0.75), sh(x + 0.75 * r, y - 0.1 * r, x + 0.2 * r, y - 0.95 * r, '#4b4178', 0.85));
  form(ctx, [...list((a) => INNER + 0.008 + 0.016 * thick(a + 2, 43)), ...list(() => INNER - 0.003).reverse()], '#8f84a4', sh(x + 0.75 * r, y - 0.1 * r, x + 0.2 * r, y - 0.95 * r, '#372f63', 0.8));
  if (m.close < 0.3) return;
  for (let i = 0; i < 26; i++) { // patches
    const [where, share, long, tone] = [bumps[i], bumps[i + 26], bumps[i + 50], bumps[(i * 7) % 96]];
    const a = TOP - 0.55 + 1.2 * where;
    if (a - 0.05 < from) continue;
    const line = Array.from({ length: 7 }, (_, j) => at(a + (0.012 + 0.04 * long) * (j / 6 - 0.5) * 2, mix(0.9, 0.975, share) + 0.003 * Math.sin(j * 1.7 + i)));
    form(ctx, limb(line, line.map((_, j) => (6 + 15 * long) * Math.sin((Math.PI * (j + 0.5)) / 7)), 14), rgba(tone > 0.5 ? '#c6b7c2' : '#5f5580', 0.24));
  }
}
/** The rim with its inscription, clean up to `clean`, px along the rim. text 0..1 lets the inscription go */
export function rim(ctx, m, clean, text = 1) {
  const k = m.r / RIM.r;
  const front = TOP + clean / RIM.r;
  if (clean <= START) return dustLayer(ctx, m, TOP - Math.PI, TOP + Math.PI);
  const places = lettering(ctx);
  piece(ctx, m, TOP - Math.PI, front + 0.012, CLEAN);
  screws(ctx, m, clean);
  if (text > 0) {
    ctx.save();
    ctx.globalAlpha *= text;
    for (const [words, at, from] of [['VERSION 1', places.one, places.start], ['·', places.dot, places.middle - 30], ['TEN YEARS AGO', places.two, places.middle + 30]]) {
      if (clean < from - 20) continue;
      const style = { size: TEXT.size * k, font: 'serif', weight: 600, sp: TEXT.sp * k };
      const angle = TOP + at / RIM.r;
      onCircle(ctx, words, m.x + 2 * k, m.y + 3.4 * k, LINE * m.r, angle, { ...style, color: '#d5f8ff' }); // the lower edge of the cut catches the light
      onCircle(ctx, words, m.x, m.y, LINE * m.r, angle, { ...style, color: '#04192e' });
    }
    ctx.restore();
  }
  if (clean > 1150) return undefined;
  dustLayer(ctx, m, front, TOP + 1.5);
  // the dust that the sleeve pushes along in front of it
  const random = prng(9);
  for (let i = 0; i < 26; i++) {
    const [side, ahead, size] = [random(), random(), random()];
    const [angle, share] = [front + (16 + 44 * ahead * ahead) / RIM.r, mix(INNER + 0.006, 1.004, side)];
    const [x, y] = [m.x + m.r * share * Math.cos(angle), m.y + m.r * share * Math.sin(angle)];
    form(ctx, circlePts(x, y, (10 + 17 * size) * k, 14), i % 3 ? '#a093b3' : '#cfc0ca', sh(x + 16, y - 18, x - 8, y + 8, '#f4e3da', 0.6));
  }
  for (let i = 0; i < 7; i++) { // a few thin streaks stay behind
    const [share, long, back] = [mix(INNER + 0.02, 0.98, random()), (60 + 170 * random()) / RIM.r, (90 + 330 * random()) / RIM.r];
    if (front - back - long < TOP + START / RIM.r) continue;
    const line = Array.from({ length: 12 }, (_, j) => { const a = front - back - long * (j / 11); return [m.x + m.r * share * Math.cos(a), m.y + m.r * share * Math.sin(a)]; });
    form(ctx, limb(line, line.map((_, j) => 2.4 * k * Math.sin((Math.PI * (j + 0.4)) / 12)), 12), rgba('#b9c4d6', 0.4));
  }
  return undefined;
}

/** A cobweb from the rim to the corner of the room: nobody has been here for years */
function cobweb(ctx, m, t) {
  const a = 1 - smooth(0.5, 1, m.close);
  if (a <= 0) return;
  const spot = (angle) => [m.x + 1.004 * m.r * Math.cos(angle), m.y + 1.004 * m.r * Math.sin(angle)];
  const [one, two] = [spot(2.72), spot(2.2)];
  const corner = [mix(70, -400, m.close), mix(1010, 1500, m.close) + 4 * Math.sin(t)];
  const threads = [0, 0.25, 0.5, 0.75, 1].map((u) => [mix(one[0], two[0], u), mix(one[1], two[1], u)]);
  for (const end of threads) form(ctx, limb([corner, end], [1.1, 1.1], 6), rgba('#d9cff0', 0.5 * a));
  for (let ring = 1; ring < 6; ring++) {
    const u = 0.2 + 0.14 * ring;
    const line = threads.map((end) => [mix(corner[0], end[0], u), mix(corner[1], end[1], u)]);
    const sag = line.flatMap((point, i) => (i ? [[mix(line[i - 1][0], point[0], 0.5) - 5, mix(line[i - 1][1], point[1], 0.5) + 8], point] : [point]));
    form(ctx, limb(sag, sag.map(() => 0.9), 24), rgba('#d9cff0', 0.42 * a));
  }
}

// ── your arm ──────────────────────────────────────────────────

const RUB = 2.7; // strokes per second
/** Your right arm from below: the sleeve is pulled over the back of the hand up to the knuckles and wipes along the rim */
function yourArm(ctx, t, p, m, clean) {
  const coming = 1 - s2(lin(p.touch - 0.5, p.touch, t));
  const leaving = s2(lin(p.off, p.off + 0.5, t));
  if (coming >= 1 || leaving >= 1) return;
  const rubbing = clamp((t - p.touch) * 5) * (1 - leaving) * mix(1, 0.4, clamp((t - p.first) * 2)) * mix(1, 0.6, clamp((t - p.ten) * 3));
  const stroke = Math.sin(TURN * RUB * (t - p.touch));
  const angle = TOP + (clean + 74 + 40 * rubbing * stroke) / RIM.r;
  const share = 0.93 + 0.012 * rubbing * Math.cos(TURN * RUB * (t - p.touch));
  const [px, py] = [m.x + share * m.r * Math.cos(angle) + 560 * coming + 240 * leaving, m.y + share * m.r * Math.sin(angle) + 760 * coming + 760 * leaving];
  const fore = -2.05 + 0.34 * ((px - 900) / 900) + 0.035 * rubbing * stroke; // from the elbow up to the hand
  const [dx, dy] = [Math.cos(fore), Math.sin(fore)];
  const put = (out, aside) => [px + out * dx - aside * dy, py + out * dy + aside * dx];
  const [coat, lit, dark] = LOOK.yellow.coat;
  const cloth = [put(-1150, -190), put(-700, -152), put(-420, -128), put(-190, -116), put(-86, -112), put(-26, -88), put(-8, -34), put(-4, 22), put(-20, 76), put(-78, 108), put(-190, 116), put(-420, 134), put(-700, 164), put(-1150, 210)];
  const sleeve = (c) => blob(c, cloth, { k: 0.55 });
  ctx.save(); // the shadow it throws on the machine
  ctx.translate(-34, 46);
  form(ctx, sleeve, rgba('#061430', 0.5 * (1 - coming)));
  form(ctx, limb([put(-60, 0), put(210, 6)], [92, 84], 10), rgba('#061430', 0.5 * (1 - coming)));
  ctx.restore();
  hand(ctx, px, py, 430, { look: LOOK.yellow, pose: mixPose(POSE.flat, POSE.relaxed, 0.4 + 0.1 * stroke * rubbing), side: 'right', yaw: 180, pitch: -14, roll: (fore * 180) / Math.PI + 90 - 5, t, sleeve: false, lines: 0, l: 0.1, r: 0.95, top: 0.4, shade: 0.8 });
  // the cuff: a ribbed band round the knuckles
  const band = [put(-60, -100), put(20, -97), put(78, -92), put(100, -46), put(106, 0), put(100, 48), put(78, 94), put(20, 100), put(-60, 102)];
  form(ctx, (c) => blob(c, band, { k: 0.42 }), coat, sh(...put(20, -110), ...put(20, -10), dark, 0.85), sh(...put(20, 112), ...put(20, 30), lit, 0.95), sh(...put(-30, 0), ...put(50, 0), dark, 0.55), (c) => {
    for (let i = -4; i <= 4; i++) form(c, limb([put(-50, i * 21), put(30, i * 21.6), put(104, i * 21)], [1.6, 2.6, 1.6], 8), rgba(dark, 0.42));
    form(c, limb([put(76, -96), put(98, -48), put(103, 0), put(98, 50), put(76, 98)], [4, 5, 5, 5, 4], 20), rgba(lit, 0.6));
  });
  form(ctx, sleeve, coat, sh(...put(-400, -170), ...put(-400, 6), dark, 0.9), sh(...put(-400, 168), ...put(-400, 48), lit, 1), sh(...put(8, 0), ...put(-70, 0), dark, 0.35), (c) => {
    const shift = 6 * stroke * rubbing; // the folds give with every stroke
    for (const [from, aside, long, bend, thick] of [[-14, -58, 130, -14, 5], [-6, -8, 176, 10, 6], [-14, 46, 120, 16, 5], [-230, -112, 150, 60, 7], [-330, 128, 170, -70, 6], [-560, -146, 210, 84, 9], [-620, 150, 190, -88, 8]]) {
      form(c, limb([put(from + shift, aside), put(from - long * 0.5 + shift, aside + bend * 0.7), put(from - long, aside + bend)], [thick, thick * 0.7, 0.8], 14), rgba(dark, 0.6));
      form(c, limb([put(from + shift - 6, aside + 9), put(from - long * 0.5 + shift - 6, aside + bend * 0.7 + 9), put(from - long - 6, aside + bend + 9)], [thick * 0.8, thick * 0.6, 0.8], 14), rgba(lit, 0.4));
    }
  });
}

/** 2.05 and 2.06. arm = false leaves your arm away, text 0..1 lets the inscription go */
export function dust(ctx, t, s, { arm = true, text = 1 } = {}) {
  const p = dustPlan(s);
  const m = machineAt(t, s);
  const places = lettering(ctx);
  const clean = t > p.off + 0.4 ? 1200 : wiped(t, p, places);
  store(ctx, m);
  cobweb(ctx, m, t);
  if (m.close < 0.96) form(ctx, (c) => c.ellipse(m.x, m.y + 1.02 * m.r, 1.2 * m.r, 0.08 * m.r, 0, 0, 7), rgba('#080626', 0.8)); // it stands on the floor
  turbine(ctx, m.x, m.y, m.r, { turn: 0.5 * t, blur: 0.72, lit: 0.55, glow: 0.35 });
  if (m.close > 0) clipped(ctx, circlePts(m.x, m.y, INNER * m.r, 90), (c) => form(c, (q) => q.rect(-60, -60, W + 120, H + 120), null, sh(0, H + 60, 0, m.y - INNER * m.r - 40, '#06122c', 0.85 * m.close)));
  rim(ctx, m, clean, text);
  halo(ctx, m.x + 0.3 * m.r, m.y - 0.98 * m.r, 0.42 * m.r, '#ffb08a', 0.26 * m.close, { grain: 0.4 });
  floating(ctx, t);
  if (arm) yourArm(ctx, t, p, m, clean);
  setFree(ctx, t, p, places, m);
}

/** 2.04 → 2.05: into the mirror image of the machine. The corridor goes dark, and when it is light again the machine is the real one and stands in its store */
export const mirrorIsTheMachine = {
  k: 'fn',
  lead: 0.42,
  dur: 1.05,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const from = mirroredAt(t, s);
    const to = machineAt(t, s);
    const share = smooth(0, 0.96, u);
    const r = Math.exp(mix(Math.log(from.r), Math.log(to.r), share));
    const along = (r - from.r) / (to.r - from.r);
    const now = { x: mix(from.x, to.x, along), y: mix(from.y, to.y, along), r };
    if (u < 0.52) through(ctx, from, now, (c) => cabinetPicture(c, t, s));
    else through(ctx, to, now, after);
    form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), rgba('#0c0a2e', u < 0.52 ? smooth(0.06, 0.5, u) : 1 - smooth(0.54, 1, u)));
    ctx.save();
    ctx.globalAlpha *= smooth(0.1, 0.5, u); // the mirror image becomes solid
    clipped(ctx, circlePts(now.x, now.y, r * 1.004, 120), (c) => through(c, to, now, after));
    ctx.restore();
    return undefined;
  },
};
