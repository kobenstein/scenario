// The first half of the hook: H.01 to H.10. The things in it are drawn in lib/hook_parts.mjs.
import { bk, c3o, kf, lin, mix, P, q4, ring, s2, spoken, type, words } from '../../../../bausatz/index.mjs';
import { atTheBell, bathroom, bedroom, dive, hourBack, inTheDrop, pillsAndDoor, quietStreet, slits, stillThere, throughTheScrew, throughTheWardrobe, toTheBell, toTheBlind, toTheWardrobe, waving } from '../lib/hook_parts.mjs';
import { joins } from '../lib/joins.mjs';

// ── H.01 · he scrubs your bathroom window, and stops ──
const title = (t, s) => (c) => {
  type(c, 'A ROBOT IN YOUR', 64, 187, { size: 130 });
  type(c, 'BATHROOM', 58, 372, { size: 220, color: P.g1 });
  words(c, t, spoken(s.T, 'it just', 'froze', s.a), 64, 557, { size: 150, dur: 0.3 });
};
const froze = (s) => s.w('froze');
const push = (t) => 1.3 * s2(lin(-2, 7, t));
const room = (ctx, t, s, options) => bathroom(ctx, t, { froze: froze(s), letters: title(t, s), near: push(t), ...options });
const DIVE = { lead: 0.5, dur: 1.2 };
/** The bathroom at the start of the flight into the drop: s = helpers of H.01 */
const still = (T) => (c) => {
  const s = { T, a: 0, w: (phrase) => T.G(phrase, 0, 0) };
  room(c, froze(s) + 1.1, s, { hanging: false });
};

export default (T) => [
  {
    id: 'H.01',
    draw(ctx, t, s) { room(ctx, t, s); },
    fast: (s) => [[0, froze(s)]],
    out: {
      k: 'fn', ...DIVE,
      fn(ctx, u, before, after, t, s) { dive(ctx, u, { t, picture: quietStreet(), live: (c) => room(c, t, s, { hanging: false }), still: still(T) }); },
    },
  },
  // ── H.02 · in the hanging drop a whole street has started cleaning ──
  {
    id: 'H.02',
    draw(ctx, t, s) { inTheDrop(ctx, t, { still: still(s.T), ...dropNow(t, s) }); },
    out: {
      k: 'fn', lead: 0.55, dur: 1.15,
      fn(ctx, u, before, after, t, s) {
        const from = dropNow(t, s);
        toTheBell(ctx, u, before, { t, from, bellNow: after, picture: hourBack(from, s2(lin(0.25, 0.75, u))) });
      },
    },
  },
  // ── H.03 · the drop is the bell now, and in its dome stands who rings ──
  {
    id: 'H.03',
    draw(ctx, t, s) { ringing(ctx, t, s); },
    out: {
      k: 'fn', lead: 0.5, dur: 1.2,
      fn(ctx, u, before, after, t, s) { toTheWardrobe(ctx, u, (c, aside) => ringing(c, t, s, { aside }), after); },
    },
  },
  // ── H.04, H.05 · one bedroom, cut in two: left for a human, right for a robot ──
  {
    id: 'H.04',
    draw(ctx, t, s) { bedrooms(ctx, t, s); },
    fast: (s) => [[s.w('robot') - 0.1, s.w('robot') + 0.9], [s.w('make') - 0.1, s.w('make') + 0.5]],
    out: {
      k: 'fn', lead: 0.4, dur: 1.25,
      fn(ctx, u, before, after, t, s) { throughTheWardrobe(ctx, u, { t, room: (c) => bedrooms(c, t, s, { body: false }) }); },
    },
  },
  // ── H.06 · the pills in front of our nose, your daughter far behind them ──
  {
    id: 'H.06',
    draw(ctx, t, s) { pillsAndDoor(ctx, t, { focus: down(t, s), creep: onwards(t - s.a - 0.85) }); },
    out: {
      k: 'fn', lead: 0.72, dur: 1.15,
      fn(ctx, u, before, after, t, s) { toTheBlind(ctx, u, before, { rattle: t - s.b - 0.12 }); },
    },
  },
  // ── H.07, H.08 · a blind that is none: the slits in his back ──
  {
    id: 'H.07',
    draw(ctx, t, s) { blind(ctx, t, s); },
    out: {
      k: 'fn', lead: 0.55, dur: 1.4,
      fn(ctx, u, before, after) { throughTheScrew(ctx, u, { back: before, floor: after }); },
    },
  },
  // ── H.09, H.10 · he still stands there, and you wave back ──
  {
    id: 'H.09',
    draw(ctx, t, s) {
      stillThere(ctx, t, { ...waving(t, s.w('wave')), near: s2(lin(s.a, s.b + 1, t)) });
    },
    out: joins['H.10'],
  },
];
/** The sun goes out of the slits one after another, and while it goes the metal gets its own light. The camera draws back, the last screw pulls tight */
function blind(ctx, t, s) {
  const [see, gone, machine] = [s.w('see'), s.we('it'), s.w('machine')];
  const away = mix(q4(lin(gone - 0.2, machine + 0.3, t)), s2(lin(gone - 0.25, machine + 0.4, t)), 0.8);
  slits(ctx, {
    light: (i) => 1 - s2(lin(0, 0.3, t - see - ((gone - see - 0.3) * i) / 6)),
    away, dark: 1 - s2(lin(gone - 0.45, machine + 0.05, t)), rattle: t - s.a - 0.12,
    screw: 0.12 + 0.88 * lin(machine - 0.1, machine + 0.45, t), sweep: mix(-1, 0.7, s2(lin(gone, s.b, t))),
  });
}
/** Seconds that a slow movement has run: starts softly, then goes on evenly */
const onwards = (x, soft = 0.2) => (x <= 0 ? 0 : x < soft ? (x * x) / (2 * soft) : x - soft / 2);
/** From the pills to the door at the end of the corridor, 0..1 */
const down = (t, s) => 0.94 * q4(lin(s.w('daughter') - 0.3, s.w('daughter') + 0.7, t)) + 0.06 * lin(s.w('daughter'), s.b + 0.5, t);

