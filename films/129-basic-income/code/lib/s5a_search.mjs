// Chapter 5 begins at night: three lights go looking (5.01), a poster on a lamp post (5.02, 5.03), and the glass door from very close (5.04 to 5.06).
import { art, form, halo, H, lin, mix, orb, osc, plate, rgba, ring, s2, sh, stage, type, W } from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { aiFigure, chances, machine, mug, placed, TONE, WHO } from './signs.mjs';
import { above, flatOn } from './s2_parts.mjs';
import { filmed, ground, INK, pool, rect, settle, track } from './s4_parts.mjs';

export const NIGHT = { ink: '#060b1a', deep: '#0c1630', slate: '#182a4e', steel: '#33507e', glass: '#4f9a92', mint: '#a9e4d2', fog: '#8fa9c8' };
/** A cone of light on level or upright ground: from a point to an ellipse. Soft at its sides, strongest where it begins */
export function beam(ctx, [x, y], [tx, ty], reach, { colour = '#8fe6ff', a = 0.6, flat = 1 } = {}) {
  const turn = Math.atan2(ty - y, tx - x);
  const [nx, ny] = [-Math.sin(turn), Math.cos(turn) * flat];
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const [wide, part] of [[1, 0.4], [0.78, 0.35], [0.52, 0.35]]) {
    const light = ctx.createLinearGradient(x, y, tx, ty);
    light.addColorStop(0, rgba(colour, a * part));
    light.addColorStop(1, rgba(colour, a * part * 0.45));
    ctx.fillStyle = light;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(tx + nx * reach * wide, ty + ny * reach * wide);
    ctx.lineTo(tx - nx * reach * wide, ty - ny * reach * wide);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

// ── 5.01 · each one alone ──
const plainArt = () => ground('night plain', (x, y) => 0.08 + 0.5 * pool(1150, 560, 620, 1.7)(x, y), [[0, NIGHT.ink], [0.4, '#101d3d'], [1, '#2c4776']], { seed: 501 });
const SEEKERS = [ // where each booth stands, where its figure goes, in metres
  { who: 'claude', name: 'CLAUDE', x: -0.6, y: 0.5, dir: [-0.95, 0.75], from: 0 },
  { who: 'chatgpt', name: 'ASTRA', x: 2.1, y: -0.5, dir: [0.75, -0.8], from: 0.25 },
  { who: 'gemini', name: 'GEMINI', x: 4.7, y: 0.6, dir: [1, 0.5], from: 0.12 },
];
const searchCam = (t, s) => above({ tilt: mix(0.62, 0.74, lin(s.a, s.b, t)), rot: mix(-0.24, -0.1, lin(s.a - 0.5, s.b + 0.6, t)), k: mix(168, 134, lin(s.a, s.b + 0.4, t)), at: [2.05, 0.15], px: [960, 540] });
const walkOf = (seeker, t, s) => { const u = lin(s.a - 0.5 + seeker.from, s.b + 0.8, t); const far = 0.7 + 1.25 * u; return { u, x: seeker.x + seeker.dir[0] * far, y: seeker.y + seeker.dir[1] * far + 0.35 }; };
export function searchShot(ctx, t, s) {
  const S = searchCam(t, s);
  ctx.drawImage(plainArt(), 0, 0);
  // dark boards, as far as one can see
  ctx.save();
  ctx.strokeStyle = rgba('#050916', 0.55);
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  const v = chances(502, 200);
  for (let row = -14; row < 15; row++) { const y = row * 0.62; ctx.moveTo(...S.p(-14, y)); ctx.lineTo(...S.p(18, y)); for (let i = 0; i < 12; i++) { const x = -14 + i * 2.8 + 2.4 * v[(row + 14) * 6 % 200]; ctx.moveTo(...S.p(x, y)); ctx.lineTo(...S.p(x, y + 0.62)); } }
  ctx.stroke();
  ctx.restore();
  const places = SEEKERS.map((seeker) => ({ seeker, ...walkOf(seeker, t, s) }));
  const on = lin(s.a - 0.1, s.a + 0.25, t);
  for (const { seeker, x, y } of places) { // the light lies on the ground
    const sweep = 0.22 * Math.sin(t * 1.5 + seeker.from * 9);
    const [dx, dy] = [seeker.dir[0] * Math.cos(sweep) - seeker.dir[1] * Math.sin(sweep), seeker.dir[0] * Math.sin(sweep) + seeker.dir[1] * Math.cos(sweep)];
    const [a, b] = [S.p(x + dx * 0.3, y + dy * 0.3, 0.75), S.p(x + dx * 3.2, y + dy * 3.2, 0)];
    beam(ctx, a, b, 0.95 * S.k, { a: 0.85 * on, flat: 0.8 });
    halo(ctx, ...b, 1.15 * S.k, '#7fe0f4', 0.6 * on, { flat: 0.62 });
  }
  const list = [...SEEKERS.map((seeker) => ({ y: seeker.y + 0.35, booth: seeker })), ...places.map((place) => ({ y: place.y, place }))].sort((a, b) => a.y - b.y);
  for (const { booth, place } of list) {
    if (booth) {
      const { x, y } = booth;
      const [w, d, h] = [1.15, 0.8, 1.9];
      form(ctx, flatOn(S, [[x - w / 2, y + d / 2], [x + w / 2, y + d / 2], [x + w / 2 + 1.1, y + d / 2 + 0.55], [x - w / 2 + 1.1, y + d / 2 + 0.55]]), rgba('#03060f', 0.55));
      S.box(ctx, [x - w / 2, y - d / 2, 0], [w, d, h], ['#3e5f9c', '#1d3266', '#122148']);
      S.side(ctx, 'y', y + d / 2, (c) => { // the open front, still lit, nobody in it
        form(c, rect(x - w / 2 + 0.1, -1.5, w - 0.2, 1.5), '#0f4a66');
        c.fillStyle = rgba('#7fdcf0', 0.55);
        c.fillRect(x - w / 2 + 0.24, -1.42, w - 0.48, 1.42);
        form(c, rect(x - w / 2 + 0.1, -1.5, 0.2, 1.42), '#2f4a90');
      });
      const [lx, ly] = S.p(x, y + d / 2, 1.6);
      type(ctx, booth.name, lx, ly, { size: 27, font: 'sans', weight: 700, sp: 1, align: 'center', color: '#d8ecf6' });
      halo(ctx, ...S.p(x, y + d / 2 + 0.3), 0.9 * S.k, '#4fc6e0', 0.45, { flat: 0.5 });
    } else {
      const { seeker, x, y, u } = place;
      const [px, py] = S.p(x, y);
      const high = 1.5 * S.k;
      form(ctx, (q) => q.ellipse(px, py, 0.3 * S.k, 0.11 * S.k, 0, 0, 7), rgba('#03060f', 0.5));
      aiFigure(ctx, px, py, high, { who: seeker.who, t: t + seeker.from * 7, ph: u * 1.7, amp: Math.min(1, u * 8), back: seeker.dir[1] < 0 ? 1 : 0, arms: seeker.dir[1] < 0 ? 'down' : 'hold', raise: 0.3, flip: seeker.dir[0] < 0, turn: 0.35, thing: torch, glow: 0.8 });
    }
  }
}
const torch = (c) => { form(c, (q) => q.roundRect(-16, -34, 34, 76, 9), '#35476e', sh(-18, 0, 4, 0, '#c9dcf0', 0.8)); form(c, (q) => q.roundRect(-26, -62, 54, 32, 8), '#8fa6c4', sh(-28, 0, 4, 0, '#ffffff', 0.8)); };
/** The pool of light of the first one, for the way out */
export const poolOutline = (t, s) => { const S = searchCam(t, s); const seeker = SEEKERS[0]; const { x, y } = walkOf(seeker, t, s); const sweep = 0.22 * Math.sin(t * 1.5); const [cx, cy] = S.p(x + 3.2 * (seeker.dir[0] * Math.cos(sweep) - seeker.dir[1] * Math.sin(sweep)), y + 3.2 * (seeker.dir[0] * Math.sin(sweep) + seeker.dir[1] * Math.cos(sweep))); return Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * 2 * Math.PI - Math.PI / 2; return [Math.max(90, Math.min(W - 90, cx)) + 0.8 * S.k * Math.cos(a), Math.max(90, Math.min(H - 90, cy)) + 0.5 * S.k * Math.sin(a)]; }); };

