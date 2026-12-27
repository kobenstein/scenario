// Place four, rows 3.45 and 3.46: a Sunday afternoon some time ago. The family on the sofa in front of the garden (s3_garden.mjs), and inside Mary a whole sentence that nobody sees.
// Then the camera sinks to the coffee table behind them: a lump of coal, a slip of paper, a dark sheet of film. Nobody looks at them.
import {
  art, clamp, form, H, halo, kf, lin, memo, mix, prng, s2, sh, type, W,
} from '../../../../bausatz/index.mjs';
import { crumbs, lump, lumpFoot } from './coal.mjs';
import { AMBER } from './look.mjs';
import { family, leafInGarden, theLeaf } from './s3_garden.mjs';
import { leafPose, sceneLanterns } from './s3_lantern.mjs';
import { heardFrom } from './s3_mary.mjs';
import * as my from './s3_parts.mjs';
import { sheet as filmSheet } from './scan.mjs';

const when = (s) => memo('moments of the sofa', () => {
  const { w } = heardFrom(s, '3.45');
  return { a: s.r('3.45'), sentence: w('A sentence'), inside: w('inside her'), whole: w('whole time'), people: w('people'), love: w('love her'), next: w('right next'), b: s.r('3.46'), three: w('The last'), close: w('just as close'), end: s.T.MR(6) };
});

