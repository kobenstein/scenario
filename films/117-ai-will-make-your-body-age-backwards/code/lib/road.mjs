// The road through your body, the third main picture of film 117: a ribbon over the hills, four stop signs (eye, hand, chest, arm) and the small cart with its crates, a lever in every one.
// The road does not know a camera. It is a spine: a list of [x, y, half] on the page from far to near, half = half its width there. perspective() makes one for a view over land.
import { blob, circlePts, clamp, form, halo, memo, mix, mixHex, P, s2, scaled, spline, type } from '../../../../bausatz/index.mjs';
import { body, fade, note, rim } from './signs.mjs';

const TAU = 2 * Math.PI;
/** The four stops in their order, with the name on the plate */
export const STOPS = [{ kind: 'eye', name: 'EYE' }, { kind: 'hand', name: 'SKIN' }, { kind: 'chest', name: 'THYMUS' }, { kind: 'arm', name: 'MUSCLE' }];

/**
 * Spine of a road that runs away from us over flat land: perspective({ x, y, half }, { x, y, half }, bends). First its near end, then its far end on the page.
 * bends = [[u, px], …]: how far it swings to the side at u (0 far … 1 near), px as seen at the near end. count = points
 */
export function perspective(near, far, bends = [], count = 60) {
  const swing = (u) => bends.reduce((sum, [at, px]) => sum + px * Math.exp(-(((u - at) / 0.16) ** 2)), 0);
  return Array.from({ length: count + 1 }, (_, i) => {
    const y = mix(far.y, near.y, (i / count) ** 1.6);
    const u = clamp((y - far.y) / (near.y - far.y || 1)); // the size of things grows evenly with the height on the page
    const size = mix(far.half / near.half, 1, u);
    return [mix(far.x, near.x, u) + swing(i / count) * size, y, near.half * size];
  });
}
/** A place on the road: u 0 far … 1 near, side −1 left edge … 1 right edge, further out beside it. Returns [x, y, half] */
export function onRoad(spine, u, side = 0) {
  const place = clamp(u) * (spine.length - 1);
  const k = Math.min(spine.length - 2, Math.floor(place));
  const [x, y, half] = spine[k].map((value, axis) => mix(value, spine[k + 1][axis], place - k));
  return [x + side * half, y, half];
}
/** Outline of the road between two places, for form() and clips */
export const roadOutline = (spine, from = 0, to = 1) => {
  const cut = Array.from({ length: 61 }, (_, i) => onRoad(spine, mix(from, to, i / 60)));
  return [...cut.map(([x, y, half]) => [x - half, y]), ...cut.toReversed().map(([x, y, half]) => [x + half, y])];
};
/**
 * road(ctx, spine, options): the road itself.
 * from, to   the stretch that is there, 0 far … 1 near. Let `from` fall and it grows away from us
 * tone, lit, shade  colours · side −1 | 1 = where the light comes from · dashes 0..1 = the pale line in its middle, go = shift of the dashes
 * hope 0..1  1 = not built yet: only its two golden edges, as everything that is hoped for in this film
 * glow = { from, to, amount }: a stretch of it shines (5.38)
 */
