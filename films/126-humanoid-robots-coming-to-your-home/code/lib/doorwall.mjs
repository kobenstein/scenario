// The endless wall of doors: 3.14 to 3.19, again in 5.54 to 5.58. Hundreds of doors, each one different, the blue one is yours. We look at it from the front or along it as far as the horizon.
//
//   endlessWall({ cam: { x: 0, y: 0, size: 300, yaw: 0 }, hour: 'dusk', open: 0, bell: (col, row) => 0 }).draw(ctx, t)
//   bellPlate(ctx, 1290, 500, 480, { text: 'SUBSCRIBE', lit: 1 })
import { art, canvas, clamp, form, H, halo, lin, memo, mixHex, orb, P, plate, rgba, sh, type, W, withUnit } from '../../../../bausatz/index.mjs';
import { bell as brassBell, doorStyle, smallDoor, YOURS } from './home.mjs';

const GAP = { x: 1.12, y: 1.72 }; // distance of two doors, in heights of a door
const FOCUS = 1700; // px
const HOURS = {
  dusk: { light: 'evening', wall: [[0, '#0c1040'], [0.3, '#1d2470'], [0.6, '#3a3a90'], [1, '#7a6aa8']], line: '#080b30', ledge: ['#3c3f8e', '#8f86c8', '#0a0d38'], sky: ['#171a5a', '#ffb46a'] },
  morning: { light: 'dawn', wall: [[0, '#5a4a8c'], [0.35, '#b98a78'], [0.7, '#eab870'], [1, '#ffe4a0']], line: '#8a5a50', ledge: ['#e8b878', '#fff2cc', '#8a5a66'], sky: ['#7f9ae8', '#fff0c0'] },
};
const number = (i, j) => (((i * 31 + j * 17) % 29) + 29) % 29;
/** What the door in this column and row looks like, (0, 0) is yours */
export const styleAt = (i, j) => (i === 0 && j === 0 ? YOURS : doorStyle(number(i, j)));
/** Where its bell is: [x, y] from the middle of the threshold, in heights of the door */
export const bellOf = (i, j) => { const { shape, wide } = styleAt(i, j); return [((shape === 'double' ? 31 : 23) * wide + 14) / 100, 0.52]; };

const BOX = { left: 0.47, right: 0.55, top: 1.3, foot: 0.26 }; // what one picture of a door holds, in heights of the door
/** One door with a dark bell, live. (x, y) = its threshold, h = its height in px, open 0..1 */
const door = (c, x, y, h, i, j, hour, open) => {
  smallDoor(c, x, y, h, { style: styleAt(i, j), light: HOURS[hour].light, open, bell: 1e-6, glow: 'gold' }); // with a bell of nothing it is never one of the kit's own pictures
  const [bx, by] = bellOf(i, j);
  form(c, (q) => q.arc(x + bx * h, y - by * h, 0.028 * h, 0, 7), P.g4, sh(x + (bx - 0.03) * h, y - (by + 0.03) * h, x + (bx + 0.01) * h, y - by * h, P.g2, 0.9));
};
/** The same from memory: size in px, open in eighths */
const picture = (i, j, size, hour, open) => art(`s3 doorwall ${i === 0 && j === 0 ? 'yours' : number(i, j)} ${size} ${hour} ${open}`, (BOX.left + BOX.right) * size, (BOX.top + BOX.foot) * size,
  (c) => withUnit(1, () => door(c, BOX.left * size, BOX.top * size, size, i, j, hour, open / 8)));
