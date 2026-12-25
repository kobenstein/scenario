// Hook, first part: the lamp goes out, its edge becomes the ring of the year, the ring becomes a wreath on a machine as high as a house.
import {
  art, at, blob, canvas, clamp, flatLook, form, glide, H, halo, layer, limb, lin, memo, mix, mixHex, orb, osc, P, personF, personS, personT, plate, prng, q4, rgba, ring, s2, scaled, sh, spring, STRIDE, type, W,
} from '../../../../bausatz/index.mjs';
import { bedAbove, POOL, rimOfLight } from './home.mjs';
import { spin, turbine } from './machine.mjs';
import { timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { ringLight, yearColour, yearLine, yearRing } from './ring.mjs';
import { giftTag, snow, wreath } from './winter.mjs';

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
const FOOT = { x: 1270, y: 866, h: 122 };
const FAR = { x: 1270, y: 560 }; // where the machine stands, a point of light at the horizon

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
const landing = (i, s) => mix(s.w('feel') - 0.05, s.w('one'), i / 9);
const FLIGHT = 0.95;
const DEPTH = 24; // so many times farther away than the big ring is where they come from

/** You from behind. come 0 = at the ring, on wet ground … 1 = in the yard, on snow */
function fromBehind(c, t, { x = FOOT.x, y = FOOT.y, h = FOOT.h, come = 0, light = 1 } = {}) {
  const under = (strength, colour, matrix) => {
    if (strength <= 0) return;
    c.save();
    c.globalAlpha *= strength;
    c.transform(...matrix);
    personF(c, 0, 0, h, { t, back: 1, look: flatLook(colour) });
    c.restore();
  };
  under(0.62 * light * (1 - lin(0, 0.3, come)), '#120d30', [1.12, 0, 0, -1.75, x, y - 4]); // the ground mirrors you
  under(0.4 * lin(0.1, 0.5, come), '#101c56', [1, 0, 0.9, -0.3, x - 4, y - 6]); // the snow takes your shadow
  personF(c, x, y, h, { t, back: 1, look: CAST.you, l: mix(1, 0.25, come), r: 1, nod: mix(0.5, 0.4, come), turn: 0.2 * come, shade: 0.8 });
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
    c.arc(mix(FAR.x, x, near), mix(FAR.y, y, near), final * near, 0, 7);
    c.stroke();
    c.restore();
  });
}

const yearCamera = (t, s) => {
  const share = lin(s.a - 0.6, s.b + 0.4, t);
  return { x: mix(10, -14, share), y: mix(4, -4, share), z: mix(1, 1.045, s2(share)) };
};
export function year(ctx, t, s, { withRing = true, withYou = true, mirror = withRing ? 1 : 0, lit = 1, gone = 0 } = {}) {
  const cam = yearCamera(t, s);
  layer(ctx, cam, 0.35, (c) => plain(c, lit));
  layer(ctx, cam, 0.5, (c) => { // the machine, far away
    const on = at(t, s.a + 0.15, 1.2);
    if (on > 0) {
      halo(c, FAR.x, FAR.y, 150 * on, P.c2, 0.85 * on * lit);
      turbine(c, FAR.x, FAR.y, 26, { turn: spin(t, s.a, 7), blur: 0.4, lit: on, glow: 1.2 });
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
    if (withYou) fromBehind(c, t, { light: lit });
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
        fromBehind(ctx, t, { light: you });
        ctx.restore();
      }
    }
  },
};

// ── H.03 · a wreath on a machine as high as a house ──
export const DISC = { x: 1200, y: 440, r: 402, squash: 0.94, deep: 74 };
const GREEN = { x: 1190, y: 440, r: 206 }; // the wreath hangs on the hub
const KNOT = { x: 1190, y: 634 }; // the bow, here the tag is tied on
const SNOW_LINE = 672;
const TAG = 286;

/** The camera of this picture: first the whole machine, then close to the tag */
export function yardCamera(t, s) {
  const z = glide(t, [[s.a, 1], [s.w('from one'), 1.05], [s.w('machines') - 0.15, 1.42], [s.b + 0.8, 1.5]]);
  const share = clamp((z - 1) / 0.42);
  return { s: z, x: mix(1195, 1000, share) - 1195 * z, y: mix(640, 520, share) - 640 * z };
}

