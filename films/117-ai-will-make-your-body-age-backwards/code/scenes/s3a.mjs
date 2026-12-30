// Station B, second part, 3:06 to 4:42, rows 3.01 to 3.27: aging is not rust. The book is complete, only the open page is the wrong one.
import { bk, canvas, circlePts, closeInto, form, H, lin, memo, mix, morph, openInto, q4, resample, s2, spline, W, words, zoomTo } from '../../../../bausatz/index.mjs';
import { archive, archiveWall, backwards, manyClocks, REEL, SCREEN } from '../lib/b_archive.mjs';
import { FRAME, gallery, HOLE, meadow } from '../lib/b_bike.mjs';
import { dishRing, fan, handPage, paleRoom, leafPlace, youngDish, youOnPage } from '../lib/b_fan.mjs';
import { hall, LADDER, LAID, onTome, PAIR, twoWorlds } from '../lib/b_halls.mjs';
import { box, boxPts, clipTo, clipWords, dive, evening, faded, HOME, on, push, shot, shrink, through } from '../lib/b_kit.mjs';
import { seamless } from '../lib/a_seam.mjs';
import { mouseRoom, musclePlace, RUNS, SITS } from '../lib/b_mice.mjs';
import { bookCell, firstCell, mosaic } from '../lib/b_mosaic.mjs';
import { ribbon, you } from '../lib/signs.mjs';
import { recipe } from '../lib/b_recipe.mjs';
import { MARKS, TOME } from '../lib/b_tome.mjs';

// ── 3.01 to 3.03 · rust ──
const PAINTED = on(FRAME.x, FRAME.y, W / FRAME.w); // the framing in which the painting is the page
const rustPicture = (ctx, t, s) => {
  const [rust, worn, slow, back, wrong] = [s.w('rust'), s.w('worn out'), s.w('slow it down'), s.r('3.03'), s.w('may be wrong')];
  const creep = 0.97 + 0.07 * lin(s.a, worn, t) + 0.1 * lin(worn, slow, t) + 0.015 * lin(slow, back, t);
  const draw = (page) => {
    shot(page, on(960, 460, 1 + 0.15 * lin(s.a, back + 1.5, t), 960, 460), (c) => meadow(c, t, { creep: creep + 0.03 * s2(lin(rust - 0.2, rust + 0.3, t)), worn: t - worn, oil: t > slow - 0.7 ? t - slow : null }));
    evening(page, 960, 440, 0.5);
  };
  const go = q4(lin(back - 0.45, back + 1.15, t));
  if (go <= 0) return draw(ctx);
  const s1 = Math.exp(Math.log(PAINTED.s) * (1 - go));
  const cam = { s: s1, x: (PAINTED.x * (1 - s1)) / (1 - PAINTED.s), y: (PAINTED.y * (1 - s1)) / (1 - PAINTED.s) };
  gallery(ctx, t, { cam, draw, fall: t - wrong + 0.25, light: (c) => form(c, box(0, 0, W, H), '#ffe6b0') });
  return undefined;
};
// ── 3.04 · the same book in every cell ──
const mosaicCam = (t, s) => {
  const [first, big] = [firstCell(), bookCell()];
  const start = on(first.x, first.y, 26, 960, 540);
  return zoomTo(start, zoomTo(HOME, on(big.x, big.y, 1.06, big.x, big.y), lin(s.a + 1, s.b, t)), q4(lin(s.a + 0.15, s.a + 2.15, t)));
};
const mosaicPicture = (ctx, t, s) => mosaic(ctx, t, { cam: mosaicCam(t, s), spread: 60 + 1100 * s2(lin(s.a + 0.75, s.w('same book') + 0.5, t)) });

// ── 3.05 · your DNA ──
const small = (ctx, t, cam) => shot(ctx, cam, (c) => you(c, 262, 902, 104, { t, age: 60, yaw: 1.2, stoop: 0.12, nod: 0.7, l: 1, r: 0.6, top: 0.8 }));
const housePicture = (ctx, t, s, book = true) => {
  const [a, b, said] = [s.r('3.05'), s.r('3.06'), s.w('your DNA')];
  hall(ctx, t, { cam: on(960, 860, 1.12 + 0.03 * lin(a, b - 0.1, t), 1085, 905), book, title: s2(lin(said - 0.25, said + 0.45, t)), read: 0, tabs: 0, ladder: false });
  if (book) small(ctx, t, on(960, 860, 1.12 + 0.03 * lin(a, b - 0.1, t), 1085, 905));
};

