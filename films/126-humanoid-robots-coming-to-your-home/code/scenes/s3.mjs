// Part 3, 3.01 to 3.48: who may look. The board that turns in the rain, the door you open or don't, seven thousand strangers, and a thing on two legs that can fall.
import { bk, lin, mix, s2, xo } from '../../../../bausatz/index.mjs';
import { endlessWall } from '../lib/doorwall.mjs';
import {
  aroundTheCloth, atTheFoot, overHisBed, backstage, besideHim, between, blackIsTheDoor, boardFalls, chainDoor, chestLook, dispenser, DROP, firstCloth, fullOfStrangers, gaze, gravity, heHangs, heShrinks, hisVacuum, homeInChest, into, KNOB, lampToMoon, legsCanWait, lightsOpen, LOW_SUN, nightFalls, oneDoor, onVault, outlineGrows, outOfHisChest, placed, pushPuppets, quietVacuum, READ_THIS, ringer, ringerInLight, roundTheEdge, sameCeiling, sameVacuum, sandwichMan, sendAway, shadowClimbs, SHAPES, SLOT, starAt, starsBurst, stateLine, steering, strangers, subscribe, throughTheWood, toHisDoor, underSofa, upAfterYou, vault, whyOpen, youHang, youInside,
} from '../lib/s3_parts.mjs';

const TAU = 2 * Math.PI;
const way = (lead, dur, fn) => ({ k: 'fn', lead, dur, fn });
/** When a word is said, counted from the start of a row on */
const said = (s, row, word) => s.T.G(word, undefined, s.r(row) - 0.3);

/** 3.30: the wheel of stars turns until it is locked */
const wheel = (t, s) => -((5 * TAU) / 12) * (1 - s2(lin(s.r('3.30') - 0.3, said(s, '3.30', 'locked') - 0.12, t)));

/** 3.30: "locked" shoots the bolts, "law" lights the seal */
function atTheVault(t, s) {
  const [locked, law] = [said(s, '3.30', 'locked'), said(s, '3.30', 'law')];
  const shot = (i) => xo(lin(locked - 0.06 + 0.018 * i, locked + 0.12 + 0.018 * i, t));
  const since = t - locked - 0.1;
  return { turn: wheel(t, s), shot, law: s2(lin(law - 0.1, law + 0.35, t)), jolt: since > 0 ? Math.exp(-9 * since) * Math.cos(50 * since) : 0, near: lin(s.r('3.30'), s.r('3.31'), t) };
}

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

/** 3.09: the slot under his visor, [x, y, half its width]. In the transition to 3.10 it becomes the slot of the phone, and in this share of the transition the cloth comes out of it */
const HIS_SLOT = [1210.6, 167.3, 44.3];
const OPENS = [0.46, 0.97];
const [LEAD, RIDE] = [0.5, 1.2];

/** 3.08, 3.09: on "send" your arm goes out, on "away" you shove after it and he turns to the door. It stays up until the photo sticks, then it sinks: outside they lie already */
function sentAway(t, s) {
  const [send, away, stops, next] = [said(s, '3.08', 'send'), said(s, '3.08', 'away'), said(s, '3.09', 'stops'), said(s, '3.09', 'next')];
  const shut = s.r('3.08') + 0.72;
  return {
    point: bk(lin(send - 0.3, send + 0.18, t), 1.3) * (1 - 0.72 * s2(lin(stops + 0.1, next + 0.35, t))), push: Math.sin(Math.PI * lin(away - 0.1, away + 0.42, t)) ** 0.8,
    turn: s2(lin(away - 0.05, away + 0.95, t)), lit: lin(away + 0.1, stops + 0.3, t), chest: 1 - s2(lin(shut, shut + 0.42, t)),
    out: 0.55 * lin(away + 0.35, stops, t), jam: 2.4 * lin(stops, stops + 0.05, t) * Math.exp(-2.5 * Math.max(0, t - stops)),
  };
}

