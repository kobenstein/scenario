// Station C, first part, 4:42 to 6:11, rows 3.28 to 3.46: from the mouse to the wall with the switches and the mountain of levers that did not fit.
import { filmed } from '../lib/c_camera.mjs';
import { cellRoom, practiceFinger, strand, strandAt, STRAND_CLIPS } from '../lib/c_cell.mjs';
import { boxPts, carry, clipTo, dive, faded, ground, near, on, push, shot, shrink, through } from '../lib/c_kit.mjs';
import { foodPanel, mouse, PANEL, sleepPanel, trainPanel } from '../lib/c_mouse.mjs';
import { BUTTON, press4, PANEL_AT, reception, SIGN, workbench } from '../lib/c_desk.mjs';
import { clinic, kyoto, labWindow, roofOutline, swingOf, YARD_LAMP } from '../lib/c_kyoto.mjs';
import { clip, CLIP_BODY, embryo, lever, wallSwitch } from '../lib/c_props.mjs';
import { close, FOUR, LANTERN, PANE, plank, plankOutline, realFour, rowBox, searcher, wall } from '../lib/c_wall.mjs';
import { screenBack, SHEET, simonRoom } from '../lib/c_simon.mjs';
import { body, candle, fade, rim, you } from '../lib/signs.mjs';
import { art, bk, clamp, form, H, halo, kf, lin, mix, mixHex, morph, openInto, osc, P, q4, resample, rgba, s2, trace, W, xo } from '../../../../bausatz/index.mjs';

const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

// ── 3.28 · the light of the projector stays on the wall: a mouse, a gap, your shadow ──
const LIGHT = [318, 84, 1220]; // the 16:9 field on the wall
const LIGHT_H = (LIGHT[2] * 9) / 16;
const LEDGE = 800;
function mousePicture(ctx, t, s) {
  const push = 1 + 0.03 * lin(s.a, s.b + 0.5, t);
  const cam = on(900, 560, push, 900, 560);
  const flicker = 1 + 0.02 * Math.sin(t * 31) + 0.02 * Math.sin(t * 13);
  shot(ctx, cam, (c) => {
    ground(c, 'archive', (x, y) => 0.04 + 0.62 * near(x, y, 928, 430, 760, 0.7, 1.7), [[0, P.ink], [0.35, '#1b1a4e'], [0.7, '#4b3258'], [1, '#8f5c4a']]);
    c.drawImage(art('c archive shelves', 2160, 900, shelves), -120, 0, 2160, 900);
    halo(c, 928, 430, 900, '#c98540', 0.34 * flicker, { flat: 0.72, grain: 0.4 });
    const field = rect(LIGHT[0], LIGHT[1], LIGHT[2], LIGHT_H);
    form(c, field, '#ffe2a0', fade(LIGHT[0] - 60, 900, 900, 300, '#eab163', 0.85), fade(1700, 60, 1050, 420, '#f0bd72', 0.7), (q) => {
      halo(q, 930, 380, 520, '#fffdf0', 0.5 * flicker, { op: 'source-over', grain: 0.2 });
      mouse(q, 654, LEDGE - 16, 122, { t, flat: '#9a6a5e' });
      you(q, 1400 + osc(t, 5, 2), 1720, 1640, { t, age: 60, yaw: 1.96, stoop: 0.24, flat: '#3a2350' });
    });
    form(c, rect(-200, LEDGE, W + 400, 400), '#1a1440', fade(0, LEDGE - 4, 0, LEDGE + 60, '#a06a4c', 0.85), fade(0, 1010, 0, 850, P.ink, 0.9));
    halo(c, 928, LEDGE + 16, 760, '#f2bb70', 0.5, { flat: 0.07 });
    form(c, (q) => q.ellipse(560, LEDGE + 17, 150, 10, 0, 0, 7), 'rgba(18,10,40,.75)');
    mouse(c, 560, LEDGE + 14, 132, { t });
  });
  // a reel right in front of the lens
  ctx.drawImage(art('c reel', 700, 700, reel), -330 - 20 * lin(s.a, s.b, t), 660, 700, 700);
}
function shelves(c) {
  for (const [x, w] of [[0, 400], [1696, 470]]) {
    for (let row = 0; row < 5; row++) {
      const y = 40 + row * 176;
      const inner = x === 0 ? 1 : -1;
      form(c, rect(x, y + 128, w, 16), '#241c4c', fade(x + (inner > 0 ? w : 0), 0, x + (inner > 0 ? w - 220 : 220), 0, '#a86d50', 0.85));
      for (let i = 0; i < 4; i++) {
        const cx = x + 60 + i * 108 + ((row * 37) % 23);
        if ((row * 3 + i) % 7 === 2) continue;
        const r = 48 + ((row + i * 2) % 3) * 5;
        form(c, (q) => q.arc(cx, y + 128 - r, r, 0, 7), '#1d1a4c', fade(cx + inner * r, y + 80, cx - inner * r * 0.4, y + 80, '#b27a58', 0.85));
        form(c, (q) => q.arc(cx, y + 128 - r, r * 0.3, 0, 7), '#120f34');
      }
    }
  }
}
function reel(c) {
  const path = (q) => { q.arc(350, 350, 340, 0, 7); for (let i = 0; i < 5; i++) { const a = i * 1.2566 + 0.3; q.moveTo(350 + 190 * Math.cos(a) + 88, 350 + 190 * Math.sin(a)); q.arc(350 + 190 * Math.cos(a), 350 + 190 * Math.sin(a), 88, 0, 7, true); } };
  body(c, path, '#0b0a28', fade(700, 40, 400, 330, '#9a6450', 0.7), rim(path, '#d79a62', 7, 0.55));
}

