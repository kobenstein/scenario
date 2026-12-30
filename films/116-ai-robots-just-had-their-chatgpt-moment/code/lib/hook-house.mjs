// H.10 to H.13: the card is the doorstep of a stranger's flat, he does not lift his foot. Never. And then one is simply wheeled in.
import { art, at, circlePts, clamp, even, form, H, halo, kf, limb, lin, mix, morph, orb, P, personS, plate, rgba, ring, s2, scaled, sh, soft, spline, type, W, xi } from '../../../../bausatz/index.mjs';
import { recipeCard } from './hook-food.mjs';
import { FLAT, neverLine, NEVER, neverTable, strangeFlat } from './hook.mjs';
import { glideTo, settled, sleeve, through } from './hook-parts.mjs';
import { arm, CARD, cardShade, lampAt, sure } from './hook-sure.mjs';
import { between, capsule, CHINA, cup, GOLD, IRON, label, lampFor, matter, other, oval, palmOf, part, plank, robotS, SHELL } from './signs.mjs';

// ── H.11: a stranger's flat ──
const STONE = matter('#6a68a4', '#ffd9a0', '#232860', '#fff0cf');
const PAPER = matter('#efe4cf', '#fffaf0', '#a99cc6', '#ffffff');
const view11 = (t, s) => ({ x: 960 + 12 * lin(s.a, s.b, t), y: 540, s: 1 + 0.045 * lin(s.a, s.b, t) }); // creeps nearer all the time, so that he may stand still
/** The robot in front of the step: he leans in, looks down at it, looks ahead again. The foot stays where it is */
function hesitant(c, t, s) {
  const [walk, house] = [s.w('walk'), s.w('house')];
  const look = s2(lin(walk - 0.2, walk + 0.4, t)) - 0.75 * s2(lin(house, house + 0.6, t));
  const lean = s2(lin(walk - 0.4, walk + 0.2, t)) - 1.3 * s2(lin(house - 0.1, house + 0.5, t));
  const want = lin(walk + 0.2, walk + 0.5, t) * (1 - lin(house - 0.3, house, t)); // the hand comes up a little and stays in the air
  form(c, [[196, FLAT.outside + 2], [140, FLAT.outside + 2], [-160, FLAT.outside + 30], [-160, FLAT.outside + 52]], null, sh(190, 860, -160, 880, '#050822', 0.8));
  robotS(c, 176, FLAT.outside + 3, 486, {
    who: SHELL.flame, lamp: [900, 520], bow: 0.07 * lean, nod: 0.42 * look, crouch: 0.05 * look, eye: 1, light: { s: 0.86, wrap: 0.36, edge: 0.07 },
    near: { to: [mix(40, 150, s2(want)), mix(-440, -520, s2(want))], pose: 'hover', bend: -1, angle: mix(1.4, 0.3, s2(want)) },
  });
}
const flat = {
  id: 'H.11',
  draw(ctx, t, s, { step = true, cupUp = 0, robot = true } = {}) {
    through(ctx, view11(t, s), (c) => {
      strangeFlat(c, { t, cupUp, guest: robot ? (q) => hesitant(q, t, s) : null });
      if (!step) form(c, plank(FLAT.step[0] - 1, FLAT.floor - 2, FLAT.step[1] - FLAT.step[0], 60), '#0a1140');
    });
    ctx.drawImage(bush(), -120, 760, 520, 420);
  },
};
/** A dark shrub right in front of the lens */
const bush = () => soft('flat bush', 520, 420, (c) => {
  for (const [x, y, r] of [[60, 330, 130], [170, 380, 110], [20, 220, 90], [270, 420, 90]]) form(c, circlePts(x, y, r, 40), '#050822', orb(x + r * 0.4, y - r * 0.4, r, '#141d5a', 0.6));
}, 12, 2);

