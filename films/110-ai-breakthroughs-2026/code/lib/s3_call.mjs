// Place four, rows 3.40 and 3.41: her words run through the telephone line to a dark hall, where three grandchildren hold one phone, and its light is in their faces.
// Then the camera goes back, her voice crosses the whole picture as a golden wave, they look up after it, and the wave opens: behind it is the real Mary (clip C6).
import {
  art, clamp, dress, form, H, halo, limb, lin, memo, mix, mixHex, personF, prng, q4, s2, sh, spline, trace, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { GOLD } from './look.mjs';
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
/** The same three while her voice is over them: gold 0..1 only on the edges of hair, skin and coat, their faces keep their own colours */
const inHerVoice = (i, gold) => {
  const step = Math.round(12 * clamp(gold));
  return memo(`grandchild ${i} in gold ${step}`, () => {
    const { look, hair } = KIDS[i];
    const lit = ([base, light, deep], share) => [base, mixHex(light, GOLD.light, (share * step) / 12), deep];
    return { look: { ...look, coat: lit(look.coat, 0.95), skin: lit(look.skin, 0.7) }, hair };
  });
};
/** One of them: head at (x, y), tilted by `lean` radians round its neck */
function kid(ctx, i, x, y, h, lean, { gold = 0, ...options }) {
  ctx.save();
  ctx.translate(x, y + 0.13 * h);
  ctx.rotate(lean);
  personF(ctx, 0, 0.792 * h, h, { ...inHerVoice(i, gold), arms: 'none', shade: 0.75, ...options });
  ctx.restore();
}
/** We look at them past the back of the phone: its screen shines in their faces. w × h, its upper edge at y */
const PHONE = { x: 960, y: 648, w: 344, h: 690 };
const backOfPhone = () => art('back of the phone in the hall', 460, 800, (c) => {
  c.translate(230, 50);
  const { w, h } = PHONE;
  form(c, (q) => q.roundRect(-w / 2, 0, w, h, 54), '#dffbf0');
  form(c, (q) => q.roundRect(-w / 2 + 7, 7, w - 14, h, 48), '#123845', sh(0, -10, 0, 120, '#4a9a98', 0.55), sh(0, 700, 0, 200, '#061820', 0.8));
  form(c, (q) => q.roundRect(-w / 2 + 34, 34, 118, 118, 34), '#0b2530', sh(-w / 2 + 20, 20, -w / 2 + 90, 90, '#5fa9a4', 0.5));
  for (const [x, y, r] of [[-w / 2 + 66, 66, 22], [-w / 2 + 118, 118, 22], [-w / 2 + 120, 64, 9]]) {
    form(c, (q) => q.arc(x, y, r, 0, 7), '#04141c');
    if (r > 10) form(c, (q) => q.arc(x - 6, y - 7, 6, 0, 7), '#8fd6cc');
  }
  // a sticker, a sun that has been scratched a little
  form(c, (q) => q.arc(0, 236, 32, 0, 7), '#e9b04a', sh(-30, 200, 4, 236, '#fff0b8', 0.7));
  c.strokeStyle = '#e9b04a';
  c.lineWidth = 8;
  c.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const angle = (i / 9) * 2 * Math.PI + 0.2;
    c.beginPath();
    c.moveTo(43 * Math.cos(angle), 236 + 43 * Math.sin(angle));
    c.lineTo(55 * Math.cos(angle), 236 + 55 * Math.sin(angle));
    c.stroke();
  }
}, 1.4);
/** Four fingers round the edge of the phone and the sleeve they come from. side −1 = the hand on the left */
function holdsEdge(ctx, side, look, sleeve) {
  const edge = PHONE.x + side * (PHONE.w / 2);
  const [skin, lit, dark] = look.skin;
  const x = (px) => edge + side * px;
  form(ctx, limb(sleeve.map(([px, py]) => [x(px), py]), [150, 124, 92]), look.coat[0], sh(x(260), 1100, x(40), 900, look.coat[2], 0.7), sh(x(-20), 760, x(70), 900, look.coat[1], 0.6));
  form(ctx, limb([[x(78), 936], [x(34), 884], [x(14), 836]], [66, 62, 46]), skin, sh(x(120), 980, x(40), 880, dark, 0.7), sh(x(0), 790, x(30), 860, lit, 0.8));
  for (let i = 3; i >= 0; i--) {
    const y = 786 + i * 47;
    const long = [66, 82, 78, 58][i];
    form(ctx, limb([[x(26), y + 6], [x(-0.55 * long), y], [x(-long), y + 7]], [27, 24, 19]), skin, sh(0, y + 34, 0, y - 6, dark, 0.75), sh(x(34), y - 10, x(-4), y, lit, 0.85));
  }
}
function three(ctx, t, m, gold) {
  ctx.drawImage(hall(), HALL.x, HALL.y, HALL.w, HALL.h);
  const breath = 5 * Math.sin(t * 1.5);
  const hush = s2(lin(m.who - 0.2, m.who + 0.6, t)); // they come closer and hold their breath
  const up = s2(lin(m.b + 0.12, m.b + 0.85, t)); // then her voice rises, and they look up after it
  const speaks = lin(m.b - 0.05, m.b + 0.25, t);
  const rings = 0.5 + 0.5 * Math.cos(t * 5.2); // as long as nobody says anything the light of the call comes and goes
  const light = (0.75 + 0.25 * rings) * (1 - speaks) + 0.45 * speaks;
  halo(ctx, 960, 900, 1500, '#031018', 0.7, { grain: 0.1, op: 'source-over', flat: 0.7 });
  if (gold > 0) halo(ctx, 960, 330, 900, GOLD.base, 0.5 * gold, { flat: 0.6, grain: 0.4 }); // the glow of her voice stands behind them, so their heads are dark against it
  const all = { shade: mix(0.9, 1, gold), gold };
  kid(ctx, 1, mix(1000, 990, hush), mix(214, 236, hush) + breath * 0.4, 2500, 0.03 * Math.sin(t * 0.9) - mix(0.05, 0.1, hush) + 0.06 * up, { ...all, t, turn: mix(-0.56, -0.42, up), nod: mix(-0.8, 0.75, up), l: 1, r: mix(0.3, 0.8, gold) }); // the ear towards the phone
  kid(ctx, 0, mix(486, 566, hush), mix(440, 424, hush) + breath * 0.6, 2700, mix(0.05, 0.15, hush) - 0.1 * up, { ...all, t: t + 1, turn: mix(0.78, 0.6, up), nod: mix(-0.5, 0.8, up), l: mix(0.1, 0.7, gold), r: 1 });
  kid(ctx, 2, mix(1452, 1366, hush), mix(486, 468, hush) + breath * 0.6, 2600, -mix(0.05, 0.15, hush) + 0.1 * up, { ...all, t: t + 2, turn: -mix(0.8, 0.62, up), nod: mix(-0.45, 0.85, up), l: 1, r: mix(0.1, 0.7, gold) });
  // the screen shines up at them from behind the phone, below their faces
  halo(ctx, PHONE.x, PHONE.y + 90, 700, '#a9ecdd', 0.5 * light * (1 - 0.6 * gold), { grain: 0.4, flat: 0.72 });
  halo(ctx, PHONE.x, PHONE.y + 60, 380, '#eafff4', 0.7 * light * (1 - 0.5 * gold), { grain: 0.15 });
  if (speaks > 0) halo(ctx, PHONE.x, PHONE.y + 40, 330, GOLD.base, 0.6 * speaks, { grain: 0.35 });
  ctx.save();
  ctx.translate(PHONE.x, PHONE.y + 0.4 * breath);
  ctx.rotate(0.012 * Math.sin(t * 0.9));
  ctx.drawImage(backOfPhone(), -230, -50, 460, 800);
  ctx.restore();
  holdsEdge(ctx, -1, KIDS[0].look, [[330, 1300], [250, 1080], [96, 960]]);
  holdsEdge(ctx, 1, KIDS[2].look, [[330, 1320], [250, 1090], [96, 964]]);
}