/** 3.10, 3.11: two short tugs, then the whole roll comes, and on "read" it stands still at the paragraph */
function unrolled(t, s) {
  const [rest, next, read] = [said(s, '3.10', 'rest'), said(s, '3.11', 'Next'), said(s, '3.11', 'read')];
  const pulls = [[rest - 0.1, 0.28, 150], [rest + 0.42, 0.3, 260]].map(([from, dur, way]) => way * s2(lin(from, from + dur, t)));
  const run = lin(rest + 0.85, next + 0.35, t);
  const first = firstCloth(lin(...OPENS.map((u) => s.a - LEAD + u * RIDE), t));
  const shown = first + pulls[0] + pulls[1] + (READ_THIS - 730) * s2(run);
  return { out: Math.min(1500, shown), shown, tug: Math.sin(Math.PI * run) ** 0.6 * (run > 0 && run < 1 ? 1 : 0), warm: s2(lin(read - 0.1, read + 0.5, t)), hold: s2(lin(s.a + 0.18, s.a + 0.58, t)) };
}

/** 3.12, 3.13: chain off, handle down, light. Then everything backwards */
function doorPlay(t, s) {
  const [open, door, or, dont] = [said(s, '3.12', 'open'), said(s, '3.12', 'door'), s.r('3.13'), said(s, '3.13', "don't")];
  const slide = s2(lin(s.a + 0.15, open + 0.08, t)); // the knob goes to the hole
  const drop = s2(lin(open + 0.08, open + 0.32, t));
  const wide = s2(lin(door - 0.12, door + 0.5, t)) * (1 - s2(lin(or - 0.05, dont + 0.26, t)));
  const back = lin(dont + 0.28, dont + 0.9, t);
  const chain = back > 0 ? (back < 0.4 ? 0.35 * s2(back / 0.4) : mix(0.35, 1, s2(lin(0.45, 1, back)))) : drop > 0 ? 0.35 * (1 - drop) : mix(1, 0.35, slide);
  return {
    chain, open: 0.25 * wide, handle: s2(lin(door - 0.32, door - 0.05, t)) * (1 - s2(lin(dont - 0.05, dont + 0.2, t))), swing: Math.exp(-2 * Math.max(0, t - open - 0.3)) * Math.sin(8 * (t - open - 0.3)) * lin(open + 0.3, open + 0.4, t) * (1 - back),
    hold: lin(s.a + 0.1, door - 0.35, t),
  };
}

/** 3.22: it comes out from under your sofa */
const slidesOut = (t, s) => ({ out: s2(lin(s.r('3.22') - 0.1, s.r('3.23') - 0.25, t)) });

/** 3.23, 3.24: he pushes the stick, it drives an eight; he pushes again, and all of them drive it */
function drives(t, s) {
  const [own, he, sud, reach, seven] = [said(s, '3.23', 'because'), said(s, '3.23', 'he'), said(s, '3.24', 'suddenly'), said(s, '3.24', 'reach'), said(s, '3.24', 'seven')];
  const from = s.r('3.23'); // not s.a: the way into this picture asks as well
  const rounds = 0.02 + 0.16 * s2(lin(from + 0.2, own, t)) + 0.22 * Math.max(0, t - he + 0.1) * lin(he - 0.1, he + 0.6, t) + 0.05 * Math.max(0, t - reach);
  const a = rounds * TAU;
  const busy = s2(lin(he - 0.35, he - 0.1, t));
  const others = lin(sud + 0.1, seven + 0.35, t);
  return { rounds, close: lin(from, sud, t) * (1 - s2(others)), push: [busy * Math.cos(a), busy * 0.8 * Math.cos(2 * a)], twitch: busy, others, count: lin(seven - 0.15, seven + 0.6, t) };
}