/** A turning door on a page of its own, so that it can be laid down half transparent as one piece. Each call paints over the last one */
function wholeDoor(i, j, size, hour, open) {
  const [page, c] = memo(`s3 doorwall page ${size}`, () => canvas(Math.ceil((BOX.left + BOX.right) * size), Math.ceil((BOX.top + BOX.foot) * size)));
  c.reset();
  withUnit(1, () => door(c, BOX.left * size, BOX.top * size, size, i, j, hour, open));
  return page;
}
const TINY = 26; // px: a door lower than this turns in steps
const SHINE = 0.42; // how far a lit bell shines, in heights of the door
/** A lit bell, the same for every door. It lies over the dark one */
const shining = (size) => art(`s3 doorwall bell ${size}`, 2 * SHINE * size, 2 * SHINE * size, (c) => withUnit(1, () => {
  const r = SHINE * size;
  form(c, (q) => q.arc(r, r, 0.028 * size, 0, 7), P.g0);
  form(c, (q) => q.arc(r, r, r, 0, 7), null, orb(r, r, r, P.g2, 0.75, 1.5));
}));

/**
 * endlessWall({ cam, hour, open, bell, rung, who, sun })
 * cam: x, y = which door is in the middle, in columns and rows, stepless · size = height of that door in px, 640 = one door, 100 = more than a hundred · yaw = degrees, 0 = from the front … 70 = along the wall, its right end is the far one · px = where the middle lies in the picture
 * hour: 'dusk' | 'morning' | share 0..1 between them (how golden the wall is)
 * open, bell = 0..1 for all or (column, row) → 0..1. A door should rest at 0, 1/4 … 1, yours also at 1/8, 3/8 …: those are kept as pictures and cost next to nothing, a door that is turning is painted live · rung = (column, row) → seconds since that bell was pressed, or -1: rings run out of it
 * who(ctx, column, row, { x, y, h }) draws someone on the ledge before a door, called for every door in the picture, the far ones first. h = height of the door, he is as high as it
 * sun = the sun stands half behind the far end of the wall, 0..1 = how far it has risen, null = no sun
 * → { at(column, row, dx, dy) → { x, y, h } a spot in heights of the door from its threshold, flat(ctx, column, row, dx, dy, (c, k) => …) draws flat on the wall from there, 1 = the height of a door, draw(ctx, t) }
 */
