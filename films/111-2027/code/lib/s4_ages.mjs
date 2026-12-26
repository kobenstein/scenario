// 4.14 and 4.15 · A long ride to the right through all ages. In each of them somebody sits and waits, always in the same posture, and nobody ever sees anything in the sky.
// One strip in px: every age is a picture of its own with its own sky, drawn as it looks when its person sits at x = 700. Between two ages stands something tall: a column, a dead tree, a post, a telephone pole.
import {
  art, blob, circlePts, form, glide, H, halo, limb, lin, mix, mixHex, orb, P, prng, rgba, scaled, sh, W,
} from '../../../../bausatz/index.mjs';
import { FOLK, SEATS } from './s4_folk.mjs';
import { waiting } from './waiting.mjs';

const GROUND = 905;
const SIT = { x: 700, h: 800 };
const LINE = 655; // where the sea ends

/** The sky of an age: [above, in the middle, at the horizon]. foot = down to there its light reaches */
export function airOf(ctx, [above, middle, below], foot = 780) {
  form(ctx, (c) => c.rect(-40, -40, W + 80, H + 80), middle, sh(0, -20, 0, 520, above, 0.98), sh(0, foot, 0, foot - 430, below, 0.98));
}

// ── by the sea ──
/** Water from the horizon down to the lower edge, with the light of a low sun at x = sun */
function sea(ctx, t, { sun, tone = '#34389a', light = '#ff9f7a', deep = '#141856', glint = '#ffd9a6' }) {
  form(ctx, (c) => c.rect(-40, LINE, W + 80, H + 80 - LINE), tone, sh(0, LINE - 4, 0, LINE + 150, light, 0.8), sh(0, H, 0, LINE + 90, deep, 0.92));
  for (let i = 0; i < 5; i++) { // long low waves
    const y = LINE + 26 + i * (22 + 9 * i);
    const drift = 26 * Math.sin(0.35 * t + 1.7 * i);
    form(ctx, limb(Array.from({ length: 13 }, (_, n) => [-120 + n * 180 + drift, y + (2 + 1.6 * i) * Math.sin(n * 1.9 + 0.8 * t + i)]), [1 + 0.4 * i, 1.6 + 0.6 * i, 1 + 0.4 * i], 60), rgba(mixHex(light, tone, 0.35 + 0.1 * i), 0.5));
  }
  if (!sun) return;
  for (let i = 0; i < 15; i++) {
    const y = LINE + 7 + i * (8 + 1.5 * i);
    const half = (30 + 8.5 * i) * (0.55 + 0.45 * Math.sin(t * (1.2 + 0.13 * i) + 2.1 * i));
    form(ctx, (c) => c.roundRect(sun + 9 * Math.sin(0.9 * t + i) - half, y, 2 * half, 4.5 + 0.7 * i, 4), rgba(glint, 0.9 - 0.035 * i));
  }
}
/** The skin of the rock by the sea: its colour and its shade, a 0..1 = how strong */
export const ROCK = { tone: '#4a3a88', shade: (a = 1) => [sh(0, 1240, 0, 620, '#120e40', 0.95 * a), sh(-1300, 0, 300, 0, '#241c62', 0.9 * a)] };
const seaRock = () => art('rock by the sea', 2500, 800, (c) => {
  c.translate(1200, -400);
  const rock = [[-1300, 1240, 1], [-1300, 430], [-900, 470], [-560, 520], [-300, 505], [-60, 560], [160, 600], [330, 588], [430, 640], [520, 690], [560, 713], [660, 715], [800, 716], [826, 752], [836, 850], [842, GROUND - 4], [930, GROUND], [1010, GROUND + 2], [1046, 950], [1100, 1010], [1190, 1050], [1230, 1240, 1]];
  form(c, (q) => blob(q, rock, { k: 0.12 }), ROCK.tone, ...ROCK.shade());
  // faces that look at the sun
  for (const [face, a] of [
    [[[-300, 505], [-60, 560], [160, 600], [60, 700], [-200, 660]], 0.55], [[[330, 588], [430, 640], [520, 690], [470, 800], [360, 720]], 0.6],
    [[[800, 716], [826, 752], [838, 860], [842, 903], [780, 890], [744, 790]], 0.95], [[[1010, 906], [1046, 950], [1100, 1010], [1190, 1050], [1080, 1080], [980, 1000]], 0.7],
    [[[-900, 470], [-560, 520], [-620, 640], [-860, 600]], 0.4],
  ]) form(c, (q) => blob(q, face.map(([x, y]) => [x, y, 1])), rgba('#6a4f9e', 0.5), sh(Math.max(...face.map(([x]) => x)), face[0][1], Math.min(...face.map(([x]) => x)), face.at(-1)[1], '#ffab86', a));
  for (const line of [[[-60, 560], [-20, 700], [-90, 860], [-40, 1000]], [[430, 640], [470, 800], [400, 960], [440, 1100]], [[744, 790], [700, 900], [730, 1020], [690, 1180]], [[980, 1000], [930, 1080], [950, 1200]], [[-560, 520], [-520, 700], [-600, 900]]]) form(c, limb(line, [4, 7, 3], 24), rgba('#150f42', 0.6));
  form(c, limb([[540, 708], [660, 713], [806, 716], [830, 752], [840, 850]], [2, 3.4, 4.2, 4, 2], 40), '#ffc9a0'); // light on the edge
  form(c, limb([[842, 902], [930, 903], [1012, 905], [1050, 952]], [2, 3.6, 4, 2], 30), '#ffc9a0');
});
function bySea(ctx, t, o) {
  airOf(ctx, ['#282a86', '#8d57a6', '#ffb27e']);
  const sun = 1330 + 0.12 * o;
  halo(ctx, sun, LINE - 30, 620, '#ffc27e', 0.8, { grain: 0.3 });
  form(ctx, circlePts(sun, LINE - 34, 98, 60), '#fff1c9', orb(sun, LINE - 34, 98, '#ffe09a', 0.35));
  for (const [x, y, wide, a] of [[330, 250, 520, 0.5], [900, 178, 380, 0.4], [1620, 330, 460, 0.55], [1180, 428, 300, 0.45]]) form(ctx, limb([[x - wide / 2 + 0.2 * o, y + 5], [x + 0.2 * o, y - 6], [x + wide / 2 + 0.2 * o, y + 3]], [2, 12, 2], 40), rgba('#ffc4a4', a));
  sea(ctx, t, { sun });
  // the beach on the right, the water comes and goes on it
  const wash = 30 * Math.sin(1.15 * t);
  const edge = (shift) => [[1010 + shift, 1120], [1130 + shift * 0.9, 1010], [1300 + shift * 0.8, 956], [1560 + shift * 0.5, 926], [2300, 906]];
  form(ctx, (c) => blob(c, [...edge(-34 + wash).map(([x, y]) => [x + o, y]), [2300 + o, 1140, 1], [960 + o, 1140, 1]], { k: 0.2 }), rgba('#ffe6dc', 0.85));
  form(ctx, (c) => blob(c, [...edge(18 + wash * 0.8).map(([x, y]) => [x + o, y + 7]), [2300 + o, 1140, 1], [1000 + o, 1140, 1]], { k: 0.2 }), '#7a5a96', sh(0, 1120, 0, 930, '#2a1c5c', 0.9), sh(1200 + o, 940, 1500 + o, 1010, '#ffbe9a', 0.7));
  ctx.drawImage(seaRock(), -1200 + o, 400);
}