// ── 3.06, 3.07 · two cells ──
const worldsCam = (t, s) => { const [a, b] = [s.r('3.06'), s.r('3.08')]; return on(960, 640, 1 + 0.045 * lin(a + 1.1, b - 0.35, t), 960, 640); };
const worldsPicture = (ctx, t, s) => {
  const [which, open, same] = [s.w('which pages'), s.w('keep open'), s.w('identical')];
  twoWorlds(ctx, t, { open: [lin(which - 0.1, which + 1, t), lin(open - 0.35, open + 0.75, t)], label: s2(lin(s.a + 0.75, s.a + 1.15, t)), title: 1, titleLit: 1 - s2(lin(which - 0.35, which + 0.15, t)), same: lin(same - 0.1, same + 0.9, t), cam: worldsCam(t, s) });
};
/** The book draws apart into two, and between them the two worlds open */
const split = (ctx, u, before, after, t, s) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const go = q4(u);
  housePicture(ctx, t, s, false);
  const from = { x: 1085, y: 905, s: 1.15 };
  const places = PAIR.map((to) => ({ x: mix(from.x, to.x, go), y: mix(from.y, to.y, go), s: mix(from.s, to.s, go) }));
  const wide = 960 * q4(lin(0.1, 0.95, u));
  twoWorlds(ctx, t, { edge: [960 - wide, 960 + wide], places, label: 0, title: 1, apart: s2(lin(0, 0.6, go)) });
  ctx.save(); // she stands before the book until the new world reaches her
  clipTo(ctx, box(-200, -200, 1160 - wide, H + 400));
  small(ctx, t, on(960, 860, 1.15, 1085, 905));
  ctx.restore();
  return undefined;
};

