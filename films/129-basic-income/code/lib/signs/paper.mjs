// Everything of paper: the paycheck and its threads, the envelope with the gold lining, the note on a pin.
import { blob, clamp, form, halo, mix, orb, osc, P, rgba, scaled, sh, type, xo } from './kit.mjs';
import { jagged, placed, stamp, TONE } from './base.mjs';

// ── the paycheck ──
/** Its size, and the box for the amount in the same units */
export const CHECK = { w: 1760, h: 400, box: [1250, 130, 400, 120] };

/** The printed paper, once and for all. torn: one end is ripped off, for the kite at the end of the film. */
function checkArt(c, { payTo, torn }) {
  const [paper, lit, dark] = TONE.paper;
  const { w, h } = CHECK;
  const outline = torn ? [[16, 12], [w - 40, 12], ...jagged([w - 40, 12], [w - 190, h - 12], 26, 5, 16), [16, h - 12]] : [[12, 12], [w - 12, 12], [w - 12, h - 12], [12, h - 12]];
  form(c, outline, paper, (q) => {
    // guilloche: the fine waves of a security print
    q.lineWidth = 1.6;
    for (let row = 0; row < 22; row++) {
      q.strokeStyle = rgba(row % 2 ? '#7d86c4' : '#c79a5c', 0.26);
      q.beginPath();
      for (let x = 0; x <= w; x += 12) q.lineTo(x, 20 + row * 18 + 15 * Math.sin(x * 0.021 + row * 0.55) * Math.cos(x * 0.0043 + row * 0.21));
      q.stroke();
    }
  }, sh(w / 2, h + 60, w / 2, h - 210, lit, 0.95), sh(w / 2, -30, w / 2, 190, dark, 0.62), sh(-20, 0, 220, 30, dark, 0.4), sh(w + 20, 0, w - 200, 30, dark, 0.35));
  // border, perforation on the left
  c.strokeStyle = rgba('#5b5a96', 0.75);
  c.lineWidth = 4;
  if (!torn) c.strokeRect(74, 38, w - 118, h - 76);
  c.fillStyle = rgba(P.ink, 0.55);
  for (let y = 34; y < h - 20; y += 26) {
    c.beginPath();
    c.arc(42, y, 5, 0, 7);
    c.fill();
  }
  const ink = '#2a2458';
  type(c, 'PAYCHECK', 118, 86, { size: 38, font: 'sans', weight: 700, sp: 12, color: ink });
  type(c, 'PAY TO:', 118, 228, { size: 50, font: 'sans', weight: 600, sp: 8, color: ink });
  type(c, payTo, 372, 246, { size: 196, color: ink });
  c.fillStyle = rgba(ink, 0.7);
  c.fillRect(372, 264, 760, 5);
  if (!torn) {
    // the box for the amount: its fine grid becomes the windows of an office
    const [bx, by, bw, bh] = CHECK.box;
    form(c, (q) => q.rect(bx, by, bw, bh), '#fff8e2', sh(bx, by + 140, bx + 80, by + 40, '#d9c193', 0.7));
    c.strokeStyle = ink;
    c.lineWidth = 5;
    c.strokeRect(bx, by, bw, bh);
    type(c, '$', bx + 24, by + 94, { size: 100, color: ink });
    c.fillStyle = rgba(ink, 0.55);
    for (let i = 0; i < 5; i++) c.fillRect(bx + 106 + i * 54, by + 44, 34, 34);
    type(c, 'FOR ONE JOB', bx, by - 20, { size: 28, font: 'sans', weight: 600, sp: 5, color: ink });
  }
  c.fillStyle = rgba(ink, 0.62);
  for (let i = 0; i < 46; i++) if (i % 9 !== 8) c.fillRect(120 + i * 17, 318, 8 + (i % 3) * 2, 30 - (i % 4) * 5);
  if (!torn) {
    c.fillRect(1130, 344, 520, 4);
    c.save();
    c.translate(1200, 332);
    c.strokeStyle = TONE.pen;
    c.lineWidth = 6;
    c.lineCap = 'round';
    c.beginPath();
    blob(c, [[0, 0], [40, -64], [62, 6], [96, -40], [120, 2], [160, -30], [196, 6], [230, -52], [262, 0], [330, -18], [390, -8]], { close: false });
    c.stroke();
    c.restore();
  }
}

const SLICES = 44;
/**
 * The paycheck that carries everything. Say where it hangs, then draw it and ask it for points:
 *   const C = paycheck({ x: 960, y: 60, w: 1700, t });   C.draw(ctx);   const [px, py] = C.at(.3);   // on its lower edge, 30 % from the left
 * x, y = middle of its upper edge, w = width in px (its height is .227 w), rot = turned about that point, wave = how many px it billows, t = seconds
 * payTo = the name on it, torn: true = one end ripped off (the kite of S.74), glow 0..1 = the light it gives, den = fixed density for zooms (2 for a close-up)
 */