// ── on the terrace above the sea ──
const column = (long) => art(`column ${long}`, 240, long, (c) => {
  c.translate(120, long);
  form(c, (q) => { q.moveTo(-62, -40); q.lineTo(62, -40); q.lineTo(56, -long); q.lineTo(-56, -long); q.closePath(); }, '#cfc5ea', sh(-66, 0, 24, 0, '#54489a', 0.95), sh(70, 0, 14, 0, '#fff3dc', 0.95));
  for (let i = 0; i < 7; i++) { const x = 58 * Math.sin(-1.2 + i * 0.4); form(c, limb([[x, -52], [x * 0.92, -long + 4]], [2.6 + 1.6 * Math.cos(-1.2 + i * 0.4), 2.4 + 1.4 * Math.cos(-1.2 + i * 0.4)], 6), rgba('#4c418f', 0.62)); }
  for (const [y, half, high] of [[-52, 76, 24], [-28, 88, 30]]) form(c, (q) => q.roundRect(-half, y, 2 * half, high, 12), '#d9d0ef', sh(-half, 0, half * 0.4, 0, '#54489a', 0.9), sh(half + 6, 0, half * 0.3, 0, '#fff6e2', 0.95), sh(0, y + high, 0, y + high * 0.3, '#54489a', 0.6));
});
const terrace = () => art('terrace', 1900, 260, (c) => {
  form(c, (q) => q.rect(0, 0, 1900, 260), '#8478c2', sh(0, 260, 0, 40, '#241c66', 0.92));
  for (let i = 0; i < 8; i++) form(c, limb([[i * 250 + 60, 26], [i * 250 + 60, 130]], [2, 1.6], 6), rgba('#2e2570', 0.6));
  form(c, limb([[0, 128], [1900, 128]], [2.2, 2.2], 4), rgba('#2e2570', 0.6));
  for (let i = 0; i < 8; i++) form(c, limb([[i * 250 - 60, 130], [i * 250 - 60, 250]], [2, 1.6], 6), rgba('#2e2570', 0.5));
  form(c, (q) => q.rect(0, 0, 1900, 26), '#dcd3f2', sh(0, 28, 0, 4, '#8f84cc', 0.7));
});
function onTerrace(ctx, t, o, w) {
  airOf(ctx, ['#3148a4', '#8b86d6', '#ffd8b6']);
  halo(ctx, 1500 + 0.2 * o, 330, 700, '#fff0cf', 0.5, { grain: 0.35 });
  for (const [x, y, wide] of [[520, 190, 560], [1350, 300, 420], [1000, 118, 300]]) form(ctx, limb([[x - wide / 2 + 0.2 * o, y + 6], [x + 0.2 * o, y - 8], [x + wide / 2 + 0.2 * o, y + 4]], [2, 15, 2], 40), rgba('#fff3e2', 0.55));
  sea(ctx, t, { sun: null, tone: '#4456b8', light: '#ffd0b4', deep: '#232a80' });
  // one small sail, far out. It does not come closer
  scaled(ctx, 1290 + 0.22 * o + 7 * (t - w.wait), LINE + 3, 1.5, (c) => {
    c.rotate(0.05 * Math.sin(1.5 * t));
    form(c, (q) => blob(q, [[-30, -8, 1], [30, -10, 1], [22, 4], [-20, 5]]), '#3a2a66');
    form(c, (q) => q.rect(-1.4, -62, 2.8, 56), '#3a2a66');
    form(c, (q) => blob(q, [[-21, -58, 1], [21, -58, 1], [25, -34], [20, -14, 1], [-20, -14, 1], [-17, -34]]), '#fff6e6', sh(-24, 0, 6, 0, '#c9a6c8', 0.8));
  });
  const m = 0.6 * o;
  form(ctx, (c) => blob(c, [[1480 + m, LINE + 60, 1], [1560 + m, 600], [1700 + m, 560], [1880 + m, 520], [2100 + m, 500], [3400 + m, 480], [3400 + m, LINE + 60, 1]]), '#6a62b4', sh(0, LINE + 60, 0, 540, '#3b3a90', 0.85));
  ctx.drawImage(terrace(), o - 100, GROUND);
}

