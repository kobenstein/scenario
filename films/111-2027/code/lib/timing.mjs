// Film 111 · VO timing lookup (from film 105 lib/kit.mjs: timing() unchanged, the legacy clip helpers removed; clips live in f111_kit.mjs).
// Anchor ONLY on row ids (T.row('H.05')) and phrases (T.G('ten times')), never on seconds: every row after a clip moves when the real clip
// replaces the placeholder slot.
import fs from 'node:fs';
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

// ---------- timing ----------
// Anchor ONLY via phrases, never via seconds: the provisional timing.json (tools/provisional_timing.py) and the real one
// (audio/build_vo.py) share one format, so code written against one runs unchanged on the other.
//   id = a section or a VO segment id; both work everywhere. Sections: 'H' (= 'H0'), '0'…'7' (= '00'…'07');
//   segments of the real VO: 'H0a', '00a', '01a', '02a', '02b', '02c', '03a', '03b', '04a', '04b', '05a', '05b', '06a', '06b', '07a', '07b'.
//   Prefer section ids ('2', 'H'): they survive any re-split of the VO segments.
//   T.S('H', 'buzzes')        start (s) of that phrase in the section      T.E(…) its end
//   T.S('1', 'Yet', 1)        nth = 1 → the second occurrence in that section;  T.S('3') / T.E('3') = section start / end
//   T.W('0', 'This will', 'many')  word objects [{w,s,e,sec}] from…to (inclusive) for word-by-word reveals
//   T.seg('3')                {start, end} of a section (or segment)      T.secs = section ids in film order
//   T.line('2', 'take')       the sentence containing the phrase: {text, s, e, words}
//   T.lines('2')              all sentences of a section;  T.lineAt(t) the sentence being spoken (or last spoken) at t
//   T.has('2', 'take')        true/false (no throw), for optional beats that may vanish in a script revision
export function timing(file) {
  const TM = JSON.parse(fs.readFileSync(file, 'utf8'));
  TM.clips = TM.clips || [];
  const segSec = {};
  for (const [id, s] of Object.entries(TM.sections)) segSec[id] = s.sec ?? id;
  // canonical section id: 'H0'/'H'/'h' -> 'H', '00' -> '0', '07' -> '7'; segment ids like '02b' stay themselves
  const canon = (x) => { x = String(x); if (/^h0?$/i.test(x)) return 'H'; if (/^\d+$/.test(x)) return String(Number(x)); return x; };
  const secOf = (seg) => canon(segSec[seg] ?? seg);
  const inSec = (w, id) => w.sec === id || segSec[w.sec] === id || secOf(w.sec) === canon(id);
  const wordsOf = (id) => TM.words.filter((w) => inSec(w, id));
  function find(seg, phrase, nth = 0) {
    const ws = wordsOf(seg), q = String(phrase).split(/\s+/).map(norm).filter(Boolean);
    let hit = 0;
    for (let i = 0; i + q.length <= ws.length; i++) {
      if (q.every((p, j) => (j === q.length - 1 ? norm(ws[i + j].w).startsWith(p) : norm(ws[i + j].w) === p))) { if (hit++ === nth) return { s: ws[i].s, e: ws[i + q.length - 1].e, i }; }
    }
    const txt = ws.map((w) => w.w).join(' ');
    throw new Error(`phrase not found in section ${seg}: "${phrase}"${nth ? ` (#${nth})` : ''}. Section text: ${txt.slice(0, 160)}…`);
  }
  // Film 16: GLOBAL phrase lookup over the whole film (segment ids of the real VO are not known in advance):
  //   T.G('birthday poem')            start of the 1st occurrence in the film      T.GE(…) its end
  //   T.G('What do you expect', 0, T.G('A letter'))   the 1st occurrence AFTER a time (use a unique phrase of the level as the fence)
  //   nth counts occurrences after that time. Prefer these over T.S(seg, …) everywhere in Film 16.
  function gfind(phrase, nth = 0, after = -1) {
    const ws = TM.words, q = String(phrase).split(/\s+/).map(norm).filter(Boolean);
    let hit = 0;
    for (let i = 0; i + q.length <= ws.length; i++) {
      if (ws[i].s < after - 1e-3) continue;
      if (q.every((p, j) => (j === q.length - 1 ? norm(ws[i + j].w).startsWith(p) : norm(ws[i + j].w) === p))) { if (hit++ === nth) return { s: ws[i].s, e: ws[i + q.length - 1].e, i }; }
    }
    throw new Error(`phrase not found in the film: "${phrase}"${nth ? ` (#${nth})` : ''}${after > 0 ? ` after ${after.toFixed(2)} s` : ''}`);
  }
  // sections in film order (aggregates segments that share a .sec)
  const agg = {};
  for (const [id, s] of Object.entries(TM.sections)) {
    for (const k of new Set([id, segSec[id], canon(segSec[id])])) { const a = agg[k] || (agg[k] = { start: 1e9, end: -1e9 }); a.start = Math.min(a.start, s.start); a.end = Math.max(a.end, s.end); }
  }
  const secs = [...new Set(Object.values(segSec).map(canon))].sort((a, b) => agg[a].start - agg[b].start);
  // sentences: split words at . ? ! (a closing quote after the mark is fine)
  const sentences = (ws) => { const out = []; let cur = []; for (const w of ws) { cur.push(w); if (/[.?!]["”’')\]]*$/.test(w.w)) { out.push(cur); cur = []; } } if (cur.length) out.push(cur); return out.map((c) => ({ text: c.map((w) => w.w).join(' '), s: c[0].s, e: c[c.length - 1].e, words: c, sec: secOf(c[0].sec) })); };
  const linesCache = {}; const lines = (id) => linesCache[id] || (linesCache[id] = sentences(wordsOf(id)));
  const allLines = secs.flatMap((id) => lines(id));
  const T = {
    duration: TM.duration, midrolls: TM.midrolls || [],
    // Film 81: MR(i) = mid-roll time i (1..3, studio time = end of the question + 0.3 s, audio/timing.json); the HARD picture cut lands here.
    MR: (i) => { const m = (TM.midrolls || [])[i - 1]; if (!m) throw new Error(`mid-roll ${i} not in the timing file`); return m.studio_time ?? m.t; },
    words: TM.words, sections: TM.sections, clips: Object.fromEntries(TM.clips.map((c) => [c.id, c])), secs,
    S: (seg, phrase, nth) => (phrase == null ? T.seg(seg).start : find(seg, phrase, nth).s),   // no phrase → section start
    E: (seg, phrase, nth) => (phrase == null ? T.seg(seg).end : find(seg, phrase, nth).e),     // no phrase → section end
    at: (seg, phrase, nth) => (phrase == null ? T.seg(seg).start : find(seg, phrase, nth).s),
    has: (seg, phrase, nth) => { try { find(seg, phrase, nth); return true; } catch { return false; } },
    seg: (id) => agg[id] || agg[canon(id)] || (() => { throw new Error('unknown section ' + id); })(),
    canon,
    // Film 95: the clips list carries the QUOTE CARDS as kind 'card' (under: true, the narrator reads them); T.quote('K4') = {id, start, end,
    // speaker, text} from TM.quotes (else from clips); T.clip(id) returns only real clip slots (not quote cards), so film.mjs can tell them apart.
    // Film 102: the clip slots (kind 'clip', or 'ersatz' = a silent quote card of the clip's length) also live in TM.slots
    clip: (id) => TM.clips.find((c) => c.id === id && !c.under && c.kind !== 'card' && c.kind !== 'quote') || (TM.slots || []).find((c) => c.id === id),
    // Film 102: the audio agent's row list (one row per sentence, ids = tools/shots102.py rows): T.row('H.05') = {id, start, end, text}
    row: (id) => (Array.isArray(TM.lines) ? TM.lines : []).find((l) => l.id === id),
    quote: (id) => (TM.quotes || []).find((c) => c.id === id) || TM.clips.find((c) => c.id === id && (c.kind === 'card' || c.kind === 'quote')),
    quotes: TM.quotes || TM.clips.filter((c) => c.kind === 'card' || c.kind === 'quote'),
    W: (seg, from, to) => { const a = from == null ? -1 : find(seg, from).s, b = to ? find(seg, to).e : 1e9; return wordsOf(seg).filter((w) => w.s >= a - 1e-3 && w.e <= b + 1e-3); },
    lines,
    line: (seg, phrase, nth) => { const { s } = find(seg, phrase, nth); return lines(seg).find((l) => s >= l.s - 1e-3 && s <= l.e + 1e-3); },
    lineAt: (t) => { let cur = allLines[0]; for (const l of allLines) { if (l.s - .35 <= t) cur = l; else break; } return cur; },
    secAt: (t) => { let cur = secs[0]; for (const id of secs) if (agg[id].start - 1 <= t) cur = id; return cur; },
    provisional: !!TM.provisional,
    G: (phrase, nth = 0, after = -1) => gfind(phrase, nth, after).s,
    GE: (phrase, nth = 0, after = -1) => gfind(phrase, nth, after).e,
    GW: (from, to, after = -1) => { const a = gfind(from, 0, after), b = to ? gfind(to, 0, a.s) : a; return TM.words.slice(a.i, b.i + (to ? String(to).split(/\s+/).filter(Boolean).length : String(from).split(/\s+/).filter(Boolean).length)); },
    gHas: (phrase, nth = 0, after = -1) => { try { gfind(phrase, nth, after); return true; } catch { return false; } },
    // the silent card slot of a [[QUOTE CARD]] whose text contains needle (only if the VO build left one), else null
    card: (needle) => { const n = norm(needle); const c = TM.clips.find((k) => k.kind === 'card' && norm(k.text || k.label || '').includes(n)); return c && c.end - c.start > .3 ? { start: c.start, end: c.end } : null; },
  };
  return T;
}

