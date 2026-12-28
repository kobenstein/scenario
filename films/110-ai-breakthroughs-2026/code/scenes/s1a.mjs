// Part 1a, rows 1.01 to 1.34: places twenty-nine to twenty-five. Every place has a file of its own with its things and its pictures, here they only come together and get their seconds.
import { lin, mix, s2 } from '../../../../bausatz/index.mjs';
import { attic, clicksToCable } from '../lib/s1a_attic.mjs';
import { clicksWall, lineToGround, patchToCard } from '../lib/s1a_clicks.mjs';
import { coastRoad, roadSwells, sinksDown, tearsOpen, whaleRide } from '../lib/s1a_coast.mjs';
import { cardToClick, clipWater, fromBelow, sleepers, vowels } from '../lib/s1a_deep.mjs';
import { halvesToHeads, steamToBubbles, twoHeads } from '../lib/s1a_heads.mjs';
import { barkWall, lineOnWall, pageToTree, toTheWall, treeThenStairs } from '../lib/s1a_lungs.mjs';
import { breakfast, parrotsToPapers } from '../lib/s1a_papers.mjs';
import { parrots,surfaceToCable } from '../lib/s1a_parrots.mjs';
import { familyPhoto, openingsToHalves } from '../lib/s1a_photo.mjs';
import { hallToStone, playing, scratching } from '../lib/s1a_board.mjs';
import { filmToField, manyLines } from '../lib/s1a_field.mjs';
import { gridToHall, inTheHall } from '../lib/s1a_hall.mjs';
import { folderToHall, museum } from '../lib/s1a_museum.mjs';
import { plateToSign, pumpNight } from '../lib/s1a_pump.mjs';
import { onPaper, tabletToPaper } from '../lib/s1a_paper.mjs';
import { onTheSofa, SCREEN, stoneToTablet } from '../lib/s1a_sofa.mjs';
import { crackToGleam, driveway } from '../lib/s1a_street.mjs';
import { closedLips, closesIn, openAt, openLips, outOfTheSeam } from '../lib/s1a_quake.mjs';
import { daysPass, dusk, foliage, way } from '../lib/s1a_parts.mjs';
import { fiveRecords, goldenFoot, rollsUp } from '../lib/s1a_records.mjs';

// ── the seconds of each place, from the words ──
const silent = (s) => ({ start: s.a + 0.02, rise: s.w('that an earthquake'), crumble: s.w('without') });
const played = (s) => ({ start: s.r('1.02'), computer: s.w('computer') + 0.1, records: s.w('records'), five: s.w('five') + 0.35, weeks: s.w('weeks'), three: s.w('three'), quiet: s.w('quietly'), strange: s.w('strangely'), end: s.b + 0.6 });
const opens = (s) => ({ open: s.w('announce') - 0.62 });
const listening = (s) => ({ start: s.a - 0.5, california: s.w('california'), back: s.w('now there') - 0.2, listen: s.w('listen'), end: s.b - 0.42 });
const riding = (s) => ({ start: s.a, under: s.w('lives') + 0.2, breath: s.w('ocean') + 0.25, end: s.b + 0.6 });
const asleep = (s) => ({ start: s.w('make') - 0.05, words: [s.w('clicking'), s.w('clicking', 1), s.w('all')] });
const hears = (s) => ({ start: s.a, name: s.a + 0.46, begus: s.a + 0.89, linguist: s.w('linguist'), berkeley: s.w('berkeley'), software: s.w('software'), listen: s.w('listen') });
const leaning = (s) => ({ start: s.a, runs: s.a - 2, pull: s.w('thing') + 0.32, fall: s.w('sure') + 0.3 });
const oneClick = (s) => ({ a: s.w('vowels'), i: s.w('in there') });
const torn = (s) => ({ split: s.w('split'), ninety: s.w('ninety'), million: s.w('million'), years: s.w('years'), ago: s.w('ago') });
const sings = (s) => ({ start: s.a, good: s.w('good'), morning: s.w('morning') });
const empty = (s) => ({ start: s.a - 0.1, pops: [s.w('we don') + 0.04, s.w('know') + 0.02, s.w('know') + 0.24, s.w('yet') + 0.04, s.w('we don') + 0.22] });
const copying = (s) => ({ start: s.a, first: s.w('programs') - 0.42, step: 0.285, rise: s.w('repeat') + 0.35, vowel: s.w('vowels'), shut: s.w('weren') + 0.05 });
const reading = (s) => ({ start: s.a, news: s.w('news') });
const scarred = (s) => ({ start: s.a, slowly: s.w('slowly'), scars: s.w('scars'), flight: s.w('flight'), much: s.w('too much') });
const knocking = (s) => ({ found: s.w('found'), weak: s.w('weak'), spot: s.w('spot'), drug: s.w('drug'), aimed: s.w('aimed'), there: s.w('that spot'), phases: [s.w('now in') - 0.02, s.w('its final'), s.w('final') + 0.1], testing: s.w('trials') });
const polished = (s) => ({ start: s.a, price: s.w('fifty'), now: s.r('1.21') + 0.05, sixty: s.w('sixty'), down: s.r('1.22') - 0.42, number: s.w('twenty-seven') });
const emptied = (s) => ({ start: s.a, one: s.w('good') - 0.2, good: s.w('good'), answer: s.w('answer'), falls: s.w('become') - 0.1, cheaper: s.w('cheaper'), less: s.w('less than') });
const looked = (s) => ({ start: s.a, second: s.w('second'), almost: s.w('almost'), everything: s.w('everything') });
const hung = (s) => ({ start: s.a });
const cut = (s) => ({ start: s.a, scratch: s.a + 0.34, ready: s.w('roman') - 0.08, roman: s.w('roman'), times: s.w('times'), heads: [0, 1, 2, 3].map((i) => s.w('roman') + 0.2 + 0.43 * i) });
const played2 = (s, start) => ({ start, played: s.w('played'), changing: s.w('changing'), until: s.w('until'), fit: s.w('fit'), spots: s.w('spots'), worn: s.w('worn') });
const lost = (s) => ({ start: s.a, likely: s.w('likely'), board: s.w('board'), tonight: s.w('tonight'), lose: s.w('lose'), online: s.w('online') });

