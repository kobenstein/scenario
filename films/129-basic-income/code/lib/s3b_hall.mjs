// The hearing in Minnesota: the hall (3.70), Ben Davis (3.71, 3.72), LeAndra Estis at the microphone (3.78, 3.79), what she bought (3.80 to 3.85), what people will say (3.86, 3.87).
import { art, bk, blob, form, H, halo, lin, mix, orb, P, personF, plate, q4, rgba, s2, sh, stage, type, W, words } from '../../../../bausatz/index.mjs';
import { chances, crowd, jagged, placed, sofa, SOFA, stamp, TONE, WHO } from './signs.mjs';
import { elbowOf, gripArm } from './s4_parts.mjs';
import { along, extra, INK, line, onWall, rect, room, settle, tick } from './s3b_parts.mjs';

const WOOD = { wall: '#7a4a34', lit: '#e2a468', dark: '#3a2440', desk: '#8f5736' };
// ── the hall: 17 m wide, the dais at the back. Left the tall windows, the camera stands off the middle ──
const HALL = { left: -5, right: 12, back: 15, high: 8.4, mid: 3.4 };
const PX = 90; // px per metre of its flat pictures
const seal = (c, x, y, r) => { form(c, (q) => q.arc(x, y, r, 0, 7), TONE.brass[0], sh(x - r, y - r, x + r * 0.3, y + r * 0.2, TONE.brass[1], 0.9), sh(x + r, y + r, x, y, TONE.brass[2], 0.7)); form(c, (q) => q.arc(x, y, r * 0.78, 0, 7), '#5f8a9c', sh(x, y + r, x, y - r * 0.2, '#d9b45c', 0.8)); form(c, [[x - r * 0.6, y + r * 0.2], [x - r * 0.1, y - r * 0.35], [x + r * 0.18, y], [x + r * 0.36, y - r * 0.18], [x + r * 0.62, y + r * 0.2]], '#27406a'); };
const backWall = () => art('129d hall back', 17 * PX, HALL.high * PX, (c) => {
  const [w, h] = [17 * PX, HALL.high * PX];
  form(c, rect(0, 0, w, h), WOOD.wall, sh(0, 0, w * 0.7, h * 0.3, WOOD.lit, 0.75), sh(0, h + 40, 0, h * 0.5, WOOD.dark, 0.7));
  for (let i = 0; i < 17; i++) { form(c, rect(i * PX + 8, 190, PX - 16, h - 210), null, sh(i * PX, 0, i * PX + 34, 0, '#ffd9a0', 0.32), sh(i * PX + PX, 0, i * PX + PX - 26, 0, WOOD.dark, 0.5)); }
  form(c, rect(0, 96, w, 92), '#e6c890', sh(0, 90, 0, 150, '#fff0c8', 0.8), sh(0, 196, 0, 170, '#9a6a44', 0.7));
  type(c, 'MINNESOTA HOUSE OF REPRESENTATIVES', w / 2, 164, { size: 62, align: 'center', color: '#4a2a34', sp: 3 });
  for (const x of [440, w - 440]) { // two flags
    line(c, [[x, 250], [x, h - 60]], TONE.brass[0], 9);
    form(c, (q) => blob(q, [[x + 4, 262, 1], [x + 66, 290], [x + 78, 420], [x + 60, 560, 1], [x + 30, 540], [x + 4, 570, 1]]), x < 700 ? '#2f6f8a' : '#3a4a9a', sh(x, 0, x + 50, 0, '#e2efe6', 0.6), sh(x + 90, 0, x + 40, 0, '#1b2458', 0.6));
  }
  seal(c, w / 2, 330, 104);
}, 1.5);
const windowWall = () => art('129d hall windows', 24 * PX, HALL.high * PX, (c) => {
  const [w, h] = [24 * PX, HALL.high * PX];
  form(c, rect(0, 0, w, h), '#4a2e4a', sh(0, h, 0, h * 0.3, '#2a1c44', 0.7));
  for (let i = 0; i < 6; i++) {
    const x = 90 + i * 350;
    const pane = (q, g) => { q.moveTo(x - g, h - 130); q.lineTo(x - g, 250); q.arc(x + 105, 250, 105 + g, Math.PI, 0); q.lineTo(x + 210 + g, h - 130); q.closePath(); };
    form(c, (q) => pane(q, 20), WOOD.desk, sh(x - 30, 0, x + 60, 0, WOOD.lit, 0.6));
    form(c, (q) => pane(q, 0), '#ffe6b0', sh(0, h, 0, h * 0.5, '#e9a878', 0.7), sh(0, 100, 0, 330, '#fffbe6', 0.8));
    c.fillStyle = WOOD.desk;
    c.fillRect(x + 100, 150, 10, h - 280);
    for (const y of [250, 390, 520]) c.fillRect(x, y, 210, 9);
  }
}, 1);
const sideWall = () => art('129d hall side', 24 * PX, HALL.high * PX, (c) => {
  const [w, h] = [24 * PX, HALL.high * PX];
  form(c, rect(0, 0, w, h), WOOD.wall, sh(0, 0, 0, h * 0.6, WOOD.lit, 0.4), sh(0, h, 0, h * 0.4, WOOD.dark, 0.7));
  for (let i = 0; i < 24; i++) form(c, rect(i * PX, 0, 6, h), rgba(WOOD.dark, 0.6));
  for (let i = 0; i < 6; i++) { const x = 170 + i * 360; form(c, rect(x, 220, 170, 230), TONE.brass[0], sh(x, 210, x + 100, 330, TONE.brass[1], 0.7)); form(c, rect(x + 16, 236, 138, 198), ['#3a5a7a', '#6a4a6a', '#4a6a5a'][i % 3], sh(x, 220, x + 120, 420, '#e9cfa8', 0.4)); form(c, (q) => q.ellipse(x + 85, 320, 30, 38, 0, 0, 7), '#e2b890'); form(c, (q) => q.ellipse(x + 85, 420, 56, 50, 0, Math.PI, 0), '#27305a'); }
}, 1);
const benchArt = (c) => { form(c, (q) => q.roundRect(0, 0, 400, 92, 8), WOOD.desk, sh(0, -8, 0, 26, '#f0b878', 0.85), sh(0, 100, 0, 40, WOOD.dark, 0.8)); form(c, rect(-6, -8, 412, 15), '#d9965a', sh(0, -10, 0, 6, '#ffe0a8', 0.8)); for (const x of [-4, 390]) form(c, rect(x, -4, 14, 110), '#5a3430'); };
/** Room, windows, light on the floor. front(c) is drawn between dais and benches */
function hall(ctx, S, t, { desk = true, people = true, dim = 0 } = {}) {
  ctx.fillStyle = '#2a1c44';
  ctx.fillRect(-10, -10, W + 20, H + 20);
  const near = 0.35 - S.d;
  const q = (list) => list.map((p) => S.pt(...p));
  form(ctx, q([[HALL.left, 0, HALL.back], [HALL.right, 0, HALL.back], [HALL.right, 0, near], [HALL.left, 0, near]]), '#8a5a4c', sh(S.X(HALL.left, 6), 0, S.X(HALL.right, 9), 0, '#f0bf88', 0.7), sh(0, H + 60, 0, S.Y(0, 4), '#3a2448', 0.65));
  form(ctx, q([[HALL.left, HALL.high, HALL.back], [HALL.right, HALL.high, HALL.back], [HALL.right, HALL.high, near], [HALL.left, HALL.high, near]]), '#5a3a44', sh(0, 0, 0, S.Y(HALL.high, 12), '#2a1c44', 0.8));
  const k = S.k(HALL.back);
  ctx.drawImage(backWall(), S.X(HALL.left, HALL.back), S.Y(HALL.high, HALL.back), 17 * k, HALL.high * k);
  onWall(ctx, S, windowWall(), [HALL.left, -9], [HALL.left, HALL.back], 0, HALL.high, { step: 8 });
  onWall(ctx, S, sideWall(), [HALL.right, -9], [HALL.right, HALL.back], 0, HALL.high, { step: 8 });
  for (let i = 0; i < 6; i++) { // the light of the windows on the floor
    const z = -8 + i * 3.9;
    const slip = 0.12 * Math.sin(t * 0.5 + i);
    if (z + 2.4 < near + 0.3) continue;
    const z0 = Math.max(z, near + 0.1);
    form(ctx, q([[HALL.left + 0.4, 0, z0], [HALL.left + 5.6 + slip, 0, z0 + 1.5], [HALL.left + 5.6 + slip, 0, z + 3.9], [HALL.left + 0.4, 0, z + 2.4]]), rgba('#ffe0a0', 0.34));
  }
  if (desk) dais(ctx, S, t, people);
  if (dim) { ctx.fillStyle = rgba('#1c1440', dim); ctx.fillRect(0, 0, W, H); }
}
/** The curved desk with the members behind it. Ben Davis sits third from the left */
const SEATS = 9;
const seat = (i) => { const u = (i - (SEATS - 1) / 2) / ((SEATS - 1) / 2); return [HALL.mid + u * 6.1, 12.6 - 2.1 * u * u]; };
const BEN = 2;
function dais(ctx, S, t, people) {
  if (people) for (let i = 0; i < SEATS; i++) {
    const [x, z] = seat(i);
    const k = S.k(z + 0.6);
    const [px, py] = S.pt(x, 0.72, z + 0.6);
    form(ctx, (q) => q.roundRect(px - 0.36 * k, py - 1.55 * k, 0.72 * k, 1.1 * k, 0.16 * k), '#4a2a34', sh(px - 0.4 * k, 0, px + 0.1 * k, 0, '#c98a5c', 0.6));
    const who = i === BEN ? WHO.ben : crowd(i * 5 + 2);
    extra(ctx, `member ${i}`, px, py, 1.72 * k, 0.03 * Math.sin(t * 0.9 + i * 2), (c) => personF(c, 0, 0, 1000, { t: i, ...who, sit: 0.4, turn: 0.4 * Math.sin(i * 2), nod: 0.15 * Math.sin(i), l: 1, r: 0.2 }));
  }
  const steps = 32;
  const edge = (y, out) => Array.from({ length: steps + 1 }, (_, i) => { const u = (i / steps) * 2 - 1; return S.pt(HALL.mid + u * (6.8 + out), y, 12.3 - 2.2 * u * u - out); });
  form(ctx, [...edge(1.42, 0), ...edge(0, 0).reverse()], WOOD.desk, sh(S.X(HALL.left + 1, 11), 0, S.X(HALL.right - 3, 11), 0, '#f0b070', 0.7), sh(0, S.Y(0, 11), 0, S.Y(1, 11), WOOD.dark, 0.7));
  for (let i = 1; i < steps; i += 2) { const [a, b] = [edge(1.3, 0)[i], edge(0.12, 0)[i]]; line(ctx, [a, b], rgba(WOOD.dark, 0.35), 2.5); }
  form(ctx, [...edge(1.5, 0.12), ...edge(1.36, 0.12).reverse()], '#e2a96c', sh(0, S.Y(1.52, 11), 0, S.Y(1.4, 11), '#fff0c0', 0.8));
  for (let i = 0; i < SEATS; i++) { const [x, z] = seat(i); const k = S.k(z - 0.3); const [px, py] = S.pt(x, 1.5, z - 0.3); form(ctx, rect(px - 0.3 * k, py - 0.17 * k, 0.6 * k, 0.17 * k), i === BEN ? P.g1 : '#f0e0bc', sh(px - 0.3 * k, 0, px + 0.3 * k, 0, '#fffbe6', 0.6)); line(ctx, [[px + 0.42 * k, py], [px + 0.4 * k, py - 0.3 * k]], '#2a1c44', 0.03 * k); }
}
/** A row of benches from behind with people on it, x0 to x1 metres */
function benchRow(ctx, S, t, x0, x1, z, row, { gaps = 0.15, live = S.k(z) >= 330 } = {}) { // live: they turn their heads, otherwise they are painted once
  const k = S.k(z);
  if (S.Y(1.4, z) > H + 20) return;
  const v = chances(row + 11, 40);
  for (let i = 0, x = x0 + 0.35; x < x1 - 0.2; i++, x += 0.74) {
    if (v[i % 40] < gaps) continue;
    const [px, py] = S.pt(x + 0.1 * v[(i + 9) % 40], 0, z + 0.4);
    if (px < -200 || px > W + 200) continue;
    const how = { ...crowd(row * 7 + i * 3), back: 1, sit: 1, l: 1, r: 0.3 };
    if (!live) extra(ctx, `bench ${(row * 7 + i * 3) % 24} ${i % 3}`, px, py, 1.68 * k, 0.02 * Math.sin(t * 0.9 + i * 2.3), (c) => personF(c, 0, 0, 1000, { t: i, ...how, turn: 0.3 * ((i % 3) - 1) }));
    else personF(ctx, px, py, 1.68 * k, { t: t + i * 1.7, ...how, turn: 0.35 * Math.sin(t * 0.6 + i * 2.3), nod: 0.1 * Math.sin(t + i) });
  }
  for (let x = x0; x < x1 - 0.1; x += 2.2) { const [px, py] = S.pt(x, 0.98, z); placed(ctx, px, py, (2.2 * k) / 400, 0, (c) => stamp(c, 'hall bench', 412, 220, (q) => { q.translate(6, 10); benchArt(q); }, -6, -10, 1, 1)); }
}

