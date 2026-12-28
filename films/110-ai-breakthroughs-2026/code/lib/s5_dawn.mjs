// S.14 and S.15: she comes round and sits down beside you on the couch, and in the window it gets light. Then the loose letters come back to her page, but only A, R and L. An E and a Y join them: EARLY.
import {
  art, form, H, halo, lin, mix, mixHex, osc, personF, personS, personT, rgba, s2, sh, soft, stage, STRIDE, type, W, widthOf, xo,
} from '../../../../bausatz/index.mjs';
import { couchPaper, doctor, onPage, page, PAGE_RATIO, room } from './clinic.mjs';
import { WHO } from './look.mjs';
import { onWallQuad } from './s4b_parts.mjs';
import { paperScene } from './s5_paper.mjs';
import { gloom, heard, inside, still, way } from './s5_parts.mjs';

const EYE = { x: 0, h: 1.44, d: 1.35, yh: 408, f: 1060 };
const COUCH = { x0: -1.5, x1: 1.5, z0: 0.92, z1: 1.52, y: 0.75 };
const WINDOW = { x0: -1.25, x1: 1.25, y0: 0.86, y1: 2.34, z: 3.38 };
const SEATS = { you: -0.27, she: 0.27, z: 1.18 };

const times = (s) => {
  const w = heard(s);
  const early = w('early', 'S.15');
  return {
    a: s.r('S.14'), sit: w('better', 'S.14') - 0.35, sat: w('better', 'S.14') + 0.35, truth: w('because', 'S.14'), time: w('time', 'S.14'), b: s.r('S.15'), its: w("it's", 'S.15'), early, stands: early + 0.4, e: s.r('E.01'),
  };
};

// ── the morning in the window ──
const paneOf = (S) => {
  const { x0, x1, y0, y1, z } = WINDOW;
  const at = (x, y) => S.pt(x, y, z);
  const [left, top] = at(x0, y1);
  const [right, bottom] = at(x1, y0);
  return { at, left, top, right, bottom, quad: (a, b, low, high) => [at(a, low), at(a, high), at(b, high), at(b, low)] };
};
/** The sky in the window. day = 0 night, 1 morning */
function sky(ctx, S, day) {
  const { x0, x1, y0, y1 } = WINDOW;
  const { quad, left, top, right, bottom } = paneOf(S);
  form(ctx, quad(x0, x1, y0, y1), ['#1a2660', '#f6b98c'][day], sh(0, top - 20, 0, bottom - 60, ['#0a1038', '#6f9ccc'][day], 0.95), sh(0, bottom, 0, day ? top + 120 : bottom - 40, ['#31407e', '#ffe9b0'][day], 0.9));
  inside(ctx, quad(x0, x1, y0, y1), (c) => {
    for (let i = 0; i < 3; i++) { // thin clouds, lit from below
      const [x, y] = [mix(left, right, [0.2, 0.62, 0.86][i]), mix(top, bottom, [0.24, 0.36, 0.16][i])];
      form(c, (q) => q.ellipse(x, y, [130, 170, 90][i], 7, -0.02, 0, 7), ['#26327a', '#ffd9b8'][day], sh(0, y - 9, 0, y + 6, ['#1a2468', '#c98fa8'][day], 0.7));
    }
  });
}
function sun(ctx, S, dawn) {
  const { x0, x1, y0, y1 } = WINDOW;
  const { quad, left, right, bottom } = paneOf(S);
  inside(ctx, quad(x0, x1, y0, y1), (c) => {
    const at = [mix(left, right, 0.56), mix(bottom + 60, bottom - 118, dawn)];
    halo(c, ...at, 420, '#fff0b8', 0.9 * dawn, { grain: 0.25 });
    halo(c, ...at, 90, '#fffbe2', dawn, { grain: 0.1 });
  });
}
const ROOFS = [[0, 0.34, 0.26], [0.3, 0.26, 0.42], [0.52, 0.42, 0.22], [0.9, 0.24, 0.5], [1.1, 0.4, 0.3], [1.46, 0.3, 0.4], [1.72, 0.44, 0.2], [2.1, 0.3, 0.46], [2.36, 0.3, 0.26]];
/** The roofs in front of it and the frame */
function frame(ctx, S, day) {
  const { x0, x1, y0, y1 } = WINDOW;
  const { at, quad } = paneOf(S);
  inside(ctx, quad(x0, x1, y0, y1), (c) => {
    for (const [dx, wide, high] of ROOFS) {
      const [a, b] = [x0 + dx, x0 + dx + wide];
      form(c, [at(a, y0), at(a, y0 + high), at((a + b) / 2, y0 + high + 0.1), at(b, y0 + high), at(b, y0)], ['#090f34', '#6b4c74'][day], sh(...at(b, y0 + high), ...at(a, y0 + high - 0.1), '#ffd0a0', 0.6 * day));
    }
  });
  const bar = 0.032;
  const wood = ['#7c7a80', '#d9c7a8'][day];
  for (const x of [x0, (x0 + x1) / 2, x1]) form(ctx, quad(x - bar, x + bar, y0 - bar, y1 + bar), wood, sh(...at(x - bar, 0), ...at(x + bar, 0), '#fff1d0', 0.2 + 0.6 * day));
  form(ctx, quad(x0 - bar, x1 + bar, y1 - bar, y1 + bar), wood);
  form(ctx, quad(x0 - bar, x1 + bar, y0 + 0.93, y0 + 0.97), wood);
  form(ctx, [at(x0 - 0.1, y0 - 0.06), at(x0 - 0.1, y0), at(x1 + 0.1, y0), at(x1 + 0.1, y0 - 0.06)], ['#8d8a8c', '#f0dfba'][day]);
}
/** Night and morning as two still pictures, the one fades into the other */
function brightening(ctx, S, dawn) {
  const both = (key, draw) => [0, 1].forEach((day) => {
    ctx.save();
    if (day) ctx.globalAlpha *= dawn;
    ctx.drawImage(art(`5 window ${key} ${day}`, W, H, (c) => draw(c, S, day), 1.3), 0, 0, W, H);
    ctx.restore();
  });
  const { left, right, top, bottom } = paneOf(S);
  halo(ctx, (left + right) / 2, (top + bottom) / 2 + 60, 1100, '#ffcf96', 0.7 * dawn, { grain: 0.3 });
  both('sky', sky);
  sun(ctx, S, dawn);
  both('frame', frame);
}

