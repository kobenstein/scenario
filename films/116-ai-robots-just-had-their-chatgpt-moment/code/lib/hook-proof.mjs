// H.14 to H.17: what nobody had shown him, nobody steering, one single take, the finished meal.
import { art, circlePts, clamp, even, form, H, halo, lin, mix, morph, orb, P, plate, prng, resample, rgba, s2, scaled, sh, type, W, xi, xo } from '../../../../bausatz/index.mjs';
import { food, MIX } from './hook-food.mjs';
import { cardAt13, view13, wheeled } from './hook-house.mjs';
import { handShade, settled, through } from './hook-parts.mjs';
import { APPLE_SKIN, appleShape, applePeel, bandOf } from './hook-peel.mjs';
import { curl, flame, forkTop } from './hook-stove.mjs';
import { around, backdrop } from './hook-rooms.mjs';
import { battery, between, blendTop, CHINA, GOLD, handT, matter, oval, part, plank, remote, robotS, SHELL, skillet } from './signs.mjs';

const LAMP = [330, -260];
const BOARD = { w: 1660, h: 996 };
const WOOD = matter('#b07a5c', '#ffd9a0', '#4f3260', '#fff0cc');
/** The worktop with the wooden board, from above. 1920 × 1080 plus 700 px on both sides and 500 above and below */
const worktop = () => art('hook worktop', W + 1400, H + 1000, (c) => {
  c.translate(700, 500);
  c.drawImage(plate(W + 1400, H + 1000, (x, y) => clamp(1.02 - Math.hypot((x - 1200) / 2000, (y - 500) / 1200)), [[0, '#0a0e34'], [0.4, '#1a1c58'], [0.75, '#3c2d6c'], [1, '#6a4470']], { grain: 0.24 }), -700, -500);
  const [x, y] = [960 - BOARD.w / 2, 540 - BOARD.h / 2];
  form(c, plank(x + 26, y + 34, BOARD.w, BOARD.h, 40), rgba('#060922', 0.75));
  part(c, plank(x, y, BOARD.w, BOARD.h, 40), WOOD, LAMP, { edge: 0.012, wrap: 0.62, dark: 0.6 });
  // grain of the wood: long lines that bend round two knots
  c.save();
  c.beginPath();
  c.roundRect(x, y, BOARD.w, BOARD.h, 40);
  c.clip();
  const random = prng(1414);
  c.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const level = y + 12 + i * 22;
    c.strokeStyle = rgba('#5c3658', 0.16 + 0.22 * random());
    c.lineWidth = 1.5 + 2.5 * random();
    c.beginPath();
    for (let px = x; px <= x + BOARD.w; px += 24) {
      let py = level + 5 * Math.sin(px / 210 + i * 0.5);
      for (const [kx, ky] of [[420, 330], [1560, 800]]) py += Math.sign(level - ky || 1) * 46 * Math.exp(-(((px - kx) / 150) ** 2) - ((level - ky) / 110) ** 2);
      if (px === x) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.stroke();
  }
  for (const [kx, ky] of [[420, 330], [1560, 800]]) for (const r of [26, 16, 7]) form(c, oval([kx, ky], r * 1.5, r), rgba('#5c3658', 0.35));
  c.restore();
  form(c, circlePts(x + BOARD.w - 74, y + 74, 27, 40), '#0c1040', orb(x + BOARD.w - 84, y + 92, 34, '#4a3470', 0.8)); // the hole to hang it up
}, 1);

const newMix = (c, a = 1) => type(c, 'NEW MIX', 222, 838, { size: 150, color: '#fff3dc', a });

