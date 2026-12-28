// Rows 1.05 and 1.06: an empty road above the Pacific at first light, a warning sign with nothing on it, and you with one ear on the asphalt. Then the road breathes: it is the back of a sperm whale, and the camera goes under.
import {
  art, blob, canvas, circlePts, clamp, form, glide, H, halo, limb, lin, memo, mix, mixHex, osc, plate, prng, q4, resample, rgba, s2, sh, soft, stage, trace, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { airBubble, rays, sleepers, specks, water } from './s1a_deep.mjs';
import { WHO } from './look.mjs';
import { lying, lyingShade } from './s1a_lying.mjs';
import { box, still } from './s1a_parts.mjs';
import { edgeOfPlates } from './s1a_quake.mjs';
import { whale } from './whale.mjs';

const DAWN = { sun: 330, horizon: 330 }; // where the sun will rise, and the horizon when the camera has come to rest
const sky = () => memo('1a dawn sky', () => plate(W + 120, 620, (x, y) => {
  const glow = Math.exp(-(((x - 60 - DAWN.sun) / 640) ** 2) - (((620 - y) / 210) ** 2));
  return clamp(0.05 + 0.42 * (y / 620) ** 1.7 + 0.62 * glow);
}, [[0, '#1c2350'], [0.28, '#454079'], [0.5, '#a0698c'], [0.75, '#eb9f86'], [1, '#ffe3ac']], { grain: 0.26, seed: 5 }));
const seaTop = () => memo('1a dawn sea', () => plate(W + 120, 420, (x, y) => clamp(0.2 + 0.72 * Math.exp(-(((x - 60 - DAWN.sun) / (120 + y * 0.8)) ** 2)) * (0.66 + 0.34 * swellAt(x, y)) - 0.16 * (y / 420) + 0.05 * swellAt(x * 0.7 + 300, y)), [[0, '#0e2748'], [0.3, '#235069'], [0.6, '#8f8492'], [1, '#ffd9a4']], { grain: 0.3, step: 2, seed: 7 }));
/** Waves that crowd towards the horizon and never run in straight rows */
const swellAt = (x, y) => Math.sin(34 * Math.log(1 + y / 80) + 2.3 * Math.sin(x * 0.011 + y * 0.05) + 1.4 * Math.sin(x * 0.029 - y * 0.09)) * (0.6 + 0.4 * Math.sin(x * 0.017 + y * 0.031));
/** Sky and sea down from the horizon at y */
function morning(ctx, t, y) {
  ctx.drawImage(sky(), -60, y - 620);
  if (y > 560) form(ctx, box(-60, -60, W + 120, y - 555), '#1c2350');
  halo(ctx, DAWN.sun, y - 4, 520, '#ffcf94', 0.55, { flat: 0.6 });
  for (const [i, x, dy, long] of [[0, 120, -150, 560], [1, 760, -214, 700], [2, 1330, -120, 480], [3, 500, -74, 420]]) form(ctx, limb([[x + 5 * t, y + dy], [x + long * 0.5 + 5 * t, y + dy - 9], [x + long + 5 * t, y + dy + 4]], [2, 10 + 2 * i, 2], 24), i % 2 ? '#f0a78e' : '#8a628c', sh(0, y + dy + 14, 0, y + dy - 4, '#ffd3a4', 0.6));
  ctx.drawImage(seaTop(), -60 + osc(t, 5), y, W + 120, 760);
  for (let i = 0; i < 6; i++) { // the swell rolls towards the shore: each wave has the morning on its back and the night in front of it
    const u = (i / 6 + t * 0.085) % 1;
    const [low, thick, seen] = [y + 14 + 640 * u ** 1.9, 3 + 58 * u ** 1.5, clamp(u * 6) * clamp((1 - u) * 5)];
    if (low - thick > H + 40) continue;
    const crest = Array.from({ length: 13 }, (_, k) => [-80 + k * 130 * (0.75 + 0.25 * u), low + thick * 0.7 * Math.sin(k * 1.1 + i * 2.4 + t * 0.8)]);
    const radii = crest.map((_, k) => thick * (0.35 + 0.65 * Math.sin((Math.PI * (k + 0.5)) / 13)));
    form(ctx, limb(crest.map(([a, b]) => [a, b + thick * 0.9]), radii, 40), rgba('#101f48', 0.4 * seen));
    form(ctx, limb(crest, radii.map((r) => r * 0.5), 40), rgba('#ffc9a0', 0.42 * seen));
  }
  const random = prng(18);
  for (let i = 0; i < 70; i++) { // glitter below the sun
    const [u, side, wave] = [random(), random() - 0.5, random() * 7];
    const a = clamp(0.5 + 0.5 * Math.sin(t * 2.2 + wave * 3));
    form(ctx, box(DAWN.sun + side * (90 + 520 * u) - 20 * (0.4 + u), y + 6 + 330 * u ** 1.6, 40 * (0.4 + u), 1.5 + 4 * u), rgba('#fff0cd', Math.round(a * 8) / 12));
  }
}

// ── 1.05 · the road ──
const bend = (Z) => 0.0042 * Math.max(0, Z - 6) ** 2;
const ROAD = 3.5; // metres from the middle to the edge
/** when = { start, back: the camera draws back, listen, end: from here on it stands still, because the way to the whale begins } */
const camera = (t, { start, back, listen, end }) => {
  const u = s2(lin(back, listen + 0.05, t));
  const walked = Math.min(t, end) - start;
  return stage({ x: mix(0.3, 0.32, u) + 0.012 * walked, h: 1.35, d: mix(2.0, 3.6, u) - 0.03 * walked, yh: mix(446, DAWN.horizon, u), f: 1400, cx: 880 });
};
const depthsOf = (S, count = 46) => Array.from({ length: count }, (_, i) => (0.55 - S.d) + (240 + S.d) * (i / (count - 1)) ** 3.2);
const strip = (S, a, b) => { const list = depthsOf(S); return [...list.map((Z) => S.pt(a + bend(Z), 0, Z)), ...list.toReversed().map((Z) => S.pt(b + bend(Z), 0, Z))]; };
export const asphalt = (S) => strip(S, -ROAD, ROAD);
/** Asphalt, seen flat: grains, old repairs */
const grit = () => art('1a asphalt', 1400, 700, (c) => {
  const random = prng(404);
  for (let i = 0; i < 1500; i++) { const [x, y, r, light] = [random() * 1400, random() * 700, mix(0.6, 2.6, random() ** 2), random()]; form(c, circlePts(x, y, r, 6), light > 0.6 ? 'rgba(214,176,190,0.42)' : 'rgba(14,12,40,0.5)'); }
});
const signFace = () => art('1a sign', 520, 760, (c) => { // origin 260, 250 = the middle of the diamond
  c.translate(260, 250);
  form(c, box(-13, 180, 26, 340), '#4a4666', sh(-14, 0, 6, 0, '#ffd0a0', 0.8));
  const diamond = (r, round) => { const pts = []; for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2 - Math.PI / 2; for (const d of [-round, round]) pts.push([r * Math.cos(a) + d * Math.cos(a + (d > 0 ? 1 : 1) * Math.PI / 2) - Math.abs(d) * Math.cos(a), r * Math.sin(a) + d * Math.sin(a + Math.PI / 2) - Math.abs(d) * Math.sin(a)]); } return pts; };
  form(c, diamond(238, 18), '#231c30');
  form(c, diamond(230, 17), '#c98a3a', sh(-220, 40, 60, -40, '#ffd98c', 0.85), sh(200, 150, 0, 0, '#6b3a34', 0.7));
  c.lineWidth = 9;
  c.strokeStyle = '#231c30';
  c.beginPath();
  trace(c, diamond(204, 15));
  c.stroke();
  for (const y of [-196, 196]) form(c, circlePts(0, y * 0.86, 7, 14), '#5b3a35', sh(-6, 0, 3, 0, '#ffe6b8', 0.8));
}, 1.3);
const roadside = () => soft('1a near grass', 900, 420, (c) => {
  const random = prng(92);
  for (let i = 0; i < 130; i++) { const [x, high, lean] = [random() * 900, mix(90, 380, random() ** 1.4) * mix(0.5, 1, random()), mix(-70, 120, random())]; form(c, [[x - 7, 430], [x + 7, 430], [x + lean, 430 - high]], random() > 0.5 ? '#141233' : '#251d44'); }
}, 9);

