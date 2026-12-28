// The hook, rows H.01 to H.13: everybody looked and saw nothing. docs/shots.md says what each row shows, lib/hook_*.mjs how it looks. Here is only when it happens.
import { lin, mix, q4, s2, xo } from '../../../../bausatz/index.mjs';
import { toTheMeadow } from '../lib/hook_ash.mjs';
import { asTheScan, overYourHeads, turnSheet } from '../lib/hook_behind.mjs';
import { archive, standUp } from '../lib/hook_files.mjs';
import { toYourFeet, underYourFeet } from '../lib/hook_ground.mjs';
import { meadow } from '../lib/hook_meadow.mjs';
import { exam, intoTheOval, layDownThePage, lookAtScan, roof, toTheClinic } from '../lib/hook_parts.mjs';
import { toThePath, underTheScan } from '../lib/hook_path.mjs';
import { tipUp, volcano } from '../lib/hook_volcano.mjs';
import { parking } from '../lib/parking.mjs';

/** A way into the next shot. start and end are the seconds at which it leaves and lands */
const way = (lead, dur, draw) => ({
  k: 'fn', lead, dur, fn: (ctx, u, before, after, t, s) => draw(ctx, u, { t, s, start: s.b - lead, end: s.b - lead + dur }),
});

/** H.01: YOU CAN'T SEE THIS ONE YET, every word when it is said. Then it has to stand for 0.8 seconds before we take off */
const cannotSee = (s) => {
  const [cannot, see, it, yet] = [s.w("can't see"), s.w('see it'), s.w('it yet'), s.w('yet')];
  return [['YOU', cannot - 0.2], ['CAN’T', cannot], ['SEE', see], ['THIS', it - 0.05], ['ONE', it + 0.02], ['YET', yet - 0.04]].map(([w, t]) => ({ w, t, e: t + 0.24 }));
};

/**
 * H.01: we walk towards the star from the first picture on, and at once its lights try to light the one in the middle: it flickers, goes out, and the star sinks with it.
 * On "thirty" the lights come back one by one, and the second time the glints find nothing in the middle
 */
const WALK = 7.2; // seconds
const starry = (t, s) => {
  const count = s.w('thirty') - 0.1;
  return { list: cannotSee(s), push: t / WALK, count, miss: count + 2.15, tries: count - 1.5 };
};

/** H.02: the slice slides out on "yours" and stands before "just the same", so that YOURS can be read */
const two = (t, s) => {
  const [yours, same] = [s.w('yours'), s.w('just the same')];
  const lands = same - 0.12;
  return { pull: q4(lin(yours - 0.5, same - 0.08, t)), out: xo(lin(yours - 0.1, yours + 0.3, t)), rise: lin(yours + 0.28, lands, t), land: t - lands, said: t - lands + 0.12 };
};

/** H.03: paper rustles on "crinkly paper", the lines hold still on "normal" */
const reading = (t, s) => {
  const [crinkly, read, normal] = [s.w('crinkly'), s.w('read the'), s.w('normal')];
  const rustle = Math.max(s2(lin(crinkly - 0.1, crinkly + 0.1, t)) * (1 - s2(lin(crinkly + 0.75, crinkly + 1.2, t))), 0.7 * s2(lin(read + 0.5, read + 0.6, t)) * (1 - s2(lin(read + 0.9, read + 1.15, t))));
  const drift = 0.22 * s2(lin(s.a + 0.72, normal + 0.1, t)); // the camera never quite stands, also between two rustles
  return { push: mix(drift, 1, s2(lin(read - 0.4, normal + 0.1, t))), rustle, settle: lin(normal - 0.55, normal + 0.12, t) };
};

/** H.04: you walk through the word, and the shadow leaps on "good news" */
const calling = (t, s) => {
  const [call, good] = [s.w('call home'), s.w('good news')];
  return { at: [540 + 112 * (t - s.a), 668], calling: s2(lin(call - 0.25, call + 0.2, t)), leaps: [[call + 0.6, 0.4], good - 0.06, good + 0.68] };
};

/** H.05 and H.06: what happens in the archive on which word */
const filing = (s) => ({
  on: s.w('scan on your screen'), called: s.w('normal'), away: s.w('put away'), shut: s.we('in a file') + 0.07, grow: s.we('in a file') + 0.45,
  leave: s.w('machine went back'), stop: s.w('this one'), saw: s.w('saw what'), see: s.w("can't see"),
});