// ── the coffee table, in the coordinates of its own picture (0 … 1080), far edge at y = 118 ──
const COAL = { x: 700, y: 560, w: 360, roll: 0.5 };
/** A cup from above at a slant, its foot at (x, y), r = half its width. The tea in it is dark */
function cup(c, x, y, r, tone = '#e9d3a8') {
  c.save();
  c.translate(x, y);
  c.scale(r / 100, r / 100);
  form(c, (q) => q.ellipse(0, 6, 158, 66, 0, 0, 7), '#d2b27c', sh(-170, -20, 20, 20, '#fff1cc', 0.9), sh(170, 60, 40, 20, '#6b431f', 0.6));
  c.lineWidth = 22;
  c.strokeStyle = '#b98f58';
  c.beginPath();
  c.ellipse(116, -78, 44, 36, 0.3, -1.9, 1.9);
  c.stroke();
  form(c, (q) => {
    q.moveTo(-100, -140);
    q.bezierCurveTo(-98, -50, -70, 6, 0, 8);
    q.bezierCurveTo(70, 6, 98, -50, 100, -140);
    q.closePath();
  }, tone, sh(-120, -60, 10, -50, '#fffaf0', 0.95), sh(120, -60, -10, -40, '#8a5a2c', 0.7));
  form(c, (q) => q.ellipse(0, -140, 100, 40, 0, 0, 7), '#fff3d6', sh(-60, -180, 40, -120, '#b98f58', 0.5));
  form(c, (q) => q.ellipse(0, -134, 88, 32, 0, 0, 7), '#5a2c12', sh(90, -150, -30, -130, '#d98a3c', 0.7));
  c.restore();
}
/** A long shadow on the table: the sun stands low on the left */
const longShadow = (c, x, y, half, long) => {
  const fall = c.createLinearGradient(x, 0, x + long, 0);
  fall.addColorStop(0, 'rgba(44,20,8,.78)');
  fall.addColorStop(1, 'rgba(44,20,8,0)');
  c.fillStyle = fall;
  c.beginPath();
  c.moveTo(x, y - half * 0.5);
  c.lineTo(x + long, y - half * 0.35 + 0.1 * long);
  c.lineTo(x + long, y + half * 0.75 + 0.1 * long);
  c.lineTo(x, y + half * 0.5);
  c.closePath();
  c.fill();
};
const table = () => art('the coffee table', W + 240, 1240, (c) => {
  c.translate(120, 0);
  // knees and carpet behind it, in the shade
  form(c, my.box(-120, 0, W + 240, 200), '#3a2012', sh(0, 0, 0, 170, '#1c0e08', 0.8));
  const [far, near] = [118, 1240];
  const top = [[250, far], [1690, far], [2320, near], [-420, near]];
  form(c, top, '#96602c', sh(-300, 300, 1100, 700, '#f3bd6c', 0.8), sh(2100, 1100, 1000, 500, '#4a2611', 0.7));
  c.save();
  c.beginPath();
  for (const [i, p] of top.entries()) c[i ? 'lineTo' : 'moveTo'](...p);
  c.clip();
  const random = prng(346);
  const at = (u, v) => [mix(mix(250, -420, v), mix(1690, 2320, v), u), mix(far, near, v)];
  c.strokeStyle = 'rgba(70,34,12,.35)';
  for (let i = 0; i < 46; i++) { // the grain of the wood runs to the vanishing point
    const [a, b, d] = [random(), random(), random()];
    c.lineWidth = 1.5 + 3 * d;
    c.beginPath();
    c.moveTo(...at(a, b * 0.6));
    c.quadraticCurveTo(...at(a + 0.012 * (d - 0.5), b * 0.6 + 0.2), ...at(a, b * 0.6 + 0.4));
    c.stroke();
  }
  for (const u of [0.25, 0.5, 0.75]) form(c, [at(u - 0.001, 0), at(u + 0.001, 0), at(u + 0.001, 1), at(u - 0.001, 1)], '#5a3014');
  // the window lies on it: two bright fields with the bar between them
  c.globalCompositeOperation = 'screen';
  for (const [u0, u1] of [[0.1, 0.36], [0.4, 0.66]]) form(c, [at(u0, 0), at(u1, 0), at(u1 + 0.2, 1), at(u0 + 0.2, 1)], 'rgba(255,190,96,.34)');
  c.globalCompositeOperation = 'source-over';
  c.restore();
  form(c, [[250, far], [1690, far], [1696, far + 10], [246, far + 10]], '#ffe0a0');
  // ── what stands on it ──
  longShadow(c, 1170, 300, 110, 700);
  cup(c, 1080, 300, 82, '#d9b27a');
  longShadow(c, 390, 330, 110, 620);
  cup(c, 300, 330, 86);
  // the slip of paper with the numbers
  c.save();
  c.translate(1260, 520);
  c.transform(1, 0.1, -0.36, 0.7, 0, 0);
  form(c, my.box(-186, -118, 400, 260), 'rgba(44,20,8,.5)');
  form(c, [[-200, -130], [196, -134], [204, 126], [-196, 130]], '#fff0cc', sh(260, 200, 0, 0, '#d79f5c', 0.7));
  c.strokeStyle = 'rgba(120,90,140,.28)';
  c.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    c.beginPath();
    c.moveTo(-196, -70 + i * 54);
    c.lineTo(200, -74 + i * 54);
    c.stroke();
  }
  type(c, '2  3  5  7  11', 0, 34, { size: 92, font: 'italic', align: 'center', color: '#2c2350' });
  c.restore();
  // the dark film with the oval
  c.save();
  c.translate(1560, 800);
  c.transform(1, 0.06, -0.42, 0.62, 0, 0);
  form(c, my.box(-226, -166, 480, 372), 'rgba(44,20,8,.55)');
  c.rotate(-0.12);
  filmSheet(c, 0, 0, 380, { lit: 0.8 });
  form(c, [[-226, -186], [-120, -186], [40, 186], [-90, 186]], 'rgba(255,220,160,.13)');
  c.restore();
}, 1);
function coalOnTable(ctx) {
  const { x, y, w, roll } = COAL;
  const ground = y + lumpFoot(w, { roll });
  longShadow(ctx, x + 90, ground - 34, 120, 520);
  my.contact(ctx, x + 14, ground - 8, 0.6 * w, '#1c0c06', 0.85, 0.2);
  crumbs(ctx, x + 10, ground + 6, 190, { count: 16, size: 6, colour: '#ffcf8a' });
  lump(ctx, x, y, w, { roll, light: -2.75, colour: AMBER.light, power: 0.95, back: '#7a4a2a' });
}
function coffeeTable(ctx, t) {
  ctx.drawImage(table(), -120, 0, W + 240, 1240);
  for (const [x, y, k] of [[300, 210, 1], [1080, 186, 0.9]]) { // steam
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i < 2; i++) {
      ctx.strokeStyle = 'rgba(255,240,214,.16)';
      ctx.lineWidth = (15 - 5 * i) * k;
      ctx.beginPath();
      for (let v = 0; v <= 1.01; v += 0.1) ctx[v ? 'lineTo' : 'moveTo'](x - 14 + 28 * i + (6 + 18 * v) * Math.sin(v * 5 - t * 1.5 + 2 * i), y - 150 * v * k);
      ctx.stroke();
    }
    ctx.restore();
  }
  coalOnTable(ctx);
}
/** Huge in front, out of focus: the shoulder of a cup. It slides out of the picture as the camera comes down */
const nearCup = () => art('the cup in front', 900, 700, (c) => {
  c.translate(420, 480);
  cup(c, 0, 0, 250, '#c89a60');
}, 0.5);

