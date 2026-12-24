// Three pictures and the two ways between them. Every picture has its own place, its own point of view and one light.
import {
  art, at, blob, castShadow, CITIES, circlePts, clamp, flatLook, form, H, halo, layer, lin, mix, mixHex, orb, osc, P, personF, plate, memo, q4, rgba, s2, scaled, sh, soft, spoken, stage, type, W, words, worldDots, xo, zoomTo,
} from '../../index.mjs';

// ── 1 · a hall at night: the lantern is the only light, and it throws everything we see ──
/** What the owner holds up. Things in people's hands are drawn by the film: origin in the hand, 1000 units = body height. */
function lantern(c, t) {
  const flame = 1 + osc(t, 0.05, 0, 2.6) + osc(t, 0.03, 2, 5.8);
  halo(c, 0, 70, 390, P.amber, 0.78 * flame);
  c.strokeStyle = '#4a2f38';
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(-27, 40);
  c.bezierCurveTo(-34, -13, 34, -13, 27, 40);
  c.stroke();
  form(c, (q) => q.ellipse(0, 71, 30, 34, 0, 0, 7), P.g1, sh(0, 108, 0, 58, P.amber, 0.85));
  form(c, [[-13, 22], [13, 22], [35, 44], [-35, 44]], '#2c1c2e', sh(0, 48, 0, 26, P.amber, 0.7));
  form(c, [[-27, 98], [27, 98], [37, 117], [-37, 117]], '#2c1c2e', sh(0, 94, 0, 112, P.amber, 0.7));
  halo(c, 0, 74, 50 * flame, P.g0, 0.95, { grain: 0 });
}

const HALL = stage({ x: 0.6, h: 1.25, d: 8.6, yh: 610 });
const WALL_Z = 6.4;
const OWNER = { x: -0.75, z: 0, h: 1.75 };
const FEET = HALL.pt(OWNER.x, 0, OWNER.z);
const TALL = OWNER.h * HALL.k(OWNER.z); // px
const GLASS = [FEET[0] + 0.242 * TALL, FEET[1] - 0.836 * TALL]; // middle of the lantern in personF({ arms: 'hold', raise: 1 })
const FLOOR_LINE = HALL.Y(0, WALL_Z);

const hallWall = () => memo('hall wall', () => plate(W + 200, FLOOR_LINE + 100, (x, y) => {
  const away = Math.hypot(x - 100 - GLASS[0], (y - 100 - GLASS[1]) * 1.15);
  return 0.06 + 0.9 * Math.exp(-((away / 640) ** 1.5));
}, [[0, P.ink], [0.3, P.night], [0.55, '#2b2560'], [0.78, '#7b4a3c'], [1, '#e79a4c']], { grain: 0.3 }));

const hallFloor = () => memo('hall floor', () => plate(W + 200, H + 100 - FLOOR_LINE, (x, y) => {
  const depth = (HALL.h * HALL.f) / Math.max(1, y + FLOOR_LINE - HALL.yh); // metres from the lens
  const across = (x - 100 - W / 2) / (HALL.f / depth) + HALL.x;
  const away = Math.hypot(across - OWNER.x - 0.4, depth - HALL.d - OWNER.z);
  return 0.05 + 0.92 * Math.exp(-((away / 2.5) ** 1.4));
}, [[0, P.ink], [0.35, '#1a1a4c'], [0.65, '#6d4336'], [1, P.amber]], { grain: 0.3, seed: 2 }));

function hall(ctx, t, s) {
  const share = lin(s.a, s.b, t);
  const cam = { x: mix(-24, 24, share), y: 0, z: mix(1, 1.09, s2(share)) };
  layer(ctx, cam, 0.7, (c) => {
    c.drawImage(hallWall(), -100, -100);
    // The words are painted on the wall, so the lantern lights them too
    const paint = mixHex('#ffd9a0', P.cream, 0.4);
    words(c, t, spoken(s.T, 'one', undefined, s.a), 850, 262, { size: 270, color: paint, dur: 0.5 });
    words(c, t, spoken(s.T, 'light', undefined, s.a, { 0: 'LIGHT' }), 850, 500, { size: 270, color: paint, dur: 0.5 });
  });
  layer(ctx, cam, 1, (c) => {
    c.drawImage(hallFloor(), -100, FLOOR_LINE);
    castShadow(c, HALL, OWNER.x, OWNER.z, {
      tip: [FEET[0] - 470, 1030], light: [OWNER.x + 0.42, 1.5, 1], col: '#120f33',
      fig: (q) => personF(q, 0, 0, 1000, { t, look: flatLook('#120f33'), arms: 'reach', raise: 0.7 }),
    });
    personF(c, ...FEET, TALL, { t, arms: 'hold', thing: lantern, raise: 1, l: 0.1, r: 1, turn: 0.35, nod: 0.2 });
  });
  // A pillar right in front of the lens gives the picture its depth
  layer(ctx, cam, 1.7, (c) => c.drawImage(soft('pillar', 460, 1300, (q) => {
    form(q, [[0, 0], [330, 0], [330, 1300], [0, 1300]], '#05071a', sh(330, 0, 250, 0, '#8a5230', 0.9));
  }, 16), 1610, -110, 460, 1300));
}