// ── 3.29 · the edge of the pages like a beach, the clips drift and come back ──
function strandPicture(ctx, t, s, extra = {}) {
  const [runs, both] = [s.w('drift'), s.w('both')];
  const go = kf(t, [[s.a - 0.6, 0], [runs + 0.55, 1, s2], [both, 1.03], [both + 1.3, 0, q4]]);
  strand(ctx, t, { go, back: lin(both, both + 0.4, t), pan: 26 * lin(s.a - 0.5, s.b + 0.5, t), ...extra });
}

/** The gap between the two shadows opens: the mouse goes out to the left, you to the right, and what was empty light is full of pages */
function gapToPages(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = q4(u);
  after(ctx);
  const [left, right] = [mix(934, -260, e), mix(934, W + 260, e)];
  const bow = 90 * Math.sin(Math.PI * e);
  const light = 1 - s2(lin(0.05, 0.75, u));
  if (light > 0) faded(ctx, light, (c) => form(c, rect(-200, -200, W + 400, H + 400), '#ffe2a0', fade(0, 900, 0, 200, '#eab163', 0.8)));
  for (const [edge, shift, side] of [[left, left - 934, -1], [right, right - 934, 1]]) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(edge, -200);
    ctx.quadraticCurveTo(edge - side * bow, 540, edge, H + 200);
    ctx.lineTo(side < 0 ? -900 : W + 900, H + 200);
    ctx.lineTo(side < 0 ? -900 : W + 900, -200);
    ctx.closePath();
    ctx.clip();
    ctx.translate(shift, 0);
    before(ctx);
    ctx.restore();
  }
  return undefined;
}

