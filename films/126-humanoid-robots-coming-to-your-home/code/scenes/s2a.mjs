// Part 2a, 2.01 to 2.28: the teachers. A show flat in India, mangoes in Chennai, and a pat on a towel that nobody programmed.
import { bk, clamp, glide, lin, mix, openInto, s2, spring } from '../../../../bausatz/index.mjs';
import { flat, roll } from '../lib/flat.mjs';
import { FOLD } from '../lib/hands_fold.mjs';
import { BATH_FIELD, bathTowel, besideTheWindow, CHALK_FIELD, drawingTable, emptyHand, eveningGlass, hourOfMango, leaflet, houseWall, mangoBoard, ownHands, paperWall, patAndDial, throughFan, towelClass, watchedBy } from '../lib/s2a_parts.mjs';

/** When a word is said, counted from the start of a row on */
const said = (s, row, word) => s.T.G(word, undefined, s.r(row) - 0.3);
/** How many slices are off: four cuts, slow enough to see the knife work */
const sliced = (t, s) => clamp((t - s.r('2.07') - 0.35) / 1.15, 0, 4);

/**
 * 2.13 and 2.14 in one breath: she folds, and pats it twice while you hear "hands". Her hands become his while they rest in the air, he opens the towel again and folds it the same way.
 * Returns the options of besideTheWindow(). At the end of its pats the hand is where it was before them, so the time of the gesture may go back from there.
 */
function folding(t, s) {
  const start = said(s, '2.13', 'hands') + 0.12 - FOLD.touch[0];
  const change = start + FOLD.done - 0.3;
  const open = change + 0.45;
  const again = open + 0.95;
  const sec = t < open ? Math.min(FOLD.done, t - start) : t < again ? mix(FOLD.over, 0.25, s2(lin(open, again, t))) : Math.min(FOLD.over, 0.25 + (t - again) * 1.02);
  return { sec, robot: lin(change, change + 0.9, t), later: lin(change, change + 1.1, t) };
}

/** 2.15 and 2.16: he pats it on "a little pat", and once more when nobody programmed it */
const patTime = (t, s) => {
  const [first, second] = [said(s, '2.15', 'pat') - 0.32, said(s, '2.16', 'pat') - 0.24];
  return t < second - 0.6 ? t - first : t - second;
};

/** 2.19 to 2.21 in one breath: he cuts like her, the knife slips on "if it works", he grabs after the mango and has nothing */
function falling(ctx, t, s) {
  const [own, works, watching, may, enough] = [said(s, '2.19', 'own'), said(s, '2.20', 'works'), s.r('2.21'), said(s, '2.21', 'may'), said(s, '2.21', 'enough')];
  const slip = works - 0.06;
  const grab = may - 0.12;
  ownHands(ctx, t, {
    cuts: Math.max(0, (t - s.r('2.19') - 0.2) / 0.92), slide: lin(own - 0.55, own + 0.15, t), slip: t < slip ? null : t - slip,
    pan: 1920 * s2(lin(slip + 0.35, watching + 0.35, t)), grab: t < grab ? null : t - grab,
  });
  if (t > watching - 0.4) emptyHand(ctx, t, { reach: lin(watching - 0.35, grab, t), close: lin(grab - 0.1, grab + 0.12, t), turn: lin(may + 0.2, enough + 0.2, t) });
}