/** 3.36: he keeps his balance at the end of the bed, and on "underneath" he tips far out over Henry and just catches himself */
function overTheBed(t, s) {
  const [a, worries, under] = [s.r('3.36'), said(s, '3.36', 'worries'), said(s, '3.36', 'underneath')];
  const over = s2(lin(under - 0.3, under + 0.16, t)) * (1 - s2(lin(under + 0.3, under + 0.86, t)));
  const more = s2(lin(worries, under, t)) * (1 - 0.7 * s2(lin(under + 0.5, under + 1, t)));
  return { sway: (0.55 + 0.45 * more) * Math.sin(3.1 * (t - a) + 0.4) * (1 - 0.6 * over), over, arms: 0.3 * more + 0.7 * s2(lin(under - 0.2, under + 0.12, t)) * (1 - s2(lin(under + 0.5, under + 1, t))), near: lin(a, s.r('3.37'), t) };
}

/** 3.37, 3.38: the one on wheels rolls to and fro until the thumb pushes, then it stands. The other one falls into itself */
function twoPuppets(t, s) {
  const [a, stop, wheels, freezes] = [s.r('3.37'), said(s, '3.37', 'stop'), said(s, '3.37', 'wheels'), said(s, '3.37', 'freezes')];
  const [again, walks, falls, on, patient] = [s.r('3.38'), said(s, '3.38', 'walks'), said(s, '3.38', 'collapses'), s.T.G('on', undefined, said(s, '3.38', 'collapses')), said(s, '3.38', 'patient')];
  const go = s2(lin(wheels - 0.5, again + 0.4, t));
  const slack = (at, dur) => { const u = lin(at, at + dur, t); return u * u * (1 + 0.12 * Math.sin(9 * Math.max(0, t - at - dur)) * Math.exp(-5 * Math.max(0, t - at - dur))); };
  const halt = freezes - 0.02; // here it stops dead, in the middle of its way
  const beat = 5.2 * (Math.min(t, halt) - halt) + 0.35;
  const jerk = t > halt ? 0.09 * Math.exp(-9 * (t - halt)) * Math.sin(26 * (t - halt)) : 0;
  return {
    cam: mix(mix(960, 890, lin(a, wheels, t)), 1640, s2(lin(walks + 0.15, falls - 0.15, t))), zoom: mix(1, 1.04, go),
    first: { way: lin(stop - 0.45, stop + 0.08, t) * (1 - lin(again - 0.5, again - 0.05, t)), pressed: s2(lin(freezes - 0.12, freezes, t)) },
    roll: 56 * Math.sin(beat), tilt: t < halt ? 0.05 * Math.sin(beat) : 0.05 * Math.sin(0.35) * Math.exp(-7 * (t - halt)) + jerk,
    second: { way: lin(again - 0.1, walks - 0.25, t), pressed: s2(lin(walks - 0.05, walks + 0.1, t)) },
    fold: [slack(falls - 0.05, 0.3), slack(falls + 0.1, 0.36), slack(on - 0.22, 0.42), slack(on + 0.1, 0.45)],
    wobble: 0.03 * Math.sin(3.1 * t) * (1 - lin(falls - 0.1, falls + 0.3, t)) + 0.05 * Math.sin(7 * (t - walks)) * lin(walks, falls, t) * (1 - lin(falls - 0.1, falls + 0.2, t)),
    quote: lin(falls - 0.75, falls - 0.1, t), lines: [falls, said(s, '3.38', 'anything'), said(s, '3.38', 'including'), patient - 0.1].map((at) => lin(at - 0.1, at + 0.15, t)), signed: 1, // whose words these are is on the card from the beginning
  };
}

/** 3.41, 3.42: on "step aside" the things step aside, one after the other, he doesn't. Then the pole rolls into the gap they left */
function atHisBed(t, s) {
  const [step, aside, robot, wheels] = [said(s, '3.41', 'step'), said(s, '3.41', 'aside'), s.r('3.42'), said(s, '3.42', 'wheels')];
  const off = (at) => 3.6 * lin(at, at + 0.75, t) ** 1.8;
  return { gone: { slippers: off(step + 0.12), table: off(aside + 0.12), stool: off(aside + 0.36) }, come: lin(robot + 0.05, wheels - 0.1, t), reach: s2(lin(wheels - 0.35, wheels + 0.25, t)), near: s2(lin(robot - 0.4, wheels, t)) };
}
/** 3.43 */
function atHisDoor(t, s) { const wait = said(s, '3.43', 'wait'); return { sag: bk(lin(wait - 0.1, wait + 0.35, t), 2), near: lin(s.r('3.43'), s.r('3.44'), t) }; }

