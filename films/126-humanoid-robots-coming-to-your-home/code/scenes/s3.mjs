// Part 3, 3.01 to 3.48: who may look. The board that turns in the rain, the door you open or don't, seven thousand strangers, and a thing on two legs that can fall.
import { bk, lin, mix, s2, spring, xo } from '../../../../bausatz/index.mjs';
import { endlessWall } from '../lib/doorwall.mjs';
import { backstage, between, chainDoor, chestLook, dispenser, faded, homeInChest, placed, quietVacuum, READ_THIS, ringer, sandwichMan, sendAway, steering, strangers, subscribe, youInside } from '../lib/s3_parts.mjs';

const TAU = 2 * Math.PI;
/** When a word is said, counted from the start of a row on */
const said = (s, row, word) => s.T.G(word, undefined, s.r(row) - 0.3);

/** 3.04 to 3.07 in one breath: he comes towards us, we go into his chest and down through the floors */
function walkIn(t, s) {
  const [whole, chest, stairs, dogs, pills] = ['whole', 'chest', 'stairs', 'dog', 'pills'].map(chestLook);
  const [piece, five, six, seven] = [said(s, '3.04', 'piece'), s.r('3.05'), s.r('3.06'), s.r('3.07')];
  if (t < piece - 0.3) return { ...whole, k: whole.k * (1 + 0.05 * (t - s.a)) };
  const from = { ...whole, k: whole.k * (1 + 0.05 * (piece - 0.3 - s.a)) };
  if (t < five - 0.55) return between(from, chest, s2(lin(piece - 0.3, piece + 0.9, t)));
  if (t < six - 0.22) return between(chest, stairs, s2(lin(five - 0.55, five + 0.12, t)));
  if (t < seven - 0.22) return between(stairs, dogs, s2(lin(six - 0.22, six + 0.1, t)));
  return between(dogs, pills, s2(lin(seven - 0.22, seven + 0.14, t)));
}

/** 3.10, 3.11: two short tugs, then the whole roll comes, and on "read" it stands still at the paragraph */
function unrolled(t, s) {
  const [rest, past, next, read] = [said(s, '3.10', 'rest'), said(s, '3.10', 'past'), said(s, '3.11', 'Next'), said(s, '3.11', 'read')];
  const pulls = [[rest - 0.1, 0.28, 150], [rest + 0.42, 0.3, 260]].map(([from, dur, way]) => way * s2(lin(from, from + dur, t)));
  const run = lin(rest + 0.85, next + 0.35, t);
  const shown = 320 + pulls[0] + pulls[1] + (READ_THIS - 730) * s2(run) ;
  return { out: Math.min(1500, shown), shown, tug: Math.sin(Math.PI * run) ** 0.6 * (run > 0 && run < 1 ? 1 : 0), warm: s2(lin(read - 0.1, read + 0.5, t)), hold: s2(lin(s.a, s.a + 0.5, t)), past };
}

/** 3.12, 3.13: chain off, handle down, light. Then everything backwards */
function doorPlay(t, s) {
  const [open, door, or, dont] = [said(s, '3.12', 'open'), said(s, '3.12', 'door'), s.r('3.13'), said(s, '3.13', "don't")];
  const slide = s2(lin(s.a + 0.15, open + 0.08, t)); // the knob goes to the hole
  const drop = s2(lin(open + 0.08, open + 0.32, t));
  const wide = s2(lin(door - 0.12, door + 0.5, t)) * (1 - s2(lin(or - 0.05, dont + 0.12, t)));
  const back = lin(dont + 0.1, dont + 0.75, t);
  const chain = back > 0 ? (back < 0.4 ? 0.35 * s2(back / 0.4) : mix(0.35, 1, s2(lin(0.45, 1, back)))) : drop > 0 ? 0.35 * (1 - drop) : mix(1, 0.35, slide);
  return {
    chain, open: 0.34 * wide, handle: s2(lin(door - 0.32, door - 0.05, t)) * (1 - s2(lin(dont - 0.05, dont + 0.2, t))), swing: Math.exp(-2 * Math.max(0, t - open - 0.3)) * Math.sin(8 * (t - open - 0.3)) * lin(open + 0.3, open + 0.4, t) * (1 - back),
    hold: lin(s.a + 0.1, door - 0.35, t),
  };
}

