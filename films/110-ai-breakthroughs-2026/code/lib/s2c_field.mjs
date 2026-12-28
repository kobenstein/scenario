// 2.65: the field of files on a grey day. In front a folder with the name KYRA, its tab flips over: UNKNOWN. Then hundreds flip, row behind row, like reed in the wind.
import { art, at, form, halo, lin, mix, osc, q4, s2, sh, stage } from '../../../../bausatz/index.mjs';
import { field, folder, GRID, heaven } from './files.mjs';
import { corridorOf, windowAt } from './s2c_corridor.mjs';
import { blade, dusk, graded, sheet, swelling, through, way } from './s2c_parts.mjs';

const NAMES = ['LEO', 'MAYA', 'JONAS', 'AMIRA', 'TOM', 'NOOR', 'IVY', 'OMAR', 'RUTH', 'ELI'];
const OURS = { x: 660, y: 1236, w: 1010 };
/** Her tab on the screen: middle and width */
export const kyrasTab = () => { const k = OURS.w / GRID.wide; return [OURS.x + 0.02 * k, OURS.y - (GRID.back + GRID.tab[1] / 2) * k, GRID.tab[0] * k]; };

const view = (t, s) => { const u = q4(lin(s.a - 0.6, s.b + 0.4, t)); return stage({ x: mix(0.5, 0.86, u), h: mix(1.75, 2.7, u), d: 3.1, yh: mix(300, 236, u) }); };
/** When the wind reaches a folder */
const windAt = (column, row, s) => s.w('hundreds') - 0.35 + 1.55 * (Math.max(0, row * GRID.away) / 74) ** 0.62 + 0.035 * ((((column * 7 + row * 3) % 5) + 5) % 5);

/** Reed in front of us, dark and out of focus */
const reed = () => art('2c field reed', 620, 560, (c) => {
  for (const [x, long, bend, wide] of [[60, 420, -70, 9], [130, 520, -30, 11], [210, 380, 40, 9], [290, 500, 80, 12], [370, 440, 20, 9], [450, 540, 120, 11], [540, 400, 90, 9]]) blade(c, x, 560, long, bend, wide, '#2a2834');
  for (const [x, y, r] of [[36, 146, 0.3], [102, 46, 0.1], [370, 68, 0.28], [566, 30, 0.35]]) form(c, (q) => q.ellipse(x, y, 13, 46, r, 0, 7), '#3b3340', sh(x + 14, y - 40, x - 6, y, '#d8c6b8', 0.7));
});

/** bare = without what stands in front · gone = her folder without its tab */
const HOUR = { x: 1240, y: 330, r: 1350, near: '#e2dfdc', far: '#5a5a78' }; // the light of a day that does not get bright
export const greyField = graded(manyNames, HOUR);
function manyNames(ctx, t, s, { bare = false, gone = false } = {}) {
  const S = view(t, s);
  heaven(ctx, S.yh, 'day', 1290);
  halo(ctx, 1290, S.yh - 30, 640, '#fff6e2', 0.6);
  const turned = (column, row) => lin(windAt(column, row, s), windAt(column, row, s) + 0.36, t);
  field(ctx, S, t, {
    mood: 'day', lamp: 1290, shade: 0.75,
    each: (column, row) => ({ text: NAMES[(((column * 3 + row * 7) % 10) + 10) % 10], after: 'UNKNOWN', flip: turned(column, row) }),
    rise: (column, row) => { const u = turned(column, row); return 1 - 0.13 * Math.sin(Math.PI * u) * (u < 1 ? 1 : 0); },
  });
  if (bare) return;
  halo(ctx, OURS.x, 1010, 820, '#2f2c3a', 0.55, { op: 'source-over', flat: 0.4 });
  const flip = at(t, s.w('unknown') - 0.32, 0.42, s2);
  folder(ctx, OURS.x, OURS.y + 5 * osc(t, 1), OURS.w, { mood: 'day', text: 'KYRA', after: 'UNKNOWN', flip: gone ? 0.5 : flip, eye: 0.98 });
  ctx.save();
  ctx.transform(1, 0, 0.05 * Math.sin(t * 1.4) + 0.1 * Math.sin(Math.PI * lin(s.w('hundreds') - 0.6, s.w('hundreds') + 0.7, t)), 1, 0, 0);
  ctx.drawImage(reed(), 1330, 590);
  ctx.restore();
}

/** 2.64 → 2.65: we walk on into the window at the end of the corridor. Its light is the grey sky, and where she was a folder with her name comes up */
export const windowToField = way(0.6, 1.2, (ctx, u, { before, t, s, next }) => {
  before(ctx);
  const open = q4(lin(0, 0.72, u));
  const picture = sheet(0, (c) => greyField(c, t, next, { bare: true }));
  through(ctx, swelling(windowAt(t, s), open), picture, s2(lin(0, 0.16, u)));
  const up = q4(lin(0.3, 0.95, u));
  if (u < 0.86) corridorOf(ctx, t, s, { alone: true });
  if (u < 0.3) return;
  // the folder in front rises before her: the lower part of the new picture, pushed down
  const alone = sheet(1, (c) => folder(c, OURS.x, OURS.y + 900 * (1 - up), OURS.w, { mood: 'day', text: 'KYRA', after: 'UNKNOWN', eye: 0.98 }));
  ctx.drawImage(sheet(2, (c) => { c.drawImage(alone, 0, 0); dusk(c, { ...HOUR, cut: alone }); }), 0, 0);
});