// ── 3.30 · three pictures over a mantelpiece, a candle before and a candle after ──
const FRAMES = [330, 760, 1190].map((x) => [x, 74]);
const SHELF = 826;
/** A little back from the page, so that both candles stand wholly in the picture */
const altarCam = (t, a, b) => on(960, 470, 0.925 + 0.02 * lin(a, b, t), 960, 476);
function altar(ctx, t, s, { bare = false } = {}) {
  const [sleep, train, food, first, last] = [s.w('sleep'), s.w('training'), s.w('food'), s.w('before'), s.w('after')];
  const lights = [sleep, train, food].map((word) => 0.5 + 0.5 * s2(lin(word - 0.12, word + 0.3, t))); // one sees all three from the start, each lights up on its word
  const warmUp = 0.2 * (0.5 - 0.5 * Math.cos((t - s.a) * 2.6)) * (1 - s2(lin(train - 0.3, train - 0.1, t))); // she tries the weight before her word comes
  const late = s2(lin(first - 0.3, first + 0.2, t));
  const cam = altarCam(t, s.a, s.b);
  shot(ctx, cam, (c) => {
    ground(c, 'altar wall', (x, y) => 0.16 + 0.62 * near(x, y, 960, 420, 860, 0.66, 2), [[0, '#0b0a2a'], [0.4, '#2a1d50'], [1, '#6a3f66']]);
    const glowing = Math.max(...lights);
    FRAMES.forEach(([x, y], i) => {
      halo(c, x + 200, y + 350, 520, ['#3e62c8', '#e08a42', '#3f9a88'][i], 0.34 * lights[i], { flat: 1.2 });
    });
    if (!bare) FRAMES.forEach(([x, y], i) => framed(c, x, y, () => [() => sleepPanel(c, t), () => trainPanel(c, t, warmUp + kf(t, [[train - 0.1, 0], [train + 0.42, 1.05, q4], [train + 0.7, 1, s2]])), () => foodPanel(c, t, (t - s.a) * 0.8 + Math.max(0, t - food) * 1.1)][i](), lights[i] * (1 - 0.24 * late)));
    mantel(c, glowing);
    const burn = [s2(lin(first - 0.05, first + 0.25, t)), s2(lin(last - 0.05, last + 0.25, t))];
    const foot = SHELF + 16;
    const rise = q4(lin(last - 0.05, last + 0.4, t));
    candle(c, 118, foot, 590, { t, age: 60, wide: 0.23, lit: burn[0], tone: burn[0], run: 0.6, band: 1, side: 1, gap: 0.035, mark: 60, flameSize: 0.17, puddle: 0.6 });
    candle(c, 1802, foot, 590, { t: t + 4, age: mix(60, 53, rise), wide: 0.23, lit: burn[1], tone: burn[1], run: 0.45, band: 1, side: -1, gap: 0.035, mark: rise > 0.5 ? 53 : 60, flameSize: 0.17, puddle: 0.6 });
  });
}
function framed(c, x, y, picture, lit) {
  form(c, rect(x - 22 + 12, y - 22 + 18, PANEL.w + 44, PANEL.h + 44), 'rgba(4,3,20,.55)');
  const outside = rect(x - 20, y - 20, PANEL.w + 40, PANEL.h + 40);
  c.drawImage(art('c gilt frame', PANEL.w + 40, PANEL.h + 40, (q) => {
    const all = rect(0, 0, PANEL.w + 40, PANEL.h + 40);
    body(q, all, P.g4, fade(0, 0, 300, 500, P.g2, 0.8), rim(all, P.g1, 6, 0.8), rim(rect(18, 18, PANEL.w + 4, PANEL.h + 4), P.g5, 9, 0.9));
  }), outside[0][0], outside[0][1]);
  c.save();
  clipTo(c, rect(x, y, PANEL.w, PANEL.h));
  c.translate(x, y);
  picture();
  c.restore();
  if (lit < 1) form(c, outside, rgba('#14103a', 0.58 * (1 - lit)));
}
function mantel(c, lit) {
  c.drawImage(art('c mantel', 2160, 420, (q) => {
    const slab = rect(0, 20, 2160, 44);
    form(q, rect(0, 60, 2160, 380), '#120d36', fade(0, 60, 0, 130, '#05051c', 0.95), fade(1080, 420, 1080, 100, '#2b1d50', 0.4));
    for (const x of [420, 1080, 1740]) rim(rect(x - 280, 150, 560, 400), '#5d4470', 9, 0.6)(q);
    body(q, slab, '#4a3164', fade(0, 18, 0, 50, '#c98d68', 0.8), fade(0, 70, 0, 48, '#1b1240', 0.9));
  }), -120, SHELF - 20, 2160, 420);
  halo(c, 960, SHELF + 12, 900, '#e6a060', 0.35 * lit, { flat: 0.05 });
}
/** Three clips grow into the three frames, the edge of the pages sinks and is the mantelpiece */
function clipsToFrames(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = q4(lin(0, 0.92, u));
  const next = { ...s, a: s.b };
  after(ctx);
  // the beach goes down to the level of the mantelpiece
  faded(ctx, 1 - s2(lin(0.45, 0.85, u)), (c) => { c.translate(0, 360 * e); before(c); });
  const cam = altarCam(t, next.a, s.r('3.31'));
  const seen = s2(lin(0.3, 0.8, u));
  const come = s2(lin(0, 0.12, u));
  const ways = FRAMES.map(([x, y], i) => {
    const k = STRAND_CLIPS.pictures[i];
    const place = strandAt(k, 0, 26 * lin(s.a - 0.5, s.b + 0.5, t));
    const [cos, sin] = [Math.cos(place.rot), Math.sin(place.rot)];
    const jaw = resample([[0, -10], ...CLIP_BODY.slice(1), CLIP_BODY[0], [0, -10]], 160).map(([px, py]) => [place.x + (px * cos - py * sin) * place.size, place.y + (px * sin + py * cos) * place.size]);
    const goal = boxPts(x - 20, y - 20, PANEL.w + 40, PANEL.h + 40).map((point) => through(cam, point));
    return { place, outline: morph(jaw, goal, e) };
  });
  ways.forEach(({ place }) => {
    faded(ctx, come * (1 - s2(lin(0.12, 0.34, u))), (c) => clip(c, place.x, place.y + 120 * e, place.size, { rot: place.rot, sharp: 2 }));
  });
  faded(ctx, seen, (c) => {
    c.beginPath();
    ways.forEach(({ outline }) => trace(c, outline));
    c.clip();
    after(c);
  });
  ways.forEach(({ outline }) => {
    if (seen < 1) faded(ctx, come * (1 - seen), (c) => body(c, outline, P.g3, fade(outline[80][0], outline[80][1], outline[0][0], outline[0][1], '#6a4018', 0.85), rim(outline, P.g1, 14, 0.8)));
  });
  return undefined;
}