export function paycheck({ x = 960, y = 60, w = 1700, rot = 0, wave = 10, t = 0, payTo = 'YOU', torn = false, glow = 1, den = undefined } = {}) {
  const size = w / CHECK.w;
  const h = CHECK.h * size;
  const ripple = (u, v = 1) => wave * (0.35 + 0.65 * v) * Math.sin(u * 7.2 - t * 0.9) * (0.4 + 0.6 * Math.sin(Math.PI * clamp(u))) + wave * 0.7 * Math.sin(Math.PI * clamp(u)) * v;
  const [cos, sin] = [Math.cos(rot), Math.sin(rot)];
  /** Point on the check: u 0..1 from left to right, v 0..1 from the upper to the lower edge */
  const at = (u, v = 0.975) => {
    const [px, py] = [(u - 0.5) * w, v * h + ripple(u, v)];
    return [x + px * cos - py * sin, y + px * sin + py * cos];
  };
  return {
    x, y, w, h, rot, at,
    draw(ctx) {
      if (glow > 0) halo(ctx, x, y + h * 0.9, w * 0.62, P.amber, 0.42 * glow, { flat: 0.5 });
      placed(ctx, x, y, 1, rot, (c) => {
        for (let i = 0; i < SLICES; i++) {
          const u = i / SLICES;
          c.save();
          c.transform(1, (ripple(u + 1 / SLICES, 0.6) - ripple(u, 0.6)) / (w / SLICES), 0, 1, 0, 0);
          const left = (u - 0.5) * w;
          c.beginPath();
          c.rect(left - 0.3, -40 - Math.abs(left), w / SLICES + 0.9, h + 80 + 2 * Math.abs(left));
          c.clip();
          c.translate(0, ripple(u, 0.6) - ((ripple(u + 1 / SLICES, 0.6) - ripple(u, 0.6)) / (w / SLICES)) * left);
          stamp(c, `check ${payTo} ${torn}`, CHECK.w, CHECK.h, (q) => checkArt(q, { payTo, torn }), -w / 2, 0, size, den);
          c.restore();
        }
      });
    },
  };
}

/** A golden thread from [x0, y0] down to [x1, y1]. slack = px it sags to the side, cut 0..1 = it has snapped: the upper end whips up, the lower end falls on what it carried. thick in px */
export function thread(ctx, [x0, y0], [x1, y1], { slack = 0, cut = 0, thick = 3, colour = TONE.thread, a = 1 } = {}) {
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.strokeStyle = colour;
  ctx.lineWidth = thick;
  ctx.lineCap = 'round';
  const curve = (points) => {
    ctx.beginPath();
    blob(ctx, points, { close: false });
    ctx.stroke();
  };
  const length = Math.hypot(x1 - x0, y1 - y0);
  if (cut > 0) {
    const whip = xo(cut);
    const up = mix(0.55, 0.2, whip) * length;
    const down = mix(0.45, 0.16, whip) * length;
    curve([[x0, y0], [x0 + 14 * whip, y0 + up * 0.4], [x0 - 26 * whip, y0 + up * 0.8], [x0 + 16 * whip, y0 + up]]);
    curve([[x1, y1], [x1 + 22 * whip, y1 - down * 0.55], [x1 + 58 * whip, y1 - down * (1 - whip) - 22], [x1 + 92 * whip, y1 - down * (1 - whip) + 6 * whip]]);
  } else if (slack) {
    curve([[x0, y0], [mix(x0, x1, 0.5) + slack, mix(y0, y1, 0.55)], [x1, y1]]);
  } else {
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
  }
  ctx.restore();
}