// ── 3.08 to 3.13 · the wall of leaves ──
const CLIFF = on(560, 720, 2.05, 860, 700);
const [treeX, treeY] = onTome(985, 226);
const [handX, handY] = onTome(470, 392);
const cliffPicture = (ctx, t, s, laid = true) => {
  const chemical = s.w('chemical marks');
  const [hold, press, shut, years, drift, falls, gets, closed, itself, lost, place] = ['hold some', 'press others', 'others shut', 'over the years', 'marks drift', 'falls open', 'gets pressed', 'pressed shut', 'the book itself', 'lost its', 'its place'].map((phrase) => s.w(phrase));
  const views = [ // [second, framing]: from one place to the next in one long way
    [s.a + 1.05, CLIFF], [press - 0.35, on(960, 520, 1.03)], [years + 0.2, on(960, 520, 1.06)], [years + 1.9, on(1010, 500, 1.2, 960, 520)],
    [falls - 0.35, on(treeX, treeY + 70, 1.85, 1130, 520)], [falls + 0.75, on(treeX, treeY + 70, 1.92, 1130, 520)],
    [gets - 0.4, on(handX + 30, handY + 40, 1.95, 800, 470)], [closed + 0.45, on(handX + 30, handY + 40, 2.02, 800, 470)],
    [itself + 0.6, on(960, 520, 0.8, 1010, 520)], [lost - 0.4, on(960, 520, 0.87, 1000, 520)], [place + 0.35, on(790, 800, 1.5, 860, 640)], [s.b - 0.25, on(790, 800, 1.62, 860, 640)],
  ];
  const cam = way(t, views);
  const slide = s2(lin(drift - 1.2, drift + 0.9, t));
  const slip = lin(falls - 0.55, falls + 0.35, t);
  const crush = s2(lin(gets - 0.15, closed + 0.3, t));
  const shiver = Math.exp(-6 * Math.max(0, t - closed - 0.3));
  const marks = MARKS.map((m, i) => {
    const wide = ((i * 7) % 10) / 10;
    const at = m.id === 'hand' ? s.a - 9 : hold - 0.1 + wide * 1.15;
    const now = m.shut ? 0 : bk(lin(at, at + 0.5, t), 1.2);
    const heavy = m.shut ? s2(lin(press - 0.1 + wide * 0.75, press + 0.08 + wide * 0.75, t)) : 0;
    const go = slide * (m.id ? 0 : 1);
    const wander = { dx: go * (((i * 53) % 90) - 45) * 1.7, dy: go * (16 + ((i * 31) % 40)), tilt: go * (((i * 17) % 10) / 10 - 0.5) * 1.1 };
    if (m.id === 'tree') return { ...m, open: 62, light: '#f1e2ff', deep: '#9a5ce0', glow: '#a060f0', now: s2(lin(0.35, 0.8, slip)), heavy: slip > 0 ? 0 : heavy };
    if (m.id === 'hand') return { ...m, now: 1 - crush, clip: (1 - lin(gets - 0.3, gets + 0.1, t)) * s2(lin(hold - 0.2, hold + 0.15, t)), heavy: s2(lin(gets - 0.75, gets - 0.5, t)), wx: mix(330, 0, q4(lin(gets - 0.7, gets + 0.2, t))), wy: mix(-54, -8, crush) + 5 * shiver * Math.sin(t * 30) * (t > closed ? 1 : 0) };
    return { ...m, ...wander, now: now * (1 - 0.25 * go), heavy, clip: m.shut ? 0 : s2(lin(at + 0.1, at + 0.4, t)), wx: heavy ? go * 40 : 0 };
  });
  // three days sweep over it, each a little faster
  const light = t > years - 0.4 && t < falls ? [0, 1, 2].map((k) => ({ x: mix(-200, 2200, lin(years - 0.3 + k * 0.85, years + 1 + k * 0.8, t)), a: s2(lin(years - 0.3 + k * 0.85, years + k * 0.85, t)) })) : null;
  const climb = lin(press - 0.4, falls, t) * (1 - q4(lin(closed + 1.3, itself + 1.5, t)));
  const up = mix(884, 756, climb);
  const moving = (t > press - 0.4 && t < falls) || (t > closed + 1.3 && t < itself + 1.5);
  hall(ctx, t, {
    cam, marks, light, dusk: 0.95 * s2(lin(s.a + 0.1, s.a + 1.2, t)) - 0.2 * s2(lin(hold, press, t)) - 0.25 * s2(lin(itself, itself + 1, t)), sign: Math.min(lin(chemical - 0.05, chemical + 0.4, t), 1 - lin(years - 0.35, years + 0.15, t)), lost: laid ? lin(lost - 0.35, place + 0.55, t) : 0, read: laid ? 1 : 0,
    tabLit: { hand: 1 - crush, tree: 0.15 + 0.85 * s2(lin(0.4, 0.8, slip)) },
    bridge: bounce(lin(falls - 0.22, falls + 0.55, t)),
    dropped: slip > 0 && slip < 1 ? [treeX + 60 * slip, treeY + 1100 * Math.max(0, slip - 0.15) ** 2, 1.4 * slip] : null,
    who: { x: LADDER.x - 6 * climb + 130 * (1 - climb) * s2(lin(itself, itself + 1.5, t)), y: up, yaw: 2 - 0.9 * s2(lin(itself + 1, itself + 1.6, t)), nod: mix(0.8, -0.7, s2(lin(lost, place + 0.5, t))), push: s2(lin(gets - 0.4, gets, t)) * (1 - s2(lin(closed + 0.9, closed + 1.2, t))) * (0.9 + 0.1 * Math.sin(t * 22)), climb: moving, ph: t * 1.4, amp: moving ? 0.5 : 0 },
  });
};
const bounce = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u < 0.6 ? (u / 0.6) ** 2 : 1 - 0.12 * Math.sin(((u - 0.6) / 0.4) * Math.PI));
/** From framing to framing, at rest on each */
const way = (t, views) => {
  const i = views.findIndex(([at]) => at > t);
  if (i === 0) return views[0][1];
  if (i < 0) return views.at(-1)[1];
  return zoomTo(views[i - 1][1], views[i][1], s2(lin(views[i - 1][0], views[i][0], t)));
};
/** The book of the skin cell on the page, for the way into it */
const bookAt = (cam) => {
  const [x, y] = through(cam, [PAIR[1].x, PAIR[1].y - 336 * PAIR[1].s]);
  const [w, h] = [TOME.w * PAIR[1].s * cam.s, 655 * PAIR[1].s * cam.s];
  return { shape: boxPts(x - w / 2, y - h / 2, w, h), a: [x, y, w] };
};