// ── 3.70 · from the height of the benches ──
const CRANE = (t, s) => { const u = lin(s.a, s.b + 0.8, t); const e = s2(u ** 0.8); return stage({ x: mix(1.6, 2.5, e), h: mix(6.9, 2.7, e), d: mix(7.6, 3.4, e), yh: mix(150, 372, e), f: 1180 }); };
export const benSeat = (t, s) => { const S = CRANE(t, s); const [x, z] = seat(BEN); const k = S.k(z); const [px, py] = S.pt(x, 1.5, z); return rect(px - 0.62 * k, py - 0.62 * k, 1.24 * k, 0.8 * k); };
export function hearingShot(ctx, t, s) {
  const S = CRANE(t, s);
  hall(ctx, S, t);
  for (let row = 5; row >= 0; row--) { const z = -3.4 + row * 1.9; if (z + S.d < 0.9) continue; benchRow(ctx, S, t, HALL.left + 0.4, 2.2, z, row); benchRow(ctx, S, t, 4.4, HALL.right - 0.6, z, row + 6); }
  const on = settle(s.w('March') - 0.1, s.w('March') + 0.4, t);
  placed(ctx, 1210, mix(1010, 822, on), 1, -0.015, (c) => {
    form(c, (q) => q.roundRect(-26, -92, 592, 128, 10), rgba('#1c1034', 0.5 * on));
    form(c, (q) => q.roundRect(-34, -100, 592, 128, 10), rgba('#f0dcae', on), sh(-34, -100, 200, 0, '#fffbe6', 0.8 * on));
    words(c, t, [{ w: 'MARCH', t: s.w('March') }, { w: '2024', t: s.w('twenty twenty') }], 262, -8, { size: 92, align: 'center', color: '#4a2a34' });
  });
}