/** 3.23, 3.24: he pushes the stick, it drives an eight; he pushes again, and all of them drive it */
function drives(t, s) {
  const [own, he, self, sud, reach, seven] = [said(s, '3.23', 'because'), said(s, '3.23', 'he'), said(s, '3.23', 'himself'), said(s, '3.24', 'suddenly'), said(s, '3.24', 'reach'), said(s, '3.24', 'seven')];
  const rounds = 0.02 + 0.1 * s2(lin(s.a + 0.2, own, t)) + 0.22 * Math.max(0, t - he + 0.1) * lin(he - 0.1, he + 0.6, t) + 0.05 * Math.max(0, t - reach);
  const a = rounds * TAU;
  const busy = s2(lin(he - 0.35, he - 0.1, t));
  return { rounds, push: [busy * Math.cos(a), busy * 0.8 * Math.cos(2 * a)], twitch: busy, others: lin(sud + 0.1, seven + 0.35, t), count: lin(seven - 0.15, seven + 0.6, t), self };
}

/** 3.14 to 3.18 in one breath: one bell, all bells, all doors, your door */
function theWall(ctx, t, s) {
  const [ring, one, time, will, them, good, every, are, you] = [said(s, '3.14', 'ring'), said(s, '3.14', 'one'), said(s, '3.14', 'time'), said(s, '3.15', 'will'), said(s, '3.15', 'them'), said(s, '3.16', 'good'), said(s, '3.16', 'every'), s.r('3.17'), said(s, '3.17', 'you')];
  const back = s2(lin(time + 0.35, them + 0.1, t));
  const home = s2(lin(are - 0.75, are + 0.25, t));
  const start = { x: 0.62, y: 0.02, size: 640 * (300 / 640) ** (0.5 * lin(s.a, time + 0.6, t)), yaw: 0 };
  const cam = {
    x: mix(mix(start.x, 1.5, back), 0.25, home), y: mix(mix(start.y, -0.2, back), 0.05, home),
    size: start.size * (190 / start.size) ** back * (850 / 190) ** home, yaw: 58 * back * (1 - home), px: [mix(960, 560, back * (1 - home)), 540],
  };
  const far = (i, j) => Math.hypot(i - 1, 2.2 * j); // the wave runs out from the first bell
  const wave = (from, speed) => (i, j) => t - from - far(i, j) / speed - 0.08 * Math.sin(i * 5 + j * 3);
  const rings = wave(will - 0.1, 26);
  const opens = wave(good - 0.5, 20);
  const pressed = t - one;
  const wall = endlessWall({
    cam, hour: s2(lin(good - 0.5, every + 0.5, t)),
    bell: (i, j) => (i === 1 && j === 0 ? lin(one - 0.04, one + 0.05, t) : lin(0, 0.12, rings(i, j))),
    rung: (i, j) => (rings(i, j) >= 0 ? rings(i, j) : i === 1 && j === 0 && pressed >= 0 ? pressed % 1.6 : -1),
    open: (i, j) => (i === 0 && j === 0 ? 0.62 : 0.94) * s2(lin(0, 0.7, opens(i, j))),
    who: (c, i, j, spot) => { if (i === 1 && j === 0 && back < 1) faded(c, 1 - lin(0.75, 1, back), (q) => ringer(q, t, spot, s2(lin(ring - 0.3, one, t)))); },
  });
  wall.draw(ctx, t);
  if (home > 0.3) {
    const sub = s.r('3.18');
    youInside(ctx, t, wall.at(0, 0), 1 - lin(sub + 0.2, sub + 0.5, t));
    const plate = wall.at(0, 0, 0.6, 0.56);
    subscribe(ctx, t, { x: plate.x, y: plate.y, w: 0.54 * plate.h }, { grow: lin(you - 0.05, you + 0.4, t), near: lin(sub - 0.35, sub + 0.2, t), since: t - sub - 0.24 });
  }
}