/** We go up to the book of the skin cell until it is the wall. Only the book itself lies over its cell, the hall around it comes when nearly nothing of it is left to see */
const intoBook = (ctx, u, before, after, t, s) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const { a } = bookAt(worldsCam(t, s));
  const to = [...through(CLIFF, onTome(720, 310)), TOME.w * CLIFF.s];
  const size = to[2] / a[2];
  const cam = zoomTo(HOME, on(a[0], a[1], size, to[0], to[1]), q4(u));
  const inside = cam.s / size;
  const inner = { s: inside, x: cam.s * a[0] + cam.x - inside * to[0], y: cam.s * a[1] + cam.y - inside * to[1] };
  shot(ctx, cam, before);
  const around = s2(lin(0.56, 0.78, u));
  faded(ctx, around, (c) => shot(c, inner, (q) => { form(q, box(-3000, -3000, 8000, 3860), '#4a2f82'); form(q, box(-3000, 1010, 8000, 3000), '#3a2468'); after(q); }));
  if (around >= 1) return undefined;
  ctx.save();
  ctx.globalAlpha *= s2(lin(0, 0.3, u));
  const [k, [x0, y0]] = [CLIFF.s * inside, through(inner, through(CLIFF, onTome(0, 0)))];
  clipTo(ctx, (c) => c.roundRect(x0 - 110 * k, y0 - 104 * k, (TOME.w + 170) * k, (TOME.h + 134) * k, [90 * k, 40 * k, 12 * k, 130 * k]));
  shot(ctx, inner, after);
  ctx.restore();
  return undefined;
};

// ── 3.14 to 3.16 · the dish becomes the fan of the leaves ──
const leavesPicture = (ctx, t, s) => {
  const [cells, nothing, torn, misfiled] = [s.w('skin cells'), s.r('3.15'), s.w('torn out'), s.w('misfiled')];
  const tip = s2(lin(nothing - 0.45, nothing + 0.2, t));
  const sunk = s2(lin(nothing + 0.12, nothing + 0.62, t)); // seen from the side it goes down behind the lower edge, while the leaves come up out of it
  const theDish = (c) => shot(c, { s: 1 + 0.03 * lin(s.a + 0.8, nothing, t), x: -29 * lin(s.a + 0.8, nothing, t), y: 330 * tip + 420 * sunk }, (q) => youngDish(q, t, { wake: lin(cells - 0.35, s.w('remember') + 0.55, t), tilt: mix(0.44, 0.03, tip) }));
  if (tip < 0.7) {
    paleRoom(ctx);
    theDish(ctx);
    return undefined;
  }
  const pull = [q4(lin(misfiled + 0.05, misfiled + 0.32, t)), q4(lin(misfiled + 0.3, misfiled + 0.68, t)), q4(lin(misfiled + 0.64, misfiled + 0.92, t))];
  pull.away = s2(lin(misfiled + 0.94, misfiled + 1.12, t));
  pull.near = s2(lin(torn + 0.75, misfiled + 0.02, t)) * (1 - s2(lin(misfiled + 0.94, misfiled + 1.2, t)));
  fan(ctx, t, { there: s2(lin(0.7, 1, tip)), rise: s2(lin(nothing - 0.15, nothing + 0.4, t)), run: lin(nothing - 0.05, torn + 0.35, t), pull, flush: lin(misfiled + 0.85, misfiled + 1.4, t) });
  if (sunk < 1) theDish(ctx);
  return undefined;
};
/** The ribbon curls up from the floor and is the rim of the dish */
const ribbonToRim = (ctx, u, before, after, t, s) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const cam = on(790, 800, 1.62, 860, 640);
  const lying = spline(LAID.map((p) => through(cam, p)), 40);
  const ring = dishRing(0.44).toReversed(); // both ends of the ribbon curl up and meet at the top
  const go = q4(lin(0, 0.62, u));
  const line = ring.map((p, i) => [mix(lying[i][0], p[0], go), mix(lying[i][1], p[1], go)]);
  cliffPicture(ctx, t, s, false);
  const grown = s2(lin(0.36, 0.62, u)); // the new room opens inside the ring, from its middle to its rim, and only then to the whole page
  if (grown > 0) {
    const rim = resample(dishRing(0.44), 160);
    const [mx, my] = [rim.reduce((sum, [x]) => sum + x, 0) / 160, rim.reduce((sum, [, y]) => sum + y, 0) / 160];
    const page = resample([[W / 2, -140], [W + 200, -140], [W + 200, H + 140], [-200, H + 140], [-200, -140], [W / 2, -140]], 160);
    ctx.save();
    clipTo(ctx, morph(rim.map(([x, y]) => [mix(mx, x, grown), mix(my, y, grown)]), page, s2(lin(0.6, 0.97, u))));
    after(ctx);
    ctx.restore();
  }
  ribbon(ctx, line, mix(40, 13, go), { lit: 1, cut: go < 0.5 });
};

