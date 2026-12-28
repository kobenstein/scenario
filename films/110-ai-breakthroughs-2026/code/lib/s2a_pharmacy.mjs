// Place 20, row 2.06: a pharmacy at night. A wall of drawers up to the ceiling, all of them empty, and one golden die that comes rolling over the counter.
import {
  art, clamp, dress, form, H, halo, kf, lin, memo, mix, orb, osc, personS, plate, prng, q4, rrPts, s2, scaled, sh, W, xo,
} from '../../../../bausatz/index.mjs';
import { WHO } from './look.mjs';
import { ALL, arm, box, contact, litPlate, sheet } from './s2a_parts.mjs';
import { die, height, roll, times, turn } from './s2a_die.mjs';
import { DOOR, doorHole, doorway, guard, drawer } from './s2a_dish.mjs';

const CELL = [160, 112];
const GRID = [-40, -34];
/** The counter: its left end, the upper edge of its front, the floor. The strip along the edge is a brass-cream rule, as in old shops */
export const COUNTER = { x: 640, y: 800, rule: 28, floor: 1016 };
const LAMP = [905, 250];

const PHARMACIST = { look: dress(['#a9bcae', '#fff3d2', '#4e6a68'], 'deep', { hair: '#cfcbd4', jaw: 0.94 }), hair: 'short' };

const shelf = () => memo('2a shelf', () => art('2a shelf wall', W + 80, 930, (c) => {
  for (let row = 0; row < 9; row++) for (let column = 0; column < 13; column++) c.drawImage(drawer(row * 3 + column * 7), GRID[0] + 40 + column * CELL[0], GRID[1] + 34 + row * CELL[1], ...CELL);
}));
/** Night over everything the lamp does not reach */
const night = () => memo('2a pharmacy light', () => plate(W + 80, 930, (x, y) => {
  const away = Math.hypot(x - 40 - LAMP[0], (y - 34 - LAMP[1] - 90) * 1.05);
  return 0.04 + 0.96 * Math.exp(-((away / 620) ** 1.5));
}, [[0, '#030c14', 0.95], [0.25, '#04121a', 0.8], [0.6, '#0a2224', 0.38], [0.85, '#a5743c', 0.16], [1, '#ffd08a', 0.34]], { grain: 0.4, seed: 51 }));
const floorLight = () => litPlate('pharmacy floor', W + 120, 200, [620, 60], 560, [[0, '#040b12'], [0.4, '#122a2c'], [0.8, '#5c5a3c'], [1, '#c99a5a']], { flat: 0.3, low: 0.05, high: 0.9, seed: 52 });

/** The three drawers he tries: cell, and where he stands on the ladder */
const TRIES = [{ cell: [8, 1], x: 1400 }, { cell: [6, 2], x: 1080 }, { cell: [9, 2], x: 1560 }];
const FEET = 640;
const TALL = 400;

function emptyDrawer(c, w = 230, h = 150) {
  const [base, lit, dark] = ['#33665a', '#ffdca0', '#0a2226'];
  form(c, box(-w / 2, 0, w, h), base, sh(-w / 2 - 10, 0, w * 0.1, h * 0.3, lit, 0.65), sh(0, h + 10, 0, h * 0.45, dark, 0.7));
  form(c, box(-w / 2 + 10, 0, w - 20, 26), '#071a1e');
  form(c, box(-w / 2, 0, w, 11), '#5a8c78', sh(-w / 2, 0, w / 2, 0, lit, 0.7));
  form(c, rrPts(-44, 48, 88, 34, 4), '#c39a4e', sh(0, 46, 0, 76, '#ffe3a0', 0.8));
  form(c, (q) => q.arc(0, 108, 13, 0, 7), '#b98a3c', orb(-4, 103, 12, '#fff0bb', 0.95));
}
const dust = memo('2a dust', () => {
  const random = prng(66);
  return Array.from({ length: 9 }, () => [random(), random(), random()]);
});

function ladder(ctx, x, lean = 0) {
  const wood = ['#6b4a30', '#ffcf8a', '#1c1416'];
  for (const side of [-1, 1]) {
    const px = x + side * 62;
    form(ctx, [[px - 9 + lean, -60], [px + 9 + lean, -60], [px + 11, 800], [px - 11, 800]], wood[0], sh(px - 12, 0, px + 4, 0, wood[1], 0.7), sh(px + 14, 0, px, 0, wood[2], 0.7));
  }
  for (let y = 10; y < 790; y += 70) form(ctx, box(x - 62 + lean * (1 - y / 800), y, 124, 13), wood[0], sh(0, y - 2, 0, y + 11, wood[1], 0.8));
}

