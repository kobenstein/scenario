// Hook, first part: the lamp goes out, and its edge becomes the ring of the year.
import {
  art, at, flatLook, form, H, halo, layer, lin, memo, mix, mixHex, orb, P, personF, plate, prng, q4, rgba, ring, s2, scaled, sh, spring, type, W,
} from '../../../../bausatz/index.mjs';
import { bedAbove, POOL, rimOfLight } from './home.mjs';
import { turbine } from './machine.mjs';
import { timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { yearColour, yearRing } from './ring.mjs';

// ── H.01 · the bed from above, the lamp goes out ──
const CLICK = 1.42; // the moment the lamp goes out, right after “sleep”
const bedCamera = (t) => ({ s: 1.035 - 0.035 * s2(lin(0, 2.1, t)), r: -0.012 * (1 - s2(lin(0, 2.1, t))) });
export function sleep(ctx, t) {
  const lamp = 1 - at(t, CLICK, 0.13, s2);
  const { s, r } = bedCamera(t);
  scaled(ctx, POOL.x, POOL.y, s, (c) => {
    c.translate(-POOL.x, -POOL.y);
    bedAbove(c, t, { lamp, rim: 1 - lamp });
  }, r);
}

// ── H.02 · the ring of the year ──
export const YEAR = { x: 1270, y: 446, r: 392 };
const HORIZON = 612;
export const FOOT = { x: 1270, y: 866, h: 122 };

const nightSky = () => memo('year sky', () => plate(W + 200, HORIZON + 120, (x, y) => {
  const away = Math.hypot(x - 100 - YEAR.x, (y - 100 - YEAR.y) * 1.1);
  return 0.1 + 0.34 * (y / HORIZON) ** 2.4 + 0.42 * Math.exp(-((away / 620) ** 2));
}, [[0, P.ink], [0.3, P.night], [0.6, '#1c2a78'], [1, '#4a4bb0']], { grain: 0.3, seed: 11 }));
const nightGround = () => memo('year ground', () => plate(W + 200, H + 100 - HORIZON, (x, y) => {
  const depth = 230 / (y + 6); // far away at the horizon, 1 at our feet
  const across = (x - 100 - YEAR.x) / 520 / (0.42 + 0.58 / Math.max(0.6, depth));
  const away = Math.hypot(across * 1.05, (y + HORIZON - 836) / 190);
  return 0.1 + 0.86 * Math.exp(-(away ** 1.7));
}, [[0, '#080c2c'], [0.28, '#1a1c55'], [0.55, '#5c3a55'], [0.8, '#c17b36'], [1, '#f1bd5c']], { grain: 0.34, seed: 12 }));
const stars = () => art('year stars', W + 200, HORIZON + 100, (c) => {
  const random = prng(31);
  for (let i = 0; i < 230; i++) {
    const [x, y] = [random() * (W + 200), random() ** 1.3 * (HORIZON + 40)];
    c.fillStyle = rgba(random() < 0.3 ? P.g1 : P.c0, 0.2 + 0.6 * random());
    c.beginPath();
    c.arc(x, y, 0.9 + 1.9 * random() ** 3, 0, 7);
    c.fill();
  }
}, 1);
const hills = () => art('year hills', W + 200, 160, (c) => {
  const ridge = (high, seed, colour, edge) => {
    const random = prng(seed);
    const points = Array.from({ length: 16 }, (_, i) => [(i / 15) * (W + 200), 126 - high * (0.35 + 0.65 * random())]);
    form(c, (q) => {
      q.moveTo(0, 160);
      q.lineTo(...points[0]);
      for (let i = 1; i < points.length; i++) q.quadraticCurveTo(...points[i - 1], (points[i - 1][0] + points[i][0]) / 2, (points[i - 1][1] + points[i][1]) / 2);
      q.lineTo(W + 200, points[15][1]);
      q.lineTo(W + 200, 160);
      q.closePath();
    }, colour, sh(0, 126 - high, 0, 126, edge, 0.8), orb(YEAR.x + 100, 120, 620, '#6a62c4', 0.8));
  };
  ridge(74, 4, '#151d5c', '#2f3b98');
  ridge(40, 9, '#0d1344', '#232c7c');
}, 1);

/** The empty night around the ring. lit 0..1 = how much of the ring's light lies on it */
export function plain(c, lit = 1) {
  c.drawImage(nightSky(), -100, -100);
  c.drawImage(stars(), -100, -100, W + 200, HORIZON + 100);
  c.drawImage(hills(), -100, HORIZON - 122, W + 200, 160);
  c.drawImage(nightGround(), -100, HORIZON);
  if (lit < 1) form(c, [[-100, -100], [W + 100, -100], [W + 100, H + 100], [-100, H + 100]], rgba('#050820', 0.82 * (1 - lit)));
}

/** Ten years arrive on the voice, the last one on “one” */
export const landing = (i, s) => mix(s.w('feel') - 0.05, s.w('one'), i / 9);
const FLIGHT = 0.95;
const DEPTH = 24; // so many times farther away than the big ring is where they come from

/** The wet ground at the ring mirrors you */
export function mirrored(c, t, x, y, h, strength = 1) {
  if (strength <= 0) return;
  c.save();
  c.globalAlpha *= 0.62 * strength;
  c.translate(x, y - 0.033 * h);
  c.scale(1.12, -1.75);
  personF(c, 0, 0, h, { t, back: 1, look: flatLook('#120d30') });
  c.restore();
}
function fromBehind(c, t, light = 1) {
  mirrored(c, t, FOOT.x, FOOT.y, FOOT.h, light);
  personF(c, FOOT.x, FOOT.y, FOOT.h, { t, back: 1, look: CAST.you, nod: 0.5, shade: 0.8 });
}

/** The ring with everything that has landed in it at time t, and (without `landed`) the years that are still on their way */
function yearNow(c, t, s, { x = YEAR.x, y = YEAR.y, r = YEAR.r, gold = 1, squash = 1, glow, landed = false } = {}) {
  const inside = Array.from({ length: 10 }, (_, i) => t - landing(i, s));
  const years = inside.filter((since) => since >= 0).length;
  const beat = inside.reduce((sum, since) => sum + (since > 0 ? 0.004 * ring(since, 5, 7) : 0), 0);
  yearRing(c, x, y, r * (1 + beat), {
    gold, squash, years, marks: s2(lin(2.45, 3.1, t)), glow: glow ?? 0.62 + 0.024 * years,
    fresh: (i) => Math.exp(-3.4 * Math.max(0, inside[i])),
  });
  if (landed) return;
  const far = farMachine(t, s);
  // those that are still on their way: out of the machine at the horizon, growing, a little too large at first
  inside.forEach((since, i) => {
    const u = lin(-FLIGHT, 0, since);
    if (u <= 0 || u >= 1) return;
    const final = ((414 - i * 15.6 - 4.7) / 500) * r;
    const near = DEPTH ** (u - 1); // the same factor in every frame: no last leap
    c.save();
    c.globalAlpha *= lin(0, 0.12, u);
    c.lineWidth = Math.max(1.6, (9.4 / 500) * r * near);
    c.strokeStyle = mixHex(yearColour(i), P.c0, mix(0.35, 1, lin(0.7, 1, u)));
    c.beginPath();
    c.arc(mix(far.x, x, near), mix(far.y, y, near), final * near, 0, 7);
    c.stroke();
    c.restore();
  });
}

export const yearCamera = (t, s) => {
  const share = lin(s.a - 0.6, s.b + 0.4, t);
  return { x: mix(10, -14, share), y: mix(4, -4, share), z: mix(1, 1.045, s2(share)) };
};
export const SLOWING = 1.35; // s in which the machine stops turning once we walk up to it
/** The machine at the horizon: a point of light, and from “packed” on it comes nearer */
export function farMachine(t, s) {
  const leaves = timesOf(s, 'H.03', 'H.04').a - 0.55;
  const nearer = s2(lin(s.w('packed') - 0.1, leaves + 0.5, t));
  return {
    x: YEAR.x, y: mix(560, 548, nearer), r: Math.exp(mix(Math.log(26), Math.log(62), nearer)),
    turn: t < leaves ? -3.5 * SLOWING - 7 * (leaves - t) : -3.5 * SLOWING * (1 - lin(0, SLOWING, t - leaves)) ** 2,
    lit: at(t, s.a + 0.15, 1.2),
  };
}
export function year(ctx, t, s, { withRing = true, withYou = true, withMachine = true, mirror = withRing ? 1 : 0, lit = 1, gone = 0 } = {}) {
  const cam = yearCamera(t, s);
  layer(ctx, cam, 0.35, (c) => plain(c, lit));
  layer(ctx, cam, 0.5, (c) => { // the machine, far away
    const far = farMachine(t, s);
    if (withMachine && far.lit > 0) {
      halo(c, far.x, far.y, 150 * far.lit, P.c2, 0.85 * far.lit * lit);
      turbine(c, far.x, far.y, far.r, { turn: far.turn, blur: 0.4, lit: far.lit, glow: 1.2 });
    }
  });
  layer(ctx, cam, 1, (c) => {
    if (mirror > 0) {
      c.save(); // the wet ground mirrors the ring
      c.beginPath();
      c.rect(-100, 838, W + 200, H - 700);
      c.clip();
      c.globalAlpha *= 0.2 * lit * mirror;
      c.translate(0, 838 * 2 - 6);
      c.scale(1, -1);
      yearNow(c, t, s, { landed: true, glow: 0 });
      c.restore();
    }
    if (withRing) {
      yearNow(c, t, s);
      // one light runs once round the year: January to December
      const round = s2(lin(s.w('twenty twenty-seven') - 0.1, s.w('is going') + 0.35, t));
      if (round > 0 && round < 1) {
        const angle = -Math.PI / 2 + round * 2 * Math.PI;
        const [x, y] = [YEAR.x + 0.923 * YEAR.r * Math.cos(angle), YEAR.y + 0.923 * YEAR.r * Math.sin(angle)];
        halo(c, x, y, 120, P.g0, 0.9 * Math.sin(Math.PI * round) ** 0.4);
      }
    }
    if (withYou) fromBehind(c, t, lit);
  });
  layer(ctx, cam, 1.1, (c) => {
    const word = (text, start, x, y, size, color) => {
      const u = at(t, start - 0.06, 0.55) * (1 - gone);
      if (u <= 0) return;
      c.save();
      c.beginPath();
      c.rect(x - 40, y - size, 900, size * 1.24);
      c.clip();
      type(c, text, x, y + size * 0.95 * (1 - u), { size, color });
      c.restore();
    };
    word('2027', s.w('twenty twenty-seven'), 104, 400, 330, P.cream);
    word('TEN YEARS', s.w('ten years'), 112, 556, 138, P.c1);
    word('IN ONE', s.w('into one'), 112, 694, 138, P.g2);
  });
}

/** The circle closes like an eye that falls asleep, and opens again as the ring of the year. */
export const eyeCloses = {
  k: 'fn', lead: 0.42, dur: 1.32,
  fn(ctx, u, before, after, t, s) {
    const next = timesOf(s, 'H.02', 'H.03');
    const shut = s2(lin(0, 0.42, u)); // 0 open … 1 closed to a line
    const open = spring(lin(0.42, 1, u) * 1.15, 1.05, 6.2) * lin(0.4, 0.44, u);
    if (u === 0) return before(ctx);
    if (u > 0.985) return after(ctx);
    const { s: size, r: roll } = bedCamera(t);
    const { x: left, y: up, z } = yearCamera(t, next); // the ring ends where this camera sees it
    const move = q4(lin(0.2, 0.86, u));
    const [x, y] = [mix(POOL.x, W / 2 + z * (YEAR.x - W / 2 - left), move), mix(POOL.y, H / 2 + z * (YEAR.y - H / 2 - up), move)];
    const r = mix(POOL.r * size, YEAR.r * z, move);
    // the night outside comes first, the room is only left inside the eye
    year(ctx, t, next, { withRing: false, withYou: false, lit: s2(lin(0.36, 0.92, u)), mirror: s2(lin(0.6, 0.94, u)) });
    if (u < 0.44) {
      const squash = Math.max(0.012, 1 - shut);
      const around = 1 - s2(lin(0, 0.2, u)); // the dark room round the circle sinks into the night
      const room = (c) => {
        c.scale(size, size);
        c.translate(-POOL.x, -POOL.y);
        bedAbove(c, t, { lamp: 1 - at(t, CLICK, 0.13, s2), rim: 0 });
      };
      if (around > 0) {
        ctx.save();
        ctx.globalAlpha *= around;
        ctx.translate(POOL.x, POOL.y);
        ctx.rotate(roll);
        room(ctx);
        ctx.restore();
      }
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(x, y, r, r * squash, 0, 0, 7);
      ctx.clip();
      ctx.translate(x, y);
      ctx.scale(1, squash);
      ctx.rotate(roll);
      room(ctx);
      ctx.restore();
      rimOfLight(ctx, x, y, r, { squash, a: 1 });
    } else {
      yearRing(ctx, x, y, r, { gold: s2(lin(0.46, 0.9, u)), marks: s2(lin(2.45, 3.1, t)), squash: mix(0.012, 1, open), glow: 0.62 });
      const you = s2(lin(0.72, 0.96, u));
      if (you > 0) {
        ctx.save();
        ctx.beginPath(); // the light uncovers him from the ground up
        ctx.rect(0, FOOT.y - FOOT.h * 1.15 * you, W, H);
        ctx.clip();
        fromBehind(ctx, t, you);
        ctx.restore();
      }
    }
  },
};