export function endlessWall({ cam = {}, hour = 'dusk', open = 0, bell = 0, rung = null, who = null, sun = null } = {}) {
  const { x: cx = 0, y: cy = 0, size = 300, yaw = 0, px = [W / 2, H / 2] } = cam;
  const morning = hour === 'morning' ? 1 : hour === 'dusk' ? 0 : clamp(hour);
  const [cos, sin] = [Math.cos((yaw * Math.PI) / 180), Math.sin((yaw * Math.PI) / 180)];
  const away = FOCUS / size;
  const value = (what, i, j) => (typeof what === 'function' ? what(i, j) : what) ?? 0;
  const onWall = (i, j) => [(i - cx + (j === 0 || ((j % 2) + 2) % 2 === 0 ? 0 : 0.5)) * GAP.x, -0.5 - (j - cy) * GAP.y]; // rows go down
  /** A point of the wall in the picture. X to the right, Y up, in heights of a door from the middle of the picture */
  const see = (X, Y) => { const Z = Math.max(0.12 * away, away + X * sin); const k = FOCUS / Z; return [px[0] + k * X * cos, px[1] - k * Y, k]; };
  const at = (i, j, dx = 0, dy = 0) => { const [X, Y] = onWall(i, j); const [x, y, k] = see(X + dx, Y + dy); return { x, y, h: k }; };
  /** Draws in heights of the door, flat on the wall, origin (dx, dy) from its threshold */
  const flat = (ctx, i, j, dx, dy, draw) => {
    const [X0, Y0] = onWall(i, j);
    const [X, Y] = [X0 + dx, Y0 + dy];
    const [x, y, k] = see(X, Y);
    const Z = FOCUS / k;
    ctx.save();
    ctx.transform((FOCUS * cos * away) / Z ** 2, (Y * FOCUS * sin) / Z ** 2, 0, k, x, y);
    withUnit(k, () => draw(ctx, k)); // the grain has to know how large a unit is here
    ctx.restore();
  };
  // which columns are in the picture
  const farthest = sin > 0.02 ? Math.min(150, Math.ceil(120 / sin / 1.6)) : 0;
  const edgeX = (screen) => { const u = (screen - px[0]) / FOCUS; const d = cos - u * sin; return d <= 0.004 ? Infinity : (u * away) / d; };
  const from = Math.floor(edgeX(-160) / GAP.x + cx) - 1;
  const to = Math.min(from + 260, Math.ceil(Math.min(edgeX(W + 160), sin > 0.02 ? farthest * GAP.x : Infinity) / GAP.x + cx) + 1);

  function wall(ctx, name, alpha) {
    const T = HOURS[name];
    ctx.save();
    ctx.globalAlpha *= alpha;
    const paint = art(`s3 doorwall wall ${name}`, W, H, (c) => c.drawImage(plate(W, H, (x, y) => (name === 'dusk' ? 0.08 : 0.3) + 0.3 * (1 - y / H) + 0.28 * Math.exp(-(((x - W * 0.42) / 800) ** 2) - ((y - 420) / 560) ** 2), T.wall, { grain: 0.4, seed: 91 }), 0, 0));
    ctx.drawImage(paint, 0, 0);
    ctx.restore();
  }
  function row(ctx, j, T, alpha) { // boards and the ledge under this row
    const [left, right] = [edgeX(-40) === Infinity ? -40 : edgeX(-40), Math.min(400, edgeX(W + 40))];
    const [, Y] = onWall(0, j);
    const strip = (y0, y1, colour) => { const [a, b, c, d] = [see(left, y1), see(right, y1), see(right, y0), see(left, y0)]; form(ctx, [a, b, c, d].map(([x, y]) => [x, y]), colour); };
    ctx.save();
    ctx.globalAlpha *= alpha;
    if (size > 60) { ctx.save(); ctx.globalAlpha *= 0.5 * lin(60, 200, size); for (let n = 0; n < 13; n++) { const y = Y - 0.05 + n * (GAP.y / 13); strip(y, y + 0.007, T.line); } ctx.restore(); }
    strip(Y - 0.2, Y - 0.1, rgba(T.ledge[2], 0.55));
    strip(Y - 0.1, Y - 0.045, T.ledge[0]);
    strip(Y - 0.058, Y - 0.045, T.ledge[1]);
    ctx.restore();
  }
  return {
    at, flat,
    draw(ctx, t = 0) {
      const hours = [['dusk', morning < 1 ? 1 : 0], ['morning', morning]].filter(([, alpha]) => alpha > 0);
      hours.forEach(([name, alpha]) => wall(ctx, name, alpha));
      const spread = GAP.y * size;
      const rows = [Math.floor(cy - (px[1] + 1.6 * spread) / spread / Math.min(1, cos + 0.2)) - 1, Math.ceil(cy + (H - px[1]) / spread / Math.min(1, cos + 0.2)) + 2];
      const visible = [];
      for (let j = rows[0]; j <= rows[1]; j++) {
        const [, Y] = onWall(0, j);
        const ys = [see(edgeX(0), Y)[1], see(Math.min(300, edgeX(W)), Y)[1]];
        const tall = 1.6 * see(edgeX(0) === Infinity ? 0 : edgeX(0), Y)[2];
        if (Math.min(...ys) - tall > H || Math.max(...ys) < -20 - 0.3 * size) continue;
        hours.forEach(([name, alpha]) => row(ctx, j, HOURS[name], alpha));
        for (let i = to; i >= from; i--) {
          const spot = at(i, j);
          if (spot.h < 3 || spot.x < -spot.h || spot.x > W + spot.h || spot.y < -10 || spot.y - 1.4 * spot.h > H) continue;
          visible.push([i, j, spot]);
        }
      }
      for (const [i, j, spot] of visible) {
        const wide = value(open, i, j);
        const rings = value(bell, i, j);
        const big = [120, 200, 330].find((size) => spot.h <= size) ?? 680; // the size it is painted in, one picture for all doors of the same look
        flat(ctx, i, j, 0, 0, (c) => {
          const swings = (wide * 8) % 1 > 0;
          const parts = i === 0 && j === 0 ? 8 : { 120: 1, 200: 2 }[big] ?? 4; // yours in finer steps, because it may rest half open, the far ones in fewer: every step is a picture that costs memory
          const step = Math.floor(wide * parts);
          const next = wide * parts - step; // of a tiny one the next step fades in over the last, so it moves without a jerk
          const base = c.globalAlpha;
          for (const [n, [name, alpha]] of hours.entries()) {
            if (swings && spot.h > TINY) { // painted live, so the leaf stays solid while it turns
              c.globalAlpha = base * alpha;
              const first = lin(0, 0.14, wide); // while it opens a crack the light in its windows comes on
              if (first < 1) c.drawImage(picture(i, j, big, name, 0), -BOX.left, -BOX.top, BOX.left + BOX.right, BOX.top + BOX.foot);
              c.globalAlpha *= first;
              if (c.globalAlpha === 1) door(c, 0, 0, 1, i, j, name, wide);
              else c.drawImage(wholeDoor(i, j, big, name, wide), -BOX.left, -BOX.top, BOX.left + BOX.right, BOX.top + BOX.foot);
              continue;
            }
            const steps = !swings ? [[wide * 8, 1]] : [[(step * 8) / parts, n ? 1 - next : 1], [((step + 1) * 8) / parts, next]]; // the second hour lies over the first and must not grow denser than its share
            for (const [eighth, share] of steps) {
              if (share <= 0) continue;
              c.globalAlpha = base * alpha * share;
              c.drawImage(picture(i, j, big, name, eighth), -BOX.left, -BOX.top, BOX.left + BOX.right, BOX.top + BOX.foot);
            }
          }
          if (rings > 0) {
            const [bx, by] = bellOf(i, j);
            c.globalAlpha = base * Math.min(1, rings);
            c.drawImage(shining(big), bx - SHINE, -by - SHINE, 2 * SHINE, 2 * SHINE);
          }
          c.globalAlpha = base;
        });
        if (wide > 0 && spot.h > 24) halo(ctx, spot.x, spot.y - 0.45 * spot.h, 0.85 * spot.h, '#ffd98a', 0.34 * wide, { grain: spot.h > 330 ? 0 : 0.3, flat: 1 });
      }
      if (rung) for (const [i, j, spot] of visible) {
        const since = rung(i, j);
        if (since < 0 || since > 1.5) continue;
        const [bx, by] = bellOf(i, j);
        flat(ctx, i, j, bx, by, (c, k) => {
          for (const late of [0, 0.22, 0.44]) {
            const u = (since - late) / 1.05;
            if (u <= 0 || u >= 1) continue;
            const r = 0.03 + 0.69 * (1 - (1 - u) ** 2);
            const thick = (0.07 * (1 - u) + 0.012);
            form(c, (q) => { q.arc(0, 0, r, 0, 7); q.arc(0, 0, Math.max(0, r - thick), 7, 0, true); }, rgba('#ffd67a', 0.85 * Math.min(1, u * 9) * (1 - u) ** 0.8));
            if (k > 60) form(c, (q) => { q.arc(0, 0, r, 0, 7); q.arc(0, 0, r - 0.012, 7, 0, true); }, rgba('#fff6d8', 0.9 * Math.min(1, u * 9) * (1 - u)));
          }
          if (k > 170) form(c, (q) => q.arc(0, 0, 0.9, 0, 7), null, orb(0, 0, 0.9, '#ffb45c', 0.5 * Math.min(1, since * 8) * Math.max(0, 1 - since), 1.4));
          if (k > 14) form(c, (q) => q.arc(0, 0, 0.16, 0, 7), null, orb(0, 0, 0.16, '#fff0c0', Math.min(1, since * 8) * Math.max(0, 1 - since)));
        });
      }
      if (who) for (const [i, j, spot] of visible) who(ctx, i, j, spot);
      if (sin > 0.05) { // where the wall ends in the sky
        const end = see(farthest * GAP.x, 0)[0];
        if (end < W + 620) { // two skies over each other: one colour that changes would paint new grain for every frame
          if (end < W) for (const [name, alpha] of hours) {
            const [a, b] = HOURS[name].sky;
            ctx.save();
            ctx.globalAlpha *= alpha;
            form(ctx, [[end, 0], [W, 0], [W, H], [end, H]], a, sh(end, 0, end + 460, 0, b, 1), sh(0, H, 0, px[1], b, 0.6));
            ctx.restore();
          }
          for (const [name, share] of [['dusk', 1 - morning], ['morning', morning]]) halo(ctx, end, px[1], 620, HOURS[name].sky[1], 0.75 * share, { grain: 0.25, flat: 1 });
          if (sun !== null) {
            const y = px[1] + 20 - 60 * sun;
            halo(ctx, end, y, 500, '#ffb84e', 0.62 + 0.2 * sun, { op: 'source-over', grain: 0.3 });
            ctx.save();
            ctx.beginPath();
            ctx.rect(end, 0, Math.max(0, W - end), H);
            ctx.clip();
            form(ctx, (q) => q.arc(end, y, 90, 0, 7), '#ffdf8c', orb(end, y - 8, 190, '#fff8de', 1));
            ctx.restore();
          }
        }
      }
    },
  };
}

