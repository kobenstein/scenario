// The note with the long needle: WAITLIST · PINNED COMMENT. Station 3 shows it in 3.18, the end of the film in S.20.
import { circlePts, clamp, form, limb, mix, orb, rgba, scaled, sh } from '../../../../bausatz/index.mjs';
import { clipped, type } from './s3_teile.mjs';

/** Size of the note in its own units */
export const NOTE = { wide: 820, high: 400 };
/** Where the needle goes in, seen from the middle of the note, and where its head is then */
export const PIN = { x: 6, y: -138, head: [212, -478], r: 47 };
const PAPER = { face: '#fbf4e2', shade: '#b7a9d3', light: '#ffffff', back: '#cfc2e2' };

/**
 * The needle alone: a steel shaft with a round golden head. from = its point, to = the middle of its head, r = radius of the head, all in the units of ctx
 */
export function needle(c, from, to, r = PIN.r) {
  const long = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
  const [nx, ny] = [-(to[1] - from[1]) / long, (to[0] - from[0]) / long];
  const wide = r * 0.17;
  const middle = [mix(from[0], to[0], 0.5), mix(from[1], to[1], 0.5)];
  form(c, limb([from, [mix(from[0], to[0], 0.12), mix(from[1], to[1], 0.12)], to], [wide * 0.1, wide * 0.8, wide]), '#8d95cf', sh(middle[0] + nx * wide, middle[1] + ny * wide, middle[0] - nx * wide * 0.4, middle[1] - ny * wide * 0.4, '#2e3274', 0.9), sh(middle[0] - nx * wide, middle[1] - ny * wide, middle[0], middle[1], '#ffffff', 0.95));
  form(c, circlePts(...to, r, 60), '#eba62e', sh(to[0] + 0.9 * r, to[1] + r, to[0] - 0.35 * r, to[1] - 0.4 * r, '#8e4a1a', 0.9), orb(to[0] - 0.36 * r, to[1] - 0.42 * r, 0.62 * r, '#fff4c8', 0.95));
}

/**
 * (x, y) = middle of the note, size 1 = NOTE in px, tilt in radians
 * pin 0..1 = 0: the needle hovers above it … 1: it is in, null = without a needle (cast 0..1 = only its shadow, when somebody else draws the needle) · shake −1..1 = how far the paper swings round the needle
 * lift 0..1 = how high the note is above the ground: its shadow goes further away · curl 0..1 = its lower right corner comes up · light 0..1
 * lines = its two lines · shadow = colour of the shadows on whatever lies below
 */
export function pinnedNote(ctx, x, y, { size = 1, tilt = 0.06, pin = 1, cast = 0, shake = 0, lift = 0, curl = 0.6, light = 1, lines = ['WAITLIST', 'PINNED COMMENT'], shadow = '#14123f' } = {}) {
  const [w, h] = [NOTE.wide / 2, NOTE.high / 2];
  scaled(ctx, x, y, size, (c) => {
    c.save();
    c.translate(PIN.x, PIN.y);
    c.rotate(shake * 0.05);
    c.translate(-PIN.x, -PIN.y);
    const up = 78 * curl; // so much of the corner is turned up
    const face = [[-w, -h], [w, -h], [w, h - up], [w - up * 1.35, h], [-w, h]];
    const away = mix(14, 90, lift);
    form(c, face.map(([px, py]) => [px + away * 0.8, py + away]), rgba(shadow, mix(0.42, 0.2, lift)));
    form(c, face, PAPER.face, sh(w * 1.1, h * 1.3, w * 0.1, 0, PAPER.shade, 0.75 * light), sh(-w, -h, -w * 0.45, -h * 0.1, PAPER.light, light));
    clipped(c, face, (q) => {
      form(q, (p) => p.rect(-w, -h, 2 * w, 20), '#e0a03a', sh(0, -h + 22, 0, -h, '#a8641f', 0.7));
      form(q, (p) => {
        for (const [from, to, at] of [[-w + 60, w - 60, 66]]) p.rect(from, at, to - from, 4);
      }, rgba('#8579c0', 0.75));
    });
    type(c, lines[0], 0, 46, { size: 172, align: 'center', color: '#1c1a5a' });
    type(c, lines[1], 0, 136, { size: 52, font: 'sans', weight: 700, sp: 7, align: 'center', color: '#3b3585' });
    if (up > 2) form(c, [[w, h - up], [w - up * 1.35, h], [w - up * 0.98, h - up * 1.02]], PAPER.back, sh(w - up * 0.3, h - up * 0.3, w - up, h - up, '#8d7fbe', 0.8), sh(w - up * 1.1, h - up * 1.1, w - up * 0.5, h - up * 0.5, '#ffffff', 0.7));
    c.restore();
    if (pin === null && cast <= 0) return;
    const above = pin === null ? 0 : 1 - pin;
    const [dx, dy] = [(PIN.head[0] - PIN.x) * 1.9 * above, (PIN.head[1] - PIN.y) * 1.9 * above];
    const from = [PIN.x + dx, PIN.y + dy];
    const to = [PIN.head[0] + dx, PIN.head[1] + dy];
    const dark = 0.34 * (pin === null ? cast : clamp(1.6 * pin - 0.3)); // the shadow of the needle meets it where it goes in
    const lies = [PIN.x + 170 * above + 292, PIN.y + 190 * above + 15]; // flat along the upper edge, so that it stays off the words
    form(c, limb([[PIN.x + 150 * above, PIN.y + 170 * above], lies], [3, 9]), rgba(shadow, dark));
    form(c, circlePts(lies[0] + 6, lies[1], PIN.r * 0.78, 40), rgba(shadow, dark));
    const hole = (a) => form(c, (q) => q.ellipse(PIN.x, PIN.y + 1, 11, 5, 0, 0, 7), rgba('#6b5aa8', 0.8 * a));
    if (pin === null) return void hole(cast);
    needle(c, from, to);
    if (pin >= 1) hole(1);
  }, tilt);
}
