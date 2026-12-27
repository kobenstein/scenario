// Boards beside the runway, as they tell pilots where they are: a dark box on two legs whose face lights up.
import { clamp, form, halo, mixHex, scaled, sh, type } from '../../../../bausatz/index.mjs';

/**
 * at = [x, z] of its foot · lines = [small line, large line], there = [0..1, 0..1] for both · lit 0..1 = its light · up 0..1 = folded up from the ground · tone = [lamp, glow] as on the runway · wide, high in metres
 */
export function board(ctx, see, [x, z], { lines, there = [1, 1], lit = 1, tone, up = 1, wide = 7.4, high = 2.7, foot = 2.35 }) {
  const [px, py, k, deep] = see([x, 0, z]);
  if (deep < 2 || up <= 0) return;
  const [w, h, leg] = [wide * 100, high * 100, foot * 100]; // in centimetres
  const share = Math.round(clamp(lit) * 10) / 10;
  if (share > 0) halo(ctx, px, py, wide * 1.5 * k, tone[1], 0.7 * share, { flat: 0.22, grain: 0.25 });
  scaled(ctx, px, py, k / 100, (c) => {
    if (up < 1) c.scale(1, up);
    for (const side of [-1, 1]) {
      form(c, (q) => q.rect(side * w * 0.32 - 9, -leg - 10, 18, leg + 12), '#2a2f80');
      form(c, (q) => q.ellipse(side * w * 0.32, 2, 30, 8, 0, 0, 7), '#2a2f80');
    }
    const body = (q) => q.roundRect(-w / 2, -leg - h, w, h, 16);
    form(c, (q) => q.roundRect(-w / 2 + 12, -leg - h - 14, w - 24, 34, 12), '#8a92e2'); // upper side of the box, sky light on it
    form(c, body, '#3b41a4', sh(0, -leg, 0, -leg - h * 0.6, '#1a1f62', 0.9));
    const face = (q) => q.roundRect(-w / 2 + 16, -leg - h + 16, w - 32, h - 32, 8);
    form(c, face, mixHex('#1c2168', tone[0], share), share > 0 && sh(0, -leg, 0, -leg - h * 0.5, tone[1], 0.75 * share), share < 0.5 && sh(-w / 2, -leg - h, 0, -leg - h * 0.4, '#3a41a2', 0.6));
    const ink = mixHex('#8d95e6', '#10154c', share);
    type(c, lines[0], 0, -leg - h + 96, { size: 62, font: 'sans', weight: 700, sp: 0.06, color: ink, align: 'center', a: there[0] });
    type(c, lines[1], 0, -leg - 44, { size: 142, font: 'sans', weight: 800, sp: 0.01, color: ink, align: 'center', a: there[1] });
  });
}
