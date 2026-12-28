// H.08 to H.10: two pairs of hands in one dough, nothing, nothing, everywhere, and the man who was sure.
import { art, at, circlePts, clamp, even, form, H, lin, limb, mix, orb, personS, plate, prng, rgba, ring, s2, scaled, sh, soft, spline, type, W, xo } from '../../../../bausatz/index.mjs';
import { around, backdrop } from './hook-rooms.mjs';
import { glideTo, settled, through } from './hook-parts.mjs';
import { flame } from './hook-stove.mjs';
import { BEAM, beyond, handNow, postAt, trades, worlds } from './hook-trades.mjs';
import { blend, capsule, CAST, GOLD, grainsAt, handS, IRON, matter, openHand, palmOf, panCut, part, plank, popStorm, SHELL, skillet, YOURS } from './signs.mjs';

// ── H.08: two pairs of hands ──
const CLOSE = { x: 663, y: 798.4, s: 12.7 }; // what the frame shows of the room while we are at the board
const OVEN = [262, 800];
const DOUGH = matter('#ecd9b4', '#fffbe8', '#a5806f', '#ffffff');
const TABLE8 = matter('#9a5a48', '#ffd196', '#3a2048', '#fff0c8');
const FLOURED = palmOf('#c08a62', '#fff3df', '#6d4433', YOURS.sleeve);
/** The bakehouse at night: the only light comes out of the oven at the left */
const bakehouse = (c) => {
  c.translate(90, 90);
  c.drawImage(plate(W + 180, 1060, (x, y) => clamp(1.06 - Math.hypot((x - 90 - OVEN[0]) / 1180, (y - 90 - OVEN[1]) / 760)), [[0, '#070b2c'], [0.35, '#101a56'], [0.66, '#46306e'], [0.86, '#a5583f'], [1, '#ffbe6e']], { grain: 0.22 }), -90, -90);
  // the oven: bricks round an arch
  const lamp = [OVEN[0], OVEN[1] + 20];
  form(c, even([[60, 960, 1], [60, 640], [120, 520], [262, 470], [404, 520], [464, 640], [464, 960, 1]], 90), '#241a4c', orb(...OVEN, 330, '#a5583f', 0.8));
  for (let i = 0; i < 13; i++) {
    const a = Math.PI + (i + 0.5) * (Math.PI / 13);
    const spot = (r, da) => [OVEN[0] + Math.cos(a + da) * r, OVEN[1] - 20 + Math.sin(a + da) * r];
    part(c, [spot(132, -0.1), spot(190, -0.104), spot(190, 0.104), spot(132, 0.1)], matter('#6a3a5c', '#ffc27a', '#24184c', '#ffe6b0'), lamp, { edge: 0.2 });
  }
  form(c, even([[132, 960, 1], [132, 780], [170, 700], [262, 652], [354, 700], [392, 780], [392, 960, 1]], 80), '#e98a2e', orb(OVEN[0], 900, 230, '#ffe9a0', 1));
  // a shelf with loaves above, dark rafters
  const board = matter('#3b2c6e', '#c9745e', '#120f3c', '#ffc27a');
  part(c, plank(560, 420, 560, 16, 2), board, [300, 900]);
  for (const [x, w] of [[600, 96], [716, 84], [826, 100], [952, 76]]) part(c, even([[x, 420, 1], [x + 4, 390], [x + w / 2, 368], [x + w - 4, 390], [x + w, 420, 1]], 40), matter('#7a4a4c', '#ffcf94', '#241a4c', '#ffe9bd'), [300, 900], { edge: 0.08 });
  for (const x of [420, 1010, 1600]) part(c, plank(x, -90, 44, 250, 2), board, [300, 900], { s: 0.4 });
  part(c, plank(-90, 120, 2100, 40, 2), board, [300, 900], { s: 0.4 });
  form(c, plank(-90, 952, 2100, 230), '#0b1140', orb(OVEN[0], 980, 760, '#a5583f', 0.95, 1.2));
};
const view8 = (t, s) => {
  const back = s2(lin(s.w('will') - 0.15, s.w('coming') + 0.8, t));
  const settle = s2(lin(s.a + 0.3, s.a + 1.2, t)); // after the drive the look rises to the hands
  const near = { x: CLOSE.x - 3 * settle, y: CLOSE.y - 12 * settle, s: CLOSE.s - 0.9 * settle - 0.5 * lin(s.a + 1.2, s.w('will'), t) };
  const up = 16 * lin(s.w('or'), s.b, t);
  return glideTo(near, { x: 960, y: 540 + up, s: 1 + 0.02 * lin(s.w('or'), s.b, t) }, back);
};
const press = (t, s) => 0.5 - 0.5 * Math.cos((2 * Math.PI * (t - s.w('do') + 0.27)) / 0.54) ; // both pairs of hands keep this beat, down on “do”, “hands”, “do”
/** Everything on the board, in px of the close view */
function kneading(c, t, s, lamp, { robot = 1 } = {}) {
  const go = s2(lin(s.a + 0.35, s.a + 0.85, t));
  const [p, q] = [press(t, s) * go, (1 - press(t, s)) * go];
  const leave = lin(s.w('do', 1) + 0.12, s.w('will') - 0.06, t); // the strange hands go up into the dark, before the look goes back
  const [ux, uy] = [260 * leave ** 2, -1500 * leave ** 2];
  const calm = 1 - s2(lin(s.w('will'), s.w('coming'), t));
  const sleeve = (wrist, elbow, shoulder, dim) => part(c, limb(spline([shoulder, elbow, [mix(elbow[0], wrist[0], 0.55), mix(elbow[1], wrist[1], 0.55) + 24], wrist], 30), [170, 150, 118, 98], 80), YOURS.sleeve, lamp, { edge: 0.05, s: 1 - dim, wrap: 0.5 });
  const yours = (x, y, angle, share, dim) => {
    sleeve([x - 30, y - 8], [-470 + (x - 60) * 0.5, -240], [-400, -1700], dim);
    handS(c, x, y, 3.05, { who: FLOURED, pose: blend('flat', 'cup', share * 0.55), angle, lamp, arm: 60, armR: [33, 36], light: { s: 1 - dim } });
  };
  const his = (x, y, share, front) => leave < 1 && trades.hand(c, x + ux, y + uy, lamp, { pose: blend('rest', 'flat', 0.35 * share), angle: Math.PI - 0.1 * share, shade: 0, who: front ? SHELL.flame : FAR });
  const [pc, qc] = [p * calm, q * calm];
  yours(236 + 46 * qc, 232 + 34 * qc, 0.16 + 0.05 * qc, qc * 0.6, 0.35);
  const far = 1 - robot; // on the way in from H.07 the second hand comes down from above
  if (far < 1) his(1330 - 46 * q + 240 * far, 296 + 30 * q - 1300 * far, q, false);
  // the dough gives where a hand presses
  const top = [[352, 512, 1], [338, 470], [380 - 14 * pc, 400 + 18 * pc], [500, 344 + 52 * pc], [640, 322 + 62 * pc], [760, 312 - 26 * pc], [880, 322 + 62 * p], [1010, 344 + 50 * p], [1130 + 14 * p, 404 + 18 * p], [1170, 470], [1156, 512, 1]];
  form(c, even([[330, 516, 1], [1190, 516, 1], [1290, 560, 1], [420, 560, 1]], 40), null, sh(0, 500, 0, 590, '#2a1540', 0.7));
  part(c, even(top, 120), DOUGH, lamp, { edge: 0.05, wrap: 0.5, dark: 0.5 });
  for (const [x, y, w] of [[560, 420, 90], [860, 440, 120], [980, 396, 60]]) form(c, even([[x - w, y], [x, y + 12 + 8 * p], [x + w, y - 4], [x, y + 20 + 8 * p]], 30), rgba('#a5806f', 0.5));
  yours(96 + 50 * pc, 262 + 40 * pc, 0.1 + 0.07 * pc, pc * 0.6, 0);
  const random = prng(11);
  for (let i = 0; i < 46; i++) { // flour in the air
    const [x, y, r, v] = [300 + 950 * random(), 180 + 380 * random(), 1.5 + 4 * random(), random() * 6.28];
    form(c, circlePts(x + 26 * Math.sin(t * 0.9 + v), y - 24 * Math.sin(t * 0.7 + v * 2) - 30 * p, r, 8), rgba('#fff3dc', 0.55));
  }
  return { his: () => robot === 1 && his(mix(1420, 1450, go) - 46 * p, mix(414, 318, go) + 34 * p, p, true) };
}
const FAR = { shell: matter('#a5774f', '#e9b878', '#352a55', '#ffd9a0'), joint: SHELL.flame.joint };
const inClose = (c, draw) => scaled(c, CLOSE.x, CLOSE.y, 1 / CLOSE.s, (q) => { q.translate(-W / 2, -H / 2); draw(q); });
/** The pan that lies in his palm, in units of the hand, and where it is on the screen */
const PALM = { size: 1.78, pan: [-22, 136], w: 236 }; // it stands on the roots of his fingers, the thumb lies over its rim
/** fall 0..1 = the pan drops out of the dark above into the hand */
const palmPan = (c, fall, tick, raise = 0) => skillet(c, PALM.pan[0] + 60 * (1 - fall), PALM.pan[1] - 620 * (1 - fall), PALM.w, { lamp: [-500, 420], angle: 0.16 * (1 - fall), lid: [0.4 * tick, -0.9 * Math.abs(tick) - raise, 0.02 * tick] });
const palmAt = (t, s) => {
  const come = lin(s.w('see') - 0.05, s.w('or') + 0.25, t);
  const eased = 1 - (1 - come) ** 2.6;
  return [mix(2350, 1492, eased), mix(-560, 318, eased) + 10 * ring(t - s.w('or') - 0.1, 0.9, 2.2) + 7 * Math.sin(t * 0.9) + 58 * ring(t - s.w('chatgpt'), 1.5, 4.2)]; // the hand gives way under the pan
};
const hands = {
  id: 'H.08',
  draw(ctx, t, s, { robot = 1 } = {}) {
    const view = view8(t, s);
    const far = { x: mix(960, 600, lin(1, 12.7, view.s)), y: mix(540, 760, lin(1, 12.7, view.s)), s: view.s ** 0.32 };
    const blur = lin(2, 5, view.s);
    through(ctx, far, (c) => {
      if (blur < 1) c.drawImage(art('bakehouse', W + 180, H + 180, bakehouse), -90, -90);
      if (blur > 0) { c.save(); c.globalAlpha *= blur; c.drawImage(soft('bakehouse', W + 180, H + 180, bakehouse, 26, 3), -90, -90, W + 180, H + 180); c.restore(); }
    });
    through(ctx, view, (c) => {
      const lamp = [OVEN[0], OVEN[1]];
      const look = s2(lin(s.w('see') - 0.1, s.w('coming') + 0.3, t));
      // you at your table, your shadow on the floor away from the oven
      form(c, even([[540, 950, 1], [590, 950, 1], [1500, 1010], [1560, 1050], [1420, 1060], [520, 966, 1]], 60), null, sh(560, 950, 1560, 1040, '#050822', 0.85));
      part(c, plank(484, 803, 544, 30), matter('#5a3350', '#c9745e', '#241540', '#ffb978'), [262, 500], { s: 0.6, edge: 0.05 });
      part(c, plank(706, 810, 86, 18, 1.5), matter('#6a3f58', '#e08a62', '#2a1845', '#ffc27a'), [262, 500], { edge: 0.05 });
      part(c, capsule([742, 819], [756, 819], 1.6, 1.6), GOLD, lamp);
      for (const x of [492, 1000]) part(c, plank(x, 806, 18, 150, 1), TABLE8, lamp, { s: 0.8 });
      personS(c, 548, 957, 432, { ...CAST.you, t, arms: 'none', lean: 0.8 * (1 - look), nod: mix(-0.75, 1, look), l: 1, r: 0.1 });
      inClose(c, (q) => {
        // the thick top of the table is where the beam was
        part(q, plank(-1420, BEAM[0], 7110, BEAM[1] - BEAM[0], 12), TABLE8, [400, -700], { edge: 0.14, wrap: 0.5 });
        for (const [x, w] of [[-700, 900], [320, 640], [1150, 900], [2300, 1300]]) form(q, plank(x, BEAM[0] + 40 + (w % 7) * 6, w, 3), rgba('#5a2f44', 0.8));
        const top = kneading(q, t, s, [-900, 260], { robot });
        top.his();
      });
    });
    // and then the hand that all of this belongs to
    const chat = s.w('chatgpt');
    const slide = lin(chat - 0.36, chat, t) ** 2; // an iron pan drops into the palm
    const curl8 = s2(lin(chat - 0.06, chat + 0.2, t)); // the fingers close round it a little
    if (t > s.w('see') - 0.05) {
      const [x, y] = palmAt(t, s);
      const tick = ring(t - s.w('did') - 0.05, 9, 8) + 0.7 * ring(t - s.w('did') - 0.42, 9, 8); // the first grains knock against the lid
      openHand(ctx, x, y, PALM.size, { who: SHELL.flame, open: 1 - 0.1 * curl8, reach: 760, lamp: [120, 1180], holds: slide > 0 ? (c) => palmPan(c, slide, tick + 1.3 * ring(t - chat, 7, 7)) : null });
    }
  },
};
/** H.07 to H.08: the drive goes on by one more world, the hand stays, the arm of the lift is the edge of your table */
trades.out = (next) => settled({ k: 'fn', lead: 0.55, dur: 1.15, fn(ctx, u, before, after, t, s) {
  const go = s2(u);
  const further = go * beyond(t, s);
  worlds(ctx, t, s, further);
  const left = beyond(t, s) - further;
  ctx.save();
  ctx.translate(left, 0);
  ctx.beginPath();
  ctx.rect(-20, -100, W + 200, H + 200);
  ctx.clip();
  hands.draw(ctx, t, next.s, { robot: s2(lin(0.45, 1, u)) * 0.9999 });
  ctx.restore();
  postAt(ctx, left - 260 * go);
  // one hand, all the way: from the beam to its place in the dough
  const [x, y, lamp] = handNow(t, s);
  const view = view8(t, next.s);
  const k = view.s / CLOSE.s;
  const onScreen = ([px, py]) => [W / 2 + (CLOSE.x - view.x) * view.s + (px - W / 2) * k, H / 2 + (CLOSE.y - view.y) * view.s + (py - H / 2) * k];
  const up = s2(lin(next.s.a + 0.35, next.s.a + 0.85, t));
  const p = press(t, next.s) * up;
  const there = onScreen([mix(1420, 1450, up) - 46 * p, mix(414, 318, up) + 34 * p]);
  const settle = s2(lin(0.35, 1, u));
  const light = onScreen([-900, 260]);
  trades.hand(ctx, mix(x, there[0], settle), mix(y, there[1], settle), [mix(lamp[0], light[0], go), mix(lamp[1], light[1], go)], { k: 3.05 * mix(1, k, settle), pose: blend('rest', 'flat', 0.35 * p * settle), angle: Math.PI - 0.1 * p * settle, shade: 1 - go });
} });