const yardSky = () => memo('yard sky', () => plate(W + 200, SNOW_LINE + 120, (x, y) => {
  const away = Math.hypot(x - 100 - DISC.x, y - 100 - DISC.y);
  return 0.08 + 0.2 * (y / SNOW_LINE) ** 2 + 0.62 * Math.exp(-((away / 640) ** 1.7));
}, [[0, P.ink], [0.3, P.night], [0.55, P.navy], [0.78, '#125073'], [1, '#2a93b8']], { grain: 0.3, seed: 21 }));
const yardGround = () => memo('yard ground', () => plate(W + 200, H + 140 - SNOW_LINE, (x, y) => {
  const away = Math.hypot((x - 100 - DISC.x) / 760, (y + SNOW_LINE - 850) / 230);
  return 0.16 + 0.8 * Math.exp(-(away ** 1.6)) - 0.1 * clamp((y - 250) / 200);
}, [[0, '#0b1240'], [0.25, '#1d2b74'], [0.5, '#3a63ad'], [0.75, '#84c9e4'], [1, P.c0]], { grain: 0.34, seed: 22 }));
/** More of these machines, far behind */
const farMachines = () => art('far machines', W + 200, 300, (c) => {
  for (const [x, r] of [[170, 56], [360, 66], [580, 78], [1910, 88], [2060, 72]]) {
    turbine(c, x, 262 - r, r, { turn: x, blur: 0.6, lit: 0.75, glow: 0.8 });
    form(c, (q) => q.ellipse(x, 268, r * 1.15, 12, 0, 0, 7), '#2f519f');
  }
  form(c, [[0, 0], [W + 200, 0], [W + 200, 300], [0, 300]], rgba('#0d1a55', 0.34));
}, 1);

function yardGrounds(c) {
  c.drawImage(yardSky(), -100, -100);
  c.drawImage(farMachines(), -100, SNOW_LINE - 262, W + 200, 300);
  c.drawImage(yardGround(), -100, SNOW_LINE);
}

/** The frame that carries the disc, and the snow that has drifted against it */
function cradle(c) {
  for (const side of [-1, 1]) {
    const x = DISC.x + 40 + side * 250;
    form(c, [[x - side * 60, 610], [x + side * 26, 610], [x + side * 92, 868], [x - side * 30, 868]], '#0b2f4d', sh(x + side * 100, 860, x - side * 20, 700, P.c5, 0.8), sh(x - 90, 640, x + 10, 700, P.c2, 0.6));
  }
}
function drift(c) {
  form(c, (q) => blob(q, [[700, 900, 1], [760, 868], [850, 838], [960, 842], [1080, 860], [1200, 850], [1330, 862], [1460, 836], [1570, 846], [1690, 872], [1790, 900, 1]]), P.c0, sh(0, 910, 0, 846, '#6fb4d8', 0.75), sh(1790, 860, 1380, 840, '#4a86c4', 0.7));
}

/** The man behind the machines: he comes out from behind it with the tag in his hands, turns round, walks over and ties it to the wreath */
const MAN = 326;
const CORNER = 1680; // here he turns, right of the housing
function clarkAt(t, s) {
  const turn = s.w('from one') - 0.05;
  const tied = s.w('these machines') - 0.02;
  const near = s2(lin(turn - 0.3, turn + 0.5, t)); // from behind the machine to the front of it
  const still = s2(lin(turn - 0.16, turn + 0.04, t)) * (1 - s2(lin(turn + 0.28, turn + 0.46, t)));
  return {
    x: glide(t, [[turn - 1.5, 1150], [turn + 0.06, CORNER], [turn + 0.24, CORNER], [tied - 0.05, KNOT.x + 164]]),
    y: mix(848, 862, near), h: MAN * mix(0.95, 1, near), tied, behind: t < turn, lit: s2(lin(turn - 0.34, turn - 0.04, t)), round: s2(lin(turn, turn + 0.32, t)),
    walking: s2(lin(turn - 1.5, turn - 1.2, t)) * (1 - still) * (1 - s2(lin(tied - 0.24, tied, t))),
    up: s2(lin(tied - 0.6, tied - 0.12, t)) * (1 - 0.45 * s2(lin(tied + 0.3, tied + 0.8, t))),
  };
}
function clark(c, t, s) {
  const { x, y, h, walking, up, round, lit } = clarkAt(t, s);
  const figure = (look, px, py, light) => {
    if (round > 0 && round < 1) personT(c, px, py, h, { t, u: 1 - Math.abs(2 * round - 1), side: round < 0.5 ? 1 : -1, look, ...light });
    else personS(c, px, py, h, { t, ph: (round ? CORNER - x : x) / (STRIDE * MAN), amp: walking, flip: round === 1, look, arms: 'open', act: up, nod: 0.35 * up, front: 0.7, ...light });
  };
  if (lit > 0) {
    c.save(); // the light of the disc throws his shadow to the right, as soon as he comes out from behind it
    c.globalAlpha *= 0.42 * lit;
    c.transform(1, 0, -1.25, -0.32, x + 6, y - 4);
    figure(flatLook('#12235e'), 0, 0, {});
    c.restore();
  }
  figure(CAST.clark, x, y, { l: 0.35, r: 1 });
}
function tag(c, t, s) {
  const { x, y, h, tied, up, round, behind } = clarkAt(t, s);
  const hidden = behind ? 1 - s2(lin(1360, 1540, x)) : 0; // as long as the disc hides him he holds the tag higher, or it would show below it
  const hand = [x + mix(1, -1, round) * mix(0.212, 0.254, up) * h, y - mix(0.586, 0.772, up) * h + 8 - 46 * hidden];
  const since = t - tied;
  const long = 64;
  const swing = 1.02 * Math.exp(-2.1 * Math.max(0, since)) * Math.cos(5.4 * Math.max(0, since));
  const free = s2(lin(0, 0.1, since));
  const hole = [mix(hand[0], KNOT.x + long * Math.sin(swing), free), mix(hand[1], KNOT.y + long * Math.cos(swing), free)];
  const sway = mix(0.1 * Math.sin(x / 26), -swing * 0.32 + osc(t, 0.03, 1, 2.2), free);
  if (since > -0.12) form(c, limb([[KNOT.x, KNOT.y], [(KNOT.x + hole[0]) / 2 + 5, (KNOT.y + hole[1]) / 2], hole], [3.2, 3.2, 3.2]), P.g2);
  giftTag(c, ...hole, TAG, sway, (q) => {
    type(q, 'GET SOME', 0, 103, { size: 58, align: 'center', color: '#1b1c4e' });
    type(q, 'SLEEP', 0, 160, { size: 58, align: 'center', color: '#1b1c4e' });
  });
}