/** The worktop tilts: k = 0 straight from above, 1 = from a low seat at its edge. at(x, y) = where a spot of the board is now, flat(ctx, x, y, draw) = draws something that lies on it with its middle there, far = its far edge */
function plane(k) {
  const [wide, tall] = [mix(1, 1.32, k), mix(1, 0.46, k)];
  const middle = mix(540, 905, k);
  const at = (x, y) => [960 + (x - 960) * wide, middle + (y - 540) * tall];
  return {
    k, at, far: at(0, mix(-420, -40, k))[1],
    flat: (ctx, x, y, draw) => { ctx.save(); ctx.translate(...at(x, y)); ctx.scale(wide, tall); draw(ctx); ctx.restore(); },
    top(ctx) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(-90, this.far, 2100, 2400);
      ctx.clip();
      ctx.translate(960, middle);
      ctx.scale(wide, tall);
      ctx.drawImage(worktop(), -960 - 700, -540 - 500);
      ctx.restore();
      if (k > 0) {
        form(ctx, plank(-90, this.far, 2100, 1400), null, sh(960, 1120, 960, this.far + 60, '#070a28', 0.75 * k));
        form(ctx, plank(-90, this.far - 4, 2100, 7), rgba('#ffcf94', k), sh(300, 0, 900, 0, '#2a2264', 0.9));
      }
    },
  };
}

// ── H.14: a mix he has never cooked ──
const spots = MIX.map(([kind, card, share, turn, [x, y], w, angle], i) => ({ kind, card, share, turn, at: [960 + x, 540 + y], w, angle, i }));
/** His hand comes in from the right, stops over the things and does not know which one */
function doubting(ctx, t, s, away = 0) {
  const [never, mixed] = [s.w('never'), s.w('mix')];
  const come = xo(lin(s.a - 0.1, never + 0.2, t)) * (1 - away);
  const [dx, dy] = [22 * Math.sin((t - never) * 3.4) * lin(never, never + 0.4, t), 96 * s2(lin(never + 0.2, mixed, t)) - 60 * s2(lin(mixed, mixed + 0.7, t))];
  const [x, y] = [mix(2360, 1640, come) + dx, 210 + dy];
  const pose = blendTop('open', 'rest', 0.5 + 0.5 * Math.sin((t - never) * 5.2));
  handShade(ctx, x - 60, y + 150, 1.55, { pose: 'open', angle: 2.7, mirror: true, arm: 700, alpha: 0.42 });
  handT(ctx, x, y, 1.6, { who: SHELL.flame, pose, angle: 2.72, mirror: true, lamp: LAMP, arm: 700, armR: [33, 62], light: { edge: 0.06 } });
}
const zoom14 = (t, s) => 1 + 0.02 * lin(s.a, s.b, t);
const mixture = {
  id: 'H.14',
  draw(ctx, t, s) {
    through(ctx, { x: 960, y: 540, s: zoom14(t, s) }, (c) => {
      plane(0).top(c);
      newMix(c);
      for (const { kind, at, w, angle, i } of spots) food(c, kind, ...at, w, { angle: angle + 0.03 * Math.sin(t * 1.4 + i * 2), lamp: LAMP });
      doubting(c, t, s);
    });
  },
};
/** H.13 to H.14: into the card. The paper is the wooden board, what was drawn on it is there for real */
wheeled.out = (next) => settled({ k: 'fn', lead: 0.35, dur: 1.15, fn(ctx, u, before, after, t, s) {
  const go = s2(lin(0, 0.86, u));
  const view = view13(t, s);
  const card = cardAt13(t, s);
  const from = { x: W / 2 + (card.x - view.x) * view.s, y: H / 2 + (card.y - view.y) * view.s, w: card.w * view.s };
  const w = Math.exp(mix(Math.log(from.w), Math.log(BOARD.w), go));
  const grown = w / from.w;
  const share = (grown - 1) / (BOARD.w / from.w - 1); // the middle of the card goes straight to the middle of the frame
  const [x, y] = [mix(from.x, 960, share), mix(from.y, 540, share)];
  const angle = card.angle * (1 - share);
  const lifted = 0.2; // from here on the food is no longer drawn on the card but lies there
  through(ctx, { x: 960, y: 540, s: mix(1, zoom14(t, next.s), go) }, (view) => {
    view.save();
    view.translate(x, y);
    view.rotate(angle - card.angle);
    view.scale(grown, grown);
    view.translate(-from.x, -from.y);
    wheeled.draw(view, t, s, { things: u < lifted });
    view.restore();
    const wood = s2(lin(0.3, 0.8, u));
    scaled(view, x, y, w / BOARD.w, (c) => {
      c.globalAlpha *= wood;
      c.beginPath();
      if (u < 0.8) c.roundRect(-BOARD.w / 2, -BOARD.h / 2, BOARD.w, BOARD.h, 40);
      else c.rect(-1660, -1040, 3320, 2080);
      c.clip();
      c.globalAlpha *= u < 0.8 ? 1 : lin(0.8, 0.98, u) + 1e-3;
      c.drawImage(worktop(), -960 - 700, -540 - 500);
    }, angle);
    if (u >= 0.8) { // the worktop round the board comes last, the board itself stays
      view.save();
      view.beginPath();
      view.roundRect(x - w / 2, y - (w * 0.3), w, w * 0.6, 40);
      view.clip();
      view.drawImage(worktop(), -700, -500);
      view.restore();
    }
    if (u > 0.6) scaled(view, x, y, w / BOARD.w, (c) => { c.translate(-960, -540); newMix(c, lin(0.6, 0.95, u)); }, angle);
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
    if (u >= lifted) for (const { kind, card: [px, py], share: small, turn, at, w: size, angle: end, i } of spots) {
      const own = s2(lin(0.22 + 0.035 * i, 0.72 + 0.035 * i, u));
      const [cx, cy] = [px * w, py * w * 0.6 + w * 0.035];
      const start = [x + cx * cos - cy * sin, y + cx * sin + cy * cos];
      food(view, kind, mix(start[0], at[0], own), mix(start[1], at[1], own) - 70 * Math.sin(Math.PI * own), mix(small * w, size, own), { angle: mix(turn + angle, end + 0.03 * Math.sin(t * 1.4 + i * 2), own) + (own < 1 ? 2 * Math.PI * own * (i % 2 ? 1 : -1) : 0), lamp: LAMP, shadow: 0.08 * own });
    }
    doubting(view, t, next.s, 1 - lin(0.5, 1, u));
  });
} });