/** 3.44 to 3.47 in one breath: his chest, his hands, his visor. Then we fall back into your garden, and he comes down on it, you in his visor */
function byNight(t, s) {
  const [a, controls, hands, full] = [s.r('3.44'), said(s, '3.44', 'controls'), said(s, '3.45', 'strangers'), said(s, '3.45', 'hands')];
  const [dark, behind, away, falls, you] = [said(s, '3.46', 'one'), said(s, '3.46', 'behind'), s.r('3.47'), said(s, '3.47', 'falls'), said(s, '3.47', 'you')];
  const tip = 1.42 * Math.sin((Math.PI / 2) * lin(falls + 0.12, you + 0.66, t) ** 1.6); // he comes to rest only when the dark has us
  return {
    near: 0.06 * lin(a, hands, t) + 0.94 * s2(lin(hands - 0.75, full - 0.1, t)) + s2(lin(dark - 0.75, behind - 0.15, t)) + 0.05 * lin(behind, away, t),
    steer: xo(lin(a + 0.95, controls + 0.1, t)), arms: s2(lin(controls + 0.25, hands - 0.15, t)), hands: lin(hands - 0.3, full - 0.05, t), full: lin(hands + 0.1, full + 0.7, t),
    legs: { amp: 0.5 * (1 - s2(lin(a + 0.2, a + 0.9, t))), ph: 0.5 + 0.5 * lin(a - 0.5, a + 0.9, t) }, leans: s2(lin(dark, away - 0.3, t)),
    back: s2(lin(away - 0.38, falls + 0.2, t)), lose: s2(lin(falls + 0.03, falls + 0.5, t)), rock: 0.13 * Math.sin(5.6 * (t - falls + 0.1)) * (1 - s2(lin(falls + 0.45, falls + 1.05, t))),
    tip, seen: s2(lin(you - 0.25, you + 0.15, t)),
  };
}

/** 3.14 to 3.18 in one breath: one bell, all bells, all doors, your door */
function theWall(ctx, t, s) {
  const [ring, one, time, will, them, good, day, every, are, you] = [said(s, '3.14', 'ring'), said(s, '3.14', 'one'), said(s, '3.14', 'time'), said(s, '3.15', 'will'), said(s, '3.15', 'them'), said(s, '3.16', 'good'), said(s, '3.16', 'day'), said(s, '3.16', 'every'), s.r('3.17'), said(s, '3.17', 'you')];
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
    cam, hour: s2(lin(good - 0.5, every + 0.5, t)), sun: s2(lin(good, day + 0.36, t)),
    bell: (i, j) => (i === 1 && j === 0 ? lin(one - 0.04, one + 0.05, t) : lin(0, 0.12, rings(i, j))),
    rung: (i, j) => (rings(i, j) >= 0 ? rings(i, j) : i === 1 && j === 0 && pressed >= 0 ? pressed % 1.6 : -1),
    open: (i, j) => (i === 0 && j === 0 ? 0.625 : 1) * s2(lin(0, 0.7, opens(i, j))),
    who: (c, i, j, spot) => {
      if (i !== 1 || j !== 0 || home > 0) return;
      if (back < 1) ringer(c, t, spot, s2(lin(ring - 0.3, one, t)));
      else ringerInLight(c, them + 0.1, spot, lin(0.1, 0.8, opens(1, 0)));
    },
  });
  wall.draw(ctx, t);
  if (home > 0.3) {
    const sub = s.r('3.18');
    youInside(ctx, t, wall.at(0, 0), 1 - lin(sub + 0.2, sub + 0.5, t), s2(lin(0.36, 0.86, home)), wall.at(0, 0, 0.21, 0).x);
    const plate = wall.at(0, 0, 0.6, 0.56);
    subscribe(ctx, t, { x: plate.x, y: plate.y, w: 0.54 * plate.h }, { grow: lin(you - 0.05, you + 0.65, t), near: lin(sub - 0.45, sub + 0.2, t), since: t - sub - 0.24 });
  }
}

