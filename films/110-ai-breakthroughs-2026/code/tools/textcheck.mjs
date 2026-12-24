#!/usr/bin/env node
// Type position check (film 110, from film 115): draws a frame every STEP s in [A, B) and reports every piece of type that sits in the subtitle band
// (bottom edge below y 885 = the bottom 18 %) or is cut by the frame edge, outside the carrier transitions (slides, portals, cuts).
// It hooks fillText/strokeText and maps the text box through the canvas transform, so a camera push that drops a line into the band is
// caught. Extents are estimated from the font size (measureText leaks in @napi-rs/canvas), so an EDGE flag on wide serif type can be a
// false alarm, and type under a reveal mask is reported where it is drawn: look at the frame before you move anything.
// The napi getters still leak some memory per frame: run it in short windows, e.g. the whole film in 20 s pieces, 3 at a time:
//   python3 -c "[print(a, min(a + 20, 1280)) for a in range(0, 1280, 20)]" | xargs -P 3 -L 1 node --expose-gc tools/textcheck.mjs | sort -k2 -n
//   node --expose-gc tools/textcheck.mjs A B [STEP=.5]
import { createCanvas } from '@napi-rs/canvas';
const proto = Object.getPrototypeOf(createCanvas(4, 4).getContext('2d'));
let rec = null;
for (const fn of ['fillText', 'strokeText']) {
  const orig = proto[fn];
  proto[fn] = function (text, x, y, ...rest) {
    if (rec && String(text).trim()) {
      const m = this.getTransform(), fs = +((/(\d+(?:\.\d+)?)px/.exec(this.font) || [0, 24])[1]), wd = .62 * fs * String(text).length;
      const al = this.textAlign, asc = .78 * fs, desc = .22 * fs, l = al === 'center' ? wd / 2 : al === 'right' || al === 'end' ? wd : 0, r = wd - l;
      const pts = [[x - l, y - asc], [x + r, y - asc], [x - l, y + desc], [x + r, y + desc]].map(([px, py]) => [m.a * px + m.c * py + m.e, m.b * px + m.d * py + m.f]);
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
      rec.push({ text: String(text), x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), a: this.globalAlpha });
    }
    return orig.call(this, text, x, y, ...rest);
  };
}
const { build } = await import(process.env.FILM || '../film.mjs');
const film = await build();
// carrier windows: every shot boundary with the out-transition of the shot before it (a cut: ±0.1 s)
const C = []; for (let i = 0; i + 1 < film.list.length; i++) { const o = film.list[i].out || {}; C.push({ t: film.list[i + 1].a, k: o.k || o.kind, lead: o.lead ?? .5, dur: o.dur ?? 1 }); }
const inCarrier = (t) => C.some((c) => (c.k === 'cut' ? Math.abs(t - c.t) < .1 : t >= c.t - c.lead - .2 && t <= c.t - c.lead + c.dur + .2));
const A = +process.argv[2], B = +process.argv[3], STEP = +(process.argv[4] || .5);
const hits = new Map(); let nf = 0;
for (let t = A; t < B; t = Math.round((t + STEP) * 1000) / 1000) {
  if (inCarrier(t)) continue;
  rec = []; if (film.prepare) await film.prepare(t); film.frame(t); if (global.gc && ++nf % 2 === 0) global.gc();
  for (const r of rec) {
    if (r.a < .2 || r.text.length < 2) continue;
    let why = null;
    if (r.y1 > 885 && r.y0 < 1080) why = 'BAND';
    else if (r.y0 < 1080 && ((r.x0 < 0 && r.x1 > 0) || (r.x1 > 1920 && r.x0 < 1920) || (r.y0 < 0 && r.y1 > 0))) why = 'EDGE';
    if (!why) continue;
    const key = why + '|' + r.text, h = hits.get(key) || { why, text: r.text, t0: t, t1: t, n: 0, y1: r.y1, x0: r.x0, x1: r.x1 };
    h.t1 = t; h.n++; hits.set(key, h);
  }
  rec = null;
}
for (const h of hits.values()) console.log(`${h.why} ${h.t0.toFixed(1)}-${h.t1.toFixed(1)} n=${h.n} x ${h.x0.toFixed(0)}..${h.x1.toFixed(0)} ybot ${h.y1.toFixed(0)} "${h.text.slice(0, 60)}"`);