// ── H.15: nobody steered it ──
const LAMP15 = [560, 150];
const kitchen15 = () => art('kitchen behind', W + 1000, H + 300, (c) => {
  c.translate(500, 150);
  c.drawImage(plate(W + 1000, H + 300, (x, y) => clamp(1.08 - Math.hypot((x - 500 - LAMP15[0]) / 1500, (y - 150 - LAMP15[1] - 60) / 900)), [[0, '#0a0f38'], [0.35, '#231d5c'], [0.65, '#6a3f72'], [0.85, '#c07a58'], [1, '#ffc070']], { grain: 0.26 }), -500, -150);
  for (let x = -500; x < 2500; x += 74) form(c, plank(x, 250, 2.4, 420), rgba('#1a1348', 0.3));
  for (let y = 250; y < 660; y += 56) form(c, plank(-500, y, 3000, 2.4), rgba('#1a1348', 0.3));
  for (const [x, w] of [[-460, 420], [-32, 300]]) part(c, plank(x, -140, w, 330, 4), matter('#45336e', '#f0a46a', '#191a4e', '#ffe0b0'), LAMP15, { edge: 0.03 });
  // the worktop he stands behind
  part(c, plank(-500, 560, 1560, 22, 3), WOOD, LAMP15, { edge: 0.24 });
  part(c, plank(-500, 582, 1540, 400), matter('#3a2c66', '#d98a5c', '#12133f', '#ffd9a0'), LAMP15, { edge: 0.02 });
});
const paces = { remote: [820, 500], big: [1150, 640], small: [470, 640] };
/** He cooks alone at the back */
function cooksAlone(c, t) {
  c.drawImage(kitchen15(), -500, -150);
  const [lx, ly] = LAMP15;
  form(c, plank(lx - 2, -90, 4, ly + 40), '#0a0d30');
  part(c, even([[lx - 22, ly - 70, 1], [lx + 22, ly - 70, 1], [lx + 104, ly, 1], [lx - 104, ly, 1]], 40), matter('#5a3a5c', '#ffcf94', '#231848', '#ffe9bd'), [lx, ly + 200]);
  form(c, oval([lx, ly], 104, 12), '#fff3c4');
  halo(c, lx, ly + 20, 330, P.g1, 0.75, { flat: 0.8, grain: 0.35 });
  const shake = 14 * Math.sin(t * 7) * clamp(0.5 + 0.5 * Math.sin(t * 1.7));
  flame(c, 520, 560, 170, 46, t);
  const pan = [520 + shake, 536];
  skillet(c, ...pan, 250, { flip: true, lamp: [520, 760], hot: 0.6 });
  curl(c, 520 + shake, 470, 300, t, { strength: 0.8 });
  robotS(c, 1010, 900, 760, { who: SHELL.flame, flip: true, lamp: [560, 330], bow: 0.05, nod: 0.3 + 0.05 * Math.sin(t * 3.5), near: { to: [(1010 - pan[0] - 262) * 1.316, -536], pose: 'closed', bend: -1, angle: 0.1 }, light: { edge: 0.05 } });
}
/** The remote control lies on its back, open and empty */
const batteryAt = (t, s, P0) => ({
  big: { at: P0.at(paces.big[0] + 130 * (t - s.a), paces.big[1] + 14 * (t - s.a)), w: 330, turn: (t - s.a) * 2.6, angle: 0.06 },
  small: { at: P0.at(paces.small[0] - 60 * (t - s.a), paces.small[1] + 40 * (t - s.a)), w: 250, turn: -(t - s.a) * 2, angle: -0.24 },
});
const rolling = (c, { at: [x, y], w, turn, angle }) => {
  form(c, oval([x - 6, y + 0.12 * w], 0.58 * w, 0.06 * w), rgba('#050822', 0.6));
  battery(c, x, y, w, { angle, turn, lamp: LAMP15 });
};
const words15 = (c, a) => {
  if (a <= 0) return;
  type(c, 'NOBODY', 1206, 250, { size: 168, color: '#fff0d2', a });
  type(c, 'STEERING', 1206, 402, { size: 168, color: '#fff0d2', a });
};
const alone = {
  id: 'H.15',
  draw(ctx, t, s, { big = true } = {}) {
    through(ctx, { x: 960 + 10 * (t - s.a), y: 540, s: 1.01 }, (c) => {
      const low = plane(1);
      cooksAlone(c, t);
      words15(c, lin(s.w('nobody') + 0.1, s.w('nobody') + 0.35, t));
      low.top(c);
      low.flat(c, ...paces.remote, (q) => remote(q, 0, 0, 620, { back: true, angle: -0.1, lamp: [-300, -600] }));
      const both = batteryAt(t, s, low);
      rolling(c, both.small);
      if (big) rolling(c, both.big);
    });
  },
};
/** H.14 to H.15: the board tips back, everything rolls off it. The leek is the remote control, the lemon is the battery that rolls away */
mixture.out = (next) => settled({ k: 'fn', lead: 0.42, dur: 1, fn(ctx, u, before, after, t, s) {
  const go = s2(u);
  const now = plane(go);
  through(ctx, { x: 960 + 10 * (t - next.s.a) * go, y: 540, s: mix(zoom14(t, s), 1.01, go) }, (c) => {
    if (now.far > -100) {
      c.save();
      c.translate(0, -260 * (1 - go));
      cooksAlone(c, t);
      words15(c, lin(next.s.w('nobody') + 0.1, next.s.w('nobody') + 0.35, t));
      c.restore();
    }
    now.top(c);
    if (u < 0.3) { c.save(); c.translate(...now.at(960, 540)); c.scale(mix(1, 1.32, go), mix(1, 0.46, go)); c.translate(-960, -540); newMix(c, 1 - lin(0, 0.3, u)); c.restore(); }
    for (const { kind, at, w, angle, i } of spots) {
      if (kind === 'leek' || kind === 'lemon') continue;
      const off = xi(lin(0.02 * i, 0.62 + 0.02 * i, u));
      const side = at[0] < 975 ? -1 : 1;
      const [x, y] = now.at(at[0] + side * 1500 * off, at[1] + 240 * off);
      food(c, kind, x, y, w * mix(1, 1.3, go), { angle: angle + side * 9 * off, lamp: LAMP });
    }
    const turn = s2(lin(0, 0.7, u));
    const [leek, lemon] = [spots.find(({ kind }) => kind === 'leek'), spots.find(({ kind }) => kind === 'lemon')];
    // the leek lies down across and is the remote control
    const spot = [mix(leek.at[0], paces.remote[0], turn), mix(leek.at[1], paces.remote[1], turn)];
    const lying = mix(leek.angle, Math.PI - 0.1, turn);
    now.flat(c, ...spot, (q) => {
      if (turn < 0.55) scaled(q, 0, 0, 1, (e) => { e.scale(mix(1, 1.5, turn), mix(1, 2.4, turn)); food(e, 'leek', 0, 0, leek.w, { lamp: [-300, -600] }); }, lying);
      if (turn > 0.3) { q.save(); q.globalAlpha *= lin(0.3, 0.55, turn); remote(q, 0, 0, mix(420, 620, turn), { back: true, angle: lying - Math.PI, lamp: [-300, -600] }); q.restore(); }
    });
    const both = batteryAt(t, next.s, now);
    const lies = [mix(now.at(...lemon.at)[0], both.big.at[0], turn), mix(now.at(...lemon.at)[1], both.big.at[1], turn)];
    if (turn < 0.5) food(c, 'lemon', ...lies, lemon.w * mix(1, 1.6, turn), { angle: lemon.angle + 5 * turn, lamp: LAMP });
    if (turn > 0.28) { c.save(); c.globalAlpha *= lin(0.28, 0.5, turn); rolling(c, { ...both.big, at: lies, w: mix(200, both.big.w, turn), angle: mix(lemon.angle, both.big.angle, turn) }); c.restore(); }
    // the second battery drops out of the open case
    const out = xo(lin(0.55, 1, u));
    if (out > 0) { const from = now.at(...paces.remote); rolling(c, { ...both.small, at: [mix(from[0] - 80, both.small.at[0], out), mix(from[1], both.small.at[1], out)], w: mix(200, 250, out) }); }
    if (u < 0.6) doubting(c, t, s, xi(lin(0, 0.6, u)));
  });
} }, { first: 0.07 });