// ── on the dry field ──
const thirst = () => art('dry field', 1900, 260, (c) => {
  form(c, (q) => blob(q, [[-10, 6, 1], [160, 0], [420, 7], [760, 1], [1100, 8], [1500, 0], [1910, 6, 1], [1910, 270, 1], [-10, 270, 1]]), '#7a5272', sh(0, 260, 0, 30, '#24164c', 0.92), sh(1900, -40, 1100, 60, '#c08a96', 0.5));
  const random = prng(58);
  for (let i = 0; i < 26; i++) { // cracks
    const [x, y] = [1900 * random(), 26 + 170 * random() ** 1.3];
    const long = 34 + 70 * random();
    const at = [[x, y], [x + long * 0.45, y + 10 * (random() - 0.5)], [x + long, y + 14 * (random() - 0.5)]];
    form(c, limb(at, [1.4, 3 + y * 0.012, 1.2], 14), rgba('#24164c', 0.8));
    form(c, limb([at[1], [at[1][0] + 16 * (random() - 0.5), y + 18 + 14 * random()]], [2.4, 1], 8), rgba('#24164c', 0.8));
  }
  form(c, limb([[0, 5], [420, 7], [760, 2], [1100, 8], [1500, 1], [1900, 6]], [2.4, 2.4], 60), '#d0a0ae');
});
/** A heavy cloud that does not rain yet. Origin = the middle of its flat base */
const heavyCloud = () => art('heavy cloud', 1900, 620, (c) => {
  c.translate(950, 560);
  const lumps = [[-700, -70, 120], [-560, -140, 170], [-380, -220, 210], [-150, -290, 250], [110, -310, 240], [340, -250, 220], [540, -170, 180], [700, -80, 125], [-460, -90, 170], [-230, -120, 200], [40, -130, 220], [300, -110, 200], [530, -80, 140], [-620, -50, 90], [640, -46, 80]];
  form(c, (q) => { for (const [x, y, r] of lumps) { q.moveTo(x + r, y); q.arc(x, y, r, 0, 7); } q.rect(-720, -70, 1440, 70); }, '#1a2064');
  c.save();
  c.beginPath();
  for (const [x, y, r] of lumps) { c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); }
  c.rect(-720, -70, 1440, 70);
  c.clip();
  for (const [x, y, r] of lumps) form(c, circlePts(x, y, r, 60), '#2b3486', orb(x + 0.5 * r, y - 0.5 * r, r * 1.15, '#8f9cf0', 0.85), sh(x - 0.6 * r, y + r, x, y - 0.1 * r, '#0d1146', 0.95));
  form(c, (q) => q.rect(-1000, -260, 2000, 280), null, sh(0, 6, 0, -190, '#0a0d3c', 1));
  c.restore();
});
/** One drop in the picture of the age: it falls at `from` and bursts on the ground */
function drop(ctx, t, x, from, o, foot = GROUND + 20) {
  const dur = 0.36;
  const share = lin(from, from + dur, t);
  if (share <= 0 || t > from + dur + 0.4) return;
  if (share < 1) {
    const y = mix(330, foot, share ** 1.6);
    form(ctx, (c) => blob(c, [[x + o, y - 66, 1], [x + o + 10, y - 16], [x + o + 13, y + 2], [x + o, y + 15], [x + o - 13, y + 2], [x + o - 10, y - 16]]), '#c9f6ff', sh(x + o - 14, y, x + o + 8, y, P.c2, 0.7));
    return;
  }
  const burst = lin(from + dur, from + dur + 0.4, t);
  const r = 14 + 60 * Math.sqrt(burst);
  form(ctx, (c) => { c.ellipse(x + o, foot, r, r * 0.24, 0, 0, 7); c.ellipse(x + o, foot, r * 0.8, r * 0.17, 0, 0, 7, true); }, rgba('#c9f6ff', 0.9 * (1 - burst)));
  for (const [vx, vy] of [[-70, 210], [60, 250], [18, 300], [-26, 260]]) form(ctx, circlePts(x + o + vx * burst, foot - vy * burst + 330 * burst * burst, 5 * (1 - 0.6 * burst), 12), rgba('#e6fbff', 1 - burst));
}
function onDryField(ctx, t, o, w) {
  airOf(ctx, ['#10154c', '#2c3786', '#8c97dc'], 760);
  const [f, m] = [0.3 * o, 0.62 * o];
  form(ctx, (c) => blob(c, [[-900 + f, 800, 1], [-900 + f, 690], [-200 + f, 650], [300 + f, 690], [900 + f, 636], [1500 + f, 680], [2300 + f, 640], [3000 + f, 690], [3000 + f, 800, 1]]), '#3a3f92', sh(0, 800, 0, 650, '#252a74', 0.8));
  form(ctx, (c) => c.rect(-40, 742, W + 80, 260), '#54407a', sh(0, 940, 0, 742, '#2a1c56', 0.8), sh(0, 736, 0, 800, '#b99ac8', 0.6));
  for (let i = -9; i < 24; i++) form(ctx, limb([[760 + 0.4 * o + (i - 8) * 46, 744], [760 + m + (i - 8) * 190, 960]], [1, 6], 8), rgba('#2a1c56', 0.55)); // furrows
  // a hut, its windows dark
  scaled(ctx, 1300 + m, 764, 1.25, (c) => {
    form(c, (q) => q.rect(-70, -70, 140, 72), '#6a4f86', sh(-80, 0, 40, 0, '#251a56', 0.9), sh(84, 0, 40, 0, '#d6a8b8', 0.6));
    form(c, (q) => blob(q, [[-94, -66, 1], [-52, -128, 1], [54, -128, 1], [94, -66, 1]]), '#3e2f6e', sh(100, -120, 20, -90, '#9a86c8', 0.6));
    form(c, (q) => q.rect(-16, -46, 32, 48), '#1b1246');
  });
  const c = 0.72 * o;
  ctx.drawImage(heavyCloud(), 960 - 950 + c + 14 * (t - w.rain), 418 - 560);
  ctx.drawImage(thirst(), o - 100, GROUND - 2);
  // right at the word the first drop, and when we have passed, it begins to rain
  drop(ctx, t, 1010, w.rain - 0.02, o);
  for (let i = 0; i < 26; i++) drop(ctx, t, 300 + ((i * 397) % 1240), w.rain + 0.42 + 0.028 * i, o, GROUND + 14 + ((i * 53) % 60));
}

