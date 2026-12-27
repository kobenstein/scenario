// Part 1a, rows 1.01 to 1.34: places twenty-nine to twenty-five. Every place has a file of its own with its things and its pictures, here they only come together and get their seconds.
import { coastRoad, restSpot, roadSwells, tearsOpen, whaleRide } from '../lib/s1a_coast.mjs';
import { cardToClick, fromBelow, sleepers, vowels } from '../lib/s1a_deep.mjs';
import { closedLips, closesIn, openAt, openLips, outOfTheSeam } from '../lib/s1a_quake.mjs';
import { way } from '../lib/s1a_parts.mjs';
import { fiveRecords, goldenFoot, rollsUp } from '../lib/s1a_records.mjs';

// ── the seconds of each place, from the words ──
const silent = (s) => ({ rise: s.w('that an earthquake') });
const played = (s) => ({ start: s.r('1.02'), computer: s.w('computer') + 0.1, records: s.w('records'), five: s.w('five') + 0.35, weeks: s.w('weeks'), three: s.w('three'), quiet: s.w('quietly'), strange: s.w('strangely'), end: s.b + 0.6 });
const opens = (s) => ({ open: s.w('announce') - 0.62 });
const listening = (s) => ({ start: s.a - 0.5, california: s.w('california'), back: s.w('now there') - 0.2, listen: s.w('listen'), end: s.b - 0.42 });
const riding = (s) => ({ start: s.a, under: s.w('lives') + 0.2, breath: s.w('ocean') + 0.25, end: s.b + 0.6 });
const asleep = (s) => ({ start: s.w('make') - 0.05, words: [s.w('clicking'), s.w('clicking', 1), s.w('all')] });
const oneClick = (s) => ({ a: s.w('vowels'), i: s.w('in there') });
const empty = (s) => ({ start: s.a - 0.1, pops: [s.w('we don'), s.w('know'), s.w('yet') - 0.05, s.w('yet') + 0.3, s.w('don') + 0.1] });

export default (T) => [
  {
    id: '1.01',
    wayIn: way(0.1, 1.3, (ctx, u, how) => outOfTheSeam(ctx, u, how)),
    draw: (ctx, t, s) => closedLips(ctx, t, silent(s)),
    out: (next) => way(0.42, 1.3, (ctx, u, how) => rollsUp(ctx, u, how, played(next.s), { seam: 560, turf: 214 })),
  },
  {
    id: '1.02', // and 1.03
    draw: (ctx, t, s) => fiveRecords(ctx, t, played(s)),
    out: (next) => way(0.5, 1.15, (ctx, u, how) => closesIn(ctx, u, how, { foot: goldenFoot(how.start, played(how.s)), open: openAt(how.t, opens(next.s).open) })),
  },
  {
    id: '1.04',
    draw: (ctx, t, s) => openLips(ctx, t, opens(s)),
    out: (next) => way(0.45, 1.1, (ctx, u, how) => tearsOpen(ctx, u, how, { t: how.t, open: openAt(how.t, opens(how.s).open), when: listening(next.s) })),
  },
  {
    id: '1.05',
    draw: (ctx, t, s) => coastRoad(ctx, t, listening(s)),
    out: (next) => way(0.42, 1.15, (ctx, u, how) => roadSwells(ctx, u, how, riding(next.s), listening(how.s))),
  },
  { id: '1.06', draw: (ctx, t, s) => whaleRide(ctx, t, riding(s), ON_ROAD(T)) },
  { id: '1.07', draw: (ctx, t, s) => sleepers(ctx, t, asleep(s)) },
  { id: '1.11', pre: 0.76, screen: [980, 250, 760], fromClip: way(0.05, 0.8, cardToClick), draw: (ctx, t, s) => vowels(ctx, t, oneClick(s)) },
  { id: '1.14', draw: (ctx, t, s) => fromBelow(ctx, t, empty(s)) },
];
/** The seconds of the road for the picture after it */
const ON_ROAD = (T) => { const start = T.G('Nobody can warn'); const next = T.G('Number twenty-nine'); return { start: start - 0.5, california: T.G('California yet'), back: T.G('now there', 0, start) - 0.2, listen: T.G('listen for'), end: next - 0.42 }; };
export { restSpot };
