// Part 5a, 5.01 to 5.29: who it lets in. The lamp that was always on, the first minute from the other side, two words through every closed door, and one word more.
import { bk, clamp, glide, lin, mix, s2 } from '../../../../bausatz/index.mjs';
import { joins } from '../lib/joins.mjs';
import { into, SHAPES } from '../lib/s3_parts.mjs';
import { clothFlies } from '../lib/s5a_hug_parts.mjs';
import {
  atTheFence, bedside, blindOpens, bothSides, boxTips, closedDoors, doorBetween, family, FAR_POINT, fistOpens, foldsAreHills, fromYourBed, goodAnswer, intoTheCave, LEAP, letterIsFinger, lightRings, noBiggerJob, onTheChain, onTheMat, outToTheMat, PEEP, personLeaves, settles, smallChange, SPARE, squeezesBack, stripesAreSlats, sunStrip, twoWords, upToHim, wallTurns,
} from '../lib/s5a_parts.mjs';

const way = (lead, dur, fn) => ({ k: 'fn', lead, dur, fn });
/** When a word is said, counted from the start of a row on */
const said = (s, row, word) => s.T.G(word, undefined, s.r(row) - 0.3);

/** She has her arms round him from "hugging" in the clip (4.82) until after "him". On "not the robot" it rolls out of the picture, on "he had been there" we go back into the room and she runs to her cave (5.03), and lets it in (5.04) */
const HUG_FROM = 2.1; // seconds before "Him." at which her arms go round him
const FALL = 0.42; // seconds from the bed to the floor, below the edge of the picture
const RUN = 1.7; // seconds from his bed to the cave
function embrace(t, s) {
  const [him, robot, he, took, let_] = [s.r('5.01'), said(s, '5.02', 'robot'), s.r('5.03'), s.r('5.04'), said(s, '5.04', 'let')];
  const arms = him - HUG_FROM;
  const lets = robot + 0.1; // she lets go
  const jumps = lets + 0.36; // off the bed, out of the picture at its lower edge
  const runs = jumps + FALL;
  const gone = lin(runs, runs + RUN, t);
  const way = gone < 0.5 ? 0.5 * (2 * gone) ** 1.35 : 1 - 0.5 * (2 - 2 * gone) ** 1.5;
  const fallen = Math.max(0, t - jumps);
  const arrived = runs + RUN;
  return {
    near: lin(arms - 0.3, lets + 0.3, t),
    back: s2(lin(jumps + 0.24, he + 1.1, t)),
    him: { held: s2(lin(arms + 0.15, arms + 0.95, t)) * (1 - s2(lin(lets + 0.05, lets + 0.6, t))), shut: s2(lin(arms + 0.6, arms + 1.15, t)) * (1 - s2(lin(lets + 0.1, lets + 0.4, t))), smile: s2(lin(arms + 0.8, arms + 1.6, t)) },
    hug: fallen < FALL ? {
      hold: s2(lin(arms - 0.28, arms + 0.42, t)), off: s2(lin(lets, lets + 0.38, t)), shut: s2(lin(arms + 0.2, arms + 0.6, t)) * (1 - s2(lin(lets - 0.02, lets + 0.22, t))), smile: s2(lin(arms + 0.1, arms + 0.9, t)),
      blown: (1 - s2(lin(arms - 0.35, arms + 0.9, t))) ** 1.5, down: 560 * fallen ** 2 - 30 * fallen, aside: 40 * fallen,
    } : null,
    leaves: s2(lin(s.r('5.02') - 0.02, s.r('5.02') + 1.5, t)),
    run: fallen >= FALL ? { way, ph: way * 6.1, amp: 1.6 * s2(lin(0, 0.12, gone)) * (1 - s2(lin(0.86, 1, gone))), turned: s2(lin(arrived - 0.16, arrived + 0.1, t)), holds: s2(lin(arrived - 0.02, arrived + 0.24, t)) } : null,
    way: s2(lin(he, took + 0.35, t)),
    open: s2(lin(took - 0.05, took + 0.55, t)),
    wakes: s2(lin(took - 0.75, took - 0.42, t)),
    roll: s2(lin(took - 0.55, let_ + 0.1, t)),
    warm: s2(lin(let_ - 0.22, let_ + 0.16, t)),
  };
}
/** Out of the clip: the cloth that she swings there comes over us, and when it has passed it lies round the shoulders of the girl at his bed */
const underTheCloth = {
  k: 'fn', lead: 0, dur: 1.0,
  fn(ctx, u, clip, after, t) {
    (u < 0.37 ? clip : after)(ctx);
    clothFlies(ctx, u, t);
  },
};