// ── 5.02, 5.03 · missing: your pay ──
const streetArt = () => art('129e night street', 2300, 1300, (c) => { // origin −190 / −110
  c.drawImage(plate(2300, 1300, (x, y) => 0.06 + 0.34 * pool(1500, 520, 620, 1.1)(x, y) + (y > 1010 ? 0.12 * pool(1350, 1080, 300, 3)(x, y) : 0), [[0, NIGHT.ink], [0.35, '#14234a'], [1, '#4b73a4']], { grain: 0.26, seed: 502 }), 0, 0);
  const v = chances(503, 60);
  for (let i = 0; i < 12; i++) { const [x, top] = [i * 200 - 30, 250 + 260 * v[i]]; form(c, rect(x, top, 206, 780), i % 2 ? '#101c3c' : '#0d1733', sh(x + 220, 0, x + 60, 0, '#050916', 0.7)); for (let k = 0; k < 8; k++) if (v[i * 3 + k] > 0.76) form(c, rect(x + 34 + (k % 2) * 84, top + 50 + Math.floor(k / 2) * 110, 46, 64), '#4a4a5e'); }
  form(c, rect(0, 1010, 2300, 300), '#13213f', sh(1500, 1000, 1400, 1140, '#5b83ac', 0.6), sh(0, 1300, 0, 1150, NIGHT.ink, 0.8));
}, 1);
const POSTER = { x: 1310, y: 430, w: 520, h: 640 };
const posterFront = () => art('129e poster', 520, 640, (c) => {
  form(c, rect(4, 4, 512, 632), '#e4dac0', sh(-40, -40, 330, 420, '#fffaf0', 0.95), sh(560, 680, 330, 400, '#8d8196', 0.65));
  type(c, 'MISSING', 260, 138, { size: 122, align: 'center', color: INK });
  form(c, rect(48, 164, 424, 6), INK);
  form(c, rect(96, 196, 328, 226), '#8b8fae', sh(80, 190, 270, 320, '#c4c9de', 0.8)); // the picture of an envelope that is not there any more
  for (let i = 0; i < 26; i++) { const p = i / 26; const per = 2 * (232 + 140); const at = p * per; const pt = (q) => (q < 232 ? [144 + q, 238] : q < 372 ? [376, 238 + q - 232] : q < 604 ? [376 - (q - 372), 378] : [144, 378 - (q - 604)]); const [a, b] = [pt(at), pt(Math.min(per - 1, at + 15))]; c.strokeStyle = '#f4eedd'; c.lineWidth = 6; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); }
  type(c, 'YOUR PAY', 260, 532, { size: 96, align: 'center', color: INK });
  for (let i = 0; i < 9; i++) form(c, rect(44 + i * 50, 560, 3, 76), rgba(INK, 0.55));
}, 2);
const posterBack = () => art('129e poster back', 520, 640, (c) => {
  form(c, rect(4, 4, 512, 632), '#d8ccb2', sh(-40, -40, 330, 420, '#f6eeda', 0.9), sh(560, 680, 330, 400, '#7d7290', 0.7));
  // an arrow folded out of paper: three facets
  const arrow = [[70, 270], [290, 270], [290, 180], [462, 330], [290, 480], [290, 390], [70, 390]];
  form(c, arrow.map(([x, y]) => [x + 14, y + 22]), rgba('#3a2f4e', 0.4));
  form(c, arrow, '#c4892f', sh(60, 250, 300, 330, '#ffe39a', 0.95));
  form(c, [[290, 180], [462, 330], [290, 330]], '#ffe6a2');
  form(c, [[290, 480], [462, 330], [290, 330]], '#9a6322');
  form(c, [[70, 330], [290, 330], [290, 390], [70, 390]], '#a86f28');
}, 2);
export const posterShot = filmed(track((s) => [[s.a - 0.7, 1080, 520, 1.12], [s.a + 0.6, 1070, 510, 1.1, (u) => u], [s.w('pay was') + 0.3, 1060, 490, 1.16], [s.b + 0.7, 1060, 476, 1.19, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(streetArt(), -190, -110);
  const found = settle(s.a + 0.05, s.w('kept saying') + 0.1, t);
  const flip = settle(s.w('Gone where') - 0.16, s.w('where') + 0.12, t);
  const { x, y, w, h } = POSTER;
  const aim = [mix(900, x - 40, found), mix(780, y + 40, found) + 6 * Math.sin(t * 2)];
  form(ctx, rect(x - 34, -200, 68, 1260), '#24365c', sh(x - 40, 0, x + 4, 0, '#7f9fc8', 0.75), sh(x + 40, 0, x + 6, 0, NIGHT.ink, 0.8)); // the post
  form(ctx, (q) => q.roundRect(x - 62, 990, 124, 60, 10), '#24365c', sh(x - 66, 0, x, 0, '#7f9fc8', 0.7));
  form(ctx, (q) => q.ellipse(x + 120, 1052, 260, 14, 0, 0, 7), rgba(NIGHT.ink, 0.6));
  const from = [688, 640];
  beam(ctx, from, aim, 330, { a: 0.75 });
  const angle = Math.PI * flip;
  const narrow = Math.max(0.02, Math.abs(Math.cos(angle)));
  placed(ctx, x, y, 1, -0.03 + 0.02 * Math.sin(t * 1.4) + 0.05 * ring(t - s.w('where') - 0.05, 2.4, 3), (c) => {
    c.transform(narrow, 0.16 * Math.sin(angle), 0, 1, 0, 0);
    form(c, rect(-w / 2 + 22, -h / 2 + 30, w, h), rgba(NIGHT.ink, 0.5));
    c.drawImage(angle < Math.PI / 2 ? posterFront() : posterBack(), -w / 2, -h / 2, w, h);
    const dim = 0.62 * (1 - found);
    if (dim > 0.01) { c.fillStyle = rgba(NIGHT.ink, dim); c.fillRect(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6); }
  });
  if (flip < 0.02) for (const dy of [-h / 2 + 22]) form(ctx, (q) => q.arc(x, y + dy, 11, 0, 7), TONE.brass[0], sh(x - 12, y + dy - 12, x, y + dy, TONE.brass[1], 0.9));
  halo(ctx, x, y, 460, '#9fe8f6', 0.24 * found);
  const step = lin(s.a - 0.5, s.a + 0.7, t);
  aiFigure(ctx, mix(410, 560, s2(step)), 1040, 690, { who: 'claude', t, ph: step * 1.2, amp: Math.sin(Math.PI * step), arms: 'hold', raise: 0.42 + 0.04 * osc(t, 1), thing: torch, turn: 0.75, tilt: 0.12 * flip + 0.05, nod: 0.2, glow: 0.7 });
}, [1130, 480, 1450, 0.4]);

// ── 5.04 to 5.06 · through the glass ──
const DESKS = (() => { const list = []; for (let row = 0; row < 5; row++) for (const col of [-1, 0, 1]) list.push({ x: col * 3.1 + (col ? 0 : -0.35), z: 3.2 + row * 3.1, row, col }); return list.sort((a, b) => b.z - a.z); })();
const hallWall = () => ground('hall behind the glass', (x, y) => 0.12 + 0.4 * pool(960, 430, 560, 1.7)(x, y), [[0, NIGHT.ink], [0.4, '#122142'], [1, '#3e648e']], { seed: 504 });
const paneHands = () => art('129e hands on the glass', 1920, 1080, (c) => {
  for (const side of ['left', 'right']) {
    const at = side === 'left' ? [372, 700] : [1572, 684];
    const out = side === 'left' ? -1 : 1;
    halo(c, at[0], at[1] - 60, 330, '#bfeee0', 0.22);
    hand(c, at[0], at[1], 560, { side, pose: POSE.spread, yaw: 180, roll: out * 9, elbow: [at[0] + out * 190, 1700], look: WHO.you.look, l: side === 'left' ? 0.15 : 0.75, r: side === 'left' ? 0.75 : 0.15, top: 0.45, shade: 0.85 });
  }
}, 1);
const hallStage = (t, s) => stage({ x: 0.25 * Math.sin(t * 0.5), h: 1.72, d: 1.5 - 0.7 * lin(s.a - 0.5, s.b + 0.6, t), yh: 390, f: 1250 });
export function glassShot(ctx, t, s) {
  const S = hallStage(t, s);
  ctx.drawImage(hallWall(), 0, 0);
  form(ctx, [S.pt(-9, 0, 18), S.pt(9, 0, 18), S.pt(9, 0, 0.4), S.pt(-9, 0, 0.4)], '#12203f');
  const lights = s.w('lights') - 0.05;
  const lampOn = (row) => { const from = lights + 0.13 * (4 - row); return lin(from, from + 0.1, t) * (0.75 + 0.25 * (1 - Math.exp(-9 * Math.max(0, t - from)) * Math.cos(38 * (t - from)))); };
  // the hatch in the far wall, everything goes out there
  const [hx0, hy0] = S.pt(-2.7, 2.75, 18.2);
  const [hx1, hy1] = S.pt(2.7, 0.2, 18.2);
  form(ctx, rect(hx0, hy0, hx1 - hx0, hy1 - hy0), '#1f3a5c', orb((hx0 + hx1) / 2, (hy0 + hy1) / 2, hx1 - hx0, '#d8b46a', 0.6 * lampOn(4)));
  for (const { x, z, row, col } of DESKS) {
    const on = lampOn(row);
    const mine = row === 0 && col === 0;
    const k = S.k(z);
    if (on > 0) { ctx.save(); ctx.globalAlpha *= on; form(ctx, (q) => { const [px, py] = S.pt(x, 0, z + 0.2); q.ellipse(px, py, 1.45 * k, 0.32 * k, 0, 0, 7); }, null, orb(...S.pt(x, 0, z + 0.2), 1.4 * k, '#d9c08a', 0.75)); ctx.restore(); }
    const [l, top] = S.pt(x - 1.0, 0.76, z);
    const [r] = S.pt(x + 1.0, 0.76, z);
    const [bl, bt] = S.pt(x - 1.0, 0.76, z + 0.9);
    const [br] = S.pt(x + 1.0, 0.76, z + 0.9);
    const [, foot] = S.pt(x, 0, z);
    form(ctx, rect(l + 0.08 * k, top, 0.07 * k, foot - top), '#1a2947');
    form(ctx, rect(r - 0.15 * k, top, 0.07 * k, foot - top), '#1a2947');
    form(ctx, [[bl, bt], [br, bt], [r, top], [l, top]], mixTone('#22365c', '#d8b57a', on));
    form(ctx, rect(l, top, r - l, 0.07 * k), mixTone('#16243f', '#8a6238', on));
    // a machine at every desk
    const [dx, dy] = S.pt(x + 0.05, 1.12, z + 0.5);
    const work = Math.sin(t * (5 + row * 0.6) + col * 2 + row);
    machine(ctx, dx + 0.05 * k * work, dy, (mine ? 0.36 : 0.3) * k, { t: t + row, on: 1, glow: 0.35, den: mine ? 1 : 0.5 });
    for (let i = 0; i < 3; i++) { const u = (t * 0.9 + i / 3 + row * 0.2) % 1; const [px, py] = S.pt(x - 0.75 + 1.5 * u, 0.79, z + 0.25); ctx.save(); ctx.globalAlpha *= Math.min(1, 7 * u, 7 * (1 - u)); form(ctx, [[px - 0.14 * k, py], [px + 0.14 * k, py], [px + 0.17 * k, py - 0.1 * k * (0.6 + Math.sin(Math.PI * u))], [px - 0.11 * k, py - 0.1 * k * (0.6 + Math.sin(Math.PI * u))]], '#e6ddc6'); ctx.restore(); }
    if (mine) { const [ux, uy] = S.pt(x + 0.66, 0.77, z + 0.12); mug(ctx, ux, uy, 0.2 * k, { t, den: 1 }); }
    const [cx, cy] = S.pt(x, 2.35, z + 0.45); // the lamp over it
    form(ctx, rect(cx - 2, -40, 4, cy + 40), '#0a1226');
    form(ctx, [[cx - 0.12 * k, cy], [cx + 0.12 * k, cy], [cx + 0.42 * k, cy + 0.26 * k], [cx - 0.42 * k, cy + 0.26 * k]], '#2f4872', sh(cx - 0.4 * k, 0, cx, 0, '#9fbbe0', 0.6));
    if (on > 0) { ctx.save(); ctx.globalAlpha *= on; form(ctx, [[cx - 0.4 * k, cy + 0.26 * k], [cx + 0.4 * k, cy + 0.26 * k], [cx + 1.15 * k, top], [cx - 1.15 * k, top]], rgba('#ffd98e', 0.13)); halo(ctx, cx, cy + 0.3 * k, 0.75 * k, '#ffd07a', 0.85); ctx.restore(); }
  }
  // "Your work": the light over your desk is a little stronger
  const mineOn = settle(s.w('Your work') - 0.1, s.w('Your work') + 0.3, t);
  if (mineOn > 0) halo(ctx, ...S.pt(-0.3, 1.1, 3.6), 1.5 * S.k(3.6), '#ffd890', 0.35 * mineOn);
  // the pane between it and us: its sheen, your breath, your hands
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const [x, w, a] of [[250, 130, 0.1], [420, 40, 0.09], [1240, 190, 0.08]]) form(ctx, [[x + 300, 0], [x + 300 + w, 0], [x + w - 120, H], [x - 120, H]], rgba('#8fd8cc', a));
  ctx.restore();
  const breath = 0.5 + 0.5 * Math.sin(t * 1.9 - 1);
  halo(ctx, 960, 960, 420 + 60 * breath, '#b8d8dc', 0.16 + 0.14 * breath, { flat: 0.55 });
  form(ctx, rect(0, 0, 54, H), '#0b142c', sh(60, 0, 20, 0, '#5b8f98', 0.8));
  form(ctx, rect(W - 54, 0, 54, H), '#0b142c', sh(W - 60, 0, W - 24, 0, '#5b8f98', 0.8));
  const lay = settle(s.a + 0.15, s.w('door') + 0.15, t);
  const lean = 6 * Math.sin(t * 1.9 - 1);
  ctx.save();
  ctx.translate(W / 2, H + 760 * (1 - lay) + lean);
  ctx.scale(1.16 - 0.16 * lay, 1.16 - 0.16 * lay);
  ctx.drawImage(paneHands(), -W / 2, -H, W, H);
  ctx.restore();
}
const mixTone = (dark, lit, on) => { const [a, b] = [dark, lit].map((hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))); return `rgb(${a.map((value, i) => Math.round(mix(value, b[i], on))).join(',')})`; };
export const hatchOutline = (t, s) => { const S = hallStage(t, s); const [[x0, y0], [x1, y1]] = [S.pt(-2.7, 2.75, 18.2), S.pt(2.7, 0.2, 18.2)]; return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; };