/** The land without sky and sea: slope, road, rail and sign. sink = px it has gone down */
export function land(ctx, t, when, { you = true, sink = 0, noRoad = false } = {}) {
  const S = camera(t, when);
  ctx.save();
  ctx.translate(0, sink);
  // the coast ahead: headlands that step back into the haze, then the slope on the right
  const y0 = S.yh;
  form(ctx, (c) => blob(c, [[1120, y0 + 6], [1240, y0 - 40], [1420, y0 - 92], [1700, y0 - 150], [2020, y0 - 190], [2020, y0 + 60], [1120, y0 + 30]]), '#7a5a83', sh(1100, 0, 1500, 0, '#e79c8c', 0.6));
  form(ctx, (c) => blob(c, [[1010, y0 + 8], [1150, y0 - 18], [1330, y0 - 60], [1560, y0 - 160], [1780, y0 - 270], [2040, y0 - 330], [2040, y0 + 300], [1200, y0 + 120]]), '#3f3563', sh(1000, 0, 1600, 0, '#c07d86', 0.55), sh(1700, y0 + 200, 1500, y0 - 60, '#1a1840', 0.7));
  const near = strip(S, -5.1, 60);
  form(ctx, near, '#2f2b55', sh(-60, 0, 1500, 0, '#8d6680', 0.6), sh(0, H, 0, S.yh + 80, '#17153a', 0.55));
  // the edge of the cliff
  form(ctx, strip(S, -5.5, -5.05), '#e6a78f');
  if (!noRoad) {
    form(ctx, asphalt(S), '#4a4370', sh(DAWN.sun, S.yh, DAWN.sun + 700, S.yh + 620, '#d08d8c', 0.6), sh(W, H, 900, 500, '#1f1b46', 0.75), (c) => {
      c.globalAlpha *= 0.8;
      c.drawImage(grit(), -40, S.yh + 60, 2000, 1000);
    });
    for (const side of [-1, 1]) form(ctx, strip(S, side * ROAD - 0.16 * side - 0.07, side * ROAD - 0.16 * side + 0.07), rgba('#f2d7cb', 0.75));
    // long shadows of the posts, thrown to the right and towards us
    const posts = Array.from({ length: 12 }, (_, i) => i * 3.4 - 1.6 - (S.d - 2) * 0);
    const [sx, sz] = [3.4, -1.15];
    for (const Z of posts) {
      if (Z + sz * 0.75 < 0.4 - S.d) continue;
      const X = -4.55 + bend(Z);
      form(ctx, [S.pt(X, 0, Z), S.pt(X + 0.16, 0, Z), S.pt(X + 0.16 + sx * 0.75, 0, Z + sz * 0.75), S.pt(X + sx * 0.75, 0, Z + sz * 0.75)], rgba('#1b173f', 0.42));
    }
    const rail = depthsOf(S).filter((Z) => Z > 0.8 - S.d);
    form(ctx, [...rail.map((Z) => S.pt(-4.55 + bend(Z) + sx * 0.72, 0, Z + sz * 0.72)), ...rail.toReversed().map((Z) => S.pt(-4.55 + bend(Z) + sx * 0.5, 0, Z + sz * 0.5))].filter(([, y]) => y < 4000), rgba('#1b173f', 0.38));
    form(ctx, strip(S, -0.075, 0.075), '#ffd98a', sh(0, H, 0, S.yh + 40, '#e39a4c', 0.55));
  }
  // the rail itself
  for (let i = 11; i >= 0; i--) {
    const Z = i * 3.4 - 1.6;
    if (Z < 0.7 - S.d) continue;
    const X = -4.55 + bend(Z);
    const [x, y] = S.pt(X, 0, Z);
    const k = S.k(Z);
    form(ctx, box(x, y - 0.75 * k, 0.15 * k, 0.75 * k), '#2a2550', sh(x - 2, 0, x + 0.08 * k, 0, '#ffc79a', 0.8));
  }
  const along = depthsOf(S).filter((Z) => Z > 0.7 - S.d);
  const beam = (low, high) => [...along.map((Z) => S.pt(-4.5 + bend(Z), high, Z)), ...along.toReversed().map((Z) => S.pt(-4.5 + bend(Z), low, Z))];
  form(ctx, beam(0.44, 0.74), '#5d5282', sh(0, S.yh - 40, 0, S.yh + 520, '#f0b08f', 0.35));
  form(ctx, beam(0.68, 0.74), '#ffd4a6');
  // the sign: a warning about nothing
  const [px, Z] = [4.5, 7];
  const k = S.k(Z);
  const [x, y] = S.pt(px, 0, Z);
  const s = (k * 3.9) / 760;
  const wind = 0.012 * Math.sin(t * 1.9) + 0.008 * Math.sin(t * 5.3);
  if (!noRoad) form(ctx, [[x - 8, y], [x + 14, y], [x + 760, y + 210], [x + 700, y + 216]], rgba('#17143a', 0.6));
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(wind);
  ctx.scale(s, s);
  ctx.drawImage(signFace(), -260, -770, 520, 760);
  form(ctx, (c) => c.roundRect(-232, -336, 464, 104, 12), '#231c30');
  form(ctx, (c) => c.roundRect(-225, -329, 450, 90, 9), '#c98a3a', sh(-220, 0, 60, 0, '#ffd98c', 0.85), sh(240, 0, 60, 0, '#6b3a34', 0.6));
  const said = when.california;
  type(ctx, 'CALIFORNIA', 0, -264, { size: 64, font: 'sans', weight: 700, sp: 3, align: 'center', color: '#231c30', a: s2(lin(said - 0.1, said + 0.25, t)) });
  ctx.restore();
  if (you) youOnRoad(ctx, t, when, S);
  ctx.restore();
  ctx.drawImage(roadside(), 1330 + osc(t, 14, 2), 780 + sink * 1.2 + 90 * (1 - s2(lin(when.back, when.listen, t))), 900, 420);
}
const spot = (S) => S.pt(-0.18, 0, 0);
export function youOnRoad(ctx, t, when, S = camera(t, when), shadow = 1) {
  const [x, y] = spot(S);
  const long = 1.75 * S.k(0);
  if (y > H + 330) return;
  if (shadow > 0) lyingShade(ctx, x, y, long, 210, '#17143a', 0.6 * shadow);
  lying(ctx, x, y, long, { ...WHO.you, t, hush: q4(lin(when.listen - 0.35, when.listen + 0.25, t)), l: 1 });
}
export function coastRoad(ctx, t, when, options) {
  const wakes = s2(lin(when.back, when.listen, t)) * (1 - s2(lin(when.end - 0.7, when.end - 0.1, t)));
  morning(ctx, t, camera(t, when).yh);
  land(ctx, t, when, { sink: 9 * wakes * (1 - Math.cos((t - when.back) * 2.6)), ...options }); // the road already breathes: it is the back of a whale
}
/** The line in the middle of the road as an outline */
export const middleLine = (t, when) => strip(camera(t, when), -0.075, 0.075);

