// Station B, first part, 2:21 to 3:06, rows 2.16 to 2.25: a photo is a clock too, clocks move, and what moves inside them.
import { circlePts, form, H, halo, kf, lin, mix, q4, s2, scaled, W, zoomTo } from '../../../../bausatz/index.mjs';
import { clockHall, FOOT, INTO_HILL, TALL } from '../lib/b_clocks.mjs';
import { board, boardLines, fair, fairCam, IRIS, photoStrip, STRIP, stripAt, twoWindows } from '../lib/b_fair.mjs';
import { hill } from '../lib/b_hill.mjs';
import { seamless } from '../lib/a_seam.mjs';
import { box, clipTo, clipWords, dive, evening, faded, on, shot } from '../lib/b_kit.mjs';
import { flameRoom, flameWall, fogBank, fogMiddle, lungFlame, smokeRoom } from '../lib/b_smoke.mjs';
import { ageAt, fade } from '../lib/signs.mjs';

// ── 2.16 · two windows ──
const behindLens = (c) => {
  form(c, (q) => q.rect(IRIS.x - 320, IRIS.y - 320, 640, 640), '#b45a5c');
  halo(c, IRIS.x + 40, IRIS.y + 90, 420, '#ffd08a', 1, { op: 'source-over' });
};
const windowsPicture = (ctx, t, s) => {
  const only = s.w('only');
  twoWindows(ctx, t, { open: 0.05 * s2(lin(only - 0.35, only - 0.1, t)) + 0.9 * q4(lin(only - 0.1, only + 0.75, t)), light: behindLens });
};

// ── 2.17, 2.18 · the fair ──
const fairMarks = (s) => {
  const said = clipWords(s.T, 'C7');
  return { pull: s.w('insultingly'), photo: said[9].t, just: said[17].t, looking: said[18].t, start: s.r('2.18'), end: s.T.clip('C7').end, said };
};
const cameraAtFair = (t, s) => {
  const [first, start, end] = [s.r('2.17'), s.r('2.18'), s.T.clip('C7').end];
  const go = q4(lin(start - 1.1, start + 0.5, t));
  return fairCam(go + 0.12 * lin(first + 0.6, start - 0.8, t) * (1 - go) + 0.06 * lin(start + 0.5, end, t));
};
const fairPicture = (ctx, t, s, { strip = true } = {}) => {
  const marks = fairMarks(s);
  const first = s.r('2.17');
  fair(ctx, t, { ...marks, cam: cameraAtFair(t, s), strip });
  board(ctx, t, { name: q4(lin(first + 0.1, first + 0.75, t)), grow: lin(marks.start - 0.95, marks.start - 0.05, t), gone: lin(marks.end + 0.1, marks.end + 0.9, t), lines: boardLines(marks.said) });
};

// ── 2.19 to 2.22 · the hall of the candle clocks, and through its arch out onto the hill ──
const steps = (t, s) => (t - s.r('2.21')) / 1.05; // your way up the stairs, in steps
const hallPicture = (ctx, t, s, { band = 1 } = {}) => {
  const [a, unlike, move, listen, many] = [s.r('2.19'), s.r('2.20'), s.w('can move'), s.w('listen'), s.r('2.22')];
  const see = hillState(t, s);
  const dusk = (there) => evening(ctx, 1000, 360, 0.55, there);
  if (t >= many + 0.75) {
    hill(ctx, t, see);
    return dusk(1);
  }
  const age = kf(t, [[unlike + 0.9, 60], [move - 0.25, 65.5, s2], [move + 0.05, 65.5], [move + 1.15, 43, s2], [many, 38, s2]]);
  const side = q4(lin(unlike - 0.55, unlike + 0.75, t));
  const near2 = q4(lin(listen - 1.25, listen + 0.05, t));
  const go = q4(lin(many - 0.75, many + 0.75, t));
  const drift = 60 * lin(a + 0.7, unlike, t);
  const wick = FOOT - ageAt(43) * TALL.h;
  const nearer = 1 + 0.07 * lin(unlike + 0.6, listen - 1, t); // slowly towards the certificate and the candle
  const wall = zoomTo({ s: 1, x: -drift, y: 0 }, on(100, 480, nearer, 960, 480), side);
  const far = zoomTo(zoomTo(wall, on(1020, 592, 1.8, 1230, 600), near2), INTO_HILL, go);
  const ear = on(TALL.x, wick - 60, 3.3, 372, 520);
  const front = zoomTo(zoomTo(zoomTo({ s: 1, x: -drift * 1.4, y: 0 }, on(-40, 480, nearer, 960, 480), side), ear, near2), on(TALL.x, wick - 60, 11, -1500, 900), go);
  const beat = Math.abs(Math.sin(Math.PI * steps(t, s) * 2));
  const said = s.w('aging clocks');
  clockHall(ctx, t, {
    far, front, band, age, see,
    title: lin(said - 0.1, said + 0.9, t), melt: lin(unlike - 0.5, unlike + 0.35, t),
    small: lin(a - 0.2, a + 0.9, t),
    run: mix(0.55, 0.1, lin(move + 0.05, move + 1.1, t)),
    lean: near2 * (26 + 9 * beat), flameBig: 1 + 0.06 * near2 * beat, calm: 1 - s2(lin(0.5, 0.88, go)),
  });
  dusk(s2(lin(0.3, 0.95, go)));
  return undefined;
};
const hillState = (t, s) => {
  const at = s.r('2.22');
  const [forty, exercised, ate, younger] = [s.w('forty thousand'), s.w('exercised'), s.w('ate well'), s.w('younger')];
  return {
    people: lin(at - 0.35, forty + 1.1, t), label: s2(lin(forty + 0.1, forty + 0.6, t)), small: s2(lin(forty + 0.7, forty + 1.1, t)),
    run: t > exercised - 0.7 ? t - exercised + 0.7 : 0, table: q4(lin(ate - 0.35, ate + 0.35, t)), fit: s2(lin(younger - 0.2, younger + 0.7, t)),
    climb: steps(t, s) * 0.8,
  };
};
/** The strip of photos stands up and becomes the band of ages. At its edge the fair parts like a curtain and the hall lies behind */
const stripUp = (ctx, u, before, after, t, s) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const from = stripAt(cameraAtFair(t, s));
  const go = q4(lin(0, 0.92, u));
  const x = mix(from.x, 254, go);
  const parts = q4(lin(0.08, 0.85, u));
  const slit = from.x + 20;
  hallPicture(ctx, t, s, { band: s2(lin(0.86, 0.98, u)) });
  for (const [side, edge] of [[-1, slit - parts * (slit + 60)], [1, slit + parts * (W - slit + 60)]]) {
    ctx.save();
    clipTo(ctx, side < 0 ? box(-200, -200, edge + 200, H + 400) : box(edge, -200, W + 400 - edge, H + 400));
    ctx.translate(edge - slit, 0);
    fairPicture(ctx, t, s, { strip: false });
    ctx.restore();
    if (parts > 0 && parts < 1) form(ctx, box(side < 0 ? edge : edge - 60, -20, 60, H + 40), null, fade(edge, 0, edge - side * 60, 0, '#0c0a28', 0.7 * s2(lin(0, 0.1, parts))));
  }
  const share = s2(lin(0.3, 0.85, go));
  ctx.save();
  ctx.globalAlpha *= 1 - s2(lin(0.93, 1, u));
  scaled(ctx, x, mix(from.y, FOOT - 1.09 * TALL.h, go), mix(from.s, (1.12 * TALL.h) / STRIP.h, go), (c) => {
    c.scale(mix(1, 0.714, share), 1);
    photoStrip(c, share);
  }, 0.1 * Math.sin(Math.PI * go));
  ctx.restore();
  return undefined;
};