// ── 3.31 to 3.33 · Simon measures himself, then only a bulb and a sheet of paper ──
/** The picture in the middle shrinks into the small screen of his camera */
const pictureToScreen = (ctx, u, before, after) => shrink(ctx, u, before, after, {
  shape: screenBack.outline, a: [screenBack.x, screenBack.y, screenBack.w], b: [960, 434, (PANEL.w + 60) * 0.94], show: [0.06, 0.3], open: [0.3, 0.92],
});
const simon = (ctx, t, s) => {
  const [off, look, moves, feel] = [s.w('unglamorous'), s.r('3.33'), s.w('move'), s.w('any different')];
  const dark = kf(t, [[off - 0.05, 0], [off + 0.1, 0.75, s2], [off + 0.16, 0.6], [off + 0.34, 1, s2]]);
  const go = q4(lin(look - 0.72, look + 0.26, t));
  const cam = SHEET.camera(go, t);
  shot(ctx, cam, (c) => simonRoom(c, t, {
    dark, pull: kf(t, [[off - 0.75, 0], [off - 0.2, 0.8, s2], [off, 1, s2], [off + 0.6, 0.1, s2]]), sign: lin(s.w('Simon') + 0.05, s.w('Simon') + 0.6, t),
    drawn: lin(look - 0.4, look + 0.35, t), up: q4(lin(moves - 0.05, moves + 0.5, t)), tick: xo(lin(moves + 0.45, moves + 0.8, t)), second: lin(moves + 0.85, moves + 1.8, t), ask: bk(lin(feel, feel + 0.35, t)), away: go,
  }));
};

