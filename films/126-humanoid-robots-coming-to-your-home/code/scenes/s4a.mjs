// Part 4a, 4.01 to 4.47: Brenda and Brian in New Hampshire, the reason to go out, and Georgena at the museum.
import { bk, clamp, form, H, lin, mix, mixHex, personS, prng, rgba, s2, sh, stage, W, withUnit } from '../../../../bausatz/index.mjs';
import { aim, hand, mixPose, POSE } from '../lib/hands.mjs';
import { WHO } from '../lib/look.mjs';
import { pole } from '../lib/robot.mjs';
import {
  aquarium, asOne, AT_RIVER, atTheDoor, atTheWindow, BACK_STRIP, BASIN, bathroom, bathTime, beforeTheDoor, BELL_DOOR, BELL_HELPER, bellWall, betweenHands, BIG, bigHand, bodyThatKeeps, box, castOn, CHIMNEY, doorFromAbove, doorLeaf, engraved, ENTRANCE, entrance, entranceAt, faded, feltHat, FIRST_STOP, flakes, foldedNote, FRAMED,
  georgenasWindow, greatWheel, gripperRide, HALL_SCREEN, hallShadow, helperAt, helperInRow, HER_PANE, HILL_YOU, hillOfMissed, HOUSE, houseInSnow, houseWithoutDoor, HUNG_HAT, inTheGlass, KEPT, LAST_WALKER, lather, LONG_THREAD, mahjongStreet, mastDoor, MIRROR, museumPole, onOnePage, onTrial, outSheGoes, paintedPeople, PANE,
  paneBars, paneLight, paperHours, placed, planRoom, PLATE, plateNow, pointBetween, POSTER_POLE, posterWall, PRINT, reachingHelper, RIDE, rr, screenFrame, SEATED, seatedShadow, shadowSack, sheetRect, SITS, steeredPole, STEPS_ACROSS, tankPole, tankThread, tankView, theCoast, theHouse, thread, veil, washBasin, wayAcross,
  weekLines, wetHand, WHEEL, wheelAtDoor, within,
} from '../lib/s4a_parts.mjs';

/** When a word is said, counted from the start of a row on */
const said = (s, row, word) => s.T.G(word, undefined, s.r(row) - 0.3);
/** The same clock, but for the next picture: it starts where this one ends and lasts until row `end` */
const following = (s, end) => ({ ...s, a: s.b, b: s.r(end) });
const middle = [W / 2, H / 2];

/**
 * Through an opening into the next picture: the camera goes to hole = [x, y, w, h] until it is larger than the screen. inside(ctx) is seen in it, small at first, at the end exactly as it is.
 * shape = its outline, if it is no rectangle; hole is then the largest rectangle in it
 */
function through(ctx, e, hole, outside, inside, shape = null) {
  const [x, y, w, h] = hole;
  const centre = [x + w / 2, y + h / 2];
  const full = Math.max(W / w, H / h) * 1.02;
  const zoom = full ** e;
  const go = (zoom - 1) / (full - 1);
  const at = pointBetween(centre, middle, go);
  placed(ctx, at, zoom, centre, outside);
  const outline = (shape ?? box(x, y, w, h)).map(([px, py]) => [at[0] + (px - centre[0]) * zoom, at[1] + (py - centre[1]) * zoom]);
  within(ctx, outline, (c) => placed(c, at, covering(outline, at), middle, inside));
}
/** How large a picture round `at` has to be to fill what is to be seen of an opening: 1 when the opening is the whole screen */
const covering = (outline, at) => Math.max(...[[0, W], [1, H]].map(([k, size]) => Math.min(Math.max(...outline.map((p) => Math.abs(p[k] - at[k]))), Math.max(at[k], size - at[k])) / (size / 2)));
/** The next picture stands beside this one, the camera moves over. edge = colour of the corner between them, null = none */
function beside(ctx, u, before, after, edge = '#eef2ff') {
  const x = W * (1 - s2(u));
  ctx.save(); ctx.translate(x - W, 0); within(ctx, box(0, 0, W, H), before); ctx.restore();
  ctx.save(); ctx.translate(x, 0); within(ctx, box(0, 0, W, H), after); ctx.restore();
  if (edge) form(ctx, box(x - 26, -20, 52, H + 40), edge, sh(x + 40, 0, x - 10, 0, '#8d9fe0', 0.8));
}
const puff = (ctx, x, y, r, seed = 1) => form(ctx, (c) => c.arc(x, y, r, 0, 7), '#f1f4ff', sh(x - r, y - r, x, y, '#ffffff', 1), sh(x + r, y + r * 1.1, x + r * 0.1, y + r * 0.1, seed % 2 ? '#b3c2f3' : '#a5b6ee', 0.85));
/** Foam rises from below until it fills the picture (share 1), and sinks again. The last sun lies on it from the right */
function tideOfFoam(ctx, share, seed = 6) {
  if (share <= 0) return;
  const r = prng(seed);
  const top = mix(H + 260, -230, share);
  form(ctx, box(-20, top + 170, W + 40, H + 600), '#5f74d2');
  const balls = Array.from({ length: 150 }, (_, i) => [(i % 15) * 142 - 50 + 100 * r(), top + 20 + Math.floor(i / 15) * 132 + 100 * r(), mix(58, 168, r() ** 1.5)]);
  for (const [x, y, size] of balls) lather(ctx, x, y, size, { warm: 0.45 + 0.55 * lin(0, W, x + (H - y) * 0.5), deep: 0.95 - 0.3 * lin(200, W, x) });
}
/** Clumps of snow fly up at us until everything is white, then they fall away. u 0..1, white at 0.5 */
function clumps(ctx, u) {
  const r = prng(41);
  for (let i = 0; i < 70; i++) {
    const [cx, cy, late, turn] = [(i % 10) * 206 + 40 + 60 * (r() - 0.5), Math.floor(i / 10) * 178 + 20 + 60 * (r() - 0.5), r(), r()];
    const come = s2(lin(0.02 + 0.14 * late, 0.34 + 0.14 * late, u));
    const go = lin(0.52 + 0.16 * late, 0.86 + 0.12 * late, u) ** 1.7;
    if (come <= 0 || go >= 1) continue;
    const size = 330 * come * (1 - 0.55 * go);
    const [x, y] = [mix(700 + 500 * (turn - 0.5), cx, come), mix(1000, cy, come) - 240 * Math.sin(Math.PI * come) + 1500 * go];
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((turn - 0.5) * (2.4 * (1 - come) + 1.4 * go));
    const round = size * mix(0.4, 0.09, s2(lin(0.3, 0.6, u)));
    form(ctx, rr(-size * 0.39, -size * 0.45, size * 0.84, size, round), rgba('#7288d8', 0.45));
    const tile = s2(lin(0.3, 0.46, u)); // a clump of snow gets corners, a teal back and a sign, and is a tile
    if (tile > 0) form(ctx, rr(-size * 0.42, -size * 0.44, size * 0.84, size, round), rgba('#1f7f7c', tile), sh(size * 0.5, size * 0.6, 0, size * 0.4, rgba('#0f4a55', tile), 0.9));
    const back = (i + 2 * Math.floor(i / 10)) % 4 === 1 && tile > 0;
    form(ctx, rr(-size * 0.42, -size * 0.5, size * 0.84, size, round), back ? mixHex('#f1f4ff', '#38a193', Math.round(tile * 16) / 16) : mixHex('#f1f4ff', '#f6efdf', Math.round(tile * 16) / 16), sh(-size * 0.5, -size * 0.6, 0, 0, back && tile > 0.5 ? '#a5e0cf' : '#ffffff', 1), sh(size * 0.5, size * 0.6, -size * 0.1, -size * 0.1, back && tile > 0.5 ? '#14616a' : '#8398e0', 0.9));
    if (tile > 0 && !back) { ctx.save(); ctx.globalAlpha *= tile; ctx.translate(-size * 0.36, -size * 0.45); ctx.scale(size * 0.0072, size * 0.0068); engraved(ctx, i * 3 + 2 * Math.floor(i / 10)); ctx.restore(); }
    ctx.restore();
  }
}