export default () => [
  {
    id: '3.01',
    draw(ctx, t, s) {
      const [november, turned, may] = [said(s, '3.02', 'November'), said(s, '3.02', 'turned'), said(s, '3.03', 'may')];
      const wet = s2(lin(s.r('3.02') - 0.5, november + 0.4, t));
      const half = t < may - 0.4 ? s2(lin(turned - 0.45, may - 0.32, t)) : 1;
      sandwichMan(ctx, t, {
        near: 1 - s2(lin(s.a + 0.5, s.a + 3.4, t)), wet, turn: half, shake: 0.05 * Math.exp(-3 * Math.max(0, t - may + 0.32)) * Math.sin(9 * Math.max(0, t - may + 0.32)),
        hatter: t - s.a - 1.6, umbrella: t - s.r('3.02') - 0.9,
      });
    },
  },
  {
    id: '3.04',
    draw(ctx, t, s) { homeInChest(ctx, t, { look: walkIn(t, s), way: 150 * Math.max(0, t - s.a + 1), open: 0.82 }); },
  },
  {
    id: '3.08',
    draw(ctx, t, s) {
      const [send, away, only, stops] = [said(s, '3.08', 'send'), said(s, '3.08', 'away'), said(s, '3.09', 'only'), said(s, '3.09', 'stops')];
      sendAway(ctx, t, {
        point: bk(lin(send - 0.35, send + 0.15, t), 1.3), turn: s2(lin(away - 0.25, away + 0.85, t)), lit: lin(away + 0.1, stops + 0.3, t),
        out: 0.55 * lin(away + 0.35, stops, t), jam: 2.4 * lin(stops, stops + 0.05, t) * Math.exp(-2.5 * Math.max(0, t - stops)),
      });
    },
  },
  {
    id: '3.10',
    draw(ctx, t, s) {
      const read = said(s, '3.11', 'read');
      placed(ctx, [960, 700], 1 + 0.2 * s2(lin(read - 0.5, read + 0.9, t)), [960, 700], (c) => dispenser(c, t, unrolled(t, s)));
    },
  },
  {
    id: '3.12',
    draw(ctx, t, s) {
      chainDoor(ctx, t, doorPlay(t, s));
    },
  },
  {
    id: '3.14',
    draw(ctx, t, s) { theWall(ctx, t, s); },
  },
  {
    id: '3.19',
    draw(ctx, t, s) {
      const [share, soon, wait, pin] = [said(s, '3.20', 'share'), said(s, '3.20', 'soon'), s.r('3.21'), said(s, '3.21', 'pinned')];
      const come = s2(lin(share - 0.45, share + 0.35, t));
      const swing = 0.34 * Math.exp(-1.5 * Math.max(0, t - share - 0.3)) * Math.cos(5.2 * (t - share - 0.3)) * lin(share - 0.2, share + 0.3, t);
      const [near, up] = [s2(lin(share - 0.35, soon - 0.1, t)), s2(lin(wait - 0.25, wait + 0.65, t))];
      backstage(ctx, t, {
        lamp: lin(share + 0.12, share + 0.3, t), swing, come, note: lin(wait - 0.05, pin - 0.12, t), pinned: t - pin,
        cam: { x: mix(mix(960, 1520, near), 1128, up), y: mix(mix(540, 520, near), 402, up), zoom: mix(mix(1 + 0.03 * lin(s.a, share, t), 1.62, near), 2.05, up) },
      });
    },
  },
  { id: '3.22', draw(ctx, t, s) { quietVacuum(ctx, t, { out: s2(lin(s.a - 0.1, s.b - 0.25, t)) }); } },
  { id: '3.23', draw(ctx, t, s) { steering(ctx, t, drives(t, s)); } },
  {
    id: '3.25',
    draw(ctx, t, s) {
      const [homes, cameras, mics, four, land] = [said(s, '3.25', 'homes'), said(s, '3.25', 'cameras'), said(s, '3.25', 'microphones'), said(s, '3.26', 'twenty-four'), said(s, '3.26', 'countries')];
      strangers(ctx, t, { rise: 0.06 * lin(s.a, four, t) + 0.94 * lin(four - 0.55, four + 0.45, t), there: lin(s.a - 0.1, homes, t), live: lin(cameras - 0.1, cameras + 0.8, t), hears: t - mics, count: lin(four + 0.2, land + 0.1, t) });
    },
  },
];
