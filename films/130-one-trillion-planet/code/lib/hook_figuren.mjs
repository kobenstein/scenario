// Film #130, Hook: die drei KIs als Männchen. H.09 streiten sie hinter dem Tisch, H.10 stehen sie auf dem Papier, H.11 zeichnet jede allein, H.13 bringen sie ihre Bögen, H.14 zeigt Claude auf den letzten Hahn.
import { circlePts, flatLook, form, lin, mix, P, personF, rgba, s2, scaled, sh, type, widthOf } from '../../../../bausatz/index.mjs';
import { ARM, armMix, kiArm, kiArme } from './s1b_teile.mjs';
import { ki } from './zeichen.mjs';
import { planstriche } from './hook_teile.mjs';

export const NAME = { claude: 'CLAUDE', gemini: 'GEMINI', astra: 'GPT ASTRA' };
/** Abstand der Kopfmitte von den Füßen, als Anteil der Höhe */
export const KOPF = 1064 / 1320;

/** Schlagschatten: dieselbe Haltung als Schattenriss, flach auf den Boden gelegt. sx = wie weit er zur Seite fällt, < 0 nach links, sy > 0 nach vorn, < 0 nach hinten */
export function figurSchatten(c, x, y, h, { t = 0, sx = -0.5, sy = 0.24, farbe = '#4a3f70', a = 0.5, ph = 0, amp = 0 } = {}) {
  if (a <= 0) return;
  c.save();
  c.globalAlpha *= a;
  c.translate(x, y);
  c.transform(1, 0, -sx, -sy, 0, 0);
  personF(c, 0, 0, (h * 1000) / 1320, { t, ph, amp, short: 0.35, look: flatLook(farbe), head: (q) => form(q, circlePts(0, -140, 215, 40), farbe) });
  c.restore();
}

/** Zwei Haltungen je Arm mit Gewichten: arme([ARM.zeigt, 0.4], [ARM.hoch, 1]) geht von hängend der Reihe nach hinüber */
export const arme = (...schritte) => schritte.reduce((a, [b, u]) => (u > 0 ? armMix(a, b, u) : a), ARM.haengt);

/** Namensschild, das auf dem Tisch vor der Figur steht. auf 0..1 klappt hoch, zeile 0..1 = Platz für eine zweite Zeile. x, y = Mitte der Unterkante der ersten Zeile */
export function namensschild(c, wer, x, y, auf, zeile = 0) {
  if (auf <= 0.01) return;
  const b = Math.max(widthOf(c, NAME[wer], { size: 60, sp: 3 }) + 76, zeile * 556);
  const oben = y - 86 * auf;
  const unten = y + 44 * zeile * auf;
  form(c, [[x - b / 2 + 6, unten - 4], [x + b / 2 - 6, unten - 4], [x + b / 2 + 26, unten + 24], [x - b / 2 - 26, unten + 24]], rgba('#03051a', 0.55));
  form(c, [[x - b / 2 + 8, oben], [x + b / 2 - 8, oben], [x + b / 2, unten], [x - b / 2, unten]], '#141b52', sh(0, oben - 10, 0, oben + 70, '#3f55b8', 0.7), sh(0, unten + 10, 0, unten - 50, '#080c30', 0.7));
  c.save();
  c.strokeStyle = P.g1;
  c.lineWidth = 3.5;
  c.beginPath();
  c.moveTo(x - b / 2 + 8, oben);
  c.lineTo(x + b / 2 - 8, oben);
  c.stroke();
  c.restore();
}

/** H.11: steht in der Nische und zeichnet auf einem Bogen, den sie sich vor die Brust hält. blatt 0..1 = der Bogen ist da, share = wie viel vom Plan schon steht */
export function zeichnerin(c, wer, i, x, y, h, { t, blatt = 0, share = 0, ...haltung }) {
  if (blatt <= 0) return kiArme(c, wer, x, y, h, { t, ...haltung });
  const k = h / 1320;
  const fleiss = blatt * (1 - s2(lin(0.92, 1, share)));
  const hand = [mix(120, 40 + 78 * Math.sin(t * 5.2 + i * 2), fleiss), mix(-540, -650 + 190 * share + 12 * Math.sin(t * 9 + i), fleiss)];
  const schreibt = [[206, -590], hand, 2.8];
  ki(c, wer, x, y, h, { t, ...haltung, arms: 'none' });
  const by = y - 555 * k + (1 - blatt) * 70;
  c.save();
  c.globalAlpha *= lin(0, 0.35, blatt);
  scaled(c, x, by, 0.172 * (h / 390) * mix(0.7, 1, blatt), (q) => {
    form(q, (z) => z.rect(-262, -338, 560, 716), rgba('#04051a', 0.35));
    form(q, (z) => z.rect(-280, -350, 560, 700), P.paper, sh(0, 360, 0, -100, '#8f86a8', 0.6), sh(0, -360, 0, 0, P.c0, 0.45));
    planstriche(q, i, '#2a5c92', { dick: 12, share });
  });
  c.restore();
  kiArm(c, wer, x, y, h, -1, armMix(haltung.links ?? ARM.haengt, [[190, -596], [168, -470], 2.5], blatt), { t, hell: 0.8 });
  scaled(c, x, y - 1.6 * k * Math.sin(t * 1.85), k, (q) => { // der Stift
    if (blatt < 0.6) return;
    q.globalAlpha *= lin(0.6, 0.9, blatt);
    form(q, [[hand[0] - 34, hand[1] + 30], [hand[0] - 26, hand[1] + 36], [hand[0] + 44, hand[1] - 62], [hand[0] + 28, hand[1] - 74]], P.g2, sh(hand[0] - 20, 0, hand[0] + 30, 0, P.g0, 0.5));
  });
  kiArm(c, wer, x, y, h, 1, armMix(haltung.rechts ?? ARM.haengt, schreibt, blatt), { t, hell: 0.8 });
  return undefined;
}

/** Name über dem Kopf, x, y = Füße */
export const nameOben = (c, wer, x, y, h, size, a = 1) => type(c, NAME[wer], x, y - h * 1.022 - size * 0.45, { size, align: 'center', sp: 2, a });

export { ARM, armMix, kiArme, ki };