/** 5.05 to 5.07: the family up the stairs, the one in the shade, the light behind the paper that answers */
function wall(t, s) {
  const [like, still, out, reach, knock, inside, there] = [said(s, '5.05', 'like'), s.r('5.06'), said(s, '5.06', 'out'), said(s, '5.06', 'reach'), s.r('5.07'), said(s, '5.07', 'in'), said(s, '5.07', 'there')];
  return {
    sun: lin(s.a - 0.5, like + 0.75, t),
    up: mix(0.07 * lin(s.a - 0.3, still + 0.2, t), 1, s2(lin(like + 0.5, still + 0.2, t))),
    near: lin(still - 0.05, s.b - 0.13, t),
    take: lin(still - 0.05, still + 0.32, t),
    off: lin(still + 0.32, still + 0.9, t),
    glow: s2(lin(still + 0.3, still + 0.8, t)),
    palm: s2(lin(out - 0.2, reach + 0.12, t)) * (1 - s2(lin(there + 0.36, there + 0.72, t))),
    fist: s2(lin(reach + 0.32, knock, t)),
    knock: [t - knock - 0.12, t - knock - 0.45],
    answers: [t - inside - 0.02, t - there - 0.16],
  };
}

/** 5.08: he freezes, you look at him over your blanket, down at your bed, and throw yourself on it */
function bed(t, T) {
  const [froze, wish, lands] = [T.G('froze', undefined, 890), T.G('wish', undefined, 890), T.G('bed', undefined, 893)];
  return { froze: froze + 0.05, look: s2(lin(wish - 0.5, wish - 0.1, t)), leap: t - (lands + 0.04 - LEAP), near: s2(lin(froze - 0.1, wish - 0.4, t)) * (1 - s2(lin(wish - 0.2, lands, t))) };
}

/** 5.17 to 5.19: back through time to the cave, out again to all of them, and the door of today turns to glass */
function doors(t, { T }) {
  const at = (word, after) => T.G(word, undefined, after);
  const [closed, who, enough, whoever, knocked, was, stood] = [at('closed', 924), at("who's", 925.4), at('enough', 926.9), at('whoever', 928), at('knocked', 928.4), at('was', 928.9), at('stood', 929.5)];
  const first = [closed - 3.94, closed - 2.89, closed - 1.94, closed - 0.99, closed];
  const k = first.map((time) => time + 0.06);
  const p = glide(t, [[k[0] - 0.9, -0.34], [k[0], -0.1], [k[0] + 0.5, 0], ...[1, 2, 3].flatMap((i) => [[k[i] - 0.05, i - 0.07], [k[i] + 0.42, i + 0.03]]), [k[4] - 0.08, 3.94], [k[4] + 0.58, 4], [who + 0.8, -0.24], [enough + 0.1, -0.36], [stood + 1.2, -0.26]]);
  const shut = lin(enough - 0.24, enough + 0.12, t) ** 1.7; // it falls shut
  const slammed = t - enough - 0.12;
  return {
    p,
    knock: (i) => t - k[i],
    there: (i) => (t > who - 0.3 ? 0 : s2(lin(k[i] - 0.36, k[i] - 0.1, t)) * (1 - s2(lin(k[i] + 0.36, k[i] + 0.62, t)))),
    open: (i) => (i === 0 && t > enough - 0.3 ? 1 - shut : s2(lin(k[i] + (i === 4 ? 0.5 : 0.32), k[i] + (i === 4 ? 1.0 : 0.72), t))),
    words: (i) => s2(lin(who - 0.42 + 0.13 * (4 - i), who - 0.2 + 0.13 * (4 - i), t)),
    clear: 190 * s2(lin(whoever - 0.15, whoever + 0.1, t)) + 90 * s2(lin(knocked - 0.05, knocked + 0.15, t)) + 900 * s2(lin(knocked + 0.25, stood - 0.05, t)),
    whole: 150 * s2(lin(whoever - 0.1, whoever + 0.12, t)) + 90 * s2(lin(knocked - 0.05, knocked + 0.15, t)) + 900 * s2(lin(knocked + 0.35, stood + 0.05, t)),
    hit: t > knocked - 0.14 ? t - knocked : t - whoever - 0.08,
    same: [was - 0.04, was + 0.2].map((time) => s2(lin(time, time + 0.26, t))), // "was" says it
    feet: lin(enough + 0.38, whoever - 0.12, t),
    swings: slammed > 0 ? 0.022 * Math.exp(-3.6 * slammed) * Math.sin(21 * slammed) : 0,
  };
}

