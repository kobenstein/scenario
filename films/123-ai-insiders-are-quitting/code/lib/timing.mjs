// Film 123 · the voice as a clock. When is which word spoken? Pictures hang on spoken words and on script rows, never on typed seconds:
// if the voice-over is cut again, the film moves with it.
//
//   const T = timing('audio/timing.json')      the file is written by audio/build_vo.py
//
//   T.G('resign there')            second at which the phrase starts
//   T.G('the', 2, 40)              third "the" from second 40 on (hits count from 0)
//   T.GE('resign there')           second at which it ends (same extras as G)
//   T.GW('The people', 'decade')   all words from the first phrase up to the second one, each { w, s, e, sec }; third argument: search from this second on
//   T.S('4')  T.E('t05')           start and end of a chapter (H, 1 … 10) or of a single take (t00, t01 …)
//   T.S('4', 'a crowd', 1)         start of a phrase inside that chapter only, here its second hit; T.E gives the end
//   T.seg('4')                     { start, end } of a chapter or take
//   T.lines('4')                   its sentences, each { text, s, e, words, sec }
//   T.clip('C4')                   where original footage runs: { start, end, … }
//   T.MR(1)                        second at which the first mid-roll break falls
//   T.words  T.duration            every spoken word, length of the film
//
// Phrases ignore capitals and punctuation ("I don't" = 'i dont'). Every word has to match completely, only the last one may stop early: 'his manag' finds "his manager".
// What is not in the voice-over ends in an error that says what is there instead. Nothing is guessed.
import { readFileSync } from 'node:fs';

const bare = (word) => word.toLowerCase().replace(/[^a-z0-9]+/g, '');
const second = (s) => `${s.toFixed(2)} s`;

export function timing(file) {
  const { words, duration, sections, clips, midrolls } = JSON.parse(readFileSync(file, 'utf8'));
  const spoken = words.map((word) => bare(word.w));

  // A stretch is a run of neighbouring words, [first, past): the whole film, a take, or a chapter made of its takes.
  const film = { name: 'the film', first: 0, past: words.length };
  const stretches = new Map();
  for (const [take, { sec: chapter, start, end }] of Object.entries(sections)) {
    const first = words.findIndex((word) => word.sec === take), past = words.findLastIndex((word) => word.sec === take) + 1;
    stretches.set(take, { name: `take ${take}`, chapter, first, past, start, end });
    if (stretches.has(chapter)) Object.assign(stretches.get(chapter), { past, end });
    else stretches.set(chapter, { name: `chapter ${chapter}`, chapter, first, past, start, end });
  }
  function stretch(name) {
    const found = stretches.get(String(name));
    if (!found) {
      const takes = Object.keys(sections), chapters = new Set(takes.map((take) => sections[take].sec));
      throw new Error(`timing: there is no chapter or take "${name}". Chapters are ${[...chapters].join(' ')}, takes ${takes[0]} … ${takes.at(-1)}.`);
    }
    return found;
  }

  /** Finds hit number `nth` (from 0) of a phrase and returns its words as [first, past). */
  function find(phrase, nth = 0, from = 0, { name, first, past } = film) {
    const wanted = String(phrase).split(/\s+/).map(bare).filter(Boolean), size = wanted.length;
    if (!size) throw new Error(`timing: "${phrase}" contains no word to look for`);

    // How many words of the phrase are spoken from word i on, one after the other?
    const agreeing = (i) => {
      let n = 0;
      while (n < size && i + n < past && (n < size - 1 ? spoken[i + n] === wanted[n] : spoken[i + n].startsWith(wanted[n]))) n++;
      return n;
    };

    let left = nth;
    for (let i = first; i < past; i++) {
      if (words[i].s >= from - .001 && agreeing(i) === size && left-- === 0) return [i, i + size];
    }

    // Nothing there. Say what is, so that the row or the wording can be put right at once.
    const reach = [];   // reach[n] = all places where the first n words of the phrase are spoken, and no more
    for (let i = first; i < past; i++) (reach[agreeing(i)] ??= []).push(i);
    if (reach[size]) {
      const times = reach[size].map((i) => second(words[i].s)).join(', ');
      throw new Error(`timing: no hit ${nth} (counted from 0) for "${phrase}" in ${name} from ${second(from)} on. It is spoken at ${times}.`);
    }
    const most = reach.length - 1, near = most > 0 && reach[most].length < 6 ? reach[most] : [];
    const quote = (i) => `"… ${words.slice(Math.max(0, i - 3), i + size + 3).map((word) => word.w).join(' ')} …" at ${second(words[i].s)}`;
    throw new Error(`timing: "${phrase}" is never said in ${name}.${near.length ? ` Close to it: ${near.map(quote).join(' · ')}.` : ''}`);
  }

  const startOf = ([first]) => words[first].s, endOf = ([, past]) => words[past - 1].e;

  return {
    duration, words,

    G: (phrase, nth, from) => startOf(find(phrase, nth, from)),
    GE: (phrase, nth, from) => endOf(find(phrase, nth, from)),
    GW(phrase, lastPhrase, from) {
      const [first, past] = find(phrase, 0, from);
      return words.slice(first, lastPhrase ? find(lastPhrase, 0, words[first].s)[1] : past);
    },

    S: (name, phrase, nth) => (phrase ? startOf(find(phrase, nth, 0, stretch(name))) : stretch(name).start),
    E: (name, phrase, nth) => (phrase ? endOf(find(phrase, nth, 0, stretch(name))) : stretch(name).end),
    seg(name) {
      const { start, end } = stretch(name);
      return { start, end };
    },

    lines(name) {
      const { first, past, chapter } = stretch(name), sentences = [];
      for (let i = first, begin = first; i < past; i++) {
        const isLast = i === past - 1 || words[i + 1].sec !== words[i].sec;   // a take never ends in the middle of a sentence
        if (!isLast && !/[.!?]["'”’)\]]*$/.test(words[i].w)) continue;
        const own = words.slice(begin, i + 1);
        sentences.push({ text: own.map((word) => word.w).join(' '), s: own[0].s, e: words[i].e, words: own, sec: chapter });
        begin = i + 1;
      }
      return sentences;
    },

    clip(id) {
      const footage = clips.filter((clip) => clip.kind === 'clip' && !clip.under), found = footage.find((clip) => clip.id === id);
      if (!found) throw new Error(`timing: there is no original footage "${id}", only ${footage.map((clip) => clip.id).join(' ')}`);
      return found;
    },

    MR(number) {
      const stop = midrolls[number - 1];
      if (!stop) throw new Error(`timing: there is no mid-roll break ${number}, they are numbered 1 … ${midrolls.length}`);
      return stop.studio_time;
    },
  };
}