// ── 3.34 · a finger nudges one clip: a hair, and half of it back ──
const nudge = (ctx, t, s, extra) => practiceFinger(ctx, t, { touch: s.w('only') + 0.05, hit: s.w('nudge'), ...extra });
/** The new mark on the sheet thickens and is the clip, the paper is the page */
function strokeToClip(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const at = SHEET.mark(t);
  const goal = practiceFinger.clipAt(t, { touch: 1e9, hit: 1e9 });
  const e = q4(u);
  const cam = { s: Math.exp(mix(0, Math.log(5), e)), x: 0, y: 0 };
  cam.x = mix(at[0], goal.x, e) - cam.s * at[0];
  cam.y = mix(at[1], goal.y, e) - cam.s * at[1];
  const paper = s2(lin(0.42, 0.62, u));
  if (paper < 1) shot(ctx, cam, before);
  faded(ctx, s2(lin(0.2, 0.4, u)), (c) => form(c, rect(-200, -200, W + 400, H + 400), '#f3deab', fade(-100, -100, 700, 520, '#fff8dc', 0.95))); // for a moment there is only paper
  faded(ctx, paper, () => {
    ctx.save();
    ctx.globalAlpha *= paper;
    after(ctx);
    ctx.restore();
  });
  const long = SHEET.markLong(t) * mix(1, 2.2, s2(lin(0, 0.5, u)));
  const [cos, sin] = [Math.cos(goal.rot), Math.sin(goal.rot)];
  const jaw = resample([[0, -10], ...CLIP_BODY.slice(1), CLIP_BODY[0], [0, -10]], 160).map(([px, py]) => [goal.x + (px * cos - py * sin) * goal.size, goal.y + (px * sin + py * cos) * goal.size]);
  const [mx, my] = through(cam, at);
  const line = boxPts(mx - long / 2, my - 5 * cam.s ** 0.6, long, 10 * cam.s ** 0.6);
  const outline = morph(line, jaw, s2(lin(0.3, 0.85, u)));
  const done = s2(lin(0.78, 1, u));
  faded(ctx, s2(lin(0, 0.08, u)) * (1 - done), (c) => body(c, outline, P.g3, rim(outline, P.g1, 10, 0.8)));
  return undefined;
}

// ── 3.35 · the hand reaches into the cell and turns a whole pack of pages ──
const reach = (ctx, t, s, extra) => cellRoom(ctx, t, { enter: s.w('reach'), inside: s.w('inside'), grab: s.w('change'), turn: s.w('pages'), open: s.w('open'), start: s.a, leave: lin(s.b - 0.55, s.b + 0.4, t), ...extra });
/** The finger draws back and is the whole hand, the page with its clip was only one of many in the big book */
function fingerToHand(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const page = cellRoom.page;
  return shrink(ctx, u, before, after, { shape: page.outline, a: [page.x, page.y, page.w], b: [900, 560, 1900], show: [0.05, 0.32], open: [0.35, 0.95], ease: q4 });
}

// ── 3.36 · the turned pages are the roofs of Kyoto ──
const kyotoPicture = (ctx, t, s) => kyoto(ctx, t, {
  go: lin(s.a - 0.6, s.b + 0.6, t), lamp: s2(lin(s.a + 0.2, s.a + 0.7, t)), names: [lin(s.w('twenty') - 0.05, s.w('twenty') + 0.45, t), lin(s.w('Kyoto') - 0.05, s.w('Kyoto') + 0.45, t)],
});
function pagesToRoofs(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = q4(lin(0, 0.95, u));
  after(ctx);
  const cam = on(830, 700, 1 + 0.12 * e, 830, 700 + 330 * e);
  faded(ctx, 1 - s2(lin(0.3, 0.72, u)), (c) => shot(c, cam, before));
  const night = Math.round(s2(lin(0.3, 0.8, u)) * 16) / 16;
  [cellRoom.leftPage, cellRoom.page].forEach((page, i) => {
    const outline = morph(page.outline.map(([x, y]) => [x, y + 0]), roofOutline(i), e);
    faded(ctx, s2(lin(0.06, 0.34, u)) * (1 - s2(lin(0.72, 1, u))), (c) => body(c, outline, mixHex('#f3deab', '#231f56', night), fade(outline[20][0], outline[20][1], outline[110][0], outline[110][1], mixHex('#fff6d8', '#e2896a', night), 0.8), rim(outline, mixHex(P.g2, '#ffc08a', night), 9, 0.8)));
  });
  faded(ctx, s2(lin(0, 0.06, u)) * (1 - s2(lin(0.3, 0.5, u))), (c) => shot(c, cam, (q) => reach(q, t, s, { alone: true }))); // you stay in front of the pages
  return undefined;
}

