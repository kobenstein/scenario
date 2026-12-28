// Rows 1.53, 1.57 and 1.58: the same car, always from the back seat. In the rain two people wait at a light, and she lays her hand on his. Months later she drives home alone into the low sun, and the doctor calls.
// Then we glide out backwards through the rear window: the car stands askew at the edge of a field, her forehead lies on the horn, and five hares stand up to look.
import {
  art, blob, circlePts, form, halo, kf, limb, lin, memo, mix, mixHex, orb, personF, plate, prng, q4, rgba, s2, scaled, sh, soft, type, H, W, xo, bk, c3o,
} from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { AMBER, WHO } from './look.mjs';
import { scopeTimes, underTheLens } from './s1b_sample.mjs';
import { ALL, box, contact, grow, inside, lamp, motes, placed, still, way } from './s1b_kit.mjs';

// ── the inside, the same drawing for both days ──
const GLASS = [[226, 96], [700, 62], [1220, 62], [1694, 96], [1800, 560], [1500, 590], [420, 590], [120, 560]]; // the windscreen
const pane = (c) => blob(c, GLASS.map(([x, y], i) => (i % 2 && i < 4 ? [x, y] : [x, y])), { k: 0.18 });
const DAYS = {
  rain: { body: '#1b2342', lit: '#ffbe86', deep: '#0b0f24', seat: '#2f3560', rim: '#9fb6ff' },
  sun: { body: '#4a2b45', lit: '#ffb878', deep: '#1e1228', seat: '#6a3a52', rim: '#ffcf8e' },
};
const frame = (day) => art(`1b car inside ${day}`, W + 200, H + 160, (c) => {
  const { body, lit, deep } = DAYS[day];
  c.translate(100, 80);
  // everything but the windscreen: roof, pillars, doors, dashboard
  const hole = (q) => { q.rect(-100, -80, W + 200, H + 160); pane(q); };
  c.save(); c.beginPath(); hole(c); c.clip('evenodd');
  form(c, box(-100, -80, W + 200, H + 160), body, sh(960, 300, 960, -80, deep, 0.7), orb(960, 330, 1100, mixHex(body, lit, 0.35), 0.5));
  form(c, [[-100, -80], [150, -80], [232, 100], [120, 580], [-100, 640]], mixHex(body, deep, 0.35), sh(250, 200, 90, 260, lit, 0.55));
  form(c, [[W + 100, -80], [1770, -80], [1690, 100], [1802, 580], [W + 100, 640]], mixHex(body, deep, 0.35), sh(1670, 200, 1830, 260, lit, 0.55));
  // side windows, only their lower corners
  form(c, [[-100, 60], [40, 90], [64, 420], [-100, 470]], day === 'rain' ? '#3f5694' : '#f0a070'); form(c, [[W + 100, 60], [1880, 90], [1856, 420], [W + 100, 470]], day === 'rain' ? '#3f5694' : '#d98476');
  c.restore();
  form(c, (q) => { pane(q); }, null, () => {});
  // dashboard: a long body with vents, its edge catches the light
  form(c, (q) => { q.moveTo(-100, 610); q.quadraticCurveTo(300, 560, 960, 556); q.quadraticCurveTo(1620, 560, W + 100, 610); q.lineTo(W + 100, H + 100); q.lineTo(-100, H + 100); q.closePath(); }, mixHex(body, deep, 0.2), sh(960, 548, 960, 640, lit, 0.75), sh(960, 1100, 960, 760, deep, 0.8));
  for (const x of [760, 1090]) { form(c, (q) => q.roundRect(x, 640, 150, 56, 14), deep, sh(x, 700, x, 660, mixHex(body, lit, 0.4), 0.5)); for (let i = 0; i < 4; i++) form(c, box(x + 10, 650 + i * 11, 130, 4), mixHex(body, lit, 0.3)); }
  form(c, (q) => q.roundRect(1240, 628, 420, 96, 22), mixHex(body, deep, 0.45), sh(1240, 620, 1300, 660, mixHex(body, lit, 0.5), 0.5));
  // the console between the seats, with the lever
  form(c, [[800, 740], [1120, 740], [1230, H + 80], [690, H + 80]], mixHex(body, deep, 0.1), sh(960, 730, 960, 860, mixHex(body, lit, 0.6), 0.6), sh(700, 960, 860, 940, deep, 0.7));
  form(c, limb([[960, 830], [966, 770]], [13, 12], 6), deep); form(c, circlePts(967, 756, 26, 30), mixHex(body, deep, 0.5), sh(990, 730, 960, 760, lit, 0.7));
}, 1);
function wheel(ctx, day, x, y, turn = 0) {
  const { deep, lit, body } = DAYS[day];
  ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.72); ctx.rotate(turn);
  form(ctx, (c) => { c.arc(0, 0, 214, 0, 6.29); c.arc(0, 0, 180, 6.29, 0, true); }, mixHex(body, deep, 0.7), sh(60, -230, 0, -120, lit, 0.85));
  for (const a of [0.1, Math.PI - 0.1, Math.PI / 2]) form(ctx, limb([[0, 0], [188 * Math.cos(a), 188 * Math.sin(a)]], [36, 17], 8), mixHex(body, deep, 0.7), sh(0, -40, 0, 20, lit, 0.4));
  ctx.restore();
}
/** A front seat from behind with somebody in it: x = its middle. who null = empty */
function seat(ctx, day, x, side, who, t, { nod = 0, turn = 0, lean = 0, dip = 0, seed = 0 } = {}) {
  const { seat: cloth, lit, deep } = DAYS[day];
  if (who) scaled(ctx, x + lean, 1192 + dip + 3 * Math.sin(t * 1.5 + seed), 1.0, (c) => {
    const tone = day === 'rain' ? 0.35 : 0.12;
    const [base, edge, dark] = who.look.coat;
    const look = { ...who.look, coat: [mixHex(base, deep, tone), day === 'rain' ? '#ffc08a' : '#ffd29a', mixHex(dark, deep, 0.5)], skin: [mixHex(who.look.skin[0], deep, tone), day === 'rain' ? '#ffc08a' : '#ffdca8', mixHex(who.look.skin[2], deep, 0.4)] };
    void edge;
    personF(c, 0, 0, 980, { ...who, look, back: 1, arms: 'none', t: t + seed, nod, turn, l: side > 0 ? 0.9 : 0.4, r: side > 0 ? 0.4 : 0.9, shade: 0.8 });
  });
  // back of the seat, its posts and the headrest
  for (const s of [-1, 1]) form(ctx, limb([[x + s * 46, 560], [x + s * 46, 690]], [8, 8], 4), '#a7a5bd', sh(x + s * 46 - 10, 0, x + s * 46 + 4, 0, lit, 0.7));
  form(ctx, (c) => blob(c, [[x - 118, 566], [x - 124, 470], [x - 92, 418], [x, 408], [x + 92, 418], [x + 124, 470], [x + 118, 566], [x, 584]], { k: 0.42 }), cloth, sh(x - side * -150, 420, x - side * -20, 520, lit, 0.8), sh(x, 600, x, 500, deep, 0.75));
  form(ctx, (c) => blob(c, [[x - 262, 1180, 1], [x - 268, 860], [x - 226, 700], [x - 120, 652], [x + 120, 652], [x + 226, 700], [x + 268, 860], [x + 262, 1180, 1]], { k: 0.4 }), cloth, sh(x + side * 290, 760, x + side * 120, 860, lit, 0.8), sh(x - side * 290, 1000, x - side * 60, 900, deep, 0.85));
  for (const s of [-1, 1]) form(ctx, limb([[x + s * 150, 678], [x + s * 172, 880], [x + s * 166, 1170]], [3, 4, 4], 24), rgba(deep, 0.75));
  form(ctx, limb([[x - 164, 850], [x, 866], [x + 164, 850]], [3, 4, 3], 20), rgba(deep, 0.6));
}
const mirror = (ctx, day, draw) => {
  form(ctx, limb([[960, 40], [960, 110]], [12, 12], 4), DAYS[day].deep);
  form(ctx, (c) => c.roundRect(836, 96, 248, 74, 30), DAYS[day].deep, sh(960, 88, 960, 120, DAYS[day].lit, 0.6));
  inside(ctx, (c) => c.roundRect(848, 106, 224, 54, 22), draw);
};