// ── the times of single pictures, used by the picture and by the way out of it ──
const WIDE = { x: 0, h: 1.15, d: 2.4, yh: 260, f: 1750 };
const ALONG = { h: 0.42, d: 0.55, yh: 300 };
/** The camera over the paper hours: wide, down to one row, along it, and back */
function overPaper(t, s) {
  const [near, back] = [s.r('4.04'), s.r('4.05')];
  const go = s2(lin(near - 0.55, near + 0.35, t)) * (1 - s2(lin(back - 0.25, back + 0.75, t)));
  const x = mix(-1.05, 1.62, s2(lin(near - 0.46, back - 0.2, t))); // it is there early enough that SLEEP can be read in peace
  const push = 0.12 * lin(s.a, near, t) + 0.16 * lin(back + 0.6, s.b + 0.5, t);
  return stage({ x: x * go, h: mix(WIDE.h, ALONG.h, go), d: mix(WIDE.d - push, ALONG.d, go), yh: mix(WIDE.yh, ALONG.yh, go), f: 1750 });
}
const paperOf = (t, s) => {
  const [paper, hundred, twelve, near, back] = [said(s, '4.03', 'paper'), said(s, '4.03', 'hundred'), said(s, '4.03', 'twelve'), s.r('4.04'), s.r('4.05')];
  const few = said(s, '4.05', 'anyone') + 0.2; // the twenty are left before she says so, and the headline only stands over a twenty
  const gone = back + 0.05;
  return {
    risen: (i) => bk(clamp((t - (paper - 0.15) - (twelve - 0.1 - paper) * (i / 112)) / 0.42), 1.4), // as many stand there as the sheet says
    fallen: (i) => (KEPT.has(i) ? 0 : s2(lin(0, 0.32, t - gone - 0.17 * (6 - Math.floor(i / 16)) - 0.017 * (i % 16)))),
    hours: t < gone ? Math.round(112 * lin(paper, twelve + 0.1, t)) : Math.round(mix(112, 20, s2(lin(gone + 0.1, few, t)))),
    titled: t < gone + 0.3 ? s2(lin(paper - 0.25, paper + 0.1, t)) * (1 - lin(gone - 0.1, gone + 0.1, t)) : s2(lin(few - 0.02, few + 0.16, t)),
    written: s2(lin(hundred - 0.35, hundred - 0.05, t)),
    title: t < gone + 0.3 ? 'ON PAPER' : 'HARD TO FIND EVEN',
    night: s2(lin(near - 0.3, near + 0.3, t)) * (1 - s2(lin(back - 0.1, back + 0.6, t))),
    people: (1 - s2(lin(near - 0.6, near - 0.1, t))) + s2(lin(back + 0.3, back + 0.9, t)),
    swing: 0.012 * Math.sin(1.7 * t),
    plan: { full: lin(s.r('4.03') + 0.54, s.r('4.03') + 1.34, t), gone: lin(paper - 0.3, paper + 0.2, t) },
  };
};
/** 4.02: the camera comes a little closer to the two of them, from a to b */
const toTheTwo = (ctx, t, a, b, draw) => placed(ctx, [960, 560], 1 + 0.045 * s2(lin(a, b, t)), [960, 560], draw);
const LAST_HELPER = [...KEPT].filter((i) => i >= 80 && i % 16 > 4 && i % 16 < 12)[0] ?? [...KEPT][0];
const enterAt = (t, s) => {
  const u = s2(lin(s.a - 0.25, s.w('trial') + 0.1, t));
  return { u, roll: 900 * u, lean: 0.05 * Math.sin(Math.PI * u) * (u < 1 ? 1 : 0), spin: 3 * Math.PI * (1 - s2(lin(s.w('apartment') - 0.2, s.w('trial') + 0.05, t))) + 0.1 * Math.sin(3 * t) };
};
const posterAt = (t, s) => ({ u: s2(lin(s.a - 0.2, s.r('4.09') + 0.35, t)), brian: s2(lin(s.w('movie') - 0.35, said(s, '4.09', 'coat') + 0.02, t)), grab: s2(lin(said(s, '4.09', 'coat') - 0.36, said(s, '4.09', 'coat') - 0.02, t)), hung: s2(lin(said(s, '4.09', 'coat') + 0.02, said(s, '4.09', 'hanger') + 0.12, t)), free: s2(lin(said(s, '4.09', 'hanger') + 0.16, said(s, '4.09', 'hanger') + 0.5, t)), swing: 0.34 * Math.exp(-3.4 * Math.max(0, t - said(s, '4.09', 'hanger') - 0.12)) * Math.sin(9 * Math.max(0, t - said(s, '4.09', 'hanger') - 0.12)) });
/** 4.09: the camera comes closer to the hook */
const toHook = (t, s) => s2(lin(s.r('4.09') - 0.35, s.r('4.09') + 0.6, t));
const HOOK = [POSTER_POLE.x - 30, POSTER_POLE.y - 150];
const posterPicture = (ctx, t, s, more = {}) => { const near = toHook(t, s); placed(ctx, pointBetween(HOOK, [960, 600], near), 1 + 1.35 * near, HOOK, (c) => posterWall(c, t, { ...posterAt(t, s), ...more })); };
/** 4.11 and 4.12: the camera comes slowly closer to the strip on the wall, all the time */
const PLAN_EYE = [960, 394];
const toThePlan = (t, s) => 1 + 0.085 * s2(lin(s.a + 0.95, s.b + 0.5, t));
const rideAt = (t, s) => {
  const [lunch, nudge, him] = [said(s, '4.14', 'lunch'), said(s, '4.14', 'nudges'), said(s, '4.14', 'him')];
  const go = s2(lin(nudge - 0.42, nudge + 0.3, t));
  // it nudges him, he turns round, on "lunch" his hand goes to the bread
  return {
    pan: RIDE * go, open: s2(lin(s.a + 0.12, said(s, '4.13', 'medicine') + 0.05, t)), push: Math.sin(Math.PI * lin(him - 0.12, him + 0.36, t)),
    about: lin(him + 0.14, him + 0.56, t), take: s2(lin(lunch - 0.02, lunch + 0.26, t)), lift: s2(lin(lunch + 0.27, lunch + 0.75, t)),
  };
};
const washAt = (t, s) => {
  const [room, reminds, wash, ask, changed] = [said(s, '4.15', 'bathroom'), said(s, '4.15', 'reminds'), said(s, '4.15', 'wash'), s.r('4.16'), said(s, '4.16', 'changed')];
  return {
    come: s2(lin(room - 0.15, room + 0.74, t)), roll: s2(lin(room + 0.24, reminds + 0.32, t)), ask: s2(lin(wash - 0.3, wash - 0.05, t)), step: s2(lin(wash - 0.05, wash + 0.56, t)),
    water: s2(lin(wash + 0.26, wash + 0.44, t)), rub: s2(lin(wash + 0.5, wash + 0.8, t)), done: lin(ask + 0.2, ask + 0.52, t), face: s2(lin(ask + 0.1, changed, t)), zoom: s2(lin(ask + 0.4, changed + 0.6, t)),
  };
};
/** The picture of a clip up to its edges. On the way (u < 1) without the outermost line of dots, which mixes with the dark ground under it to a hairline */
const wholeClip = (u) => (u < 1 ? box(2, 2, W - 4, H - 4) : box(0, 0, W, H));
/** The wall of the clip round the little screen, without an end, so that it can come and go softly: with an edge it would lie there like a card. at, small = where the middle of the shell is, and how large */
const clipWall = (ctx, at, small, centre, a, more = {}) => onOnePage(ctx, a, (c) => placed(c, at, small, centre, (q) => screenFrame(q, null, { wide: true, ...more })));
/** Into the clip: its picture is the little screen itself, close. So the camera goes on to the screen until the clip fills the picture, with the times of openInto */
const LITTLE_SCREEN = [998.5, 420, 429, 300]; // the shell of the screen at the end of 4.16: its middle, its width and height
const ontoScreen = {
  k: 'fn', lead: 0.45, dur: 0.75,
  fn(ctx, u, before, clip) {
    const [x, y, w, h] = LITTLE_SCREEN;
    const shell = [FRAMED.x - 96, FRAMED.y - 84, FRAMED.w + 192, FRAMED.h + 168];
    const centre = [shell[0] + shell[2] / 2, shell[1] + shell[3] / 2];
    const full = shell[3] / h;
    const zoom = full ** s2(u);
    const at = pointBetween([x, y], centre, (zoom - 1) / (full - 1));
    const small = zoom / full;
    placed(ctx, at, zoom, [x, y], before);
    const wall = s2(lin(0.4, 0.86, u));
    const slide = s2(lin(0.45, 0.86, u)); // its mast starts where the one in the picture stands
    clipWall(ctx, at, small, centre, wall, { mast: [mix(731, 870, slide), mix(127, 180, slide)] });
    const more = wall < 1 ? 0 : 700;
    const slim = mix(w / h / (shell[2] / shell[3]), 1, s2(lin(0, 0.5, u))); // it starts with the outline of the little screen, so nothing is seen twice
    ctx.save();
    ctx.translate(...at);
    ctx.scale(small * slim, small);
    ctx.translate(-centre[0], -centre[1]);
    within(ctx, wholeClip(u), (q) => within(q, rr(shell[0] - more, shell[1] - more, shell[2] + 2 * more, shell[3] + 2 * more, 110), (c) => within(c, box(shell[0] - more - 2, -10, (shell[2] + 2 * more + 4) * lin(0, 0.18, u), H + 20), clip))); // the picture changes from left to right, as on a screen
    ctx.restore();
  },
};
/** Out of her picture in the glass: a window is let down there, white like the one she sits at in Portland, then it grows until the clip fills the picture. Nothing is ever half transparent. Place and times are those of openInto(MIRROR) */
const outOfTheGlass = {
  k: 'fn', lead: 0.45, dur: 0.75,
  fn(ctx, u, before, clip) {
    before(ctx);
    const share = 1 - (u < 0.5 ? 8 * u ** 4 : 1 - 8 * (1 - u) ** 4);
    const open = s2(lin(0, 0.22, u));
    if (open <= 0) return;
    const [x, y] = MIRROR.map((v) => v * share);
    const size = mix(1, MIRROR[2] / W, share);
    const high = H * size * open;
    const top = y; // it comes down from above her head, never a bar across her face
    const bar = 7 * Math.min(1, 9 * open);
    form(ctx, rr(x - bar, top - bar, W * size + 2 * bar, high + 2 * bar, 5), '#f4f8ff');
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, top, W * size, high);
    ctx.clip();
    ctx.translate(x, y);
    ctx.scale(size, size);
    clip(ctx);
    ctx.restore();
  },
};
const doorAt = (t, s) => {
  const far = 560 * (1 - lin(s.r('4.19') - 0.4, s.r('4.19') + 1.8, t)) ** 2; // she rolls up to the door and comes to a stop before it
  return { band: 0.94 * s2(lin(said(s, '4.19', 'front') - 0.5, said(s, '4.19', 'door') + 0.25, t)), far, turn: -far / WHEEL.r + 0.5 * s2(lin(s.r('4.20') - 0.5, s.r('4.20') + 0.1, t)) + 0.03 * Math.sin(1.1 * t) };
};
const rolling = (t, s) => 2 * Math.PI * lin(s.r('4.20') - 0.28, s.r('4.20') + 1.12, t) ** 1.15;
const tilesAt = (t, s) => {
  const start = s.a + 0.1;
  const last = said(s, '4.21', 'get');
  return { set: (i, side) => clamp((t - start - 0.085 * i - (side > 0 ? 0.05 : 0)) / 0.3), rest: [lin(start + 0.78, start + 1.24, t), lin(start + 0.66, start + 1.12, t)], last: bk(clamp((t - last + 0.5) / 0.52), 1.1), come: 1 - (1 - lin(last - 0.72, last - 0.42, t)) ** 3, cam: s2(lin(s.a, s.b + 0.3, t)) };
};
const queueAt = (t, s) => {
  const [comes, robot, gets, out] = [said(s, '4.23', 'comes'), s.r('4.24'), said(s, '4.24', 'gets'), said(s, '4.24', 'out')];
  return { arms: mix(0.5, 1, s2(lin(s.a + 0.25, said(s, '4.23', 'watching') + 0.1, t))), step: s2(lin(s.a, comes + 0.4, t)), part: s2(lin(robot + 0.25, gets + 0.1, t)), go: lin(robot + 0.35, out + 1.25, t), aside: lin(robot + 0.12, robot + 0.9, t) };
};
const bodyAt = (t, s) => ({ walk: s2(lin(s.a + 0.2, said(s, '4.25', 'body') + 0.2, t)), press: lin(said(s, '4.25', 'body') + 0.05, said(s, '4.25', 'keeps') + 0.05, t), feel: Math.max(0, t - said(s, '4.25', 'keeps')) });
const riverAt = (t, s) => ({ name: s2(lin(s.a + 0.64, s.a + 1.04, t)), dark: mix(0.55, 1, s2(lin(said(s, '4.36', 'shoulders') - 0.7, said(s, '4.36', 'shoulders') + 0.2, t))), turn: -0.3 * Math.sin(Math.PI * lin(s.a + 0.6, s.b, t)) });
const rockAt = (t, s) => {
  const [walk, bring] = [s.r('4.27'), said(s, '4.27', 'bring')];
  const down = s2(lin(walk - 0.45, walk + 0.4, t));
  return { wet: 1 - 0.3 * lin(s.a, walk + 1, t), off: s2(lin(walk + 0.05, bring - 0.2, t)), go: 46 * lin(walk - 0.2, bring - 0.3, t) ** 2 + 190 * Math.max(0, t - bring + 0.3), coat: s2(lin(said(s, '4.27', 'body') + 0.05, said(s, '4.27', 'body') + 0.4, t)), spot: [mix(mix(640, 1060, s2(lin(s.a, s.a + 1.3, t))), 960, down), mix(400, 640, down), mix(640, 900, down)] };
};
const hillAt = (t, s) => ({ walk: 46 * (t - s.a), cans: t > s.r('4.29') - 0.62 && t < s.r('4.30') - 0.02 ? lin(s.r('4.29') - 0.62, s.r('4.30') - 0.02, t) : null, cloth: t >= s.r('4.30') - 0.02 ? lin(s.r('4.30') - 0.02, s.b + 0.05, t) : null });
/** 4.31 to 4.34: the camera comes slowly closer to the country between the hands */
const LAND_EYE = [960, 470];
const toTheLand = (t, s) => 1 + 0.07 * s2(lin(s.a + 0.9, s.b + 0.2, t));
const landAt = (t, s) => {
  const [voice, face, screen, home] = [said(s, '4.32', 'voice'), said(s, '4.33', 'face'), s.r('4.33'), said(s, '4.34', 'home')];
  const [there, tele] = [said(s, '4.31', 'there'), said(s, '4.32', 'telephone')];
  // your hand goes down out of the picture twice: it comes back with a receiver, then it throws a screen over
  const [fetched, thrown] = [tele - 0.3, screen + 0.12];
  const down = (at, before, after) => (t < at ? lin(at - before, at, t) ** 2 : 1 - bk(lin(at, at + after, t), 0.8));
  const [over, landed] = [screen + 0.1, s.r('4.34') - 0.1];
  return {
    walk: 0.1 + 1.12 * lin(s.a, s.r('4.32') + 0.3, t), you: t < s.r('4.32') + 0.3 ? 1 : 0, // you go all the way, until you have gone in behind the fingers of the other hand
    receiver: t >= fetched && t < thrown, sunk: 860 * (t < (fetched + thrown) / 2 ? down(fetched, 0.42, 0.5) : down(thrown, 0.38, 0.36)),
    voice: t > voice - 0.4 ? lin(voice - 0.4, screen + 0.05, t) * 1.03 : null, face: t > over && t < landed ? lin(over, landed, t) : null,
    take: Math.max(...[[there + 0.15, there + 0.95], [screen - 0.3, screen + 0.45], [landed - 0.35, landed + 0.4]].map(([from, to]) => Math.sin(Math.PI * lin(from, to, t)))), shut: s2(lin(home - 0.25, home + 0.75, t)),
  };
};
const fieldAt = (t, s) => { const walker = clamp(0.2 + 0.19 * (t - s.a)); return { way: Math.min(1, Math.max(s2(lin(s.a + 0.1, said(s, '4.35', 'neither') - 0.1, t)), walker + 0.08)), walker }; }; // the path is always there before somebody walks on it
/** Little lights run along the thread, from her window to the little door, from the moment she stands in it */
const pulseAt = (t, s) => { const from = (said(s, '4.38', 'robot') + 0.5 + said(s, '4.38', 'beside')) / 2; return t > from ? ((t - from) * 0.55) % 1 : null; };
const coastAt = (t, s) => {
  const [too, robot, by, wife, turn, controls] = [said(s, '4.38', 'too'), said(s, '4.38', 'robot'), said(s, '4.38', 'beside'), said(s, '4.39', 'wife'), said(s, '4.39', 'turn'), said(s, '4.39', 'controls')];
  const run = lin(too - 0.2, robot + 0.55, t);
  const [portland, grown] = [said(s, '4.37', 'Portland'), s.r('4.38')];
  const over = s.r('4.40') - 0.72; // here the way through the gate begins: by then nobody holds on to the robot
  return {
    they: {
      north: s2(lin(portland - 0.25, portland + 0.35, t)) * (1 - s2(lin(grown + 0.35, too, t))), comes: s2(lin(grown + 0.35, too, t)),
      bend: s2(lin(robot - 0.05, robot + 0.75, t)), step: lin(by - 0.75, by - 0.05, t), touch: s2(lin(by - 0.35, by + 0.16, t)), free: lin(over - 0.62, over, t), wave: s2(lin(controls - 0.25, controls + 0.1, t)),
    },
    names: [s2(lin(said(s, '4.37', 'Portland') - 0.35, said(s, '4.37', 'Portland') + 0.05, t)), s2(lin(said(s, '4.37', 'Francisco') - 0.55, said(s, '4.37', 'Francisco') - 0.1, t))],
    grown: s2(lin(s.r('4.38') - 0.1, too + 0.45, t)), run: run > 0 && run < 1 ? s2(run) * 0.5 + run * 0.5 : null, open: 0.92 * s2(lin(robot - 0.05, robot + 0.4, t)), inside: s2(lin(robot + 0.5, by, t)),
    pulse: pulseAt(t, s), // from now on what she does runs down the thread, always starting at her window
    wife: s2(lin(wife - 0.25, turn + 0.1, t)), both: s2(lin(turn - 0.15, controls, t)), wave: s2(lin(controls - 0.15, controls + 0.15, t)),
  };
};
const gameAt = (t, s) => {
  const words = ['rock', 'paper', 'scissors'].map((word) => said(s, '4.40', word));
  const [loses, flips, upside, down] = [said(s, '4.41', 'loses'), said(s, '4.42', 'flips'), said(s, '4.42', 'upside'), said(s, '4.42', 'down')];
  const beat = words.reduce((sum, at) => sum + Math.sin(Math.PI * lin(at - 0.2, at + 0.16, t)), 0);
  const show = loses - 0.55; // both show what they have
  const again = [1.32, 0.88, 0.44].reduce((sum, ago) => sum + 2.1 * Math.sin(Math.PI * lin(show - ago - 0.04, show - ago + 0.36, t)), 0); // now it counts: three clear beats, then both open their hands
  const glad = s2(lin(upside + 0.1, down + 0.1, t)); // it lifts its head again and claps with its two fingers
  return {
    drop: s2(lin(s.a - 0.5, words[0] - 0.12, t)), shake: -(beat + again),
    near: s2(lin(s.a + 0.1, words[2] + 0.7, t)) * (1 - 0.56 * s2(lin(loses + 0.7, upside + 0.05, t))), // back a little, so that all of him fits in when he turns over
    grip: t < show - 0.05 ? 1 : mix(mix(1, -1, s2(lin(show - 0.05, show + 0.12, t))), 0.15 + 0.75 * Math.sin(15 * (t - down)), glad),
    sign: mixPose(POSE.fist, POSE.scissors, s2(lin(show - 0.05, show + 0.12, t))), droop: s2(lin(loses, loses + 0.4, t)) * (1 - glad),
    flip: 0.5 * s2(lin(flips - 0.2, upside + 0.3, t)) + 0.5 * s2(lin(s.r('4.43') - 0.38, s.r('4.43') + 0.3, t)), // a slow turn, then he hangs there head down for a while
    applause: s2(lin(upside, down + 0.2, t)),
    plays: s2(lin(s.a - 0.3, words[0] - 0.1, t)), glad, pulse: pulseAt(t, s),
  };
};
const mirrorAt = (t, s) => {
  const [sisters, machine, porto, did] = [said(s, '4.43', 'sisters'), said(s, '4.44', 'machine'), s.r('4.45'), said(s, '4.46', 'did')];
  return {
    clear: s2(lin(s.a - 0.3, s.a + 1.1, t)), machine: s2(lin(machine - 0.15, machine + 0.2, t)), porto: s2(lin(porto + 0.05, porto + 0.55, t)), her: s2(lin(did - 0.4, did + 0.1, t)),
    near: 0.16 * s2(lin(s.a - 0.2, machine, t)) + 0.3 * s2(lin(porto - 0.2, did + 0.4, t)), // the camera goes in between the two backs, to the one in the middle
    turn: 0.4 * s2(lin(sisters - 0.2, sisters + 0.5, t)) + 0.6 * s2(lin(did - 0.3, did + 0.35, t)),
  };
};
/** The camera breathes: a slow drift over every picture and every way between two, at rest at both seams and round the clips */
let breathing = false;
function breathe(ctx, t, s, draw) {
  const calm = t < s.r('4.17') ? s2(lin(s.r('4.01') + 0.5, s.r('4.02'), t)) * (1 - s2(lin(s.r('4.16'), s.r('4.17') - 0.6, t))) : s2(lin(s.r('4.18') + 0.5, s.r('4.19') + 0.6, t)) * (1 - s2(lin(s.r('4.46') - 0.4, s.r('4.47') - 0.7, t)));
  if (breathing || calm <= 0) return draw();
  breathing = true; // before() and after() inside a way are drawn with it already
  const at = [W / 2 + calm * 26 * Math.sin((t * Math.PI) / 7), H / 2 + calm * 9 * Math.sin((t * Math.PI) / 5 + 1)];
  placed(ctx, at, 1 + calm * (0.04 + 0.012 * Math.sin((t * Math.PI) / 8.5)), middle, draw);
  breathing = false;
}
const alive = (shot) => ({
  ...shot,
  draw: (ctx, t, s) => breathe(ctx, t, s, () => shot.draw(ctx, t, s)),
  out: shot.out.k === 'fn' ? { ...shot.out, fn: (ctx, u, before, after, t, s) => breathe(ctx, t, s, () => shot.out.fn(ctx, u, before, after, t, s)) } : shot.out,
});
export default () => [
  // ── 4.01 · all white, one warm window ──
  {
    id: '4.01',
    draw(ctx, t, s) {
      houseInSnow(ctx, t, { white: 1 - s2(lin(s.a + 0.25, s.a + 1.05, t)), ploughAt: 0.16 + 0.2 * (t - s.a) });
    },
    out: { // into the window: its cross becomes the cross of the window inside
      k: 'fn', lead: 0.45, dur: 1.25,
      fn(ctx, u, before, after, t, s) {
        const seam = 0.52;
        const zoom = 26 ** s2(lin(0, seam, u));
        const go = (zoom - 1) / 25;
        const cross = [BIG.x, BIG.y - 150];
        if (u < seam) placed(ctx, pointBetween([HOUSE.x, HOUSE.y], middle, go), zoom, [HOUSE.x, HOUSE.y], before);
        else toTheTwo(ctx, t, s.b, s.r('4.03'), () => {
          const out = s2(lin(seam, 1, u));
          placed(ctx, pointBetween(middle, cross, out), 4.8 ** (1 - out), cross, (c) => atTheWindow(c, t, { names: [0, 0], glow: 1 - lin(0.05, 0.85, out), frame: 1 - s2(out), part: 'window' }));
          const gap = [870, cross[1]]; // they stand nearer to us than the window, so the camera backs away between them
          placed(ctx, pointBetween(middle, gap, out), 19 ** (1 - out), gap, (c) => atTheWindow(c, t, { hand: 0, part: 'people' }));
        });
      },
    },
  },
  // ── 4.02 · Brenda and Brian at the window ──
  {
    id: '4.02',
    draw(ctx, t, s) {
      const [chair, husband] = [s.w('wheelchair'), s.w('Brian')];
      toTheTwo(ctx, t, s.a, s.b, (c) => atTheWindow(c, t, { names: [s2(lin(Math.max(chair - 0.3, s.a + 0.8), Math.max(chair + 0.1, s.a + 1.2), t)), s2(lin(husband - 0.2, husband + 0.15, t))], hand: s2(lin(husband - 0.45, husband + 0.2, t)), turn: [0.45 * s2(lin(husband - 0.1, husband + 0.5, t)) * (1 - s2(lin(s.b - 1.1, s.b - 0.4, t))), -0.4 * s2(lin(husband + 0.3, husband + 0.9, t))] }));
    },
    out: { // the sheet with their hours falls through the picture and stands up on the window sill
      k: 'fn', lead: 0.6, dur: 1.2,
      fn(ctx, u, before, after, t, s) {
        const S = overPaper(t, following(s, '4.06'));
        const goal = sheetRect(S);
        const down = s2(lin(0, 0.46, u));
        const back = s2(lin(0.5, 0.92, u));
        if (u < 0.48) placed(ctx, pointBetween([960, 760], [960, 500], down), 1 + 1.5 * down, [960, 760], before);
        else after(ctx);
        const sheet = u < 0.48 ? [mix(300, -160, down), mix(-1500, -120, down), mix(1100, 2240, down), 1400] : [-160, -120, 2240, 1400].map((v, i) => mix(v, goal[i], back));
        const [x, y, w, h] = sheet;
        const tilt = 0.09 * Math.sin(Math.PI * 2 * down) * (1 - back);
        ctx.save();
        ctx.globalAlpha *= 1 - lin(0.86, 1, u);
        ctx.translate(x + w / 2, y + h / 2);
        ctx.rotate(tilt);
        ctx.transform(1, 0, 0.03 * back, 1, -0.015 * h * back, 0); // it leans as the one on the sill does
        form(ctx, box(-w / 2 + 14, -h / 2 + 22, w, h), rgba('#4a5fb4', 0.35 * (1 - back)));
        form(ctx, box(-w / 2, -h / 2, w, h), '#f7f3ea', sh(w * 0.6, -h * 0.4, -w * 0.2, h * 0.3, '#ffffff', 1), sh(-w * 0.53, h / 2, 0, h * 0.1, '#c5cdf0', 0.8));
        ctx.translate(-w / 2, h / 2);
        weekLines(ctx, w, h, 0.75);
        ctx.restore();
      },
    },
  },
  // ── 4.03 to 4.05 · 112 paper hours, one row, and what is left ──
  {
    id: '4.03',
    draw(ctx, t, s) {
      paperHours(ctx, t, overPaper(t, s), paperOf(t, s));
    },
    out: { // the last one stands outside before the door: the white wall of the house moves in behind her
      k: 'fn', lead: 0.6, dur: 1.15,
      fn(ctx, u, before, after, t, s) {
        const S = overPaper(t, s);
        const [hx, hy, hs] = helperAt(S, LAST_HELPER);
        const go = s2(u);
        const [bx, by, bs] = BELL_HELPER;
        const at = [mix(hx, bx, go), mix(hy, by, go) - 90 * Math.sin(Math.PI * go)];
        const x = mix(W + 60, -60, s2(lin(0.06, 0.92, u)));
        paperHours(ctx, t, S, { ...paperOf(t, s), taken: LAST_HELPER, left: 1 - lin(0, 0.3, u) });
        within(ctx, box(x, -10, W + 200, H + 20), (c) => { c.translate(Math.max(0, x + 60) * 0.55, 0); bellWall(c, t, { helper: false }); });
        if (x > -60) form(ctx, box(x - 34, -20, 68, H + 40), '#fbfcff', sh(x - 50, 0, x + 10, 0, '#ffffff', 1), sh(x + 44, 0, x - 10, 0, '#8fa3e4', 0.9));
        const size = mix(hs, bs, go);
        asOne(ctx, 0.6 * lin(0.75, 1, u), (c) => { c.translate(...at); c.transform(bs, 0, -1.9, -0.62, 0, 0); reachingHelper(c, 0, '#141d58'); });
        ctx.save(); ctx.translate(...at); ctx.rotate(-0.16 * Math.sin(Math.PI * go)); ctx.scale(size, size); withUnit(size, () => { // out of the shade into the light of the lamp
          if (u < 0.36) faded(ctx, 1 - lin(0.22, 0.36, u), () => { ctx.save(); helperInRow(ctx, LAST_HELPER); ctx.restore(); });
          asOne(ctx, lin(0, 0.22, u), (c) => reachingHelper(c, 0, null, mixHex('#8a93e2', '#fbfaff', Math.round(16 * lin(0.05, 0.6, u)) / 16)));
        });
        ctx.restore();
        within(ctx, box(x, -10, W + 200, H + 20), (c) => { c.translate(Math.max(0, x + 60) * 0.55, 0); flakes(c, t); }); // outside it snows, before her too
      },
    },
  },
  // ── 4.06 · a bell as big as a moon ──
  {
    id: '4.06',
    draw(ctx, t, s) {
      const [rings, never] = [s.w('rings'), s.w('never')];
      const hop = [never + 0.1, rings - 0.12, rings + 0.34].reduce((sum, at) => sum + Math.sin(Math.PI * lin(at, at + 0.36, t)), 0);
      bellWall(ctx, t, { reach: s2(lin(s.a + 0.56, never + 0.05, t)), hop, fall: s2(lin(s.b - 0.42, s.b - 0.08, t)) });
    },
    out: { // the draught of a door that opens beside her
      k: 'fn', lead: 0.44, dur: 1.2,
      fn(ctx, u, before, after, t) {
        const hole = BELL_DOOR;
        const leaf = s2(lin(0, 0.42, u));
        const go = s2(lin(0.2, 1, u));
        through(ctx, go, hole, before, after);
        if (go < 0.5) { // the leaf swings away from us
          const z = (Math.max(W / hole[2], H / hole[3]) * 1.02) ** go;
          const k = (z - 1) / (Math.max(W / hole[2], H / hole[3]) * 1.02 - 1);
          placed(ctx, pointBetween([hole[0] + hole[2] / 2, hole[1] + hole[3] / 2], middle, k), z, [hole[0] + hole[2] / 2, hole[1] + hole[3] / 2], (c) => {
            const wide = hole[2] * Math.cos(leaf * 1.5);
            doorLeaf(c, hole, wide, 60 * Math.sin(leaf * 1.5));
            beforeTheDoor(c, t, 1 - lin(0.2, 0.45, go));
          });
        }
      },
    },
  },
  // ── 4.07 · something very thin comes in ──
  {
    id: '4.07',
    draw(ctx, t, s) {
      entrance(ctx, t, enterAt(t, s));
    },
    out: { // the camera goes out again through the door, the light there is the light on the poster. The pole rolls on
      k: 'fn', lead: 0.5, dur: 1.05,
      fn(ctx, u, before, after, t, s) {
        const E = ENTRANCE;
        const hole = [E.x, E.y, E.w, E.h];
        // the pole drives across the hall, over the threshold and out onto the pavement; the picture that it stands in grows meanwhile
        const centre = [E.x + E.w / 2, E.y + E.h / 2];
        const full = Math.max(W / E.w, H / E.h) * 1.02;
        const view = (v) => { const zoom = full ** s2(v); const at = pointBetween(centre, middle, (zoom - 1) / (full - 1)); const outline = box(...hole).map(([x, y]) => [at[0] + (x - centre[0]) * zoom, at[1] + (y - centre[1]) * zoom]); return { zoom, at, outline, cover: covering(outline, at) }; };
        const inHall = ([x, y, h], { zoom, at }) => [at[0] + (x - centre[0]) * zoom, at[1] + (y - centre[1]) * zoom, h * zoom];
        const [from, sill, over] = [entranceAt(1), [E.x + 150, 754, 420], 0.36];
        const now = view(u);
        const more = (k) => ({ t, yaw: mix(60, 92, k), lift: mix(0.36, 0.6, k), out: mix(0.24, 0.42, k), roll: 900 + 700 * u, tone: { l: mix(0.25, 1, k), r: mix(1, 0.2, k), shade: 0.42, light: '#fff3d2' } });
        const drives = lin(0, over, u) ** 1.5;
        const inside = [mix(from.x, sill[0], drives), mix(from.y, sill[1], drives), from.h * (sill[2] / from.h) ** drives]; // where it is in the hall
        const k = 1 - (1 - lin(over, 1, u)) ** 1.8;
        let [x, y, h] = inHall(inside, now);
        if (u >= over) {
          const then = view(over);
          const s0 = inHall(sill, then);
          const start = [(s0[0] - then.at[0]) / then.cover + middle[0], (s0[1] - then.at[1]) / then.cover + middle[1], s0[2] / then.cover];
          const target = [mix(330, POSTER_POLE.x, posterAt(t, following(s, '4.10')).u), POSTER_POLE.y, POSTER_POLE.h];
          h = start[2] * (target[2] / start[2]) ** k;
          const g = (start[2] - h) / (start[2] - target[2]);
          const inner = Math.min(...now.outline.map(([px]) => px)) + (0.1 * h + 48) * Math.max(1, now.cover); // it keeps clear of the door frame, so its tag stays whole
          [x, y, h] = [Math.max(inner, now.at[0] + (mix(start[0], target[0], g) - middle[0]) * now.cover), now.at[1] + (mix(start[1], target[1], g) - middle[1]) * now.cover, h * now.cover];
        }
        // its shadow goes with it: first long over the boards towards us, then, outside, over the snow and up the wall
        const stands = { x: (x - now.at[0]) / now.cover + middle[0], y: (y - now.at[1]) / now.cover + middle[1], h: h / now.cover };
        const came = s2(lin(0, 0.5, u)); // the wall with the poster comes in from the side, as when the camera turns, a hard edge in front of the firs
        through(ctx, s2(u), hole, (c) => { entrance(c, t, { ...enterAt(t, s), robot: false }); hallShadow(c, { x: inside[0], y: inside[1], h: inside[2] }, 1 - lin(0.28, 0.44, u), { yaw: 60, lift: 0.36, out: 0.24 }); }, (c) => within(c, box((W + 80) * (1 - came) - 40, -40, W + 80, H + 80), (q) => {
          q.translate((W + 80) * (1 - came), 0);
          posterWall(q, t, { u: posterAt(t, following(s, '4.10')).u, robot: false, stands, shade: s2(lin(0.5, 0.64, u)) });
          if (came < 1) form(q, box(-40, -40, 60, H + 80), '#fbfcff', sh(-50, 0, 0, 0, '#ffffff', 1), sh(26, 0, -10, 0, '#8fa3e4', 0.9));
        }));
        if (u < over) onTrial(ctx, { x, y, h }, more(0), 0);
        else {
          const ground = now.outline.map(([px, py]) => [px, py > now.at[1] ? py + 70 * now.zoom : py]); // its wheels are not cut off by the threshold
          const away = s2(lin(0.68, 0.88, u)); // the wind turns the tag until only its edge is left
          within(ctx, ground, (c) => onTrial(c, { x, y, h }, more(s2(k)), 0.5 * Math.PI * away, away < 1 ? 1 : 0));
        }
      },
    },
  },
  // ── 4.08 and 4.09 · the hero, and a coat hanger ──
  {
    id: '4.08',
    draw(ctx, t, s) {
      posterPicture(ctx, t, s);
    },
    out: { // the hat comes close, slips up, and under its brim is a tiny door
      k: 'fn', lead: 0.45, dur: 0.95,
      fn(ctx, u, before, after, t, s) {
        const up = s2(lin(0.5, 1, u));
        const hatAt = [960 + (HUNG_HAT.x - HOOK[0]) * 2.35, 600 + (HUNG_HAT.y - HOOK[1]) * 2.35];
        if (u < 0.5) { const z = 9 ** s2(lin(0, 0.5, u)); placed(ctx, pointBetween(hatAt, middle, lin(1, 9, z)), z, hatAt, u < 0.14 ? before : (c) => posterPicture(c, t, s, { hat: false, hatShade: 1 - lin(0.14, 0.32, u) })); }
        else after(ctx);
        if (u > 0.04) { // first it lies exactly on the one on the hook, then it leaves
          const z = 9 ** s2(lin(0, 0.5, u));
          const grow = s2(lin(0.14, 0.49, u));
          const own = HUNG_HAT.size * 2.35;
          const size = u < 0.5 ? own * z * (23 / (own * 9)) ** grow : mix(23, 7.4, up); // it is the small one on the hook, only nearer
          const place = u < 0.5 ? pointBetween(pointBetween(hatAt, middle, lin(1, 9, z)), [960, 1540], grow) : pointBetween([960, 1540], [900, 40], up);
          ctx.save(); ctx.translate(...place); ctx.rotate(-0.05 * up); ctx.scale(size, size);
          ctx.translate(0, -HUNG_HAT.drop); ctx.rotate(posterAt(t, s).swing * (1 - grow)); ctx.translate(0, HUNG_HAT.drop);
          faded(ctx, lin(0.04, 0.14, u), () => withUnit(size, () => feltHat(ctx))); ctx.restore();
        }
      },
    },
  },
  // ── 4.10 · who is behind this one ──
  {
    id: '4.10',
    draw(ctx, t, s) {
      const [behind, one] = [s.w('behind'), s.w('one')];
      const knocks = [behind - 0.12, behind + 0.12].reduce((sum, at) => sum + Math.sin(Math.PI * lin(at - 0.09, at + 0.09, t)), 0);
      mastDoor(ctx, t, { hand: s2(lin(s.a + 0.35, Math.max(behind - 0.12, s.a + 0.75), t)) * (1 - s2(lin(one - 0.12, one + 0.3, t))), knock: knocks, open: 0.94 * s2(lin(one - 0.2, one + 0.18, t)), note: s2(lin(one + 0.15, s.b - 0.32, t)), brim: 0 });
    },
    out: { // the note folds open to both sides, runs across the whole picture, and is the strip on their wall
      k: 'fn', lead: 0.15, dur: 1.1,
      fn(ctx, u, before, after, t, s) {
        const wide = s2(lin(0, 0.42, u));
        const small = s2(lin(0.44, 1, u));
        const band = [[-40, 260, W + 80, 520], BACK_STRIP].reduce((a, b) => a.map((v, i) => mix(v, b[i], small)));
        const split = s2(lin(0.36, 0.86, u));
        const cut = band[1] + band[3] / 2;
        if (split > 0) planRoom(ctx, t, planAt(t, s.b));
        const old = (c) => mastDoor(c, t, { open: 0.94, hand: 0, note: null });
        if (split <= 0) old(ctx);
        else if (split < 1) for (const [y, h, way] of [[0, cut, -1], [cut, H - cut, 1]]) within(ctx, box(-10, y + way * split * 700, W + 20, h), (c) => { c.translate(0, way * split * 700); old(c); });
        if (u < 0.995) faded(ctx, 1 - lin(0.88, 0.99, u), () => foldedNote(ctx, 960, 720, 760, { flat: wide, band }));
      },
    },
  },
  // ── 4.11 and 4.12 · Brian's plan runs round the room ──
  {
    id: '4.11',
    draw(ctx, t, s) {
      const [seven, things] = [said(s, '4.12', 'twenty-seven'), said(s, '4.12', 'things')];
      const n = lin(seven - 0.35, things + 0.45, t) * 27;
      const number = lin(seven - 0.35, things - 0.08, t) * 27; // it says 27 when the voice has said it, and stands until the camera leaves; the last signs still go on
      placed(ctx, PLAN_EYE, toThePlan(t, s), PLAN_EYE, (c) => planRoom(c, t, { ...planAt(t, s.a), lit: (i) => clamp((n - i) * 0.7), count: s2(lin(seven - 0.3, seven, t)), counted: Math.max(1, Math.min(27, Math.ceil(number))) }));
    },
    out: { // the first stop: its little picture opens like a round window, behind it is the box itself
      k: 'fn', lead: 0.5, dur: 1,
      fn(ctx, u, before, after, t, s) {
        const e = s2(u);
        const z = 1 + 1.6 * e;
        const near = toThePlan(t, s);
        const first = pointBetween(PLAN_EYE, FIRST_STOP, near);
        const spot = [Math.max(64, first[0]), first[1]];
        const at = pointBetween(spot, [960, 180], e);
        placed(ctx, at, z, spot, before);
        const r = mix(FIRST_STOP[2] * near, 2050, e ** 2.2);
        const shown = lin(0, 0.1, u);
        form(ctx, (c) => c.arc(...at, r + 26 * Math.sin(Math.PI * u), 0, 7), rgba('#ffcf6b', shown));
        if (shown === 1) within(ctx, (c) => c.arc(...at, r, 0, 7), (c) => {
          placed(c, at, mix(r > 0 ? 1.7 : 1, 1, e), [960, 180], after);
          veil(c, '#ffcf6b', 1 - lin(0.1, 0.5, u));
        });
      },
    },
  },
  // ── 4.13 and 4.14 · a ride on its gripper, two stops ──
  {
    id: '4.13',
    draw(ctx, t, s) {
      gripperRide(ctx, t, rideAt(t, s));
    },
    out: { // the ride goes on into the bathroom, and the rim of the plate becomes the rim of the basin. Slowly: walls and doors pass, bright and dark
      k: 'fn', lead: 0.34, dur: 1.5,
      fn(ctx, u, before, after, t, s) {
        const ride = rideAt(t, s);
        const next = washAt(t, following(s, '4.17'));
        beside(ctx, u, (c) => gripperRide(c, t, { ...ride, take: 0, own: 0 }), (c) => bathroom(c, t, { ...next, basin: false }));
        const e = s2(lin(0.05, 0.95, u));
        const held = plateNow(t);
        const E = { x: mix(held[0], BASIN.x, e), y: mix(held[1], BASIN.y, e), rx: PLATE[2] * (BASIN.rx / PLATE[2]) ** e, ry: 85 * (BASIN.ry / 85) ** e };
        if (u < 0.48) gripperRide(ctx, t, { ...ride, own: 1 - s2(lin(0.07, 0.48, u)), only: true, plate: false });
        washBasin(ctx, t, { E, tap: s2(lin(0.6, 1, u)), plate: 1 - e, dim: e });
        ctx.save(); ctx.translate(-W * s2(u), 0); gripperRide(ctx, t, { ...ride, only: 'arm' }); ctx.restore(); // lunch stays with Brian, in his hand
        if (u < 0.08) onOnePage(ctx, 1 - lin(0, 0.08, u), (c) => { c.translate(-W * s2(u), 0); within(c, box(0, 0, W, H), before); }); // it moves with the walls, so nothing is seen twice
      },
    },
    fast: (s) => [[said(s, '4.14', 'nudges') - 0.36, said(s, '4.14', 'nudges') + 0.24]],
  },
  // ── 4.15 and 4.16 · over the rim of the basin ──
  {
    id: '4.15',
    draw(ctx, t, s) {
      bathroom(ctx, t, washAt(t, s));
    },
    out: ontoScreen,
  },
  // ── 4.18 · and Brenda? ──
  {
    id: '4.18',
    fromClip: { // the clip ran on the little screen of his pole: as soon as he has said his sentence the camera draws back from it, the pole stands in the hall, and there at the door is she
      k: 'fn', lead: 0.92, dur: 1.55,
      fn(ctx, u, clip, after) {
        const [sx, sy, , sh0] = HALL_SCREEN;
        const shell = [FRAMED.x - 96, FRAMED.y - 84, FRAMED.w + 192, FRAMED.h + 168];
        const centre = [shell[0] + shell[2] / 2, shell[1] + shell[3] / 2];
        const full = shell[3] / sh0;
        const zoom = full ** (1 - s2(u ** 0.9));
        const at = pointBetween([sx, sy], centre, (zoom - 1) / (full - 1));
        placed(ctx, at, zoom, [sx, sy], after);
        const small = zoom / full;
        const wall = 1 - s2(lin(0.05, 0.4, u)); // the warm wall round it goes out
        const slide = s2(lin(0.05, 0.24, u)); // its mast goes to where the one in the hall stands
        clipWall(ctx, at, small, centre, wall, { mast: [mix(870, 766, slide), mix(180, 132, slide)] });
        const more = wall < 1 ? 0 : 700;
        const slim = mix(1, HALL_SCREEN[2] / HALL_SCREEN[3] / (shell[2] / shell[3]), s2(lin(0.4, 1, u)));
        faded(ctx, 1 - lin(0.84, 0.99, u), () => {
          ctx.save();
          ctx.translate(...at);
          ctx.scale(small * slim, small);
          ctx.translate(-centre[0], -centre[1]);
          const picture = (c) => within(c, wholeClip(1 - u), clip);
          within(ctx, rr(shell[0] - more, shell[1] - more, shell[2] + 2 * more, shell[3] + 2 * more, 110), picture);
          const labels = more ? 0 : 1 - lin(0.05, 0.2, u); // name and source stand beside the screen: they go before it gets small
          if (labels > 0) faded(ctx, labels, (q) => within(q, (c) => { c.roundRect(84, 706, 383, 142, 8); c.roundRect(80, 54, 348, 98, 8); }, picture));
          ctx.restore();
        });
      },
    },
    draw(ctx, t, s) {
      atTheDoor(ctx, t, { turn: 0.5 * Math.sin(Math.PI * lin(s.a + 0.2, s.b, t)), reach: s2(lin(s.w('Brenda') - 0.1, s.w('Brenda') + 0.4, t)), look: -58 * (1 - s2(lin(s.a + 0.62, s.a + 1.1, t))) });
    },
    out: { // the camera goes round her: her front wheel turns from its edge to its side
      k: 'fn', lead: 0.4, dur: 1,
      fn(ctx, u, before, after, t, s) {
        const from = [1142, 900, 119];
        const V = WHEEL;
        const e = s2(u);
        const r = from[2] * (V.r / from[2]) ** e;
        const go = (r - from[2]) / (V.r - from[2]);
        const [x, y] = [mix(from[0], V.x, go), mix(from[1], V.y, go)];
        placed(ctx, [x, y], r / from[2], from, before);
        const edge = mix(W + 60, -60, s2(lin(0.2, 0.92, u)));
        within(ctx, box(edge, -10, W + 80, H + 20), (c) => { c.translate((edge + 60) * 0.3, 0); wheelAtDoor(c, t, { ...doorAt(t, s), wheel: false }); });
        if (edge > -60) form(ctx, box(edge - 40, -20, 44, H + 40), '#93a4e4', sh(edge + 10, 0, edge - 40, 0, '#f2f5ff', 0.9));
        const side = Math.max(0.21, Math.sin((s2(lin(0.2, 1, u)) * Math.PI) / 2));
        const tread = 0.2 * r * (1 - s2(lin(0.2, 1, u)));
        ctx.save();
        ctx.globalAlpha *= lin(0.02, 0.2, u);
        ctx.translate(x, y);
        ctx.scale(side, 1);
        if (tread > 2) form(ctx, (c) => c.arc(-tread / side, 0, r, 0, 7), '#10143a');
        greatWheel(ctx, 0, 0, r, doorAt(t, s).turn, { lit: mix(0.6, 0.35, e), light: [0.86, -0.5] });
        ctx.restore();
      },
    },
  },
  // ── 4.19 · the front wheel at the threshold ──
  {
    id: '4.19',
    draw(ctx, t, s) {
      wheelAtDoor(ctx, t, doorAt(t, s));
    },
    out: { // the white street comes in through the door and takes the whole picture. The wheel stays where it is
      k: 'fn', lead: 0.42, dur: 0.6,
      fn(ctx, u, before, after, t, s) {
        const x = mix(W + 70, -40, s2(u));
        const a = 1 + rolling(t, following(s, '4.21'));
        before(ctx);
        within(ctx, box(x, -10, W + 60, H + 20), after);
        if (u < 0.98) form(ctx, box(x - 60, -10, 62, H + 20), '#4a60b8', sh(x + 6, 0, x - 60, 0, '#eaf0ff', 0.9));
        faded(ctx, lin(0, 0.15, u) * (1 - lin(0.85, 1, u)), () => greatWheel(ctx, WHEEL.x, WHEEL.y, WHEEL.r, mix(doorAt(t, s).turn, 0.35, s2(u)), { lit: 1, light: [mix(0.86, -Math.sin(a), s2(u)), mix(-0.5, -Math.cos(a), s2(u))] }));
      },
    },
  },
  // ── 4.20 · out she goes ──
  {
    id: '4.20',
    draw(ctx, t, s) {
      outSheGoes(ctx, t, { angle: rolling(t, s) });
    },
    out: { // snow flies up, and what comes down are tiles
      k: 'fn', lead: 0.34, dur: 1,
      fn(ctx, u, before, after) {
        if (u < 0.5) before(ctx);
        else after(ctx);
        veil(ctx, '#e6ecfd', u < 0.5 ? lin(0.2, 0.36, u) : 1 - lin(0.5, 0.56, u)); // no dark gap between the clumps
        clumps(ctx, u);
      },
    },
    fast: (s) => [[s.a - 0.3, s.a + 1.2]],
  },
  // ── 4.21 · mahjong ──
  {
    id: '4.21',
    draw(ctx, t, s) {
      mahjongStreet(ctx, t, tilesAt(t, s));
    },
    out: { // the white tiles froth up and are the foam in a bath
      k: 'fn', lead: 0.6, dur: 1.4,
      fn(ctx, u, before, after) {
        if (u < 0.5) before(ctx);
        else after(ctx);
        tideOfFoam(ctx, 1 - Math.abs(2 * u - 1) ** 1.35);
      },
    },
  },
  // ── 4.22 · a few hours ──
  {
    id: '4.22',
    draw(ctx, t, s) {
      const [hours, worth] = [s.w('hours'), s.w('worth')];
      const toes = Math.sin(Math.PI * lin(s.a + 1.2, s.a + 2.3, t)) + s2(lin(hours - 0.1, hours + 0.4, t)) * (1 - 0.6 * s2(lin(worth, worth + 0.6, t)));
      placed(ctx, [960, 620], 1 + 0.05 * s2(lin(s.a, s.b, t)), [960, 620], (c) => bathTime(c, t, { stretch: toes, words: s2(lin(hours - 0.45, hours + 0.05, t)) }));
    },
    out: { // the bubbles come up to us and are round helmets, seen from straight above
      k: 'fn', lead: 0.6, dur: 1.35,
      fn(ctx, u, before, after, t, s) {
        const e = s2(u);
        const q = queueAt(t, following(s, '4.25'));
        placed(ctx, [960, 900], 1 + 0.5 * e, [960, 900], before);
        // seven bubbles come up out of the foam. They grow, run together, and behind them lies the ground from above
        const holes = [[960, 300], [960, 1000], [330, 860], [1600, 820], [250, 230], [1700, 190], [1300, 560]].map(([x, y], i) => { const k = lin(0.05 + 0.04 * i, 0.5 + 0.04 * i, u); return [x, y + 520 * (1 - s2(k)) * (y < 700 ? 1 : 0.4), 820 * k ** 1.8]; }).filter(([, , size]) => size > 3);
        const ground = { ...q, helmets: 0, shadows: s2(lin(0.55, 1, u)) };
        if (u > 0.82) doorFromAbove(ctx, t, ground);
        else if (holes.length) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 22;
          for (const [x, y, size] of holes) { ctx.beginPath(); ctx.arc(x, y, size, 0, 7); ctx.stroke(); } // under the ground: a skin only where they end
          within(ctx, (c) => holes.forEach(([x, y, size]) => { c.moveTo(x + size, y); c.arc(x, y, size, 0, 7); }), (c) => doorFromAbove(c, t, ground));
        }
        doorFromAbove(ctx, t, { ...q, foam: 1 - s2(lin(0.1, 0.9, u)), helmets: s2(lin(0, 0.2, u)), queue: true });
      },
    },
  },
  // ── 4.23 and 4.24 · who comes in, and who gets to go out ──
  {
    id: '4.23',
    draw(ctx, t, s) {
      doorFromAbove(ctx, t, queueAt(t, s));
    },
    out: { // the shadow of the wheelchair stays behind, gets up and grows until it is somebody who sits. From behind her a room opens like a fan of light, then a light goes on inside her
      k: 'fn', lead: 0.5, dur: 1.5,
      fn(ctx, u, before, after, t, s) {
        const grown = s2(lin(0.02, 0.6, u));
        const h = 150 * (SEATED.h / 150) ** grown;
        const near = (h - 150) / (SEATED.h - 150);
        const P = { x: mix(1006, SEATED.x, near), y: mix(352, SEATED.y, near), h };
        const fan = 1.06 * s2(lin(0.26, 0.76, u));
        if (fan < 1) before(ctx);
        const room = (c) => bodyThatKeeps(c, t, { part: 'room', shadow: P });
        if (fan >= 1) room(ctx);
        else if (fan > 0) within(ctx, (c) => { c.moveTo(P.x, P.y); c.arc(P.x, P.y, 3200, -Math.PI / 2 - fan, -Math.PI / 2 + fan); c.closePath(); }, room);
        if (grown < 1) {
          const up = s2(lin(0.02, 0.36, u)); // it lies on the snow, then it stands
          const alpha = lin(0, 0.1, u) * mix(0.5, 1, lin(0.1, 0.34, u));
          const she = (c) => seatedShadow(c, P, mixHex('#5a66b6', '#1f2866', Math.round(16 * lin(0.06, 0.4, u)) / 16));
          ctx.save();
          ctx.translate(P.x, P.y); ctx.transform(1, 0, mix(-0.55, 0, up), mix(0.32, 1, up), 0, 0); ctx.translate(-P.x, -P.y);
          if (alpha < 1) asOne(ctx, alpha, she); else she(ctx);
          ctx.restore();
        } else bodyThatKeeps(ctx, t, { ...bodyAt(t, following(s, '4.26')), part: 'body', lit: s2(lin(0.6, 0.92, u)), glow: s2(lin(0.6, 0.9, u)) });
      },
    },
  },
  // ── 4.25 · the body that keeps you in ──
  {
    id: '4.25',
    draw(ctx, t, s) {
      bodyThatKeeps(ctx, t, bodyAt(t, s));
    },
    out: { // its hand lies on the skin from inside and leaves a print. The light goes out, the print stays: now it is a wet hand on a rock, and a torch comes
      k: 'fn', lead: 0.5, dur: 1.25,
      fn(ctx, u, before, after, t, s) {
        const e = s2(lin(0, 0.6, u));
        const touch = [975, 722];
        const near = pointBetween(touch, [PRINT[0] + 20, PRINT[1] + 90], e);
        const grown = s2(lin(0.14, 0.58, u));
        const light = s2(lin(0.5, 1, u));
        const glow = 1 - s2(lin(0.5, 0.86, u));
        const next = rockAt(t, following(s, '4.28'));
        if (u < 0.5) placed(ctx, near, 5.5 ** e, touch, before);
        else paintedPeople(ctx, t, { ...next, print: u > 0.7 ? 1 - glow : 0, spot: [mix(PRINT[0], next.spot[0], light), mix(PRINT[1], next.spot[1], light), mix(260, next.spot[2], light)] });
        veil(ctx, '#2a2452', u < 0.5 ? s2(lin(0.26, 0.49, u)) : 1 - lin(0.5, 0.68, u)); // night between the two, only the hand shines
        // while it lies over the night it shines by itself, then the same print lies in the rock under the light of the torch
        asOne(ctx, lin(0.12, 0.2, u) * (1 - s2(lin(0.7, 0.96, u))), (c) => wetHand(c, next.wet, [mix(near[0], PRINT[0], grown), mix(near[1] - 12, PRINT[1], grown), PRINT[2] * (52 / PRINT[2]) ** (1 - grown)], glow));
      },
    },
  },
  // ── 4.26 and 4.27 · hands on a rock, painted people with their shadows ──
  {
    id: '4.26',
    draw(ctx, t, s) {
      paintedPeople(ctx, t, rockAt(t, s));
    },
    out: { // one of them wears yellow now. The torch goes out, a hill stands behind him, and he pulls on
      k: 'fn', lead: 0.55, dur: 1.3,
      fn(ctx, u, before, after, t, s) {
        const rock = rockAt(t, s);
        const up = s2(lin(0.28, 0.95, u));
        const lift = 900 * (1 - up);
        paintedPeople(ctx, t, { ...rock, last: 1 - lin(0.04, 0.16, u), dark: mix(0.9, 1, u) });
        if (up > 0) within(ctx, (c) => { c.moveTo(-20, H + 20); for (let x = -20; x <= W + 20; x += 40) c.lineTo(x, 470 + 250 * (Math.abs(x - 1180) / 1180) ** 1.7 + lift - 1300 * s2(lin(0.45, 1, u))); c.lineTo(W + 20, H + 20); c.closePath(); }, (c) => { c.translate(0, lift * 0.35); hillOfMissed(c, t, { walk: 46 * (t - s.b), you: false, shade: lin(0.9, 1, u) }); });
        const go = s2(u);
        const from = [LAST_WALKER.x + rock.go + 26, LAST_WALKER.y, LAST_WALKER.h]; // his head where the painted one is
        const [x, y, h] = [mix(from[0], HILL_YOU.x + 46 * (t - s.b), go), mix(from[1], HILL_YOU.y + 4, go), mix(from[2], HILL_YOU.h, go)];
        const sack = mix(from[2] * 1.02, 560, go);
        const real = lin(0, 0.12, u); // the painted one becomes you
        const start = LAST_WALKER.x + rockAt(s.b - 0.55, s).go;
        const apart = start / (LAST_WALKER.h * 0.8) + 0.25 - (start + 26) / (LAST_WALKER.h * 0.6);
        const inStep = apart - Math.round(2 * apart) / 2; // his legs stand where the painted ones stand
        (real < 1 ? onOnePage : faded)(ctx, real, (c) => {
          c.save();
          c.translate(x - mix(from[2] * 0.34 + 26, 44, go), y + mix(6, 2, go)); // the same sack
          shadowSack(c, sack, [mix(from[2] * 0.27 + 26, 38, go), -mix(from[2] * 0.72, 72, go)], t, { colours: ['#3b3f86', '#8f9ae2', '#181c52'].map((k, i) => mixHex(k, ['#1d2462', '#7f8ee6', '#0d1240'][i], Math.round(go * 16) / 16)) });
          c.restore();
          personS(c, x, y, h, { t, look: WHO.you.look, hair: 'short', ph: x / (h * 0.6) + inStep * (1 - go), amp: 0.8, lean: 0.16, bow: 0.28 * (1 - go), arms: 'pull', l: 0.2, r: 1, shade: 0.4 }); // bent like the painted one, then it straightens up
        });
      },
    },
  },
  // ── 4.28 to 4.30 · what you missed ──
  {
    id: '4.28',
    draw(ctx, t, s) {
      hillOfMissed(ctx, t, hillAt(t, s));
    },
    out: { // two hands come up and push the night apart, behind it lies a country in the sun
      k: 'fn', lead: 0.5, dur: 1.4,
      fn(ctx, u, before, after, t, s) {
        const e = s2(u);
        const hill = hillAt(t, s);
        const next = landAt(t, following(s, '4.35'));
        betweenHands(ctx, t, { ...next, you: 0, shade: s2(lin(0.7, 1, u)), without: 0 });
        const out = s2(lin(0.24, 1, u));
        const gap = 1500 * s2(lin(0.36, 0.98, u));
        const night = (c) => hillOfMissed(c, t, { ...hill, you: false, shade: 1 - lin(0, 0.2, u), word: 1 - lin(0.08, 0.24, u) });
        const tear = s2(lin(0.2, 0.52, u)); // it opens between the two hands first and from there up to the sky
        const edge = (y) => { const open = gap + 250 * tear * Math.max(0, 1 - ((y - 830) / (160 + 1500 * tear)) ** 2); return open < 0.5 ? -2 : open; }; // closed = the two halves overlap, so no hairline
        if (tear <= 0) night(ctx);
        else for (const way of [-1, 1]) within(ctx, (c) => { c.moveTo(960 + way * (W + gap), -20); for (let y = -20; y <= H + 20; y += 20) c.lineTo(960 + way * edge(y), y); c.lineTo(960 + way * (W + gap), H + 20); c.closePath(); }, (c) => { c.translate(way * gap, 0); night(c); });
        for (const side of [-1, 1]) bigHand(ctx, t, side, { hands: out, up: s2(lin(0, 0.34, u)) });
        const [gx, gy, gk] = wayAcross(next.walk);
        const from = [HILL_YOU.x + hill.walk, HILL_YOU.y + 4, HILL_YOU.h];
        const [x, y, h] = [mix(from[0], gx, e), mix(from[1], gy + 2, e) - 60 * Math.sin(Math.PI * e), mix(from[2], 104 * gk, e)];
        const sack = 560 * (1 - s2(lin(0, 0.6, u))); // the weight is gone for once
        if (sack > 8) { ctx.save(); ctx.translate(x - 44, y + 2); shadowSack(ctx, sack, [38, -72], t, { colours: ['#1d2462', '#7f8ee6', '#0d1240'] }); ctx.restore(); }
        const pulled = (v) => (HILL_YOU.x + v.walk) / (HILL_YOU.h * 0.6);
        const turns = Math.round(pulled(hillAt(s.b, s)) + 1 - STEPS_ACROSS * landAt(s.b, following(s, '4.35')).walk); // whole pairs of steps, so the legs go on without a jump
        personS(ctx, x, y, h, { t, look: WHO.you.look, hair: 'short', ph: mix(pulled(hill), STEPS_ACROSS * next.walk + turns, e), amp: mix(0.8, 1, e), lean: 0.16 * (1 - e), arms: e < 0.5 ? 'pull' : 'down', l: mix(0.2, 0.7, e), r: mix(1, 0.9, e), shade: mix(0.4, 0.35, e) });
      },
    },
  },
  // ── 4.31 to 4.34 · a country between two hands ──
  {
    id: '4.31',
    draw(ctx, t, s) {
      placed(ctx, LAND_EYE, toTheLand(t, s), LAND_EYE, (c) => betweenHands(c, t, landAt(t, s)));
    },
    out: { // the hand goes up and out, comes back with a small house and sets it down in the snow
      k: 'fn', lead: 0.5, dur: 1.5,
      fn(ctx, u, before, after, t, s) {
        const field = s2(lin(0.1, 0.5, u));
        const land = landAt(t, s);
        const near = (draw) => placed(ctx, LAND_EYE, toTheLand(t, s), LAND_EYE, draw);
        if (field < 1) near((c) => betweenHands(c, t, { ...land, without: -1 }));
        const above = u < 0.1 ? null : 1250 * (1 - lin(0.1, 0.66, u)) ** 2; // it comes in fast and is set down softly, so the snow is never empty
        if (field > 0) within(ctx, box(-20, H * (1 - field), W + 40, H + 40), (c) => { c.translate(0, 420 * (1 - field)); houseWithoutDoor(c, t, { ...fieldAt(t, following(s, '4.36')), above, body: false }); });
        if (above !== null) placed(ctx, [0, 420 * (1 - field) - above], 1, [0, 0], (c) => theHouse(c, t, 1));
        const gone = s2(lin(0, 0.24, u));
        if (gone < 1) near((c) => { c.translate(260 * gone, -1150 * gone); bigHand(c, t, -1, { shut: land.shut, shadow: 1 - lin(0, 0.4, gone) }); });
        else {
          const off = s2(lin(0.73, 0.98, u));
          const o = { look: WHO.you.look, side: 'right', yaw: 20, roll: 178, l: 1, r: 0.25, shade: 0.45, pose: mixPose(POSE.pinch, POSE.open, s2(lin(0.68, 0.8, u))) };
          const [x, y] = aim([CHIMNEY[0], CHIMNEY[1] + 40 - above + 420 * (1 - field)], 'grip', 640, o);
          hand(ctx, x, y - 1000 * off, 640, o);
        }
        const cloud = Math.sin(Math.PI * lin(0.64, 0.92, u));
        if (cloud > 0) { // snow flies up all along its two walls
          const r = prng(9);
          const d = 90 * lin(0.64, 0.92, u);
          for (let i = 0; i < 34; i++) {
            const [k, high, big] = [r(), r(), r() ** 2];
            const [x, y] = k < 0.62 ? pointBetween([670, 744], [1090, 822], k / 0.62) : pointBetween([1090, 822], [1316, 708], (k - 0.62) / 0.38);
            puff(ctx, x + (x < 1000 ? -d : d) * r(), y + 14 - d * 0.7 * high, (9 + 40 * big) * cloud, i);
          }
        }
      },
    },
  },
  // ── 4.35 · a house without a door ──
  {
    id: '4.35',
    draw(ctx, t, s) {
      houseWithoutDoor(ctx, t, fieldAt(t, s));
    },
    out: { // the only window comes closer until we are inside
      k: 'fn', lead: 0.55, dur: 1.3,
      fn(ctx, u, before, after, t, s) {
        const e = s2(u);
        const from = [885, 622];
        const full = Math.max(W / 158, H / 108) * 1.02;
        const zoom = full ** e;
        const at = pointBetween(from, middle, (zoom - 1) / (full - 1));
        placed(ctx, at, zoom, from, before);
        const opening = PANE.map(([x, y]) => [at[0] + (x - from[0]) * zoom, at[1] + (y - from[1]) * zoom]);
        within(ctx, opening, (c) => {
          const river = riverAt(t, following(s, '4.37'));
          placed(c, at, covering(opening, at), middle, (q) => georgenasWindow(q, t, { ...river, only: 'room' })); // the name is written when we are nearly inside
          asOne(c, 1 - s2(lin(0.3, 0.86, u)), (q) => placed(q, at, zoom, from, paneLight));
          // whoever sits there sits farther back than the window: she grows more slowly, and is Georgena
          const G = AT_RIVER;
          const head = [G.x, G.y - 0.804 * G.h];
          const k = (SITS.h / G.h) ** (1 - e);
          const go = (k - SITS.h / G.h) / (1 - SITS.h / G.h);
          const there = [at[0] + mix(SITS.x - from[0], head[0] - middle[0], go), at[1] + mix(SITS.y - 0.804 * SITS.h - from[1], head[1] - middle[1], go)];
          placed(c, there, k, head, (q) => { georgenasWindow(q, t, { ...river, only: 'her', flat: SITS.tone }); onOnePage(q, s2(lin(0.42, 0.94, u)), (z) => georgenasWindow(z, t, { ...river, only: 'her' })); });
        });
        faded(ctx, 1 - s2(lin(0.3, 0.52, u)), () => placed(ctx, at, zoom, from, paneBars));
      },
    },
  },
  // ── 4.36 · Georgena Moran ──
  {
    id: '4.36',
    draw(ctx, t, s) {
      georgenasWindow(ctx, t, riverAt(t, s));
    },
    out: { // her window gets small, and round it lies the whole coast
      k: 'fn', lead: 0.55, dur: 1.35,
      fn(ctx, u, before, after) {
        const e = s2(u);
        const [x, y, w, h] = HER_PANE;
        const full = Math.max(W / w, H / h) * 1.02;
        const z = full ** (1 - e);
        const go = (z - 1) / (full - 1);
        const at = pointBetween([x + w / 2, y + h / 2], middle, go);
        placed(ctx, at, z, [x + w / 2, y + h / 2], after);
        faded(ctx, 1 - lin(0.6, 0.86, u), () => within(ctx, box(at[0] - (w * z) / 2, at[1] - (h * z) / 2, w * z, h * z), (c) => placed(c, at, mix((w / W) * 1.02, 1, go), middle, before)));
      },
    },
  },
  // ── 4.37 to 4.39 · the coast, the thread, the little door ──
  {
    id: '4.37',
    draw(ctx, t, s) {
      const near = s2(lin(s.r('4.38') + 0.6, s.r('4.39') + 0.5, t));
      // the camera leans towards the place that is spoken of: first the sisters, then her
      const [museum, she, too] = [said(s, '4.37', 'museum'), said(s, '4.37', "she's"), said(s, '4.38', 'there')];
      const south = s2(lin(museum - 0.55, museum + 0.7, t)) * (1 - s2(lin(she - 0.5, she + 0.55, t)));
      const north = s2(lin(she - 0.4, she + 0.75, t)) * (1 - s2(lin(too - 0.3, too + 0.95, t)));
      placed(ctx, [1700, 330], 1 + 0.17 * south, [1700, 330], (a) => placed(a, [200, 140], 1 + 0.24 * north, [200, 140], (b) => placed(b, [1180, 640], 1 + 0.12 * near, [1180, 640], (c) => { const now = coastAt(t, s); theCoast(c, t, { ...now, names: [now.names[0], now.names[1] * (1 - lin(0, 0.16, north))] }); })));
    },
    out: { // between the sisters and through the high gate: blue. They stand nearer than the gate, so they pass us sooner
      k: 'fn', lead: 0.75, dur: 1.65,
      fn(ctx, u, before, after, t, s) {
        const e = s2(u);
        const near = (x, y) => [1180 + (x - 1180) * 1.12, 640 + (y - 640) * 1.12];
        const gate = [[1420, 876], [1420, 560], [1432, 508], [1466, 466], [1540, 440], [1614, 466], [1648, 508], [1660, 560], [1660, 876]].map(([x, y]) => near(x, y));
        const hole = [...near(1424, 500), 232 * 1.12, 372 * 1.12];
        const now = coastAt(t, s);
        const game = gameAt(t, following(s, '4.43'));
        const coast = (part) => (c) => placed(c, [1180, 640], 1.12, [1180, 640], (q) => theCoast(q, t, { ...now, part, robot: false, spare: 1 - lin(0, 0.3, u), apart: 190 * s2(lin(0, 0.7, u)) })); // the two step aside
        const wall = (c) => { coast('back')(c); veil(c, '#3f74d0', 0.8 * s2(lin(0.42, 0.66, u))); }; // the light of the water falls on the wall we go through
        through(ctx, e, hole, wall, (c) => faded(c, lin(0.02, 0.2, u), () => aquarium(c, t, { ...game, robot: false })), gate);
        const centre = [hole[0] + hole[2] / 2, hole[1] + hole[3] / 2];
        const full = Math.max(W / hole[2], H / hole[3]) * 1.02;
        const zoom = full ** e;
        const at = pointBetween(centre, middle, (zoom - 1) / (full - 1));
        // the pole drives ahead of us, out of the row of three, through the gate and up to the glass: one pole all the way, with the two in it and with its thread
        const outside = (x, y) => near(x, y).map((v, i) => at[i] + (v - centre[i]) * zoom);
        const cover = covering(gate.map(([x, y]) => [at[0] + (x - centre[0]) * zoom, at[1] + (y - centre[1]) * zoom]), at);
        const { z, at: hall } = tankView(game.near);
        const inside = (x, y) => [hall[0] + (x - 926) * z, hall[1] + (y - 762) * z].map((v, i) => at[i] + (v - middle[i]) * cover);
        const [from, to] = [museumPole(t, now), tankPole(t, game)];
        const k = s2(lin(0.06, 0.66, u));
        const between = (a, b) => (typeof a === 'number' && typeof b === 'number' ? mix(a, b, k) : b);
        const [x, y] = pointBetween(outside(from.P.x, from.P.y), inside(to.P.x, to.P.y), k);
        const big = [from.P.h * 1.12 * zoom, to.P.h * z * cover];
        const P = { x, y, h: big[0] ** (1 - k) * big[1] ** k };
        const look = Object.fromEntries(Object.entries({ ...from.look, ...to.look }).map(([key, v]) => [key, between(from.look[key], v)]));
        look.tone = { l: mix(from.look.tone.l, to.look.tone.l, k), r: mix(from.look.tone.r, to.look.tone.r, k), shade: mix(from.look.tone.shade, to.look.tone.shade, k), light: mixHex(from.look.tone.light, to.look.tone.light, Math.round(k * 16) / 16) };
        look.roll = 700 * k;
        const L = LONG_THREAD;
        const T = tankThread(to.P);
        const end = [P.x - mix(26 / 470, 0.28 * 92 / 470, k) * P.h, P.y - mix((902 - 650) / 470, (902 - 654) / 470 + 0.05 * 92 / 470, k) * P.h];
        thread(ctx, pointBetween(outside(...L.from), inside(...T.from), k), end, { slack: mix(L.more.slack, T.more.slack, k), sway: mix(L.more.sway * 1.12 * zoom, T.more.sway * z * cover, k), t, width: mix(4 * 1.12 * zoom, T.width * z * cover, k), pulse: now.pulse, glow: 1 });
        if (u < 0.99) placed(ctx, at, zoom ** 1.6, centre, coast('front'));
        castOn(ctx, P.x, P.y, { long: mix(from.shadow.long, to.shadow.long, k), skew: mix(from.shadow.skew, to.shadow.skew, k), a: mix(from.shadow.a, to.shadow.a, k) }, (c) => pole(c, 0, 0, P.h, { ...Object.fromEntries(['grip', 'twist', 'look', 'lean'].map((key) => [key, mix(from.look[key], 0, k)])), yaw: mix(from.look.yaw, 88, k), tint: mixHex(from.shadow.colour, to.shadow.colour, Math.round(k * 16) / 16), lift: mix(from.look.lift, 0.7, k), out: mix(from.look.out, 0.3, k) }));
        steeredPole(ctx, P, look, { ...to.door, open: mix(from.door.open, to.door.open, k), light: mix(from.door.light, to.door.light, k) });
      },
    },
  },
  // ── 4.40 to 4.42 · rock, paper, scissors ──
  {
    id: '4.40',
    draw(ctx, t, s) {
      aquarium(ctx, t, gameAt(t, s));
    },
    out: { // the camera backs away, the bubbles clear, three people stand before the glass
      k: 'fn', lead: 0.55, dur: 1.35,
      fn(ctx, u, before, after, t, s) {
        const game = gameAt(t, s);
        const leave = s2(lin(0.2, 0.66, u));
        if (u < 0.8) aquarium(ctx, t, { ...game, near: game.near * (1 - s2(lin(0, 0.7, u))), leave, applause: game.applause * (1 - leave) });
        if (u >= 0.3) inTheGlass(ctx, t, { ...mirrorAt(t, following(s, '4.47')), rise: s2(lin(0.3, 1, u)), wall: lin(0.6, 0.8, u) });
      },
    },
  },
  // ── 4.43 to 4.46 · who was at the museum? ──
  {
    id: '4.43',
    draw(ctx, t, s) {
      inTheGlass(ctx, t, mirrorAt(t, s));
    },
    out: outOfTheGlass,
  },
].map(alive);

/** The strip runs out to both sides, the pole follows it like a tram its wire; start = when the picture starts */
function planAt(t, start) {
  const grown = mix(11, 27, s2(lin(start + 0.75, start + 1.9, t)));
  return { grown, tram: t > start + 1.3 ? mix(28.4, 8.8, s2(lin(start + 1.3, start + 6, t)) ** 0.8) : null, brian: s2(lin(start + 0.7, start + 1.55, t)), title: s2(lin(start + 0.95, start + 1.35, t)) };
}
