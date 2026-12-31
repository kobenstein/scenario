// Part 5a, 5.01 to 5.29: who it lets in. The lamp that was always on, the first minute from the other side, two words through every closed door, and one word more.
import { lin, mix, s2, trace, xo } from '../../../../bausatz/index.mjs';
import { joins } from '../lib/joins.mjs';
import { into } from '../lib/s3_parts.mjs';
import {
  bedside, blindOpens, bothSides, boxTips, family, foldsAreHills, fromYourBed, intoTheCave, LEAP, lightRings, noBiggerJob, onTheMat, squeezesBack, stripesAreSlats,
} from '../lib/s5a_parts.mjs';

const way = (lead, dur, fn) => ({ k: 'fn', lead, dur, fn });
/** When a word is said, counted from the start of a row on */
const said = (s, row, word) => s.T.G(word, undefined, s.r(row) - 0.3);

/** 5.01 to 5.04: a light, a robot round it that falls away like blankets, his lamp, and the cave beside his bed */
function lamp(t, s) {
  const [not, robot, he, time, took, let_, inside] = [said(s, '5.02', 'Not'), said(s, '5.02', 'robot'), s.r('5.03'), said(s, '5.03', 'time'), s.r('5.04'), said(s, '5.04', 'let'), said(s, '5.04', 'in')];
  return {
    seen: s2(lin(not - 0.35, not + 0.12, t)),
    off: [0, 0.1, 0.2, 0.32, 0.42].map((late) => lin(robot - 0.12 + late, robot + 0.5 + late, t)),
    room: s2(lin(he - 0.02, he + 0.6, t)),
    way: s2(lin(time - 0.45, took + 0.35, t)),
    open: s2(lin(took - 0.05, took + 0.55, t)),
    roll: s2(lin(took + 0.1, inside, t)),
    warm: s2(lin(let_ - 0.02, inside + 0.2, t)),
  };
}

