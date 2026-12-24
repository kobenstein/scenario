// Film 111 · HUD over the master timeline: the year tag 2027 top left (after the year roll H.04/H.05 until S.25; hidden in clips and END)
// and the small source tags (TAGS: [fromRow, toRow, text]); builders of each package append their sources (P1/P2/P3 own their rows).
import * as K from '../lib/f111_kit.mjs';
export const TAGS = [
  // ['3.35', '3.38', 'SOURCE · GOLDMAN SACHS'],
];
export function drawHud(ctx, t, T, R) {
  const inClip = K.VIDEO.concat(K.AUDIO_ONLY).reduce((m, id) => { const c = T.clip(id); return c ? Math.max(m, K.span(t, c.start - .8, c.start - .4) * (1 - K.span(t, c.end + .4, c.end + .8))) : m; }, 0);   // P1 fix: fade, no switch (§13.15)
  const end = R.END ?? T.duration - 15;
  const a = K.span(t, (R['H.06'] ?? 19) , (R['H.06'] ?? 19) + .8) * (1 - K.span(t, end - 1.5, end - .5)) * (1 - inClip);
  if (a > 0) { ctx.save(); ctx.globalAlpha *= a * .8; K.T(ctx, '2027', 110, 96, { size: 34, serif: true, col: K.P.cream }); K.label(ctx, 'NEXT YEAR', 112, 124, 1, { size: 14, col: K.INK.sub }); ctx.restore(); }
  for (const [f, to, s] of TAGS) if (R[f] != null && t >= R[f] && t < (T.row(to)?.end ?? R[to] + 2) + .5) K.source(ctx, s, K.span(t, R[f], R[f] + .6));
}