/** 1.04 ⇒ 1.05: the opening tears wide, the road lies in it, and the gold between the plates turns and is the line in its middle */
export function tearsOpen(ctx, u, { before, after }, { t, open, when }) {
  after(ctx);
  if (u >= 1) return;
  const picture = still(0, before);
  const part = q4(lin(0.02, 0.94, u));
  const turn = s2(lin(0.05, 0.85, u));
  // the gold of the opening, first as broad as it was, then the narrow stripe
  const gap = resample([...edgeOfPlates(-1, open), ...edgeOfPlates(1, open).toReversed()], 200);
  const lane = resample(middleLine(t, when), 200);
  const start = lane.map((_, i) => lane[(i + 150) % 200]);
  const gold = gap.map(([x, y], i) => { const v = s2(clamp(turn)); return [mix(x, start[i][0], v), mix(y, start[i][1], v)]; });
  ctx.save();
  ctx.globalAlpha *= 1 - s2(lin(0.78, 1, u));
  halo(ctx, 960, 760, 1000, '#ffbe55', 0.6 * (1 - u), { flat: 0.5 });
  form(ctx, gold, '#ffd98a', sh(0, 1000, 0, 500, '#fff3c4', 0.6 * (1 - turn)));
  ctx.restore();
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(0, side * part * (side < 0 ? 900 : 470));
    ctx.beginPath();
    trace(ctx, side < 0 ? [[-80, -80], [W + 80, -80], ...edgeOfPlates(-1, open, 2).toReversed()] : [...edgeOfPlates(1, open, -2), [W + 80, H + 80], [-80, H + 80]]);
    ctx.clip();
    ctx.drawImage(picture, 0, 0);
    ctx.restore();
  }
  if (u < 0.12) { ctx.save(); ctx.globalAlpha *= 1 - lin(0, 0.12, u); ctx.drawImage(picture, 0, 0); ctx.restore(); }
}