// ── 2 · a house front: ten windows, and the number is what you see ──
const PANE = { w: 214, h: 262 };
const WINDOWS = Array.from({ length: 10 }, (_, i) => ({ x: 176 + (i % 5) * 392, y: i < 5 ? 96 : 652 }));
const DARK = [3, 5, 9]; // these three go out
const ENTRY = 6; // through this window we come in
const middle = ({ x, y }) => [x + PANE.w / 2, y + PANE.h / 2];

const front = () => memo('house front', () => plate(W + 200, H + 200, (x, y) => {
  const nearest = Math.min(...WINDOWS.map((pane) => Math.hypot(x - 100 - pane.x - PANE.w / 2, y - 100 - pane.y - PANE.h / 2)));
  return 0.1 + 0.62 * Math.exp(-((nearest / 230) ** 2)) + 0.12 * (1 - y / H);
}, [[0, P.ink], [0.35, P.navy], [0.7, P.ultra], [1, P.sky]], { grain: 0.32, seed: 5 }));

const litPane = (size = 1) => art(`lit pane ${size}`, PANE.w, PANE.h, (c) => {
  form(c, [[0, 0], [PANE.w, 0], [PANE.w, PANE.h], [0, PANE.h]], P.g1, sh(0, PANE.h * 1.1, 0, -20, P.amber, 0.95), orb(PANE.w / 2, 70, 120, P.g0, 0.9));
}, size);

function pane(ctx, t, i, on) {
  const { x, y } = WINDOWS[i];
  const [cx, cy] = middle(WINDOWS[i]);
  halo(ctx, cx, cy, 300, P.amber, 0.42 * on);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, PANE.w, PANE.h);
  ctx.clip();
  form(ctx, [[x, y], [x + PANE.w, y], [x + PANE.w, y + PANE.h], [x, y + PANE.h]], '#0a1033', sh(x, y, x + 160, y + 200, '#20327c', 0.8));
  ctx.save();
  ctx.globalAlpha *= on;
  ctx.drawImage(litPane(2), x, y, PANE.w, PANE.h);
  ctx.restore();
  if (i % 3 !== 1 && on > 0.5) { // somebody is at home
    personF(ctx, cx + (i % 2 ? 34 : -30), y + PANE.h + 150, 372, { t: t + i, look: flatLook('#4b2438'), hair: ['short', 'bun', 'bob', 'curl'][i % 4], turn: 0.7 * osc(t, 1, i) });
  }
  ctx.restore();
  // frame and sill
  ctx.fillStyle = '#0a0f33';
  ctx.fillRect(cx - 5, y, 10, PANE.h);
  ctx.fillRect(x, y + 84, PANE.w, 9);
  form(ctx, [[x - 20, y + PANE.h], [x + PANE.w + 20, y + PANE.h], [x + PANE.w + 20, y + PANE.h + 18], [x - 20, y + PANE.h + 18]], mixHex('#2a3f92', '#f0b46a', on), sh(x, y + PANE.h + 22, x, y + PANE.h, '#0a1136', 0.8));
}

function house(ctx, t, s) {
  const told = s.w('seven');
  const share = lin(s.a, s.b, t);
  layer(ctx, { x: mix(-14, 14, share), y: mix(12, -8, share), z: mix(1, 1.05, s2(share)) }, 1, (c) => {
    c.drawImage(front(), -100, -100);
    const out = DARK.map((_, k) => told - 0.45 + k * 0.24);
    WINDOWS.forEach((_, i) => pane(c, t, i, 1 - at(t, out[DARK.indexOf(i)] ?? Infinity, 0.22, s2)));
    type(c, 'OF 10', 600, 588, { size: 250, color: P.cream });
    // The number rolls like a counter. A digit that switches in one frame would be a jump.
    c.beginPath();
    c.rect(0, 392, 590, 206);
    c.clip();
    const rolled = out.reduce((sum, moment) => sum + at(t, moment, 0.22, s2), 0);
    [10, 9, 8, 7].forEach((number, k) => type(c, String(number), 560, 588 + (k - rolled) * 230, { size: 250, align: 'right', color: P.g2 }));
  });
}