/** He leans in, takes aim, pushes, and lets go again */
function ringing(ctx, t, s, options) {
  const rang = s.w('rang');
  const press = s2(lin(rang - 0.06, rang + 0.05, t)) * (1 - 0.8 * s2(lin(rang + 0.42, rang + 0.65, t)));
  const finger = kf(t, [[s.a + 0.35, 0], [rang - 0.28, 0.93, q4], [rang - 0.12, 0.9, s2], [rang + 0.02, 1, s2], [rang + 0.42, 1, s2], [rang + 1, 0.9, s2]]);
  atTheBell(ctx, t, { press, finger, rung: t > rang ? t - rang : null, lean: s2(lin(s.a + 0.3, s.a + 1, t)), reach: finger, near: s2(lin(s.a - 0.5, s.b + 0.4, t)), ...options });
}

/** One blow against the doors: v = seconds after it */
const blow = (v) => (v <= 0 ? 0 : v < 0.07 ? s2(v / 0.07) : Math.exp(-(v - 0.07) * 8));
/** You press the doors shut, they burst, the bed flies open, you shrug */
function bedrooms(ctx, t, s, options) {
  const [split, burst, make] = [s.r('H.05') - 0.04, s.w('robot') + 0.08, s.w('make') - 0.05];
  const press = s.w('tidied');
  const wild = t - make;
  bedroom(ctx, t, {
    human: lin(s.w('human') - 0.05, s.w('human') + 0.6, t), robot: lin(split + 0.12, split + 0.75, t),
    shade: q4(lin(split - 0.1, split + 0.42, t)),
    push: 0.12 + 0.88 * s2(lin(press - 0.1, press + 0.4, t)) + 0.1 * ring(t - press - 0.3, 2.6, 3),
    thump: [0.36, 0.76, 1.08].reduce((sum, at) => sum + blow(t - press - at), 0), since: t > burst ? t - burst : null, thrown: c3o(lin(burst, burst + 0.42, t)),
    made: wild <= 0 ? 1 : 1 - bk(lin(0, 0.72, wild) ** 1.3, 1.1),
    shrug: bk(lin(make + 0.5, make + 0.84, t), 1.3), ...options,
  });
}

/** The world in the drop swings round, its water swings after it. Nothing of it moves before the flight into it is over */
function dropNow(t, s) {
  const arrived = s.a - DIVE.lead + DIVE.dur;
  const since = Math.max(0, t - arrived);
  return {
    turn: Math.PI * (1 - s2(lin(0.04, 0.96, since)) - 0.06 * ring(since - 0.82, 1.1, 3)),
    wob: 0.2 + 0.8 * lin(0, 0.3, since) * (1 - lin(0.9, 1.8, since)),
    working: since, bright: (t - s.w('cleaning') + 0.3) / (s.we('homes') + 0.4 - s.w('cleaning')),
    swell: 1 + 0.03 * s2(lin(arrived, s.b, t)),
  };
}