const TABLE_AT = 1130; // where the picture of the table begins below the picture of the family
const cameraAt = (t, m) => ({
  zoom: kf(t, [[m.a - 0.8, 1.5], [m.inside + 0.1, 1.1, s2], [m.next - 0.2, 1.02], [m.b - 0.1, 1.08, s2], [m.b + 0.75, 1, s2]]),
  x: kf(t, [[m.a - 0.8, 900], [m.inside + 0.1, 940, s2], [m.next - 0.2, 960], [m.b - 0.1, 970, s2], [m.b + 0.75, 960, s2]]),
  y: kf(t, [[m.a - 0.8, 430], [m.inside + 0.1, 478, s2], [m.next - 0.2, 490], [m.b - 0.1, 510, s2], [m.b + 0.95, TABLE_AT + 540, s2]]),
});
/** Where a point of the wide picture stands on screen */
const middleOf = ({ zoom, x, y }) => [clamp(x, W / 2 / zoom - 40, W + 40 - W / 2 / zoom), Math.max(y, H / 2 / zoom - 112)];
export function sceneSofa(ctx, t, s, falls = true) {
  const m = when(s);
  const cam = cameraAt(t, m);
  const { zoom, y } = cam;
  const high = H / 2 / zoom;
  const [mx, my1] = middleOf(cam);
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.scale(zoom, zoom);
  ctx.translate(-mx, -my1);
  if (y - high < TABLE_AT + 120) family(ctx, t, m, falls !== false);
  if (y + high > TABLE_AT - 10) {
    const shade = ctx.createLinearGradient(0, TABLE_AT - 260, 0, TABLE_AT + 10); // under the edge of the sofa it gets dark
    shade.addColorStop(0, 'rgba(28,14,8,0)');
    shade.addColorStop(1, 'rgba(28,14,8,1)');
    ctx.fillStyle = shade;
    ctx.fillRect(-200, TABLE_AT - 260, W + 400, 272);
    ctx.save();
    ctx.translate(0, TABLE_AT);
    coffeeTable(ctx, t);
    ctx.restore();
  }
  ctx.restore();
  const down = lin(m.b - 0.1, m.b + 0.95, t);
  if (down > 0 && down < 1) ctx.drawImage(nearCup(), -400, mix(H + 60, -900, s2(down)), 1100, 856);
  halo(ctx, 80, 60, 1300, AMBER.light, 0.16 + 0.012 * Math.sin(t * 1.1), { grain: 0.5 });
}

// ── 3.44 → 3.45 ──
/**
 * The leaf rises from her palm towards us until it fills the picture. Then it falls away from us again, and it is a leaf in the garden of that Sunday, on its way down into the book.
 * The leaf stays a leaf all the way: both pictures draw without it, and it is drawn once on top.
 */
const FILLS = 7200;
export const leafToGarden = (next) => ({
  k: 'fn',
  lead: 0.52,
  dur: 1.1,
  fn(ctx, u, before, after, t, s) {
    const m = when(next);
    const TURN = 0.46;
    const near = lin(0, TURN, u);
    const back = lin(TURN, 1, u);
    const spin = -2.1;
    let place;
    if (u < TURN) {
      sceneLanterns(ctx, t, s, false);
      const [x, y, wide, turn, flat] = leafPose(t, s);
      const go = s2(near);
      place = [mix(x, W / 2, go), mix(y, H / 2 - 120, go), Math.exp(mix(Math.log(wide), Math.log(FILLS), near ** 1.7)), mix(turn, spin, go), 1, mix(flat, 1, s2(lin(0, 0.5, near)))];
    } else {
      sceneSofa(ctx, t, next, false);
      const cam = cameraAt(t, m);
      const [mx, my1] = middleOf(cam);
      const [x, y, wide, turn, narrow] = leafInGarden(t, m);
      const go = s2(back);
      place = [mix(W / 2, W / 2 + (x - mx) * cam.zoom, go), mix(H / 2 - 120, H / 2 + (y - my1) * cam.zoom, go), Math.exp(mix(Math.log(FILLS), Math.log(wide * cam.zoom), 1 - (1 - back) ** 2)), mix(spin, turn, go), mix(1, narrow, go), 1];
    }
    const [x, y, wide, turn, narrow, flat] = place;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, flat);
    theLeaf(ctx, [0, 0, wide, turn, narrow]);
    ctx.restore();
  },
});

export const sofaShots = () => [{ id: '3.45', draw: sceneSofa }]; // 3.46 goes on in the same picture, then comes the break