// ── 3.17 · the page of the cut ──
const cutCam = (t, s) => on(740, 560, 1 + 0.13 * lin(s.a + 0.6, s.b, t), 740 - 70 * lin(s.a + 0.6, s.b, t), 560);
const cutPicture = (ctx, t, s, figure = true, dusk = 1) => {
  const [that, still] = [s.w('that cut'), s.w('may still')];
  const cam = cutCam(t, s);
  handPage(ctx, t, { draw: s2(lin(s.a + 0.35, that - 0.1, t)), close: s2(lin(that + 0.1, still + 0.4, t)), cam });
  evening(ctx, 700, 500, 0.95, dusk);
  if (figure) youOnPage(ctx, t, cam, lin(s.b - 1.15, s.b - 0.08, t)); // you leave before the page tips
};
/** The leaf in the fan turns towards us and is the page: one sheet from its place in the row to the whole picture, you stand upright on its lower edge */
const leafToPage = (ctx, u, before, after, t, s) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  before(ctx);
  const go = q4(lin(0.04, 0.97, u));
  if (go <= 0.001) return undefined;
  const { top, across, down } = leafPlace();
  const lerp = (a, b) => a.map((v, i) => mix(v, b[i], go));
  const [o, x, y] = [lerp(top, [0, 0]), lerp(across, [W, 0]), lerp(down, [0, H])];
  const crop = lerp([50, 0, 1836, 936], [0, 0, W, H]); // first only the paper, at the end all of the picture
  const [page, c] = memo('b page of the cut', () => ({ pair: canvas() })).pair;
  c.reset();
  const own = { ...s, a: s.r('3.17'), b: s.r('3.18') };
  cutPicture(c, t, own, false, s2(lin(0.35, 0.95, u))); // it comes out of the light row
  const corner = (a, b) => [o[0] + x[0] * a + y[0] * b, o[1] + x[1] * a + y[1] * b];
  const shade = 26 * Math.sin(Math.PI * go);
  form(ctx, [[0, 0], [1, 0], [1, 1], [0, 1]].map(([a, b]) => corner(a, b).map((v) => v + shade)), `rgba(40,14,60,${0.45 * Math.sin(Math.PI * go)})`);
  ctx.save();
  ctx.transform(x[0] / W, x[1] / W, y[0] / H, y[1] / H, o[0], o[1]);
  ctx.drawImage(page, crop[0], crop[1], crop[2], crop[3], 0, 0, W, H);
  ctx.restore();
  const cam = cutCam(t, own);
  const [fx, fy] = through(cam, [1530, 942]);
  const size = Math.sqrt((x[0] * y[1] - x[1] * y[0]) / (W * H)) * (W / crop[2]) * cam.s;
  const foot = corner((fx - crop[0]) / crop[2], (fy - crop[1]) / crop[3]);
  youOnPage(ctx, t, on(1530, 942, size, ...foot), 0);
  return undefined;
};

