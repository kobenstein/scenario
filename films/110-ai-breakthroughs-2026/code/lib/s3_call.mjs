// Place four, rows 3.40 and 3.41: her words run through the telephone line to a dark hall, where three grandchildren share one phone, ear to ear to ear.
// Then the camera goes back, her voice crosses the whole picture as a golden wave, and the wave opens: behind it is the real Mary (clip C6).
import {
  art, clamp, dress, form, H, halo, lin, memo, mix, personF, prng, q4, s2, sh, spline, trace, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { GOLD } from './look.mjs';
import { inHand, SCREEN } from './phone.mjs';
import { heardFrom } from './s3_mary.mjs';
import * as my from './s3_parts.mjs';
import { sceneRug, voice } from './s3_voice.mjs';

const when = (s) => memo('moments of the call', () => {
  const { w } = heardFrom(s, '3.40');
  return { a: s.r('3.40'), called: w('called'), who: w('grandchildren'), b: s.r('3.41'), mary: w('This is Mary'), speaking: w('speaking'), chip: w('the chip'), c: s.r('3.42') };
});

// ── the wave ──
/** Her voice from edge to edge, its middle at height y. loud = how far it swings in px */
export const waveAt = (t, y, loud, { x0 = -160, x1 = W + 160, count = 150 } = {}) => Array.from({ length: count + 1 }, (_, i) => {
  const x = mix(x0, x1, i / count);
  const envelope = 0.3 + 0.7 * Math.abs(Math.sin(x * 0.0031 - t * 1.9)) * Math.abs(Math.sin(x * 0.0013 + t * 0.8 + 1));
  return [x, y + loud * envelope * Math.sin(x * 0.0115 - t * 7) + 0.25 * loud * Math.sin(x * 0.0043 + t * 2.3)];
});
export function wave(ctx, t, y, loud, { from = 0, to = 1, wide = 30, a = 1, others = 1 } = {}) {
  ctx.save();
  ctx.globalAlpha *= a;
  for (const [k, strength] of [[-0.62, 0.35], [0.7, 0.45]]) { // two thinner voices swing along behind it
    const thin = waveAt(t * 0.93 + k, y, loud * k * 1.25);
    ctx.strokeStyle = GOLD.base;
    ctx.globalAlpha = ctx.globalAlpha > 0 ? a * strength * others : 0;
    ctx.lineWidth = 5;
    ctx.beginPath();
    trace(ctx, thin.slice(Math.floor(from * 150), Math.ceil(to * 150) + 1), false);
    ctx.stroke();
  }
  ctx.restore();
  voice(ctx, waveAt(t, y, loud), { t, from, to, wide, a });
}

// ── the hall ──
/** Bigger than the picture, because the camera goes back: it covers x −1000 … 2920 and y −1460 … 1140 */
const HALL = { x: -1000, y: -1460, w: 3920, h: 2620 };
const hall = () => art('the hall by night', HALL.w, HALL.h, (c) => {
  c.translate(-HALL.x, -HALL.y);
  form(c, my.box(HALL.x, HALL.y, HALL.w, HALL.h), '#0c3440', sh(2600, -900, 300, 500, '#2c7c80', 0.55), sh(-900, 1100, 500, 100, '#041620', 0.9));
  // the street lamp shines through the window of the front door and throws the banisters on the wall
  const slant = (x, y) => [x - 0.42 * (y + 1300), y];
  c.save();
  c.beginPath();
  for (const [i, p] of [[1250, -1250], [2700, -1250], [2700, 760], [1250, 760]].entries()) c[i ? 'lineTo' : 'moveTo'](...slant(...p));
  c.clip();
  form(c, my.box(HALL.x, HALL.y, HALL.w, HALL.h), '#4fa39a', sh(2700, -1200, 700, 700, '#c9efc8', 0.8));
  for (let i = 0; i < 14; i++) form(c, [slant(1160 + i * 150, -1300), slant(1206 + i * 150, -1300), slant(1206 + i * 150, 800), slant(1160 + i * 150, 800)], '#0f4450');
  form(c, [slant(1000, -760), slant(2800, -1210), slant(2800, -1090), slant(1000, -640)], '#0f4450');
  c.restore();
  // coats on their hooks
  form(c, my.box(-820, -560, 900, 44), '#0a2430', sh(0, -570, 0, -530, '#79c3b4', 0.7));
  const random = prng(340);
  for (let i = 0; i < 4; i++) {
    const [x, long] = [-700 + i * 210, 640 + 260 * random()];
    form(c, [[x - 40, -516], [x + 44, -516], [x + 100, -400], [x + 122, -516 + long], [x - 116, -516 + long], [x - 92, -400]], ['#14303f', '#23304f', '#123a3c', '#2a2946'][i], sh(x + 140, -300, x + 20, -260, '#6fb9ae', 0.6));
  }
}, 0.72);

const KIDS = [
  { look: dress(['#2a6d68', '#dffbe6', '#0c2f38'], 'light', { hair: '#8a4f2c', jaw: 0.9 }), hair: 'curl' },
  { look: dress(['#6a4a90', '#f2dcff', '#2a1b4a'], 'light', { hair: '#3a261f', jaw: 0.92 }), hair: 'short' },
  { look: dress(['#3b62a0', '#dcecff', '#16284e'], 'light', { hair: '#c08f55', jaw: 0.88 }), hair: 'bob' },
];
/** One of them: head at (x, y), tilted by `lean` radians round its neck */
function kid(ctx, i, x, y, h, lean, options) {
  ctx.save();
  ctx.translate(x, y + 0.13 * h);
  ctx.rotate(lean);
  personF(ctx, 0, 0.792 * h, h, { ...KIDS[i], arms: 'none', shade: 0.75, ...options });
  ctx.restore();
}
const PHONE = { x: 960, y: 610, size: 600 };
/** What the phone shows: a call that is waiting for her voice, then her voice */
function screenOf(c, t, speaks) {
  form(c, my.box(-SCREEN.w / 2, -SCREEN.h / 2, SCREEN.w, SCREEN.h), '#d6f4ea', sh(0, 420, 0, -240, '#8fd0c6', 0.7));
  for (let i = 0; i < 3; i++) { // rings, as long as nobody says anything
    const u = (t * 0.55 + i / 3) % 1;
    c.strokeStyle = `rgba(16,92,98,${(0.6 * (1 - u) * (1 - speaks)).toFixed(3)})`;
    c.lineWidth = 9;
    c.beginPath();
    c.arc(0, -40, 34 + 130 * u, 0, 7);
    c.stroke();
  }
  form(c, (q) => q.arc(0, -40, 32, 0, 7), '#12686c');
  if (speaks > 0) voice(c, waveAt(t, -40, 70 * speaks, { x0: -190, x1: 190, count: 60 }), { t, wide: 22, a: speaks });
}
function three(ctx, t, m, gold) {
  ctx.drawImage(hall(), HALL.x, HALL.y, HALL.w, HALL.h);
  const breath = 5 * Math.sin(t * 1.5);
  const hush = s2(lin(m.who - 0.2, m.who + 0.5, t)); // they come closer and hold their breath
  const beat = gold * Math.sin(t * 12) * 0.5;
  halo(ctx, 960, 900, 1500, '#031018', 0.7, { grain: 0.1, op: 'source-over', flat: 0.7 });
  kid(ctx, 1, 966, mix(150, 186, hush) + breath * 0.4, 2560, 0.02 * Math.sin(t * 0.9), { t, turn: 0.12, nod: -0.8, l: 0.7, r: 0.7 });
  kid(ctx, 0, mix(610, 654, hush), mix(516, 496, hush) + breath * 0.6, 2800, mix(0.12, 0.18, hush), { t: t + 1, turn: 0.42 + 0.04 * beat, nod: -0.15, l: 0.12, r: 1 });
  kid(ctx, 2, mix(1316, 1270, hush), mix(570, 548, hush) + breath * 0.6, 2700, -mix(0.11, 0.18, hush), { t: t + 2, turn: -0.42 - 0.04 * beat, nod: -0.1, l: 1, r: 0.12 });
  const speaks = lin(m.b - 0.05, m.b + 0.25, t);
  halo(ctx, PHONE.x, PHONE.y - 40, 860, '#bff2e4', 0.5 * (1 - 0.5 * speaks), { grain: 0.4 });
  inHand(ctx, PHONE.x, PHONE.y + 20, PHONE.size, { look: KIDS[1].look, t, l: 0.5, r: 0.5, top: 0.5, shade: 0.85, elbow: [1130, 1720], show: (c) => screenOf(c, t, speaks) });
  halo(ctx, PHONE.x, PHONE.y - 30, 330, '#eafff4', 0.35 * (1 - 0.6 * speaks), { grain: 0.15 });
}

/** The camera is right among them, then goes back until there is room for her voice above them. back 0..1 */
function seenFromAbove(ctx, back, draw) {
  const k = mix(1, 0.6, back);
  ctx.save();
  ctx.translate(960, mix(540, 1030, back));
  ctx.scale(k, k);
  ctx.translate(-960, -540);
  draw(ctx);
  ctx.restore();
}
const WAVE_Y = 300;
const loudness = (t, m) => 105 * s2(lin(m.b, m.b + 0.7, t)) * (0.72 + 0.28 * Math.sin(t * 2.7));
export function sceneCall(ctx, t, s, { waveOn = true } = {}) {
  const m = when(s);
  const back = s2(lin(m.b - 0.3, m.b + 0.75, t));
  const gold = s2(lin(m.b + 0.1, m.b + 0.8, t));
  const slow = 1 + 0.03 * lin(m.a - 0.5, m.b, t) * (1 - back);
  ctx.save();
  ctx.translate(960, 540);
  ctx.scale(slow, slow);
  ctx.translate(-960, -540);
  seenFromAbove(ctx, back, (c) => three(c, t, m, gold));
  ctx.restore();
  if (gold > 0) { // now her voice lights them from above, everything below goes dark
    ctx.save();
    ctx.globalAlpha *= 0.62 * gold;
    const dark = ctx.createLinearGradient(0, 560, 0, H);
    dark.addColorStop(0, 'rgba(3,18,28,0)');
    dark.addColorStop(1, 'rgba(3,14,24,1)');
    ctx.fillStyle = dark;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(4,26,36,.5)';
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
    halo(ctx, 960, WAVE_Y, 1300, GOLD.base, 0.34 * gold, { flat: 0.5, grain: 0.5 });
  }
  const u = q4(lin(m.b - 0.02, m.b + 0.62, t));
  if (waveOn && u > 0) {
    // it rises out of the phone and spreads to both sides
    const y = mix(mix(570, 1040, back), WAVE_Y, s2(u));
    wave(ctx, t, y, loudness(t, m), { from: 0.5 - 0.5 * u, to: 0.5 + 0.5 * u, wide: mix(12, 34, u) });
  }
  const name = xo(lin(m.mary + 0.28, m.mary + 0.8, t));
  type(ctx, 'MARY', 960, 566 + 40 * (1 - name), { size: 168, align: 'center', color: '#fff6dc', a: clamp(2 * name) });
  const how = xo(lin(m.speaking - 0.08, m.speaking + 0.4, t));
  type(ctx, 'SPEAKING THROUGH THE CHIP', 960 + 5, 640 + 24 * (1 - how), { size: 47, font: 'sans', weight: 600, sp: 9, align: 'center', color: '#fff6dc', a: clamp(2 * how) });
}

// ── transitions ──
/** The street between the two houses, one picture wide: dusk, roofs, telephone poles */
const POLES = [[260, 250], [980, 214], [1700, 262]];
const street = () => art('the street between the houses', W, H, (c) => {
  form(c, my.box(0, 0, W, H), '#0c2547', sh(0, H, 0, 260, '#3d7f8c', 0.95), sh(0, H + 100, 0, 700, '#e2a97e', 0.6));
  const random = prng(3940);
  for (let i = 0; i < 70; i++) {
    const [a, b, d] = [random(), random(), random()];
    c.fillStyle = `rgba(230,244,255,${(0.25 + 0.6 * d).toFixed(2)})`;
    c.beginPath();
    c.arc(a * W, 440 * b, 1.4 + 2 * d, 0, 7);
    c.fill();
  }
  for (let i = 0; i < 7; i++) {
    const [a, b] = [random(), random()];
    const [x, w, y] = [i * 300 - 80 + 60 * a, 230 + 90 * b, 800 - 60 * a];
    form(c, [[x, H], [x, y], [x + w / 2, y - 120 - 40 * b], [x + w, y], [x + w, H]], '#0a1a36', sh(0, y - 160, 0, y + 60, '#2d5f78', 0.6));
    if (i % 2) form(c, my.box(x + w * 0.36, y + 40, 54, 70), '#ffcf8e');
  }
  for (const [x, y] of POLES) {
    form(c, my.box(x - 13, y, 26, H - y), '#091630', sh(x - 20, 0, x + 6, 0, '#5d98a0', 0.7));
    form(c, my.box(x - 120, y + 34, 240, 18), '#091630', sh(0, y + 28, 0, y + 50, '#5d98a0', 0.6));
    for (const dx of [-100, -40, 40, 100]) form(c, my.box(x + dx - 6, y + 12, 12, 24), '#7fb0b0');
  }
});
const hang = (a, b, sag) => Array.from({ length: 13 }, (_, i) => [mix(a[0], b[0], i / 12), mix(a[1], b[1], i / 12) + sag * 4 * (i / 12) * (1 - i / 12)]);
/** 3.39 → 3.40: the last word runs into the telephone line, we run along with it through the evening, and it arrives in the hall */
export const intoTheLine = (next) => ({
  k: 'fn',
  lead: 0.62,
  dur: 1.35,
  fn(ctx, u, before, after, t, s) {
    const wall = 90; // how thick the walls of the houses are
    const [streetAt, hallAt] = [W + wall, 2 * W + 2 * wall];
    const pan = hallAt * s2(lin(0.12, 1, u));
    const wire = memo('the way of the last word', () => [
      ...spline([[1520, 330], [1640, 262], [1790, 250], [W + wall, 280], [streetAt + POLES[0][0], POLES[0][1] + 12]], 30),
      ...hang([streetAt + POLES[0][0], POLES[0][1] + 12], [streetAt + POLES[1][0], POLES[1][1] + 12], 60),
      ...hang([streetAt + POLES[1][0], POLES[1][1] + 12], [streetAt + POLES[2][0], POLES[2][1] + 12], 60),
      ...spline([[streetAt + POLES[2][0], POLES[2][1] + 12], [hallAt - 40, 330], [hallAt + 420, 420], [hallAt + 760, 300], [hallAt + 960, 500]], 40),
    ]);
    ctx.save();
    ctx.translate(-pan, 0);
    if (pan < W) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(pan - 5, -5, W + 5 - pan, H + 10);
      ctx.clip();
      sceneRug(ctx, t, s);
      ctx.restore();
    }
    if (pan > wall && pan < hallAt - 0) ctx.drawImage(street(), streetAt, 0, W, H);
    if (pan > hallAt - W) ctx.drawImage(my.sheet(1, after), hallAt, 0);
    for (const x of [W, hallAt - wall]) form(ctx, my.box(x, -10, wall, H + 20), '#081226', sh(x - 20, 0, x + 40, 0, '#4a5f94', 0.7), sh(x + wall + 10, 0, x + 50, 0, '#4f98a0', 0.6));
    ctx.strokeStyle = '#091630';
    ctx.lineWidth = 6;
    ctx.beginPath();
    trace(ctx, wire.filter(([x]) => x > streetAt && x < hallAt - wall), false);
    ctx.stroke();
    ctx.restore();
    const head = s2(lin(0.02, 0.9, u));
    const tail = lin(0.16, 0.99, u) ** 1.25;
    if (head > tail) {
      const seen = wire.map(([x, y]) => [x - pan, y]);
      voice(ctx, seen, { t, from: tail, to: head, wide: 20 });
    }
    void next;
  },
});
/** 3.41 → clip C6: the wave parts, one half goes up, one down, and between them is the real picture */
const waveOpens = {
  k: 'fn',
  lead: 0.78,
  dur: 0.95,
  fn(ctx, u, before, clip, t, s) {
    sceneCall(ctx, t, s, { waveOn: false });
    const m = when(s);
    const open = q4(u);
    const loud = loudness(t, m) * (1 - 0.5 * open);
    const high = mix(WAVE_Y, -190, open);
    const [top, bottom] = [waveAt(t, high, loud), waveAt(t, mix(WAVE_Y, H + 190, open), loud)];
    ctx.save();
    ctx.beginPath();
    trace(ctx, [...top, ...bottom.toReversed()]);
    ctx.clip();
    clip(ctx);
    ctx.restore();
    if (u < 1) {
      wave(ctx, t, high, loud, { wide: 34, others: 1 - lin(0, 0.3, u) });
      voice(ctx, bottom, { t, wide: 34, a: lin(0, 0.12, u) }); // at first there is only one of them
    }
  },
};

export const callShots = () => [{ id: '3.40', draw: sceneCall, out: waveOpens }]; // 3.41 goes on in the same picture
