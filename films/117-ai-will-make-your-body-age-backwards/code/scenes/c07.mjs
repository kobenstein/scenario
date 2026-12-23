// Film 117 · c07 · Builder B2 · CH 3 · rust → the cell as a reading room: the book, clips, weights, the slipped bookmark
// rows 3.01–3.16 · 16 rows · ~4:30.2–5:18.0 (times of audio/timing.json 23.12., placeholder clips C7 C3 C14 still estimated: anchor on row ids / s.w(phrase) only)
// STATUS: S7 (3.08–3.13, the marks and the slipped bookmark) = REFERENCE SHOT by the Bild-Lead; all other rows still stubs. B2 owns all
// of it: refine S7 and build the rest around it (5-second test + motion critic per station, README §Bau-Ablauf); keep this header up to date.
// IN : MR2 hard cut (bolt on the marker bar of 2.40)
// OUT: continuous into c08 (3.17 mice)
// Rows (id · type · mark · what the picture shows, from docs/shots.md):
//   3.01  S N      We tend to picture aging as rust.
//         > HARTER SCHNITT (Werbepause 2): ein rostiger Bolzen an der Stelle des Markers, Rostflecken wachsen: RUST
//   3.02  E B      What's worn out stays worn out, and the best you can do is slow it down.
//         > der Rost frisst weiter, ein Bremspfeil verlangsamt ihn nur: WORN OUT STAYS WORN OUT · SLOW IT DOWN
//   3.03  M B      For a large part of aging, that picture may be wrong.
//         > das Rostbild reißt wie Papier und schält sich ab: MAY BE WRONG
//   3.04  M N      Every cell in your body carries the same book.
//         > darunter liegt eine Zelle wie ein runder Lesesaal (Kapitel-Welt 3), in der Mitte ein Buch auf einem Pult; dann viele Zellen, jede mit demselben Buch: THE SAME BOOK IN EVERY CELL
//   3.05  E B      The book is your DNA.
//         > der Buchdeckel: YOUR DNA
//   3.06  E N      A nerve cell and a skin cell hold identical copies.
//         > Nervenzelle (verzweigt) und Hautzelle (flach), jede hält das gleiche Buch: IDENTICAL COPIES
//   3.07  E B      What makes them different is which pages they keep open.
//         > das Buch der Nervenzelle offen bei den Nervenseiten, das der Hautzelle bei den Hautseiten (Lesebänder an verschiedenen Stellen): WHICH PAGES ARE OPEN
//   3.08  E N      Tiny chemical marks hold some pages open and press others shut.
//         > winzige goldene Klammern halten Seiten offen, kleine Gewichte pressen andere zu: CHEMICAL MARKS
//   3.09  E B      Over the years, those marks drift.
//         > Stempel läuft 20 → 60, die Klammern wandern an den Seitenrändern: THE MARKS DRIFT
//   3.10  E B      A page that should stay closed falls open.
//         > eine Seite, die zu bleiben sollte, fällt auf und leuchtet falsch
//   3.11  E B      A page the cell badly needs gets pressed shut.
//         > eine Seite, die die Zelle braucht, wird zugedrückt, ihr Licht geht aus
//   3.12  M B      The book itself is mostly fine.
//         > Rückzug: das Buch ist ganz, Rücken und Seiten heil: THE BOOK IS FINE
//   3.13  E N      The cell has just lost its place.
//         > das Lesebändchen ist auf die falsche Seite gerutscht: LOST ITS PLACE (Kernsatz gepflanzt)
//   3.14  M N      That's why those skin cells could remember.
//         > zurück in die Schale aus dem Hook: die Hautzellen, die sich erinnerten
//   3.15  E B      Nothing in their book had been torn out.
//         > im Buch fehlt keine Seite, kein Riss: NOTHING TORN OUT
//   3.16  E B R    It had only been misfiled.
//         > verrutschte Seiten gleiten an ihren Platz zurück wie Karteikarten: ONLY MISFILED
import * as K from '../lib/f117_kit.mjs';
const { P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, GOLD, AMBER, ASH } = K;

