// When is what said? Pictures hang on spoken phrases and row ids, never on seconds. Then a new voice-over moves every picture with it.
import fs from 'node:fs';

const plain = (text) => String(text).toLowerCase().replace(/[^a-z0-9]/g, '');

/**
 * Reads audio/timing.json: { duration, words: [{ w, s, e }], clips: [{ id, start, end }], midrolls: [{ studio_time }], quotes: [{ id, start, end }] }.
 *
 *   G(phrase, nth = 0, after = −1)   when the phrase starts. nth: which time it comes up, after: only later than this second
 *   GE(phrase, nth, after)           when it ends
 *   gHas(phrase, nth, after)         whether it is there at all
 *   GW(from, to, after)              the words from one phrase up to and including the other, for type that is built on the voice
 *   MR(1)                            first ad break: the hard cut of the picture belongs here
 *   clip('C2'), quote('K4')          { start, end } of an interview clip or of a quotation that is read out
 *
 * Case and punctuation do not matter, and the last word may be a beginning: 'to warn' finds “to warning”. A phrase that nobody says throws an error.
 */
export function timing(file) {
  const plan = JSON.parse(fs.readFileSync(file, 'utf8'));
  const { duration, words, clips = [], midrolls = [], quotes = [] } = plan;
  const spokenWords = words.map(({ w }, index) => ({ text: plain(w), index })).filter(({ text }) => text);

  function find(phrase, nth = 0, after = -1) {
    const wanted = String(phrase).split(/\s+/).map(plain).filter(Boolean);
    if (!wanted.length) throw new Error(`empty phrase: "${phrase}"`);
    const last = wanted.length - 1;
    const matches = (at) => wanted.every((text, i) => {
      const said = spokenWords[at + i]?.text;
      return i === last ? said?.startsWith(text) : said === text;
    });
    let count = 0;
    for (let at = 0; at < spokenWords.length; at++) {
      if (words[spokenWords[at].index].s < after - 1e-3 || !matches(at)) continue;
      if (count === nth) return { first: spokenWords[at].index, last: spokenWords[at + last].index };
      count++;
    }
    throw new Error(`nobody says "${phrase}"${nth ? ` ${nth + 1} times` : ''}${after > 0 ? ` after ${after.toFixed(2)} s` : ''}`);
  }

  const slot = (list, kind) => (id) => {
    const found = list.find((entry) => entry.id === id);
    if (!found) throw new Error(`${kind} ${id} is not in the timing file, there are: ${list.map((entry) => entry.id).join(', ') || 'none'}`);
    return found;
  };
  const breakAt = (number) => {
    const found = midrolls[number - 1];
    if (!found) throw new Error(`ad break ${number} is not in the timing file, there are ${midrolls.length}`);
    return found.studio_time ?? found.t;
  };

  return {
    duration,
    words,
    clips,
    midrolls,
    quotes,
    G: (phrase, nth, after) => words[find(phrase, nth, after).first].s,
    GE: (phrase, nth, after) => words[find(phrase, nth, after).last].e,
    gHas(phrase, nth, after) {
      try {
        find(phrase, nth, after);
        return true;
      } catch {
        return false;
      }
    },
    GW(from, to, after) {
      const start = find(from, 0, after);
      const end = to ? find(to, 0, words[start.first].s) : start;
      return words.slice(start.first, end.last + 1);
    },
    MR: breakAt,
    clip: slot(clips, 'clip'),
    quote: slot(quotes, 'quote'),
  };
}