export default () => [
  {
    id: '3.01', out: way(0.35, 1.2, boardFalls),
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
    id: '3.04', out: way(0.5, 1.25, (ctx, u, a, b, t, s) => outOfHisChest(ctx, u, a, b, t, sentAway(t, s))),
    draw(ctx, t, s) { homeInChest(ctx, t, { look: walkIn(t, s), way: 150 * Math.max(0, t - s.a + 1), open: 0.82 }); },
  },
  {
    id: '3.08', out: way(LEAD, RIDE, (ctx, u, a, b) => into(ctx, u, a, b, { from: HIS_SLOT, to: SLOT, open: OPENS, mask: aroundTheCloth })),
    draw(ctx, t, s) { sendAway(ctx, t, sentAway(t, s)); },
  },
  {
    id: '3.10', out: way(0.5, 1.2, (ctx, u, a, b) => into(ctx, u, a, b, { from: [925, 806, 500], to: [1190, 636, 160], shape: SHAPES.box(9, 0.3), glow: '#ffd08a' })),
    draw(ctx, t, s) {
      const read = said(s, '3.11', 'read');
      placed(ctx, [960, 700], 1 + 0.2 * s2(lin(read - 0.5, read + 0.9, t)), [960, 700], (c) => dispenser(c, t, unrolled(t, s)));
    },
  },
  {
    id: '3.12', out: way(0.4, 1.2, (ctx, u, a, b) => throughTheWood(ctx, u, a, b, { from: [1500, 760], to: [500, 700] })),
    draw(ctx, t, s) {
      chainDoor(ctx, t, doorPlay(t, s));
    },
  },
  {
    id: '3.14', out: way(0.45, 1.3, roundTheEdge),
    draw(ctx, t, s) { theWall(ctx, t, s); },
  },
  {
    id: '3.19', out: way(0.5, 1.3, (ctx, u, a, b, t, s) => lampToMoon(ctx, u, a, b, (c, more) => quietVacuum(c, t, { ...slidesOut(t, s), ...more }))),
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
  { id: '3.22', out: way(0.5, 1.2, (ctx, u, a, b, t, s) => { const his = drives(t, s); sameVacuum(ctx, u, a, b, { sofa: underSofa(t, slidesOut(t, s).out), his: hisVacuum(his), room: (c) => steering(c, t, { ...his, alone: true }), dur: 1.2 }); }), draw(ctx, t, s) { quietVacuum(ctx, t, slidesOut(t, s)); } },
  { id: '3.23', out: way(0.45, 1.2, (ctx, u, a, b) => lightsOpen(ctx, u, a, b, { from: [1108, 760], to: [948, 772] })), draw(ctx, t, s) { steering(ctx, t, drives(t, s)); } },
  {
    id: '3.25', out: way(0.45, 1.2, (ctx, u, a, b) => into(ctx, u, a, b, { from: [476, 676, 18], to: [KNOB[0], KNOB[1], 46], shape: SHAPES.oval(1), glow: '#ffe9a8' })),
    draw(ctx, t, s) {
      const [homes, cameras, mics, four, land] = [said(s, '3.25', 'homes'), said(s, '3.25', 'cameras'), said(s, '3.25', 'microphones'), said(s, '3.26', 'twenty-four'), said(s, '3.26', 'countries')];
      strangers(ctx, t, { rise: 0.06 * lin(s.a, four, t) + 0.94 * lin(four - 0.55, four + 0.45, t), there: lin(s.a - 0.1, homes, t), live: lin(cameras - 0.1, cameras + 0.8, t), hears: t - mics, count: lin(four + 0.2, land + 0.1, t) });
    },
  },
  {
    id: '3.27', out: way(0.45, 1.15, (ctx, u, a, b, t, s) => starsBurst(ctx, u, a, b, t, { from: s.r('3.30') - 0.45, dur: 1.15, star: (i, at) => { const v = atTheVault(at, s); return onVault(starAt(i, v.turn, 0), v.near); }, steel: (c) => vault(c, t, { ...atTheVault(t, s), stars: 0 }) })),
    draw(ctx, t, s) {
      const [broken, just, wide, shut, since] = [said(s, '3.27', 'broken'), said(s, '3.28', 'just'), said(s, '3.28', 'open'), said(s, '3.29', 'shut'), said(s, '3.29', 'since')];
      const gives = s.r('3.28') - 0.02; // the wood gives way under the first touch
      const slam = shut + 0.06;
      const tap = (at, back, deep) => { const u = lin(at - 0.16, at, t); const v = lin(at, at + 0.2, t); return u < 1 ? (back + deep) * (u * u) : (back + deep) * (1 - s2(v)); };
      const out = s2(lin(slam - 0.5, slam - 0.12, t));
      const dx = -130 + tap(gives, 130, 0) + tap(just + 0.12, 60, 160) + tap(wide + 0.12, 60, 160) - 60 * out + (t > slam ? tap(since - 0.02, 190, 0) + tap(since + 0.3, 190, 0) : 0);
      const [inn, knocked] = [lin(gives, gives + 0.62, t), t - slam];
      oneDoor(ctx, t, {
        open: t < slam ? (bk(inn, 0.9)) * (1 - lin(slam - 0.17, slam, t) ** 2) : 0,
        fist: [dx, 14 * Math.sin(1.6 * t) * 0.3], lift: s2(lin(s.a - 0.15, broken - 0.1, t)) * (1 - s2(lin(s.b - 0.3, s.b + 0.35, t))), rim: 1 - lin(s.b - 0.42, s.b - 0.34, t), // the light flies away, and he takes his hand down
        leaves: t - gives - 0.05, fallen: knocked >= 0 ? knocked : -1, jolt: knocked >= 0 ? Math.exp(-7 * knocked) * Math.cos(46 * knocked) : 0, zoom: 1.02,
      });
    },
  },
  {
    id: '3.30', out: way(0.45, 0.95, (ctx, u, a, b, t, s) => into(ctx, u, a, b, { from: onVault(starAt(3, 0, 1), lin(s.a, s.b, t)), to: LOW_SUN, shape: SHAPES.star, glow: '#ffd97a' })),
    draw(ctx, t, s) { vault(ctx, t, atTheVault(t, s)); },
  },
  {
    id: '3.31', out: way(0.34, 1.05, (ctx, u, a, b) => into(ctx, u, a, b, { from: [1030, 778, 70], to: [DROP.x, DROP.y, DROP.r], shape: SHAPES.drop, glow: '#fff0b8' })),
    draw(ctx, t, s) {
      const state = said(s, '3.31', 'state');
      stateLine(ctx, t, { roll: s2(lin(s.a - 0.35, state - 0.12, t)), open: lin(state - 0.02, state + 0.3, t), near: lin(s.a, s.b, t) });
    },
  },
  {
    id: '3.32', out: way(0.6, 0.98, upAfterYou),
    draw(ctx, t, s) {
      const [law, grav, tile, feet, go, out] = [said(s, '3.32', 'law'), said(s, '3.32', 'gravity'), said(s, '3.33', 'tile'), said(s, '3.33', 'feet'), said(s, '3.33', 'go'), said(s, '3.33', 'out')];
      const lets = grav - 0.32;
      const lands = tile - 0.12;
      gravity(ctx, t, { heavy: lin(law, lets, t), fall: lin(lets, lands, t) ** 1.75, hit: t - lands, step: lin(feet - 0.3, go - 0.12, t), slip: t - out + 0.12 });
    },
  },
  {
    id: '3.34', out: way(0.4, 1.2, outlineGrows),
    draw(ctx, t, s) { const [half, second] = [said(s, '3.34', 'half'), said(s, '3.34', 'second')]; youHang(ctx, t, { words: lin(half - 0.1, second, t) * (1 - lin(s.b - 0.42, s.b - 0.18, t)), near: lin(s.a, s.b, t) }); },
  },
  {
    id: '3.35', out: way(0.5, 1.2, shadowClimbs),
    draw(ctx, t, s) { const half = said(s, '3.35', 'half'); heHangs(ctx, t, { grow: s2(lin(half - 0.6, s.b, t)), near: lin(s.a, s.b, t) }); },
  },
  {
    id: '3.36', out: way(0.45, 1.25, (ctx, u, a, b, t, s) => heShrinks(ctx, u, a, b, t, { bed: overTheBed(t, s), puppets: twoPuppets(t, s) })),
    draw(ctx, t, s) { overHisBed(ctx, t, overTheBed(t, s)); },
  },
  {
    id: '3.37', out: way(0.6, 0.95, (ctx, u, a, b) => into(ctx, u, a, b, { from: [850, 800, 125], to: [960, 800, 940], shape: SHAPES.blanket, open: [0.45, 1] })),
    draw(ctx, t, s) { pushPuppets(ctx, t, twoPuppets(t, s)); },
  },
  { id: '3.39', out: way(0.2, 0.9, (ctx, u, a, b) => gaze(ctx, u, a, b, 1, -0.05)), draw(ctx, t, s) { const [w, p] = [said(s, '3.39', 'Henry'), said(s, '3.39', 'patient')]; const up = lin(w - 0.1, p + 0.04, t) ** 2; atTheFoot(ctx, t, { there: false, shadow: 0.02 + 0.98 * up, dim: up, near: lin(s.a, s.b, t) }); } },
  { id: '3.40', out: way(0.5, 1.0, (ctx, u, a, b) => gaze(ctx, u, a, b, -1, -0.03)), draw(ctx, t, s) { const [more, twenty] = [said(s, '3.40', 'more'), said(s, '3.40', 'twenty')]; const turns = [s.a + 0.6, more + 0.06, twenty + 0.1]; sameCeiling(ctx, t, { which: turns.reduce((sum, at) => sum + lin(at, at + 0.3, t), 0), turned: t - (turns.findLast((at) => t >= at + 0.15) ?? -99) - 0.15, words: lin(more - 0.1, more + 0.3, t), near: lin(s.a, s.b, t) }); } },
  { id: '3.41', out: way(0.7, 0.95, (ctx, u, a, b, t, s) => toHisDoor(ctx, u, a, b, t, { bed: atHisBed(t, s), door: atHisDoor(t, s) })), draw(ctx, t, s) { besideHim(ctx, t, atHisBed(t, s)); } },
  { id: '3.43', out: way(0.3, 1.1, (ctx, u, a, b, t, s) => nightFalls(ctx, u, a, b, t, { door: atHisDoor(t, s), night: byNight(t, s) })), draw(ctx, t, s) { legsCanWait(ctx, t, atHisDoor(t, s)); } },
  { id: '3.44', out: way(0.3, 1.1, (ctx, u, a, b) => blackIsTheDoor(ctx, u, a, b, [995, 544])), draw(ctx, t, s) { fullOfStrangers(ctx, t, byNight(t, s)); } },
  {
    id: '3.48',
    draw(ctx, t, s) { const [open, door] = [said(s, '3.48', 'open'), said(s, '3.48', 'door')]; whyOpen(ctx, t, { up: s2(lin(s.a + 0.3, open - 0.05, t)), out: lin(door + 0.95, door + 1.65, t), dark: s2(lin(door + 1.35, s.a + 3.6, t)) }); },
  },
];