/** H.10 to H.11: the look goes down under his table. The card he pressed flat stays and is the step in front of the door */
sure.out = (next) => settled({ k: 'fn', lead: 0.42, dur: 1.25, fn(ctx, u, before, after, t, s) {
  const go = s2(u);
  const gap = 150; // the dark edge of the table between the two pictures
  const up = (H + gap) * go;
  ctx.save();
  ctx.translate(0, H + gap - up);
  flat.draw(ctx, t, next.s, { step: go >= 1 });
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.rect(-90, -90, 2100, H + gap + 90 - up);
  ctx.clip();
  ctx.translate(0, -up);
  sure.draw(ctx, t, s, { folded: false });
  form(ctx, plank(-90, H, 2100, gap), '#0b0d30', sh(0, H - 4, 0, H + 70, '#4a3f86', 0.9));
  ctx.restore();
  const view = view11(t, next.s);
  const place = ([x, y]) => [W / 2 + (x - view.x) * view.s, H / 2 + (y - view.y) * view.s];
  const [x, y, w] = CARD;
  const card = [[x - w * 0.485, y - 86], [x + w * 0.485, y - 86], [x + w / 2, y], [x - w / 2, y]];
  const stone = [[FLAT.step[0], FLAT.floor], [FLAT.step[1], FLAT.floor], [FLAT.step[1], FLAT.outside + 4], [FLAT.step[0], FLAT.outside + 4]].map(place);
  const arc = -46 * Math.sin(Math.PI * go);
  cardShade(ctx, t, 0.68, 1 - lin(0.02, 0.2, u));
  part(ctx, morph(card, stone, go).map(([px, py]) => [px, py + arc]), between(PAPER, STONE, go), [mix(lampAt(t)[0], 900, go), mix(lampAt(t)[1], 560, go)], { edge: mix(0.02, 0.1, go), wrap: mix(0.3, 0.4, go) });
  const show = 1 - lin(0.15, 0.6, u);
  if (show > 0) {
    ctx.save();
    ctx.translate(mix(x, (stone[0][0] + stone[1][0]) / 2, go), mix(y - 43, stone[2][1] - 24, go) + arc);
    ctx.scale(4.8 * mix(1, 0.3, go), 4.8 * 0.32 * mix(1, 0.3, go));
    label(ctx, 'ROBOT', 0, 9.9, { size: 30, color: P.ink, align: 'center', a: show });
    ctx.restore();
  }
  if (go < 0.9) { // his fingers lie on it and are drawn off
    ctx.save();
    ctx.beginPath();
    ctx.rect(-90, -90, 2100, H + 90 - up);
    ctx.clip();
    ctx.translate(0, -up);
    arm(ctx, t, s);
    ctx.restore();
  }
} });