// ── 3.71, 3.72 · Ben Davis ──
export const MONITOR = [1290, 66, 470];
const PIT = stage({ x: 0, h: 3.2, d: 6.5, yh: 160, f: 1180 }); // the floor in front of the desk
const plateArt = (c) => { form(c, [[14, 150], [606, 150], [600, 170], [20, 170]], rgba('#1c1034', 0.5)); form(c, [[0, 18], [620, 18], [610, 156], [10, 156]], '#efdcae', sh(0, 10, 260, 150, '#fffbe6', 0.85), sh(620, 170, 420, 60, '#b08a5c', 0.6)); form(c, [[0, 18], [620, 18], [614, 6], [8, 6]], TONE.brass[1]); };
/** A folding chair at x, z of the pit. It looks to the middle of the circle, where the light falls, and throws its shadow outwards. open 0..1 */
function circleChair(ctx, S, x, z, open) {
  const r = Math.hypot(x, z);
  const [fx, fz] = [-x / r, -z / r];
  const at = (across, y, ahead) => S.pt(x + fz * across + fx * ahead, y, z - fx * across + fz * ahead);
  const facing = fz < 0; // we see its lit side
  const k = S.k(z);
  form(ctx, [at(-0.24, 0, 0.1), at(0.24, 0, 0.1), at(0.3, 0, -0.2 - 0.75 * open), at(-0.3, 0, -0.2 - 0.75 * open)], rgba('#2a1838', 0.42 * open));
  const [base, lit, dark] = facing ? ['#6f7fb4', '#ffe9c0', '#3a4278'] : ['#333c74', '#ffcf90', '#1b2050'];
  const leg = (list, width, colour) => line(ctx, list, colour, Math.max(3, width * k));
  const rear = () => { for (const side of [-1, 1]) leg([at(side * 0.2, 0.46, 0.2 * open), at(side * 0.2, 0, -0.24 * open)], 0.035, dark); };
  const front = () => { for (const side of [-1, 1]) leg([at(side * 0.23, 0.88, -0.18), at(side * 0.23, 0, 0.2 * open)], 0.038, base); };
  const seatOf = () => { const q = [at(-0.22, 0.46, -0.16), at(0.22, 0.46, -0.16), at(0.22, mix(0.86, 0.46, open), mix(-0.12, 0.24, open)), at(-0.22, mix(0.86, 0.46, open), mix(-0.12, 0.24, open))]; const ys = q.map(([, y]) => y); form(ctx, q, base, sh(0, facing ? Math.max(...ys) + 4 : Math.min(...ys) - 4, 0, (Math.min(...ys) + Math.max(...ys)) / 2, lit, 0.95)); };
  const rest = () => { const q = [at(-0.24, 0.9, -0.18), at(0.24, 0.9, -0.18), at(0.24, 0.62, -0.06), at(-0.24, 0.62, -0.06)]; const [top, low] = [q[0][1], q[2][1]]; form(ctx, q, base, facing ? sh(0, low + 6, 0, top + (low - top) * 0.2, lit, 0.9) : sh(0, top - 4, 0, top + (low - top) * 0.45, lit, 0.95), sh(0, facing ? top - 8 : low + 8, 0, (top + low) / 2, dark, 0.6)); };
  for (const part of facing ? [rear, rest, seatOf, front] : [front, seatOf, rear, rest]) part();
}
export function benShot(ctx, t, s) {
  const run = lin(s.a - 0.7, s.b + 0.5, t);
  ctx.drawImage(room('ben room', [420, 120], 1150, [[0, '#2f1f48'], [0.45, '#7a4a3c'], [0.8, '#c08650'], [1, '#eebe80']], { seed: 372, w: W + 120 }), -60 + 30 * run, 0);
  for (let i = 0; i < 17; i++) form(ctx, rect(-70 + i * 124 + 30 * run, 0, 9, 460), rgba('#3a2440', 0.4));
  // the monitor of the hall, where the recording will start
  const [mx, my, mw] = MONITOR;
  line(ctx, [[mx + mw / 2, -20], [mx + mw / 2, my]], '#2a1c44', 22);
  form(ctx, (q) => q.roundRect(mx - 16, my - 16, mw + 32, (mw * H) / W + 32, 12), '#1c1540', sh(mx, my - 30, mx + 200, my + 80, '#a87a6c', 0.6));
  const wake = lin(s.b - 1.2, s.b - 0.3, t);
  form(ctx, rect(mx, my, mw, (mw * H) / W), '#24306a', sh(mx, my, mx + mw, my + 300, '#7f9ac8', 0.3 + 0.5 * wake));
  halo(ctx, mx + mw / 2, my + 140, 460, '#9fc0ff', 0.2 + 0.45 * wake);
  // he sits behind the desk, one of many
  const set = s.w('Ben');
  const top = 430;
  for (const [x, h, n, look] of [[214, 800, 5, 0.5], [1084, 780, 12, -0.6]]) {
    form(ctx, (q) => q.roundRect(x - 120, 190, 240, 300, 44), '#3f2434', sh(x - 130, 0, x + 40, 0, '#b0764c', 0.6));
    personF(ctx, x, 850 + 0.08 * h, h, { t: t + n, ...crowd(n), sit: 0.6, turn: look + 0.15 * Math.sin(t * 0.8 + n), nod: -0.15 + 0.1 * Math.sin(t * 1.3 + n), arms: 'none', l: 0.7, r: 0.2, shade: 0.8 });
  }
  form(ctx, (q) => q.roundRect(500, 84, 300, 420, 54), '#4a2a34', sh(490, 0, 680, 0, '#d9965c', 0.7));
  const down = lin(set - 0.3, set + 0.2, t);
  const arm = Math.sin(Math.PI * lin(set - 0.55, set + 0.6, t));
  personF(ctx, 650, 926, 910, { t, ...WHO.ben, sit: 0.6, turn: mix(0.1, 0.4, settle(set + 0.5, set + 1.3, t)) + 0.1 * Math.sin(t * 0.7), nod: -0.25 * arm - 0.2 * settle(set + 0.7, set + 1.4, t), arms: 'none', l: 1, r: 0.35 });
  form(ctx, [[-40, top + 4], [W + 40, top - 8], [W + 40, top + 26], [-40, top + 44]], '#e2a96c', sh(200, top - 30, 700, top + 40, '#fff0c0', 0.8));
  form(ctx, [[-40, top + 42], [W + 40, top + 24], [W + 40, 590], [-40, 590]], WOOD.desk, sh(0, 0, 1400, 0, '#f0b070', 0.6), sh(0, 620, 0, 510, WOOD.dark, 0.8));
  for (let i = 0; i < 16; i++) line(ctx, [[40 + i * 126, top + 58], [40 + i * 126, 580]], rgba(WOOD.dark, 0.3), 4);
  for (const x of [176, 1084]) form(ctx, [[x - 92, top - 26], [x + 92, top - 28], [x + 88, top + 20], [x - 88, top + 22]], '#d9c094', sh(x - 100, 0, x + 60, 0, '#fff0cc', 0.6));
  const up = bk(down, 1.5); // it lay flat on the desk and is put up
  placed(ctx, 650, top + 26, 0.74, -0.008, (c) => { c.scale(1, Math.max(0.05, up)); stamp(c, 'ben plate', 640, 180, (q) => { q.translate(10, 4); plateArt(q); }, -320, -160, 1, 1.5); type(c, 'REP. BEN DAVIS', 0, -48, { size: 82, align: 'center', color: '#4a2a34' }); });
  // the floor in front of him: a circle of twelve chairs under one lamp, one a year
  form(ctx, [[-40, 588], [W + 40, 588], [W + 40, H + 40], [-40, H + 40]], '#74465a', sh(0, H + 60, 0, 700, '#2a1c44', 0.7), sh(0, 580, 0, 640, '#3a2440', 0.7));
  const from = s.w('recovery') - 0.7;
  const lamp = settle(from - 0.5, from + 0.3, t);
  const [, my0] = PIT.pt(0, 0, 0);
  for (let i = 0; i < 9; i++) { const y = PIT.Y(0, 2.6 - i * 0.7); line(ctx, [[-40, y], [W + 40, y]], rgba('#2a1838', 0.3), 3); }
  halo(ctx, 960, my0 + 30, 940, '#ffcf88', 0.75 * lamp, { flat: 0.36 });
  form(ctx, (q) => q.ellipse(960, my0 + 26, 610, 190, 0, 0, 7), rgba('#f3c88a', 0.8 * lamp), orb(960, my0 + 20, 560, '#fff0c4', 0.8 * lamp));
  const chairs = Array.from({ length: 12 }, (_, i) => { const a = -Math.PI / 2 + ((i + 0.5) * Math.PI) / 6; return { i, x: 3.55 * Math.cos(a), z: -2.15 * Math.sin(a) }; }).sort((a, b) => b.z - a.z);
  let written = false;
  const write = () => placed(ctx, 960, my0 - 8, 1, 0, (c) => {
    c.scale(1, 0.86);
    words(c, t, [{ w: '12', t: s.w('twelve') }, { w: 'YEARS', t: s.w('years') }], 0, -6, { size: 140, align: 'center', color: '#4a2438' });
    words(c, t, [{ w: 'IN', t: s.w('recovery') }, { w: 'ADDICTION', t: s.w('recovery') }, { w: 'RECOVERY', t: s.w('recovery') + 0.15 }], 0, 56, { size: 42, font: 'sans', weight: 700, sp: 4, align: 'center', color: '#4a2438' });
  });
  for (const { i, x, z } of chairs) {
    if (!written && z < 0) { written = true; write(); }
    const at = from + i * 0.15;
    if (t < at) continue;
    const open = bk(lin(at + 0.08, at + 0.42, t), 1.2);
    ctx.save();
    ctx.globalAlpha *= lin(at, at + 0.12, t);
    ctx.translate(0, -46 * (1 - s2(lin(at, at + 0.2, t))));
    circleChair(ctx, PIT, x, z, open);
    ctx.restore();
  }
}