// ── at the edge of the field ──
const stalk = (kind) => art(`stalk ${kind}`, 420, 700, (c) => {
  c.translate(210, 690);
  const random = prng(730 + 331 * kind);
  random();
  const [tone, lit, dark] = [['#2f8f5a', '#e9f79a', '#0f3f4a'], ['#267f5a', '#d6ee8c', '#0c3546'], ['#3a9c5c', '#f2fba6', '#13484a']][kind % 3];
  form(c, limb([[0, 0], [6, -300], [0, -610]], [10, 8.5, 4], 30), tone, sh(16, 0, -4, 0, lit, 0.8), sh(0, 0, 0, -260, dark, 0.8));
  for (let i = 0; i < 7; i++) {
    const side = (i + kind) % 2 ? 1 : -1;
    const y = -90 - i * 76 - 20 * random();
    const long = 170 + 50 * random() - 9 * i;
    const line = [[2, y], [side * long * 0.42, y - 86 - 20 * random()], [side * long * 0.86, y - 50], [side * long, y + 30 + 30 * random()]];
    form(c, limb(line, [5, 15, 11, 0.6], 40), i % 3 ? tone : mixHex(tone, lit, 0.18), side > 0 ? sh(side * long, y - 60, side * long * 0.2, y - 40, lit, 0.85) : sh(side * long, y, side * long * 0.3, y - 30, dark, 0.75), sh(0, y + 30, 0, y - 60, dark, 0.35));
    form(c, limb(line, [1, 1.6, 1.2, 0.4], 30), rgba(lit, 0.5));
  }
  if (kind !== 1) form(c, (q) => blob(q, [[14, -250], [40, -322], [36, -390], [18, -412], [4, -330]]), '#7cc26a', sh(48, -340, 8, -330, '#f8ffc0', 0.95), sh(6, -240, 20, -300, dark, 0.7)); // still green
  for (const x of [-34, -12, 12, 32]) form(c, limb([[0, -600], [x * 0.7, -648], [x * 1.3, -668]], [3.4, 3, 0.8], 14), '#a8d888');
});
function atGreenField(ctx, t, o) {
  airOf(ctx, ['#24589e', '#66b2ca', '#fdeab2'], 740);
  halo(ctx, 1560 + 0.15 * o, 470, 760, '#fff3b4', 0.75, { grain: 0.35 });
  const f = 0.3 * o;
  form(ctx, (c) => blob(c, [[-900 + f, 900, 1], [-900 + f, 640], [-100 + f, 600], [600 + f, 650], [1300 + f, 590], [2100 + f, 640], [3100 + f, 600], [3100 + f, 900, 1]]), '#5fae96', sh(0, 600, 0, 760, '#e8f6b0', 0.6), sh(0, 860, 0, 680, '#2f7f6e', 0.8));
  const m = 0.6 * o;
  form(ctx, (c) => blob(c, [[-1300 + m, 960, 1], [-1300 + m, 720], [-300 + m, 700], [500 + m, 742], [1400 + m, 690], [2300 + m, 730], [3400 + m, 700], [3400 + m, 960, 1]]), '#2f8a62', sh(0, 690, 0, 830, '#bfe58a', 0.7), sh(0, 940, 0, 780, '#0f4a48', 0.9));
  for (let i = 0; i < 40; i++) form(ctx, limb([[-1100 + i * 92 + m, 730 + (i % 3) * 8], [-1130 + i * 104 + m, 900]], [1.4, 4], 6), rgba('#0f4a48', 0.35));
  const row = (count, from, step, y, size, own, kinds) => {
    for (let i = 0; i < count; i++) {
      const x = from + i * step + 22 * Math.sin(i * 5.1) + own;
      if (x < -260 || x > W + 260) continue;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(0.022 * Math.sin(1.4 * t + 0.6 * i) + 0.03 * Math.sin(i * 2.3));
      ctx.scale(size * (i % 2 ? 1 : -1), size * (0.92 + 0.12 * Math.sin(i * 3.7)));
      ctx.drawImage(stalk((i * 7 + kinds) % 3), -210, -690, 420, 700);
      ctx.restore();
    }
  };
  row(24, 700, 78, GROUND - 40, 0.8, 0.86 * o + 60, 1);
  row(17, 820, 92, GROUND + 12, 0.98, o, 0);
  form(ctx, (c) => blob(c, [[-100 + o, GROUND, 1], [500 + o, GROUND - 5], [900 + o, GROUND + 4], [1400 + o, GROUND - 6], [1900 + o, GROUND, 1], [1900 + o, H + 60, 1], [-100 + o, H + 60, 1]]), '#4a5a62', sh(0, H + 40, 0, GROUND + 20, '#152247', 0.95), sh(0, GROUND - 8, 0, GROUND + 26, '#d7e59a', 0.85));
  for (const [x, y, k] of [[318, GROUND, 0.8], [350, GROUND - 190, 0.8]]) scaled(ctx, x + o, y, k, SEATS.crate); // more crates, all of them empty
}