// ── H.12: Never. ──
const FALL = 0.62; // seconds from the word to the cup
/** The look goes slowly nearer and trembles when the word and the cup land */
const view12 = (t, s) => {
  const land = s.w('never') + 0.03;
  const zoom = 1.012 + 0.03 * lin(s.a, s.b + 0.6, t);
  return { x: W / 2, y: H / 2 - (13 * ring(t - land, 9, 8) + 6 * ring(t - land - FALL, 10, 9)) / zoom, s: zoom };
};
const never = {
  id: 'H.12',
  draw(ctx, t, s) {
    const land = s.w('never') + 0.03;
    const cupLands = land + FALL;
    const [hit, cupHit] = [t - land, t - cupLands];
    const falling = lin(cupLands - 0.34, cupLands, t);
    through(ctx, view12(t, s), (c) => neverTable(c, {
      word: lin(land - 0.16, land, t), hit, cupHit,
      stop: falling > 0 ? { up: 900 * (1 - falling ** 1.9) + 20 * Math.abs(ring(cupHit, 3.4, 9)), angle: Math.PI * (1 + 0.9 * (1 - falling)) } : null,
    }));
  },
};
/** H.11 to H.12: along all six doors to the cup at the end. The look rises over the counter, its top is the table, and the cup flies up */
flat.out = (next) => ({ k: 'fn', lead: 0.98, dur: 0.98, fn(ctx, share, before, after, t, s) {
  const u = Math.min(1, share / 0.86); // done a moment before the word falls
  if (u >= 1) return after(ctx);
  const from = view11(t, s);
  const go = s2(lin(0, 0.74, u));
  const near = { x: FLAT.cup[0], y: FLAT.cup[1] - 30, s: 5.2 };
  const drive = glideTo(from, near, go);
  const line = mix(H / 2 + (FLAT.cup[1] - drive.y) * drive.s, NEVER.edge, s2(lin(0.5, 1, u)));
  const TOP = 0.4; // from here on we see the top of the counter
  const open = mix(0.02, 1, s2(lin(TOP, 0.86, u))); // it unfolds out of its edge, 1 = as in H.12
  const jump = lin(0.58, 0.9, u);
  const shift = line - (H / 2 + (FLAT.cup[1] - drive.y) * drive.s);
  ctx.save();
  ctx.translate(0, shift);
  through(ctx, drive, (c) => {
    strangeFlat(c, { t, cupUp: u > TOP ? null : 0, haze: 1 - lin(0.16, TOP, u), guest: (q) => hesitant(q, t, s) });
  });
  ctx.restore();
  if (go < 0.4) { ctx.drawImage(bush(), -120 - 1500 * go, 760 + 200 * go, 520, 420); }
  if (u > TOP) {
    form(ctx, plank(-90, -400, 2100, line + 402), rgba('#0a0e33', s2(lin(0.45, 0.8, u)))); // the kitchen goes dark behind the table
    if (u > 0.8) {
      ctx.save();
      ctx.globalAlpha *= lin(0.8, 1, u);
      ctx.beginPath();
      ctx.rect(-90, -90, 2100, line + 90);
      ctx.clip();
      ctx.translate(0, line - NEVER.edge);
      after(ctx);
      ctx.restore();
    }
    ctx.save();
    ctx.beginPath();
    ctx.rect(-90, line - 4, 2100, (H + 60 - line) * open + 6);
    ctx.clip();
    ctx.translate(0, line);
    ctx.scale(1, open);
    ctx.translate(0, -NEVER.edge);
    after(ctx);
    ctx.restore();
  }
  if (u > TOP) { // the cup, first on the edge, then on its way up
    const x = W / 2 + (FLAT.cup[0] - drive.x) * drive.s;
    cupFlying(ctx, x, line + mix(1, 6, lin(TOP, 0.58, u)), 50 * drive.s, xi(jump) * 1300 + 240 * jump, jump * 2.4);
  }
} });
const cupFlying = (ctx, x, y, w, up, angle) => cup(ctx, x, y, w, { lift: up, angle, lamp: [x, y - 900] });