const lens = (t, m) => {
  const u = s2(lin(m.a - 0.1, m.b + 0.4, t));
  return stage({ ...EYE, d: EYE.d + 0.34 * (1 - s2(lin(m.a - 0.1, m.a + 1.6, t))) - 0.62 * u });
};
function base(ctx, S, dawn) { // the body of the couch, its side towards us, lit only from behind
  const { x0, x1, z0, y } = COUCH;
  const at = (x, up, z = z0) => S.pt(x, up, z);
  for (const x of [x0 + 0.16, x1 - 0.16]) form(ctx, [at(x - 0.024, y - 0.1), at(x + 0.024, y - 0.1), at(x + 0.024, 0), at(x - 0.024, 0)], '#12282e', sh(...at(x + 0.03, 0.4), ...at(x - 0.01, 0.4), '#7fa3a0', 0.6));
  form(ctx, [at(x0 - 0.03, y + 0.01), at(x1 + 0.03, y + 0.01), at(x1 + 0.03, y - 0.17), at(x0 - 0.03, y - 0.17)], '#17474f', ...[['#2b7078', 0.8], ['#d9a07c', 0.8 * dawn]].map(([colour, a]) => sh(0, at(0, y - 0.17)[1], 0, at(0, y - 0.04)[1], colour, a)));
}