// ── 3.78, 3.79 · LeAndra Estis ──
export const TABLE = [[300, 706], [1700, 690], [1700, 742], [300, 760]];
const HERS = stage({ x: 2.2, h: 1.9, d: 1.6, yh: 330, f: 1180 });
export const receipt = { gone: false };
const SLIP = { x: 1330, w: 150 };
export const slipNow = (t, s) => { const end = mix(717, 1140, q4(lin(s.w('bought') - 0.5, s.w('bought') + 0.5, t))); return [[SLIP.x, 716], [SLIP.x + SLIP.w, 714], [SLIP.x + SLIP.w + 6, end], [SLIP.x + 4, end + 3]]; };
const slipArt = () => art('129d slip', 150, 900, (c) => {
  form(c, rect(0, 0, 150, 900), '#f3e8cc', sh(-20, 0, 90, 0, '#fffdf2', 0.8), sh(170, 0, 90, 0, '#b7a0a8', 0.6));
  const v = chances(379, 80);
  for (let i = 0; i < 26; i++) { c.fillStyle = rgba(INK, 0.6); c.fillRect(18, 20 + i * 34, 34 + 46 * v[i], 8); c.fillRect(108, 20 + i * 34, 26, 8); }
}, 1);
/** Paper between four points: upper left, upper right, lower right, lower left */
const slipOn = (ctx, [a, b, c, d]) => { ctx.save(); ctx.beginPath(); for (const p of [a, b, c, d]) ctx.lineTo(...p); ctx.clip(); ctx.transform((b[0] - a[0]) / 150, (b[1] - a[1]) / 150, (d[0] - a[0]) / 900, (d[1] - a[1]) / 900, a[0], a[1]); ctx.drawImage(slipArt(), -30, 0, 210, 900); ctx.restore(); };
/** The edge of her table between four corners, also while it is still something else: q in px of the screen, drawn at the size it has in the picture, so that its grain stays the same */
export function tableTop(ctx, q) {
  const k = (q[1][0] - q[0][0]) / 1400;
  const own = q.map(([x, y]) => [TABLE[0][0] + (x - q[0][0]) / k, TABLE[0][1] + (y - q[0][1]) / k]);
  ctx.save();
  ctx.translate(q[0][0] - TABLE[0][0] * k, q[0][1] - TABLE[0][1] * k);
  ctx.scale(k, k);
  form(ctx, own, '#e2a96c', sh(500, 680, 900, 760, '#fff0c0', 0.8));
  ctx.restore();
}
export const witnessTable = { gone: false };
const bendAt = (t, s) => q4(lin(s.w('speaks') - 0.75, s.w('speaks') - 0.05, t));
export function witnessShot(ctx, t, s) {
  const run = lin(s.a - 0.8, s.b + 0.8, t);
  const S = { ...HERS, ...stage({ x: 1.5 + 1.3 * run, h: 1.95, d: 2.3 - 1.2 * run, yh: 318, f: 1180 }) };
  hall(ctx, S, t, { dim: 0.4 });
  form(ctx, [[330, 756], [1680, 738], [1680, 1100], [330, 1100]], WOOD.desk, sh(300, 0, 1100, 0, '#f0b070', 0.5), sh(0, 1120, 0, 800, WOOD.dark, 0.75));
  if (!witnessTable.gone) tableTop(ctx, TABLE);
  atHerTable(ctx, t, s);
  const name = s.w('LeAndra');
  const sign = settle(name - 0.15, name + 0.35, t);
  placed(ctx, mix(-760, 0, sign), 0, 1, 0, (c) => {
    form(c, rect(-80, 118, 706, 300), rgba('#24163c', 0.86), sh(590, 0, 300, 0, '#6a4048', 0.6));
    form(c, rect(618, 118, 9, 300), P.g2);
    words(c, t, [{ w: 'LEANDRA', t: name }, { w: 'ESTIS', t: s.w('Estis') }], 142, 206, { size: 78 });
    words(c, t, [{ w: 'SAINT', t: s.w('Saint') }, { w: 'PAUL', t: s.w('Paul') }], 144, 268, { size: 36, font: 'sans', weight: 700, sp: 5 });
    words(c, t, [{ w: '$500', t: s.w('five hundred') }, { w: 'A', t: s.w('a month') }, { w: 'MONTH', t: s.w('a month') + 0.1 }], 142, 368, { size: 80, color: P.g1 });
  });
}
/** What stands on the table, and she in front of it */
export function atHerTable(ctx, t, s) {
  const bend = bendAt(t, s);
  // microphone, bent down to her
  const neck = [[1130, 700], [mix(1140, 1156, bend), mix(480, 470, bend)], [mix(1130, 1160, bend), mix(330, 344, bend)], [mix(1096, 1000, bend), mix(250, 372, bend)]];
  const onNeck = (u) => [0, 1].map((i) => (1 - u) ** 3 * neck[0][i] + 3 * (1 - u) ** 2 * u * neck[1][i] + 3 * (1 - u) * u * u * neck[2][i] + u ** 3 * neck[3][i]);
  const stem = Array.from({ length: 25 }, (_, i) => onNeck(i / 24));
  line(ctx, stem, '#1c1540', 15);
  line(ctx, stem, '#d9965c', 5);
  placed(ctx, ...neck[3], 1, mix(-0.2, -1.15, bend), (c) => { form(c, (q) => q.roundRect(-21, -64, 42, 76, 20), '#2a2050', sh(-26, 0, 6, 0, '#ffd9a0', 0.8)); line(c, [[-20, -6], [20, -6]], TONE.brass[1], 6); });
  form(ctx, (q) => q.ellipse(1130, 706, 62, 13, 0, 0, 7), '#1c1540');
  // her handbag, and what comes out of it
  const [bx, by] = [1404, 700];
  if (!receipt.gone && t > s.w('bought') - 0.55) slipOn(ctx, slipNow(t, s));
  placed(ctx, bx, by, 1, 0.01 * Math.sin(t * 2), (c) => {
    c.strokeStyle = '#5a2f3c';
    c.lineWidth = 14;
    c.beginPath();
    c.ellipse(0, -150, 66, 92, 0, Math.PI, 0);
    c.stroke();
    form(c, (q) => blob(q, [[-130, 14, 1], [-116, -120], [-88, -156, 1], [88, -158, 1], [116, -120], [132, 12, 1]]), '#a8573c', sh(-150, 0, 10, 0, '#ffcf8c', 0.7), sh(150, 0, 50, 0, '#4a2440', 0.7));
    form(c, (q) => q.roundRect(-24, -166, 48, 34, 9), TONE.brass[0], sh(-26, -170, 10, -140, TONE.brass[1], 0.9));
  });
  // she stands with her back to us and bends it down
  form(ctx, (q) => q.ellipse(720, 1080, 330, 40, 0, 0, 7), rgba('#2a1838', 0.5));
  const h = 1080;
  const lean = 4 * Math.sin(t * 1.1);
  personF(ctx, 780, 1240, h, { t, ...WHO.leandra, back: 1, lean, turn: 0.22 + 0.16 * Math.sin(t * 0.8), nod: 0.05 * Math.sin(t * 1.6) - 0.1 * bend, arms: 'none', l: 1, r: 0.5 });
  const sway = lean * 0.8;
  gripArm(ctx, [[676 + sway, 440], [632 + sway * 0.6, 596], [648, 764]], h, WHO.leandra.look, { l: 1, r: 0.1, way: Math.PI / 2, thumb: 1 });
  const shoulder = [884 + sway, 440];
  const palm = onNeck(0.62);
  gripArm(ctx, [shoulder, elbowOf(shoulder, palm, h, 1), palm], h, WHO.leandra.look, { l: 0.5, r: 0.6, way: -0.5, thumb: -1 });
}