// ── where the light falls in each picture: [how much the rest goes dark, x, y]. The clip and the last picture of the part stay as they are ──
const lights = (T) => ({
  1.08: () => [0.6, 1300, 560],
  1.09: (t, s) => [0.75 * (1 - lin(leaning(s).fall - 0.5, leaning(s).fall, t)), 960, 480],
  1.12: () => [0.55, 720, 480],
  1.13: () => [0.95, 900, 480],
  1.14: () => [0.7, 1060, 300],
  1.15: () => [0.6, 1250, 620],
  1.17: () => [0.95, 900, 560],
  1.18: () => [1, 900, 420],
  1.19: (t, s) => { // the light goes with the line over the dark wall, until it has found the place
    const when = knocking(s);
    return [mix(0.95, 0.5, s2(lin(when.spot, when.spot + 0.9, t))), lineOnWall(t, when).x, 540];
  },
  '1.20': () => [0.7, 860, 520],
  1.23: () => [0.35, 700, 500],
  1.24: () => [1, 900, 640],
  1.25: () => [0.75, 760, 660],
  1.26: () => [0.75, 960, 480],
  1.27: () => [0.75, 1000, 480],
  1.28: () => [0.95, 960, 540],
  1.29: (t) => [1, mix(900, 1420, s2(lin(onSheet(T).many, onSheet(T).pairs, t))), 480], // and moves over to the number that counts
  1.32: (t) => [1 * (1 - s2(lin(peppered(T).spilled, peppered(T).wins, t))), 960, 480],
});
/** A tree in the wind outside the picture throws its shadow into it, from one second to another */
const treeShade = (ctx, t, [from, to], options) => foliage(ctx, t, { count: 34, size: [90, 210], flat: 0.6, sway: 2.2, ...options, a: (options.a ?? 0.22) * s2(lin(from, from + 0.5, t)) * (1 - s2(lin(to - 0.4, to, t))) });
/** Lays that light over every picture, and over the ways between them the one on its way to the next */
function lit(T, shots) {
  const table = lights(T);
  const of = (shot, t, s) => (shot ? table[shot.id]?.(t, s) : null);
  let deep = 0; // a way draws the pictures on both of its sides, they must not get it twice
  const under = (draw, ctx, light) => {
    deep++;
    draw();
    deep--;
    const [a] = light;
    if (!deep && a > 0) dusk(ctx, light);
  };
  return shots.map((shot, i) => ({
    ...shot,
    draw: (ctx, t, s, ...more) => under(() => shot.draw(ctx, t, s, ...more), ctx, of(shot, t, s) ?? [0]),
    ...(shot.out && i < shots.length - 1 && {
      out: (next, ...rest) => {
        const how = shot.out(next, ...rest);
        return {
          ...how,
          fn: (ctx, u, before, after, t, s, ...more) => {
            const [a, b] = [of(shot, t, s), of(shots[i + 1], t, next.s)];
            const [from, to] = [a ?? [0, ...(b ?? [0, 960, 520]).slice(1)], b ?? [0, ...(a ?? [0, 960, 520]).slice(1)]];
            under(() => how.fn(ctx, u, before, after, t, s, ...more), ctx, from.map((v, k) => mix(v, to[k], u)));
          },
        };
      },
    }),
  }));
}

