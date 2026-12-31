// Dinge der Station 3 „Die Treppe in Baltimore“ (scenes/s3.mjs): Backsteinfassaden, Marmorstufen, Handschellen, die drei auf der Treppe mit ihren Sachen, Kreide, Strand …
// Farbwelt: tiefe Abendsonne auf Backstein, Terrakotta, Aprikose, Marmorweiß, Schatten in Pflaume.
import {
  art, at, blob, canvas, circlePts, clamp, flatLook, form, H, halo, handShape, limb, lin, memo, mix, mixHex, orb, osc, P, personF, personS, prng, rgba, s2, scaled, sh, spline, type, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { freeze } from '../../../../bausatz/light.mjs';
import { haustuer, strich, WHO } from './f131_teile.mjs';
import { RAD, rect } from './hook_teile.mjs';

export const Z = { tief: '#22102c', nacht: '#331634', dunkel: '#5c2b38', grund: '#a4543c', hell: '#db8a52', licht: '#ffc885' }; // Ziegel
export const M = { tief: '#4e3658', dunkel: '#8f7590', grund: '#d9c6c4', hell: '#fbf1e2', licht: '#fffdf6' }; // Marmor
export const SCHATTEN = '#2a1236';
export const TONE = [ // Ziegel der einzelnen Häuser: [Wand, Licht, Schatten, Gesims]
  ['#a4543c', '#ffbd78', '#4d2236', '#6d3f4c'], ['#8d4438', '#f3a266', '#401c32', '#e2cbb8'], ['#b8694a', '#ffcf90', '#5a2a3a', '#5a3550'], ['#96553f', '#f9b274', '#472338', '#c9a48c'], ['#c07f5c', '#ffd9a2', '#643244', '#74465a'],
];
export const GOLDENE = { tief: '#5f2f1a', dunkel: '#9a581e', grund: '#e0a03a', hell: '#ffcf63', licht: '#fff2b8' };

// ══ Fassaden ══
/**
 * Ein Reihenhaus aus Backstein, frontal oder in Perspektive: ort(u, v) → [x, y] auf dem Bildschirm, u = 0..B Meter nach rechts, v = Meter hoch.
 * ton aus TONE · hell 0..1 = wie viel Sonne · sonne: 0 = sie kommt von u = 0 her, 1 = von u = B · fugen 0..1 · glas(i) → 0..1 = Fenster warm · B, H in Metern · fein = Strichstärke der Fugen in px
 */
export function front(ctx, ort, { B = 5, H: hoch = 8.4, ton = TONE[0], hell = 0.8, sonne = 0, fugen: joints = 0.3, glas = () => 0, fein = 2, tuer = true, tuerLicht = 0 } = {}) {
  const [wand, licht, dunkel, sims] = ton;
  const quad = (a, b, c, d) => [ort(a, b), ort(c, b), ort(c, d), ort(a, d)];
  const [s0, s1] = sonne ? [B, 0] : [0, B];
  const von = ort(s0, hoch * 0.7); const bis = ort(mix(s0, s1, 0.9), hoch * 0.35);
  form(ctx, quad(0, 0, B, hoch), wand, sh(...von, ...bis, licht, hell), sh(...ort(B / 2, -0.4), ...ort(B / 2, hoch * 0.4), dunkel, 0.75), sh(...ort(s1, hoch / 2), ...ort(mix(s1, s0, 0.35), hoch / 2), dunkel, 0.55));
  if (joints > 0) {
    ctx.save(); ctx.globalAlpha *= joints; ctx.strokeStyle = dunkel; ctx.lineWidth = fein; ctx.beginPath();
    const rows = Math.round(hoch / 0.21);
    for (let r = 1; r < rows; r++) {
      const v = (r * hoch) / rows; const [a, b] = [ort(0, v), ort(B, v)]; ctx.moveTo(...a); ctx.lineTo(...b);
      for (let k = 0; k < B / 0.5; k++) { const u = (k + (r % 2) * 0.5) * 0.5; if (u > 0 && u < B) { ctx.moveTo(...ort(u, v)); ctx.lineTo(...ort(u, v + hoch / rows)); } }
    }
    ctx.stroke(); ctx.restore();
  }
  // Fenster mit Marmorsturz und Bank
  const fenster = (u0, v0, u1, v1, i) => {
    const an = Math.round(glas(i) * 8) / 8;
    form(ctx, quad(u0 - 0.1, v0 - 0.02, u1 + 0.1, v1 + 0.02), dunkel);
    form(ctx, quad(u0, v0, u1, v1), mixHex('#2b1a44', '#ffc46a', an), sh(...ort(mix(u0, u1, sonne), v1), ...ort(mix(u0, u1, 1 - sonne * 0.6 - 0.2), v0), mixHex('#e88f5c', '#fff0b4', an), 0.5 + 0.3 * hell));
    form(ctx, quad((u0 + u1) / 2 - 0.035, v0, (u0 + u1) / 2 + 0.035, v1), M.grund, sh(...ort(u0, v0), ...ort(u1, v0), M.dunkel, 0.6)); form(ctx, quad(u0, (v0 + v1) / 2 - 0.035, u1, (v0 + v1) / 2 + 0.035), M.grund);
    for (const [a, b] of [[v1, v1 + 0.24], [v0 - 0.17, v0]]) form(ctx, quad(u0 - 0.16, a, u1 + 0.16, b), M.grund, sh(...ort(mix(u0, u1, sonne) , b), ...ort(mix(u1, u0, sonne), a), M.licht, 0.85 * hell), sh(...ort(mix(u1, u0, sonne), a), ...ort(mix(u0, u1, 0.5), b), M.dunkel, 0.6));
  };
  let n = 0;
  for (const v of [3.75, 6.05]) for (const u of [0.55, 2.05, 3.55]) fenster(u, v, u + 0.9, v + 1.35, n++);
  fenster(0.45, 1.25, 2.35, 2.85, n++);
  // Gesims mit Klötzchen
  form(ctx, quad(-0.02, hoch - 0.62, B + 0.02, hoch), sims, sh(...ort(s0, hoch), ...ort(mix(s0, s1, 0.7), hoch - 0.4), licht, 0.8 * hell), sh(...ort(B / 2, hoch - 0.7), ...ort(B / 2, hoch - 0.2), dunkel, 0.75));
  for (let k = 0; k < 9; k++) form(ctx, quad(0.14 + k * (B / 9), hoch - 0.6, 0.36 + k * (B / 9), hoch - 0.28), dunkel);
  if (!tuer) return;
  // Tür mit halbrundem Oberlicht
  const [t0, t1] = [3.25, 4.45]; const tm = (t0 + t1) / 2;
  const bogen = (r, v0) => Array.from({ length: 13 }, (_, i) => ort(tm + r * Math.cos(Math.PI * (1 - i / 12)), v0 + r * Math.sin(Math.PI * (1 - i / 12))));
  form(ctx, [ort(t0 - 0.16, 0.6), ...bogen(0.76, 2.75), ort(t1 + 0.16, 0.6)], M.grund, sh(...ort(sonne ? t1 : t0, 3), ...ort(sonne ? t0 : t1, 1.6), M.licht, 0.8 * hell), sh(...ort(sonne ? t0 : t1, 0.6), ...ort(tm, 1.4), M.dunkel, 0.7));
  form(ctx, quad(t0, 0.6, t1, 2.7), '#a87f72', sh(...ort(sonne ? t1 : t0, 2.7), ...ort(tm, 1.2), '#ffd9a8', 0.65 * hell), sh(...ort(tm, 0.5), ...ort(tm, 1.5), '#4a2a44', 0.8));
  for (let k = 1; k < 4; k++) strich(ctx, [ort(t0 + k * 0.3, 0.62), ort(t0 + k * 0.3, 2.7)], '#5e3a4a', Math.max(1, fein * 0.8));
  form(ctx, bogen(0.6, 2.77), mixHex('#3a2350', '#ffcf6b', tuerLicht), sh(...ort(tm, 2.77), ...ort(tm, 3.4), mixHex('#c4735c', '#fffbe2', tuerLicht), 0.6));
  for (let i = 1; i < 6; i++) { const a = (Math.PI * i) / 6; strich(ctx, [ort(tm, 2.77), ort(tm + 0.6 * Math.cos(a), 2.77 + 0.6 * Math.sin(a))], M.dunkel, Math.max(1, fein * 0.8)); }
}

/** Weiße Marmorstufen von vorn: x = Mitte, y = Unterkante, b = halbe Breite der obersten, n Stufen à h px, jede `weiter` breiter. hell 0..1, nach −1 = Licht von links */
export function stufen(ctx, x, y, b, { n = 3, h = 44, weiter = 26, hell = 1, nach = -1, adern = 1 } = {}) {
  const random = prng(Math.round(Math.abs(x)) + 7);
  for (let k = 0; k < n; k++) {
    const w = b + weiter * k; const top = y - h * (n - k);
    form(ctx, rect(x - w, top, 2 * w, h + 1), M.grund, sh(x + nach * w, top, x - nach * w * 0.6, top + h, M.licht, 0.9 * hell), sh(x - nach * w, 0, x - nach * w * 0.35, 0, M.dunkel, 0.75), sh(0, top + h, 0, top + h * 0.35, M.dunkel, 0.35));
    if (adern) for (let i = 0; i < 3; i++) { const [vx, vy] = [x - w + 2 * w * random(), top + h * 0.3]; strich(ctx, [[vx, vy], [vx + 14 + 20 * random(), vy + h * 0.3], [vx + 30 + 20 * random(), vy + h * 0.62]], 'rgba(143,117,144,.35)', Math.max(1, h * 0.03)); }
    form(ctx, rect(x - w - h * 0.17, top - h * 0.09, 2 * w + h * 0.34, h * 0.3), M.hell, sh(x - nach * w, 0, x + nach * w * 0.3, 0, '#b8a0b4', 0.7), sh(x + nach * w, 0, x + nach * w * 0.2, 0, M.licht, 0.9 * hell));
    form(ctx, rect(x - w, top + h * 0.21, 2 * w, h * 0.09), 'rgba(78,54,88,.5)');
  }
}
/** Dieselben Stufen als Körper in der Kamera S an einer Hauswand, die entlang Z läuft: X = Wand, wächst nach +X. z0..z1 = Breite. Stufe .2 m */
export function treppeZ(ctx, S, X, z0, z1, { n = 3, tritt = 0.3, hoch = 0.2, hell = 0.8 } = {}) {
  for (let k = n - 1; k >= 0; k--) { /* von oben (Wand) nach unten (Gehweg) liegen die niedrigen vorn */ }
  for (let k = 0; k < n; k++) { // k = 0 oberste
    const [a, b] = [X, X + 0.5 + tritt * k]; const top = hoch * (n - k); const unten = 0;
    const q = (x, y, z) => S.pt(x, y, z);
    // Stirn zu uns (z0), Lauf zur Straße (x = b), Oberseite
    form(ctx, [q(a, unten, z0), q(a, top, z0), q(b, top, z0), q(b, unten, z0)], M.dunkel, sh(...q(b, top, z0), ...q(a, unten, z0), M.grund, 0.6), sh(...q(b, 0, z0), ...q(b, top * 0.7, z0), M.tief, 0.7));
    form(ctx, [q(b, unten, z0), q(b, top, z0), q(b, top, z1), q(b, unten, z1)], M.grund, sh(...q(b, top, z1), ...q(b, unten, mix(z0, z1, 0.2)), M.licht, hell), sh(...q(b, unten, z0), ...q(b, top, z0), M.dunkel, 0.45));
    form(ctx, [q(a, top, z0 - 0.03), q(b + 0.03, top, z0 - 0.03), q(b + 0.03, top, z1), q(a, top, z1)], M.hell, sh(...q(b, top, z1), ...q(a, top, z0), M.licht, 0.9));
    form(ctx, [q(a, top, z0 - 0.03), q(b + 0.03, top, z0 - 0.03), q(b + 0.03, top - 0.05, z0 - 0.03), q(a, top - 0.05, z0 - 0.03)], M.grund);
    form(ctx, [q(b + 0.03, top, z0 - 0.03), q(b + 0.03, top, z1), q(b + 0.03, top - 0.05, z1), q(b + 0.03, top - 0.05, z0 - 0.03)], M.licht);
  }
}

// ══ Leute ══
/** Strickmütze mit Bommel auf einem Kopf, Mitte des Kopfes (x, y) in Einheiten der Figur */
export function strickmuetze(c, x, y, { l = 1, r = 0.3, s = 1 } = {}) {
  scaled(c, x, y, s, (q) => {
    form(q, (p) => p.arc(-4, -112, 19, 0, 7), '#d8a35c', sh(-24, -128, 4, -104, '#ffe6b0', 0.9 * l), sh(18, -96, -4, -112, '#7a4526', 0.8));
    form(q, (p) => blob(p, [[-60, -30, 1], [-60, -62], [-34, -98], [0, -106], [34, -98], [58, -62], [58, -30, 1]]), '#b87b3e', sh(-64, -70, 0, -50, '#ffd894', 0.9 * l), sh(64, -40, 4, -60, r > 0.6 ? '#ffd894' : '#6b3a26', 0.85));
    for (let k = -2; k <= 2; k++) strich(q, [[k * 12, -98 + Math.abs(k) * 4], [k * 22, -48]], 'rgba(90,46,34,.55)', 3);
    form(q, (p) => p.roundRect(-64, -48, 126, 30, 11), '#cf9450', sh(-66, -40, 0, -30, '#ffe6b0', 0.9 * l), sh(64, -30, 10, -40, '#7a4526', 0.7));
    for (let k = 0; k < 10; k++) strich(q, [[-55 + k * 12, -44], [-55 + k * 12, -23]], 'rgba(90,46,34,.45)', 2.6);
  });
}
/** Marke am Mantel */
export const marke = (c, x, y, s = 1, glanz = 0) => scaled(c, x, y, s, (q) => {
  if (glanz > 0) halo(q, 0, 0, 110, '#ffe9a8', glanz);
  form(q, (p) => blob(p, [[0, -34, 1], [12, -25], [27, -26, 1], [25, 4], [0, 34, 1], [-25, 4], [-27, -26, 1], [-12, -25]]), GOLDENE.grund, sh(-26, -30, 6, 6, GOLDENE.licht, 0.95), sh(26, 30, 0, 4, GOLDENE.dunkel, 0.8));
  form(q, (p) => p.arc(0, -3, 9, 0, 7), GOLDENE.dunkel, sh(-8, -10, 4, 2, GOLDENE.hell, 0.6));
});
/** Mappe HELP, x = Mitte, y = Oberkante */
export const helpMappe = (c, x, y, w, h, text = 'HELP') => {
  form(c, (q) => q.roundRect(x - w * 0.46, y - h * 0.1, w * 0.42, h * 0.3, 6), '#b58a58');
  form(c, (q) => q.roundRect(x - w / 2, y, w, h, 6), '#e6bd82', sh(x - w / 2, y, x + w * 0.3, y + h * 0.7, '#fff0c8', 0.85), sh(x + w / 2, y + h, x, y + h * 0.3, '#8f5f44', 0.6));
  form(c, rect(x - w * 0.4, y + h * 0.24, w * 0.8, h * 0.5), '#fff6e2');
  type(c, text, x, y + h * 0.64, { size: h * 0.44, font: 'sans', weight: 800, sp: 2, align: 'center', color: '#3a1f3c' });
};
/** Einer der drei von der Seite, geht nach rechts. Wie personS, dazu Marke, Mütze oder Mappe */
export function einerS(ctx, name, x, y, h, o = {}) {
  const wer = WHO[name]; const { ph = 0, amp = 0, t = 0, flat = null, glanz = 0 } = o;
  const look = flat ? flatLook(flat) : wer.look;
  const mitMappe = name === 'mappe';
  personS(ctx, x, y, h, { l: 1, r: 0.25, shade: 0.55, ...o, look, hair: name === 'muetze' ? 'bun' : wer.hair, ...(mitMappe ? { arms: 'carry', loadH: 150, load: (c, lx, ly, w, lh) => (flat ? form(c, rect(lx - 105, ly, 210, 150), flat) : helpMappe(c, lx + 6, ly, 220, 150)) } : {}) });
  const cycle = 2 * Math.PI * ph; const bob = amp * (6 - 13 * Math.abs(Math.sin(cycle))) - 1.6 * Math.sin(t * 1.85);
  const flip = o.flip ? -1 : 1;
  scaled(ctx, x, y, h / 1000, (c) => {
    if (name === 'muetze') { if (flat) form(c, (q) => q.ellipse(0, -970 + bob, 62, 60, 0, 0, 7), flat); else strickmuetze(c, 8 * flip, -922 + bob + 3 * amp * Math.sin(2 * cycle - 0.5), { l: flip > 0 ? 1 : 0.3 }); }
    if (name === 'marke' && !flat) marke(c, 66 * flip, -668 + bob, 0.95, glanz);
  });
}
/** Einer der drei von vorn */
export function einerF(ctx, name, x, y, h, o = {}) {
  const wer = WHO[name]; const { t = 0, flat = null, sit = 0, turn = 0, lean = 0 } = o;
  const look = flat ? flatLook(flat) : wer.look; const drop = sit * 214 - 1.6 * Math.sin(t * 1.85);
  personF(ctx, x, y, h, { l: 1, r: 0.2, shade: 0.7, ...o, look, hair: name === 'muetze' ? 'bun' : wer.hair });
  scaled(ctx, x, y, h / 1000, (c) => {
    if (name === 'muetze') { if (flat) form(c, (q) => q.ellipse(lean, -970 + drop, 62, 60, 0, 0, 7), flat); else strickmuetze(c, lean + turn * 6, -922 + drop, { l: 1 }); }
    if (name === 'marke' && !flat && o.arms !== 'carry') marke(c, -62 + lean, -690 + drop, 1);
  });
}
/** Ein Arm von der Schulter über den Ellbogen zur Hand, in Einheiten der Figur. hand = Drehung der Hand in Radiant */
export function arm(c, look, schulter, ellbogen, hand, { dreh = 0, seite = -1, dick = [47, 45, 32], daumen = -1, l = 1, gross = 1.1, faust = 0 } = {}) {
  const [dx, dy] = [hand[0] - ellbogen[0], hand[1] - ellbogen[1]]; const n = Math.hypot(dx, dy) || 1;
  if (faust < 1) handShape(c, look, hand[0] + (dx / n) * 24, hand[1] + (dy / n) * 24, dreh, seite, gross, daumen);
  if (faust > 0) { const [fx, fy] = [hand[0] + (dx / n) * 22, hand[1] + (dy / n) * 22]; c.save(); c.globalAlpha *= faust; form(c, (q) => q.roundRect(fx - 26, fy - 24, 52, 48, 20), look.skin[0], sh(fx + seite * 30, fy - 20, fx, fy, look.skin[1], 0.9), sh(fx - seite * 26, fy + 20, fx, fy, look.skin[2], 0.7)); c.restore(); }
  if (look.flat) { form(c, limb([schulter, ellbogen, hand], dick), look.coat[0]); return; }
  form(c, limb([schulter, ellbogen, hand], dick), look.coat[0], sh(ellbogen[0] + seite * 70, ellbogen[1] - 40, ellbogen[0] - seite * 10, ellbogen[1] + 10, look.coat[1], l), sh(ellbogen[0] - seite * 60, ellbogen[1] + 60, ellbogen[0], ellbogen[1], look.coat[2], 0.8));
}

// ══ Die goldenen Handschellen ══
const ringBogen = (r, a, b, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const w = mix(a, b, i / n) * RAD; return [r * Math.cos(w), r * Math.sin(w)]; });
/** Ein Ring, Mitte 0/0, außen 500 Einheiten, die Kette sitzt rechts (flip für die andere). offen 0..1: der Bügel schwingt auf. licht [x, y] = woher es kommt, Richtung in Einheiten */
export function schelle(ctx, x, y, r, { offen = 0, flip = false, licht: [lx, ly] = [-0.6, -0.8], glut = 0, winkel = 0 } = {}) {
  const [fx] = [flip ? -lx : lx];
  scaled(ctx, x, y, r / 500, (c) => {
    const gold = (pts, ...more) => form(c, pts, GOLDENE.grund, sh(fx * 520, ly * 520, -fx * 120, -ly * 120, GOLDENE.hell, 0.95), sh(-fx * 560, -ly * 560, fx * 20, ly * 20, GOLDENE.dunkel, 0.85), ...more);
    const teil = (a, b, aussen, innen) => {
      gold([...ringBogen(aussen, a, b), ...ringBogen(innen, b, a)]);
      form(c, [...ringBogen(aussen, a, b), ...ringBogen(aussen - 15, b, a)], rgba(GOLDENE.licht, 0.55), sh(-fx * 500, -ly * 500, fx * 100, ly * 100, GOLDENE.dunkel, 0.9));
      form(c, [...ringBogen(innen + 20, a, b), ...ringBogen(innen, b, a)], GOLDENE.dunkel, sh(-fx * 420, -ly * 420, fx * 60, ly * 60, GOLDENE.licht, 0.95 - 0.2 * glut), sh(fx * 420, ly * 420, 0, 0, GOLDENE.tief, 0.6));
    };
    // Bügel, dreht sich um die Niete oben am Schloss
    const niete = [440 * Math.cos(-62 * RAD), 440 * Math.sin(-62 * RAD)];
    c.save(); c.translate(...niete); c.rotate(offen * 96 * RAD); c.translate(-niete[0], -niete[1]);
    teil(152, 299, 488, 398);
    for (let k = 0; k < 9; k++) { const w = (156 + k * 4.4) * RAD; form(c, [[400 * Math.cos(w), 400 * Math.sin(w)], [418 * Math.cos(w + 0.03), 418 * Math.sin(w + 0.03)], [400 * Math.cos(w + 0.06), 400 * Math.sin(w + 0.06)]], GOLDENE.tief); } // Zähne
    form(c, (q) => q.arc(443 * Math.cos(152 * RAD), 443 * Math.sin(152 * RAD), 45, 0, 7), GOLDENE.grund, sh(fx * 500 - 390, ly * 90 + 200, -390, 220, GOLDENE.hell, 0.7));
    c.restore();
    // fester Teil
    teil(-62, 152, 500, 385);
    form(c, (q) => q.arc(442 * Math.cos(152 * RAD), 442 * Math.sin(152 * RAD), offen > 0.02 ? 57 : 0, 0, 7), GOLDENE.grund, sh(-440, 260, -360, 180, GOLDENE.dunkel, 0.8));
    // Schlosskasten
    const kasten = (q) => blob(q, [[196, -452, 1], [420, -470], [640, -300, 1], [676, -120], [610, 70, 1], [470, 250], [330, 330, 1], [398, 60], [392, -130]], { k: 0.4 });
    c.save(); c.translate(10, 16); form(c, kasten, rgba(GOLDENE.tief, 0.55)); c.restore();
    form(c, kasten, GOLDENE.grund, sh(520 + fx * 330, -120 + ly * 380, 520 - fx * 60, -60, GOLDENE.hell, 0.95), sh(520 - fx * 260, 200, 500, -60, GOLDENE.dunkel, 0.85));
    form(c, (q) => { q.arc(512, -120, 38, 0, 7); q.moveTo(494, -100); q.lineTo(530, -100); q.lineTo(544, -10); q.lineTo(480, -10); q.closePath(); }, '#2c1220', sh(560, -60, 500, -100, GOLDENE.dunkel, 0.7));
    form(c, (q) => q.arc(...niete, 52, 0, 7), GOLDENE.hell, sh(niete[0] + fx * 50, niete[1] + ly * 50, niete[0], niete[1], GOLDENE.licht, 0.95), sh(niete[0] - fx * 50, niete[1] - ly * 50, niete[0], niete[1], GOLDENE.dunkel, 0.9));
    form(c, (q) => q.arc(...niete, 17, 0, 7), GOLDENE.dunkel);
  }, winkel, flip);
}
/** Kettenglieder von a nach b, durchhängend */
export function kette(ctx, a, b, { glieder = 3, dick = 20, durch = 26 } = {}) {
  const punkt = (u) => [mix(a[0], b[0], u), mix(a[1], b[1], u) + durch * 4 * u * (1 - u)];
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) / glieder;
  for (const pass of [0, 1]) for (let k = 0; k < glieder; k++) {
    if (k % 2 !== pass) continue;
    const [p, q] = [punkt(k / glieder), punkt((k + 1) / glieder)]; const w = Math.atan2(q[1] - p[1], q[0] - p[0]);
    ctx.save(); ctx.translate((p[0] + q[0]) / 2, (p[1] + q[1]) / 2); ctx.rotate(w);
    const [L, B] = [l * 0.72, pass ? l * 0.26 : l * 0.4];
    ctx.lineWidth = dick + 7; ctx.strokeStyle = GOLDENE.tief; ctx.beginPath(); ctx.roundRect(-L, -B, 2 * L, 2 * B, B); ctx.stroke();
    ctx.lineWidth = dick; ctx.strokeStyle = GOLDENE.grund; ctx.stroke();
    ctx.lineWidth = dick * 0.3; ctx.strokeStyle = GOLDENE.licht; ctx.beginPath(); ctx.roundRect(-L, -B - dick * 0.22, 2 * L, 2 * B, B); ctx.stroke();
    ctx.restore();
  }
}
/** Das Ding aus Metall, das heranfliegt: ein ruhiger Kupferkörper, Spitze nach rechts. x, y = Mitte, l = Länge. teil: 'hinten' | 'vorn' | null */
export function kugel(ctx, x, y, l, winkel, teil = null) {
  scaled(ctx, x, y, l / 1000, (c) => {
    c.beginPath(); if (teil === 'hinten') c.rect(-700, -400, 640, 800); else if (teil === 'vorn') c.rect(-60, -400, 800, 800); else c.rect(-700, -400, 1500, 800); c.clip();
    form(c, (q) => { q.moveTo(-470, -205); q.lineTo(20, -205); q.bezierCurveTo(260, -205, 440, -110, 500, 0); q.bezierCurveTo(440, 110, 260, 205, 20, 205); q.lineTo(-470, 205); q.quadraticCurveTo(-505, 0, -470, -205); }, '#8a4a34', sh(0, -240, 0, 10, '#ffb877', 0.95), sh(0, 240, 0, 30, '#2a1230', 0.95), sh(520, -20, 300, 0, '#ffe2ac', 0.7));
    for (const px of [-330, -285]) form(c, rect(px, -206, 18, 412), 'rgba(42,18,48,.6)');
    form(c, [[-440, -150], [40, -150], [330, -88], [40, -112], [-440, -112]], 'rgba(255,240,205,.5)');
  }, winkel);
}