// ── 1.06 · the road was a whale ──
/** The number 29 as a cloud of bubbles: [x, y, r] in heights of the number, 0, 0 = the middle of its foot */
export const bubbles29 = () => memo('1a bubbles 29', () => {
  const [probe, c] = canvas(420, 300);
  type(c, '29', 210, 262, { size: 330, align: 'center', color: '#ffffff' });
  const data = c.getImageData(0, 0, 420, 300).data;
  const inside = (x, y) => x >= 0 && y >= 0 && x < 420 && y < 300 && data[(Math.round(y) * probe.width + Math.round(x)) * 4 + 3] > 120;
  const random = prng(2929);
  const dots = [];
  for (let tries = 0; tries < 9000 && dots.length < 330; tries++) {
    const [x, y, want] = [random() * 420, random() * 300, mix(3.2, 8.4, random() ** 1.5)];
    if (!inside(x, y)) continue;
    let r = want;
    while (r > 2.6 && !(inside(x - r * 0.7, y) && inside(x + r * 0.7, y) && inside(x, y - r * 0.7) && inside(x, y + r * 0.7))) r -= 0.6;
    if (dots.some(([dx, dy, dr]) => Math.hypot(dx - x, dy - y) < dr + r - 1.2)) continue;
    dots.push([x, y, r]);
  }
  return dots.map(([x, y, r]) => [(x - 210) / 231, (y - 262) / 231, r / 231]);
});