// ── 3.37 · a coat is laid around his shoulders, he walks out from under it ──
const clinicPicture = (ctx, t, s) => {
  const [urging, left] = [s.w("father's"), s.w('left')];
  clinic(ctx, t, {
    laid: q4(lin(urging - 0.5, urging + 0.4, t)), letGo: lin(urging + 0.6, urging + 1.25, t), go: 0.94 * lin(left - 0.25, s.b + 0.1, t), name: lin(s.a + 0.15, s.a + 0.75, t), swing: swingOf(t, left + 0.15),
  });
};
/** The one lit window grows into the open door of the clinic */
const windowToDoor = (ctx, u, before, after) => dive(ctx, u, before, after, {
  shape: boxPts(labWindow.x - labWindow.w / 2 - 20, labWindow.y - labWindow.h / 2 + 10, labWindow.w, labWindow.h), a: [labWindow.x - 20, labWindow.y + 10, labWindow.w], b: [960, 540, 1900], show: [0.05, 0.4], open: [0.6, 1],
});

// ── 3.38 · he stands before the wall with the switches, above him the embryo ──
const wallPicture = (ctx, t, s, { person = 1, ...extra } = {}) => {
  const word = s.w('switches');
  const cam = on(960, 640, 1 + 0.045 * lin(s.a - 0.5, s.b + 0.5, t), 960, 640);
  shot(ctx, cam, (c) => {
    wall(c, t, { glint: (column, row) => { const at = t - word + 0.25 - 0.09 * (column + row); return 0.8 * Math.max(0, Math.sin(Math.PI * clamp(at / 0.7))); }, ...extra });
    if (person > 0) faded(c, person, (q) => searcher(q, t, lin(s.a, s.b, t)));
  });
};
/** The lamp in the yard is the embryo */
const lampToEmbryo = (ctx, u, before, after, t) => carry(ctx, u, before, after, {
  from: YARD_LAMP, to: LANTERN, fade: [0.38, 0.6],
  draw: (c, x, y, r, share) => { const seen = s2(lin(0.28, 0.6, share)); if (seen > 0) faded(c, seen, (q) => embryo(q, x, y, r, { t, lit: 1 })); },
});

// ── 3.39 · high up on a plank, a hand held out ──
const plankPicture = (ctx, t, s, extra) => {
  const [risky, promise] = [s.w('risky'), s.w('promise')];
  const cam = on(960, 420, 1 + 0.05 * lin(s.a, s.b, t), 960, 420);
  shot(ctx, cam, (c) => plank(c, t, {
    wobble: t < risky ? 0 : 26 * Math.sin((t - risky) * 7.5) * Math.exp(-(t - risky) * 1.15), offer: q4(lin(promise - 0.75, promise + 0.15, t)), take: q4(lin(promise + 0.1, promise + 0.75, t)), ...extra,
  }));
};
/** One row of switches tips over and is the plank */
function rowToPlank(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = q4(u);
  after(ctx);
  faded(ctx, 1 - s2(lin(0.36, 0.6, u)), (c) => shot(c, on(960, 640, 1 + 0.2 * e, 960, 640 - 160 * e), before));
  const outline = morph(boxPts(...rowBox), plankOutline, e);
  const shown = s2(lin(0, 0.2, u)) * (1 - s2(lin(0.78, 1, u)));
  faded(ctx, shown, (c) => {
    body(c, outline, '#6a4450', fade(0, outline[0][1] - 20, 0, outline[0][1] + 60, '#f2b878', 0.7), rim(outline, '#ffd9a0', 6, 0.7));
    const flat = 1 - s2(lin(0.1, 0.7, u));
    if (flat > 0) for (let i = 0; i < 6; i++) faded(c, flat, (q) => form(q, (p) => p.ellipse(outline[80][0] + (i - 2.5) * 260 * mix(1, 0.8, e), mix(rowBox[1] + 104, 806, e), 26, 26 * mix(1, 0.2, e), 0, 0, 7), P.g3));
  });
  return undefined;
}