// ── 3.80 to 3.82 · tires, and a sofa ──
const tireArt = (c) => {
  c.translate(110, 110);
  form(c, (q) => q.arc(0, 0, 104, 0, 7), '#231f48', sh(-90, -90, 10, 20, '#d9a88c', 0.65), orb(0, 0, 60, '#0f0c30', 0.8));
  for (let i = 0; i < 30; i++) placed(c, 0, 0, 1, (i * Math.PI) / 15, (q) => line(q, [[90, -4], [103, 4]], '#0f0c30', 5));
  form(c, (q) => q.arc(0, 0, 62, 0, 7), TONE.steel[2], sh(-60, -60, 20, 20, TONE.steel[1], 0.9));
  for (let i = 0; i < 5; i++) placed(c, 0, 0, 1, (i * Math.PI * 2) / 5, (q) => form(q, [[-9, -14], [9, -14], [13, -56], [-13, -56]], TONE.steel[0], sh(-14, 0, 10, 0, '#ffffff', 0.6)));
  form(c, (q) => q.arc(0, 0, 16, 0, 7), TONE.steel[1]);
};
export const tire = (ctx, x, y, r, turn) => { placed(ctx, x, y - r, r / 104, turn, (c) => stamp(c, 'new tire', 220, 220, tireArt, -110, -110, 1, 1.5)); };
const TIRES = [[250, 1], [452, 1.25], [654, 1.5], [856, 1.75]];
export const LONG_SLIP = [[-60, 1010], [-60, 946], [1980, 946], [1980, 1010]]; // turned: its beginning is on the left
const doorsArt = () => art('129d hall doors', W + 100, 700, (c) => {
  form(c, rect(0, 0, W + 100, 700), WOOD.wall, sh(1300, 0, 300, 500, WOOD.lit, 0.55), sh(0, 740, 0, 380, WOOD.dark, 0.7));
  for (let i = 0; i < 21; i++) form(c, rect(i * 100, 0, 8, 700), rgba(WOOD.dark, 0.5));
  form(c, rect(0, 96, W + 100, 26), '#d9965a');
  form(c, rect(770, 130, 520, 480), '#4a2a34');
  form(c, rect(790, 150, 480, 460), '#ffe2a6', sh(790, 600, 1000, 300, '#fffbe6', 0.8));
}, 1);
export const sofaNow = { gone: false };
const SOFA_AT = (t, s) => { const u = q4(lin(s.w('And a') - 0.1, s.w('big') + 0.25, t)); return { x: mix(980, 1000, u), y: mix(610, 902, u), w: mix(380, 1420, u) + 40 * lin(s.w('big') + 0.2, s.b + 0.8, t), u }; };
export function boughtShot(ctx, t, s) {
  ctx.drawImage(doorsArt(), -50, 0);
  const at = SOFA_AT(t, s);
  if (at.u < 0.12) sofa(ctx, at.x, at.y, at.w, { den: 1.5 }); // it waits behind the doors
  // the doors swing open for it
  const open = q4(lin(s.w('And a') - 0.45, s.w('And a') + 0.05, t));
  for (const side of [-1, 1]) { const hinge = 980 + side * 240; const wide = 240 * (1 - 0.8 * open); form(ctx, [[hinge, 150], [hinge - side * wide, 150 + 26 * open], [hinge - side * wide, 610 + 34 * open], [hinge, 610]], WOOD.desk, sh(hinge - 240, 0, hinge + 100, 0, WOOD.lit, 0.6)); form(ctx, (q) => q.arc(hinge - side * wide * 0.86, 400, 11, 0, 7), TONE.brass[1]); }
  form(ctx, rect(0, 606, W, 480), '#9a6450', sh(980, 600, 980, 960, '#f7cf94', 0.7), sh(0, 1130, 0, 900, '#3a2448', 0.6));
  halo(ctx, 980, 500, 620, '#ffe2a6', 0.5 * open);
  ctx.fillStyle = rgba('#1c1440', 0.46);
  ctx.fillRect(0, 0, W, H);
  form(ctx, [[760, 610], [1200, 610], [1560, 1090], [420, 1090]], rgba('#ffe2a6', 0.28 * open));
  // two rows on each side, facing us; the sofa shoves them aside
  const shove = (row) => { const reach = at.w * 0.5 + 30 - [330, 470][row]; const front = [742, 846][row]; const hit = lin(front - 120, front, at.y); return Math.max(0, reach) * s2(hit); };
  const benches = (row) => {
    const [y, k, inner] = [[742, 250, 330], [846, 316, 470]][row];
    const moved = shove(row);
    for (const side of [-1, 1]) for (let i = 0; i < 4; i++) {
      const x = 1000 + side * (inner + moved + (i + 0.5) * k * 0.62);
      if (x < -160 || x > W + 160) continue;
      const jolt = moved > 0 ? 5 * Math.sin(t * 24 + i) * lin(0, 60, moved) * (1 - lin(s.w('big') + 0.2, s.w('big') + 0.7, t)) : 0;
      const n = row * 9 + i * 2 + (side > 0 ? 5 : 0);
      extra(ctx, `hears ${n}`, x, y + 26, 1.62 * k, 0.018 * Math.sin(t * 1.1 + n) + side * 0.05 * Math.min(1, moved / 60) + jolt * 0.004, (c) => personF(c, 0, 0, 1000, { t: n, ...crowd(n), sit: 1, turn: -side * 0.6, nod: -0.05, l: side > 0 ? 1 : 0.3, r: side > 0 ? 0.3 : 1 }));
    }
    for (const side of [-1, 1]) { const x0 = 1000 + side * (inner + moved - 30); const x1 = x0 + side * k * 2.7; const [a, b] = [Math.min(x0, x1), Math.max(x0, x1)]; form(ctx, rect(a, y - 0.42 * k, b - a, 0.1 * k), '#c98a54', sh(0, y - 0.44 * k, 0, y - 0.34 * k, '#ffe0a8', 0.7)); for (const x of [a + 14, b - 26]) form(ctx, rect(x, y - 0.34 * k, 14, 0.42 * k), '#5a3430'); }
  };
  const draw = () => { form(ctx, (q) => q.ellipse(at.x, at.y + 2, at.w * 0.52, at.w * 0.028, 0, 0, 7), rgba('#2a1838', 0.5)); if (!sofaNow.gone) sofa(ctx, at.x, at.y, at.w, { den: 1.5 }); };
  if (at.u >= 0.004 && at.y < 742) { ctx.save(); ctx.globalAlpha *= lin(0.004, 0.12, at.u); draw(); ctx.restore(); }
  benches(0);
  if (at.y >= 742 && at.y < 846) draw();
  benches(1);
  if (at.y >= 846) draw();
  boughtFront(ctx, t, s);
}
/** Her list on the floor and the tires on it */
export function boughtFront(ctx, t, s) {
  if (!receipt.gone) slipOn(ctx, LONG_SLIP);
  // four of them roll along her list
  TIRES.forEach(([goal, delay], i) => {
    const u = 1 - (1 - lin(s.a - 0.25 + (3 - i) * 0.16, s.w('tires') + 0.5 + (3 - i) * 0.12, t)) ** 2.4;
    const wobble = 10 * Math.sin((t - s.w('tires')) * 7 + delay) * (1 - lin(s.w('tires') + 0.4, s.w('tires') + 1.4, t)) * lin(0.95, 1, u);
    const out = 36 * lin(s.w('big') - 0.1, s.w('big') + 0.3, t);
    const x = mix(-260 - i * 40, goal - 90, u) + wobble - out;
    form(ctx, (q) => q.ellipse(x + 22, 986, 92, 12, 0, 0, 7), rgba('#2a1838', 0.45));
    tire(ctx, x, 986, 94, x / 94);
  });
}
/** 3.79 → 3.80: her list comes down with us and lies on the floor */
export const listToFloor = (from, to, over) => along({ dir: [0, 1], lead: 0.4, dur: 1, flags: [[receipt, 'gone']], carry(ctx, u, share, t, s) { const goal = to(t); slipOn(ctx, from(t, s).map(([x, y], i) => [mix(x, goal[i][0], share), mix(y, goal[i][1], share)])); receipt.gone = true; over(ctx, share, t); receipt.gone = false; } });