const ONBACK = { x: 0.062, back: -119 }; // where you lie on the whale, in lengths from its middle
/** How the camera goes: long = the whale in px, x, y = the spot where you lie, front = the edge of the water on the lens */
const dive = (t, when, S0) => {
  const [x0, y0] = S0;
  const [long, x, y, front] = glide(t, [[when.start, [5300, x0, y0, H + 170]], [when.under, [4900, x0 + 20, y0 - 30, H + 40]], [when.under + 1.5, [2420, 1430, 172, 232]], [when.end, [2330, 1390, 164, 222]]]);
  return { long, x, y, front };
};
export const restSpot = (t, when) => spot(camera(t, when));
/** road = the options of 1.05, so that you lie exactly where you lay. bare = without you and without the whale */
export function whaleRide(ctx, t, when, road, { bare = false } = {}) {
  const S0 = restSpot(road.end, road);
  const { long, x, y, front } = dive(t, when, S0);
  const k = long / 1000;
  const heave = 0.004 * long * Math.sin((t - when.start) * 1.9) * s2(lin(when.start, when.start + 0.8, t));
  const mid = [x - ONBACK.x * long, y - ONBACK.back * k + heave];
  const horizon = mix(DAWN.horizon, 150, s2(lin(H, 262, front)));
  morning(ctx, t, horizon);
  if (!bare) {
    ctx.save(); // above the water: only the back is there
    ctx.beginPath();
    const line = y + mix(0.03 * long, 0.052 * long, lin(H, 262, front));
    trace(ctx, [[-60, -200], [W + 60, -200], ...Array.from({ length: 41 }, (_, i) => [W + 60 - i * 51, line + 9 * Math.sin(i * 0.8 + t * 1.6) + 5 * Math.sin(i * 1.9 - t * 2.3)])]);
    ctx.clip();
    whale(ctx, ...mid, long, { t, swim: 0.12, tone: 'dawn', sun: [-0.5, -1], lit: 1.5 });
    // wet skin: the low sun runs along the back in broken streaks
    for (let i = 0; i < 9; i++) {
      const [px, wide] = [x - 0.17 * long + i * 0.026 * long, (70 + 60 * Math.sin(i * 2.3)) * (long / 5300) + 40];
      form(ctx, limb([[px - wide, y + 26 + 9 * (i % 3)], [px, y + 20 + 9 * (i % 3)], [px + wide, y + 28 + 9 * (i % 3)]], [1, 3.4, 1], 16), rgba('#ffd9ae', Math.round(8 * (0.55 + 0.3 * Math.sin(t * 1.4 + i * 1.9))) / 8));
    }
    ctx.restore();
    const foam = Array.from({ length: 41 }, (_, i) => [-60 + i * 51, line + 9 * Math.sin((40 - i) * 0.8 + t * 1.6) + 5 * Math.sin((40 - i) * 1.9 - t * 2.3)]);
    form(ctx, limb(foam, [5, 9, 5], 60), rgba('#ffe9cf', 0.6));
    youThere(ctx, t, when, road);
  }
  // under the edge of the water on our lens
  const rim = Array.from({ length: 49 }, (_, i) => [-60 + i * 42.5, front + 11 * Math.sin(i * 0.5 + t * 1.7) + 6 * Math.sin(i * 1.3 - t * 2.5)]);
  if (front < H + 60) {
    ctx.save();
    ctx.beginPath();
    trace(ctx, [...rim, [W + 60, H + 60], [-60, H + 60]]);
    ctx.clip();
    water(ctx, mix(0, 210, lin(H, 216, front)));
    halo(ctx, 760, front - 60, 900, '#aef0ec', 0.5, { flat: 0.6 });
    rays(ctx, t, 1, { from: front - 20, low: H + 40, lean: 210, count: 12, seed: 6 });
    whale(ctx, ...mid, long, { t, swim: 0.7, tone: 'sea', sun: [-0.25, -1] });
    net(ctx, t, mid, k);
    specks(ctx, t, 0.6);
    ctx.restore();
    form(ctx, limb(rim, [4, 7, 4], 70), rgba('#e9fbf4', 0.85));
    form(ctx, [...rim, ...rim.toReversed().map(([px, py]) => [px, py + 22])], null, sh(0, front - 10, 0, front + 30, '#c9f4ee', 0.5));
  }
  // its breath trails back along the flank and is a 29
  const hole = [mid[0] - 470 * k, mid[1] - 104 * k];
  const grown = lin(when.breath, when.breath + 1.7, t);
  if (grown > 0) {
    const HIGH = 330;
    const [cx, foot] = [mid[0] - 0.09 * long, mid[1] + 0.055 * long];
    halo(ctx, cx, foot - HIGH / 2, 420, '#bdf6ff', 0.26 * s2(lin(0.5, 1, grown)));
    bubbles29().forEach(([dx, dy, r], i) => {
      const late = 0.42 * (0.7 * (dx + 0.9) / 1.8 + 0.3 * ((i * 0.618) % 1));
      const u = lin(late, late + 0.58, grown);
      if (u <= 0) return;
      const v = s2(u) * 0.5 + xo(u) * 0.5;
      const goal = [cx + dx * HIGH, foot + dy * HIGH];
      const swirl = Math.sin(Math.PI * v) * (70 + 60 * Math.sin(i * 1.9));
      const px = mix(hole[0], goal[0], v) + osc(t, 3, i);
      const py = mix(hole[1], goal[1], v ** 1.3) - swirl * 0.5 + 3 * Math.sin(t * 2.1 + i);
      airBubble(ctx, px, py, Math.max(0.8, r * HIGH * mix(0.35, 1.12, v)), { rim: '#f2feff' });
    });
  }
}
/** A net of light that wanders over its back */
function net(ctx, t, [mx, my], k) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.lineCap = 'round';
  for (let i = 0; i < 15; i++) {
    const x = mx + (-440 + i * 52 + 14 * Math.sin(t * 0.9 + i)) * k;
    const y = my + (-98 + 15 * Math.sin(i * 2.1 + t * 0.7)) * k;
    ctx.lineWidth = (2 + Math.sin(i * 1.7 + t) * 1.2) * k;
    ctx.strokeStyle = rgba('#bff4f4', 0.3);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + 18 * k, y - 13 * k, x + 36 * k, y + 13 * k, x + 58 * k, y + 4 * k * Math.sin(t + i));
    ctx.stroke();
  }
  ctx.restore();
}
/** You on its back, listening: the same person, the same size as on the road at the beginning */
export function youThere(ctx, t, when, road) {
  const S0 = restSpot(road.end, road);
  const { long, x, y } = dive(t, when, S0);
  const heave = 0.004 * long * Math.sin((t - when.start) * 1.9) * s2(lin(when.start, when.start + 0.8, t));
  const size = 1.75 * camera(road.end, road).k(0) * (long / 5300) * mix(1, 0.82, lin(5300, 2420, long));
  lying(ctx, x, y + heave + 4 * (long / 5300), size, { ...WHO.you, t, hush: 1, l: 1, tip: 0.012 });
}

