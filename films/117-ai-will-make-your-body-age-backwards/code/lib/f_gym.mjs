// S.29 to S.31: a gym in the morning. Three groups with silver hair, one of them lifts a heavy bar, and a tree outside counts the years.
import { art, blob, clamp, form, halo, mix, mixHex, personF, s2, scaled, spline, W } from '../../../../bausatz/index.mjs';
import { aged, blot, dusk, faded, frameOf, holed, lineOf, motes, page, reachArm } from './f_kit.mjs';
import { body, fade } from './signs.mjs';

export const WINDOW = { x: 520, y: 40, w: 880, h: 560 };
/** The three groups: feet, height, middle and half width. The first one trains with the heavy bar */
export const GROUPS = [{ x: 960, y: 1010, h: 590, half: 540 }, { x: 262, y: 806, h: 372, half: 236 }, { x: 1658, y: 806, h: 372, half: 236 }];
export const kneeOf = ({ y, h }) => y - h * 0.255;
/** Five people, not one five times: h = height, w = how stout, dy = a step nearer, short = tracksuit top, legs = its trousers, rest = what the hands do without the bar: [left, right] = [across, height, elbow] in units of the body */
const TRACK = { grey: ['#4c5284', '#ffd9a8', '#23274f'], wine: ['#6a3a62', '#ffc8a0', '#321c40'], sea: ['#2f6272', '#c8f0dc', '#173348'], night: ['#1b2454', '#d8a868', '#0d1236'] };
const HANGS = [140, -440, 1];
const FRONT = [
  { look: 'teal', hair: 'silver', cut: 'short', h: 626, w: 0.96, dy: -6, short: 1, legs: 'grey', rest: [[112, -536, 1], [112, -536, 1]] },
  { look: 'rose', hair: 'white', cut: 'bun', h: 528, w: 1.1, dy: 12, short: 0, legs: 'night', rest: [[22, -520, 1], [22, -516, 1]] },
  { look: 'indigo', hair: 'silver', cut: 'bob', h: 584, w: 0.94, dy: -2, short: 1, legs: 'wine', rest: [HANGS, [226, -1000, -1]] },
  { look: 'moss', hair: 'white', cut: 'short', h: 556, w: 1.2, dy: 14, short: 1, legs: 'sea', rest: [HANGS, [112, -536, 1]] },
  { look: 'plum', hair: 'silver', cut: 'curl', h: 606, w: 0.92, dy: 0, short: 0, legs: 'night', rest: [HANGS, HANGS] },
];
const SIDES = [[['sand', 'silver', 'bob'], ['slate', 'white', 'short'], ['rose', 'silver', 'short'], ['teal', 'white', 'curl']], [['sky', 'white', 'short'], ['plum', 'silver', 'bun'], ['moss', 'silver', 'short'], ['sand', 'white', 'bob']]];
const SEASONS = [['#e890a8', '#ffe4dc', '#8a4a88'], ['#5f9a5c', '#e0f4a4', '#2f5a6a'], ['#d9803c', '#ffd98a', '#7a3a5c'], ['#b8a8d0', '#f4eeff', '#6a5a9a'], ['#e890a8', '#ffe4dc', '#8a4a88']];
/** The tree outside. year = how many years have passed, 0 = spring of the first; the trunk grows a ring with every one */
function yearTree(c, t, x, y, year) {
  const season = ((year % 1) + 1) % 1 * 4;
  const [k, part] = [Math.floor(season), season % 1];
  const share = Math.round(s2(clamp((part - 0.35) / 0.5)) * 8) / 8;
  const [tone, lit, dark] = SEASONS[k].map((colour, i) => mixHex(colour, SEASONS[k + 1][i], share));
  const bare = clamp(1 - Math.abs(season - 3.1) / 0.75); // winter
  const w = 34 + 17 * year;
  const ring = s2(clamp((year % 1) * 9)) * s2(clamp(1.5 - (year % 1) * 3)) * (year > 0.98 ? 1 : 0);
  const trunk = [[x - w * 0.8, y + 60, 1], [x - w / 2, y - 60], [x - w * 0.42, y - 230], [x - 10, y - 330, 1], [x + 10, y - 330, 1], [x + w * 0.42, y - 230], [x + w / 2, y - 60], [x + w * 0.8, y + 60, 1]];
  for (const [bx, by, bw] of [[-190, -350, 17], [180, -370, 17], [-90, -440, 14], [96, -452, 14], [6, -480, 14], [-250, -270, 11], [240, -280, 11]]) lineOf(c, spline([[x, y - 190], [x + bx * 0.45, y + by * 0.7], [x + bx, y + by]], 12), [[bw + 2 * year, '#5a3a5c'], [bw * 0.35, '#e8a87c', 0.8]]);
  body(c, (q) => blob(q, trunk), '#5a3a5c', fade(x + w, y - 100, x - w * 0.3, y - 100, '#ffc48c', 0.85));
  if (ring > 0) { c.save(); c.globalAlpha *= ring; c.strokeStyle = '#ffe39a'; c.lineWidth = 8; c.beginPath(); blob(c, trunk, { close: false }); c.stroke(); c.restore(); }
  if (bare < 1) {
    const crown = art(`f crown ${k} ${share}`, 640, 480, (q) => {
      for (const [cx, cy, r] of [[-170, -330, 120], [176, -340, 124], [0, -300, 118], [-86, -420, 124], [100, -430, 122], [8, -480, 110]]) {
        const [mx, my] = [320 + cx, 600 + cy];
        const puff = (p) => blob(p, Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * 2 * Math.PI; const l = r * (0.92 + 0.1 * Math.sin(i * 2.6 + cx)); return [mx + Math.cos(a) * l, my + Math.sin(a) * l * 0.86]; }));
        body(q, puff, tone, fade(mx + r, my - r, mx - r * 0.1, my + r * 0.2, lit, 0.9), fade(mx - r, my + r, mx, my, dark, 0.75));
      }
    }, 1);
    c.save();
    c.globalAlpha *= 1 - s2(bare);
    c.translate(x, y - 200);
    c.transform(1, 0, 0.012 * Math.sin(t * 1.3), 1, 0, 0); // it sways a little
    c.drawImage(crown, -320, -400);
    c.restore();
  }}