// ══ Kreide ══
/** Unruhige Kreidelinie durch Punkte, u 0..1 = wie weit gezogen. w = Breite */
export function kreidezug(ctx, points, w, { u = 1, farbe = '#fff6e4', a = 1 } = {}) {
  const n = Math.max(2, Math.ceil(points.length * clamp(u))); const pts = points.slice(0, n);
  if (u <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; Object.assign(ctx, { strokeStyle: farbe, lineCap: 'round', lineJoin: 'round' });
  for (const [d, off, al] of [[1, 0, 0.72], [0.34, 0.34, 0.75], [0.3, -0.36, 0.6]]) {
    ctx.globalAlpha = 1; ctx.globalAlpha *= a * al; ctx.lineWidth = w * d; ctx.beginPath();
    pts.forEach(([x, y], i) => { const [px, py] = [x + off * w * Math.sin(i * 1.7), y + off * w]; if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); }); ctx.stroke();
  }
  ctx.globalAlpha = 1; ctx.globalAlpha *= a * 0.5; ctx.fillStyle = '#7d5a62'; const random = prng(5);
  for (let i = 0; i < pts.length; i++) for (let k = 0; k < 2; k++) { const [x, y] = pts[i]; ctx.beginPath(); ctx.arc(x + (random() - 0.5) * w * 1.2, y + (random() - 0.5) * w * 0.9, w * 0.07 * (0.6 + random()), 0, 7); ctx.fill(); }
  ctx.restore();
}
export const ellipse = (x, y, rx, ry, n = 120, start = -Math.PI) => Array.from({ length: n + 1 }, (_, i) => { const a = start + (i / n) * 2 * Math.PI; return [x + rx * Math.cos(a), y + ry * Math.sin(a)]; });

