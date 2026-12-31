// My own part (5.52), the machine that is made of notes (5.53, 5.54), and the pay that goes back (5.55).
import { art, clamp, form, halo, lin, mix, orb, P, personF, personS, personT, q4, rgba, ring, s2, script, scrawl, sh, STRIDE, type, W, words, xo } from '../../../../bausatz/index.mjs';
import { booth, BOOTH, boothPoint, chances, crowd, machine, placed, WHO } from './signs.mjs';
import { extra } from './s3b_parts.mjs';
import { filmed, masked, rect, settle, sleeveArm, track } from './s4_parts.mjs';
import { night, PRINT, SEA, sheet, smallPrint, under } from './s5b_parts.mjs';

// ── 5.52 · the curtains are drawn ──
const BOOTHS = ['claude', 'astra', 'gemini'].map((who, i) => ({ who, place: { x: 480 + i * 500, y: 850, h: 740 } }));
const pullAt = (s, i) => [s.w('next part') - 0.1, s.w('me talking') - 0.12, s.w('blame the') - 0.2][i];
export const curtainShot = filmed(track((s) => [[s.a - 0.7, 760, 520, 1.2], [s.w('next part'), 820, 520, 1.14, (u) => u], [s.w('me talking') + 0.3, 1050, 520, 1.12], [s.w('blame the') + 0.4, 1330, 530, 1.16], [s.b + 0.7, 1400, 540, 1.3, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(night('hall of the booths', 2800, 1400, [[1180, 960, 620, 1.6, 0.46]], { seed: 552 }), -240, -160);
  form(ctx, rect(-240, 850, 2800, 400), '#123044', sh(1000, 840, 1000, 1080, '#6fb0a0', 0.5));
  const dark = settle(s.w('blame the'), s.w('machines for') + 0.3, t);
  BOOTHS.forEach(({ who, place }, i) => {
    const from = pullAt(s, i);
    const open = 1 - q4(lin(from, from + 0.55, t));
    under(ctx, place.x, place.y + 6, 250, 0.5, 0.1);
    booth(ctx, place.x, place.y, place.h, { who, name: 1 - lin(from + 0.3, from + 0.6, t), open, on: 1 - 0.75 * dark, seep: 0.7 * (1 - dark), t: t + i * 3 + 6 * (1 - open) * Math.exp(-2 * Math.max(0, t - from - 0.5)), pose: { arms: 'reach', raise: 0.6 + 0.2 * Math.sin(t * 6 + i), turn: -0.4 + 0.5 * i, talk: 0.7 * open, tilt: 0.08 * Math.sin(t * 2 + i) } });
  });
  // you go along and close one after the other
  const h = 620;
  const stops = BOOTHS.map(({ place }) => place.x - 88);
  const legs = [[s.a - 0.9, pullAt(s, 0) - 0.05, stops[0] - 330, stops[0]], [pullAt(s, 0) + 0.5, pullAt(s, 1) - 0.02, stops[0], stops[1]], [pullAt(s, 1) + 0.5, pullAt(s, 2) - 0.02, stops[1], stops[2]]];
  let [x, way, amp] = [stops[0] - 330, 0, 0];
  for (const [t0, t1, x0, x1] of legs) { const u = lin(t0, t1, t); if (u > 0) { const now = mix(x0, x1, mix(u, s2(u), 0.7)); way += now - x0; x = now; amp = Math.max(amp * (u >= 1 ? 1 : 0), Math.min(1, 6 * u, 6 * (1 - u))); } }
  const turn = settle(pullAt(s, 2) + 0.5, pullAt(s, 2) + 1, t);
  x += 60 * turn;
  const ground = 936;
  if (dark > 0) { ctx.save(); ctx.globalAlpha *= dark; form(ctx, rect(-300, -200, 2900, 1500), rgba(SEA.ink, 0.62)); form(ctx, [[x - 70, -200], [x + 90, -200], [x + 330, ground + 40], [x - 300, ground + 40]], null, sh(0, -200, 0, ground + 60, rgba('#ffe8b0', 0.75), 0.45)); form(ctx, (q) => q.ellipse(x + 14, ground + 10, 320, 46, 0, 0, 7), rgba('#ffdf9a', 0.4)); ctx.restore(); }
  under(ctx, x, ground, 90, 0.55);
  if (turn > 0) personT(ctx, x, ground, h, { t, look: WHO.you.look, u: turn, side: 1, l: 0.7, r: 0.8, shade: 0.6 });
  else {
    const pulling = BOOTHS.findIndex((_, i) => t > pullAt(s, i) - 0.18 && t < pullAt(s, i) + 0.6);
    personS(ctx, x, ground, h, { t, ph: way / (STRIDE * h), amp, arms: pulling < 0 ? 'down' : 'none', turn: 0.9, l: 0.5, r: 0.8, front: 1, shade: 0.65, lean: pulling < 0 ? 0 : -0.05 });
    if (pulling >= 0) {
      const from = pullAt(s, pulling);
      const open = 1 - q4(lin(from, from + 0.55, t));
      const [wx, , ww] = BOOTH.window;
      const [cx, cy] = boothPoint(BOOTHS[pulling].place, wx + ww * (1 - 0.74 * s2(open)), 380);
      const k = h / 1000;
      const up = settle(from - 0.18, from, t) * (1 - settle(from + 0.45, from + 0.6, t));
      const goal = [mix(x + 60 * k, Math.min(cx, x + 330 * k), up), mix(ground - 470 * k, cy, up)];
      sleeveArm(ctx, [[x + 10 * k, ground - 745 * k], [mix(x, goal[0], 0.5) - 6, mix(ground - 640 * k, goal[1], 0.5) + 50 * k], goal], h, WHO.you.look, { lit: 0.6 });
    }
  }
}, (t, s) => [960, 520, 1300, 0.4]);

// ── 5.53 to 5.55 · what it is made of ──
const M = { x: 960, y: 400, r: 330 };
/** Only words that were said before, everything else is a small drawing */
const TEXTS = ['how to fix a toilet', 'the answer', 'the bottom seal', 'manual', 'review', 'for nothing', 'deadline'];
const PAPERS = ['#e9ddbd', '#f0e4c4', '#d5e6da', '#ecd3ac', '#dcd6ea', '#cfe2ea'];
const INKS = ['#2b46a8', '#2a2146', '#7a3f2a', '#1f6a5c', '#5a3a8a'];
/** What somebody drew on a note, 100 px high round the origin */
const DOODLES = [
  (c) => { c.rect(-24, -44, 48, 88); c.moveTo(12, -8); c.lineTo(12, 10); c.moveTo(-34, 52); c.lineTo(34, 52); }, // a shower door
  (c) => { c.moveTo(0, -44); c.quadraticCurveTo(34, 4, 24, 22); c.arc(0, 20, 25, 0.1, Math.PI - 0.1); c.quadraticCurveTo(-34, 4, 0, -44); }, // a drop
  (c) => { for (let n = 0; n <= 10; n++) { const a = -Math.PI / 2 + (n * Math.PI) / 5; const r = n % 2 ? 20 : 46; c.lineTo(r * Math.cos(a), r * Math.sin(a)); } }, // the one star
  (c) => { c.moveTo(-50, -10); c.bezierCurveTo(-20, -30, 20, 10, 50, -10); c.moveTo(-50, 12); c.bezierCurveTo(-20, -8, 20, 32, 50, 12); c.moveTo(0, 26); c.lineTo(0, 50); }, // the seal
  (c) => { c.moveTo(-50, 14); c.lineTo(34, 14); c.moveTo(10, -10); c.lineTo(38, 14); c.lineTo(10, 38); c.moveTo(-50, -26); c.lineTo(0, -26); }, // this way
  (c) => { c.arc(-26, 0, 22, 0.6, 5.7); c.moveTo(-6, -9); c.lineTo(48, -9); c.lineTo(48, 9); c.lineTo(-6, 9); }, // a spanner
];
/** The disc made of notes, `per` of them in a column: size px wide. near = the notes can be read, so none lies on another one's writing */
const mosaic = (key, size, per, near) => art(`129f notes ${key}`, size, size, (c) => {
  const step = size / per;
  const lane = 1.5; // a note is half as wide again as it is high
  const v = chances(554 + per, 4000);
  form(c, rect(0, 0, size, size), '#0f5a78');
  let n = 0;
  for (let row = -1; row <= per; row++) for (let i = -1; i <= per; i++) {
    n++;
    const slip = near ? 0.05 : 0.12;
    const [x, y] = [(i + 0.5 + 0.5 * (row % 2) + slip * (v[n] - 0.5)) * step * lane, (row + 0.5 + (near ? 0.05 : 0.24) * (v[n + 1500] - 0.5)) * step];
    if (x < -step * lane || x > size + step * lane) continue;
    const wide = step * lane * (near ? 0.9 : 1.0 + 0.06 * v[n + 700]);
    const high = step * (near ? 0.86 : 0.96);
    placed(c, x, y, 1, (v[n + 900] - 0.5) * (near ? 0.1 : 0.24), (q) => {
      q.fillStyle = rgba('#052036', 0.42); q.fillRect(-wide / 2 + step * 0.05, -high / 2 + step * 0.06, wide, high);
      const paper = PAPERS[Math.floor(v[n + 300] * 6)];
      const ink = INKS[Math.floor(v[n + 1100] * 5)];
      if (near) form(q, rect(-wide / 2, -high / 2, wide, high), paper, sh(-wide / 2, -step * 0.6, wide * 0.2, step * 0.3, '#fffaf0', 0.6), sh(wide * 0.6, step * 0.6, 0, 0, '#7f8fb0', 0.4));
      else { q.fillStyle = paper; q.fillRect(-wide / 2, -high / 2, wide, high); }
      if (near) {
        const pair = (row + i + 40) >> 1; // a word and a drawing take turns, and no word stands next to itself
        if ((row + i + 40) % 2) { const text = TEXTS[(pair + row * 2 + 7) % 7]; const xh = Math.min(step * 0.17, (wide * 0.8) / script(text).w); scrawl(q, text, (-script(text).w * xh) / 2, step * 0.02, xh, { color: ink, lw: 0.16 }); }
        else { q.save(); q.translate(0, -step * 0.1); q.scale(step / 200, step / 200); Object.assign(q, { strokeStyle: ink, lineWidth: 7, lineCap: 'round', lineJoin: 'round' }); q.beginPath(); DOODLES[(pair + row * 2 + 6) % 6](q); q.stroke(); q.restore(); }
      }
      q.fillStyle = rgba(ink, near ? 0.45 : 0.75);
      for (let l = 0; l < (near ? 1 + (n % 2) : 3); l++) q.fillRect(-wide * 0.4, (near ? step * 0.24 : -step * 0.28) + l * step * (near ? 0.085 : 0.2), wide * (0.45 + 0.35 * v[(n * 3 + l) % 4000]), step * (near ? 0.022 : 0.06));
    });
  }
}, 1);
const saucerArt = (c) => { // 400 × 110
  form(c, (q) => q.ellipse(200, 62, 190, 42, 0, 0, 7), '#8fb4b4', sh(0, 20, 220, 90, '#ffffff', 0.9), sh(400, 120, 240, 50, '#2b5a6a', 0.8));
  form(c, (q) => q.ellipse(200, 56, 128, 24, 0, 0, 7), '#5f8c92', sh(80, 90, 260, 40, '#e8fff4', 0.7));
};
/** Everyone else: small groups at three distances, nobody in a row */
const PEOPLE = Array.from({ length: 25 }, (_, i) => { const deep = i === 11 ? 2.6 : [2, 0, 1, 2, 1, 0, 2][i % 7]; const v = chances(560 + i, 3); return { i, deep, x: -20 + i * 82 + 46 * (v[0] - 0.5), y: 1604 + deep * 62 + 26 * v[1], h: 330 + deep * 62 + 56 * v[2] }; }).sort((a, b) => a.y - b.y);
export const notesShot = filmed(track((s) => [[s.a - 0.7, 880, 480, 1.0], [s.w('make good') + 0.1, 900, 480, 1.08, (u) => u], [s.w('but a') - 0.05, 940, 440, 1.16, (u) => u], [s.w('it can') + 0.3, 1040, 370, 5.2], [s.w('came from') + 0.4, 990, 400, 4.4, (u) => u], [s.w('never seen') + 0.1, 960, 505, 1.0], [s.w('a cent') + 0.2, 960, 520, 1.09, (u) => u], [s.w('goes back') + 0.25, 960, 868, 0.64], [s.w('back pay') + 0.2, 960, 880, 0.655], [s.b + 0.8, 960, 884, 0.67, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(night('notes room', 3000, 2600, [[1500, 900, 620, 1.3, 0.5], [1500, 2050, 560, 1.8, 0.42]], { seed: 553, den: 0.5 }), -540, -500, 3000, 2600);
  const clear = lin(s.w('but a') - 0.1, s.w('of what') + 0.35, t);
  const { x, y, r } = M;
  // it hangs from the ceiling, under it a board
  for (const dx of [-150, 150]) form(ctx, rect(x + dx - 5, -600, 10, 700), '#2b6a72', sh(x + dx - 8, 0, x + dx + 5, 0, SEA.mint, 0.7));
  form(ctx, rect(-540, 880, 3000, 40), '#2b6a72', sh(0, 872, 0, 912, SEA.foam, 0.8));
  form(ctx, rect(-540, 920, 3000, 612), '#0b1d36', sh(960, 910, 960, 1200, '#1f5a6a', 0.7));
  // the machine
  const pay = lin(s.w('goes back') - 0.35, s.w('call that') + 0.2, t);
  halo(ctx, x, y, r * 2, P.c2, 0.55 * (1 - 0.5 * clear));
  if (clear < 1) machine(ctx, x, y, r * (1 - 0.01 * ring(t - s.w('the thing'), 3, 5)), { t, glow: 0.7, den: 2 });
  if (clear > 0) {
    const zoom = ctx.getTransform().a / (ctx.canvas.width / W);
    const nearer = lin(1.9, 2.9, zoom);
    masked(ctx, (q) => q.arc(x, y, r, 0, 7), (c) => {
      // the shell goes like breath from a pane, starting at your hand
      c.save(); c.beginPath(); c.arc(x - r * 0.9, y + r * 0.3, 2.3 * r * q4(clear), 0, 7); c.clip();
      const turn = 0.02 * Math.sin(t * 0.7);
      placed(c, x, y, 1, turn, (q) => {
        if (nearer < 1) q.drawImage(mosaic('far', 1400, 34, false), -r * 1.06, -r * 1.06, r * 2.12, r * 2.12);
        if (nearer > 0) { q.save(); q.globalAlpha *= nearer; q.drawImage(mosaic('near', 2600, 15, true), -r * 1.06, -r * 1.06, r * 2.12, r * 2.12); q.restore(); }
      });
{ // a smooth round shade, grain would be as large as the notes in the close-up
        const shade = c.createRadialGradient(x - r * 0.18, y - r * 0.22, r * 0.2, x, y, r);
        for (const [at, dark] of [[0, 0], [0.45, 0.16], [0.8, 0.55], [1, 0.9]]) shade.addColorStop(at, rgba('#062a4a', dark));
        c.fillStyle = shade; c.fillRect(x - r, y - r, 2 * r, 2 * r);
      }
      if (pay > 0) { // gold runs down along the notes
        const v = chances(556, 60);
        c.save(); Object.assign(c, { strokeStyle: P.g1, lineWidth: 5, lineCap: 'round', lineJoin: 'round' });
        for (let i = 0; i < 20; i++) { const px = x + r * ((i + 0.5 + 0.7 * (v[i] - 0.5)) / 10 - 1) * 0.95; const run = clamp(pay * 1.7 - 0.7 * v[i + 20]); if (run <= 0) continue; c.beginPath(); for (let n = 0; n <= 12 * run; n++) c.lineTo(px + (n % 2 ? 9 : -9) * (0.4 + v[i + 30]) + (x - px) * 0.35 * (n / 12) ** 2, y - r + (n / 12) * 2 * r); c.stroke(); }
        c.restore();
      }
      c.restore();
    });
    ctx.save(); Object.assign(ctx, { strokeStyle: rgba(P.c0, 0.8), lineWidth: 6 }); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.restore();
  }
  // what it cost you
  const paid = 1 - settle(s.w('but a') - 0.1, s.w('of what'), t);
  if (paid > 0) placed(ctx, x + 150, y + 90, 1, 0.09 + 0.05 * Math.sin(t * 2.3) + 0.12 * ring(t - s.w('the thing'), 3, 4), (c) => { c.globalAlpha *= paid; sheet(c, -90, 0, 220, 250, { off: 10 }); type(c, 'PAID', 20, 92, { size: 78, align: 'center', color: PRINT }); smallPrint(c, -62, 130, 164, 4, { step: 26, thick: 7, seed: 2 }); form(c, rect(-6, -20, 52, 38), rgba('#ffe9a8', 0.8)); });
  // the saucer under it: empty
  under(ctx, x, 890, 170, 0.5, 0.12);
  ctx.drawImage(art('129f saucer', 400, 110, saucerArt, 2), x - 160, 806, 320, 88);
  const shine = lin(s.w('never seen'), s.w('a cent') + 0.3, t); if (shine > 0 && shine < 1) form(ctx, (q) => q.ellipse(mix(x - 90, x + 90, shine), 848, 24, 6, 0, 0, 7), rgba('#ffffff', 0.7 * Math.sin(Math.PI * shine)));
  // you pat it
  const away = settle(s.w('but a') - 0.2, s.w('of what') + 0.3, t);
  if (away < 1) {
    const h = 640;
    const k = h / 1000;
    const [px, py] = [470 - 260 * away, 884];
    const pat = Math.max(0, Math.sin((t - s.a) * 7.4)) * lin(s.a - 0.2, s.a, t) * (1 - lin(s.w('and you'), s.w('and you') + 0.3, t));
    ctx.save(); ctx.globalAlpha *= 1 - away;
    under(ctx, px, py, 90, 0.5);
    personS(ctx, px, py, h, { t, arms: 'none', lean: -0.03, turn: 0.85, nod: 0.15, l: 0.4, r: 1, front: 1, shade: 0.65 });
    const goal = [x - r * 0.93 - 26 * pat, y + r * 0.32 - 34 * pat];
    sleeveArm(ctx, [[px + 10 * k, py - 745 * k], [mix(px, goal[0], 0.5), mix(py - 700 * k, goal[1], 0.5) + 60 * k], goal], h, WHO.you.look, { lit: 0.7 });
    ctx.restore();
  }
  // everyone else, below. The gold comes back to them
  if (t > s.w('a cent')) {
    const rain = lin(s.w('goes back') - 0.1, s.w('call that') + 0.1, t);
    form(ctx, rect(-540, 1530, 3000, 700), '#0d2a42', sh(960, 1520, 960, 1800, '#3f8f8a', 0.4));
    const v = chances(557, 60);
    ctx.save(); ctx.globalAlpha *= 1 - 0.62 * settle(s.w('back pay') - 0.3, s.w('back pay') + 0.1, t); Object.assign(ctx, { lineCap: 'round', lineWidth: 9, strokeStyle: P.g2 });
    PEOPLE.forEach(({ x: px, y: py, h, i }) => {
      const go = q4(clamp(rain * 1.8 - 0.8 * v[i]));
      if (go <= 0) return;
      const from = [x + (px - x) * 0.1, 925];
      const goal = [px + 46, py - h * 0.66];
      ctx.beginPath();
      for (let n = 0; n <= 24; n++) { const u = (n / 24) * go; ctx.lineTo(mix(from[0], goal[0], s2(u)), mix(from[1], goal[1], u) + 40 * Math.sin(Math.PI * u) * (v[i + 20] - 0.5)); }
      ctx.stroke();
    });
    ctx.restore();
    form(ctx, (q) => q.ellipse(x, 916, 250 * lin(0, 0.3, rain), 20, 0, 0, 7), P.g1, sh(0, 896, 0, 930, P.g0, 0.9));
    for (const { x: px, y: py, h, i } of PEOPLE) {
      const got = xo(lin(0.8, 1, clamp(rain * 1.8 - 0.8 * v[i])));
      const who = i === 11 ? WHO.leandra : i === 16 ? WHO.tomas : i === 6 ? WHO.nikisha : crowd(i);
      if (got > 0) halo(ctx, px + 40, py - h * 0.66, 150, P.amber, 0.6 * got);
const sway = 0.012 * Math.sin(t * 1.4 + i * 1.9);
      const pose = (on) => (c) => personF(c, 0, 0, 1000, { t: 0, ...who, arms: 'hold', raise: on ? 0.6 : 0.25, nod: on ? 0.25 : 0, turn: 0.3 * Math.sin(i * 3), l: 0.4, r: on ? 0.8 : 0.4, shade: 0.6, thing: on ? (q) => form(q, rect(-60, -84, 120, 84), P.g2, sh(-60, -90, 40, 0, P.g0, 0.9)) : null });
      if (got < 1) extra(ctx, `f backpay ${i}`, px, py, h, sway, pose(false));
      if (got > 0) { ctx.save(); ctx.globalAlpha *= Math.min(1, got); extra(ctx, `f backpay gold ${i}`, px, py - 14 * Math.sin(Math.PI * Math.min(1, got)), h, sway, pose(true)); ctx.restore(); }
    }
    ctx.save(); Object.assign(ctx, { shadowColor: SEA.ink, shadowBlur: 40 });
    words(ctx, t, [{ w: 'BACK', t: s.w('back pay') }, { w: 'PAY', t: s.w('back pay') + 0.24 }], 960, 1136, { size: 220, align: 'center', color: '#fff6d8' });
    ctx.restore();
  }
}, (t, s) => [960, 480, 1500, 0.3]);