/** 5.23: your finger, the neighbour and the dog */
function fence(t, s) {
  const [from, to, saying] = [s.r('5.23'), s.r('5.24'), said(s, '5.23', 'saying')];
  return { wag: s2(lin(from + 0.95, from + 1.5, t)), curl: s2(lin(to - 0.75, to - 0.35, t)), tilt: lin(saying - 0.15, saying + 0.4, t), near: lin(from, to, t) };
}

/** 5.24, 5.25: the two letters in your hand, the N takes off, the feet at the threshold */
function change(t, s) {
  const [from, then, to, costs, wait] = [s.r('5.24'), s.r('5.25'), s.r('5.26'), said(s, '5.24', 'costs'), said(s, '5.25', 'wait')];
  return {
    rise: 1 - s2(lin(then - 0.02, then + 0.5, t)), open: s2(lin(from - 0.05, from + 0.5, t)), toss: t - costs - 0.06,
    fly: t - then + 0.3, until: to - then - 0.26, sharp: s2(lin(then - 0.05, then + 0.42, t)), wiggle: Math.sin(13 * (t - wait)) * Math.sin(Math.PI * lin(wait - 0.1, wait + 0.5, t)), near: lin(from, to, t),
  };
}

/** 5.26 to 5.28: ten fingers, a name, three answers */
function answer(t, s) {
  const at = (word, after) => s.T.G(word, undefined, after);
  const [good, tells, name, steering, nobody, breaks] = [at('good', 946.3), at('tells', 948.9), at('name', 949.3), at('steering', 950.2), at('nobody', 951.2), at('break', 953)];
  const count = 10 * lin(good + 0.25, tells - 0.9, t); // all ten are up while the voice says it, and stay long enough to be read
  const signs = [steering + 0.1, nobody, breaks].map((time) => bk(lin(time - 0.06, time + 0.26, t)));
  return {
    count, ten: lin(0.2, 1.2, count), title: s2(lin(steering - 0.06, steering + 0.28, t)), points: lin(tells - 0.12, tells + 0.4, t), name: s2(lin(name - 0.08, name + 0.18, t)), signs,
    near: 0.17 * lin(good - 0.4, steering - 0.3, t) + 0.63 * s2(lin(steering - 0.45, steering + 0.4, t)) + 0.2 * lin(steering + 0.2, steering + 5, t), away: lin(steering - 0.35, steering + 0.2, t), landed: t - s.r('5.26') - 0.36,
    light: 0.35 * lin(name, name + 0.3, t) + 0.21 * signs.reduce((sum, sign) => sum + clamp(sign), 0),
    open: glide(t, [[steering, 0], [steering + 0.8, 0.44], [breaks, 0.47], [breaks + 0.7, 0.52]]), greets: s2(lin(breaks + 0.35, breaks + 0.95, t)),
  };
}

/** 5.29: the camera goes back, you too */
function gap(t, s) {
  const [from, to] = [s.r('5.29'), s.r('5.30')];
  const doesnt = s.T.G('inside', undefined, from) + 0.7;
  return { near: 1 - lin(from, to - 0.5, t), away: s2(lin(doesnt, doesnt + 0.9, t)) };
}