/** 1.06 ⇒ 1.07: we sink. One and the same water all the way down, the whale stays above, the sleepers come up from below */
export function sinksDown(ctx, u, { before, t }, asleep) {
  const way = 970 * q4(u);
  water(ctx, 210 + way);
  if (way < 969) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(-60, -60, W + 120, H + 60 - way);
    ctx.clip();
    ctx.translate(0, -way);
    before(ctx);
    ctx.restore();
  }
  sleepers(ctx, t, asleep, { bg: false, dy: 970 - way });
}

/** 1.05 ⇒ 1.06: the land goes under, the road swells and is a back. You do not move */
export function roadSwells(ctx, u, { before, after, t }, when, road) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  morning(ctx, t, camera(t, road).yh);
  land(ctx, t, road, { you: false, sink: 330 * q4(u) });
  // the sea comes in over it
  const flood = mix(H + 80, DAWN.horizon - 10, q4(lin(0, 0.86, u)));
  ctx.save();
  ctx.beginPath();
  const shore = Array.from({ length: 41 }, (_, i) => [-60 + i * 51, flood + 22 * Math.sin(i * 0.6 + t * 3) * (1 - u) + 10 * Math.sin(i * 1.7 - t * 4) * (1 - u)]);
  trace(ctx, [...shore, [W + 60, H + 60], [-60, H + 60]]);
  ctx.clip();
  whaleRide(ctx, t, when, road, { bare: true });
  ctx.restore();
  if (u < 0.9) form(ctx, limb(shore, [5, 12, 5], 60), rgba('#ffeeda', 0.8 * (1 - lin(0.7, 0.9, u))));
  // the asphalt: its outline spreads to both sides, its colour turns wet
  const S = camera(t, road);
  const [, y] = spot(S);
  const v = q4(lin(0.02, 0.92, u));
  // everything of the road that lies behind you comes down to the ridge, and the sides run apart
  const ridge = (x) => y - 6 + ((x - 820) / 1000) ** 2 * 26;
  const sunk = ([x, py]) => { const wide = 820 + (x - 820) * (1 + 3.2 * v); return [wide, Math.max(mix(S.yh - 2, ridge(clamp(wide, -200, W + 200)), v), py)]; };
  const back = resample(asphalt(S).map(([x, py]) => [clamp(x, -700, W + 700), Math.min(py, H + 300)]), 260).map(sunk);
  form(ctx, back, mixHex('#4a4370', '#3b4674', Math.round(v * 12) / 12), sh(DAWN.sun, S.yh, DAWN.sun + 700, S.yh + 620, '#d08d8c', 0.6 * (1 - v)), sh(W, H, 900, 500, '#1f1b46', 0.75 * (1 - v)), sh(0, y - 40, 0, y + 90, '#ffd9b4', 0.8 * v), sh(0, H + 60, 0, y + 60, '#141a40', 0.75 * v));
  // the line in the middle is laid flat along the ridge and is the glint on it
  form(ctx, resample(middleLine(t, road).map(([px, py]) => [px, Math.min(py, H + 200)]), 160).map(([px, py]) => [820 + (px - 820) * (1 + 5 * v), mix(py, y + 10 + (py - y) * 0.03, v)]), rgba('#ffd98a', 1 - 0.75 * lin(0.6, 1, u)));
  if (u > 0.8) { ctx.save(); ctx.globalAlpha *= s2(lin(0.8, 1, u)); after(ctx); ctx.restore(); }
  if (u < 0.5) youOnRoad(ctx, t, road, S, 1 - s2(lin(0.12, 0.48, u))); // the shadow goes with the land
  else youThere(ctx, t, when, road);
}