// ── 3.83 to 3.85 · the last row ──
const BACK = stage({ x: 2.4, h: 2.55, d: 5.4, yh: 400, f: 1180 });
const HERE = { sofa: [1130, 760, 760], tires: [[420, 754], [512, 762], [604, 756], [470, 640]] };
/** Box and tick on a tag that hangs in the light */
const tag = (ctx, x, y, size, text, share, t) => placed(ctx, x, y, size, 0.02 * Math.sin(t * 1.6 + x), (c) => {
  form(c, (q) => q.roundRect(-150, 8, 318, 112, 14), rgba('#1c1034', 0.45));
  form(c, (q) => q.roundRect(-160, 0, 318, 112, 14), '#f3e2b6', sh(-160, -10, 60, 90, '#fffdf0', 0.85));
  c.strokeStyle = INK;
  c.lineWidth = 7;
  c.strokeRect(-138, 26, 60, 60);
  type(c, text, 44, 78, { size: 62, align: 'center', color: INK });
  tick(c, -136, 22, 78, share);
});
/** Everybody who sits in front of the sofa, and you */
function winceFront(ctx, t, s, S, sink, peek) {
  for (const [z, row] of [[-1.5, 2], [-3.1, 1]]) benchRow(ctx, S, t, row === 2 ? HALL.left + 0.5 : HALL.left + 1, row === 2 ? 11 : 1.3, z, row + 3, { gaps: 0.2, live: row === 1 });
  // you, right at the back
  const y = 1420 + 215 * sink - 40 * peek;
  personF(ctx, 1500, y, 1240, { t, ...WHO.you, back: 1, sit: 0.2, lean: 30 * sink, turn: mix(-0.1, -0.4, peek), nod: -0.5 * sink + 0.35 * peek, l: 1, r: 0.15 });
  placed(ctx, 0, 1000, 1, 0, (c) => { form(c, rect(-20, 0, W + 40, 120), WOOD.desk, sh(300, 0, 1300, 60, '#f0b070', 0.5), sh(0, 130, 0, 30, WOOD.dark, 0.8)); form(c, rect(-20, -16, W + 40, 26), '#d9965a', sh(400, -20, 1200, 10, '#ffe0a8', 0.8)); });
}
export function winceShot(ctx, t, s, only = false) {
  const sink = s2(lin(s.w('winced') - 0.15, s.w('winced') + 0.75, t));
  const peek = s2(lin(s.w('But a') - 0.1, s.w('sofa') + 0.4, t));
  const S = stage({ x: 2.4, h: mix(2.55, 2.3, sink) + 0.05 * peek, d: 5.4 - 1.1 * lin(s.a - 0.6, s.b + 0.5, t), yh: mix(400, 372, sink), f: 1180 });
  if (only) return winceFront(ctx, t, s, S, sink, peek);
  hall(ctx, S, t, { dim: 0.5 });
  const [sx, sy, sw] = HERE.sofa;
  const lamp = lin(s.w('But a') - 0.2, s.w('sofa'), t);
  const grow = 1 + 0.05 * lin(s.a, s.b, t);
  for (const [x, a] of [[sx, 0.5 + 0.5 * lamp], [510, 0.7]]) { ctx.save(); ctx.globalCompositeOperation = 'screen'; form(ctx, [[x - 40, -10], [x + 40, -10], [x + (x > 900 ? 460 : 250), 770], [x - (x > 900 ? 460 : 250), 770]], rgba('#e2a562', 0.2 * a), sh(x, -20, x, 800, '#ffe9b0', 0.3 * a)); ctx.restore(); halo(ctx, x, 760, x > 900 ? 640 : 340, '#ffe0a0', 0.5 * a, { flat: 0.25 }); }
  if (!sofaNow.gone) sofa(ctx, sx, sy, sw * grow, { den: 1.5 });
  for (const [x, y] of HERE.tires) tire(ctx, x, y, 58, 0.4);
  const tiresOk = lin(s.w('Tires') + 0.1, s.w('Tires') + 0.55, t);
  const drop = (from) => bk(lin(from, from + 0.4, t), 1.1);
  if (t > s.w('Tires') - 0.3) tag(ctx, 512, mix(-160, 330, drop(s.w('Tires') - 0.3)), 1, 'TIRES', tiresOk, t);
  if (t > s.w('But a') - 0.2) tag(ctx, 1130, mix(-160, 296, drop(s.w('But a') - 0.2)), 1.12, 'SOFA', 0, t);
  // everybody in front of us
  winceFront(ctx, t, s, S, sink, peek);
  return undefined;
}
/** The sofa goes from one picture into the next, everything else changes behind it */
export const sofaStays = (from, to, { lead = 0.5, dur = 1, dir = [0, -1], over = null } = {}) => along({ dir, lead, dur, flags: [[sofaNow, 'gone']], carry(ctx, u, share, t, s) {
  const [a, b] = [from(t, s), to(t, s)];
  const [x, y, w] = a.map((v, i) => mix(v, b[i], share));
  sofa(ctx, x, y, w, { den: 1.5 });
  over?.(ctx, share, t, s);
} });
/** What stands in front of the sofa stays in front of it while the pictures move */
export const moved = (ctx, dx, dy, draw) => { if (Math.abs(dx) >= W || Math.abs(dy) >= H) return; ctx.save(); ctx.beginPath(); ctx.rect(Math.max(0, dx), Math.max(0, dy), W - Math.abs(dx), H - Math.abs(dy)); ctx.clip(); ctx.translate(dx, dy); draw(ctx); ctx.restore(); };
export const bigSofa = (t, s) => { const { x, y, w } = SOFA_AT(t, s); return [x, y, w]; };
export const farSofa = (t, s) => { const [x, y, w] = HERE.sofa; return [x, y, w * (1 + 0.05 * lin(s.a, s.b, t))]; };