/** The morning over all of it, and the dark away from the window */
function air(ctx, S, dawn) {
  halo(ctx, 960, S.Y(1.2, 3), 900, '#ffd29a', 0.3 * dawn, { grain: 0.35 });
  gloom(ctx, 960, 360, { a: mix(0.6, 0.72, dawn), near: 400, far: 1250, tone: '#1c3a52' });
}
export function dawnScene(ctx, t, s) {
  const m = times(s);
  const S = lens(t, m);
  const dawn = 0.06 + 0.94 * s2(lin(m.a + 0.2, m.b + 0.2, t));
  dawnRoom(ctx, t, m, S, dawn);
  dawnPeople(ctx, t, m, S, dawn);
  air(ctx, S, dawn);
}
/** The room with its window */
function dawnRoom(ctx, t, m, S, dawn) {
  ctx.save();
  ctx.translate(960, 408);
  const wide = stage({ ...EYE, d: EYE.d + 0.36 });
  const own = S.k(3.4) / wide.k(3.4); // the room is one still picture, it grows with the camera
  ctx.scale(own, own);
  ctx.translate(-960, -408);
  ctx.drawImage(room('5 dawn', wide, { left: -2.7, right: 2.7, back: 3.42, lamps: [{ at: [0, 1.6, 2.7], power: 0.42, reach: 1.1 }], dim: 0.15 }), 0, 0);
  brightening(ctx, wide, dawn);
  ctx.restore();
  // the light of the window on the floor
  form(ctx, [S.pt(-1.2, 0, 3.0), S.pt(1.3, 0, 3.0), S.pt(2.0, 0, 0.2), S.pt(-1.9, 0, 0.2)], rgba('#ffd9a4', 0.32 * dawn), sh(960, S.Y(0, 0.3), 960, S.Y(0, 2.6), '#3a5a66', 0.6));
}
/** The couch and the two of you */
function dawnPeople(ctx, t, m, S, dawn) {
  // she walks in from the right, on the other side of the couch, lets her page sink, turns and sits down
  const { you, she, z } = SEATS;
  const from = m.a + 0.1;
  const walk = s2(lin(from, m.sit, t)) * 0.4 + 0.6 * lin(from, m.sit, t);
  const down = s2(lin(m.sit + 0.12, m.sat + 0.05, t));
  const tall = 1.66;
  const herZ = mix(1.82, z, down);
  const k = S.k(z);
  const [hx] = S.pt(mix(2.45, she, walk), 0, herZ);
  const herY = mix(S.Y(0, herZ), S.Y(COUCH.y - 0.265 * tall + 0.03, z), down);
  const rim = 0.35 + 0.65 * dawn;
  const h = tall * S.k(herZ);
  const turned = s2(lin(m.sit - 0.12, m.sit + 0.3, t));
  const cycle = ((2.45 - she) * walk) / (STRIDE * tall);
  const herOptions = { look: WHO.doctor.look, hair: WHO.doctor.hair, t };
  const drawHer = (c) => {
    if (turned <= 0) {
      personS(c, hx, herY, h, { ...herOptions, flip: true, ph: cycle, amp: 1 - lin(0.94, 1, walk), l: rim, r: 0.2, shade: 0.8 });
      c.save(); // her page, seen almost from the edge
      const sunk = s2(lin(m.sit - 0.75, m.sit - 0.2, t));
      c.translate(hx - (0.07 + 0.04 * Math.sin(Math.PI * sunk)) * h, herY - mix(0.89, 0.4, sunk) * h);
      c.rotate(-0.1 * sunk);
      c.scale(0.16, 1);
      page(c, 0, 0, 0.2 * h, { t, lines: 0 });
      c.restore();
      return;
    }
    const seated = s2(lin(m.sit + 0.3, m.sit + 0.52, t));
    if (seated < 1) personT(c, hx, herY, h, { ...herOptions, u: turned, back: 1, side: -1, sit: down, l: rim, r: rim, shade: 0.85 });
    if (seated <= 0) return;
    const sitting = (q) => personF(q, hx, herY, h, { ...herOptions, back: 1, sit: down, lean: -4 * s2(lin(m.sat, m.sat + 0.6, t)), arms: 'down', l: rim, r: rim, shade: 0.9 });
    if (seated >= 1) { sitting(c); return; }
    c.save(); // from the turning figure softly into the sitting one, as one picture, so that nothing shines through her
    c.globalAlpha *= seated;
    c.drawImage(still(2, sitting), 0, 0);
    c.restore();
  };
  const yours = 1.72;
  const drawYou = (c) => personF(c, S.X(you, z), S.Y(COUCH.y - 0.265 * yours + 0.03, z), yours * k, { ...WHO.you, t, back: 1, sit: 1, arms: 'down', lean: 3 * s2(lin(m.sat, m.sat + 0.8, t)), turn: 0.5 * s2(lin(m.a + 0.3, m.a + 0.9, t)) * (1 - s2(lin(m.sat, m.sat + 0.8, t))), l: rim, r: rim, shade: 0.9 });
  drawHer(ctx); // the legs hang down on the far side, the couch covers them
  drawYou(ctx);

  base(ctx, S, dawn);
  const dent = 0.4 + 0.6 * s2(lin(m.sit + 0.35, m.sat + 0.1, t));
  couchPaper(ctx, S, { key: '5 dawn', ...COUCH, press: [[you, z], [she, z]], folds: 16, reach: 0.4, cell: 0.05, crinkle: 0.55, calm: 1 - 0.6 * s2(lin(m.sit + 0.3, m.sat, t)) * (1 - 0.5 * s2(lin(m.sat, m.sat + 1.2, t))), lamp: [0, 0.4, 1], bright: mix(0.25, 1, dawn) });

  // your shadows fall over the paper towards us
  for (const [x, on] of [[you, 1], [she, down]]) {
    const [a, b, c, d] = [S.pt(x - 0.24, COUCH.y, z), S.pt(x + 0.24, COUCH.y, z), S.pt(x * 1.3 + 0.3, COUCH.y, COUCH.z0), S.pt(x * 1.3 - 0.3, COUCH.y, COUCH.z0)];
    form(ctx, [a, b, c, d], rgba('#4b4a74', (0.35 + 0.3 * dawn) * on), sh(960, d[1] + 10, 960, a[1], '#8a86a4', 0.5));
    form(ctx, (q) => q.ellipse(S.X(x, z), S.Y(COUCH.y, z) + 8, 0.29 * k * on + 0.1, 0.05 * k * dent, 0, 0, 7), rgba('#3b3a62', 0.6 * s2(lin(0.5, 1, on))));
  }
  const seat = S.Y(COUCH.y, z) + 12;
  inside(ctx, [[-90, -90], [W + 90, -90], [W + 90, seat], [-90, seat]], (c) => {
    if (down > 0.35) drawHer(c);
    drawYou(c);
  });
  // the paper bends up a little where you sit
  for (const [x, on] of [[you, 1], [she, down]]) {
    if (on < 0.6) continue;
    const [px, py] = S.pt(x, COUCH.y, z - 0.03);
    form(ctx, [[px - 0.33 * k, py + 10], [px - 0.2 * k, py + 2], [px, py + 7], [px + 0.2 * k, py + 1], [px + 0.33 * k, py + 10], [px + 0.2 * k, py + 26], [px - 0.2 * k, py + 26]], '#cfc6cb', sh(0, py, 0, py + 26, '#fff4de', 0.6 * dawn), sh(0, py + 28, 0, py + 8, '#8f89a8', 0.6));
  }
}

