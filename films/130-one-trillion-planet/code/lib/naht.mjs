// Die Zeichnungen an den Nähten zwischen zwei Stationen, genau nach der Tabelle „Nähte“ in docs/MOTION.md. Wer sie benutzt, ändert sie nicht.
import {
  art, form, halo, lin, memo, osc, P, plate, rgba, sh, type, W, H,
} from '../../../../bausatz/index.mjs';
import { tropfen } from './zeichen.mjs';

/** Die drei Umschläge: Mitten auf dem Bild und ihre Größe. Der goldene Tropfen sitzt als Siegel genau in der Mitte. */
export const UMSCHLAG = { x: [400, 960, 1520], y: 470, w: 470, h: 306, siegel: 46 };

const grund = () => memo('umschlaege grund', () => plate(W + 200, H + 200, (x, y) => {
  const d = Math.hypot((x - 1060) / 1150, (y - 560) / 620);
  return 0.16 + 0.5 * Math.exp(-((d * 1.25) ** 2));
}, [[0, '#050820'], [0.2, '#0b1030'], [0.55, '#1a2258'], [1, '#3a3d86']], { grain: 0.24, seed: 31 }));

const papier = () => art('umschlag', UMSCHLAG.w + 40, UMSCHLAG.h + 40, (c) => {
  const { w, h } = UMSCHLAG;
  c.translate(20, 20);
  const [mx, my] = [w / 2, h / 2];
  form(c, (q) => q.roundRect(0, 0, w, h, 10), '#cbbd9c', sh(mx, my, 0, 0, P.paper, 0.6));
  form(c, [[0, 6], [mx - 8, my + 26], [0, h - 6]], P.paper, sh(0, h, mx, my, '#a08f78', 0.7)); // Seitenklappen
  form(c, [[w, 6], [mx + 8, my + 26], [w, h - 6]], P.paper, sh(w, h, mx - 30, my, '#8f7f72', 0.85));
  form(c, [[8, h], [mx - 18, my + 6], [mx + 18, my + 6], [w - 8, h]], '#eadfc4', sh(mx, h, mx, my, '#b5a386', 0.75)); // untere Klappe
  form(c, [[2, 8], [w - 2, 8], [mx + 26, my + 24], [mx - 26, my + 24]], rgba('#5a4a48', 0.5)); // Schatten der oberen Klappe
  form(c, [[4, 0], [w - 4, 0], [mx + 22, my + 10], [mx, my + 24], [mx - 22, my + 10]], '#f6eed8', sh(mx, my + 30, mx, 0, '#cdbb98', 0.62), sh(0, 0, 150, 60, '#fffaf0', 0.7));
}, 1);

/** Ein Umschlag von hinten, x, y = seine Mitte (dort sitzt das Siegel), dreh in rad, siegel: false lässt den Tropfen weg */
export function umschlag(ctx, x, y, { dreh = 0, groesse = 1, siegel = true, schein = 1, zeile = 1 } = {}) {
  const { w, h } = UMSCHLAG;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(dreh);
  ctx.scale(groesse, groesse);
  form(ctx, (q) => q.roundRect(-w / 2 + 26, -h / 2 + 34, w, h, 14), rgba('#03051a', 0.5));
  ctx.drawImage(papier(), -w / 2 - 20, -h / 2 - 20, w + 40, h + 40);
  type(ctx, 'YOUR JOB:', 0, h / 2 - 34, { size: 46, align: 'center', color: '#4a3a4a', a: zeile });
  ctx.restore();
  if (siegel) {
    form(ctx, (q) => q.ellipse(x + 4, y + 6, 27 * groesse, 29 * groesse, 0, 0, 7), rgba('#6b4a2a', 0.42));
    tropfen(ctx, x, y, UMSCHLAG.siegel * groesse, { schein: 0.4 * schein });
  }
}

/**
 * umschlaege(ctx, t): das erste Bild von Station 1. Drei gleiche Umschläge vor der dunklen Wand, der goldene Tropfen aus dem Hook ist das Siegel des mittleren (x 960, y 470).
 * da(i) 0..1 = wie weit Umschlag i schon da ist: die beiden äußeren schieben sich hinter dem mittleren hervor. siegel: false, wenn ein Übergang den mittleren Tropfen selbst zeichnet
 */
export function umschlaege(ctx, t, { da = () => 1, siegel = true, zeile = 1 } = {}) {
  ctx.drawImage(grund(), -100, -100);
  halo(ctx, 960, 480, 900, '#4a55b0', 0.3);
  for (const i of [0, 2, 1]) {
    const u = da(i);
    if (u <= 0) continue;
    const x = 960 + (UMSCHLAG.x[i] - 960) * u;
    umschlag(ctx, x, UMSCHLAG.y, { dreh: (i - 1) * 0.012 * u, siegel: i !== 1 || siegel, schein: 0.85 + osc(t, 0.1, i), zeile: zeile * lin(0.4, 0.9, u) });
  }
}