export function pharmacy(ctx, t, s) {
  const [antibiotic, stops, you, yes, one] = [s.w('antibiotic'), s.w('stops working') + 0.24, s.w("you'd probably") - 0.42, s.w('say yes'), s.w('one of them')];
  const beats = [antibiotic, stops, you];
  const push = q4(lin(yes - 0.95, yes + 0.05, t));
  const share = lin(s.a, s.b, t);
  const k = mix(1 + 0.02 * share, 2.02 + 0.05 * lin(yes, s.b, t), push);
  const [fx, fy] = [mix(mix(960, 1010, share), 790, push), mix(540, 742, push)];
  const [px, py] = [960, mix(540, 640, push)];
  form(ctx, ALL, '#030c14');
  scaled(ctx, px - fx * k, py - fy * k, k, (c) => {
    c.drawImage(shelf(), GRID[0], GRID[1]);
    c.drawImage(night(), GRID[0], GRID[1]);

    // the holes that are left where he has pulled one out
    const glow = 0.6 + 0.02 * osc(t, 1, 3, 4);
    TRIES.forEach(({ cell: [column, row] }, i) => {
      const out = lin(beats[i] - 0.34, beats[i] - 0.26, t);
      if (out <= 0) return;
      c.save();
      c.globalAlpha *= out;
      form(c, box(GRID[0] + column * 160 + 5, GRID[1] + row * 112 + 5, 150, 102), '#02070c', sh(0, GRID[1] + row * 112 + 112, 0, GRID[1] + row * 112 + 66, '#1d3f3c', 0.7));
      c.restore();
    });

    // the lamp
    halo(c, LAMP[0], LAMP[1] + 40, 560, '#ffb765', 0.44 * (glow / 0.6), { grain: 0 });

    // he rolls along the shelves on his ladder: pulls one out, turns it over, nothing
    const at = kf(t, [[s.a, TRIES[0].x], [beats[0] + 0.42, TRIES[0].x], [beats[1] - 0.28, TRIES[1].x, s2], [beats[1] + 0.42, TRIES[1].x], [beats[2] - 0.28, TRIES[2].x, s2]]);
    const speed = clamp((kf(t + 0.05, [[beats[0] + 0.42, 0], [beats[0] + 0.55, 1, s2], [beats[1] - 0.28, 0, s2]]) - kf(t + 0.05, [[beats[1] + 0.42, 0], [beats[1] + 0.6, 1, s2], [beats[2] - 0.28, 0, s2]])), -1, 1);
    ladder(c, at, 10 * speed);
    const now = t < beats[1] - 0.4 ? 0 : t < beats[2] - 0.4 ? 1 : 2;
    const beat = beats[now];
    const flip = now !== 1;
    const reach = s2(lin(beat - 0.55, beat - 0.3, t));
    const holds = t > beat - 0.32 && t < beat + 0.44;
    const tipped = xo(lin(beat - 0.06, beat + 0.3, t)) * Math.PI * 0.94;
    personS(c, at, FEET, TALL, {
      t, flip, ...PHARMACIST, arms: 'carry', hold: Math.max(0.12, reach * (1 - s2(lin(beat + 0.5, beat + 0.75, t)))), tip: tipped, nod: -0.25 - 0.3 * lin(beat + 0.05, beat + 0.3, t), l: 0.25, r: flip ? 1 : 0.7, shade: 0.55,
      load: holds ? (q, lx, ly, lw) => {
        q.save();
        q.translate(lx, ly);
        emptyDrawer(q, lw * 1.25, 160);
        q.restore();
      } : null,
    });
    // dust is all that falls out
    TRIES.forEach((_, i) => {
      const gone = t - beats[i] - 0.16;
      const side = i === 1 ? 1 : -1;
      if (gone < 0 || gone > 1.4) return;
      for (const [a, b, r] of dust) {
        const y = 440 + 60 * a + 150 * gone * (0.6 + b) + 60 * gone * gone;
        if (y < 790) form(c, (q) => q.arc(TRIES[i].x + side * (84 + 52 * (a - 0.5)) + 9 * Math.sin(gone * 4 + r * 7), y, 1.6 + 2.2 * r, 0, 7), `rgba(255,224,170,${0.75 * (1 - gone / 1.4)})`);
      }
      // and the drawer itself, thrown over his shoulder
      const thrown = t - beats[i] - 0.44;
      if (thrown > 0 && thrown < 0.75) {
        const y = 420 + 60 - 260 * thrown + 1500 * thrown * thrown;
        if (y < 860) scaled(c, TRIES[i].x + side * (80 + 150 * thrown), y, 0.4, (q) => emptyDrawer(q, 258, 160), Math.PI * 0.94 * side * -1 + side * 3 * thrown);
      }
    });

    // the lamp's shade in front of the shelves
    form(c, box(LAMP[0] - 2.5, -60, 5, LAMP[1]), '#0a0d14');
    form(c, (q) => {
      q.moveTo(LAMP[0] - 128, LAMP[1] + 22);
      q.bezierCurveTo(LAMP[0] - 112, LAMP[1] - 46, LAMP[0] - 50, LAMP[1] - 66, LAMP[0], LAMP[1] - 66);
      q.bezierCurveTo(LAMP[0] + 50, LAMP[1] - 66, LAMP[0] + 112, LAMP[1] - 46, LAMP[0] + 128, LAMP[1] + 22);
    }, '#1c5a4c', sh(LAMP[0] - 140, 0, LAMP[0] - 20, 0, '#9fe0b4', 0.5), sh(LAMP[0] + 140, 0, LAMP[0] + 20, 0, '#04161a', 0.85));
    form(c, (q) => q.ellipse(LAMP[0], LAMP[1] + 22, 126, 15, 0, 0, 7), '#ffe2ae', orb(LAMP[0], LAMP[1] + 22, 90, '#fffbe6', 0.95));

    // floor and counter
    form(c, box(-60, COUNTER.floor - 50, W + 120, 240), '#04101a', (q) => q.drawImage(floorLight(), -60, COUNTER.floor - 50));
    const { x, y, rule, floor } = COUNTER;
    form(c, [[x + 26, y - 26], [W + 120, y - 26], [W + 120, y], [x, y]], '#7b4d31', sh(LAMP[0], y - 40, LAMP[0] + 760, y, '#ffd08a', 0.85), sh(W + 40, 0, 1300, 0, '#1c1418', 0.8));
    form(c, box(x, y + rule, W, floor - y - rule), '#2a1c20', sh(x - 20, 0, x + 420, 0, '#a86f42', 0.6), sh(0, floor + 10, 0, y + 90, '#0a0a12', 0.85));
    for (let i = 0; i < 6; i++) form(c, rrPts(x + 36 + i * 214, y + 54, 178, 132, 5), '#2f2024', sh(0, y + 50, 0, y + 78, '#0a0a12', 0.8), sh(x + 30 + i * 214, 0, x + 110 + i * 214, 0, '#8a5a38', mix(0.5, 0.12, i / 5)));
    ruler(c, x, y, W, rule);

    // you, small in front of all this
    const { look, hair } = WHO.you;
    contact(c, 520, 1040, 130, '#02060c', 0.85, 0.2);
    form(c, [[470, 1036], [560, 1036], [330, H + 60], [150, H + 60]], '#050d14');
    const ask = s2(lin(yes - 0.35, yes + 0.12, t));
    const caught = s2(lin(one + 0.2, one + 0.4, t));
    const palm = [mix(66, 226, ask), mix(-470, -548 + 16 * Math.sin(Math.PI * caught), ask)];
    const tall = 470;
    const [ox, oy] = [520, 1036];
    scaled(c, ox, oy, tall / 1000, (q) => arm(q, look, [14, -764], [mix(60, 168, ask), mix(-470, -520, ask)], { far: true, bend: 1, rim: 1, lit: 0.5 }));
    personS(c, ox, oy, tall, { t, look, hair, arms: 'none', nod: mix(0.42, -0.12, s2(lin(yes - 0.6, yes, t))) + 0.05 * osc(t), l: 0.15, r: 1, shade: 0.6 });

    // the golden one
    const u = 1 - (1 - lin(yes - 0.75, yes + 0.62, t)) ** 2.1;
    const r = 31;
    const stop = 672;
    const dx = mix(1700, stop, u);
    const hop = lin(one + 0.02, one + 0.36, t);
    const way = times(roll([-1, 0], (dx - stop) / (r * 1.2) + 1.4 * (1 - hop)), turn([0, 1, 0], 0.4));
    const [hx, hy] = [ox + (palm[0] / 1000) * tall + 4, oy + (palm[1] / 1000) * tall - 34];
    const [gx, gy] = [mix(dx, hx, hop), mix(y - 16 - r * height(way) * 1.2, hy, hop) - 90 * 4 * hop * (1 - hop) * 0.5];
    if (t > yes - 0.8) {
      halo(c, gx, gy, 110, '#f7c948', 0.5, { grain: 0.2 });
      if (hop < 0.5) contact(c, gx, y - 12, 42, '#1a0f12', 0.8 * (1 - 2 * hop), 0.2);
      die(c, gx, gy, r, { turn: way, up: 14, spikes: 1, kind: 'gold', numbers: 0, lamp: [0.45, 0.8, 0.4] });
    }
    scaled(c, ox, oy, tall / 1000, (q) => arm(q, look, [-10, -762], palm, { bend: 1, rim: 1, turn: mix(1.2, -0.12, ask), thumb: -1, lit: 1 }));
  });
}