// ── S.15 ──
export const PAGE = { x: 800, y: 486, w: 716 };
const WORD = 'EARLY';
const BIG = 346;
const CLOSER = 1.05; // how far the camera has leant in at the end
/** How large the word is on the screen when S.15 ends, for a word drawn in 1000 units */
export const WORD_SCALE = (PAGE.w * 1.03 * CLOSER) / 1000;
/** The room behind her, out of focus, with the morning in it */
const behind = () => soft('5 early room', W, H, (c) => {
  const S = stage({ x: 0.6, h: 1.5, d: 0.2, yh: 420, f: 1250 });
  c.drawImage(room('5 early', S, { left: -2.7, right: 3.4, back: 3.42, lamps: [{ at: [-1.4, 1.7, 2.9], power: 1.1, reach: 1.5 }], dim: 0.22 }), 0, 0);
  const pane = { ...S, pt: (x, y, z) => S.pt(x - 0.85, y, z) };
  halo(c, S.X(-0.85, WINDOW.z), 480, 1100, '#ffcf96', 0.7, { grain: 0.3 });
  sky(c, pane, 1);
  sun(c, pane, 1);
  frame(c, pane, 1);
}, 9, 2);
/** Where each letter comes from: only A, R and L have been here before */
const COMES = [{ from: [-760, 420, -1.2], late: 0.34 }, { from: [-260, 1250, 1.1], late: 0.0 }, { from: [120, 1330, -0.9], late: 0.1 }, { from: [420, 1240, 1.3], late: 0.2 }, { from: [820, 380, 1.1], late: 0.42 }];

