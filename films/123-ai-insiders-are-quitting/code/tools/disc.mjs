// Findet Unstetigkeiten: halbiert ein Bildintervall solange, bis es 0,07 ms kurz ist; was dann noch an Unterschied bleibt, ist ein Sprung in einem Bild.
// Aufruf im Projektordner (nur lesend): node /tmp/f123/kritik-hook2/tools/disc.mjs VON BIS SCHRITT REST OUT
const { build } = await import('/home/user/scenario/films/123-ai-insiders-are-quitting/code/film.mjs');
import fs from 'node:fs';
const [von, bis, step, rest, out] = process.argv.slice(2); const film = await build();
const B = 24, NX = 80, NY = 45, W = 1920;
const F = async (t) => { if (film.prepare) await film.prepare(t); const d = film.frame(t).data(), r = new Float32Array(NX * NY * 3);
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { let a = 0, b = 0, c = 0, n = 0; for (let y = 1; y < B; y += 3) { let p = ((j * B + y) * W + i * B + 1) * 4; for (let x = 1; x < B; x += 3, p += 12) { a += d[p]; b += d[p + 1]; c += d[p + 2]; n++; } } const k = (j * NX + i) * 3; r[k] = a / n; r[k + 1] = b / n; r[k + 2] = c / n; } return r; };
const M = (a, b) => { let s = 0, n = 0, x0 = 99, y0 = 99, x1 = -1, y1 = -1, mx = 0; for (let k = 0; k < NX * NY; k++) { const q = Math.max(Math.abs(a[k * 3] - b[k * 3]), Math.abs(a[k * 3 + 1] - b[k * 3 + 1]), Math.abs(a[k * 3 + 2] - b[k * 3 + 2])); if (q > 4) { s += q - 4; n++; const i = k % NX, j = (k / NX) | 0; x0 = Math.min(x0, i); x1 = Math.max(x1, i); y0 = Math.min(y0, j); y1 = Math.max(y1, j); mx = Math.max(mx, q); } } return { s, n, box: [x0 * B, y0 * B, (x1 + 1) * B, (y1 + 1) * B], mx }; };
const L = fs.createWriteStream(out); const t00 = Date.now(); let cnt = 0; let prevB = null, prevN = -1;
for (let f = Number(von); f < Number(bis); f++) { if (f % Number(step) !== Number(rest)) continue; let a = f / 30, b = (f + 1) / 30, A = await F(a), Bb = await F(b), m = M(A, Bb); const m0 = m; cnt += 2;
  for (let l = 0; l < 9 && m.n >= 2; l++) { const c = (a + b) / 2, C = await F(c); cnt++; const ml = M(A, C), mr = M(C, Bb); if (ml.s >= mr.s) { b = c; Bb = C; m = ml; } else { a = c; A = C; m = mr; } }
  if (m.n >= 2) L.write(JSON.stringify({ f, bild: +((f + 1) / 30).toFixed(3), T: +((a + b) / 2).toFixed(4), n: m.n, mx: Math.round(m.mx), s: Math.round(m.s), box: m.box, s0: Math.round(m0.s) }) + '\n');
  if (global.gc && f % 30 === 0) global.gc(); }
L.end(); console.log('fertig', rest, cnt, 'Bilder', ((Date.now() - t00) / cnt).toFixed(0), 'ms/Bild');