/** Discs at the end of the bar, seen from their edge */
const plates = (ctx, x, y, side) => { for (const [dx, w, h] of [[26, 34, 236], [66, 34, 236], [102, 26, 168]]) body(ctx, (c) => c.roundRect(x + side * dx - w / 2, y - h / 2, w, h, 10), '#39407a', fade(x + side * dx, y - h / 2 - 20, x + side * dx, y + h * 0.1, '#ffd9a0', 0.85), fade(x + side * dx, y + h / 2 + 10, x + side * dx, y + h * 0.1, '#14143a', 0.8)); };
/** Height of the bar while the group stands (0) or bends its knees (1) */
export const barY = (bend) => GROUPS[0].y - (GROUPS[0].h * (446 - 214 * bend)) / 1000;
export const BAR = [366, 1554];
/** bend 0..1 = the front group in its knees · year · line 0..1 = golden lines at the height of the knees · rest 0..1 = the bar is put down and rolls away · held 0..1 = the bar is there · slip 0..1 = how far they have sunk at the other two */
export function gym(ctx, t, { bend = 0, year = 0, line = 0, slip = 0, rest = 0, held = 1 }) {
  page(ctx, 'gym sky', (c) => { dusk(c, 1180, 300, 760, [[0, '#a98ab4'], [0.4, '#f0ae98'], [0.75, '#ffdca4'], [1, '#fff6da']], { flat: 0.8 }); form(c, [[400, 480], [700, 440], [1000, 476], [1300, 430], [1500, 470], [1500, 700], [400, 700]], '#c08aa4', fade(1200, 420, 1100, 620, '#ffd9a4', 0.8)); });
  ctx.save();
  ctx.beginPath();
  ctx.rect(WINDOW.x, WINDOW.y, WINDOW.w, WINDOW.h);
  ctx.clip();
  yearTree(ctx, t, 960, 590, year);
  ctx.restore();
  page(ctx, 'gym room', (c) => {
    holed(c, [WINDOW], (q) => {
      form(q, (p) => p.rect(-140, -140, W + 280, 860), '#7a5a94', fade(960, 60, -60, 560, '#f0b090', 0.45), fade(-140, 200, 420, 420, '#33265f', 0.9), fade(W + 140, 200, 1500, 420, '#33265f', 0.9));
      for (const side of [0, 1]) for (let i = 0; i < 9; i++) lineOf(q, [[side ? 1600 : 60, 120 + i * 58], [side ? 1860 : 320, 120 + i * 58]], [[13, '#4a3568', 0.8], [4, '#e0a088', 0.6]]); // wall bars
      for (const x of [60, 190, 320, 1600, 1730, 1860]) lineOf(q, [[x, 80], [x, 650]], [[20, '#4a3568'], [6, '#d99a88', 0.5]]);
    });
    frameOf(c, WINDOW, { wood: '#5f4488', lit: '#ffd9a0', across: [0.25, 0.75], down: [], thick: 24, sill: 30 });
    form(c, (q) => q.rect(-140, 690, W + 280, 520), '#a86a74', fade(960, 680, 960, 1180, '#ffcf94', 0.8), fade(-140, 800, 460, 900, '#4a3068', 0.85), fade(W + 140, 800, 1460, 900, '#4a3068', 0.85));
    for (let i = 0; i <= 16; i++) lineOf(c, [[960 + (i - 8) * 130, 690], [960 + (i - 8) * 330, 1220]], [[3, 'rgba(80,40,74,.4)']]);
    body(c, [[600, 690], [1320, 690], [1640, 1220], [280, 1220]], null, fade(960, 680, 960, 1180, '#fff0c4', 0.7, 1.3));
    lineOf(c, [[-140, 690], [W + 140, 690]], [[14, '#5f4488']]);
  });
  // the two other groups
  SIDES.forEach((group, g) => {
    const { x, y, h } = GROUPS[g + 1];
    group.forEach(([look, hair, cut], i) => {
      const px = x + (i - 1.5) * 118;
      const py = y + (i % 2 ? 12 : 0);
      blot(ctx, px, py - 2, 62, 9, '#3a2050', 0.6);
      personF(ctx, px, py, h * [1.03, 0.9, 1.07, 0.95][(i + g) % 4], { t: t + i * 1.7 + g, look: { ...aged(look, hair), legs: TRACK[['grey', 'night', 'wine', 'sea'][(i + 2 * g) % 4]] }, short: i % 2 ? 0 : 1, hair: cut, arms: g ? (i % 2 ? 'pocket' : 'down') : 'reach', raise: g ? 0 : (0.45 + 0.25 * Math.sin(t * 2.2 + i)) * (1 - slip), sit: 0.3 * slip, nod: -0.5 * slip, l: g ? 1 : 0.15, r: g ? 0.15 : 1, shade: 0.7 });
    });
  });
  // the front group with its bar
  const { x, y } = GROUPS[0];
  const free = s2(clamp(rest * 3)); // hands let go
  const bar = mix(barY(bend), y - 100, s2(clamp(rest * 3.2)) ** 1.6);
  const roll = -2300 * clamp(rest * 1.5 - 0.5) ** 1.7;
  FRONT.forEach((one, i) => {
    const px = x + (i - 2) * 206;
    const py = y + one.dy;
    const tone = { ...aged(one.look, one.hair), legs: TRACK[one.legs] };
    const up = (at) => ((barY(at) - py) / one.h) * 1000; // where the bar is, in the units of this body
    const long = Math.min(196, Math.max(166, (768 + up(0)) / 2 + 3, (592 + up(1)) / 2 + 3)); // arms long enough for it in both postures
    blot(ctx, px, py - 3, 110 * one.w, 15, '#3a2050', 0.7);
    ctx.save();
    ctx.translate(px, 0);
    ctx.scale(one.w, 1);
    ctx.translate(-px, 0);
    personF(ctx, px, py, one.h, { t: 0, look: tone, hair: one.cut, short: one.short, arms: 'none', sit: 0.82 * bend, lean: 0, nod: 0.06 * Math.sin(t + i), l: 0.75, r: 0.75, shade: 0.8 });
    scaled(ctx, px, py, one.h / 1000, (c) => [-1, 1].forEach((side, k) => {
      const [rx, ry, out] = one.rest[k];
      reachArm(c, [side * 112, -768 + 176 * bend], [side * mix(128, rx, free), mix(up(bend), ry, free)], tone, { w: 50, first: long, second: long, bend: -side * mix(1, out, free), l: side < 0 ? 0.8 : 0.1, r: side > 0 ? 0.8 : 0.1 });
    }));
    ctx.restore();
  });
  if (held > 0 && rest < 1) faded(ctx, held, (c) => {
    c.translate(roll, 0);
    lineOf(c, [[BAR[0] - 60, bar], [BAR[1] + 60, bar]], [[22, '#3a3f78'], [13, '#8a8fc0'], [5, '#fff0c4']]);
    plates(c, BAR[0] - 20, bar, -1);
    plates(c, BAR[1] + 20, bar, 1);
  });
  if (rest < 0.2) faded(ctx, held * (1 - s2(clamp(rest * 5))), (c) => FRONT.forEach((one, i) => { const skin = aged(one.look, one.hair).skin; for (const side of [-1, 1]) { const hx = x + (i - 2) * 206 + side * 128 * one.w * (one.h / 1000); body(c, (q) => q.roundRect(hx - 17, barY(bend) - 17, 34, 36, 14), skin[0], fade(hx, bar - 22, hx, bar + 6, skin[1], 0.9)); } })); // fingers close round it
  if (line > 0) GROUPS.forEach((group, g) => {
    const at = kneeOf(group);
    const own = s2(clamp(line * 1.5 - 0.25 * g));
    const w = group.half * own * (g ? 1 : 0.94);
    if (w <= 1) return;
    const size = group.h / 590;
    const low = g ? 60 * slip : 0;
    if (slip > 0 && g) { ctx.save(); ctx.setLineDash([16, 13]); lineOf(ctx, [[group.x - w, at], [group.x + w, at]], [[4, '#fff0c4', 0.9 * clamp(slip * 4)]]); ctx.restore(); }
    halo(ctx, group.x, at, w * 1.1, '#ffc75a', 0.5 * own * (g ? 0.5 * (1 - slip) : 1), { flat: 0.1, grain: 0.2 });
    lineOf(ctx, [[group.x - w, at + low], [group.x + w, at + low]], [[18 * size, '#7a3f2c', 0.55], [11 * size, g ? mixHex('#ffc24a', '#a8829c', Math.round(slip * 10) / 10) : '#ffc24a'], [4 * size, g ? mixHex('#fff6d0', '#d8b8c4', Math.round(slip * 10) / 10) : '#fff6d0']]);
  });
  motes(ctx, t, { x: 380, y: 160, w: 1160, h: 760 }, 34, '#fff0c4', 1.1);
}
export const season = (t, from, to, a, b) => mix(a, b, clamp((t - from) / (to - from)));