// ── the envelope ──
export const ENVELOPE = { w: 600, h: 380 };
const envelopeBack = (c) => { // the inside with its golden lining, and the open flap
  const [paper, lit, dark] = TONE.paper;
  form(c, [[8, 210], [300, 14], [592, 210]], paper, sh(300, 230, 300, 60, dark, 0.6), sh(120, 60, 240, 150, lit, 0.7));
  form(c, [[44, 210], [300, 40], [556, 210]], P.g3, sh(300, 225, 300, 80, P.g4, 0.9), sh(180, 70, 330, 180, P.g1, 0.9));
  form(c, [[8, 208], [592, 208], [592, 330], [8, 330]], P.g3, sh(300, 206, 300, 320, P.g5, 0.85), sh(60, 200, 250, 250, P.g1, 0.7));
};
const envelopeFront = (open) => (c) => {
  const [paper, lit, dark] = TONE.paper;
  form(c, open ? [[6, 6], [300, 190], [594, 6], [594, 374], [6, 374]] : [[6, 6], [594, 6], [594, 374], [6, 374]], paper, sh(0, 0, 300, 230, lit, 0.9), sh(620, 400, 330, 190, dark, 0.75));
  c.strokeStyle = rgba('#8a6a58', 0.55);
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(8, 372);
  c.lineTo(236, 176);
  c.moveTo(592, 372);
  c.lineTo(364, 176);
  c.stroke();
  if (!open) {
    form(c, [[6, 6], [594, 6], [300, 236]], paper, sh(300, 250, 300, 90, dark, 0.65), sh(120, 0, 300, 160, lit, 0.9));
    form(c, (q) => q.arc(300, 206, 27, 0, 7), P.g3, orb(292, 196, 26, P.g0, 0.9));
  }
};
/**
 * The monthly money: a cream envelope with gold lining. x, y = its middle, w = width in px.
 * open: true = flap up, the lining shows, note(c) draws what sticks out of it (units: 600 wide, origin at the middle of the opening, y up is negative) · face: true = the side for the address, with label on it
 * label = a word on its front in serif capitals, size = of that word, small = a line under it, glow 0..1 = light from inside
 */
export function envelope(ctx, x, y, w, { rot = 0, open = false, face = false, label = '', small = '', glow = 0, note = null, size: labelSize = 92, den = undefined, a = 1 } = {}) {
  const size = w / ENVELOPE.w;
  ctx.save();
  ctx.globalAlpha *= a;
  scaled(ctx, x, y, size, (c) => {
    c.translate(-300, -190);
    if (open) {
      placed(c, 0, -204, 1, 0, () => stamp(c, 'envelope back', 600, 340, envelopeBack, 0, 0, 1, den));
      if (glow) halo(c, 300, -20, 420, P.g1, 0.8 * glow);
      if (note) placed(c, 300, 10, 1, 0, note);
    }
    if (face) {
      stamp(c, 'envelope face', 600, 380, (q) => {
        const [paper, lit, dark] = TONE.paper;
        form(q, [[6, 6], [594, 6], [594, 374], [6, 374]], paper, sh(0, 0, 330, 250, lit, 0.9), sh(620, 400, 330, 190, dark, 0.7));
        form(q, (p) => p.rect(496, 30, 70, 84), P.g3, sh(496, 30, 570, 120, P.g1, 0.8));
        q.strokeStyle = rgba('#fff6dc', 0.9);
        q.lineWidth = 5;
        q.setLineDash([6, 6]);
        q.strokeRect(496, 30, 70, 84);
      }, 0, 0, 1, den);
    } else stamp(c, `envelope front ${open}`, 600, 380, envelopeFront(open), 0, 0, 1, den);
    if (label) type(c, label, 300, face ? 226 : 316, { size: labelSize, align: 'center', color: '#35264f' });
    if (small) type(c, small, 300, face ? 282 : 350, { size: 30, font: 'sans', weight: 600, sp: 5, align: 'center', color: '#5b4763' });
  }, rot);
  ctx.restore();
}

// ── the note on a pin ──
/** WAITLIST · PINNED COMMENT: a note held by a brass pin. x, y = the head of the pin (radius .085 w), w = width of the note. lines = [big, small], swing = seconds since it was pinned */
export function pinNote(ctx, x, y, w, { lines = ['WAITLIST', 'PINNED COMMENT'], t = 0, rot = -0.03, pin = true } = {}) {
  scaled(ctx, x, y, w / 400, (c) => {
    c.save();
    c.rotate(osc(t, 0.02, 1.3));
    placed(c, 14, 20, 1, 0, () => form(c, [[-196, -40], [196, -40], [204, 232], [-204, 232]], rgba(P.ink, 0.35)));
    form(c, [[-200, -46], [200, -40], [196, 214], [150, 236], [-198, 230]], TONE.paper[0], sh(-200, -50, 40, 120, TONE.paper[1], 0.9), sh(220, 250, 60, 90, TONE.paper[2], 0.6));
    form(c, [[196, 214], [150, 236], [146, 200]], TONE.paper[2]);
    type(c, lines[0], 0, 118, { size: 84, align: 'center', color: '#35264f' });
    type(c, lines[1], 0, 172, { size: 32, font: 'sans', weight: 600, sp: 4, align: 'center', color: '#5b4763' });
    c.restore();
    if (pin) {
      form(c, (q) => q.ellipse(12, 16, 34, 30, 0, 0, 7), rgba(P.ink, 0.3));
      form(c, (q) => q.arc(0, 0, 34, 0, 7), TONE.brass[0], sh(30, 34, -4, -4, TONE.brass[2], 0.9), orb(-11, -12, 26, TONE.brass[1], 1));
    }
  }, rot);
}