export default (T) => [
  { id: '1.68', draw(ctx) { ctx.fillRect(0, 0, 1920, 1080); } },
  // ── 2.01 · a finished flat where nobody lives ──
  {
    id: '2.01',
    draw(ctx, t, s) {
      flat(ctx, t, { tilt: 1 - s2(lin(s.a + 0.15, s.a + 1.75, t)), drift: 0.05 * (t - s.a), lizard: s2(lin(s.w('nobody') - 0.3, s.b + 0.2, t)) });
    },
  },
  {
    id: '2.02',
    draw(ctx, t, s) {
      flat(ctx, t, { paper: 'flowers' });
      roll(ctx, 900, { paper: 'dots' });
    },
  },
  // ── 2.03 · she folds a towel, and then she folds it again ──
  {
    id: '2.03',
    draw(ctx, t, s) {
      const [folds, again] = [s.w('folds'), s.w('folds', 1)];
      const over = t < again - 0.5 ? lin(folds - 0.1, folds + 0.75, t) : t < again + 0.4 ? 1 - lin(again - 0.42, again + 0.02, t) : lin(again + 0.42, s.b + 0.1, t);
      const shake = t - again + 0.1;
      drawingTable(ctx, t, { drawn: lin(s.w('engineering') - 0.35, s.w('degree') + 0.5, t), over, wave: shake > 0 ? 0.13 * Math.exp(-5 * shake) * Math.sin(9 * shake) : 0 });
    },
  },
  // ── 2.04 · ninety times a day, seen through the ceiling fan ──
  {
    id: '2.04',
    draw(ctx, t, s) {
      const clicks = [0, 0.42, 0.84, 1.26, 1.68].map((d) => s.a + 0.1 + d);
      throughFan(ctx, t, { clicks, turn: ((t - s.a - 0.1) / 0.42) * ((2 * Math.PI) / 3) + 2.55, say: 1 });
    },
  },
  // ── 2.05 · she is a teacher, and her students are robots ──
  {
    id: '2.05',
    draw(ctx, t, s) {
      const [students, robots] = [s.w('students'), s.w('robots')];
      const up = 0.42 * s2(lin(s.a - 0.2, s.a + 0.7, t)) + 0.58 * s2(lin(robots - 0.2, robots + 0.5, t));
      towelClass(ctx, t, { up, rows: lin(students - 0.3, students + 0.55, t) });
    },
  },
  // ── 2.06 · a new wallpaper, so they learn that not every home looks the same ──
  {
    id: '2.06',
    draw(ctx, t, s) {
      const [learn, home, looks] = [s.w('learn'), s.w('home'), s.w('looks')];
      const gaze = (i) => Math.round(mix(mix(-14, 0, s2(lin(learn + 0.1, learn + 0.7, t - 0.08 * i))), 14, s2(lin(home, home + 0.6, t - 0.08 * i))));
      paperWall(ctx, t, { lit: [1, s2(lin(learn - 0.1, learn + 0.4, t)), s2(lin(home - 0.1, home + 0.4, t))].map((on) => mix(0.25, 1, on)), turned: [0, 1, 2, 3].map(gaze), stroke: mix(-1, 0, lin(home + 0.1, looks + 0.05, t)) + lin(looks + 0.1, s.b + 0.2, t) });
    },
  },
  // ── 2.07 · Chennai: her hands, a mango, and somebody who watches ──
  {
    id: '2.07',
    draw(ctx, t, s) {
      const [learn, by] = [s.w('robot'), s.w('watching')];
      const small = s2(lin(learn - 0.35, learn + 0.55, t)) * (1 - s2(lin(by + 0.35, s.b + 0.1, t)));
      watchedBy(ctx, t, small, (c) => mangoBoard(c, t, { cuts: sliced(t, s) }));
    },
  },
  // ── 2.08 · why would anybody do that? ──
  {
    id: '2.08',
    draw(ctx, t, s) {
      mangoBoard(ctx, t, { cuts: 4, ask: s2(lin(s.a - 0.1, s.a + 0.75, t)) });
    },
  },
  // ── 2.09 · an hour of mangoes, and what it pays ──
  {
    id: '2.09',
    draw(ctx, t, s) {
      const [two, hour, one, done, math] = [s.w('two'), s.w('hour'), s.w('one'), s.w('done'), s.w('math')];
      hourOfMango(ctx, t, {
        laid: 60 * lin(s.a - 0.1, s.a + 1.7, t), pay: lin(two - 0.15, two + 0.75, t), hour: lin(hour - 0.35, hour + 0.1, t),
        wipe: s2(lin(one - 0.1, done - 0.05, t)), written: lin(done - 0.15, math + 0.75, t) * 1.2,
      });
    },
    out: openInto(CHALK_FIELD),
  },
  // ── 2.11 · a bath towel folds, and with every fold it gets younger ──
  {
    id: '2.11',
    screen: BATH_FIELD,
    draw(ctx, t, s) {
      const [strange, remember, fold, towel] = [s.w('strange'), s.w('remember'), s.w('fold'), s.w('towel')];
      const pop = spring(t - towel + 0.12, 1.7, 5.5);
      bathTowel(ctx, t, { over: lin(strange + 0.35, strange + 1.35, t), up: lin(remember + 0.05, remember + 1.0, t), near: s2(lin(remember - 0.3, fold, t)), hood: t > towel - 0.12 ? Math.max(0.01, pop) : 0 });
      const [gave, manual] = [said(s, '2.12', 'gave'), said(s, '2.12', 'manual')];
      leaflet(ctx, t, { out: lin(s.b - 0.12, gave + 0.05, t), open: s2(lin(gave - 0.1, gave + 0.3, t)), hat: lin(manual + 0.42, manual + 1.02, t) });
    },
  },
  // ── 2.13, 2.14 · the same window, the same gesture, other hands ──
  {
    id: '2.13',
    draw(ctx, t, s) {
      besideTheWindow(ctx, t, folding(t, s));
    },
  },
  // ── 2.15 · a little pat ──
  {
    id: '2.15',
    draw(ctx, t, s) {
      patAndDial(ctx, t, patTime(t, s), { look: 0, step: 2 });
    },
  },
  // ── 2.16 · nobody programmed that ──
  {
    id: '2.16',
    draw(ctx, t, s) {
      const off = s.w('programmed') + 0.3;
      patAndDial(ctx, t, patTime(t, s), { look: s2(lin(s.a - 0.25, s.a + 0.5, t)), step: 2 + bk(lin(off, off + 0.22, t), 2.4) });
    },
  },
  // ── 2.17 · somewhere in the world ──
  {
    id: '2.17',
    draw(ctx, t, s) {
      const [world, folds, like] = [s.w('world'), s.w('folds'), s.w('like')];
      const way = glide(t, [[s.a, 0], [world, 0.55], [folds + 0.1, 2.0], [like - 0.1, 2.5], [s.b + 0.5, 2.52]]);
      houseWall(ctx, t, way, [t - s.a - 0.3, t - world - 0.35, t - like + 0.1, t - like + 0.02]);
    },
  },
  // ── 2.18 · one day, a robot of her own ──
  {
    id: '2.18',
    draw(ctx, t, s) {
      eveningGlass(ctx, t, { come: lin(s.w('get') - 0.3, s.w('herself') + 0.35, t) });
    },
  },
  // ── 2.19, 2.20 · she could be watching her own hands, if it works ──
  {
    id: '2.19',
    draw(ctx, t, s) {
      falling(ctx, t, s);
    },
  },
  // ── 2.21 · watching may not be enough ──
  {
    id: '2.21',
    draw(ctx, t, s) {
      falling(ctx, t, s);
    },
  },
];