// ── H.13: one is wheeled in ──
const PORCH = 850;
const INSIDE = 804; // height of the floor inside
const EDGE13 = 930; // where the threshold begins
const WALL13 = [1150, 1206];
const LAMP13 = [1740, 316];
const HOUSE = matter('#0d1240', '#d98a52', '#070a26', '#ffd29a');
const WOOD13 = matter('#6a4367', '#ffc987', '#281d50', '#ffe9bd');
const doorway = () => art('house doorway', W + 240, H + 240, (c) => {
  c.translate(120, 120);
  // outside: night garden with a fence
  c.drawImage(plate(1400, 1100, (x, y) => clamp(0.1 + 0.9 * (y / 1150) ** 1.7 + 0.25 * clamp((x - 700) / 700)), [[0, '#070b2c'], [0.6, '#131e60'], [1, '#30439a']], { grain: 0.2 }), -120, -120);
  for (let x = -100; x < 900; x += 64) part(c, [[x, 640, 1], [x + 22, 612, 1], [x + 44, 640, 1], [x + 44, 850, 1], [x, 850, 1]], matter('#131c5a', '#6a5a9a', '#0a1040', '#a77a8a'), LAMP13, { s: 0.6, edge: 0.05 });
  form(c, plank(-120, 700, 1100, 16), '#0e164a');
  form(c, even([[-140, 860, 1], [-140, 520], [-30, 450], [70, 520], [120, 610], [190, 700], [210, 860, 1]], 60), '#0a1040', orb(120, 560, 190, '#2c3f96', 0.6));
  // inside: a warm wall that nobody of us has seen before
  c.drawImage(plate(1000, 1000, (x, y) => clamp(1.08 - Math.hypot((x + 1180 - LAMP13[0]) / 860, (y - 120 - LAMP13[1]) / 720)), [[0, '#1c1a56'], [0.35, '#4b2f74'], [0.7, '#b0625a'], [1, '#ffc278']], { grain: 0.22 }), 1180, -120);
  for (let i = 0; i < 9; i++) for (let k = 0; k < 9; k++) form(c, oval([1250 + i * 92 + (k % 2) * 46, 20 + k * 86], 7, 12), rgba('#5a2f6a', 0.22)); // wallpaper
  part(c, plank(1206, 760, 900, 44), WOOD13, LAMP13, { s: 0.6, edge: 0.06 });
  // a shelf with things of other people
  part(c, plank(1640, 560, 360, 16, 3), WOOD13, LAMP13, { edge: 0.2 });
  part(c, even([[1676, 560, 1], [1664, 520], [1684, 470], [1700, 452, 1], [1720, 452, 1], [1736, 470], [1756, 520], [1744, 560, 1]], 50), CHINA, LAMP13);
  part(c, circlePts(1822, 506, 54, 50), matter('#4a5aa8', '#ffe0b8', '#1f2a68', '#fff0d8'), LAMP13, { edge: 0.05 });
  // floors: boards of the porch, the step up, the room
  part(c, plank(-120, PORCH, 1400, 40), matter('#2a2f78', '#b57a6a', '#0f1444', '#ffc990'), [1300, 700], { edge: 0.14, wrap: 0.6 });
  for (let x = -90; x < EDGE13; x += 116) form(c, plank(x, PORCH + 2, 4, 40), '#0c1040');
  form(c, plank(-120, PORCH + 40, 1400, 400), '#070a26');
  part(c, plank(EDGE13, INSIDE, 1200, 48, 3), matter('#8a5a6a', '#ffdba6', '#33214f', '#fff0cf'), LAMP13, { edge: 0.12, wrap: 0.5 });
  form(c, plank(EDGE13 + 8, INSIDE + 48, 1400, 400), '#0a0d30');
  for (let x = 980; x < 2050; x += 150) form(c, plank(x, INSIDE + 48, 34, 60), '#161c56');
  // the wall over the door, cut
  part(c, plank(WALL13[0], -120, WALL13[1] - WALL13[0], 250), HOUSE, LAMP13, { edge: 0.1 });
  part(c, plank(WALL13[0] - 16, 116, WALL13[1] - WALL13[0] + 32, 22, 3), WOOD13, LAMP13, { edge: 0.2 });
  // the writing on the wall, under the shadow of the ceiling
  form(c, plank(1206, -120, 900, 420), null, sh(1500, -40, 1500, 290, '#2a1a52', 0.85));
  type(c, 'A HOME IT HAD', 1254, 150, { size: 84, color: '#fff3dc' });
  type(c, 'NEVER SEEN', 1254, 230, { size: 84, color: '#fff3dc' });
}, 1);
const WHEEL = 96;
/** How far the truck is and how it stands: wheel [x, y], lean = tilted back in radians, turned = the wheel */
function truckAt(t, s) {
  const [just, into, home] = [s.w('just'), s.w('into'), s.w('home')];
  const x = kf(t, [[s.a - 0.7, 520], [just + 0.1, 800, s2], [into + 0.05, 838, s2], [into + 0.42, 966, s2], [home + 0.2, 1010, s2]]);
  const climb = s2(lin(EDGE13 - 92, EDGE13 + 14, x));
  const bump = ring(t - into - 0.4, 4, 5);
  return { wheel: [x, mix(PORCH, INSIDE, climb) - WHEEL + 5 * Math.abs(bump)], lean: 0.44 + 0.07 * Math.sin(Math.PI * climb) - 0.05 * bump - 0.12 * s2(lin(home + 0.1, home + 0.7, t)), turned: x / WHEEL };
}
function wheelAt(ctx, [x, y], r, turned, lamp, light = IRON) {
  part(ctx, oval([x, y], r, r, 0, 70), light, lamp, { edge: 0.06, wrap: 0.36 });
  part(ctx, oval([x, y], r * 0.66, r * 0.66, 0, 60), matter('#9aa0d8', '#fff0cf', '#3a3f86', '#ffffff'), lamp, { edge: 0.05 });
  for (let i = 0; i < 5; i++) {
    const a = turned + i * 1.2566;
    form(ctx, oval([x + Math.cos(a) * r * 0.42, y + Math.sin(a) * r * 0.42], r * 0.13), '#141a50');
  }
  part(ctx, oval([x, y], r * 0.16), GOLD, lamp);
}
const HELPER = palmOf('#865843', '#ffd598', '#402829', matter('#1c2662', '#ffd67a', '#0c1138', '#ffe9bd'));
const HOST = palmOf('#d9a67e', '#ffe6c4', '#7a4a48', matter('#4d3550', '#ffcf94', '#251a38', '#ffe6bd'));
const HOSTESS = { ...other(4), look: { ...other(4).look, hair: '#2c1b3c' } }; // dark hair: fair hair would melt into the lamp
const view13 = (t, s) => ({ x: 966 + 26 * lin(s.a, s.b, t), y: 482, s: 1.15 + 0.03 * lin(s.a, s.b, t) });
const wheeled = {
  id: 'H.13',
  draw(ctx, t, s, { wheel = true, things = true } = {}) {
    through(ctx, view13(t, s), (c) => scene13(c, t, s, { wheel, things }));
  },
};
/** Where the recipe card is, w = its width */
const cardAt13 = (t, s) => {
  const come = s2(lin(s.w('given') - 0.32, s.w('recipe') + 0.05, t));
  return { x: mix(1212, 1144, come), y: mix(540, 384, come) + 3 * Math.sin(t * 1.7), w: 300, angle: mix(-0.34, -0.06, come), come };
};
function scene13(c, t, s, { wheel, things }) {
  const { wheel: axle, lean, turned } = truckAt(t, s);
  c.drawImage(doorway(), -120, -120);
  const [lx, ly] = LAMP13;
  // paper lamp, its light on the floor and out of the door
  form(c, plank(lx - 1.5, -120, 3, ly + 40), '#1a1348');
  halo(c, lx, ly, 460, '#ffc777', 0.6 + 0.02 * Math.sin(t * 2.3), { grain: 0.3 });
  part(c, oval([lx, ly], 74, 66, 0, 60), matter('#ffe2a4', '#fffbe6', '#e0a05a', '#ffffff'), [lx, ly + 400], { edge: 0.04 });
  for (const dy of [-34, -12, 12, 34]) form(c, (q) => { q.ellipse(lx, ly + dy, 72 * Math.sqrt(1 - (dy / 70) ** 2), 5, 0, 0, Math.PI); q.ellipse(lx, ly + dy, 72 * Math.sqrt(1 - (dy / 70) ** 2), 3.4, 0, Math.PI, 0, true); }, rgba('#b0703c', 0.6));
  const floor = axle[1] + WHEEL;
  // shadows fall out of the door, to the left
  form(c, even([[axle[0] + 120, floor + 2, 1], [axle[0] - 60, floor + 2, 1], [axle[0] - 720, PORCH + 4], [axle[0] - 720, PORCH + 26], [axle[0] - 60, PORCH + 20, 1]], 50), null, sh(axle[0] + 60, PORCH, axle[0] - 700, PORCH + 10, '#050822', 0.8));
  // who pushes: hands on the grip
  const local = (x, y) => { // spot of the truck → picture
    const [cos, sin] = [Math.cos(-lean), Math.sin(-lean)];
    return [axle[0] + x * cos - y * sin, axle[1] + x * sin + y * cos];
  };
  const grip = local(-62, -486);
  const step = lin(s.a - 0.7, s.w('home') + 0.2, t);
  const walk = 1 - lin(s.w('home') - 0.1, s.w('home') + 0.25, t);
  const hx = axle[0] - 532;
  const HH = 640;
  personS(c, hx, PORCH + 6, HH, { ...other(0), t, ph: (hx + 400) / (0.6 * HH), amp: 0.9 * walk, arms: 'none', bow: 0.16, l: 0.1, r: 1, front: 0.6 });
  const shoulder = [hx + 40, PORCH + 6 - 0.795 * HH];
  // the truck with the robot on it
  scaled(c, ...axle, 1, (q) => {
    const at = lampFor(LAMP13, ...axle, 1, -lean);
    const rail = matter('#c9743f', '#ffdc9c', '#4f2740', '#fff4d6');
    part(q, capsule([-46, 60], [-46, -470], 8, 8), rail, at, { edge: 0.2 });
    robotS(q, 34, 78, 668, { who: SHELL.flame, lamp: at, nod: 0.1 + 0.2 * s2(lin(s.w('given') + 0.1, s.w('recipe'), t)), eye: at13(t, s), light: { wrap: 0.42, edge: 0.06 } });
    part(q, plank(-50, 78, 176, 13, 3), rail, at, { edge: 0.2 });
    for (const y of [-40, -210, -370]) part(q, capsule([-46, y], [-30, y], 6, 6), rail, at);
    part(q, capsule([-46, -466], [-84, -500], 11, 11), IRON, at);
    // a strap holds him
    part(q, even([[-52, -396, 1], [36, -404], [106, -384, 1], [106, -356, 1], [36, -374], [-52, -366, 1]], 40), matter('#3a448e', '#cfe0ff', '#141a52', '#ffffff'), at, { edge: 0.1 });
    part(q, plank(24, -410, 26, 44, 4), GOLD, at);
  }, -lean);
  if (wheel) wheelAt(c, axle, WHEEL, turned, LAMP13);
  sleeve(c, shoulder, [grip[0] - 34, grip[1] + 14], { who: HELPER, wide: [40, 24], long: [122, 112], size: 0.56, bend: 1, pose: 'closed', lamp: LAMP13 });
  // whoever lives here stands inside and holds out the recipe
  const card = cardAt13(t, s);
  personS(c, 1540, INSIDE + 6, 540, { ...HOSTESS, t: t + 2, flip: true, arms: 'none', nod: 0.15, l: 0.5, r: 0.4, lean: -0.15 * card.come }); // leans as a whole: a bow that begins at 0 would switch the cut of her coat in one frame
  const hold = [card.x + 0.5 * card.w * Math.cos(card.angle) + 24, card.y + 0.5 * card.w * Math.sin(card.angle) + 24];
  recipeCard(c, card.x, card.y, card.w, { angle: card.angle, lamp: LAMP13, things });
  sleeve(c, [1520, INSIDE - 0.79 * 540], hold, { who: HOST, wide: [35, 21], long: [104, 96], size: 0.5, bend: -1, pose: 'pinch', flip: true, lamp: LAMP13 });
}
/** His eye goes on when the card comes */
const at13 = (t, s) => at(t, s.w('given') + 0.1, 0.25);