// ── 3.41 · nobody ever rang ──
const receptionPicture = (ctx, t, s) => shot(ctx, push(t, s, 0.05), (c) => reception(c, t, { spin: t - s.a }));

// ── 3.42, 3.43 · four of 24, and a grown cell goes all the way back ──
const fourPicture = (ctx, t, s) => {
  const flip = s.w('switches');
  const four = s.r('3.43');
  const [grown, way, home] = [s.w('grown'), s.w('all the way'), s.w('beginning')];
  const turned = [0, 1, 2, 3].map((i) => bk(lin(flip + 0.08 + i * 0.14, flip + 0.4 + i * 0.14, t)));
  const go = kf(t, [[grown - 0.35, 0], [grown + 0.5, 0.12, s2], [way, 0.3], [home + 0.12, 1, s2]]);
  realFour(ctx, t, {
    on: turned, light: 0.35 + 0.65 * s2(lin(flip + 0.1, flip + 0.7, t)), names: [0, 1, 2, 3].map((i) => lin(four + 0.12 + i * 0.14, four + 0.42 + i * 0.14, t)),
    laid: q4(lin(grown - 0.7, grown + 0.5, t)), go, seen: s2(lin(grown - 0.45, grown - 0.05, t)) * (1 - s2(lin(home + 0.12, home + 0.3, t))), extra: bk(lin(home + 0.1, home + 0.45, t)), drift: lin(s.a + 0.8, s.b - 0.15, t),
  });
};
/** The button of the bell is the knob of the first switch */
const KNOB = [...through(close(0), [FOUR[0].x, FOUR[0].y + 51]), 27];
const bellToKnob = (ctx, u, before, after, t, s) => carry(ctx, u, before, after, {
  from: [...through(push(t, s, 0.05), BUTTON), BUTTON[2]], to: KNOB, fade: [0.36, 0.58], keep: 0.1, bow: 60,
  draw: (c, x, y, r, share) => faded(c, 1 - s2(lin(0.85, 1, share)), (q) => { const path = (p) => p.ellipse(x, y, r, r * mix(0.6, 1, s2(share)), 0, 0, 7); body(q, path, P.g2, fade(x - r, y + r, x, y, '#7a4420', 0.7), rim(path, '#fff4cc', r * 0.16, 0.9)); }),
});

// ── 3.44 · pressed only briefly ──
const pressPicture = (ctx, t, s) => {
  const [four, pressed, briefly, skin] = [s.w('four'), s.w('pressed'), s.w('briefly'), s.w('skin again')];
  const down = kf(t, [[pressed - 0.12, 0], [pressed + 0.12, 1, q4], [briefly + 0.12, 1], [briefly + 0.36, 0, s2]]);
  shot(ctx, push(t, s, 0.025, 60, 560), (c) => press4(c, t, {
    down, finger: kf(t, [[four - 0.35, 0], [pressed - 0.14, 1, xo], [briefly + 0.3, 1], [briefly + 1.1, 0, s2]]),
    flow: kf(t, [[pressed, 0], [pressed + 0.3, 1, s2], [briefly + 0.2, 1], [briefly + 0.7, 0, s2]]), young: s2(lin(pressed + 0.15, briefly + 0.7, t)),
    cells: kf(t, [[pressed + 0.1, 1], [briefly, 0.35, s2], [skin - 0.4, 0.4], [skin + 0.35, 1, s2]]), age: mix(53, 23, s2(lin(pressed + 0.25, briefly + 0.75, t))),
    slosh: t < pressed ? 0 : 0.7 * Math.sin((t - pressed) * 6) * Math.exp(-(t - pressed) * 1.3), source: lin(s.a + 0.6, s.a + 1.2, t),
  }));
};
/** One of the four levers comes near until its switch hangs beside three others */
const leverNear = (ctx, u, before, after, t, s) => carry(ctx, u, before, after, {
  from: [...through(close(1), [FOUR[0].x, FOUR[0].y]), 176 * close(1).s], to: [PANEL_AT.x - 1.5 * PANEL_AT.step, PANEL_AT.y, PANEL_AT.h], fade: [0.36, 0.58], keep: 0.1,
  draw: (c, x, y, h, share) => wallSwitch(c, x, y, h, { on: 1, lit: 1 - s2(lin(0.4, 0.9, share)), warm: 0.45 }),
});