/** H.07: he leans in on "straight at it", you do the same on "just like you". The next shot takes over the same picture PRE seconds before its first word */
const PRE = 0.41;
const looking = (s) => ({ straight: s.w('straight at it'), like: s.w('just like you'), lift: s.w('so what else') - PRE });
/** H.08 and H.09: the first folder glows on "else", the thirtieth on "missed", then the camera dives, and the tag swings in before "for one": it has to hang still for a second */
const leaving = (s) => ({ straight: 0, like: 0, lift: s.w('so what else') - PRE, first: s.w('else') - 0.04, all: s.w('missed') - 0.06, down: s.we('missed') - 0.32, tips: s.w('whole book') - 0.16, name: s.w('for one') - 0.1 });

/** H.10: the mountain blows on "burned", the town goes dark on "black", the flank slides off before "the words still inside" */
const erupting = (s) => ({ burned: s.w('burned it'), black: s.w('black'), slip: s.w('with the words') + 0.02, words: s.w('words still') + 0.12, inside: s.w('inside') });

/** H.11: one sheep after the other, 2 and 3 turn to gold on "hiding", and on "past all your life" the camera draws back and the whole sky does */
const asleep = (s) => ({ first: s.a + 1.49, hiding: s.w('hiding'), past: s.w('past'), life: s.we('your life') });

/** H.12: the camera has arrived before "this scan", and a shimmer runs once round the planet on "then you'll see it" */
const LEAVE_BED = 0.4;
const atLast = (s) => ({ land: s.a + 1.05, word: s.w('this scan'), see: s.w("then you'll") });

/** H.13: your foot comes down on "feet", and on "thirty" we go down through the crack */
const treading = (s) => ({ step: s.w('feet with'), dive: s.w('thirty') + 0.04 });

export default () => [
  {
    id: 'H.01',
    draw: (ctx, t, s) => roof(ctx, t, starry(t, s)),
    out: way(0.12, 1.08, (ctx, u, { t, s, end }) => intoTheOval(ctx, u, t, { from: starry(t, s), end })),
  },
  {
    id: 'H.02',
    draw: (ctx, t, s) => lookAtScan(ctx, t, two(t, s)),
    out: way(0.4, 1.12, (ctx, u, { t, s, start }) => toTheClinic(ctx, u, t, (c, more) => lookAtScan(c, start, { ...two(start, s), ...more }))),
  },
  {
    id: 'H.03',
    draw: (ctx, t, s) => exam(ctx, t, reading(t, s)),
    out: (next) => way(0.55, 1.15, (ctx, u, { t, start, end }) => layDownThePage(ctx, u, t, { push: 1, from: start, lying: (c) => parking(c, end, calling(end, next.s)) })),
  },
  {
    id: 'H.04',
    draw: (ctx, t, s) => parking(ctx, t, calling(t, s)),
    out: (next) => way(0.5, 1.14, (ctx, u, { t, s }) => standUp(ctx, u, t, { walk: calling(t, s), when: filing(next.s) })),
  },
  {
    id: 'H.05', // runs through H.06
    draw: (ctx, t, s) => archive(ctx, t, filing(s)),
    out: (next) => way(0.57, 1.05, (ctx, u, { t, s, end }) => turnSheet(ctx, u, t, { when: filing(s), next: looking(next.s), end })),
  },
  { id: 'H.07', draw: (ctx, t, s) => asTheScan(ctx, t, looking(s)) },
  {
    id: 'H.08', // runs through H.09, one ride
    pre: PRE,
    draw: (ctx, t, s) => overYourHeads(ctx, t, leaving(s)),
    out: (next) => way(0.06, 1.1, (ctx, u, { t, s }) => tipUp(ctx, u, t, { book: leaving(s), when: erupting(next.s) })),
  },
  {
    id: 'H.10',
    draw: (ctx, t, s) => volcano(ctx, t, erupting(s)),
    out: (next) => way(0.42, 1.3, (ctx, u, { t, s, start, end }) => toTheMeadow(ctx, u, t, { start, end, volcano: erupting(s), meadow: asleep(next.s) })),
  },
  {
    id: 'H.11',
    draw: (ctx, t, s) => meadow(ctx, t, asleep(s)),
    out: (next) => way(LEAVE_BED, 1.45, (ctx, u, { t, s, start }) => toThePath(ctx, u, t, { start, meadow: asleep(s), path: atLast(next.s) })),
  },
  {
    id: 'H.12',
    draw: (ctx, t, s) => underTheScan(ctx, t, atLast(s)),
    out: (next) => way(0.35, 1.3, (ctx, u, { t, s }) => toYourFeet(ctx, u, t, { path: atLast(s), ground: treading(next.s) })),
  },
  {
    id: 'H.13',
    draw: (ctx, t, s) => underYourFeet(ctx, t, treading(s)),
    fast: (s) => [[treading(s).dive + 0.3, treading(s).dive + 1.4]],
    out: (next) => next.wayIn, // row 1.01 makes the seam its joint, see SEAM in lib/hook_ground.mjs
  },
];