/** The rule along the edge: cream, with a mark for every inch. The tape of 2.07 is made of the same stuff */
export function ruler(c, x, y, w, h) {
  form(c, box(x, y, w, h), '#d9cba6', sh(0, y - 4, 0, y + h * 0.6, '#fff6dc', 0.8), sh(W + 100, 0, 1200, 0, '#4a3b34', 0.8));
  c.save();
  c.strokeStyle = '#2b2a35';
  c.lineWidth = Math.max(1.4, h * 0.055);
  c.beginPath();
  for (let i = 1; i * 26 < w; i++) {
    const px = x + i * 26;
    c.moveTo(px, y);
    c.lineTo(px, y + h * (i % 6 ? 0.38 : 0.68));
  }
  c.stroke();
  c.restore();
}

/** Where the drawers of the club door lie on the screen, and where the same drawers hang in the shelf */
/** 2.05 → 2.06: he steps aside, the door of drawers goes up all the way, and we walk through it into the pharmacy */
export function intoTheShelf(ctx, u, { t, s, after }) {
  const share = q4(u);
  const up = s2(lin(0, 0.5, u));
  const aside = s2(lin(0, 0.72, u));
  const [x, top, w, h] = doorHole(t, s, up);
  const [whole, floor] = [DOOR.y, 822];
  const from = [x + w / 2, (whole + floor) / 2];
  const middle = [mix(from[0], 960, share), mix(from[1], 540, share)];
  const k = mix(1, 2.95, share);
  const place = (px, py) => [middle[0] + (px - from[0]) * k, middle[1] + (py - from[1]) * k];
  const street = sheet(1, (c) => doorway(c, t, s, { man: false, aside, up }));
  scaled(ctx, ...place(0, 0), k, (c) => c.drawImage(street, 0, 0));
  // behind the door the lamp dazzles for a moment
  const [a, b] = [place(x, top), place(x + w, top + h)];
  const reach = [middle[0] - Math.max(0, a[0]), Math.min(W, b[0]) - middle[0], (middle[1] - Math.max(0, place(0, whole)[1])) * (W / H), (Math.min(H, b[1]) - middle[1]) * (W / H)];
  const inside = Math.max(0.72, ...reach.map((far) => (far + 2 * share * (1 - share)) / 960)); // always just as large as the hole needs, and exactly 1 at the end
  form(ctx, box(a[0], a[1], b[0] - a[0], b[1] - a[1]), '#ffdf9c', (c) => {
    const [left, high] = [middle[0] - 960 * inside, middle[1] - 540 * inside];
    c.drawImage(sheet(0, after), left, high, W * inside, H * inside);
    c.globalAlpha *= 1 - s2(lin(0.05, 0.5, u));
    c.fillStyle = '#ffdf9c';
    c.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    sh(0, place(0, whole + 400)[1], 0, place(0, whole + 720)[1], '#fff6d8', 1)(c);
  });
  scaled(ctx, ...place(0, 0), k, (c) => guard(c, t, s, aside));
}