// ── 3.45, 3.46 · trial and error, and behind the heap the hoop rises ──
const benchPicture = (ctx, t, s) => {
  const [two, trial, machine] = [s.w('two'), s.w('trial'), s.r('3.46')];
  const beat = 0.62;
  const stop = q4(lin(machine - 0.1, machine + 0.35, t));
  const n = Math.min(t, machine - 0.12);
  const count = (n - s.a + 0.4) / beat;
  const rise = q4(lin(machine - 0.1, machine + 1.75, t));
  workbench(ctx, t, {
    heap: kf(t, [[s.a - 0.4, 0.1], [two, 0.26], [trial + 0.6, 0.86, s2], [machine + 0.1, 1.05]]), attempt: [Math.floor(count), count % 1], stop, rise, look: s2(lin(trial - 0.4, trial + 0.6, t)),
    hoopAt: (u) => ({ x: 960, y: mix(800, 460, u), r: mix(200, 260, u), tilt: mix(0.12, 1, s2(u)) }),
  });
};
const leverToHand = (ctx, u, before, after, t, s) => carry(ctx, u, before, after, {
  from: [...through(push(t, s, 0.025, 60, 560), [PANEL_AT.x + 0.5 * PANEL_AT.step, PANEL_AT.y]), 330], to: [500, 470, 390], fade: [0.34, 0.58], keep: 0.6,
  draw: (c, x, y, h, share) => faded(c, s2(lin(0, 0.18, share)) * (1 - s2(lin(0.72, 0.95, share))), (q) => lever(q, x, y, h / 260, { kind: 0, lit: 1, rot: 0.5 * Math.sin(Math.PI * share), sharp: 2 })),
});

export default () => filmed([
  { id: '3.28', screen: LIGHT, draw: mousePicture, out: { k: 'fn', lead: 0.5, dur: 1.0, fn: gapToPages } },
  { id: '3.29', draw: strandPicture, out: { k: 'fn', lead: 0.45, dur: 1.2, fn: clipsToFrames } },
  { id: '3.30', draw: altar, out: { k: 'fn', lead: 0.45, dur: 1.2, fn: pictureToScreen } },
  { id: '3.31', draw: simon, out: { k: 'fn', lead: 0.5, dur: 1.2, fn: strokeToClip } },
  { id: '3.34', draw: nudge, out: { k: 'fn', lead: 0.35, dur: 1.2, fn: fingerToHand } },
  { id: '3.35', draw: reach, out: { k: 'fn', lead: 0.2, dur: 1.2, fn: pagesToRoofs } },
  { id: '3.36', draw: kyotoPicture, out: { k: 'fn', lead: 0.35, dur: 1.2, fn: windowToDoor } },
  { id: '3.37', draw: clinicPicture, out: { k: 'fn', lead: 0.45, dur: 1.2, fn: lampToEmbryo } },
  { id: '3.38', draw: wallPicture, out: { k: 'fn', lead: 0.35, dur: 1.2, fn: rowToPlank } },
  { id: '3.39', draw: plankPicture, out: openInto(PANE) },
  { id: '3.41', screen: SIGN, draw: receptionPicture, out: { k: 'fn', lead: 0.8, dur: 1.0, fn: bellToKnob } },
  { id: '3.42', draw: fourPicture, out: { k: 'fn', lead: 0.15, dur: 1.2, fn: leverNear } },
  { id: '3.44', draw: pressPicture, out: { k: 'fn', lead: 0.25, dur: 1.2, fn: leverToHand } },
  { id: '3.45', draw: benchPicture },
]);