/** He and the tag, always together */
function carrier(c, t, s) {
  clark(c, t, s);
  tag(c, t, s);
}

/** How the turbine of this picture runs: it wakes up on “machines” and slows down again when it has become the grille of a car */
export function running(t, T) {
  const wake = T.G('these machines') + 0.1;
  const awake = s2(lin(wake, wake + 0.7, t)) * (1 - s2(lin(wake + 1, wake + 2.4, t)));
  return { turn: 0.25 * t + spin(t, wake, 11, 0.9) - spin(t, wake + 1, 9.5, 1.4), blur: mix(0.12, 0.85, awake), lit: mix(0.62, 1, awake), awake };
}
function disc(c, t, s, { blur = null, lit = null, straight = 0 } = {}) {
  const now = running(t, s.T);
  turbine(c, DISC.x, DISC.y, DISC.r, {
    turn: now.turn, blur: blur ?? now.blur, lit: lit ?? now.lit, squash: mix(DISC.squash, 1, straight), deep: DISC.deep * (1 - straight), glow: mix(0.6, 1.1, now.awake),
  });
}

/** straight 0..1 = the machine turns to face us, for the way into the next picture */
export function yard(ctx, t, s, { cam = yardCamera(t, s), straight = 0 } = {}) {
  scaled(ctx, cam.x, cam.y, cam.s, (c) => {
    yardGrounds(c);
    const { behind } = clarkAt(t, s);
    if (behind) carrier(c, t, s);
    cradle(c);
    disc(c, t, s, { straight });
    wreath(c, GREEN.x, GREEN.y, GREEN.r, { squash: mix(DISC.squash, 1, straight), sway: osc(t, 0.6, 0, 1.6), snowy: 1 });
    drift(c);
    if (!behind) carrier(c, t, s);
    snow(c, t, { wind: -30, gust: -spin(t, s.w('machines'), 190, 0.6), near: false });
    fromBehind(c, t, { ...HERE, come: 1 });
  });
  snow(ctx, t * 1.25, { seed: 4, count: 46, wind: -50 });
}
const HERE = { x: 566, y: 912, h: 404 };

/** A picture that is only there in a soft round patch, which loses itself at the edge */
function softPatch(draw, x, y, wide, high) {
  const [picture, c] = memo('soft patch', () => canvas(W, H));
  c.save();
  c.clearRect(0, 0, W, H);
  draw(c);
  c.globalCompositeOperation = 'destination-in';
  c.translate(x, y);
  c.scale(wide, high);
  const fade = c.createRadialGradient(0, 0, 0.4, 0, 0, 1);
  for (let i = 0; i <= 8; i++) fade.addColorStop(i / 8, rgba('#000000', 1 - s2(i / 8)));
  c.fillStyle = fade;
  c.fillRect(-W / wide - 1, -H / high - 1, (3 * W) / wide + 2, (3 * H) / high + 2);
  c.restore();
  return picture;
}