// ── 2.23 to 2.25 · smoke, thread, flame ──
const ZOOM = 5.1; // from the flame on the chandelier to one of 520 px
const smokePicture = (ctx, t, s) => {
  const [older, lungs, link, proof, moving] = [s.w('read older'), s.w('the lungs'), s.w('link'), s.w('proof'), s.w('actually moving')];
  const zoom = q4(lin(moving - 1.05, moving + 0.55, t));
  const wick = lungFlame(t);
  const closer = 1 + 0.04 * lin(s.a + 0.8, lungs - 0.4, t) + 0.12 * s2(lin(lungs - 0.4, lungs + 0.7, t)); // first towards the lungs, then into their flame
  const size = Math.exp(mix(Math.log(closer), Math.log(ZOOM), zoom));
  const at = [mix(wick[0], 960, q4(lin(0, 0.85, zoom))), mix(790 - (840 - wick[1]) * closer, 460, q4(lin(0, 0.85, zoom)))];
  const seen = s2(lin(0.42, 0.72, zoom));
  if (seen < 1) smokeRoom(ctx, t, {
    since: s.a - 0.5, sink: 0.45 * s2(lin(older - 0.1, older + 0.8, t)) + 0.55 * s2(lin(lungs - 0.1, lungs + 0.75, t)),
    tie: lin(link - 0.75, link + 0.15, t), turn: s2(lin(proof - 0.2, proof + 0.2, t)), cam: on(wick[0], wick[1] - 50, size, ...at),
  });
  if (seen <= 0) return;
  const slow = lin(moving + 0.5, s.b, t);
  faded(ctx, seen, (c) => flameWall(c));
  faded(ctx, seen, (c) => shot(c, on(960, 460, mix(size / ZOOM, 1, s2(lin(0.8, 1, zoom))) * mix(0.93, 1, slow), ...at), (q) => flameRoom(q, t, { core: s2(lin(moving + 0.1, moving + 1.3, t)), fast: s2(lin(moving - 0.4, moving + 0.6, t)) })));
};
/** The fog of the morning comes over the hill and goes as smoke */
const fogToSmoke = (ctx, u, before, after, t) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const seam = fogMiddle(u);
  for (const [draw, x, w] of [[after, -300, seam + 300], [before, seam, W + 300 - seam]]) {
    if (w <= 0) continue;
    ctx.save();
    clipTo(ctx, box(x, -200, w, H + 400));
    draw(ctx);
    ctx.restore();
  }
  fogBank(ctx, t, u);
  return undefined;
};

export default () => [
  { id: '2.16', draw: windowsPicture, out: { k: 'fn', lead: 0.25, dur: 1.1, fn: (ctx, u, before, after) => dive(ctx, u, before, after, { shape: circlePts(IRIS.x, IRIS.y, IRIS.r * 0.94), a: [IRIS.x, IRIS.y, 3.7 * IRIS.r], show: [0, 0.4], open: [0.5, 0.95] }) } },
  { id: '2.17', draw: fairPicture, out: { k: 'fn', lead: 0.5, dur: 1.3, fn: seamless(stripUp) } },
  { id: '2.19', draw: hallPicture, out: { k: 'fn', lead: 0.55, dur: 1.3, fn: seamless(fogToSmoke) } },
  { id: '2.23', draw: smokePicture },
];