// ── next to the telephone ──
const TABLE = { x: 1090, top: 690 };
/** The telephone, origin = the middle of its foot, 180 units wide */
export function telephone(c, { up = 0, shake = 0 } = {}) {
  form(c, (q) => q.ellipse(0, 2, 112, 11, 0, 0, 7), rgba('#1b1246', 0.5));
  form(c, (q) => blob(q, [[-92, 0, 1], [-84, -30], [-52, -84], [-34, -98], [34, -98], [52, -84], [84, -30], [92, 0, 1]]), '#efd9cf', sh(-100, 0, 20, -40, '#8a5a86', 0.9), sh(100, -60, 40, -50, '#ffffff', 0.9), sh(0, 6, 0, -30, '#8a5a86', 0.6));
  form(c, circlePts(4, -44, 34, 40), '#3a2a6a', sh(-30, -20, 10, -50, '#1b1246', 0.8));
  for (let i = 0; i < 9; i++) { const a = -2.4 + i * 0.56; form(c, circlePts(4 + 23 * Math.cos(a), -44 + 23 * Math.sin(a), 5.4, 14), '#f6e6de'); }
  form(c, circlePts(4, -44, 10, 20), '#d79a86');
  c.save();
  c.translate(0, -106 - 40 * up);
  c.rotate(0.05 * shake);
  form(c, limb([[-86, 4], [-60, -18], [0, -26], [60, -18], [86, 4]], [16, 13, 12, 13, 16], 40), '#f3e0d6', sh(0, 10, 0, -22, '#8a5a86', 0.75), sh(110, -20, 50, -10, '#ffffff', 0.85));
  for (const side of [-1, 1]) form(c, (q) => q.roundRect(side * 88 - 21, -6, 42, 24, 9), '#d9bdb8', sh(side * 88 - 24, 20, side * 88 + 8, 0, '#6b4478', 0.8));
  c.restore();
}
const plainAt = (ctx, o, wide = 3400) => form(ctx, (c) => blob(c, [[-100 + o, GROUND + 6, 1], [700 + o, GROUND], [1500 + o, GROUND + 6], [wide + o, GROUND, 1], [wide + o, H + 60, 1], [-100 + o, H + 60, 1]]), '#352f7e', sh(0, H + 40, 0, GROUND + 10, '#110f42', 0.95), sh(0, GROUND - 4, 0, GROUND + 40, '#8f6fb4', 0.6));
const rug = () => art('rug', 1240, 130, (c) => {
  c.translate(620, 52);
  form(c, (q) => q.ellipse(0, 8, 600, 46, 0, 0, 7), rgba('#0d0b38', 0.7));
  form(c, (q) => q.ellipse(0, 0, 596, 44, 0, 0, 7), '#a85f86', sh(-560, 0, 60, 0, '#43245e', 0.85));
  form(c, (q) => q.ellipse(0, -1, 520, 36, 0, 0, 7), '#e0a898', sh(-520, 0, 60, 0, '#7a4470', 0.8));
  form(c, (q) => q.ellipse(0, -1, 486, 33, 0, 0, 7), '#8a4a7c', sh(-480, 0, 80, 0, '#3a1f58', 0.8), sh(420, 0, 100, 0, '#d98f9a', 0.5));
});
function floorLamp(ctx, o) {
  const [x, top] = [470 + o, 330];
  form(ctx, (c) => c.ellipse(x, GROUND + 14, 72, 11, 0, 0, 7), '#3a2a66', sh(x + 80, 0, x, 0, '#d9a08a', 0.7));
  form(ctx, limb([[x, GROUND + 8], [x, 470], [x + 20, top - 20], [x + 74, top - 48]], [6, 6, 5.5, 5], 40), '#6a4a80', sh(x + 14, 0, x - 4, 0, '#ffd9a0', 0.8));
  halo(ctx, x + 200, top + 230, 620, P.amber, 0.62, { grain: 0.4 });
  form(ctx, [[x + 68, top + 20], [x + 206, top + 14], [x + 640, GROUND + 4], [x - 90, GROUND + 4]], null, sh(x + 130, top, x + 250, GROUND + 40, '#ffcf86', 0.4, 1.2));
  form(ctx, (c) => blob(c, [[x + 92, top - 78, 1], [x + 142, top - 88, 1], [x + 214, top + 14, 1], [x + 138, top + 26], [x + 60, top + 20, 1]]), '#ffce8a', sh(x + 40, top - 40, x + 130, top - 20, '#c9704e', 0.85), sh(x + 230, top - 40, x + 150, top - 30, '#fff6d8', 0.9));
}
function atTelephone(ctx, t, o) {
  airOf(ctx, ['#12164f', '#463a94', '#ee9f92'], 800);
  const random = prng(77);
  for (let i = 0; i < 34; i++) { const [x, y, r] = [2100 * random() + 0.12 * o, 420 * random() ** 1.4, 1.2 + 1.6 * random()]; form(ctx, circlePts(x, y, r, 8), rgba('#fff3dc', 0.35 + 0.45 * Math.sin(1.3 * t + i) ** 2)); }
  const f = 0.3 * o;
  form(ctx, (c) => blob(c, [[-900 + f, 960, 1], [-900 + f, 770], [0 + f, 740], [700 + f, 786], [1500 + f, 744], [2300 + f, 780], [3300 + f, 750], [3300 + f, 960, 1]]), '#3a3288', sh(0, 740, 0, 830, '#b0719e', 0.6), sh(0, 930, 0, 800, '#1b1a5c', 0.9));
  plainAt(ctx, o);
  floorLamp(ctx, o);
  ctx.drawImage(rug(), 880 - 620 + o, GROUND - 34);
  form(ctx, limb([[TABLE.x + 40 + o, TABLE.top], [TABLE.x + 130 + o, TABLE.top + 90], [TABLE.x + 150 + o, GROUND + 10], [1700 + o, GROUND + 26], [2400 + o, GROUND + 14]], [3, 3, 3], 60), '#1b1246'); // the wire
}
function table(ctx, o) {
  const x = TABLE.x + o;
  form(ctx, limb([[x, TABLE.top + 14], [x, GROUND - 40]], [12, 12], 6), '#7a4a6e', sh(x - 14, 0, x + 6, 0, '#ffc79a', 0.7));
  for (const side of [-1, 0.2, 1]) form(ctx, limb([[x, GROUND - 60], [x + side * 50, GROUND - 24], [x + side * 82, GROUND + 6]], [10, 9, 7], 20), '#5e365e', sh(x + side * 60 - 30, GROUND - 60, x + side * 60 + 20, GROUND - 10, '#d99a86', 0.5));
  form(ctx, (c) => c.roundRect(x - 160, TABLE.top, 320, 22, 11), '#9a5f7a', sh(x + 170, 0, x + 20, 0, '#3a1f52', 0.85), sh(x - 170, 0, x - 20, 0, '#ffd3a4', 0.85));
  scaled(ctx, x + 6, TABLE.top, 1.12, telephone, 0, true);
}

