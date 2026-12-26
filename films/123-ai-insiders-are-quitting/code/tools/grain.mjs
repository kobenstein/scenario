// tools/grain.mjs · how large is the grain of everything that is painted once and used many times? Writes data/grain.json, read by memo() in lib/f123_kit.mjs. Run it again when scenes have changed.
//   GRAIN_LOG=1 node --expose-gc tools/grain.mjs FROM TO STEP OUT.json     goes through a stretch of the film as one run and notes for every key the size at its first painting and the second of it
//   node tools/grain.mjs --join A.json B.json …                            several stretches together: the earliest painting counts
import { readFileSync, writeFileSync } from 'node:fs';

const SAME_EVERYWHERE = /^(ramp|rad|smooth|px|scr|lay|flat)/;   // made without grain on the sheet, or painted anew every time
const [first, ...rest] = process.argv.slice(2);

if (first === '--join') {
  const earliest = {};
  for (const file of rest) for (const [key, [size, t]] of Object.entries(JSON.parse(readFileSync(file, 'utf8')))) if (!(t >= earliest[key]?.[1])) earliest[key] = [size, t];
  const table = Object.fromEntries(Object.entries(earliest).filter(([key]) => !SAME_EVERYWHERE.test(key)).map(([key, [size]]) => [key, Number(size.toPrecision(4))]).sort(([a], [b]) => (a < b ? -1 : 1)));
  writeFileSync(new URL('../data/grain.json', import.meta.url), `${JSON.stringify(table, null, 0).replace(/,"/g, ',\n"')}\n`);
  console.log(`${Object.keys(table).length} keys in data/grain.json`);
} else {
  if (!process.env.GRAIN_LOG) throw new Error('grain: start it with GRAIN_LOG=1, otherwise the old table is measured');
  const [from, to, step] = [first, ...rest].map(Number), { build } = await import('../film.mjs'), { firstSizes } = await import('../lib/f123_kit.mjs');
  const film = await build(), found = {};
  let known = 0, frames = 0;
  const note = (t) => { for (const [key, size] of [...firstSizes].slice(known)) found[key] = [size, t]; known = firstSizes.size; };
  note(-1);   // painted while the scenes were loaded, always at the same size
  for (let t = from; t < Math.min(to, film.duration); t += step) {
    await film.prepare(t);
    film.frame(t).data();
    note(Number(t.toFixed(3)));
    if (++frames % 20 === 0) globalThis.gc?.();
  }
  writeFileSync(rest[2], JSON.stringify(found));
  console.log(`${from} … ${to} s: ${known} keys`);
}
process.exit(0);
