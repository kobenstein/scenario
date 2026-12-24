// world/type.mjs · film 113 · big words that stand in the world: Anton capitals, lit from inside like the thumbnail. Flat sheets, mirrored in the water, hidden by masts.
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { M, lin } from '../../../../engine/index.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), require = createRequire(import.meta.url), { createCanvas, GlobalFonts } = require('@napi-rs/canvas');
GlobalFonts.registerFromPath(path.join(here, '../../../../tools/thumbnails/Anton-Regular.ttf'), 'Anton');
export const CAP = 384;                                                                  // cap height of a letter in the texture
const PX = CAP / .8594, PAD = 150;                                                         // Anton: capital height .86 em
export const width = (s, track = .012) => { const c = createCanvas(8, 8).getContext('2d'); c.font = `${PX}px Anton`; c.letterSpacing = `${track * PX}px`; return c.measureText(s).width / CAP; };
// texture with the word; soft > 0: the same word blurred, for the light around it
export function word(g, s, { soft = 0, track = .012 } = {}) { return g.tex(`w:${s}:${soft}:${track}`, () => { const m = createCanvas(8, 8).getContext('2d'); m.font = `${PX}px Anton`; m.letterSpacing = `${track * PX}px`; const w = Math.ceil(m.measureText(s).width), k = soft ? .25 : 1, c = createCanvas(Math.ceil((w + 2 * PAD) * k), Math.ceil((CAP + 2 * PAD) * k)), x = c.getContext('2d'); x.scale(k, k); x.font = m.font; x.letterSpacing = m.letterSpacing; x.fillStyle = '#fff'; if (soft) x.filter = `blur(${soft * k}px)`; x.fillText(s, PAD, PAD + CAP); c.meta = { wu: w / CAP, pu: PAD / CAP }; return c; }); }
// draws a line of type in the plane of m (x to the right, y up). h: cap height in metres, (x, y): left foot of the line, front: the glow lies before the letters (for words on a wall)
export function line(g, s, m, x, y, h, { top = '#fffbe0', low = '#ffe9a0', a = 1, glow = .5, glowCol = '#ffb02e', flags, soft = 46, stip = .55, track, front = 0 } = {}) {
  const q = (e, k) => { const p = e.pu * h, w = e.wu * h; return (G) => G.quad(M.p(m, [x - p, y + h + p, k]), M.p(m, [x + w + p, y + h + p, k]), M.p(m, [x + w + p, y - p, k]), M.p(m, [x - p, y - p, k])); }, al = Math.round(a * 40) / 40; if (al <= 0) return;
  if (glow > 0) { const e = word(g, s, { soft, track }); g.dyn({ unlit: 1, blend: 2, tex: e.id, emi: lin(glowCol).map((c) => c * glow), hot: lin(glowCol).map((c) => c * glow), alpha: al, stip: 0, haze: 0 }, q(e, front ? -.02 : .02), flags); }
  const e = word(g, s, { track }); g.dyn({ unlit: 1, blend: 1, tex: e.id, emi: top, hot: low, alpha: al, stip, haze: 0 }, q(e, 0), flags); return e.wu * h; }