const ROWS = ["3.01","3.02","3.03","3.04","3.05","3.06","3.07","3.14","3.15","3.16"];
export default async function c07(Tm, R) {
  // ================================================================ S7 THE MARKS DRIFT · THE CELL LOST ITS PLACE (3.08–3.13)
  // one cell = a round reading room, the book of your DNA open on its spine. 3.08 gold clips land on the open leaves, small weights press the
  // shut ones. 3.09 AGE rolls 20 → 60 while the camera leans in. 3.10 a leaf that should stay shut falls open (cold light, wrong). 3.11 a
  // leaf the cell needs is pressed shut, its light goes out. 3.12 pull back: the book is whole. 3.13 the ribbon has slipped: LOST ITS PLACE.
  const t8 = R['3.08'], t9 = R['3.09'], t10 = R['3.10'], t11 = R['3.11'], t12 = R['3.12'], t13 = R['3.13'];
  const BX = 1230, BY = 790, BS = 470, OPEN0 = [1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0];
  const S7 = { id: '3.08', pre: .15, out: { k: 'cut' },
    draw(ctx, t, s) {
      const z = 1 + .16 * sineIO(span(t, t9 - .2, t9 + 2.2)) - .16 * sineIO(span(t, t12 - .2, t12 + 1.4));
      K.night(ctx, t, { glow: [BX, 520, 900, .4], col: '#3a4aa8', stars: 20, seed: 38 });
      ctx.save(); K.zoomAt(ctx, z, BX, 560);
      K.cell(ctx, t, BX, 560, 450, { kind: 'skin', glow: .8, seed: 5 });
      const fall = sineIO(span(t, t10 + .1, t10 + 1.1)), shut = sineIO(span(t, t11 + .1, t11 + 1.1));
      const open = (i) => (i === 2 ? fall : i === 5 ? 1 - shut : OPEN0[i]);
      const clipsAt = [0, 1, 3, 5, 6, 8, 9].filter((i) => !(i === 5 && shut > .5));
      K.book(ctx, t, BX, BY, BS, { n: 11, open, wrong: fall > .1 ? [2] : [], clips: clipsAt, weights: [2, 4, 7, 10].filter((i) => !(i === 2 && fall > .4)).concat(shut > .3 ? [5] : []),
        clipU: (i) => span(t, t8 + .2 + i * .07, t8 + .8 + i * .07), weightU: (i) => (i === 5 ? span(t, t11, t11 + .6) : span(t, t8 + .9 + i * .05, t8 + 1.5 + i * .05)),
        ribbon: { at: lerp(5, 7.4, sineIO(span(t, t13 - .3, t13 + 1.1))), slip: sineIO(span(t, t13 - .3, t13 + 1.1)) } });
      ctx.restore();
      // the words, left
      const say = (t0, t1, a, b, warm = 0) => { const u = span(t, t0 - .1, t0 + .5) * (1 - span(t, t1 - .45, t1 - .05)); if (u <= 0) return; if (a) big(ctx, [[a, warm]], 110, 470, 92, u, { glow: false, col: warm ? GOLD.lit : P.cream }); if (b) caps(ctx, b, 114, 534, span(u, .3, 1), { size: 26, col: GOLD.lit, spacing: .2 }); };
      say(s.w('marks', 0, t8 + 1), t9, 'Chemical marks', 'HOLD PAGES OPEN · PRESS OTHERS SHUT');
      say(t10, t11, 'Falls open', 'A PAGE THAT SHOULD STAY CLOSED');
      say(t11, t12, 'Pressed shut', 'A PAGE THE CELL NEEDS');
      say(t12 + .2, t13, 'The book is fine', 'NOTHING TORN · NOTHING MISSING');
      say(s.w('lost its place', 0, t13 + .9), s.b + .5, 'Lost its place', '', .7);
      // 3.09: AGE rolls 20 → 60 (the drift); it fades when the page falls open
      const au = span(t, t9 - .1, t9 + .4) * (1 - span(t, t10 - .2, t10 + .3));
      K.ageStamp(ctx, t, 110, 520, { u: au, from: 20, to: 60, k: span(t, t9 + .1, t10 - .2), size: 150 });
    } };
  return [...ROWS.map((id) => K.stubShot(id, 'c07', { pre: id === '3.01' ? (R2, T) => R2['3.01'] - T.MR(2) : 0 })), S7];
}