// ── 1.53, rain ──
const LIGHT = { x: 960, y: 262, r: 58 }; // the traffic light behind the wet glass
const street = () => soft('1b wet street', W + 200, 760, (c) => {
  form(c, box(0, 0, W + 200, 760), '#1d2f66', sh(0, 760, 0, 340, '#0f1a40', 0.9));
  const random = prng(153);
  for (const [x, w, h] of [[0, 260, 420], [240, 200, 330], [430, 180, 250], [1500, 200, 280], [1690, 210, 380], [1880, 260, 450]]) { form(c, box(x, 470 - h, w, h + 40), '#16224f'); for (let i = 0; i < 12; i++) if (random() > 0.45) form(c, box(x + 24 + (i % 3) * 62, 490 - h + Math.floor(i / 3) * 78, 34, 40), random() > 0.5 ? '#ffc988' : '#88a6e8'); }
  form(c, [[900, 470], [1220, 470], [1900, 760], [240, 760]], '#2b3f7a');
}, 9, 3);
const bokeh = (ctx, x, y, r, colour, a) => { halo(ctx, x, y, r * 2.4, colour, 0.5 * a); ctx.save(); ctx.globalAlpha *= 0.72 * a; form(ctx, circlePts(x, y, r, 40), colour); ctx.restore(); };
const DROPS = memo('1b car drops', () => { const random = prng(5353); return Array.from({ length: 120 }, (_, i) => ({ x: 130 + 1660 * random(), y: 70 + 500 * random(), r: 3 + 9 * random() ** 2, late: random(), run: i % 7 === 0 })); });
export const rainTimes = (s) => ({ start: s.a, end: s.b, much: s.w("there isn't much") , say: s.w('say to each other') - 0.15, day: s.w('day like that') });
/** Tracks of water on the windscreen: [x0, y0, bend, late]. In the way out they are the first channels of the chip */
const wiper = (t) => { const u = (t * 0.62) % 1; return u < 0.5 ? s2(u * 2) : s2(2 - u * 2); };
export function inTheRain(ctx, t, when, { onlyGlass = false } = {}) {
  const u = lin(when.start, when.end, t);
  const go = s2(lin(when.day - 0.1, when.day + 0.15, t)); // the light changes, and he does not drive off
  const tone = mixHex(AMBER.base, '#5fe0a0', Math.round(go * 8) / 8);
  ctx.save(); ctx.translate(960, 560); ctx.scale(1 + 0.045 * u, 1 + 0.045 * u); ctx.translate(-960, -560);
  inside(ctx, pane, (c) => {
    c.drawImage(street(), -100 - 12 * u, -80, W + 200, 760);
    for (const [x, y, r, col, a] of [[360, 330, 34, '#ffc07a', 0.9], [520, 380, 24, '#ffc07a', 0.8], [660, 402, 17, '#ffd9a0', 0.8], [1440, 350, 30, '#9fc0ff', 0.8], [1290, 396, 19, '#ffd9a0', 0.8], [1610, 300, 42, '#ffc07a', 0.85], [820, 420, 12, '#fff0cf', 0.9], [860, 420, 12, '#fff0cf', 0.9]]) bokeh(c, x, y, r + 2 * Math.sin(t * 1.3 + x), col, a);
    // the light hangs over the crossing and lies on the wet road
    form(c, box(LIGHT.x - 8, 40, 16, 160), '#0f1838'); form(c, (q) => q.roundRect(LIGHT.x - 74, LIGHT.y - 96, 148, 250, 40), '#0f1838', orb(LIGHT.x, LIGHT.y + 82 * go, 110, tone, 0.5));
    const [ax, ay] = [LIGHT.x, LIGHT.y + 82 * go];
    halo(c, ax, ay, 420, tone, 0.6); form(c, circlePts(ax, ay, LIGHT.r * (go > 0 && go < 1 ? 1 : 1), 50), tone, orb(ax, ay, LIGHT.r, '#fff6dc', 0.8));
    halo(c, LIGHT.x, 540, 360, tone, 0.62, { flat: 0.5 });
    for (let i = 0; i < 7; i++) form(c, limb([[LIGHT.x - 90 + i * 30, 500 + (i % 3) * 12], [LIGHT.x - 96 + i * 32 + 6 * Math.sin(t * 3 + i), 600]], [3, 9], 10), rgba(tone.length === 7 ? tone : '#ffc07a', 0.4));
    // drops: small ones hang, large ones run. The wiper clears a fan each time
    const wipe = wiper(t);
    for (const it of DROPS) {
      const cycle = (t * 0.62 + it.late * 0.2) % 0.5;
      const size = it.r * Math.min(1, cycle * 5 + 0.15);
      const y = it.run ? 70 + ((it.y + t * (90 + 120 * it.late)) % 510) : it.y;
      if (it.run) form(c, limb([[it.x + 3 * Math.sin(y * 0.03), y - 90], [it.x + 4 * Math.sin(y * 0.05), y - 40], [it.x, y]], [1, 3, it.r * 0.7], 16), 'rgba(190,214,255,0.4)');
      form(c, (q) => blob(q, [[it.x, y - size * 1.2], [it.x + size, y + size * 0.2], [it.x, y + size], [it.x - size, y + size * 0.2]]), 'rgba(176,204,255,0.55)', sh(it.x, y + size * 1.3, it.x, y - size * 0.2, it.y < 300 ? tone : '#ffd9a8', 0.75), sh(it.x - size, y - size, it.x, y, '#ffffff', 0.6));
    }
    for (const px of [560, 1210]) { // the two wipers
      const a = mix(-0.16, -2.1, wipe) ;
      const [ex, ey] = [px + 470 * Math.cos(a), 612 + 470 * Math.sin(a)];
      form(c, limb([[px, 612], [ex, ey]], [9, 5], 6), '#070b1c', sh(0, ey - 20, 0, ey + 30, tone, 0.35));
      form(c, limb([[px + 120 * Math.cos(a), 612 + 120 * Math.sin(a)], [ex, ey]], [11, 8], 6), '#0b1129');
    }
    form(c, ALL, null, sh(200, 60, 520, 330, '#b9ccff', 0.16));
  });
  if (!onlyGlass) {
    ctx.drawImage(frame('rain'), -100, -80, W + 200, H + 160);
    mirror(ctx, 'rain', (c) => { form(c, ALL, '#2b3f7a'); bokeh(c, 900, 136, 12, '#ffc07a', 0.9); bokeh(c, 1020, 128, 9, '#9fc0ff', 0.9); });
    wheel(ctx, 'rain', 520, 700, 0.03 * Math.sin(t * 0.7));
    const touch = s2(lin(when.say - 0.35, when.say + 0.3, t));
    // his hand rests on the lever between the seats, hers comes and lies down on it. On "day like that" her thumb strokes it once
    const his = { look: WHO.samuel.look, side: 'right', pose: POSE.rest, yaw: 176, pitch: -52, roll: 6, l: 0.3, r: 0.75, top: 0.9, shade: 0.8, t };
    const press = 0.5 * bk(lin(when.say + 0.24, when.say + 0.5, t));
    contact(ctx, 950, 868, 150, '#070a1c', 0.7);
    hand(ctx, 944, 796 + 8 * press, 330, { ...his, elbow: [560, 1220] });
    if (touch > 0) {
      const [px, py] = [mix(1330, 986, touch), mix(900, 768, touch) - 80 * Math.sin(Math.PI * touch)];
      const stroke = 7 * Math.sin(Math.PI * 2 * lin(when.day, when.day + 1.1, t));
      ctx.save(); ctx.globalAlpha *= 0.5 * touch; form(ctx, (c) => c.ellipse(px - 26, py + 40, 92, 34, -0.3, 0, 6.29), '#0b0f24'); ctx.restore();
      hand(ctx, px + stroke, py + 6 * press, 300, { look: WHO.penelope.look, side: 'left', pose: POSE.bowl, yaw: 176, pitch: mix(-10, -34, touch), roll: mix(-50, -62, touch) + 0.4 * stroke, elbow: [1530, 1030], l: 0.75, r: 0.35, top: 0.9, shade: 0.8, t });
    }
    seat(ctx, 'rain', 500, 1, WHO.samuel, t, { nod: -0.85, turn: 0.1 + 0.3 * s2(lin(when.say + 0.35, when.say + 0.9, t)), seed: 1 });
    seat(ctx, 'rain', 1420, -1, WHO.penelope, t, { nod: -0.5 - 0.2 * touch, turn: mix(0.55, -0.6, s2(lin(when.say - 0.7, when.say, t))), lean: -34 * touch, seed: 3 });
    // light of the lamp on both, wandering shadows of the drops
    halo(ctx, 960, 700, 520, tone, 0.34, { flat: 0.6 });
  }
  ctx.restore();
  if (!onlyGlass) lamp(ctx, 960, 420, { a: 0.36, tone: '#2c3268', near: 420, far: 1300 });
}
/** 1.52 ⇒ 1.53: the rim of the lens still glows, it gets small and soft and is the traffic light behind the wet glass */
export const rimToLight = way(0.55, 1.35, (ctx, u, { t, s, next }) => {
  const old = scopeTimes(s);
  const v = q4(u);
  const R0 = 427 * 1.17 * 1.03;
  const R = grow(R0, LIGHT.r, v);
  const from = [960, 478];
  const at = [mix(from[0], LIGHT.x, v), mix(from[1], LIGHT.y, v)];
  underTheLens(ctx, t, old);
  const open = s2(lin(0.0, 0.42, u));
  const z = R / LIGHT.r;
  const wide = grow(R0 * 0.98, 1500, open);
  const draw = (c) => placed(c, (q) => inTheRain(q, t, rainTimes(next)), z, [LIGHT.x, LIGHT.y], at);
  ctx.save(); ctx.globalAlpha *= s2(lin(0, 0.2, u)); inside(ctx, circlePts(from[0], from[1], wide, 120), draw); ctx.restore();
  const glow = 1 - s2(lin(0.6, 0.95, u));
  if (glow > 0) { ctx.save(); ctx.globalAlpha *= glow; ctx.lineWidth = mix(14, 6, v); ctx.strokeStyle = AMBER.light; ctx.beginPath(); ctx.arc(...at, R, 0, 6.29); ctx.stroke(); ctx.globalCompositeOperation = 'screen'; ctx.lineWidth = mix(60, 26, v); ctx.strokeStyle = rgba(AMBER.base, 0.3); ctx.stroke(); ctx.restore(); }
});