/** The camera is right among them, then goes back until there is room for her voice above them. back 0..1 */
const LOW = 1000;
function seenFromAbove(ctx, back, draw) {
  const k = mix(1, 0.6, back);
  ctx.save();
  ctx.translate(960, mix(540, LOW, back));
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
    ctx.globalAlpha *= 0.44 * gold;
    const dark = ctx.createLinearGradient(0, 560, 0, H);
    dark.addColorStop(0, 'rgba(3,18,28,0)');
    dark.addColorStop(1, 'rgba(3,14,24,1)');
    ctx.fillStyle = dark;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(4,26,36,.5)';
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
    halo(ctx, 960, WAVE_Y - 60, 1300, GOLD.base, 0.34 * gold, { flat: 0.36, grain: 0.5 }); // it ends above their heads
  }
  const u = q4(lin(m.b - 0.02, m.b + 0.62, t));
  if (waveOn && u > 0) {
    // it rises out of the phone and spreads to both sides
    const y = mix(mix(PHONE.y, LOW + 0.6 * (PHONE.y - 540), back), WAVE_Y, s2(u));
    wave(ctx, t, y, loudness(t, m), { from: 0.5 - 0.5 * u, to: 0.5 + 0.5 * u, wide: mix(12, 34, u) });
  }
  const name = xo(lin(m.mary + 0.46, m.mary + 0.96, t)); // not before the wave has passed and there is room for it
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