export default (T) => lit(T, [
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
  {
    id: '1.06',
    draw: (ctx, t, s) => whaleRide(ctx, t, riding(s), onRoad(T)),
    out: (next) => way(0.36, 1.2, (ctx, u, how) => sinksDown(ctx, u, how, asleep(next.s))),
  },
  {
    id: '1.07',
    draw: (ctx, t, s) => sleepers(ctx, t, asleep(s)),
    out: (next) => way(0.4, 1.15, (ctx, u, how) => clicksToCable(ctx, u, how, hears(next.s), asleep(how.s).start, (c) => sleepers(c, how.t, { start: asleep(how.s).start }, { clicks: false }))),
  },
  {
    id: '1.08',
    draw: (ctx, t, s) => attic(ctx, t, hears(s)),
    out: () => way(0.4, 1.05, lineToGround),
  },
  {
    id: '1.09',
    draw: (ctx, t, s) => {
      const when = leaning(s);
      clicksWall(ctx, t, when);
      treeShade(ctx, t, [when.start + 0.5, when.fall], { area: [-120, 60, 1500, 640], colour: '#4a1f40', a: 0.26, seed: 9 });
    },
    out: () => way(0.5, 0.5, (ctx, u, how) => patchToCard(ctx, u, how, clipWater, leaning(how.s)), 0.05),
  },
  {
    id: '1.11',
    pre: 0.76,
    screen: [980, 250, 760],
    fromClip: way(0.05, 0.8, cardToClick),
    draw: (ctx, t, s) => vowels(ctx, t, oneClick(s)),
    out: (next) => way(0.12, 1.05, (ctx, u, how) => openingsToHalves(ctx, u, how, oneClick(how.s), torn(next.s))),
  },
  {
    id: '1.12',
    draw: (ctx, t, s) => {
      const when = torn(s);
      familyPhoto(ctx, t, when);
      treeShade(ctx, t, [when.split - 0.7, when.ago + 0.3], { area: [700, -80, 1300, 900], colour: '#0c211c', a: 0.2, seed: 12 });
      daysPass(ctx, 0.05 + 0.62 * (t - when.ninety), 0.5 * s2(lin(when.ninety - 0.2, when.ninety + 0.3, t)) * (1 - s2(lin(when.ago - 0.05, when.ago + 0.35, t)))); // ninety million years
    },
    out: () => way(0.35, 1.1, (ctx, u, how) => halvesToHeads(ctx, u, how, torn(how.s)), 0.05),
  },
  {
    id: '1.13',
    draw: (ctx, t, s) => twoHeads(ctx, t, sings(s)),
    out: () => way(0.3, 1.1, steamToBubbles),
  },
  {
    id: '1.14',
    draw: (ctx, t, s) => fromBelow(ctx, t, empty(s)),
    out: (next) => way(0.35, 1.1, (ctx, u, how) => surfaceToCable(ctx, u, how, copying(next.s))),
  },
  {
    id: '1.15', // and 1.16
    draw: (ctx, t, s) => parrots(ctx, t, copying(s)),
    out: (next) => way(0.3, 1.1, (ctx, u, how) => parrotsToPapers(ctx, u, how, copying(how.s), reading(next.s)), 0.04),
  },
  {
    id: '1.17',
    draw: (ctx, t, s) => breakfast(ctx, t, reading(s)),
    out: (next) => way(0.35, 1.2, (ctx, u, how) => pageToTree(ctx, u, how, reading(how.s), scarred(next.s))),
  },
  {
    id: '1.18',
    draw: (ctx, t, s) => treeThenStairs(ctx, t, scarred(s)),
    out: () => way(0.3, 1.0, toTheWall),
  },
  {
    id: '1.19',
    draw: (ctx, t, s) => barkWall(ctx, t, knocking(s)),
    out: (next) => way(0.2, 1.15, (ctx, u, how) => crackToGleam(ctx, u, how, polished(next.s))),
  },
  {
    id: '1.20', // to 1.22
    draw: (ctx, t, s) => {
      const when = polished(s);
      driveway(ctx, t, when);
      treeShade(ctx, t, [when.start + 0.9, when.sixty], { area: [-120, 560, 1500, 600], colour: '#2c204c', a: 0.32, seed: 20, sway: 3.2 });
    },
    out: (next) => way(0.2, 1.1, (ctx, u, how) => plateToSign(ctx, u, how, polished(how.s), emptied(next.s))),
  },
  {
    id: '1.23',
    draw: (ctx, t, s) => pumpNight(ctx, t, emptied(s)),
    out: () => way(0.35, 1.2, filmToField),
  },
  {
    id: '1.24',
    draw: (ctx, t, s) => manyLines(ctx, t, looked(s)),
    out: (next) => way(0.35, 1.2, (ctx, u, how) => folderToHall(ctx, u, how, looked(how.s), (c, stones) => manyLines(c, how.t, looked(how.s), { stones, without: true }), hung(next.s))),
  },
  {
    id: '1.25',
    draw: (ctx, t, s) => museum(ctx, t, hung(s)),
    out: () => way(0.35, 1.05, (ctx, u, how) => hallToStone(ctx, u, how, hung(how.s))),
  },
  { id: '1.26', draw: (ctx, t, s) => { const when = cut(s); scratching(ctx, t, when); daysPass(ctx, 0.05 + 0.55 * (t - when.times), 0.4 * s2(lin(when.times - 0.1, when.times + 0.4, t)), { lean: 0.6 }); } }, // centuries go by. The ad break follows, so nothing leads out of it
  {
    id: '1.27',
    pre: T.G('So two', 0, T.MR(1)) - T.MR(1),
    draw: (ctx, t, s) => {
      const when = played2(s, T.MR(1));
      playing(ctx, t, when);
      const age = t - when.start;
      daysPass(ctx, 0.12 + 0.2 * age + 0.022 * age * age, 0.55 * (1 - s2(lin(when.until + 0.1, when.fit + 0.1, t))), { lean: 0.6 }); // they play on day and night, faster and faster
    },
    out: (next) => way(0.1, 1.0, (ctx, u, how) => stoneToTablet(ctx, u, how, lost(next.s))),
  },
  {
    id: '1.28',
    draw: (ctx, t, s) => onTheSofa(ctx, t, lost(s)),
    out: () => way(0.35, 0.95, (ctx, u, how) => tabletToPaper(ctx, u, how, SCREEN)),
  },
  {
    id: '1.29', // to 1.31
    draw: (ctx, t) => onPaper(ctx, t, onSheet(T)),
    out: () => way(0.3, 1.1, (ctx, u, how) => gridToHall(ctx, u, how, peppered(T)), 0.06),
  },
  {
    id: '1.32', // to 1.34
    draw: (ctx, t) => {
      const when = peppered(T);
      inTheHall(ctx, t, when);
      daysPass(ctx, 0.05 + 0.5 * (t - when.eighty), 0.5 * s2(lin(when.eighty - 0.4, when.eighty + 0.1, t)) * (1 - s2(lin(when.computer - 0.3, when.computer + 0.3, t))), { lean: 0.2 }); // eighty years
    },
    out: (next) => next.wayIn,
  },
]);
/** The seconds of the sheet of paper, over three rows */
function onSheet(T) {
  const start = T.G('Grab a pencil');
  const at = (phrase) => T.G(phrase, 0, start);
  const number = at('twenty-five');
  const dots = at('dots on');
  return { start, pencil: at('pencil'), number, rise: number + 0.42, flat: dots + 0.1, dots, many: at('many'), pairs: at('pairs'), exactly: at('exactly'), inch: at('one inch'), apart: at('apart'), neat: at('neat'), grid: at('grid') };
}
/** The seconds of the hall, over three rows */
function peppered(T) {
  const start = T.G('So did the best');
  const at = (phrase, nth = 0) => T.G(phrase, nth, start);
  return { start, eighty: at('eighty'), years: at('years'), computer: at('computer'), spilled: at('spilled'), pepper: at('pepper', 1), wins: at('wins') };
}
/** The seconds of the road for the picture after it */
function onRoad(T) {
  const [start, next] = [T.G('Nobody can warn'), T.G('Number twenty-nine')];
  return { start: start - 0.5, california: T.G('California yet'), back: T.G('now there', 0, start) - 0.2, listen: T.G('listen for'), end: next - 0.42 };
}