// ── H.09: nothing, nothing, everywhere ──
const POT = [1240, 882, 920]; // middle of its bottom, inner width
/** word 0..1 = how much of the last word is there */
export const popcorn = {
  id: 'H.09',
  draw(ctx, t, s, { word = 1 } = {}) {
    const [one, two, then, its, all] = [s.w('nothing'), s.w('nothing', 1), s.w('then'), s.w("it's"), s.w('everywhere')];
    const lamp = [POT[0], 1000];
    backdrop(ctx, 'pop wall', around(1150, 900, 1300, 980, 0.9), [[0, '#070b2c'], [0.4, '#111b5a'], [0.7, '#33307c'], [0.9, '#8a4a5c'], [1, '#d98a4a']]);
    for (let x = -80; x < 2000; x += 132) form(ctx, plank(x, -80, 4, 980), rgba('#070a26', 0.42));
    for (let y = 60; y < 880; y += 132) form(ctx, plank(-80, y, 2080, 4), rgba('#070a26', 0.42));
    // the words lie on the tiles
    const lift = s2(lin(then, all + 0.1, t));
    [[one, 262], [two, 442]].forEach(([start, y], i) => type(ctx, 'Nothing.', 96, y - 40 * lift, { size: 184, color: i ? '#8f9be6' : '#d9dcff', a: at(t, start - 0.08, 0.16) * (1 - lift) }));
    // the stove, its flame
    form(ctx, plank(-80, 892, 2080, 260), '#0a0f38', sh(0, 888, 0, 990, '#2a2f74', 0.9));
    part(ctx, plank(-80, 888, 2080, 12), IRON, lamp, { edge: 0.4 });
    flame(ctx, POT[0], 1000, 860, 96 * (1 + 0.5 * at(t, all - 0.2, 0.3)), t, { count: 17, lean: 0.8 });
    // the pan cut open: still, still, one pops, three pop
    const shiver = (i) => (i === 5 ? ring(t - one - 0.12, 11, 7) : i === 16 ? ring(t - two - 0.1, 11, 7) : 0);
    const first = { 3: then - 0.02, 8: its - 0.02, 14: its + 0.07, 20: its + 0.12, 10: its + 0.18, 24: its + 0.2, 6: its + 0.22 };
    const up = t - all + 0.06;
    const off = up > 0 ? 1 - Math.exp(-3.4 * up) : 0;
    const rattle = [then, its, its + 0.09, its + 0.2].reduce((sum, start) => sum + ring(t - start - 0.04, 8, 9), 0);
    panCut(ctx, ...POT, { t, hot: 0.9, lamp, depth: 34, lid: [26 * off, -7 * Math.abs(rattle) - 150 * off, 0.05 * rattle + 1.3 * off], grains: grainsAt(26, (grain, i) => {
      const start = first[i] ?? all - 0.02 + 0.012 * i;
      const age = t - start;
      if (age < 0) return { heat: lin(one, all, t), dy: -0.7 * Math.abs(shiver(i)) - 0.16 * Math.abs(Math.sin(t * 7 + i * 1.9)) * lin(two, then, t), angle: grain.angle + 0.5 * shiver(i) };
      const fly = Math.min(age / 0.3, 1);
      return { pop: xo(lin(0, 0.12, age)), dy: -26 * fly * (1 - 0.55 * fly) * (1 + (i % 3) * 0.3), dx: (i % 5 - 2) * 1.6 * fly, angle: grain.angle + 5 * fly };
    }) });
    // you beside it, no taller than its wall
    const jump = 34 * Math.max(0, Math.sin(Math.PI * lin(all - 0.05, all + 0.35, t))) + 9 * Math.abs(ring(t - then, 3, 6));
    const back = 60 * s2(lin(all - 0.05, all + 0.5, t));
    form(ctx, even([[330, 890, 1], [288, 890, 1], [-60, 880], [-60, 892], [300, 896, 1]], 40), null, sh(330, 890, -20, 890, '#050822', 0.9));
    personS(ctx, 330 - back, 893 - jump, 300, { ...CAST.you, t, arms: t > all - 0.05 ? 'open' : 'down', nod: 0.3 + 0.7 * lin(its, all, t), lean: -1.6 * lin(its, all + 0.2, t), l: 0, r: 1 });
    // everywhere
    const flood = lin(all - 0.04, all + 0.92, t);
    popStorm(ctx, flood, { from: [POT[0], 620], w: 230, lamp: [500, 1500] });
    // ink on popcorn: it can only be read where something has popped
    type(ctx, 'Everywhere.', W / 2, 640, { size: 330, color: '#1b1a4a', align: 'center', a: word * lin(all + 0.12, all + 0.4, t) });
  },
};
/** H.08 to H.09: the look goes into the pan on his palm, and it lies open before us */
hands.out = { k: 'fn', lead: 0.6, dur: 1.2, fn(ctx, u, before, after, t, s) {
  const go = s2(lin(0, 0.62, u));
  const [px, py] = palmAt(t, s);
  const pan = [px + PALM.size * (PALM.pan[0] - 12), py + PALM.size * (PALM.pan[1] - 10)];
  const whole = (POT[2] * 1.18) / (PALM.w * PALM.size); // his pan as large as the open one, wall to wall
  const zoom = Math.exp(Math.log(whole) * go);
  const at9 = [mix(pan[0], POT[0], go), mix(pan[1], POT[1] + 14, go)];
  const veil = (share) => form(ctx, plank(-90, -90, 2100, 1260), rgba('#0a0f3a', share));
  if (u < 0.56) {
    through(ctx, { x: pan[0] - (at9[0] - W / 2) / zoom, y: pan[1] - (at9[1] - H / 2) / zoom, s: zoom }, before);
    if (u > 0.3) veil(s2(lin(0.3, 0.55, u)));
  } else {
    after(ctx);
    veil(1 - s2(lin(0.56, 0.9, u)));
  }
  // it comes out of his fingers, and at the end its front wall gets clear like glass
  const there = s2(lin(0.24, 0.42, u)) * (1 - s2(lin(0.6, 0.86, u)));
  if (there <= 0) return;
  ctx.save();
  ctx.globalAlpha *= there;
  scaled(ctx, at9[0], at9[1], PALM.size * zoom, (c) => { c.translate(-PALM.pan[0], -PALM.pan[1]); palmPan(c, 1, 0, 8.84 * s2(lin(0.4, 0.62, u))); });
  ctx.restore();
} };

export default [trades, hands];
