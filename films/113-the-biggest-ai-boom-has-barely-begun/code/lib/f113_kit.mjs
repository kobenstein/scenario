// Film 113 "The Biggest AI Boom Has Barely Begun" · kit (on f102_kit → f103_kit → f95_kit → base_kit → f10_editorial).
// STATUS: KIT PHASE NOT DONE YET. This file holds only what film.mjs needs to run (palette, the leitbild plate, a minimal leitbild()).
// The full list of shared building blocks (who builds what, signatures, look) is in docs/MOTION.md § "The shared kit"; the kit phase
// writes them HERE before the four packages start, and freezes the file while they build (package-only parts go to lib/f113_p1.mjs … p4.mjs).
// Rules for every function in this file (REGELN §13.15): never set ctx.globalAlpha absolute, always ctx.globalAlpha *= a; nothing switches on
// with if (x > 0) at full strength (fade, build or grow it); every element has a point of origin; no Math.random / Date.now (prng only).
import fs from 'node:fs';
import { loadImage } from '@napi-rs/canvas';
import { execFileSync } from 'node:child_process';
import * as K from './f102_kit.mjs';
export * from './f102_kit.mjs';
const { W, H, rgba, clamp, lerp, prng, rad, lin, dust, GOLD } = K;

// ---------------------------------------------------------------- palette (Editorial-Nacht, REGELN §13.14; the meaning never changes)
// night indigo = the world · GOLD = openings, the free week, the six dollars, good facts · CYAN = models, machines, labs, the fast line
// AMBER = people, trust, the slow line, warm windows (the yellow coat is YOU only) · STEEL = the crowd's boats, closed openings, struck words,
// failed companies · PAPER/cream = the story card, receipts, pages, type. No red anywhere (strikes are steel), no logos, no faces.
export const WATER = { core: '#cfe2ff', lit: '#4f7fe0', base: '#24489f', shade: '#132f78', deep: '#0a1a4c' };   // measured on plate C
export const BOX = { lit: '#c9a27a', base: '#9c7650', shade: '#6a4c32', deep: '#3a2a1c' };                     // the shoebox (cardboard)
export const COAT = '#f2b632';                                                                                    // you only

// ---------------------------------------------------------------- the leitbild plate (thumbnail C without its type)
// The plate file is a 1920×1080 JPEG ($F113_PLATE). Preferred source: one image edit of the upload thumbnail that only removes the title
// ($F113_PLATE_SRC). Fallback: python3 -I tools/plate113.py (code retouch of the sky), which writes the same file. Not in the repo (an image).
export const PLATE_FILE = process.env.F113_PLATE || '/tmp/claude-0/f113/plate/c-1920.jpg';
export const PLATE_SRC = process.env.F113_PLATE_SRC || '';
let PLATE = null;
export async function loadPlate() {
  if (PLATE !== null) return PLATE; PLATE = false;
  try {
    if (!fs.existsSync(PLATE_FILE) && PLATE_SRC && fs.existsSync(PLATE_SRC)) { fs.mkdirSync(PLATE_FILE.replace(/[^/]+$/, ''), { recursive: true }); execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', PLATE_SRC, '-vf', 'scale=1920:1080:flags=lanczos', '-q:v', '2', PLATE_FILE]); }
    if (fs.existsSync(PLATE_FILE)) PLATE = await loadImage(fs.readFileSync(PLATE_FILE));
  } catch (e) { console.warn('[f113] plate not loaded:', e.message); PLATE = false; }
  if (!PLATE) console.warn('[f113] no plate file (run python3 -I tools/plate113.py): the leitbild is a dark placeholder');
  return PLATE;
}
export const hasPlate = () => !!PLATE;
// measured on plate C at 1920×1080 (from the 1280 thumbnail ×1.5): the disc, the horizon, the gold path, you in the boat, the harbor mouth, the lights
export const LEIT = {
  disc: [952, 660, 300],              // centre x, horizon y (the disc is a half disc standing on the horizon), radius
  horizon: 662, path: [[880, 662], [1030, 662], [1160, 1080], [760, 1080]],   // the gold path on the water (quad)
  you: [956, 800, 64],                // the figure in the boat (centre x, y of the coat, height)
  mouth: [412, 1358, 690],            // harbor mouth: left pier edge x, right pier edge x, water line y
  lamps: [[338, 518], [1718, 575]],   // lighthouse lamp left, pier lamp right
};
// leitbild(ctx, t, o): the plate under a slow camera {z, fx, fy, x, y}; living overlays in plate space: stars twinkle, glints on the gold
// path (o.glint 0..1), the disc breathes (o.breath), the wake behind the boat (o.wake 0..1). The kit phase adds: o.boats (the crowd slides
// into the path, 0..1, see MOTION.md), o.open (the path widens), o.rise (the disc lifts), o.title (sky type).
export function leitbild(ctx, t, o = {}) {
  const c = o.cam || {}, z = Math.max(1, c.z ?? 1), fx = c.fx ?? LEIT.disc[0], fy = c.fy ?? 640;
  ctx.save(); ctx.fillStyle = '#060a24'; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.translate(fx + (c.x ?? 0), fy + (c.y ?? 0)); ctx.scale(z, z); ctx.translate(-fx, -fy);
  if (PLATE) ctx.drawImage(PLATE, 0, 0, W, H);
  else { ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#070b2a'], [.6, '#0d1a55'], [.61, WATER.shade], [1, WATER.deep]]); ctx.fillRect(0, 0, W, H); }
  const r = prng(31); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 30; i++) { const x = r() * W, y = r() * 560, k = .5 + .5 * Math.sin(t * (1 + r() * 1.5) + i * 2.1); ctx.fillStyle = rgba('#dfe8ff', .32 * k * k); ctx.beginPath(); ctx.arc(x, y, 1.5 + r() * 1.2, 0, 7); ctx.fill(); }
  const br = o.breath ?? 1, [dx, dy, dr] = LEIT.disc;
  ctx.fillStyle = rad(ctx, dx, dy, dr * 1.5, [[0, rgba(GOLD.lit, .10 * br * (.75 + .25 * Math.sin(t * .8)))], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(dx - dr * 1.5, dy - dr * 1.5, dr * 3, dr * 3);
  const g = o.glint ?? .6, rg = prng(9);   // glints drift down the gold path toward the boat
  for (let i = 0; i < 46; i++) { const u = ((rg() + t * (.05 + rg() * .04)) % 1), y = lerp(LEIT.horizon + 6, 1070, u * u), w = lerp(10, 70, u) * (.5 + rg()), x = lerp(955, 958, rg()) + (rg() - .5) * lerp(120, 380, u) + 8 * Math.sin(t * 1.3 + i);
    ctx.fillStyle = rgba(GOLD.lit, g * .28 * Math.sin(Math.PI * u) * (.6 + .4 * Math.sin(t * 3 + i * 1.7))); ctx.fillRect(x - w / 2, y, w, 2 + u * 3); }
  ctx.restore();
  if ((o.wake ?? 0) > 0) { const [x, y] = LEIT.you, k = clamp(o.wake); ctx.save(); ctx.globalAlpha *= .55 * k; ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 2;
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + s * 30, y + 22); ctx.quadraticCurveTo(x + s * 90 * k, y + 70, x + s * 200 * k, y + 150 * k); ctx.stroke(); } ctx.restore(); }
  dust(ctx, 113, 22, dx, dy - 60, 420, 200, t, .4, GOLD.lit);
  if (o.after) o.after(ctx);
  ctx.restore();
}