// ══ Himmel ══
/** Fläche als gerahmtes Stück Goldtuch: abgerundetes Rechteck, d dick */
export function goldrahmen(ctx, [x, y, w, h], d, rad) {
  const ringform = (a, b) => (q) => { q.roundRect(x - a, y - a, w + 2 * a, h + 2 * a, rad + a); q.roundRect(x - b, y - b, w + 2 * b, h + 2 * b, Math.max(0, rad + b)); };
  const fuellt = (a, b, farbe, ...steps) => { ctx.save(); ctx.beginPath(); ringform(a, b)(ctx); ctx.clip('evenodd'); ctx.fillStyle = farbe; ctx.fillRect(x - a - 4, y - a - 4, w + 2 * a + 8, h + 2 * a + 8); steps.forEach((step) => step(ctx)); ctx.restore(); };
  fuellt(d, 0, GOLDENE.grund, sh(x - d, y - d, x + w * 0.55, y + h * 0.6, GOLDENE.hell, 0.95), sh(x + w + d, y + h + d, x + w * 0.45, y + h * 0.4, GOLDENE.dunkel, 0.85));
  fuellt(d, d * 0.84, rgba(GOLDENE.licht, 0.7), sh(x + w, y + h, x + w * 0.3, y + h * 0.3, GOLDENE.dunkel, 0.9));
  fuellt(d * 0.2, 0, GOLDENE.dunkel, sh(x + w, y + h, x + w * 0.4, y + h * 0.4, GOLDENE.licht, 0.9));
}
export { freeze, at, art, canvas, circlePts, haustuer, H, lin, memo, osc, P, s2, spline, W, widthOf };