// ── H.16: one take ──
const APPLE = [800, 404, 232];
const LAMP16 = [250, -120];
const peelOf = (t, s) => { const run = s2(lin(s.a + 0.42, s.a + 1, t)); return { share: run * mix(0.3, 0.66, lin(s.a, s.b + 0.4, t)), turns: 5 * run, code: 41 + (t - s.a), lamp: LAMP16, sway: 0.05 * Math.sin((t - s.a) * 2.1) }; };
const wall16 = (c) => backdrop(c, 'one take', around(420, 160, 1750, 1250, 0.9), [[0, '#090d34'], [0.3, '#1c1a56'], [0.6, '#5a3670'], [0.84, '#b56c5c'], [1, '#f2b06c']], {});
const take = {
  id: 'H.16',
  draw(ctx, t, s, { fruit = true } = {}) {
    wall16(ctx);
    // the shelf behind, out of focus
    form(ctx, plank(-90, 250, 640, 14), rgba('#2a1f5c', 0.5));
    for (const [x, w, h] of [[60, 90, 150], [190, 130, 96], [360, 74, 180]]) form(ctx, plank(x, 250 - h, w, h, 16), rgba('#2a1f5c', 0.4));
    type(ctx, 'ONE TAKE', 112, 846, { size: 176, color: '#fff0d2', a: lin(s.a + 0.05, s.a + 0.3, t) });
    through(ctx, { x: 960, y: 540, s: 1 + 0.02 * lin(s.a, s.b, t) }, (c) => applePeel(c, ...APPLE, { ...peelOf(t, s), fruit }));
  },
};
const DOCK = 0.74; // share of the way at which the round thing lies in his hand
/** H.15 to H.16: the look follows the battery along the worktop. It turns its round end to us, and that is the apple in his hand */
alone.out = (next) => settled({ k: 'fn', lead: 0.2, dur: 1, fn(ctx, u, before, after, t, s) {
  const go = s2(u);
  const jar = 380;
  const left = (W + jar) * go;
  ctx.save();
  ctx.translate(-left, 0);
  alone.draw(ctx, t, s, { big: false });
  ctx.restore();
  ctx.save();
  ctx.translate(W + jar - left, 0);
  ctx.beginPath();
  ctx.rect(-10, -90, 2100, 1260);
  ctx.clip();
  take.draw(ctx, t, next.s, { fruit: u >= DOCK });
  ctx.restore();
  // something dark stands right in front of the lens
  form(ctx, plank(W - left - 6, -90, jar + 12, 1260, 0), '#070a28', sh(W - left, 0, W - left + 120, 0, '#6a4270', 0.8));
  const { at: from, w } = batteryAt(t, s, plane(1)).big;
  const x0 = 960 + (from[0] - 960 - 10 * (t - s.a)) * 1.01;
  const target = [APPLE[0] + W + jar - left, APPLE[1]];
  const dock = s2(lin(0.1, DOCK, u));
  const [x, y] = [mix(x0, target[0], dock), mix(540 + (from[1] - 540) * 1.01, target[1], dock) - 90 * Math.sin(Math.PI * dock)];
  const spin = s2(lin(0, 0.4, u));
  if (u < DOCK) {
    const r = mix(0.105 * w, APPLE[2], dock);
    const light = between(GOLD, APPLE_SKIN, lin(0.3, 0.8, dock));
    const lamp = [mix(LAMP15[0], LAMP16[0] + W + jar - left, dock), mix(LAMP15[1], LAMP16[1], dock)];
    form(ctx, oval([x - 6, y + 0.12 * w], 0.58 * w * (1 - 0.5 * spin), 0.06 * w), rgba('#050822', 0.6 * (1 - lin(0, 0.3, dock))));
    if (spin < 0.5) battery(ctx, x, y, w * 1.01 * mix(1, 0.4, spin * 2), { angle: 0.06, turn: (t - s.a) * 2.6, lamp });
    if (spin > 0.15) {
      const long = mix(w * 0.5, r, clamp((spin - 0.15) / 0.6));
      part(ctx, morph(resample(plank(x - long, y - r, 2 * long, 2 * r, 6), 120), appleShape(r).map(([px, py]) => [x + px, y + py]), clamp((spin - 0.15) / 0.5)), light, lamp, { edge: 0.05, wrap: 0.4 });
    }
  }
} });

