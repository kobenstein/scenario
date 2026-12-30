// S.27 and S.28: deep inside a muscle of ninety years. A grey rope lies slack, a call comes from its far end, and it runs on out of the body into the morning.
import { clamp, form, halo, mix, s2, spline, W } from '../../../../bausatz/index.mjs';
import { chance, dusk, hills, lineOf, motes, page } from './f_kit.mjs';
import { rope } from './rope.mjs';
import { body, fade, rim } from './signs.mjs';

const LANE = spline([[-260, 830], [500, 640], [1250, 560], [2050, 590], [2900, 500], [3700, 470], [4400, 430]], 46);
/** Two fibres right in front of the lens */
const NEAR = [[...spline([[900, -160], [420, 40], [60, 250], [-160, 420]], 16), [-160, -160]], [...spline([[800, 1240], [1300, 1010], [1720, 860], [2300, 780], [2900, 900], [3500, 1240]], 28)]];
export const ROPEWIDE = 400;
/** The rope in the wide picture, before the camera pans. wave = x of the shake that runs along it, null = none */
export const lane = (t, { taut, wave = null }) => LANE.map(([x, y]) => {
  const shake = wave === null ? 0 : 120 * Math.exp(-(((x - wave) / 230) ** 2)) * Math.cos((x - wave) / 120);
  return [x, y + (1 - taut) * (150 * Math.exp(-(((x - 900) / 900) ** 2)) + 10 * Math.sin(t * 1.1 + x / 400)) - shake];
});
/** pan = px the camera has gone to the right · gold(i) 0..1 per strand · taut · wave · light 0..1 = the glimmer that comes in from the far end */
export function insideMuscle(ctx, t, { pan = 0, gold, taut, wave = null, light = 0, bare = false }) {
  ctx.save();
  ctx.translate(-pan, 0);
  if (pan > 0) {
    ctx.save();
    ctx.translate(W, 0);
    page(ctx, 'muscle morning', (c) => {
      dusk(c, 1240, 560, 1250, [[0, '#6d64a8'], [0.35, '#a98ab4'], [0.62, '#f0ae98'], [0.85, '#ffdca4'], [1, '#fff6da']], { base: 0.1, flat: 0.6 });
      halo(c, 1240, 560, 520, '#fff0bc', 0.8, { grain: 0.35 });
      hills(c, [[820, 790, 800, '#b0759c', '#ffc894'], [950, 910, 890, '#8f5484', '#f8a880']], [1240, 560]);
    });
    ctx.restore();
  }
  if (pan < 2300) page(ctx, 'muscle inside', (c) => {
    dusk(c, 1720, 420, 1500, [[0, '#17133c'], [0.35, '#2a2056'], [0.62, '#4a2f66'], [0.85, '#7c4a72'], [1, '#b8747a']], { flat: 0.75, base: 0.05 });
    const seeds = chance(271, 60);
    for (let i = 0; i < 15; i++) { // other fibres, far behind
      const y = -120 + i * 92 + 30 * seeds[i];
      const line = spline([[-160, y + 190], [600, y + 60], [1300, y + 10], [2080, y - 20]], 20);
      const w = 40 + 30 * seeds[i + 20];
      lineOf(c, line, [[w, ['#2c2154', '#3a2858', '#33235c'][i % 3], 0.75], [w * 0.4, '#6a4470', 0.4], [w * 0.1, '#c98a8c', 0.35]]);
    }
  });
  if (light > 0) halo(ctx, 1980, 560, 900, '#ffcf7a', 0.75 * light, { grain: 0.4 });
  if (!bare) {
    const line = lane(t, { taut, wave });
    if (pan < 2100) for (const [i, v] of [[0, -1], [4, 1], [1, -0.52], [3, 0.5], [2, 0]]) { // the belly of the muscle: five cords that lie apart when it is slack and swell together when it pulls
      const own = line.filter(([x]) => x < 2260).map(([x, y]) => {
        const belly = Math.exp(-(((x - 900) / 640) ** 2));
        return [x, y + v * (96 + mix(96, 150, taut) * belly) + (1 - taut) * 34 * Math.sin(x / 260 + i * 2.3 + t * 0.5) * belly];
      });
      rope(ctx, own, mix(128, 176, taut), { strands: 9, turns: 4.6, gold: (k) => gold((i * 5 + Math.floor(k / 3)) % 16), taut: mix(0.55, 1, taut), count: 104, t: t + i, glow: 0.4 + 0.6 * taut });
    }
    if (pan > 0) { // outside it is one rope again, a sinew binds the cords
      ctx.save();
      ctx.beginPath();
      ctx.rect(2070, -200, 4000, 1600);
      ctx.clip();
      rope(ctx, line, ROPEWIDE, { strands: 16, turns: 7.5, gold, taut: mix(0.2, 1, taut), count: 210, t, glow: 0.4 + 0.6 * taut });
      ctx.restore();
      for (let i = 0; i < 6; i++) { const x = 2010 + i * 27; const y = line.reduce((best, one) => (Math.abs(one[0] - x) < Math.abs(best[0] - x) ? one : best))[1]; lineOf(ctx, [[x + 14, y - 214], [x - 12, y - 110], [x - 16, y + 60], [x + 8, y + 214]], [[34, '#7a4a3c'], [26, '#e8d2ae'], [8, '#fffaf0']], { curved: true }); }
    }
    if (wave !== null) { const [x, y] = line.reduce((best, one) => (Math.abs(one[0] - wave) < Math.abs(best[0] - wave) ? one : best)); halo(ctx, x, y, 420, '#ffcf6a', 0.95, { grain: 0.3 }); halo(ctx, x, y - 60, 190, '#fff4c8', 0.8, { grain: 0.2 }); } // the call
  }
  // the edge of the muscle, where the morning begins
  if (pan > 0) {
    const edge = [[1990, -160], [2520, -160], [2270, 90], [2190, 330], [2170, 560], [2210, 800], [2310, 1010], [2560, 1240], [1990, 1240]];
    ctx.save();
    ctx.beginPath(); // the rope passes through, so only above and below it
    ctx.rect(1600, -160, 1100, 548);
    ctx.rect(1600, 786, 1100, 500);
    ctx.clip();
    ctx.save(); ctx.globalAlpha *= s2(clamp(pan / 420)); form(ctx, [[1600, -160], [2000, -160], [2000, 1240], [1600, 1240]], null, fade(2010, 0, 1640, 0, '#a8687c', 1)); ctx.restore();
    body(ctx, edge, '#a8687c', fade(2400, 500, 2040, 500, '#ffb98a', 0.9), rim((c) => edge.slice(1, 8).forEach((q) => c.lineTo(...q)), '#ffe3b0', 12, 0.8, { open: true }));
    ctx.restore();
  }
  ctx.restore();
  if (pan < 2500) { // fibres right in front of the lens
    ctx.save();
    ctx.translate(-pan * 1.7, 0);
    form(ctx, NEAR[0], '#17123a', fade(700, 200, 200, -60, '#8a5078', 0.5));
    form(ctx, NEAR[1], '#17123a', fade(1200, 850, 1600, 1100, '#8a5078', 0.5));
    ctx.restore();
  }
  motes(ctx, t, { x: 100, y: 100, w: 1700, h: 860 }, 30, '#ffdca8', 1.2);
}
/** Strand i of sixteen answers between two moments: 0 grey … 1 golden */
export const answer = (t, from, to) => { const order = chance(97, 16); return (i) => s2(clamp((t - mix(from, to - 0.45, order[i])) / 0.45)); };