// ── what stands between two ages ──
const deadTree = () => art('dead tree', 620, 1120, (c) => {
  c.translate(310, 1120);
  const bark = ['#4a3568', '#dba8b0', '#170f3e'];
  for (const line of [[[10, -640], [90, -800], [210, -880], [286, -1010]], [[-8, -520], [-100, -640], [-190, -668], [-262, -770]], [[90, -800], [120, -930], [90, -1060]], [[-100, -640], [-120, -770], [-90, -860]]]) form(c, limb(line, [18, 12, 7, 2], 40), bark[0], sh(60 + line[0][0], line[1][1], line[0][0] - 30, line[1][1], bark[1], 0.5));
  form(c, limb([[0, 30], [-8, -260], [10, -640], [4, -1130]], [58, 40, 34, 30], 60), bark[0], sh(-60, 0, 10, 0, bark[2], 0.95), sh(62, 0, 14, 0, bark[1], 0.85));
  for (const [x, y, long] of [[-10, -120, 150], [14, -300, 180], [-14, -470, 130], [8, -700, 160], [-4, -900, 140]]) form(c, limb([[x, y], [x + 6, y - long * 0.5], [x - 2, y - long]], [1.4, 3.6, 1.2], 16), rgba(bark[2], 0.75));
  form(c, (q) => q.ellipse(8, -560, 11, 22, 0.1, 0, 7), bark[2]);
});
const post = () => art('post with a scythe', 520, 1120, (c) => {
  c.translate(230, 1120);
  const beam = ['#6d4a6a', '#ffc49a', '#231440'];
  form(c, (q) => q.rect(-40, -1130, 80, 1160), beam[0], sh(-44, 0, 14, 0, beam[2], 0.9), sh(46, 0, 8, 0, beam[1], 0.85));
  for (const [x, y, long] of [[-16, -90, 260], [12, -260, 300], [-6, -640, 280], [20, -760, 200]]) form(c, limb([[x, y], [x + 4, y - long / 2], [x, y - long]], [1, 2.6, 1], 12), rgba(beam[2], 0.6));
  c.save(); // the scythe hangs on it, still clean
  c.translate(30, -760);
  c.rotate(0.07);
  form(c, limb([[0, -16], [10, 200], [-6, 420], [16, 560]], [9, 9.5, 9, 8], 40), '#a87a72', sh(14, 0, -6, 0, '#ffe0b4', 0.8));
  form(c, limb([[8, 210], [56, 196]], [8, 8], 8), '#8a5a66');
  form(c, (q) => blob(q, [[-8, -24, 1], [70, -46], [160, -18], [226, 62, 1], [150, 14], [70, -4], [-4, 4, 1]]), '#d6defa', sh(60, 40, 90, -40, '#6d78c4', 0.85), sh(230, 60, 120, -20, '#ffffff', 0.9));
  c.restore();
  form(c, (q) => q.roundRect(10, -790, 40, 14, 6), '#231440');
});
export const pole = () => art('telephone pole', 520, 1120, (c) => {
  c.translate(260, 1120);
  const wood = ['#4a3570', '#f0a89a', '#130d3a'];
  form(c, limb([[0, 40], [0, -1130]], [30, 24], 6), wood[0], sh(-34, 0, 8, 0, wood[2], 0.95), sh(34, 0, 8, 0, wood[1], 0.75));
  for (const [y, half] of [[-985, 215], [-880, 165]]) {
    form(c, (q) => q.roundRect(-half, y - 13, 2 * half, 26, 5), wood[0], sh(0, y + 16, 0, y - 10, wood[2], 0.85), sh(half + 10, 0, half * 0.4, 0, wood[1], 0.7));
    for (const x of [-half + 24, -half + 92, half - 92, half - 24]) form(c, (q) => { q.roundRect(x - 9, y - 40, 18, 30, 7); q.rect(x - 3, y - 14, 6, 6); }, '#d6ecff', sh(x + 12, 0, x - 6, 0, '#7f8fd6', 0.7));
  }
});
/** The wires from one pole to the next, hanging. a, b = where the poles stand on the screen */
export function wires(ctx, a, b, dark = '#1b1650') {
  for (const [y, half] of [[-1026, 215], [-921, 165]]) for (const x of [-half + 24, -half + 92, half - 92, half - 24]) {
    form(ctx, limb(Array.from({ length: 9 }, (_, i) => [mix(a + x, b + x, i / 8), H + 40 + y + 90 * Math.sin((Math.PI * i) / 8)]), [1.7, 1.7], 24), dark);
  }
}