/**
 * The plate beside your door: a brass sign with the bell on it. (x, y) = its middle, w = its width
 * text = what is engraved, null = still empty · lit 0..1 = the letters glow · press 0..1 = the button is down
 * → [x, y] the middle of the button, a fingertip goes there
 */
export const plateButton = (x, y, w) => [x, y + 0.13 * w];
export function bellPlate(ctx, x, y, w, { text = 'SUBSCRIBE', lit = 0, press = 0 } = {}) {
  const h = 0.74 * w;
  const [a, b] = [x - w / 2, y - h / 2];
  if (lit > 0) halo(ctx, x, y, 1.5 * w, '#ffc862', 0.7 * lit, { grain: 0.3, flat: 1 });
  form(ctx, (q) => q.roundRect(a + 0.03 * w, b + 0.05 * w, w, h, 0.06 * w), rgba('#050822', 0.55));
  form(ctx, (q) => q.roundRect(a, b, w, h, 0.06 * w), mixHex(P.g4, P.g3, 0.2 + 0.4 * lit), sh(a, b, a + 0.7 * w, b + 0.7 * h, mixHex(P.g2, '#ffe9a0', 0.4 * lit), 0.55), sh(a + w, b + h, a + 0.4 * w, b + 0.4 * h, P.g5 ?? '#4a3019', 0.75 - 0.5 * lit));
  form(ctx, (q) => { q.roundRect(a + 0.025 * w, b + 0.025 * w, 0.95 * w, h - 0.05 * w, 0.045 * w); q.roundRect(a + 0.034 * w, b + 0.034 * w, 0.932 * w, h - 0.068 * w, 0.04 * w); }, rgba('#6a3f1c', 0.65));
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const [px, py] = [x + sx * 0.44 * w, y + sy * 0.31 * w];
    form(ctx, (q) => q.arc(px, py, 0.017 * w, 0, 7), P.g4, sh(px - 0.02 * w, py - 0.02 * w, px, py, '#fff0c0', 0.9));
  }
  const [bx, by] = plateButton(x, y, w);
  brassBell(ctx, bx, by, 0.2 * w, { press, glow: lit });
  if (text) {
    const [size, line] = [0.168 * w, y - 0.165 * w];
    const style = { size, align: 'center', weight: 700, sp: 0.01 * w };
    if (lit > 0.3) halo(ctx, x, line - 0.05 * w, 0.52 * w, '#ffe9a8', 0.8 * lit, { grain: 0.1, flat: 0.35 });
    type(ctx, text, x + 0.005 * w, line + 0.007 * w, { ...style, color: '#3a1c0c', a: 0.75 });
    type(ctx, text, x, line, { ...style, color: mixHex('#ffe9b4', '#fffdf0', lit) });
  }
}
