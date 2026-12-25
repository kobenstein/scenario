// lib/timing.mjs · film 113 · where every sentence (row id) and every spoken word sits, read from audio/timing.json. Anchors are row ids and spoken words, never seconds.
import fs from 'node:fs';
const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');

export function timing(file) {
  const J = JSON.parse(fs.readFileSync(file, 'utf8')), words = J.words.map((w) => ({ ...w, k: norm(w.w) })), rows = J.lines;
  const R = {}, E = {}, TXT = {}; rows.forEach((l, i) => { R[l.id] = l.start; E[l.id] = rows[i + 1]?.start ?? J.duration; TXT[l.id] = l.text || ''; });
  // the nth time a phrase is spoken after a moment; the last word may be a beginning ("artific")
  const find = (phrase, nth = 0, after = -1) => {
    const q = String(phrase).split(/\s+/).map(norm).filter(Boolean); let hit = 0;
    for (let i = 0; i + q.length <= words.length; i++) if (words[i].s >= after - 1e-3 && q.every((p, j) => (j === q.length - 1 ? words[i + j].k.startsWith(p) : words[i + j].k === p)) && hit++ === nth) return { i, n: q.length, s: words[i].s, e: words[i + q.length - 1].e };
    throw new Error(`phrase not found: "${phrase}"${nth ? ` (#${nth})` : ''}${after > 0 ? ` after ${after.toFixed(2)} s` : ''}`);
  };
  const env = JSON.parse(fs.readFileSync(file.replace(/timing\.json$/, 'voice_env.json'), 'utf8')), loud = Buffer.from(env.b64, 'base64');
  return {
    duration: J.duration, words, rows, R, E, text: TXT, endScreen: J.end_screen, midrolls: J.midrolls,
    G: (phrase, nth, after) => find(phrase, nth, after).s,                                   // start of a spoken phrase
    GE: (phrase, nth, after) => find(phrase, nth, after).e,                                  // its end
    GW: (from, to, after) => { const a = find(from, 0, after), b = to ? find(to, 0, a.s) : a; return words.slice(a.i, b.i + b.n); },   // all words from … to: [{w, s, e}]
    row: (id) => words.filter((w) => w.line === id),                                          // the words of one sentence
    clip: (id) => J.slots.find((c) => c.id === id),
    voice: (t) => { const x = t * env.hz, i = Math.floor(x), a = loud[i] ?? 0, b = loud[i + 1] ?? 0; return t < 0 ? 0 : (a + (b - a) * (x - i)) / 255; },    // loudness of the voice 0..1
  };
}