// ── 3 · the map: every window we saw is one of these lights ──
const ON_MAP = ([lon, lat]) => [W / 2 + (lon - 12) * 5.6, 420 - (lat - 22) * 6.6];
const LONDON = [-0.1, 51.5];
const land = () => art('land', W, H, (c) => {
  for (const { lon, lat } of worldDots()) {
    const [x, y] = ON_MAP([lon, lat]);
    c.fillStyle = mixHex(P.ultra, P.sky, clamp((lat + 40) / 120));
    c.beginPath();
    c.arc(x, y, 3.4, 0, 7);
    c.fill();
  }
}, 2);
const sea = () => memo('sea', () => plate(W, H, (x, y) => 0.12 + 0.6 * Math.exp(-((Math.hypot(x - 900, (y - 420) * 1.4) / 900) ** 2)), [[0, P.ink], [0.5, P.night], [1, P.navy]], { grain: 0.3, seed: 9 }));

function map(ctx, t, s) {
  ctx.drawImage(sea(), 0, 0, W, H);
  const share = lin(s.a - 0.7, s.a + 1.9, t); // it is already on its way while the house shrinks into it
  const home = ON_MAP(LONDON);
  const cam = zoomTo({ s: 3.4, x: W / 2 - 3.4 * home[0], y: H / 2 - 3.4 * home[1] }, { s: 1, x: 0, y: 0 }, q4(share));
  scaled(ctx, cam.x, cam.y, cam.s, (c) => {
    c.drawImage(land(), 0, 0, W, H);
    CITIES.forEach((city) => {
      const [x, y] = ON_MAP(city);
      const away = Math.hypot(x - home[0], y - home[1]);
      const on = at(t, s.a + 0.5 + away / 620, 0.5);
      halo(c, x, y, 46 * on, P.amber, 0.9);
      form(c, circlePts(x, y, 5.5 * on, 24), P.g0);
    });
  });
  words(ctx, t, spoken(s.T, 'one light turns into the next', undefined, s.a), 110, 862, { size: 104, tint: (i) => (i < 2 ? P.g2 : P.cream) });
}

// ── the ways between them ──
/** Into the lantern, out of a window: both fill the picture with the same warm light when they change places. */
const throughTheLight = {
  k: 'fn', lead: 0.55, dur: 1.4,
  fn(ctx, u, before, after) {
    const [cx, cy] = middle(WINDOWS[ENTRY]);
    const dive = (from, size, share, draw) => {
      const here = zoomTo({ s: 1, x: 0, y: 0 }, { s: size, x: W / 2 - size * from[0], y: H / 2 - size * from[1] }, share);
      scaled(ctx, here.x, here.y, here.s, draw);
    };
    if (u < 0.5) dive(GLASS, 60, (u / 0.5) ** 2.2, before);
    else dive([cx + 54, cy - 60], 24, (1 - (u - 0.5) / 0.5) ** 2.2, after);
    const warm = s2(lin(0.36, 0.5, u)) * (1 - s2(lin(0.5, 0.64, u)));
    form(ctx, [[0, 0], [W, 0], [W, H], [0, H]], rgba(P.g1, warm));
  },
};

/** The house shrinks to one light on the map. */
const toOneLight = {
  k: 'fn', lead: 0.7, dur: 1.3,
  fn(ctx, u, before, after) {
    after(ctx);
    const share = q4(u);
    const size = Math.exp(mix(0, Math.log(0.008), share));
    const round = 540 * s2(lin(0.1, 0.8, u));
    halo(ctx, W / 2, H / 2, 900 * size + 60, P.amber, lin(0, 0.3, u) * (1 - lin(0.8, 1, u)));
    ctx.save();
    ctx.globalAlpha *= 1 - lin(0.86, 1, u);
    scaled(ctx, W / 2 - (W / 2) * size, H / 2 - (H / 2) * size, size, (c) => {
      c.beginPath();
      c.roundRect(-40 * (1 - share), -40 * (1 - share), W + 80 * (1 - share), H + 80 * (1 - share), round);
      c.clip();
      before(c);
      form(c, [[-40, -40], [W + 40, -40], [W + 40, H + 40], [-40, H + 40]], rgba(P.g1, 0.95 * xo(lin(0.45, 0.8, u))));
    });
    ctx.restore();
  },
};

export default () => [
  { id: 'E.1', draw: hall, out: throughTheLight },
  { id: 'E.2', draw: house, out: toOneLight },
  { id: 'E.3', draw: map },
];