// ── 3.18 to 3.23 · the mouse ──
const micePicture = (ctx, t, s, { floor = null, front = null, dusk = 1 } = {}) => {
  const [mix1, purpose, without, code, faster, greyed, weakened, setBack, tissue, young] = ['scrambled the marks', 'on purpose', 'without changing', 'dna code', 'aged faster', 'fur greyed', 'bodies weakened', 'set the marks', 'tissue in', 'looked young'].map((phrase) => s.w(phrase));
  const work = lin(mix1 - 0.35, without + 0.15, t);
  const cam = way(t, [
    [s.a + 1, HOME], [mix1 - 0.75, on(1100, 760, 1.13, 1080, 745)], [mix1 + 0.15, on(1130, 960, 1.66, 960, 620)], [code + 0.5, on(1150, 970, 1.78, 960, 620)],
    [faster + 0.15, on(560, 560, 1.52, 880, 560)], [greyed - 0.25, on(560, 560, 1.58, 880, 560)], [greyed + 0.6, on(RUNS.x, 620, 2.25, 830, 600)], [weakened + 0.8, on(RUNS.x, 620, 2.4, 900, 590)],
    [setBack - 0.05, on(900, 800, 1.14, 900, 700)], [setBack + 0.75, on(900, 800, 1.16, 900, 700)], [tissue + 0.35, on(RUNS.x, 640, 2.5, 1010, 600)], [s.b, on(RUNS.x, 640, 2.66, 1010, 600)],
  ]);
  const pace = (1 - s2(lin(weakened - 0.7, weakened + 0.6, t)));
  // she runs off the page and into her wheel
  const [leave, arrive] = [code + 0.25, faster - 0.85];
  const gone = lin(leave, arrive, t);
  const along = s2(gone);
  const toWheel = { x: mix(SITS.x, RUNS.x, along), y: mix(SITS.y, RUNS.y, along), size: mix(SITS.size, RUNS.size, along), fast: s2(lin(0, 0.15, gone)), run: (t - leave) * 3.6, face: gone <= 0 ? 1 : gone < 0.5 ? mix(1, -1, s2(lin(0, 0.24, gone))) : mix(-1, 1, s2(lin(0.78, 1, gone))) };
  // she scurries in over the page as soon as it lies
  const inn = lin(s.a + 0.12, s.a + 0.98, t);
  if (inn < 1) Object.assign(toWheel, { x: mix(-430, SITS.x, 1 - (1 - inn) ** 2), y: mix(846, SITS.y, inn), fast: 1 - s2(lin(0.72, 1, inn)), run: t * 3.6 });
  const slow = lin(weakened - 0.7, weakened + 0.9, t);
  const begin = faster - 0.9;
  const ran = Math.max(0, Math.min(t, weakened - 0.7) - begin) + 0.8 * (slow - slow * slow / 2); // seconds of running, it comes to rest
  mouseRoom(ctx, t, {
    cam, mess: work > 0 ? lin(0.1, 0.9, work) * 1.05 : 0, glove: work > 0 && work < 1 ? work : null,
    gold: s2(lin(without, without + 0.4, t)) * (1 - s2(lin(code + 1, code + 1.5, t))), home: lin(setBack - 0.05, setBack + 0.85, t),
    sitting: t < arrive ? { ...toWheel, sniff: s2(lin(-0.3, 0.6, Math.sin((t - s.a) * 2.1 + 5.2))) * (1 - s2(lin(leave - 0.4, leave, t))) } : null,
    running: t >= arrive ? { grey: s2(lin(greyed - 0.45, greyed + 0.75, t)), slim: s2(lin(weakened - 0.3, weakened + 0.8, t)), run: ran * 3.4, fast: pace, inner: s2(lin(tissue + 0.45, young + 0.35, t)) } : null,
    floor, front, spin: -ran * 7.5, age: 28 + 37 * lin(faster - 0.5, weakened + 0.7, t) - 2 * lin(tissue, young, t), scan: t > tissue + 0.05 && t < young + 0.75 ? lin(tissue + 0.05, young + 0.75, t) : null,
  });
  evening(ctx, 960, 500, 0.85, dusk);
};
/** The page tips back and is the floor under her */
const tipBack = (ctx, u, before, after, t, s) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const go = q4(lin(0, 0.72, u));
  const [sheet, page] = memo('b tipping page', () => ({ pair: canvas() })).pair;
  page.reset();
  before(page);
  const STRIPS = 135;
  const top = mix(0, 640, go);
  const lay = (c, from) => {
    c.save();
    clipTo(c, box(-200, from, W + 400, H + 200 - from));
    for (let i = 0; i < STRIPS; i++) {
      const [v0, v1] = [i / STRIPS, (i + 1) / STRIPS];
      const deep = (v) => mix(v, v ** 1.6, go);
      const [y0, y1] = [mix(top, H, deep(v0)), mix(top, H, deep(v1))];
      const wide = mix(1, mix(0.49, 1.05, deep(v0)), go);
      const middle = mix(W / 2, mix(1120, 1150, deep(v0)), go);
      c.drawImage(sheet, 0, v0 * sheet.height, sheet.width, sheet.height / STRIPS, middle - (W * wide) / 2, y0, W * wide, y1 - y0 + 1);
    }
    c.restore();
  };
  // first it falls in front of everything, then it is the floor and what stands on it comes free from the top down. Only its ink changes
  const cut = mix(top - 4, H, s2(lin(0.5, 0.66, u)));
  micePicture(ctx, t, { ...s, a: s.r('3.18'), b: s.r('3.24') }, {
    floor: (c) => faded(c, 1 - s2(lin(0.66, 0.94, u)), (q) => lay(q, top - 4)),
    front: cut < H - 1 ? (c) => lay(c, cut) : null,
    dusk: s2(lin(0, 0.6, u)),
  });
  return undefined;
};

