// Every shot's draw must leave the canvas state stack balanced (an unmatched save() leaks its transform into the carriers).
// node tools/balance_check.mjs  → prints shots whose draw ends with save depth ≠ 0 at any of 7 sample times.
import { createCanvas } from '@napi-rs/canvas';
const { build } = await import('../film.mjs');
const f = await build(); const c = createCanvas(480, 270), ctx = c.getContext('2d'); let depth = 0;
const sv = ctx.save.bind(ctx), rs = ctx.restore.bind(ctx); ctx.save = () => { depth++; sv(); }; ctx.restore = () => { depth--; rs(); };
let bad = 0;
for (const s of f.list) for (let k = 0; k <= 6; k++) { const t = s.a + (s.b - s.a) * k / 6 - (k === 6 ? .01 : 0); depth = 0; sv(); try { s.draw(ctx, t, s.h); } catch (e) { console.log(s.id, t.toFixed(2), 'THROWS', e.message); bad++; } if (depth) { console.log(s.id, t.toFixed(2), 'save depth', depth); bad++; while (depth > 0) { rs(); depth--; } } rs(); }
console.log(bad ? `${bad} problems` : 'all shots balanced');