// ── the ride ──
/** Every age: who sits there, where on the strip, its picture, and what stands at its left edge */
const AGES = [
  { who: 'fur', at: 0, draw: bySea },
  { who: 'ship', at: 1900, draw: onTerrace, mark: () => [column(1120), 120, GROUND - 1080] },
  { who: 'rain', at: 3450, draw: onDryField, mark: () => [deadTree(), 310, GROUND - 1112] },
  { who: 'harvest', at: 5000, draw: atGreenField, mark: () => [post(), 230, GROUND - 1100] },
  { who: 'call', at: 6550, draw: atTelephone, mark: () => [pole(), 260, H + 40 - 1120] },
];
const MARK = 40; // the mark of an age stands at this x when its person sits at 700
export const LAST_POLE = 2300; // and the next pole after the telephone here, in the picture of that age

export function agesPlan(s) {
  return { from: s.r('4.14'), ones: s.w("we've been"), wait: s.w('wait'), rain: s.w('rain'), harvest: s.w('harvest'), doctor: s.w('doctor'), now: s.r('4.16'), out: s.r('4.17') };
}
/** Where we are on the strip: slower at each of them, never standing */
export const rideAt = (t, p) => glide(t, [
  [p.from - 0.9, -800], [p.from + 1.45, -684], [p.wait - 0.24, 1070], [p.wait + 0.2, 1330], [p.rain - 0.05, 2610], [p.rain + 0.42, 2890], [p.harvest + 0.04, 4150], [p.harvest + 0.5, 4430], [p.doctor + 0.1, 5720], [p.now - 0.15, 5960], [p.now + 1.2, 5850 + LAST_POLE + 300],
]);