// ── 3.86, 3.87 · what people are going to say ──
const TALK = { y: 850, w: 1130, x: 930 };
export const talkSofa = () => [TALK.x, TALK.y, TALK.w];
const newsArt = (w, h, tail, seed) => (c) => {
  c.translate(30, 30);
  const outline = (q) => { q.moveTo(0, 0); for (const p of jagged([0, 0], [w, 6], 6, seed, 18)) q.lineTo(...p); for (const p of jagged([w, 6], [w - 8, h], 7, seed + 1, 10)) q.lineTo(...p); q.lineTo(w * tail + 60, h); q.lineTo(w * tail + (tail > 0.5 ? 70 : -40), h + 86); q.lineTo(w * tail - 20, h); for (const p of jagged([w * tail - 20, h], [4, h - 4], 6, seed + 2, 12)) q.lineTo(...p); q.closePath(); };
  form(c, outline, '#e9dfcc', sh(-20, -20, w * 0.5, h, '#fffdf4', 0.8), sh(w + 40, h + 40, w * 0.5, h * 0.4, '#a898b0', 0.6));
  c.save();
  c.beginPath();
  outline(c);
  c.clip();
  const v = chances(seed, 200);
  for (let col = 0; col < Math.ceil(w / 96); col++) for (let i = 0; i < 12; i++) { const y = 16 + i * 17; if (y > h * 0.26 && y < h * 0.78) continue; c.fillStyle = rgba(INK, 0.26); c.fillRect(16 + col * 96, y, 54 + 28 * v[(col * 12 + i) % 200], 6); }
  c.restore();
};
const BUBBLES = [
  { text: 'A SOFA?!', x: 150, y: 100, w: 500, h: 210, tail: 0.32, size: 124, rot: -0.05, word: 'hear' },
  { text: 'MUST BE NICE', x: 1150, y: 88, w: 610, h: 200, tail: 0.74, size: 102, rot: 0.03, word: 'people' },
  { text: 'MY TAXES', x: 668, y: 262, w: 480, h: 176, tail: 0.18, size: 96, rot: -0.02, word: 'about' },
];
/** They stand between us and the sofa and put their heads together: x, top of the head, height, who, where they look, when they speak */
const TALKERS = [
  { x: 720, top: 668, h: 800, n: 10, turn: 0.5, word: 'about' },
  { x: 1236, top: 704, h: 780, n: 21, turn: -0.5 },
  { x: 236, top: 520, h: 900, n: 8, turn: 0.6, word: 'hear' },
  { x: 474, top: 606, h: 860, n: 3, turn: -0.7 },
  { x: 1476, top: 590, h: 860, n: 14, turn: 0.7 },
  { x: 1724, top: 508, h: 920, n: 17, turn: -0.6, word: 'people' },
];
export function talkFront(ctx, t, s) {
  TALKERS.forEach(({ x, top, h, n, turn, word }, i) => {
    const away = s2(lin(s.w('Then') - 0.05 + 0.05 * i, s.w('Then') + 1.05 + 0.05 * i, t)); // they make room
    const dir = x < 960 ? -1 : 1;
    const px = x + dir * away * (dir < 0 ? x + 260 : W + 260 - x);
    if (px < -230 || px > W + 230) return;
    const says = word ? Math.max(0, Math.sin(lin(s.w(word) - 0.15, s.w(word) + 1.5, t) * Math.PI * 3)) : 0;
    const [fx, fy] = [px + 8 * Math.sin(t * 0.9 + i), top + h + 10 * Math.sin(t * 1.4 + i * 2) + 26 * Math.sin(away * Math.PI * 3) * away];
    const how = { ...crowd(n), back: 1, l: x < 960 ? 0.25 : 0.9, r: x < 960 ? 0.9 : 0.25, shade: 0.85 };
    if (!word) { // who only listens is painted once and rocks
      placed(ctx, fx, fy, h / 1000, 0.016 * Math.sin(t * 1.1 + i * 2) + 0.02 * dir * away, (c) => c.drawImage(art(`129d listener ${n}`, 700, 1080, (q) => { q.translate(350, 1040); personF(q, 0, 0, 1000, { t: i, ...how, turn }); }, 1), -350, -1040, 700, 1080));
      return;
    }
    personF(ctx, fx, fy, h, { t: t + i, ...how, lean: -dir * 8 * Math.sin(t * 0.8 + i), turn: mix(turn, dir * 0.8, away) + 0.18 * Math.sin(t * 1.1 + i * 2), nod: 0.35 * says - 0.35 * away });
  });
}
export function talkShot(ctx, t, s) {
  const calm = settle(s.w('Then') - 0.1, s.w('brother') + 0.3, t);
  ctx.drawImage(room('talk cold', [960, 420], 720, [[0, '#14154a'], [0.5, '#30347a'], [1, '#726eae']], { seed: 386, flat: 0.8 }), 0, 0);
  ctx.save();
  ctx.globalAlpha *= calm;
  ctx.drawImage(room('talk warm', [960, 480], 740, [[0, '#33204e'], [0.45, '#7a4444'], [0.8, '#c48852'], [1, '#e6bc7c']], { seed: 387, flat: 0.8 }), 0, 0);
  ctx.restore();
  // the one spot of the hall is on it
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  form(ctx, [[850, -10], [1010, -10], [1580, 860], [280, 860]], rgba('#8f94d8', 0.2 * (1 - 0.7 * calm)), sh(930, -20, 930, 880, '#cfd0ff', 0.28 * (1 - 0.7 * calm)));
  ctx.restore();
  form(ctx, rect(0, 800, W, 290), rgba('#1c1440', 0.45), sh(930, 1090, 930, 830, '#f0c080', 0.16 + 0.4 * calm));
  const [x, y, w] = talkSofa();
  halo(ctx, x, y + 10, 760, '#cfd0ff', 0.3 * (1 - calm), { flat: 0.2 });
  form(ctx, (q) => q.ellipse(x, y + 4, w * 0.54, 32, 0, 0, 7), rgba('#160f34', 0.55));
  halo(ctx, x, 560, 900, '#ffd08a', 0.4 * calm);
  if (!sofaNow.gone) sofa(ctx, x, y, w, { den: 1.5 });
  talkFront(ctx, t, s);
  BUBBLES.forEach((b, i) => {
    const on = s.w(b.word) - 0.1;
    const pop = bk(lin(on, on + 0.35, t), 1.4);
    if (pop <= 0) return;
    const fall = Math.max(0, t - (s.w('Then') - 0.15 + i * 0.22));
    const drop = 1500 * fall * fall;
    if (drop > 1500) return;
    const shake = 5 * Math.sin(t * 9 + i * 2) * (fall ? 0 : 1);
    placed(ctx, b.x + b.w / 2 + 60 * fall * (i - 1), b.y + b.h / 2 + drop + shake - 14 * (t - on), pop * (1 + 0.04 * (t - on)), b.rot + (i % 2 ? 0.9 : -0.8) * fall * fall + 0.01 * Math.sin(t * 5 + i), (c) => {
      c.translate(-b.w / 2, -b.h / 2);
      stamp(c, `talk ${i}`, b.w + 60, b.h + 150, newsArt(b.w, b.h, b.tail, 60 + i), -30, -30, 1, 1.5);
      type(c, b.text, b.w / 2, b.h / 2 + b.size * 0.34, { size: b.size, align: 'center', color: INK });
    });
  });
}
