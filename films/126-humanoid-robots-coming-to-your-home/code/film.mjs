// film.mjs · film 126 "Humanoid Robots Coming to Your Home in 2027" (The Good Takeoff) · puts the scene files on the film's clock.
// Each section is one file in scenes/ (h.mjs = hook, s1a.mjs, s1b.mjs, …) that exports default (T) => shots; a shot = { id, a, b, draw, out }.
// A section that does not exist yet simply stays a plain dark frame, so everybody can build and render beside each other.
//   node render.mjs --snap 1,3.6,12 --dir /home/user/f126/bau/x --scale .5        stills
//   node render.mjs --out x.mp4 --from 0 --to 57.4 [--scale .5]                   moving
// Motion blur: BLUR=0 render a half-size preview, then tools/blur.py preview.mp4 SECTION FROM_S writes data/blur/SECTION.json (exposures per frame, fast moments only).
import fs from 'node:fs';
import { Film, timing } from './engine.mjs';
const HERE = new URL('.', import.meta.url);
export const SECTIONS = (process.env.SECS || 'h,s1a,s1b,s2,s3a,s3b,s4a,s4b,s5,ces,clips').split(',');
export async function build({ scale = 1 } = {}) {
  const T = timing(process.env.TIMING || new URL('./audio/timing.json', HERE)), shots = [];
  for (const id of SECTIONS) { const f = new URL(`./scenes/${id}.mjs`, HERE); if (!fs.existsSync(f)) continue; const m = await import(f.href); for (const s of await m.default(T)) shots.push({ ...s, sec: id }); }
  const film = new Film(shots, T.duration, { scale }); film.T = T;
  if (process.env.BLUR !== '0') { film.blur = new Map(); for (const id of SECTIONS) { const f = new URL(`./data/blur/${id}.json`, HERE); if (fs.existsSync(f)) for (const [k, n] of Object.entries(JSON.parse(fs.readFileSync(f, 'utf8')))) film.blur.set(+k, n); } }   // fast moments only, see tools/blur.py
  return film;
}