// ── 3.24, 3.25 · the clocks in her cells ──
const clocksPicture = (ctx, t, s) => {
  const [stop, ran, back] = [s.w('just stop'), s.w('they ran'), s.w('ran backwards')];
  const rise = lin(ran - 0.15, ran + 0.8, t);
  const cam = zoomTo(on(960, 540, 1.7 + 0.08 * lin(s.a, stop, t)), on(960, 540, 0.36), q4(lin(ran + 0.1, ran + 1.5, t)));
  manyClocks(ctx, t, { cam, still: s2(lin(stop - 0.35, stop + 0.05, t)), frozen: stop, rise, bright: s2(lin(ran - 0.1, ran + 0.8, t)) });
  backwards(ctx, { they: s2(lin(ran - 0.05, ran + 0.18, t)), back: bk(lin(back + 0.12, back + 0.45, t), 1.2), small: s2(lin(back + 0.45, back + 0.7, t)), gone: s2(lin(s.b - 0.05, s.b + 0.3, t)) });
};

// ── 3.26 · the archive ──
/** The film on the wall: the experiment from before, and it runs backwards. go 0..1 = the wax climbs */
const experiment = (ctx, t, go) => {
  const shake = 2.2 * Math.sin(Math.floor(t * 12) * 2.4);
  mouseRoom(ctx, t, {
    cam: on(640, 590, 1.42, 960, 560 + shake), band: 0, spin: t * 5.5, age: mix(66, 34, s2(go)),
    running: { grey: 1, slim: 0.55, run: -t * 2.6, fast: 0.85 },
  });
};
const archivePicture = (ctx, t, s) => {
  const [harvard, explained] = [s.w('harvard lab'), s.w('explained')];
  archive(ctx, t, { beam: s2(lin(harvard + 0.75, harvard + 1.5, t)), label: s2(lin(harvard + 0.55, harvard + 0.95, t)), bright: s2(lin(explained - 0.2, explained + 0.8, t)), cam: push(t, s, 0.035, 1200, 420), film: (c) => experiment(c, t, lin(s.a + 0.6, s.b + 0.4, t)) });
};