function early(c, t, m, gold) {
  const wide = widthOf(c, WORD, { size: BIG });
  let from = -wide / 2;
  [...WORD].forEach((letter, i) => {
    const own = widthOf(c, letter, { size: BIG });
    const { from: [fx, fy, turn], late } = COMES[i];
    const u = xo(lin(m.its - 0.28 + late, m.its + 0.42 + late, t));
    const arc = Math.sin(Math.PI * u) * -120;
    if (u > 0) {
      c.save();
      c.translate(mix(fx, from + own / 2, u), mix(fy, 0, u) + arc);
      c.rotate(turn * (1 - u));
      const old = i > 0 && i < 4; // these three are still ink
      const lit = old ? gold : 1;
      type(c, letter, 0, BIG * 0.35, { size: BIG, align: 'center', color: mixHex('#1c1b30', '#b8700f', lit) });
      type(c, letter, -3, BIG * 0.35 - 4, { size: BIG, align: 'center', color: '#ffd873', a: lit });
      c.restore();
    }
    from += own;
  });
}
/** The light that comes out of the word, as if it were cut into the page and the morning stood behind it */
const shine = () => soft('5 early shine', 1240, 620, (c) => { c.translate(620, 310); type(c, WORD, 0, BIG * 0.35, { size: BIG, align: 'center', color: '#ffb93c' }); }, 34, 2);
function shines(c, gold) {
  if (gold <= 0) return;
  c.save();
  c.globalCompositeOperation = 'screen';
  c.globalAlpha *= gold;
  c.drawImage(shine(), -620, -310, 1240, 620);
  c.restore();
}
/** The finished word in gold round the origin, 1000 units = the width of the page */
export const wordInGold = (c, s) => {
  shines(c, 1);
  early(c, s.r('E.01') + 9, times(s), 1);
};
/** word = 0 when the way into the next picture draws it */
export function earlyScene(ctx, t, s, { word = 1 } = {}) {
  const m = times(s);
  const gold = s2(lin(m.early - 0.05, m.stands - 0.05, t));
  const drawn = 0.5 * s2(lin(m.its - 0.5, m.its + 0.5, t)) + 0.5 * gold; // the light goes out of the page and into the letters
  const u = s2(lin(m.b - 0.5, m.e, t));
  ctx.drawImage(behind(), -10 - 50 * u, -14 - 6 * u, W + 80, H + 45);
  ctx.save(); // we lean in to the word, the room behind her stays where it is
  ctx.translate(PAGE.x, PAGE.y);
  ctx.scale(1 + (CLOSER - 1) * u, 1 + (CLOSER - 1) * u);
  ctx.translate(-PAGE.x, -PAGE.y);
  const high = 2350;
  const place = [PAGE.x, PAGE.y, PAGE.w * (1 + 0.03 * u)];
  const feet = PAGE.y - (PAGE.w * PAGE_RATIO) / 2 + 0.955 * high;
  doctor(ctx, PAGE.x - 8, feet, high, { t, arms: 'down', sheet: null, l: 1, r: 0.35 + 0.5 * gold });
  halo(ctx, PAGE.x + 40, PAGE.y + 60, 640, '#6c6684', 0.45, { op: 'source-over', grain: 0.4 });
  page(ctx, ...place, { t, lines: 0, light: [-0.8, -0.5] });
  gloom(ctx, PAGE.x, PAGE.y - 40, { a: 0.72, near: 300, far: 1250, tone: '#413a6c' });

  // your shoulder, right in front of the lens
  const you = [1836, 2470];
  personF(ctx, ...you, 2560, { ...WHO.you, t, back: 1, away: 1, arms: 'down', turn: -0.35, l: mix(0.75, 1, gold), r: 0.1, shade: 0.9 });

  ctx.save(); // blue morning shadow over her page, while the window stays morning and your coat stays warm
  ctx.globalCompositeOperation = 'multiply';
  ctx.globalAlpha *= drawn;
  const shadow = ctx.createLinearGradient(0, 0, W, 0);
  for (const [at, tone] of [[0, '#ffe6cc'], [0.17, '#d9b9b8'], [0.27, '#5b679f'], [0.62, '#525d98'], [0.76, '#a8828c'], [1, '#a37a80']]) shadow.addColorStop(at, tone);
  ctx.fillStyle = shadow;
  ctx.fillRect(-80, -80, W + 160, H + 160);
  ctx.restore();

  // and the word is the lamp in it: its gold lies on the page, on her coat, on the wall and on your shoulder
  const breath = gold * (1 + 0.05 * osc(t, 1, 1.4, 1.1));
  halo(ctx, PAGE.x, PAGE.y + 10, 900, '#ffb648', 0.6 * breath, { flat: 0.62, grain: 0.3 });
  halo(ctx, 1520, 580, 380, '#ffb84e', 0.4 * breath, { grain: 0.4 });
  if (gold > 0) { // dust rises in its light
    ctx.fillStyle = '#ffe3a0';
    for (let i = 0; i < 54; i++) {
      const life = ((t - m.early) * (0.2 + 0.013 * (i % 9)) + i * 0.618) % 1;
      const x = PAGE.x + 560 * Math.sin(i * 12.9) + 26 * Math.sin(t * 0.9 + i);
      ctx.globalAlpha = 0.75 * gold * Math.sin(Math.PI * life);
      ctx.beginPath();
      ctx.arc(x, PAGE.y + 210 - 460 * life - 40 * Math.sin(i * 7.7), 1.8 + (i % 4), 0, 7);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  if (word > 0) {
    onPage(ctx, ...place, t, (c) => {
      c.globalAlpha *= word;
      shines(c, gold);
      early(c, t, m, gold);
    });
  }
  ctx.restore();
}

// ── S.13 ⇒ S.14: the smooth paper tips back and is the couch you sit on ──
export const paperToCouch = way(0, 1.05, (ctx, u, { after, t, s, next }) => {
  const S = lens(t, times(next));
  const go = s2(lin(0, 0.86, u));
  const { x0, x1, z0, z1, y } = COUCH;
  const lies = [S.pt(x0, y, z1), S.pt(x1, y, z1), S.pt(x1, y, z0), S.pt(x0, y, z0)];
  const tip = [mix(0, 1, s2(lin(0, 0.8, u))), go];
  const near = 1 + 0.5 * (1 - go);
  const zoom = ([x, py]) => [960 + (x - 960) * near, 640 + (py - 640) * near];
  ctx.save();
  ctx.translate(960, 640);
  ctx.scale(near, near);
  ctx.translate(-960, -640);
  ctx.drawImage(still(1, after), 0, 0);
  ctx.restore();
  const sheet = [[-10, -10], [W + 10, -10], [W + 10, H + 10], [-10, H + 10]].map(([x, py], i) => { const [ex, ey] = zoom(lies[i]); return [mix(x, ex, go), mix(py, ey, tip[i < 2 ? 0 : 1])]; });
  ctx.save();
  ctx.globalAlpha *= 1 - s2(lin(0.66, 0.94, u));
  onWallQuad(ctx, still(0, (c) => paperScene(c, t, s, { off: 640 * s2(lin(0, 0.4, u)) })), sheet); // you take your hands back first
  ctx.restore();
});

// ── S.14 ⇒ S.15: the camera rises over your heads into the right half of the window, and that pane full of morning is her blank page ──
export const windowToPage = way(0.45, 1.15, (ctx, u, { after, t, s }) => {
  const m = times(s);
  const S = lens(t, m);
  const dawn = 0.06 + 0.94 * s2(lin(m.a + 0.2, m.b + 0.2, t));
  const { x0, x1, y0, y1, z } = WINDOW;
  const [left, top] = S.pt((x0 + x1) / 2 + 0.032, y1 - 0.032, z);
  const [right, bottom] = S.pt(x1 - 0.032, y0 + 0.032, z);
  const [px, py] = [(left + right) / 2, (top + bottom) / 2]; // the middle of the pane
  const go = s2(lin(0, 0.7, u));
  const [tw, th] = [PAGE.w, PAGE.w * PAGE_RATIO];
  const [cx, cy] = [mix(px, PAGE.x, go), mix(py, PAGE.y, go)];
  const melt = s2(lin(0.52, 0.86, u));
  const nearer = (k, sink, draw) => { // whatever stands closer to us grows faster and leaves the picture at the bottom
    ctx.save();
    ctx.translate(cx, cy + sink);
    ctx.scale(k, k);
    ctx.translate(-px, -py);
    draw();
    ctx.restore();
  };
  const grown = th / (bottom - top);
  if (melt < 1) {
    nearer(mix(1, grown, go), 0, () => dawnRoom(ctx, t, m, S, dawn));
    const fill = s2(lin(0.06, 0.42, u)); // the pane fills with light
    const [w, h] = [mix(right - left, tw, go), mix(bottom - top, th, go)];
    halo(ctx, cx, cy, 0.8 * h, '#ffe2ae', 0.6 * fill, { grain: 0.25 });
    form(ctx, [[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]], rgba('#f4ead6', fill));
    if (go < 0.94) nearer(mix(1, grown * 1.3, go), 1150 * go ** 1.25, () => dawnPeople(ctx, t, m, S, dawn));
    air(ctx, S, dawn);
  }
  if (melt > 0) {
    ctx.save();
    ctx.globalAlpha *= melt;
    ctx.drawImage(still(1, after), 0, 0);
    ctx.restore();
  }
});