/** Snow comes, needles grow once round the year, and the ten years inside it spread out and are the machine. */
export const ringToWreath = {
  k: 'fn', lead: 0.55, dur: 1.35,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u > 0.985) return after(ctx);
    const next = timesOf(s, 'H.03', 'H.04');
    const move = q4(lin(0.05, 0.95, u));
    const cam = yardCamera(t, next);
    const onScreen = (x, y) => [x * cam.s + cam.x, y * cam.s + cam.y];
    const { x: left, y: up, z } = yearCamera(t, s); // where the camera of the ring picture stands right now
    const inYear = (x, y) => [W / 2 + z * (x - W / 2 - left), H / 2 + z * (y - H / 2 - up)];
    const [ringX, ringY] = inYear(YEAR.x, YEAR.y);
    year(ctx, t, s, { withRing: false, withYou: false, mirror: 1 - s2(lin(0, 0.24, u)), gone: s2(lin(0, 0.34, u)) });
    // the snow covers the ground from the foot of the ring outwards
    const cover = s2(lin(0.06, 0.72, u));
    if (cover > 0) ctx.drawImage(softPatch((c) => scaled(c, cam.x, cam.y, cam.s, yardGrounds), ringX, 800, 120 + 2900 * cover, 40 + 2300 * cover ** 1.25), 0, 0);
    const [gx, gy] = onScreen(GREEN.x, GREEN.y);
    const [x, y, r] = [mix(ringX, gx, move), mix(ringY, gy, move), mix(YEAR.r * z, GREEN.r * cam.s, move)];
    const [dx, dy] = onScreen(DISC.x, DISC.y);
    const turn = mix(1, DISC.squash, move);
    const green = s2(lin(0.1, 0.66, u)); // needles grow from January to December
    ringLight(ctx, x, y, r, 0.86 * (1 - green));
    // the machine: the ten years widen to its blades
    const born = s2(lin(0.34, 0.8, u));
    if (born > 0) {
      scaled(ctx, cam.x, cam.y, cam.s, (c) => {
        c.save();
        c.globalAlpha *= born;
        if (born === 1) carrier(c, t, next); // he has set off, but the machine still hides him
        cradle(c);
        disc(c, t, next, { blur: mix(1, 0.12, s2(lin(0.6, 1, u))), lit: mix(1, 0.62, born) });
        drift(c);
        c.restore();
      });
    }
    const spread = q4(lin(0.02, 0.62, u));
    const lines = 1 - s2(lin(0.5, 0.78, u));
    if (lines > 0) {
      const size = (YEAR.r * z) / 500;
      scaled(ctx, mix(ringX, dx, spread), mix(ringY, dy, spread), size, (c) => {
        c.scale(turn, 1);
        for (let i = 0; i < 10; i++) {
          const outside = (mix(438, 150, i / 9) / 500) * DISC.r * cam.s;
          yearLine(c, mix(414 - i * 15.6 - 4.7, outside / size, spread), mix(9.4, 18, spread), i, { alpha: lines, fresh: Math.exp(-3.4 * Math.max(0, t - landing(i, s))) });
        }
      });
    }
    if (green < 1) {
      ctx.save();
      if (green > 0) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.arc(x, y, 1200, (green - 0.25) * 2 * Math.PI, 0.75 * 2 * Math.PI);
        ctx.closePath();
        ctx.clip();
      }
      yearRing(ctx, x, y, r, { marks: 1 - green, glow: 0 });
      ctx.restore();
    }
    wreath(ctx, x, y, r, { squash: turn, to: green, withBow: spring(lin(0.6, 1, u) * 1.1, 1.1, 6), sway: osc(t, 0.6, 0, 1.6), snowy: s2(lin(0.6, 1, u)) });
    snow(ctx, t * 1.25, { seed: 4, count: 46, wind: -50, amount: 1, a: 0.9 * s2(lin(0, 0.3, u)) });
    scaled(ctx, cam.x, cam.y, cam.s, (c) => {
      c.save();
      c.globalAlpha *= s2(lin(0, 0.4, u));
      snow(c, t, { wind: -30, near: false });
      c.restore();
    });
    const [from, to] = [[...inYear(FOOT.x, FOOT.y), FOOT.h * z], [...onScreen(HERE.x, HERE.y), HERE.h * cam.s]];
    const come = s2(lin(0, 0.92, u));
    const h = Math.exp(mix(Math.log(from[2]), Math.log(to[2]), come));
    const share = (h - from[2]) / (to[2] - from[2]);
    fromBehind(ctx, t, { x: mix(from[0], to[0], share), y: mix(from[1], to[1], share), h, come });
  },
};