/** The cup on its rim tips until we look straight at its foot, tip 0..1, and that round face becomes the wheel, wheel 0..1 */
function tipped(ctx, [x, y], size, tip, r, wheel, turned, lamp) {
  const at = (points) => points.map(([px, py]) => [x + px * size, y + py * size]);
  const light = between(CHINA, IRON, wheel);
  const grip = (1 - tip) * 1.02 - 0.02;
  if (grip > 0) part(ctx, limb(spline(at([[-42, 25], [mix(-40, -66, grip), 29], [mix(-40, -80, grip), 9], [mix(-40, -72, grip), -15], [-38, -23]]), 24), [8.5 * size, 8 * size, 8.5 * size], 50), light, lamp, { edge: 0.1 });
  const body = even(at([[-31, -45], [0, -53], [31, -45], [42, -10], [50, 43], [32, 54], [0, 59], [-32, 54], [-50, 43], [-42, -10]]), 80);
  part(ctx, morph(body, circlePts(x, y, r, 80), tip), light, lamp, { edge: 0.05, wrap: 0.36 });
  const face = (share) => oval([x, mix(y - 43 * size, y, tip)], mix(30 * size, r, tip) * share, mix(10.8 * size, r, tip) * share, 0, 60);
  part(ctx, face(0.98), light, lamp, { edge: 0.06, wrap: 0.4 });
  if (wheel < 1) part(ctx, face(0.76), light, [2 * x - lamp[0], 2 * y - lamp[1]], { edge: 0.06, dark: 0.6 });
  if (wheel <= 0) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(mix(0.3, 1, xi(wheel)), mix(0.3, 1, xi(wheel)));
  ctx.translate(-x, -y);
  wheelAt(ctx, [x, y], r, turned, lamp, light);
  ctx.restore();
}
/** H.12 to H.13: the cup tips over and rolls away on its side. Its round foot is the wheel of the hand truck, the picture goes along with it */
never.out = (next) => settled({ k: 'fn', lead: 0.24, dur: 1.2, fn(ctx, u, before, after, t, s) {
  const go = s2(u);
  const post = 260;
  const left = (W + post) * go;
  ctx.save();
  ctx.translate(-left, 0);
  const look = view12(t, s);
  const line = neverLine(ctx).cup;
  through(ctx, look, (c) => neverTable(c, { stop: null, over: (q) => {
    const left12 = 1 - lin(0, 0.2, u); // the shadow of the cup goes with it
    if (left12 > 0) form(q, oval([line + 34, NEVER.foot + 6], NEVER.cup * 0.62, NEVER.cup * 0.24), null, orb(line + 34, NEVER.foot + 6, NEVER.cup * 0.8, '#1c1038', 0.95 * left12, 0.5));
  } }));
  ctx.restore();
  ctx.save();
  ctx.translate(W + post - left, 0);
  wheeled.draw(ctx, t, next.s, { wheel: false });
  ctx.restore();
  form(ctx, plank(W - left - 10, -90, post + 20, 1260), '#070a26', sh(W - left - 10, 0, W - left + 70, 0, '#5a3f6e', 0.8));
  const { wheel, turned } = truckAt(t, next.s);
  const view = view13(t, next.s);
  const truck = [W / 2 + (wheel[0] - view.x) * view.s + W + post - left, H / 2 + (wheel[1] - view.y) * view.s];
  const dock = s2(lin(0.16, 0.74, u));
  const size = (NEVER.cup / 100) * look.s;
  const at = [mix(W / 2 + (line - look.x) * look.s, truck[0], dock), mix(H / 2 + (NEVER.foot + 18 - look.y) * look.s - 43 * size, truck[1], dock) - 60 * Math.sin(Math.PI * dock)];
  tipped(ctx, at, size, s2(lin(0, 0.36, u)), WHEEL * view.s, lin(0.3, 0.8, u), turned - 4 * (1 - dock), [mix(620, W / 2 + (LAMP13[0] - view.x) * view.s, dock), mix(-200, H / 2 + (LAMP13[1] - view.y) * view.s, dock)]);
} });

export { cardAt13, view13, wheeled };
export default [flat, never, wheeled];