// ── 1.57, evening sun ──
export const SUN = { x: 960, y: 338, r: 74 };
export const driveTimes = (s) => ({ start: s.a, end: s.b, driving: s.w('driving'), home: s.w('home'), doctor: s.w('the doctor'), called: s.w('called') });
const gold = () => memo('1b evening road sky', () => plate(W + 300, 460, (x, y) => 0.12 + 0.95 * Math.exp(-((Math.hypot((x - 1110) / 1.6, y - 390) / 330) ** 1.4)) + 0.2 * (y / 460), [[0, '#8f5a86'], [0.35, '#d97f7c'], [0.65, '#ffb072'], [1, '#fff0c0']], { grain: 0.28, seed: 57 }));
/** The evening road through the windscreen. run = metres driven, off 0..1 = the car has turned to the edge of the field */
function eveningRoad(c, run, off, t) {
  const shift = -330 * off;
  c.save(); c.translate(shift, 0);
  c.drawImage(gold(), -150 - shift * 0.35, -40);
  const sx = SUN.x - shift * 0.35 ;
  halo(c, sx, SUN.y, 420, '#ffd98a', 0.9); form(c, circlePts(sx, SUN.y, SUN.r, 60), '#fff6d8');
  const hy = 404;
  form(c, (q) => blob(q, [[-500, hy + 40, 1], [-500, hy - 26, 1], [100, hy - 14], [520, hy - 38], [900, hy - 6], [1300, hy - 30], [1800, hy - 12], [2700, hy - 40, 1], [2700, hy + 40, 1]]), '#a35c72', sh(sx, hy - 60, sx - 500, hy + 30, '#ffc080', 0.8));
  form(c, box(-500, hy, 3300, 330), '#8a5a52', sh(sx, hy, sx - 300, hy + 260, '#ffb66e', 0.75), sh(-400, 700, 300, 560, '#4b2a48', 0.7));
  // furrows on both sides run to the sun
  for (let i = -16; i <= 16; i++) if (Math.abs(i) > 1) form(c, [[960 + i * 16, hy], [960 + i * 16 + 2, hy], [960 + i * 190 + 26, 720], [960 + i * 190, 720]], i % 2 ? 'rgba(92,44,74,0.5)' : 'rgba(255,196,122,0.35)');
  form(c, [[944, hy], [976, hy], [1330, 720], [590, 720]], '#6a4358', sh(960, hy, 960, 640, '#ffcf8e', 0.85));
  for (let i = 0; i < 7; i++) { const z = 3 + (((i * 5 - run) % 35) + 35) % 35; const [a, b] = [hy + 900 / z, hy + 900 / (z + 1.6)]; const w = 26 / z; form(c, [[960 - w * 0.6, b], [960 + w * 0.6, b], [960 + w, a], [960 - w, a]], '#fff0cc'); }
  // poles go by on the left, trees on the right. They run on until they have left the windscreen
  for (let i = 0; i < 6; i++) { const z = 0.95 + (((i * 9 - run) % 54) + 54) % 54; const k = 900 / z; const x = 960 - 1.6 * k; form(c, limb([[x, hy + k], [x, hy - 2.1 * k]], [0.045 * k, 0.035 * k], 4), '#3c2140', sh(x + 0.05 * k, 0, x - 0.01 * k, 0, '#ffc080', 0.8)); form(c, box(x - 0.36 * k, hy - 1.95 * k, 0.72 * k, 0.05 * k), '#3c2140'); }
  for (let i = 0; i < 5; i++) { const z = 1.05 + (((i * 11 + 4 - run) % 55) + 55) % 55; const k = 900 / z; const x = 960 + 2.3 * k; form(c, limb([[x, hy + k], [x, hy - 0.4 * k]], [0.08 * k, 0.05 * k], 4), '#4a2844'); form(c, circlePts(x, hy - 0.9 * k, 0.72 * k, 36), '#7a4058', sh(x - 0.8 * k, hy - k, x + 0.1 * k, hy - 0.8 * k, '#ffb46c', 0.85)); }
  // the edge of the field comes up on the right as she turns in
  const field = 1150 * (1 - s2(lin(0, 0.8, off)));
  if (off > 0) form(c, (q) => blob(q, [[900 + field, 760, 1], [1120 + field, 560], [1500 + field, 470], [2700 + field, 440, 1], [2700 + field, 760, 1]]), '#b77a4c', sh(sx + field, 420, 1500 + field, 640, '#ffd08a', 0.8));
  c.restore();
  void t;
}
export function drivingHome(ctx, t, when, { onlyGlass = false, bowed = 0 } = {}) {
  const brake = lin(when.called - 0.15, when.end + 0.1, t);
  const run = 11 * (t - when.start) - 11 * Math.max(0, t - when.called + 0.15) * 0.5 * brake;
  const off = s2(lin(when.called - 0.1, when.end + 0.15, t));
  const rock = 2.4 * Math.sin(t * 7.3) * (1 - brake) + 1.6 * Math.sin(t * 11.7) * (1 - brake);
  const steer = 0.02 * Math.sin(t * 1.3) + 0.5 * Math.sin(Math.PI * off) ;
  const share = lin(when.start, when.end, t);
  ctx.save(); ctx.translate(960, 560 + rock); ctx.rotate(0.012 * Math.sin(Math.PI * off)); ctx.scale(1.0 + 0.03 * share, 1.0 + 0.03 * share); ctx.translate(-960, -560);
  inside(ctx, pane, (c) => {
    eveningRoad(c, run, off, t);
    form(c, ALL, null, sh(420, 60, 700, 380, '#fff0c8', 0.22)); // dust on the dry glass
  });
  if (!onlyGlass) {
    ctx.drawImage(frame('sun'), -100, -80, W + 200, H + 160);
    mirror(ctx, 'sun', (c) => { form(c, ALL, '#8f5a86', sh(960, 170, 960, 120, '#ffb072', 0.8)); });
    // the sun lies on the dashboard and on the empty seat
    shine(ctx, off);
    wheel(ctx, 'sun', 520, 700, steer);
    const ring = t > when.doctor - 0.1;
    const buzz = ring ? 3 * Math.sin(t * 60) * Math.max(0, Math.sin(t * 7)) * (1 - off) : 0;
    phone(ctx, 1010 + buzz, 560, s2(lin(when.doctor - 0.12, when.doctor + 0.12, t)), t);
    // her hands on the wheel
    for (const [side, a] of [['left', Math.PI + 0.5], ['right', -0.5]]) { const b = a + steer; hand(ctx, 520 + 200 * Math.cos(b), 700 + 144 * Math.sin(b), 128, { look: WHO.penelope.look, side, pose: POSE.fist, yaw: side === 'left' ? 200 : 160, pitch: 0.6, roll: side === 'left' ? 24 : -24, elbow: [520 + (side === 'left' ? -190 : 190), 960], l: 0.5, r: 0.9, top: 0.9, shade: 0.7 }); }
    seat(ctx, 'sun', 500, 1, WHO.penelope, t, { nod: mix(-0.05, -0.7, bowed) - 0.35 * off, turn: 0.5 * s2(lin(when.doctor, when.doctor + 0.3, t)) * (1 - off), dip: 60 * bowed, seed: 2 });
    seat(ctx, 'sun', 1420, -1, null, t);
    motes(ctx, t, { seed: 57, count: 26, from: [300, 200, 1300, 560], fly: [-20, -24], life: 6, colour: '#ffe2ac', a: 0.7 });
  }
  ctx.restore();
  if (!onlyGlass) lamp(ctx, 960, 400, { a: 0.3, tone: '#6a3a62', near: 460, far: 1350 });
}
const shine = (ctx, off) => { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= 0.55; form(ctx, [[1230 - 80 * off, 600], [1640 - 80 * off, 610], [1730, H + 60], [1180, H + 60]], null, sh(1400, 600, 1440, 1000, '#ff9f5a', 0.6)); ctx.restore(); };
function phone(ctx, x, y, on, t) {
  form(ctx, limb([[x, y + 60], [x, y + 110]], [12, 18], 6), '#1e1228');
  form(ctx, (c) => c.roundRect(x - 150, y - 96, 300, 172, 24), '#1e1228', sh(x, y - 100, x, y - 70, '#ffcf8e', 0.8));
  form(ctx, (c) => c.roundRect(x - 138, y - 85, 276, 150, 16), mixHex('#33243e', '#e9f1ff', Math.round(on * 6) / 6), sh(x + 140, y + 70, x, y, mixHex('#33243e', '#9db4e8', Math.round(on * 6) / 6), 0.6));
  if (on <= 0) return;
  halo(ctx, x, y - 10, 320, '#dfe9ff', 0.55 * on);
  ctx.save(); ctx.globalAlpha *= on;
  type(ctx, 'DOCTOR', x, y + 2, { size: 72, align: 'center', color: '#1d2550' });
  const p = Math.sin(t * 9) * 0.5 + 0.5;
  for (const [dx, colour] of [[-54, '#8b94b8'], [54, '#3aa874']]) form(ctx, circlePts(x + dx, y + 36, 17 + (dx > 0 ? 3 * p : 0), 24), colour);
  ctx.restore();
}