// ── 3.27 · clip C4, heard only: the recipe ──
const [CREAM, GOLD] = ['#fbeed6', '#ffce6a'];
const QUOTE = [ // [first word, after the last, y, size, colour], two pages
  [[0, 6, 150, 74, CREAM], [6, 12, 240, 74, CREAM], [12, 14, 364, 124, GOLD], [14, 18, 474, 74, CREAM], [18, 22, 562, 74, CREAM], [22, 24, 686, 124, GOLD]],
  [[24, 29, 150, 74, CREAM], [29, 32, 240, 74, CREAM], [32, 35, 364, 124, GOLD], [35, 41, 474, 74, CREAM], [41, 44, 562, 74, CREAM], [44, 47, 686, 124, GOLD]],
];
const recipePicture = (ctx, t, s) => {
  const said = clipWords(s.T, 'C4');
  const at = (i) => said[i].t;
  shot(ctx, push(t, s, 0.035, 1400, 430), (c) => recipe(c, t, {
    erase: [at(8) - 0.1, at(12) + 0.1, at(13) + 0.75, at(20) - 0.1, at(22) + 0.1], blot: at(16) + 0.2,
    light: lin(at(24) - 0.1, at(29) - 0.1, t), read: 5 * lin(at(39), at(46) + 0.35, t), dim: s2(lin(at(18), at(23) + 0.4, t)), named: s2(lin(s.T.clip('C4').start + 0.5, s.T.clip('C4').start + 1, t)),
  }));
  QUOTE.forEach((page, k) => faded(ctx, k ? 1 : 1 - s2(lin(at(24) - 0.4, at(24) - 0.05, t)), (c) => page.forEach(([from, to, y, size, color]) => {
    words(c, t, said.slice(from, to).map((word, i) => ({ ...word, w: `${from + i === 0 ? '“' : ''}${word.w}${from + i === said.length - 1 ? '”' : ''}` })), 84, y, { size, color });
  })));
};

export default () => [
  { id: '3.01', draw: rustPicture, out: { k: 'fn', lead: 0.25, dur: 1, fn: (ctx, u, before, after) => dive(ctx, u, before, after, { shape: circlePts(HOLE.x, HOLE.y, HOLE.r - 4), a: [HOLE.x, HOLE.y, 2 * HOLE.r], b: [960, 540, 962], show: [0, 0.35], open: [0.3, 0.9] }) } },
  { id: '3.04', draw: mosaicPicture, out: { k: 'fn', lead: 0.7, dur: 1, fn: (ctx, u, before, after, t, s) => {
    const cam = mosaicCam(t, s.r ? { ...s, a: s.r('3.04'), b: s.r('3.05') } : s);
    const cell = bookCell();
    const [x, y] = through(cam, [cell.x, cell.y]);
    const hallWide = (c) => { form(c, box(-3000, -3000, 8000, 3860), '#4a2f82'); form(c, box(-3000, 846, 8000, 3000), '#3a2468'); after(c); }; // the page of the book is no hall yet: its walls go on
    dive(ctx, u, before, hallWide, { shape: circlePts(x, y, 17 * cam.s), a: [x, y, 34 * cam.s], b: [1040, 530, 1250], show: [0.1, 0.5], open: [0.45, 0.95] });
  } } },
  { id: '3.05', draw: housePicture, out: { k: 'fn', lead: 0, dur: 1.1, fn: seamless(split) } },
  { id: '3.06', draw: worldsPicture, out: { k: 'fn', lead: 0.35, dur: 1.2, fn: intoBook } },
  { id: '3.08', draw: cliffPicture, out: { k: 'fn', lead: 0.25, dur: 1.1, fn: seamless(ribbonToRim) } },
  { id: '3.14', draw: leavesPicture, out: { k: 'fn', lead: 0.1, dur: 0.9, fn: leafToPage } },
  { id: '3.17', draw: cutPicture, out: { k: 'fn', lead: 0.45, dur: 1.2, fn: tipBack } },
  { id: '3.18', draw: micePicture, out: { k: 'fn', lead: 0.45, dur: 1.1, fn: (ctx, u, before, after) => {
    const [x, y, w] = musclePlace(RUNS.x, RUNS.y, RUNS.size);
    const [px, py] = through(on(RUNS.x, 640, 2.66, 1010, 600), [x, y]);
    dive(ctx, u, before, after, { shape: circlePts(px, py, w * 1.15), a: [px, py, w * 4.4], show: [0, 0.35], open: [0.58, 0.92] });
  } } },
  { id: '3.24', draw: clocksPicture, out: { k: 'fn', lead: 0, dur: 1.15, fn: (ctx, u, before, after) => { archiveWall(ctx); shrink(ctx, u, before, after, { shape: circlePts(REEL.x, REEL.y, REEL.r), a: [REEL.x, REEL.y, 2 * REEL.r], b: [960, 540, 2.1 * REEL.r], show: [0.02, 0.3], open: [0.3, 0.9] }); } } },
  { id: '3.26', draw: archivePicture, out: openInto(SCREEN) },
  { id: '3.27', draw: recipePicture, out: closeInto },
];