// ── H.17: the meal ──
const TABLE = [960, 520, 402];
const LAMP17 = [380, -200];
const EGGWHITE = matter('#f6ecd2', '#ffffff', '#c4aecb', '#ffffff');
const meal = (c, r) => { // in units of the plate: r = 100
  const lamp = [-150, -190];
  const k = r / 100;
  const white = (x, y, size, angle) => part(c, even([[-34, 0], [-26, -22], [-4, -26], [18, -30], [32, -12], [30, 10], [14, 24], [-10, 22], [-26, 20]].map(([px, py]) => [(x + (px * Math.cos(angle) - py * Math.sin(angle)) * size) * k, (y + (px * Math.sin(angle) + py * Math.cos(angle)) * size) * k]), 70), EGGWHITE, [lamp[0] * k, lamp[1] * k], { edge: 0.06 });
  const at = [lamp[0] * k, lamp[1] * k];
  for (const [x, y, a] of [[-44, 22, 0.4], [-30, 44, 1.2], [40, -34, 2.2], [48, 6, 0.8], [6, 54, 1.9]]) part(c, even([[-15, 0, 1], [0, -6], [15, 0, 1], [0, 6]].map(([px, py]) => [(x + px * Math.cos(a) - py * Math.sin(a)) * k, (y + px * Math.sin(a) + py * Math.cos(a)) * k]), 30), matter('#4f9a7e', '#d9f2b4', '#1f4a5c', '#f6ffe0'), at, { edge: 0.1 });
  white(-20, -14, 1.05, 0.2);
  part(c, oval([-20 * k, -16 * k], 12.5 * k), matter('#efb93a', '#fff0a0', '#a86428', '#fffbe0'), at, { edge: 0.08 });
  white(24, 20, 0.95, 2.4);
  part(c, oval([22 * k, 18 * k], 11.5 * k), matter('#efb93a', '#fff0a0', '#a86428', '#fffbe0'), at, { edge: 0.08 });
  for (const [kind, x, y, w, a] of [['tomato', 30, -36, 27, 0.4], ['tomato', -52, 8, 23, 1.6], ['mushroom', -28, 40, 30, 0.5], ['mushroom', 8, -48, 26, -0.4], ['mushroom', 54, -8, 24, 1.1]]) food(c, kind, x * k, y * k, w * k, { angle: a, lamp: at, shadow: 0.05 });
  for (let i = 0; i < 15; i++) { const [a, d] = [i * 2.4, 14 + 38 * Math.sqrt(i / 15)]; form(c, oval([Math.cos(a) * d * k, Math.sin(a) * d * k], 1.5 * k, 0.9 * k, a), '#2f7a62'); }
};
const table17 = (c) => backdrop(c, 'meal', around(560, 160, 1650, 1300, 0.9), [[0, '#0c1040'], [0.35, '#2a1f5c'], [0.7, '#7a4664'], [1, '#e09a60']], {});
const ringOf = ([x, y, r], ry = r, inner = 0.76) => [...oval([x, y], r, ry, 0, 90), [x + r, y], [x + r * inner, y], ...oval([x, y], r * inner, ry * inner, 0, 90).reverse()];
/** The plate from above with the meal on it. flat = how round it still looks to us, light = what it is made of, full 0..1 = how much lies on it */
const dished = (c, [x, y, r], { flat = 1, light = CHINA, full = 1, lamp = LAMP17 } = {}) => {
  const grow = r / TABLE[2];
  c.save();
  c.translate(x, y);
  c.scale(grow, grow * flat);
  const [R, at] = [TABLE[2], [(lamp[0] - x) / grow, (lamp[1] - y) / grow]];
  form(c, oval([34, 44], R * 1.02), rgba('#0a0b30', 0.7 * full));
  if (full > 0.02) {
    part(c, oval([0, 0], R * mix(0.9, 0.8, full)), CHINA, [-at[0], -at[1]], { edge: 0.02, wrap: 0.16, dark: 0.4 });
    meal(c, R * 0.94 * mix(0.4, 1, full));
  }
  part(c, ringOf([0, 0, R], R, mix(0.86, 0.76, full)), light, at, { edge: 0.02, wrap: 0.36 });
  c.restore();
};
const push17 = (t, s) => 1 + 0.04 * lin(s.a, s.b, t);
/** His hand sets the plate down and lets go */
const letsGo = (c, t, s, shade = 0.4) => {
  const [x, y, r] = TABLE;
  const meal1 = s.w('meal');
  const go = s2(lin(meal1 - 0.05, meal1 + 0.75, t));
  const [hx, hy] = [x + r + 150 + 520 * go, y + 96 - 120 * go];
  if (shade) handShade(c, hx + 26, hy + 40, 1.5, { pose: go > 0.2 ? 'rest' : 'hook', angle: Math.PI + 0.2, mirror: false, arm: 700, alpha: shade });
  handT(c, hx, hy, 1.5, { who: SHELL.flame, pose: blendTop('hook', 'open', s2(lin(meal1 - 0.1, meal1 + 0.25, t))), angle: Math.PI + 0.2, lamp: LAMP17, arm: 800, armR: [33, 62] });
};
const served = {
  id: 'H.17',
  draw(ctx, t, s, { plate = true } = {}) {
    const [x, y, r] = TABLE;
    const push = push17(t, s);
    through(ctx, { x, y: 540 - (540 - y) / push, s: push }, (c) => {
      table17(c);
      for (let i = 0; i < 6; i++) form(c, plank(-90, 60 + i * 190, 2100, 4), rgba('#150f3e', 0.4));
      if (plate) dished(c, TABLE);
      forkTop(c, x - r - 130, y + 10, 480, -Math.PI / 2, GOLD, LAMP17);
      letsGo(c, t, s);
      for (const [dx, h, k] of [[-120, 420, 0], [30, 520, 1.7], [140, 380, 3.1]]) curl(c, x + dx, y + 90, h, t + k, { strength: 0.42 * lin(s.a, s.a + 0.6, t), wide: 0.13, colour: '#fff3dc' });
    });
  },
  // the round middle of the plate opens and is the clip
  out: settled({ k: 'fn', lead: 0.5, dur: 0.95, fn(ctx, u, before, after, t, s) {
    before(ctx);
    const push = push17(t, s);
    const middle = 540 + (540 - TABLE[1]) * (1 - push);
    const go = u ** 2 * (3 - 2 * u);
    const r = Math.exp(mix(Math.log(TABLE[2] * 0.76 * push), Math.log(1130), go));
    const y = mix(middle, 540, go);
    part(ctx, ringOf([960, y, r / 0.76]), CHINA, [960 + (LAMP17[0] - 960) * push, middle + (LAMP17[1] - TABLE[1]) * push], { edge: 0.02, wrap: 0.36 });
    ctx.save();
    ctx.globalAlpha *= clamp(u * 9);
    ctx.beginPath();
    ctx.arc(960, y, r, 0, 7);
    ctx.clip();
    const size = Math.max(0.62, Math.min(r + 6, 540) / 540) + Math.abs(y - 540) / 540; // always larger than the opening: no edge of the clip shows in the plate
    ctx.translate(960, y);
    ctx.scale(size, size);
    ctx.translate(-960, -540);
    after(ctx);
    ctx.restore();
  } }, { last: 0 }),
};
/** H.16 to H.17: down along the band. Its last coil opens out and is the edge of the plate */
take.out = (next) => settled({ k: 'fn', lead: 0.35, dur: 1.2, fn(ctx, u, before, after, t, s) {
  const go = s2(u);
  const gap = 150;
  const up = (H + gap) * go;
  ctx.save();
  ctx.translate(0, H + gap - up);
  served.draw(ctx, t, next.s, { plate: u >= 1 });
  form(ctx, plank(-90, -gap - 4, 2100, gap + 4), '#070a28', sh(0, -2, 0, -60, '#7a4664', 0.8));
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.rect(-90, -90, 2100, H + 90 - up + 2);
  ctx.clip();
  ctx.translate(0, -up);
  take.draw(ctx, t, s);
  ctx.restore();
  const band = bandOf({ x: APPLE[0], y: APPLE[1], r: APPLE[2], share: peelOf(t, s).share });
  const turns = 3;
  const [bx, by] = band.turn(2 * Math.PI * turns);
  const open = s2(lin(0.1, 0.9, u));
  const low = [bx + band.wide, by - up + 40];
  const push = push17(t, next.s);
  const goal = [960, 540 + (TABLE[1] - (540 - (540 - TABLE[1]) / push)) * push + H + gap - up];
  const r = Math.exp(mix(Math.log(band.wide * 1.02), Math.log(TABLE[2] * push), open));
  const at = [mix(low[0], goal[0], open), mix(low[1], goal[1], s2(lin(0, 0.8, u)))];
  const lies = [960 + (LAMP17[0] - 960) * push, goal[1] + (LAMP17[1] - TABLE[1]) * push];
  if (u > 0.04) dished(ctx, [...at, r], { flat: mix(0.3, 1, open), light: between(APPLE_SKIN, CHINA, s2(lin(0.3, 0.85, u))), full: s2(lin(0.28, 0.8, u)), lamp: lies });
  if (u > 0.5) { // the hand that carries it lies on its edge
    ctx.save();
    ctx.translate(0, H + gap - up);
    ctx.beginPath();
    ctx.rect(-90, 0, 2100, 1300);
    ctx.clip();
    through(ctx, { x: 960, y: 540 - (540 - TABLE[1]) / push, s: push }, (c) => letsGo(c, t, next.s, 0));
    ctx.restore();
  }
} });

export default [mixture, alone, take, served];
