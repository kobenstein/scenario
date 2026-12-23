// Film 117 · c04 · Builder B1 · CH 1 · one town, one street (Dunedin): same birthday, different bodies
// rows 1.01–1.16 · 16 rows · ~0:54.1–1:51.4 (times of audio/timing.json 23.12., placeholder clips C7 C3 C14 still estimated: anchor on row ids / s.w(phrase) only)
// STATUS: STUB – every row shows a storyboard card (K.stubShot). Replace with real shots (docs/MOTION.md, docs/shots.md); keep this header
// up to date (shots, carriers, wow). Load the four motion skills first (README).
// IN : the flask in the lab window (c03)
// OUT: MR1 HARD CUT at T.MR(1): 1.16 the machine's thin VERTICAL cyan reading line → 2.01 the tube stands exactly there
// Rows (id · type · mark · what the picture shows, from docs/shots.md):
//   1.01  M N      That sounds like a question for a laboratory.
//         > Träger: das Fragezeichen wird zum Hals eines Glaskolbens im Fenster eines Labors bei Nacht (Kapitel-Welt 1: eine Straße, ein Boden)
//   1.02  M B      The answer starts somewhere much closer to home.
//         > Kamera fährt die Straße hinunter zu deinem Haus, ein Fenster brennt; CLOSER TO HOME
//   1.03  E N      You can't turn back a clock you can't read.
//         > im Fenster ein Alters-Lineal ohne Zahlen, beschlagen, daneben eine kleine Rückspul-Taste ◀◀ grau, sie lässt sich nicht drücken; CAN'T REWIND WHAT YOU CAN'T READ
//   1.04  M N      So before anything in you can be rewound, a machine has to work out how old you really are
//         > eine Maschinenscheibe (Cyan) tastet deine Silhouette ab (Cyan-Linie von Kopf bis Fuß), das Lineal bekommt Zahlen; HOW OLD ARE YOU REALLY?
//   1.05  M N      And the first thing it discovers is that the number on your birthday cake may be the least
//         > Geburtstagstorte mit Zahlenkerzen 6 0, die Flammen wackeln, Label LEAST HONEST NUMBER?
//   1.06  M N      In a small city in New Zealand, researchers have followed about a thousand people since th
//         > die kleine Stadt bei Nacht (ein Boden, eine Häuserzeile, Hügel), Stempel DUNEDIN · NEW ZEALAND; 1.000 Lichtpunkte fallen in die Fenster: ≈ 1,000 PEOPLE · FOLLOWED SINCE BIRTH
//   1.07  M B      Same town.
//         > das Ortsschild der Stadt leuchtet auf: SAME TOWN
//   1.08  M B      Same schools.
//         > eine Schule in der Häuserzeile, ihre Fenster leuchten: SAME SCHOOLS
//   1.09  M B      Same songs on the radio.
//         > ein Radio im Fenster, feine Schallbögen laufen durch alle Fenster der Straße: SAME SONGS
//   1.10  M N      At thirty-eight, nearly every one of them was measured, from their kidneys to their gums.
//         > Stempel rollt auf AGE 38; aus den Fenstern treten kleine Figuren in eine Reihe unter dem Himmel; eine Messlinie läuft über sie von Niere bis Zahnfleisch (zwei Icons): MEASURED · KIDNEYS TO GUMS
//   1.11  M B      Some of those bodies read under thirty.
//         > über einigen Figuren sinken goldene Marker unter die Linie 30: UNDER 30
//   1.12  M B      Some read over sixty.
//         > über anderen steigen fahle Marker über die Linie 60: OVER 60
//   1.13  E N *    People who could have shared a birthday party, living a generation apart.
//         > zwei Figuren treten nach vorn, zwischen ihnen eine Torte mit 38; ihre Marker 28 und 61: A GENERATION APART (Wow Kapitel 1)
//   1.14  M B      For most of history, nobody could see that gap from the outside.
//         > eine beschlagene Scheibe schiebt sich vor die Reihe, die Marker verschwinden von außen: NOBODY COULD SEE IT
//   1.15  S N      A doctor looked at you and guessed.
//         > Arztzimmer in derselben Straße: eine Ärztin (Figur, kein Gesicht) sieht dich über den Tisch an, über ihr ein Fragezeichen: GUESSED
//   1.16  E N MR   Now a machine looks, and it needs surprisingly little.
//         > die Ärztin wird zur Cyan-Maschinenscheibe, die nur eine schmale senkrechte Leselinie aussendet: NEEDS SURPRISINGLY LITTLE (MR: die senkrechte Linie reimt auf das Röhrchen in 2.01)
import * as K from '../lib/f117_kit.mjs';

const ROWS = ["1.01", "1.02", "1.03", "1.04", "1.05", "1.06", "1.07", "1.08", "1.09", "1.10", "1.11", "1.12", "1.13", "1.14", "1.15", "1.16"];
export default async function c04(Tm, R) {
  const MRS = { '2.01': 1, '3.01': 2, '4.01': 3, '5.01': 4, '6.01': 5 };
  return ROWS.map((id) => K.stubShot(id, 'c04', { dawn: 0, pre: MRS[id] ? (R2, T) => R2[id] - T.MR(MRS[id]) : 0 }));
}