export function ages(ctx, t, p) {
  const ride = rideAt(t, p);
  const place = (i) => AGES[i].at - SIT.x - ride; // how far the picture of this age lies beside its place
  const edge = (i) => (i === 0 ? -200 : i < AGES.length ? place(i) + MARK : place(AGES.length - 1) + LAST_POLE);
  AGES.forEach((age, i) => {
    const [from, to] = [Math.max(-40, edge(i)), Math.min(W + 40, edge(i + 1))];
    if (to <= from) return;
    const o = place(i);
    ctx.save();
    ctx.beginPath();
    ctx.rect(from, -40, to - from, H + 80);
    ctx.clip();
    age.draw(ctx, t, o, p);
    if (age.who === 'call') wires(ctx, o + MARK, o + LAST_POLE);
    const x = SIT.x + o;
    if (x > -260 && x < W + 260) {
      const { head, seat, chest, ...who } = FOLK[age.who];
      waiting(ctx, x, GROUND, SIT.h, { ...who, seat, chest, head: head && ((c) => FOLK[age.who].head(c)), t: t + 2 * i, l: age.who === 'call' ? 0.9 : 0.25, r: { rain: 0.6, call: 0.5 }[age.who] ?? 1 });
    }
    if (age.who === 'call') table(ctx, o);
    ctx.restore();
  });
  AGES.forEach((age, i) => {
    if (!age.mark || edge(i) < -400 || edge(i) > W + 400) return;
    const [picture, left, top] = age.mark();
    ctx.drawImage(picture, edge(i) - left, top, picture.width, picture.height);
  });
  return edge(AGES.length);
}