export function road(ctx, spine, { from = 0, to = 1, tone = '#6d5f96', lit = '#f7c98c', shade = '#352c66', side = 1, dashes = 1, go = 0, hope = 0, glow = null } = {}) {
  if (to <= from) return;
  const cut = Array.from({ length: 61 }, (_, i) => onRoad(spine, mix(from, to, i / 60)));
  const outline = roadOutline(spine, from, to);
  const edge = (way) => (c) => cut.forEach(([x, y, half], i) => (i ? c.lineTo(x + way * half, y) : c.moveTo(x + way * half, y)));
  const [xs, ys] = [cut.map(([x]) => x), cut.map(([, y]) => y)];
  const [top, low] = [Math.min(...ys), Math.max(...ys)];
  const widest = Math.max(...cut.map(([, , half]) => half));
  if (hope < 1) {
    ctx.save();
    ctx.globalAlpha *= 1 - hope;
    body(ctx, outline, tone, fade(Math.max(...xs) + widest * side, top, Math.min(...xs), low, lit, 0.55), rim(edge(-side), shade, widest * 0.5, 0.75, { open: true }), rim(edge(side), lit, Math.min(26, widest * 0.16), 0.85, { open: true }));
    if (dashes > 0) {
      for (let i = 0; i < 26; i++) {
        const place = (i + (((go % 1) + 1) % 1)) / 26;
        const [a, b] = [place ** 0.7, Math.min(1, (place + 0.017) ** 0.7)].map((u) => mix(from, to, u));
        const [ax, ay, aw] = onRoad(spine, a);
        const [bx, by, bw] = onRoad(spine, b);
        ctx.save();
        ctx.globalAlpha *= dashes * 0.8;
        form(ctx, [[ax - aw * 0.035, ay], [ax + aw * 0.035, ay], [bx + bw * 0.035, by], [bx - bw * 0.035, by]], '#ffe9c4');
        ctx.restore();
      }
    }
    ctx.restore();
  }
  if (glow && glow.amount > 0) {
    const bright = roadOutline(spine, glow.from, glow.to);
    ctx.save();
    ctx.globalAlpha *= glow.amount;
    body(ctx, bright, P.g1, rim(bright, '#ffffff', widest * 0.12, 0.8));
    ctx.restore();
  }
  if (hope > 0) {
    ctx.save();
    ctx.globalAlpha *= hope;
    ctx.strokeStyle = P.g2;
    ctx.lineCap = 'round';
    for (const way of [-1, 1]) {
      for (let i = 0; i < 60; i += 1) {
        ctx.lineWidth = clamp(cut[i][2] * 0.05, 2, 9);
        ctx.beginPath();
        ctx.moveTo(cut[i][0] + way * cut[i][2], cut[i][1]);
        ctx.lineTo(cut[i + 1][0] + way * cut[i + 1][2], cut[i + 1][1]);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
}

/** A bent arm with a fist and a round muscle, 100 units wide, origin in its middle */
const ARM = [[-46, 34, 1], [-46, 12], [-30, 10], [-14, 2], [-6, -16], [8, -16], [15, 0], [20, -14], [18, -28], [14, -34], [16, -46], [28, -50], [40, -45], [42, -33], [38, -24], [42, -6], [44, 14], [34, 28], [14, 32], [-6, 37], [-24, 40], [-46, 34, 1]];
/** The drawing of a stop, w = px across, (x, y) = its middle: the same lines as on the notes, only the arm is drawn clearer here. glow 0 dark ink … 1 golden light, amount = how solid */
export function stopDrawing(ctx, x, y, w, kind, { glow = 0, t = 0, amount = 1 } = {}) {
  if (amount <= 0) return;
  if (kind !== 'arm') { note(ctx, x, y - w * 0.51, w, kind, { paper: 0, tape: false, curl: 0, glow, ink: amount, t }); return; }
  scaled(ctx, x, y + w * 0.02, (w * 0.86) / 100, (c) => {
    const step = Math.round(clamp(glow) * 10) / 10;
    c.globalAlpha *= amount;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    if (glow > 0) halo(c, 0, 0, 80, P.g2, 0.6 * glow, { grain: 0.2 });
    const lines = (q) => { blob(q, ARM.slice(0, -1), { close: false }); q.moveTo(26, -28); q.lineTo(38, -30); q.moveTo(8, 12); q.quadraticCurveTo(22, 14, 30, 4); };
    for (const [width, colour] of step > 0 ? [[9, mixHex('#1d2358', '#b9812c', step)], [5.5, mixHex('#1d2358', '#a8640f', step)], [2.8, mixHex('#1d2358', P.g1, step)]] : [[4.4, '#1d2358']]) {
      c.strokeStyle = colour;
      c.lineWidth = width;
      c.beginPath();
      lines(c);
      c.stroke();
    }
  });
}

/** Middle and radius of the round plate of stopSign(): [x, y, r] on the page, for a drawing that changes hands (the notes in 5.29) */
export const plateOf = (x, y, h) => [x, y - h * 0.8, h * 0.2];
/**
 * stopSign(ctx, x, y, h, stop, options): a stop sign, (x, y) = its foot, h = px. stop = 0 … 3 or one of STOPS.
 * lit      0 in the shade … 1 the light lies on it · side −1 | 1 where that comes from · glow 0..1 = the drawing itself burns golden (that part comes back)
 * hope     0..1 = 1: only a golden outline, a stop nobody has reached · name 0..1 = the plate with its name, legible from h = 560 on · rot = it sways
 * back 0..1 = seen from behind, as a dark silhouette in front of the lens
 */
export function stopSign(ctx, x, y, h, stop, { lit = 1, side = 1, glow = 0, hope = 0, name = 1, rot = 0, back = 0, t = 0 } = {}) {
  const { kind, name: label } = STOPS[stop] ?? stop;
  const step = Math.round(clamp(lit) * 10) / 10;
  scaled(ctx, x, y, h / 1000, (c) => {
    const pole = [[-13, 0], [13, 0], [11, -640], [-11, -640]];
    const plate = (q) => q.arc(0, -800, 200, 0, TAU);
    const board = (q) => q.roundRect(-168, -585, 336, 104, 18);
    if (glow > 0) halo(c, 0, -800, 460, P.g2, 0.5 * glow, { grain: 0.4 });
    if (hope < 1) {
      c.save();
      c.globalAlpha *= 1 - hope;
      body(c, pole, mixHex('#1c1a48', '#5b3a4c', step), fade(16 * side, 0, -14 * side, 0, '#ffc784', 0.85 * step));
      body(c, (q) => q.ellipse(0, 0, 60, 13, 0, 0, TAU), mixHex('#171540', '#4a3154', step));
      body(c, plate, mixHex('#2a2560', '#c78a3c', step), fade(200 * side, -960, -100 * side, -740, '#ffe39a', 0.9 * step), rim(plate, mixHex('#141238', '#6a3b2c', step), 16, 0.7, { fall: 1 }));
      if (back < 1) {
        c.globalAlpha *= 1 - back;
        const face = (q) => q.arc(0, -800, 168, 0, TAU);
        body(c, face, mixHex('#5a5488', '#f1e3c4', step), fade(-190 * side, -660, 60 * side, -820, mixHex('#3a3468', '#c09a86', step), 0.8), fade(170 * side, -930, 40 * side, -800, '#fff8e2', 0.8 * step));
        stopDrawing(c, 0, -806, 270, kind, { glow, t });
        if (name > 0) {
          c.globalAlpha *= name;
          body(c, board, mixHex('#3a3468', '#efe0bf', step), rim(board, mixHex('#1c1a48', '#c78a3c', step), 9, 0.95, { fall: 1 }));
          type(c, label, 0, -508, { size: 68, font: 'sans', weight: 700, sp: 2, align: 'center', color: '#1b1a4e' });
        }
      }
      c.restore();
    }
    if (hope > 0) {
      c.save();
      c.globalAlpha *= hope;
      c.strokeStyle = P.g2;
      c.lineWidth = 9;
      for (const path of [plate, (q) => { q.moveTo(0, -600); q.lineTo(0, 0); }]) { c.beginPath(); path(c); c.stroke(); }
      stopDrawing(c, 0, -806, 270, kind, { glow: 1, t });
      c.restore();
    }
  }, rot);
}

/**
 * crate(ctx, x, y, w, options): one wooden crate with a lever in it, (x, y) = middle of its lower edge, w = px wide, 0.8 w high.
 * open 0..1 = its front flap folds down and shows the lever · on 0..1 = the lever is thrown and glows · lit 0..1, side −1 | 1 as for the signs
 */
export function crate(ctx, x, y, w, { open = 0, on = 0, lit = 1, side = 1 } = {}) {
  const step = Math.round(clamp(lit) * 10) / 10;
  scaled(ctx, x, y, w / 100, (c) => {
    const box = [[-50, 0], [-50, -80], [50, -80], [50, 0]];
    body(c, box, mixHex('#2b2355', '#a8683a', step), fade(56 * side, -80, -40 * side, 0, '#ffd08a', 0.85 * step), fade(-54 * side, 0, 10 * side, -30, '#2f1c40', 0.7));
    c.fillStyle = mixHex('#17133c', '#5b2f2c', step);
    for (const [bx, by, bw, bh] of [[-50, -56, 100, 3], [-50, -29, 100, 3], [-50, -80, 9, 80], [41, -80, 9, 80]]) c.fillRect(bx, by, bw, bh);
    if (open > 0) {
      form(c, [[-38, -8], [-38, -72], [38, -72], [38, -8]], '#141033', fade(0, 0, 0, -60, '#5b3a4c', 0.6 * step));
      form(c, [[-38, -8], [38, -8], [44, -8 + 26 * open], [-44, -8 + 26 * open]], mixHex('#3a2c60', '#c98a4a', step));
    }
    if (on > 0) halo(c, 0, -46, 70, P.g2, 0.8 * on, { grain: 0.3 });
    // the lever: a slot and a knob on a short stick
    c.strokeStyle = mixHex('#8d84b4', P.g1, Math.max(on, 0.55 * step));
    c.lineWidth = 7;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(0, -38);
    c.lineTo(mix(-15, 15, on), mix(-22, -60, on));
    c.stroke();
    form(c, circlePts(mix(-15, 15, on), mix(-22, -60, on), 8.5, 24), mixHex('#b8aed8', P.g0, Math.max(on, 0.5 * step)));
  });
}
/**
 * cart(ctx, x, y, w, options): the small cart from the side, (x, y) = the ground under its middle, w = px long, it drives to the right.
 * go      px it has driven so far, turns the wheels · crates = how many lie on it (0 … 3), on 0..1 = their levers glow
 * lamp    0..1 = the lantern at its front with a cone of light, beam = length of that in cart lengths · lit 0..1, side · flip = drives to the left · bob 0..1 = how much it jolts
 */
export function cart(ctx, x, y, w, { go = 0, crates = 3, on = 0, lamp = 0, beam = 1.6, lit = 1, side = 1, flip = false, bob = 1 } = {}) {
  const step = Math.round(clamp(lit) * 10) / 10;
  const jolt = bob * 1.2 * Math.sin((go / w) * 21) + bob * 0.7 * Math.sin((go / w) * 34);
  const light = flip ? -side : side;
  scaled(ctx, x, y, w / 200, (c) => {
    if (lamp > 0) {
      form(c, [[112, -52], [112 + 200 * beam, -120 * beam ** 0.5], [112 + 200 * beam, 8], [112, -34]], null, (q) => { q.globalAlpha *= 0.55 * lamp; q.globalCompositeOperation = 'screen'; fade(110, 0, 112 + 190 * beam, 0, '#ffcf7a', 0.85)(q); });
      halo(c, 112, -44, 120, P.g2, 0.75 * lamp, { grain: 0.3 });
    }
    c.save();
    c.translate(0, jolt);
    for (let i = 0; i < crates; i++) crate(c, [-52, 8, -22][i], i === 2 ? -88 : -40, 60, { lit, side: light, on });
    const bed = [[-96, -42], [100, -42], [94, -26], [-90, -26]];
    body(c, bed, mixHex('#231c50', '#7a4632', step), fade(0, -46, 0, -28, '#ffcf8a', 0.7 * step));
    form(c, [[-96, -44], [-108, -84], [-102, -86], [-88, -44]], mixHex('#231c50', '#7a4632', step)); // the handle at its back
    form(c, (q) => q.roundRect(100, -56, 16, 22, 4), mixHex('#4a4378', P.g3, Math.max(lamp, step * 0.5)));
    if (lamp > 0) form(c, (q) => q.arc(114, -45, 7, 0, TAU), P.g0);
    c.restore();
    for (const wx of [-58, 62]) {
      const wheel = circlePts(wx, -20, 20, 40);
      body(c, wheel, mixHex('#17133c', '#4a2a38', step), rim(wheel, mixHex('#5a5290', '#ffcf8a', step), 4, 0.85, { fall: 1 }));
      c.strokeStyle = mixHex('#5a5290', '#e8b878', step);
      c.lineWidth = 2.6;
      for (let k = 0; k < 3; k++) {
        const angle = ((flip ? -1 : 1) * go) / (w / 200) / 20 + (k * Math.PI) / 3;
        c.beginPath();
        c.moveTo(wx - 15 * Math.cos(angle), -20 - 15 * Math.sin(angle));
        c.lineTo(wx + 15 * Math.cos(angle), -20 + 15 * Math.sin(angle));
        c.stroke();
      }
    }
  }, 0, flip);
}
/** A small tree or bush beside the road. grown 0 = seedling … 1 = full tree of height h px */
export function tree(ctx, x, y, h, { grown = 1, lit = 1, side = 1, sway = 0, tone = '#4f4a86', bright = '#f0b478' } = {}) {
  if (grown <= 0) return;
  const step = Math.round(clamp(lit) * 10) / 10;
  scaled(ctx, x, y, (h * mix(0.12, 1, s2(grown))) / 1000, (c) => {
    const fat = mix(0.5, 1, grown);
    form(c, (q) => blob(q, [[-70 * fat, 0, 1], [-40 * fat, -120], [-34 * fat, -330], [-120 * fat, -520], [-96 * fat, -540], [0, -420], [20 * fat, -640, 1], [34 * fat, -420], [130 * fat, -560], [142 * fat, -530], [44 * fat, -330], [42 * fat, -130], [78 * fat, 0, 1]]), mixHex('#1d1946', '#5a3548', step), fade(44 * side, 0, -30 * side, 0, bright, 0.7 * step));
    const crown = memo('117 tree crown', () => [[0, -700, 230], [-230, -560, 120], [240, -570, 125], [-120, -530, 130], [120, -520, 125], [-210, -700, 140], [215, -710, 145], [-110, -850, 140], [100, -870, 145], [0, -600, 120], [-60, -750, 130], [80, -720, 135]]);
    for (const [px, py, r] of crown) {
      const size = (r * clamp(grown * 1.4 - 0.2) + 20) * (1 + 0.02 * Math.sin(px + sway * 4));
      const disc = circlePts(px * mix(0.3, 1, grown) + sway * 30 * (py / -900), py, size, 40);
      body(c, disc, mixHex('#231f55', tone, step), fade(px + size * side, py - size, px - size * 0.5 * side, py + size * 0.4, bright, 0.75 * step));
    }
  });
}
