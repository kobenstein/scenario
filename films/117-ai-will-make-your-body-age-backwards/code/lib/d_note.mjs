// The note of the channel: a warm sheet with a brass pin, for WAITLIST · PINNED COMMENT (4.28) and its return at the end of the film.
import { clamp, form, lin, mix, scaled, spring, type } from '../../../../bausatz/index.mjs';
import { body, fade, rim } from './signs.mjs';

/** channelNote(ctx, x, y, w, options): (x, y) = the pin, w = px wide, .56 w high below it. lines = [large, small] · land = seconds since it came down · pin = seconds since the pin went in, below 0 it is not there · lit 0..1 */
export function channelNote(ctx, x, y, w, { lines = ['WAITLIST', 'PINNED COMMENT'], land = 9, pin = 9, rot = -0.035, t = 0 } = {}) {
  if (land <= 0) return;
  const fall = 1 - spring(land, 1.6, 9);
  const loose = pin < 0 ? 0.012 * Math.sin(t * 5) * clamp(-pin / 0.2) : 0.03 * Math.exp(-5 * pin) * Math.sin(pin * 26);
  scaled(ctx, x + 40 * fall, y - 260 * fall, (w / 1000) * (1 + 0.22 * fall), (c) => {
    const lift = 14 + 60 * Math.abs(fall) + 10 * clamp(-pin / 0.15);
    const sheet = (dx = 0, dy = 0) => (q) => {
      q.moveTo(-500 + dx, -70 + dy);
      q.lineTo(500 + dx, -70 + dy);
      q.lineTo(500 + dx, 420 + dy);
      q.quadraticCurveTo(470 + dx, 486 + dy, 400 + dx, 490 + dy);
      q.lineTo(-500 + dx, 490 + dy);
      q.closePath();
    };
    form(c, sheet(lift, lift * 1.5), 'rgba(24,16,64,.42)');
    body(c, sheet(), '#ffd768', fade(-520, -120, 260, 340, '#fff6c8', 0.95), fade(520, 520, 60, 200, '#e58f3c', 0.75), rim(sheet(), '#fffbe0', 10, 0.8));
    form(c, [[500, 420], [400, 490], [418, 412]], '#c9762c', fade(420, 412, 480, 470, '#ffe9a6', 0.8));
    type(c, lines[0], 0, 232, { size: 176, font: 'sans', weight: 800, sp: 4, align: 'center', color: '#241650' });
    type(c, lines[1], 0, 368, { size: 80, font: 'sans', weight: 700, sp: 5, align: 'center', color: '#5a2a5e' });
    if (pin > -0.18) {
      const up = pin < 0 ? lin(0, -0.18, pin) : 0;
      const [px, py] = [mix(0, 60, up), mix(0, -340, up)];
      form(c, (q) => q.ellipse(px + 24 + 60 * up, 22 + 60 * up, 40, 26, 0.5, 0, 7), `rgba(40,20,60,${0.45 * (1 - 0.6 * up)})`);
      const head = (q) => q.arc(px, py - 6, 42, 0, 7);
      body(c, head, '#c98a2e', fade(px - 40, py - 46, px + 10, py + 6, '#fff4c4', 0.95), fade(px + 40, py + 40, px, py, '#6b3420', 0.85));
      body(c, (q) => q.arc(px - 6, py - 14, 22, 0, 7), '#f2b545', fade(px - 26, py - 34, px + 8, py - 8, '#fffbe4', 0.95));
      const ringOut = clamp(pin / 0.4);
      if (pin > 0 && ringOut < 1) { c.strokeStyle = `rgba(255,248,214,${0.8 * (1 - ringOut)})`; c.lineWidth = 10 * (1 - ringOut) + 1; c.beginPath(); c.arc(0, 0, 50 + 130 * ringOut, 0, 7); c.stroke(); }
    }
  }, rot + 0.16 * fall + loose);
}