/** 5.05 to 5.07: the family up the stairs, the one in the shade, the light behind the paper that answers */
function wall(t, s) {
  const [like, still, out, reach, knock, inside, there] = [said(s, '5.05', 'like'), s.r('5.06'), said(s, '5.06', 'out'), said(s, '5.06', 'reach'), s.r('5.07'), said(s, '5.07', 'in'), said(s, '5.07', 'there')];
  return {
    sun: lin(s.a - 0.5, like + 0.75, t),
    up: s2(lin(like + 0.5, still + 0.2, t)),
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

export default () => [
  { id: '5.01', screen: [930, 425, 60], out: way(0.4, 1.15, (ctx, u, a, b) => intoTheCave(ctx, u, a, b)), draw: (ctx, t, s) => bedside(ctx, t, lamp(t, s)) },
  { id: '5.05', draw: (ctx, t, s) => family(ctx, t, wall(t, s)), out: way(0.12, 0.85, (ctx, u, a, b, t, s) => (u < 1 ? fromYourBed(ctx, t, { ...bed(t, s.T), drop: u, wall: a }) : b(ctx))) },
  { id: '5.08', out: way(0.2, 0.95, (ctx, u, a, b) => stripesAreSlats(ctx, u, a, b)), draw: (ctx, t, s) => fromYourBed(ctx, t, bed(t, s.T)) },
  {
    id: '5.09', out: way(0.35, 1.0, (ctx, u, a, b) => into(ctx, u, a, b, { from: [560, 700, 420], to: [960, 610, 1000], open: [0.1, 0.98], mask: (q, o) => { const [w, h] = [mix(420, 1300, s2(lin(0, 0.5, o))), mix(3, 760, s2(lin(0.12, 1, o)))]; const [x, y] = [mix(560, 960, s2(lin(0, 0.7, o))), mix(700, 610, s2(lin(0, 0.7, o)))]; trace(q, [[x - w, y + 0.16 * w - h], [x + w, y - 0.16 * w - h], [x + w, y - 0.16 * w + h], [x - w, y + 0.16 * w + h]]); } })),
    draw(ctx, t, s) {
      const [best, machines] = [said(s, '5.09', 'best'), said(s, '5.09', 'machines')];
      blindOpens(ctx, t, { tilt: (i) => lin(s.a + 0.62 + 0.09 * i, s.a + 0.98 + 0.09 * i, t), up: lin(best + 0.4, best + 1, t), him: s2(lin(best + 0.75, machines + 0.05, t)), wake: s2(lin(machines, machines + 0.4, t)), near: lin(s.a, s.b, t) });
    },
  },
  {
    id: '5.10', out: way(0.3, 1.25, (ctx, u, a, b) => foldsAreHills(ctx, u, a, b)),
    draw(ctx, t, s) {
      const [sq, all, itself, nobody, hand_] = [said(s, '5.10', 'squeeze'), said(s, '5.10', 'all'), said(s, '5.10', 'itself'), said(s, '5.11', 'nobody'), said(s, '5.11', 'hand')];
      const press = 0.6 * Math.sin(3.2 * (t - sq)) * lin(sq + 0.4, sq + 0.7, t) * (1 - lin(all, itself, t));
      squeezesBack(ctx, t, {
        hold: 0.06 * Math.sin(1.6 * t) * (1 - lin(sq - 0.3, sq, t)) + s2(lin(sq - 0.12, sq + 0.5, t)), press, near: lin(s.a, s.b, t),
        empty: s2(lin(all - 0.12, itself + 0.62, t)), yours: s2(lin(nobody - 0.08, nobody + 0.62, t)), drain: s2(lin(nobody + 0.45, hand_ + 0.4, t)),
      });
    },
  },
  {
    id: '5.12', out: way(0.35, 1.0, (ctx, u, a, b) => lightRings(ctx, u, a, b)),
    draw(ctx, t, s) {
      const [bigger, job, being, no, machine, one] = [said(s, '5.12', 'bigger'), said(s, '5.12', 'job'), said(s, '5.12', 'being'), said(s, '5.12', 'no machine'), said(s, '5.12', 'machine'), said(s, '5.13', 'one')];
      const up = (at) => lin(at, at + 0.3, t);
      noBiggerJob(ctx, t, {
        names: { dishes: up(bigger - 0.05), laundry: up(bigger + 0.17), bathroom: up(job + 0.08), being: up(being + 0.2) },
        grow: lin(job + 0.15, being + 0.55, t), two: s2(lin(no - 0.35, no + 0.1, t)), near: s2(lin(no - 0.5, machine + 0.75, t)),
        climb: lin(machine + 0.2, s.b + 0.9, t) * 0.5 + 0.12 * lin(machine - 0.1, machine, t), going: 1, points: s2(lin(one - 0.35, one + 0.1, t)),
      });
    },
  },
  {
    id: '5.14', out: way(0.4, 1.0, (ctx, u, a, b) => boxTips(ctx, u, a, b)),
    draw(ctx, t, s) {
      const [rings, again, socks, ready] = [said(s, '5.14', 'rings'), said(s, '5.15', 'again'), said(s, '5.15', 'socks'), said(s, '5.15', 'ready')];
      onTheMat(ctx, t, { ring: t - rings + 0.35, lamp: s2(lin(again - 0.12, again + 0.3, t)), here: s2(lin(again - 0.35, again - 0.1, t)), wiggle: Math.sin(11 * (t - socks)) * Math.sin(Math.PI * lin(socks, ready + 0.2, t)), near: lin(s.a, s.b, t) });
    },
  },
  {
    id: '5.16',
    draw(ctx, t, s) { const [time, stay, are] = [said(s, '5.16', 'time'), said(s, '5.16', 'stay'), said(s, '5.16', 'are')]; bothSides(ctx, t, { reach: s2(lin(time + 0.05, stay - 0.1, t)) * (1 - s2(lin(stay + 0.12, are - 0.2, t))), near: lin(s.a, s.b, t) }); },
  },
];