export default () => [
  { id: '5.01', pre: 2.98, fromClip: underTheCloth, // the last words of the clip are heard over her picture
    out: way(0.2, 1.05, (ctx, u, a, b) => intoTheCave(ctx, u, a, b)), draw: (ctx, t, s) => bedside(ctx, t, embrace(t, s)) },
  { id: '5.05', draw: (ctx, t, s) => family(ctx, t, wall(t, s)), out: way(0.12, 0.85, (ctx, u, a, b, t, s) => (u < 1 ? fromYourBed(ctx, t, { ...bed(t, s.T), drop: u, wall: a }) : b(ctx))) },
  { id: '5.08', out: way(0.25, 0.85, settles((ctx, u, a, b) => stripesAreSlats(ctx, u, a, b))), draw: (ctx, t, s) => fromYourBed(ctx, t, bed(t, s.T)) },
  {
    id: '5.09', out: way(0.12, 1.0, (ctx, u, a, b) => sunStrip(ctx, u, a, b)),
    draw(ctx, t, s) {
      const [best, machines] = [said(s, '5.09', 'best'), said(s, '5.09', 'machines')];
      const woken = Math.max(0, t - machines);
      blindOpens(ctx, t, { tilt: (i) => lin(s.a + 0.56 + 0.045 * i, s.a + 0.84 + 0.045 * i, t), up: lin(best - 0.1, best + 0.42, t), him: s2(lin(best + 0.24, best + 0.56, t)), wake: s2(lin(machines - 0.1, machines + 0.22, t)), greets: woken ** 2 / (woken + 0.3), near: lin(s.a, s.b, t) }); // on "best" your room lies in the sun, on "machines" somebody is in him
    },
  },
  {
    id: '5.10', out: way(0.42, 0.95, (ctx, u, a, b) => foldsAreHills(ctx, u, a, b)),
    draw(ctx, t, s) {
      const [china, sq, all, itself, nobody, hand_] = [said(s, '5.10', 'china'), said(s, '5.10', 'squeeze'), said(s, '5.10', 'all'), said(s, '5.10', 'itself'), said(s, '5.11', 'nobody'), said(s, '5.11', 'hand')];
      const press = 0.6 * Math.sin(3.2 * (t - sq)) * lin(sq + 0.4, sq + 0.7, t) * (1 - lin(all, itself, t));
      squeezesBack(ctx, t, {
        hold: 0.06 * Math.sin(1.6 * t) * (1 - lin(sq - 0.3, sq, t)) + s2(lin(sq - 0.12, sq + 0.5, t)), press, near: lin(s.a, s.b, t),
        asks: s2(lin(china - 0.05, china + 0.3, t)) * (1 - s2(lin(sq - 0.25, sq + 0.3, t))), // you squeeze first, then she answers
        empty: glide(t, [[all - 0.12, 0], [itself + 0.12, 0.56], [itself + 0.8, 1]]), yours: s2(lin(nobody - 0.08, nobody + 0.62, t)), drain: s2(lin(nobody + 0.45, hand_ + 0.4, t)),
      });
    },
  },
  {
    id: '5.12', out: way(0.35, 1.0, (ctx, u, a, b) => lightRings(ctx, u, a, b)),
    draw(ctx, t, s) {
      const [bigger, job, being, no, machine, one] = [said(s, '5.12', 'bigger'), said(s, '5.12', 'job'), said(s, '5.12', 'being'), said(s, '5.12', 'no machine'), said(s, '5.12', 'machine'), said(s, '5.13', 'one')];
      const up = (at, long = 0.45) => lin(at, at + long, t);
      noBiggerJob(ctx, t, {
        names: { dishes: up(bigger + 0.03), laundry: up(bigger + 0.21), bathroom: up(job + 0.09), being: up(being + 0.2, 0.3) }, // when the ridge stands still
        grow: lin(job + 0.15, being + 0.55, t), two: s2(lin(no - 0.35, no + 0.1, t)), near: 0.15 * lin(s.a, no - 0.5, t) + 0.69 * s2(lin(no - 0.5, machine + 0.75, t)) + 0.16 * lin(machine + 0.5, s.b + 0.3, t),
        climb: glide(t, [[machine + 0.2, 0], [machine + 1.4, 0.28], [one + 0.2, 0.46], [s.b + 0.1, 0.57], [s.b + 0.8, 0.62]]), points: s2(lin(one - 0.35, one + 0.1, t)),
      });
    },
  },
  {
    id: '5.14', out: way(0.4, 1.0, (ctx, u, a, b) => boxTips(ctx, u, a, b)),
    draw(ctx, t, s) {
      const [rings, again, socks, ready] = [said(s, '5.14', 'rings'), said(s, '5.15', 'again'), said(s, '5.15', 'socks'), said(s, '5.15', 'ready')];
      onTheMat(ctx, t, { ring: t - rings + 0.35, lamp: s2(lin(again - 0.12, again + 0.3, t)), here: lin(again - 0.72, again - 0.04, t), wiggle: Math.sin(11 * (t - socks)) * Math.sin(Math.PI * lin(socks, ready + 0.2, t)), near: lin(s.a, s.b, t) });
    },
  },
  {
    id: '5.16', out: way(0.45, 1.05, (ctx, u, a, b) => wallTurns(ctx, u, a, b)),
    draw(ctx, t, s) { const [time, stay, are] = [said(s, '5.16', 'time'), said(s, '5.16', 'stay'), said(s, '5.16', 'are')]; bothSides(ctx, t, { reach: s2(lin(time + 0.05, stay - 0.1, t)) * (1 - s2(lin(stay + 0.12, are - 0.2, t))), near: lin(s.a, s.b, t) }); },
  },
  { id: '5.17', out: way(0.35, 1.2, (ctx, u, a, b, t, s) => outToTheMat(ctx, u, a, b, t, doors(t, s), lin(s.r('5.20'), s.r('5.21'), t))), draw: (ctx, t, s) => closedDoors(ctx, t, doors(t, s)) },
  {
    id: '5.20', out: way(0.45, 1.1, (ctx, u, a, b) => into(ctx, u, a, b, { from: [...FAR_POINT, 11], to: [...PEEP, 48], shape: SHAPES.oval(1, 1), open: [0.12, 0.97], glow: '#ffc860', spare: SPARE })),
    draw(ctx, t, s) { const [person, entirely] = [said(s, '5.20', 'person'), said(s, '5.20', 'entirely')]; personLeaves(ctx, t, { gone: glide(t, [[person - 0.2, 0], [person + 0.3, 0.14], [entirely + 0.35, 1]]), near: lin(s.a, s.b, t), here: s2(lin(s.a + 0.5, s.a + 0.62, t)) }); },
  },
  {
    id: '5.21', out: way(0.02, 1.32, (ctx, u, a, b, t, s) => letterIsFinger(ctx, lin(0.15, 1, u), a, b, t, s.T.G('in', undefined, 937.5) + 0.04 - t, lin(s.a, s.b, t))), // the question stands a moment longer than it is said
    draw(ctx, t, s) { const [one, word, into_] = [said(s, '5.21', 'one'), said(s, '5.21', 'word'), said(s, '5.22', 'in')]; twoWords(ctx, t, { apart: glide(t, [[one - 0.22, 0], [one - 0.06, -0.05], [word + 0.1, 1.04], [word + 0.3, 1]]), fall: into_ + 0.04 - t, near: lin(s.a, s.b, t) }); },
  },
  {
    id: '5.23', out: way(0.35, 1.05, (ctx, u, a, b, t, s) => fistOpens(ctx, u, a, b, t, fence(t, s), change(t, s))),
    draw: (ctx, t, s) => atTheFence(ctx, t, fence(t, s)),
  },
  {
    id: '5.24', out: way(0.56, 1.1, settles((ctx, u, a, b, t, s) => upToHim(ctx, u, a, b, t, t - s.r('5.25') + 0.3, change(t, s), answer(t, s)))),
    draw: (ctx, t, s) => smallChange(ctx, t, change(t, s)),
  },
  {
    id: '5.26', draw: (ctx, t, s) => goodAnswer(ctx, t, answer(t, s)),
    out: way(0.6, 1.7, (ctx, u, a, b, t, s) => doorBetween(ctx, u, b, t, { now: answer(t, s), still: s.r('5.29'), near: gap(t, s).near })),
  },
  { id: '5.29', out: joins['5.29'], draw: (ctx, t, s) => onTheChain(ctx, t, gap(t, s)) },
];
