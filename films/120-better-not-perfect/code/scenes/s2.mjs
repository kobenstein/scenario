// Station 2 of film #120 (2:28 to 5:22): better a little every year. Rows 2.01 to 2.50 of docs/shots.md. Own parts: lib/s2_teile.mjs
import { art, at, bk, blob, c3i, canvas, circlePts, clamp, dress, even, flatLook, form, glide, H, halo, kf, limb, lin, memo, mix, mixHex, openInto, orb, orbIn, osc, P, personF, personS, prng, q4, rgba, ring, s2, scaled, sh, spline, spoken, type, W, words, xo } from '../../../../bausatz/index.mjs';
import { headF } from '../../../../bausatz/person-parts.mjs';
import { anlage, COAT, FLUR, flurBild, holz, kindF, kindS, lampe, loeffel, MUSTER, perle, pfosten, SCHUH, schuh, senkel, strich, WHO } from '../lib/f120_teile.mjs';
import { bueckt, clipTo, DU_KIND, durchsFenster, farbe, fels, filmBild, flaeche, frauF, frauS, GRAT, gras, grund, handBild, hausBild, hinaus, holzBuchstabe, kante, kinderZurSonne, kindSitz, kiste, klapp, loeffelMeer, nah, perlscheibe, poly, pony, POSE, renner, roller, rundeck, schnee, schwenk, seite, span, spalt, STREIF_W, stiftHand, stufe, trichter, VOLL, werde, zweiFinger, zweiFingerHand } from '../lib/s2_teile.mjs';

const LEUTE = [
  { look: dress('indigo', 'tan'), hair: 'short' }, { look: dress('plum', 'light', { hair: '#5a3524' }), hair: 'bob' }, { look: dress('slate', 'deep'), hair: 'curl' }, { look: dress(COAT.flasche, 'brown', { hair: '#2a1622' }), hair: 'bun' },
  { look: dress(COAT.schiefer, 'light', { hair: '#a7abc4' }), hair: 'short' }, { look: dress(COAT.moos, 'tan', { hair: '#241430' }), hair: 'bob' },
];
const HEMD = { look: dress(COAT.schlaf, 'light', { hair: '#a7abc4' }), hair: 'short' }; // rolled up light blue shirt sleeves: Kelly, only ever his arm
/** Dust in a beam of light */
const staub = (c, t, [x0, y0, w, h], n = 40, seed = 4, colour = '#fff0c4', big = 2.6) => {
  const r = prng(seed);
  c.save();
  c.fillStyle = rgba(colour, 0.6);
  c.beginPath();
  for (let i = 0; i < n; i += 1) {
    const [a, b, d] = [r(), r(), r()];
    const [x, y] = [x0 + ((a + t * 0.012 * (0.5 + d)) % 1) * w + 14 * Math.sin(t * 0.7 + i), y0 + (((b - t * 0.02 * (0.3 + d)) % 1) + 1) % 1 * h];
    c.moveTo(x + big, y);
    c.arc(x, y, big * (0.4 + 0.8 * d), 0, 7);
  }
  c.fill();
  c.restore();
};
const schatten = (c, x, y, w, h = w * 0.16, a = 0.4, colour = '#120b28') => form(c, (q) => q.ellipse(x, y, w, h, 0, 0, 7), rgba(colour, a));
/** The board of a shelf or a bench: front edge and top, y = upper edge of the front */
const brett = (c, x, y, w, h, { tone = 'lampe', deep = 0, l = 0.6, dark = 0.7 } = {}) => {
  c.save();
  c.beginPath();
  c.rect(x, y - deep, w, h + deep);
  c.clip();
  c.translate(x, y - deep);
  c.rotate(-Math.PI / 2);
  for (let i = 0; i * 2200 < w; i += 1) { // mirrored at the joint, so there is no seam
    c.save();
    c.translate(0, i % 2 ? (i + 1) * 2200 : i * 2200);
    c.scale(1, i % 2 ? -1 : 1);
    c.drawImage(holz(`brett ${tone}`, 420, 2200, { tone }), -h - deep, 0, h + deep + 4, 2200);
    c.restore();
  }
  c.restore();
  if (deep) form(c, poly(x, y - deep, w, deep), rgba('#fff0c4', 0.18));
  form(c, poly(x, y, w, h), null, sh(0, y - 1, 0, y + h * 0.4, '#fff0c4', l), sh(0, y + h + 1, 0, y + h * 0.35, '#2a1430', dark));
};

// ═══ 2.01 to 2.12: marks, paint, a frame, Kelly's shelf, the gate ═══
const teil1 = (T) => {
  const LOCH201 = [960, 400];
  const morgen = (c, k) => {
    grund(c, 'morgenwand', [1750, 120], 1250, [[0, '#2b2a3e'], [0.32, '#59584a'], [0.6, '#a99658'], [0.85, '#ead79a'], [1, '#fff3cc']], { low: 0.1, high: 0.86 });
    form(c, poly(-120, -120, 560, H + 240), null, sh(-120, 0, 520, 0, '#1c1a34', 0.55));
    pfosten(c, 1156, -120, 1200, 980, { tone: 'tag', size: 'nah', side: 0.12, from: 81 - 20 / 1.0889, l: 0.55 });
    return k;
  };
  const RAHMEN = [560, 70, 800, 700]; // inside of the golden frame in 2.04
  const wiese = (c, t) => {
    grund(c, 'wiese himmel', [1500, 40], 1100, [[0, '#2f5f9a'], [0.35, '#5f9ac0'], [0.68, '#a9d3d6'], [1, '#fff2c4']], { low: 0.12, high: 0.85 });
    for (const [x, y, w] of [[260, 170, 210], [1660, 250, 260], [980, 110, 160]]) {
      const dx = 10 * t - 1600;
      for (const [a, b, r] of [[-0.6, 0.1, 0.34], [-0.2, -0.12, 0.46], [0.25, -0.04, 0.4], [0.6, 0.12, 0.28]]) form(c, circlePts(x + dx + a * w, y + b * w, r * w, 40), '#e9efe6', orb(x + dx + a * w + 20, y + b * w - 30, r * w, '#ffffff', 0.8), sh(0, y + w * 0.42, 0, y, '#8fb4cc', 0.6));
    }
    form(c, (q) => { q.moveTo(-100, 620); for (let x = -100; x <= 2020; x += 40) q.lineTo(x, 520 - 40 * Math.sin(x / 300) - 0.02 * x); q.lineTo(2020, 900); q.lineTo(-100, 900); }, '#5f8a5a', sh(1500, 430, 1200, 620, '#cfe08a', 0.6));
    c.save();
    c.beginPath();
    c.moveTo(-100, 1200);
    for (let x = -100; x <= 2020; x += 30) c.lineTo(x, HANG(x));
    c.lineTo(2020, 1200);
    c.clip();
    flaeche(c, 'wiese hang', [-100, 480, W + 200, 720], [1500, 520], 900, [[0, '#24402c'], [0.3, '#4a6a34'], [0.6, '#8fa244'], [0.85, '#d9cf6a'], [1, '#fff0a8']], { low: 0.08, high: 0.85, flat: 0.6, extra: (x, y) => 0.045 * Math.sin(x / 9 + 4 * Math.sin(y / 40)) * clamp((y - 560) / 300) });
    form(c, PFAD(), '#d9b878', sh(1000, 1100, 1500, 640, '#8a6a44', 0.55), sh(1750, 560, 1450, 760, '#fff0c0', 0.7));
    c.restore();
    const r = prng(8);
    for (let i = 0; i < 130; i += 1) { // flowers
      const [a, b] = [r(), r()];
      const y = 640 + 440 * b ** 1.2;
      const size = mix(3, 13, (y - 640) / 440);
      const x = a * 2000 - 40;
      if (Math.abs(x - 1180) < 200 && y > 760) continue;
      const sway = 2.4 * Math.sin(t * 1.4 + i) * (size / 10);
      form(c, limb([[x, y + size * 2.4], [x + sway, y]], [1.4, 1]), '#3f5f2e');
      form(c, circlePts(x + sway, y, size * 0.6, 12), ['#f3efe2', '#f6cf62', '#c58ad0', '#e8a0a8'][i % 4], orb(x + sway - size * 0.2, y - size * 0.3, size * 0.6, '#ffffff', 0.6));
    }
  };
  const HANG = (x) => 640 - 70 * Math.exp(-(((x - 700) / 700) ** 2)) + 0.03 * x;
  const PFAD = () => [...spline([[1000, 1200], [1240, 900], [1500, 760], [1640, 690], [1700, 655], [1738, 640]], 30), ...spline([[1752, 640], [1734, 662], [1720, 705], [1640, 800], [1520, 940], [1480, 1200]], 30)];
  const kindDa = (s) => s.w('great luck') - 0.05;
  const rahmen = (c, t) => {
    const [x, y, w, h] = RAHMEN;
    const b = 62;
    for (const [px, py, pw, ph, k] of [[x - b, y - b, w + 2 * b, b, 0], [x - b, y, b, h, 1], [x + w, y, b, h, 2], [x - b, y + h, w + 2 * b, 112, 3]]) {
      form(c, poly(px, py, pw, ph), '#c98f34', sh(px + pw, py, px + pw * 0.3, py + ph * 0.6, '#ffeeb0', 0.75), sh(px, py + ph, px + pw * 0.3, py + ph * 0.2, '#6b3a20', 0.65));
      const [ix, iy] = [Math.min(pw, 40) / 4, Math.min(ph, 40) / 4];
      form(c, poly(px + ix, py + iy, pw - 2 * ix, ph - 2 * iy), null, sh(px, py, px + 40, py + 40, '#ffe9a8', 0.35), k === 3 ? sh(0, py + ph, 0, py + 20, '#7a4a20', 0.5) : null);
    }
    form(c, poly(x + 60, y + h + 14, w - 120, 84), '#6b3f1e', sh(x, y + h, x + w * 0.7, y + h + 90, '#a8702f', 0.7));
    return t;
  };
  /** 2.04 and 2.05. gross and dreh: the frame on its way here, dreh < 1 = it turns about its upright axis, below 0 we would see its other side; front = what is in it then */
  const bild204 = (ctx, t, s, { gross = 1, dreh = -1, front = null } = {}) => {
    const [x, y, w, h] = RAHMEN;
    const go = kindDa(s);
    const left = t - go;
    const z = 1.0 + 0.05 * s2(lin(s.a, s.b, t));
    nah(ctx, z, 1000, 620, (c) => {
      wiese(c, t);
      const [lx, ly] = [x + 400, y + 706];
      c.save();
      c.translate(x + w / 2, y + h / 2);
      c.scale(gross * Math.max(0.012, Math.abs(dreh)), gross);
      c.translate(-x - w / 2, -y - h / 2);
      if (dreh > 0) { // the side it had before
        c.save();
        c.beginPath();
        c.rect(x, y, w, h);
        c.clip();
        c.translate(x + w / 2, y + h / 2);
        c.scale(1 / gross, 1 / gross);
        c.translate(-x - w / 2, -y - h / 2);
        front(c);
        c.restore();
      }
      const [auf, eng, zu] = [s.a + 0.35, s.w('this.'), go + 0.24]; // the opening: wide, tight round the child, and then it snaps shut
      const lage = [[auf, 0], [eng, 0.62], [go, 1], [zu, 1.06], [zu + 0.4, 2]];
      const wo = clamp(kf(t, lage), 0, 2);
      const eins = Math.min(1, wo);
      const zwei = Math.max(0, wo - 1);
      const loch = { cx: mix(lx, 934, zwei), cy: mix(mix(y + h / 2, y + 398, eins), y + h - 76, zwei), a: mix(mix(452, 232, eins), 122, zwei), b: mix(mix(396, 346, eins), 84, zwei), ecke: mix(mix(11, 2.7, eins ** 0.6), 2.2, zwei), blitz: lin(zu + 0.28, zu + 0.95, t) };
      if (dreh <= 0) {
        const kind = () => {
          const turn = s2(lin(-0.35, 0.3, left));
          kindF(c, lx + 30 * turn, ly, 590, { t, who: DU_KIND, turn, hop: 60 * Math.sin(Math.PI * lin(0.05, 0.34, left)), arms: 'down', l: 0.5, r: 1 });
        };
        if (left < 0) kind(); // still behind the opening
        if (left >= 0.18) { form(c, (q) => q.ellipse(934, y + h - 26, 84, 10, 0, 0, 7), rgba('#1a2a1a', 0.35)); schuh(c, 926, y + h - 24, 132, { colours: SCHUH.child, laces: true, swing: 0.2 * Math.sin(t * 2.3), l: 0.5, r: 0.8 }); } // that is all it gets
        if (wo > 0) perlscheibe(c, RAHMEN, loch);
        if (left >= 0 && left < 0.34) kind(); // and out it goes
      }
      if (Math.abs(dreh) < 1) form(c, poly(x, y, w, h), rgba('#2a1838', 0.62 * (1 - Math.abs(dreh))));
      rahmen(c, t);
      if (dreh <= 0) words(c, t, spoken(T, 'Stay just', 'this.', s.a - 0.3), x + w / 2, y + h + 78, { size: 72, align: 'center', color: '#fff0c0' });
      c.restore();
      if (left >= 0.34) { // out over the bottom of the frame, down the path
        const u = lin(0.34, 3.0, left);
        const way = glide(u, [[0, [lx + 40, ly - 30, 590]], [0.2, [1210, 905, 560]], [0.42, [1450, 850, 370]], [0.7, [1640, 740, 200]], [1, [1735, 650, 92]]]);
        const hop = 80 * Math.sin(Math.PI * lin(0, 0.2, u));
        schatten(c, way[0], way[1] + 6, way[2] * 0.2, way[2] * 0.03, 0.34, '#1a2a1a');
        kindS(c, way[0], way[1] - hop, way[2], { t, ph: left * 2.6, amp: 1, who: DU_KIND, shoes: 1, l: 0.4, r: 1 });
      }
    });
    ctx.save();
    ctx.translate(0, 210 * clamp((gross - 1) / 1.6)); // the blades come up while the frame gets smaller
    gras(ctx, t, 'wiese', { colour: '#24402c', lit: '#cfe08a', n: 30, high: 150, seed: 9 });
    ctx.restore();
  };

  return [
    { id: '2.01', pre: T.G('Those pencil marks') - T.MR(1),
      draw(ctx, t, s) {
        const z = 1 + 0.05 * s2(lin(s.a, s.b + 0.4, t));
        nah(ctx, z, ...LOCH201, (c) => {
          morgen(c);
          const [x, y] = LOCH201;
          form(c, circlePts(x, y, 86), '#7a4526', orb(x, y, 88, '#3a1c18', 0.9, 0.7));
          halo(c, x, y, 330, '#ffcf8a', 0.7 + osc(t, 0.05, 2));
          form(c, circlePts(x, y, 60), '#ffd58a', orb(x - 8, y - 10, 46, '#ffeab8', 0.6));
          form(c, [[x - 52, y - 20], [x + 30, y + 52], [x - 420, y + 760], [x - 900, y + 620]], rgba('#ffdf9a', 0.13 + 0.02 * Math.sin(t)));
          const marks = [[748, '3', 330], [612, '4', 372], [486, '5', 350]];
          marks.forEach(([my, label, long], i) => strich(c, 1130, my, long, { thick: 9, seed: 5 + i, label, size: 62 }));
          for (const line of [[[790, 880], [838, 742]], [[838, 742], [884, 884]], [[806, 832], [872, 828]]]) form(c, limb(line, [6, 7.5, 5]), '#3b4f9a', sh(790, 740, 850, 860, '#8f9ad0', 0.6)); // her first letter
          staub(c, t, [100, 380, 900, 700], 46);
        });
        const come = s2(lin(s.w('might') - 0.75, s.w('might') + 0.25, t));
        const up = s2(lin(s.w("daughter's") - 0.1, s.w("daughter's") + 0.4, t));
        if (come > 0) kindF(ctx, mix(-260, 415, come), 1660 + 14 * Math.sin(t * 2), 1290, { t, who: WHO.daughter, back: 1, arms: 'none', turn: 0.5 * come, nod: up, l: 0.25, r: 1 });
      },
      out: { k: 'fn', lead: 0.55, dur: 1.25, fn(ctx, u, before, after) { // through the knothole
        const e = q4(u);
        const z = Math.exp(Math.log(26) * e);
        const r = 60 * z;
        nah(ctx, z, 960, 400, before);
        if (u <= 0) return;
        const k = 1 - 0.72 * Math.exp(-(r - 60) / 170);
        ctx.save();
        if (u < 1) { ctx.beginPath(); ctx.arc(960, 400, r, 0, 7); ctx.clip(); }
        ctx.globalAlpha *= lin(0, 0.2, u);
        nah(ctx, u >= 1 ? 1 : mix(k, 1, e), 960, 400, after);
        form(ctx, circlePts(960, 400, r), null, orbIn(960, 400, r, '#3a1c18', 0.8 * (1 - e), 5));
        ctx.restore();
      } } },

    { id: '2.02',
      draw(ctx, t, s) {
        nah(ctx, 1.04 + 0.05 * s2(lin(s.a, s.b, t)), 1300, 480, (c) => {
          grund(c, 'fremde wand', [420, 330], 900, [[0, '#28304e'], [0.35, '#5a6a80'], [0.65, '#a9b6b0'], [1, '#f3ecd0']], { low: 0.1, high: 0.72 });
          form(c, poly(-120, 800, W + 240, 420), '#6f5648', sh(420, 780, 900, 1000, '#e8c496', 0.7), sh(1900, 1080, 900, 900, '#2a2038', 0.8));
          form(c, poly(-120, 782, W + 240, 22), '#dfe0d0', sh(0, 806, 0, 786, '#7a8490', 0.6));
          // the window that nobody has hung a curtain on
          form(c, poly(200, 120, 400, 430), '#eceadb', sh(620, 0, 300, 0, '#9aa6a8', 0.5));
          form(c, poly(222, 142, 356, 386), '#b9dbe6', sh(400, 520, 400, 200, '#fff6d0', 0.8));
          for (let i = 0; i < 5; i += 1) form(c, circlePts(250 + i * 74, 520 - 30 * (i % 2), 60, 40), '#7fa088', orb(270 + i * 74, 480, 60, '#dfe8a0', 0.7));
          c.save(); c.fillStyle = '#b9dbe6'; c.restore();
          form(c, poly(200, 528, 400, 24), '#eceadb');
          form(c, poly(391, 142, 18, 386), '#eceadb');
          form(c, [[250, 1010], [660, 1010], [560, 820], [262, 820]], rgba('#fff0c4', 0.42));
          staub(c, t, [220, 180, 500, 620], 36, 6);
          c.drawImage(kiste('a', 330, 250), 640, 640);
          c.drawImage(kiste('b', 250, 190, { colour: '#97683c' }), 700, 470);
          c.drawImage(kiste('c', 400, 300, { offen: true }), -60, 700);
          type(c, 'BOOKS', 700, 850, { size: 44, color: '#5a3526', a: 0.85 });
          // the post and the coats of paint of the people who came later
          const [cx, w, x0] = [1390, 470, 1155];
          pfosten(c, cx, -120, 1200, w, { tone: 'tag', size: 'nah', side: 0.2, from: 500, l: 0.7 });
          const down = (from, to, lag) => mix(from, to, s2(lin(s.a + 0.35 + lag, s.a + 3.7 + lag, t)));
          const mine = [[300, '5', 210], [452, '4', 236], [596, 'ME', 222]];
          const free = down(-60, 1010, 0.5);
          mine.forEach(([y, label, long], i) => strich(c, 1215, y, long, { thick: 7.5, seed: 21 + i, label, size: 66 }));
          const rough = memo('rough', () => { const r = prng(17); return Array.from({ length: 60 }, () => r() - 0.5); });
          const coatOf = (y, colour, lit, dark, k) => {
            const edge = spline(Array.from({ length: 12 }, (_, i) => [x0 + (i / 11) * w, y + 86 * rough[(i + k * 13) % 60] + 30 * Math.sin(i * 1.1 + k * 2)]), 70).map(([a, b], i) => [a, b + 9 * rough[(i * 7 + k) % 60]]);
            form(c, [...edge.map(([a, b]) => [a + 5, b - 8]), [x0 + w, 1200], [x0, 1200]], rgba('#3a1c18', 0.35));
            form(c, [...edge, [x0 + w, 1200], [x0, 1200]], colour, sh(x0, 0, x0 + w * 0.5, 0, lit, 0.7), sh(x0 + w, 0, x0 + w * 0.45, 0, dark, 0.6));
          };
          coatOf(free, '#7a5236', '#b98a5c', '#3a2230', 0);
          coatOf(Math.max(free + 60, down(40, 1130, 0.25)), '#8fbda6', '#d9f0da', '#4a7a78', 1);
          const blade = Math.max(free + 130, down(150, 1250, 0));
          coatOf(blade, '#ece7da', '#ffffff', '#a39aa8', 2);
          form(c, poly(1061, blade, 94, 1200), '#c9c4bc', sh(1061, 0, 1150, 0, '#8a8696', 0.7));
          for (let i = 0; i < 15; i += 1) { // shavings
            const born = s.a + 0.6 + i * 0.27;
            const life = t - born;
            if (life < 0 || life > 1.6) continue;
            const y0 = Math.max(200, mix(150, 1200, s2(lin(s.a + 0.35, s.a + 3.7, born))));
            span(c, 1200 + ((i * 137) % 380) - 60 * life + 20 * Math.sin(life * 5 + i), y0 - 60 * life + 760 * life * life, 44 + (i * 17) % 40, i + life * 3, [['#efe9dc', '#9fc4b0'], ['#8fbda6', '#efe9dc'], ['#7a5236', '#d9a877']][i % 3]);
          }
          const rub = 26 * Math.sin(t * 7.5);
          const [bx, by] = [1420 + rub, blade - 18];
          form(c, [[bx - 100, by], [bx + 100, by], [bx + 52, by + 92], [bx - 52, by + 92]], '#aeb6c8', sh(bx - 100, by, bx + 40, by + 60, '#ffffff', 0.8), sh(bx + 100, by + 90, bx, by + 30, '#4a4f78', 0.6));
          form(c, limb([[bx, by + 80], [bx + 24, by + 260]], [24, 27]), '#8a4a2a', sh(bx - 30, 0, bx + 10, 0, '#e0a060', 0.7));
          handBild(c, 'schaber', bx + 34, by + 196, 330, { pose: POSE.grip, yaw: 0, roll: -16, look: LEUTE[4].look, l: 0.8, r: 0.3, arm: [1.3, 4.2] });
        });
      },
      out: kante({ lead: 0.5, dur: 1.2, ease: s2, over: true, slideA: [0, 180],
        line: (e) => Array.from({ length: 21 }, (_, i) => [-60 + i * 102, mix(-190, 1290, e) + 46 * Math.sin(i * 0.5 + e * 4) - 60 * Math.sin((i / 20) * Math.PI)]),
        edge(ctx, pts, u, t) { // a shaving as long as the picture, and it is a strand of hair
          const colour = farbe('#efe9dc', '#4a2a22', lin(0.15, 0.7, u));
          for (let k = 0; k < 3; k += 1) form(ctx, limb(pts.filter((_, i) => i % 2 === 0).map(([x, y], i) => [x, y + k * 26 - 20 + 12 * Math.sin(i + k * 2 + t * 3)]), [8, 26 - k * 5, 24 - k * 5, 22 - k * 4, 6]), colour, sh(0, pts[10][1] - 40, 0, pts[10][1] + 20, farbe('#ffffff', '#c98f5a', lin(0.15, 0.7, u)), 0.7));
        } }) },

    { id: '2.03',
      draw(ctx, t, s) {
        const bow = s2(lin(s.a + 0.3, s.w('and said') + 0.1, t)); // she comes down to us
        const druck = s.w('and said') + 0.12; // and a hand lands on our hair
        const pat = s2(lin(druck - 0.62, druck, t));
        grund(ctx, 'unten', [960, 330], 900, [[0, '#2a1838'], [0.35, '#6a3a44'], [0.65, '#b9764a'], [1, '#ffd88f']], { low: 0.08, high: 0.8 });
        const z = 1 + 0.05 * bow;
        nah(ctx, z, 960, 700, (c) => {
          // everything runs up and together, as a small one sees it
          for (let i = -6; i <= 6; i += 1) form(c, [[960 + i * 60, -120], [960 + i * 60 + 5, -120], [960 + i * 330 + 16, 1200], [960 + i * 330, 1200]], rgba('#2a1838', 0.16));
          form(c, [[700, -120], [1220, -120], [1440, 1200], [480, 1200]], '#ffe3a0', orb(960, 420, 900, '#fff8dc', 0.95), sh(0, 1200, 0, 700, '#f2b05c', 0.7));
          for (let i = 0; i < 6; i += 1) form(c, circlePts(560 + i * 170, 1010 - (i % 3) * 46, 130, 40), '#9aa04a', orb(600 + i * 170, 900, 150, '#fff0a8', 0.9));
          form(c, [[620, -120], [700, -120], [480, 1200], [300, 1200]], '#a8663a', sh(740, 300, 560, 300, '#ffe0a2', 0.85), sh(300, 900, 480, 900, '#3a1c28', 0.6));
          form(c, [[1300, -120], [1220, -120], [1440, 1200], [1620, 1200]], '#a8663a', sh(1190, 300, 1370, 300, '#ffe0a2', 0.85), sh(1620, 900, 1440, 900, '#3a1c28', 0.6));
          for (const [k, y] of [[0, 760], [1, 640], [2, 545]]) form(c, limb([[1330 + 86 * ((y - 300) / 900) + 6, y + 12], [1420 + 120 * ((y - 300) / 900) + 26, y]], [6 - k, 5 - k]), '#2a2138');
          halo(c, 960, 300, 760, '#fff0c0', 0.55);
          const jemand = { look: dress('indigo', 'light', { hair: '#5a3524' }), hair: 'bun' };
          bueckt(c, t, bow, jemand, { hand: pat, press: Math.sin((t - druck) * 9) * lin(0, 0.1, t - druck) * (1 - lin(0.3, 1.1, t - druck)) });
        });
        pony(ctx, t, pat, t - druck);
      },
      // a golden frame closes round this picture and turns over: on its other side stands the child
      out: (to) => ({ k: 'fn', lead: 0.5, dur: 1.2, fn(ctx, u, before, after, t) {
        if (u <= 0) return before(ctx);
        if (u >= 1) return after(ctx);
        const e = q4(lin(0, 0.62, u));
        const v = s2(lin(0.44, 1, u));
        bild204(ctx, t, to.s, { gross: Math.exp(mix(Math.log(2.75), 0, e)), dreh: Math.cos(Math.PI * v), front: (c) => nah(c, mix(1, 0.86, e), 960, 420, before) });
      } }) },

    { id: '2.04',
      draw: (ctx, t, s) => bild204(ctx, t, s),
      out: werde({ from: () => PFAD(), to: poly(-90, 742, 2100, 80), colour: ['#d9b878', '#b9783c'], open: 'hoch', lead: 0.5, dur: 1.3 }) },

    { id: '2.06',
      draw(ctx, t, s) {
        const pan = glide(t, [[s.a + 1.6, 0], [s.w('decades'), 420], [s.w('love'), 1010], [s.w('machines') + 0.35, 1540], [s.b + 0.6, 1590]]);
        const lx = 520 + pan * 1.62;
        grund(ctx, 'maschinenwand', [820, 260], 1050, [[0, '#0f1a34'], [0.35, '#1f4450'], [0.65, '#5f7a5a'], [1, '#f0cf88']], { low: 0.1, high: 0.72 });
        ctx.save();
        ctx.translate(-pan * 0.55, 0);
        words(ctx, t, spoken(T, 'Kevin Kelly', 'Kelly', s.a - 0.3), 150, 206, { size: 168, color: '#ffeec2' });
        words(ctx, t, spoken(T, 'helped start', 'Wired', s.a - 0.3), 158, 276, { size: 46, font: 'sans', weight: 600, sp: 6, color: '#e2b46a' });
        ctx.restore();
        ctx.save();
        ctx.translate(-pan, 0);
        form(ctx, poly(-90, 822, 3800, 70), null, sh(0, 822, 0, 890, '#0a0d24', 0.65));
        brett(ctx, -90, 742, 3800, 80, { deep: 26, l: 0.4, dark: 0.75 });
        const stand = [[440, '1980s'], [960, '1990s'], [1500, '2000s'], [2010, '2010s'], [2520, '2020s']];
        stand.forEach(([x, year], i) => {
          const on = s2(lin(x - 330, x - 90, lx - (i ? 0 : -260)));
          halo(ctx, x, 560, 420, '#ffd58a', 0.42 * on);
          schatten(ctx, x + 20, 732, 250, 13, 0.5);
          scaled(ctx, x, 730, 1.36, (c) => maschine(c, i, 0, 0, on, t));
          type(ctx, year, x - 120, 872, { size: 60, align: 'center', color: '#ffe9bc' });
          // luggage tag with a heart
          const swing = 0.1 * Math.sin(t * 2 + i) + 0.3 * ring(t - (s.a + 1 + i * 0.8), 1.2, 1.4);
          const [ax, ay] = [x + 176, 640];
          ctx.save();
          ctx.translate(ax, ay);
          ctx.rotate(swing - 0.1);
          form(ctx, limb([[0, 0], [6, 60], [0, 104]], [2.6, 2.6]), '#a83f6a');
          form(ctx, [[-20, 96], [20, 96], [38, 122], [38, 218], [-38, 218], [-38, 122]], '#efe2c2', sh(-40, 90, 20, 160, '#fffaf0', 0.7), sh(40, 220, 0, 160, '#b08a5a', 0.5));
          const beat = 1 + 0.08 * Math.max(0, Math.sin(t * 5 + i)) * on;
          scaled(ctx, 0, 172, 0.52 * beat, (c) => form(c, (q) => blob(q, [[0, 44, 1], [-46, -2], [-34, -40], [-8, -36], [0, -20, 1], [8, -36], [34, -40], [46, -2]]), '#b04a70', orb(-16, -22, 34, '#ffd0c8', 0.7)));
          ctx.restore();
        });
        ctx.restore();
        halo(ctx, lx - pan, 500, 620, '#ffe2a0', 0.3);
      },
      out: kante({ lead: 0.4, dur: 1.1, over: false, slideA: [0, -260],
        line: (e, t) => Array.from({ length: 25 }, (_, i) => { const v = i / 24; return [-60 + v * 2040, mix(1260, -300, e) + 150 * Math.sin(Math.PI * ((v * 2) % 1)) - 20 + 8 * Math.sin(t * 3)]; }),
        edge(ctx, pts, u) {
          const w = mix(5, 24, s2(lin(0, 0.5, u)));
          form(ctx, limb(pts, [w, w, w], 60), farbe('#a83f6a', '#6a2f58', u), sh(0, pts[0][1] - 40, 0, pts[0][1] + 130, '#ffb8a0', 0.55));
        } }) },

    { id: '2.07',
      draw(ctx, t, s) {
        const open = s2(lin(s.b - 0.85, s.b - 0.05, t));
        const z = mix(1.02, 1.07, lin(s.a, s.b, t));
        nah(ctx, z, 1460, 420, (c) => {
          grund(c, 'perlhimmel', [1460, 330], 1000, [[0, '#4a4a86'], [0.35, '#8a86b8'], [0.62, '#d4b9c8'], [0.82, '#f7dfd2'], [1, '#ffffff']], { low: 0.12, high: 0.85 });
          form(c, poly(-120, 800, W + 240, 420), '#a99ac0', sh(1460, 780, 900, 960, '#fff2e4', 0.8), sh(0, 1080, 700, 860, '#4a4478', 0.7));
          // cordon
          for (let i = 0; i < 5; i += 1) {
            const x = 60 + i * 190;
            if (i < 4) form(c, limb([[x, 668], [x + 95, 736], [x + 190, 668]], [9, 9]), '#6a2f58', sh(0, 650, 0, 730, '#e08a9a', 0.6));
          }
          // the gate: two leaves like shells
          form(c, poly(1180, 250, 560, 315), '#fffdf4', orb(1460, 400, 420, '#fff0b8', 0.8));
          halo(c, 1460, 420, 640, '#fff6dc', 0.4 + 0.5 * open);
          for (const side of [-1, 1]) {
            c.save();
            c.translate(1460 + side * 300 * open, 0);
            const k = 1 - 0.3 * open;
            form(c, (q) => { q.moveTo(0, 806); q.lineTo(side * 296 * k, 806); q.lineTo(side * 296 * k, 330); q.bezierCurveTo(side * 296 * k, 180, side * 160 * k, 90, 0, 60); }, '#cfd3e8',
              sh(side < 0 ? -300 : 0, 100, side < 0 ? -60 : 260, 500, '#ffffff', 0.85), sh(side * 300, 806, side * 60, 420, '#8f8ac0', 0.75), orb(side * 120, 330, 200, '#f6d6e2', 0.7), orb(side * 190, 620, 200, '#bfe9f2', 0.6));
            for (let j = 0; j < 5; j += 1) form(c, limb([[side * 24, 760 - j * 128], [side * 150 * k, 690 - j * 118], [side * 276 * k, 740 - j * 84]], [2, 3.4, 2]), '#a7a3cc');
            perleKlein(c, side * 40, 470, 24);
            c.restore();
          }
          form(c, (q) => { q.moveTo(1120, 812); q.lineTo(1120, 320); q.bezierCurveTo(1130, 130, 1300, 30, 1460, 20); q.bezierCurveTo(1620, 30, 1790, 130, 1800, 320); q.lineTo(1800, 812); q.lineTo(1758, 812); q.lineTo(1758, 330); q.bezierCurveTo(1750, 170, 1600, 66, 1460, 58); q.bezierCurveTo(1320, 66, 1170, 170, 1162, 330); q.lineTo(1162, 812); }, '#e6dfe8', sh(1100, 0, 1300, 200, '#ffffff', 0.7), sh(1800, 800, 1600, 300, '#9a90c0', 0.7));
          // the empty place, first in line
          form(c, [[846, 850], [1106, 850], [1150, 972], [826, 972]], '#5a4a86', sh(1140, 840, 900, 960, '#c9b4dc', 0.6));
          for (const [fx, dx] of [[936, -3], [1024, 3]]) { form(c, (q) => blob(q, [[fx - 20 + dx, 868], [fx + 16 + dx, 866], [fx + 26, 904], [fx + 18, 920], [fx - 20, 920], [fx - 26, 900]]), '#ffe6b0'); form(c, (q) => q.ellipse(fx - dx, 944, 20, 13, 0, 0, 7), '#ffe6b0'); }
          type(c, 'FIRST IN LINE', 976, 836, { size: 52, align: 'center', color: '#3a2a66' });
          // everybody else
          LEUTE.concat(LEUTE).slice(0, 7).forEach((one, i) => {
            const x = 690 - i * 128 - (i > 2 ? 14 : 0);
            const h = 400 + ((i * 53) % 44);
            castled(c, x, 868, h);
            personS(c, x, 868, h, { t: t + i * 0.7, ...one, lean: 0.12 * Math.sin(t * 0.9 + i), turn: i === 0 ? mix(1, 0.2, s2(lin(s.w('first in'), s.w('first in') + 0.4, t))) : i === 2 ? 0.35 : 1, nod: i === 1 ? 0.4 : 0.1, arms: i === 3 ? 'open' : 'down', l: 0.25, r: 1 });
          });
          for (let i = 0; i < 5; i += 1) { const x = 60 + i * 190; form(c, limb([[x, 650], [x, 846]], [8, 8]), '#c98f34', sh(x + 12, 0, x - 4, 0, '#fff0b8', 0.8)); form(c, circlePts(x, 640, 17, 24), '#c98f34', orb(x + 5, 633, 17, '#fffbe2', 0.9)); form(c, (q) => q.ellipse(x, 850, 34, 9, 0, 0, 7), '#8f6126'); }
          for (let i = 0; i < 4; i += 1) { const x = 60 + i * 190; form(c, limb([[x, 672], [x + 95, 752 + 4 * Math.sin(t * 1.3 + i)], [x + 190, 672]], [11, 11]), '#7a3560', sh(0, 660, 0, 750, '#f0a0a8', 0.65)); }
        });
      },
      out: { ...openInto([1196, 252, 560]), dur: 0.767 } },

    { id: '2.09', screen: [560, 34, 800],
      draw(ctx, t, s) {
        // straight from above: outside, the sill, inside
        grund(ctx, 'schwelle draussen', [960, 200], 1000, [[0, '#0f1640'], [0.4, '#2a3a5c'], [0.75, '#5f6a6a'], [1, '#b9a77a']], { low: 0.06, high: 0.62 });
        for (let i = 0; i < 7; i += 1) form(ctx, poly(-100 + i * 330 + (i % 2) * 20, -100, 7, 660), rgba('#0a0f2e', 0.6));
        form(ctx, poly(-100, 250, W + 200, 7), rgba('#0a0f2e', 0.5));
        form(ctx, poly(574, 52, 800, 450), rgba('#070a22', 0.5));
        form(ctx, poly(560, 34, 800, 450), '#8a5a34', sh(560, 480, 1200, 100, '#d9a366', 0.65), sh(1360, 34, 900, 300, '#3a2030', 0.55));
        const r = prng(3);
        for (let i = 0; i < 260; i += 1) { const [x, y] = [566 + r() * 786, 42 + r() * 434]; form(ctx, poly(x, y, 3, 12), rgba(i % 2 ? '#e8b776' : '#4a2a2a', 0.35)); }
        form(ctx, poly(590, 62, 740, 394), null, (c) => { c.strokeStyle = '#d9a366'; c.lineWidth = 7; c.strokeRect(594, 66, 732, 386); });
        brett(ctx, -100, 556, W + 200, 92, { tone: 'lampe', l: 0.9 });
        flaeche(ctx, 'dielen oben', [-100, 648, W + 200, 540], [960, 900], 900, [[0, '#2a1838'], [0.4, '#7a4630'], [0.75, '#c98b4a'], [1, '#ffd993']], { low: 0.1, high: 0.75, extra: (x) => (Math.abs(((x + 4000) / 232) % 1 - 0.5) > 0.488 ? -0.24 : 0) });
        // your feet from above. The left one stands in its shoe, the other one cannot make up its mind
        const you = WHO.you.look;
        const doubt = 1 - 0.55 * s2(lin(s.w('right') - 0.3, s.w('right') + 0.2, t)) * (1 - s2(lin(s.w('hesitate') - 0.1, s.w('hesitate') + 0.35, t)));
        const [fx, fy] = [1080 + 12 * Math.sin(t * 2.1), 470 + 40 * (1 - doubt) + 7 * Math.sin(t * 5.3)];
        const leg = (x, y, sock) => {
          form(ctx, limb([[x + 10, 1240], [x + 6, y + 330], [x, y + 170]], [120, 96, 74]), you.legs[0], sh(x - 110, 0, x - 20, 0, you.legs[1], 0.6), sh(x + 110, 0, x + 30, 0, you.legs[2], 0.7));
          return sock;
        };
        form(ctx, (q) => blob(q, [[756, 706], [820, 682], [884, 712], [898, 812], [876, 950], [764, 950], [744, 812]]), '#5a2f22', sh(740, 700, 860, 800, '#e0a060', 0.7));
        for (let i = 0; i < 4; i += 1) senkel(ctx, [[790, 778 + i * 28], [820, 768 + i * 28], [852, 780 + i * 28]], 5);
        leg(822, 730);
        const lift = 60 + 26 * doubt;
        form(ctx, (q) => blob(q, [[fx - 58 + lift, fy + lift * 0.8], [fx + 4 + lift, fy - 30 + lift * 0.8], [fx + 66 + lift, fy + 6 + lift * 0.8], [fx + 74 + lift, fy + 130 + lift], [fx + 50 + lift, fy + 280 + lift], [fx - 46 + lift, fy + 280 + lift], [fx - 66 + lift, fy + 120 + lift]]), rgba('#0a0b24', 0.5));
        form(ctx, (q) => blob(q, [[fx - 58, fy + 8], [fx - 30, fy - 26], [fx + 20, fy - 34], [fx + 62, fy - 4], [fx + 70, fy + 110], [fx + 48, fy + 250], [fx - 46, fy + 250], [fx - 66, fy + 110]]), '#f0e4cc', sh(fx - 70, fy, fx + 10, fy + 60, '#ffffff', 0.75), sh(fx + 76, fy + 160, fx + 10, fy + 90, '#9a8494', 0.65));
        for (let i = 0; i < 4; i += 1) form(ctx, limb([[fx - 34 + i * 25, fy - 22 + Math.abs(i - 1.5) * 5], [fx - 32 + i * 24, fy + 14]], [2, 1.6]), '#c9b49c');
        form(ctx, circlePts(fx + 34, fy + 6, 12, 20), '#c58a5f'); // a hole in the sock
        leg(fx + 2, fy, 1);
        form(ctx, (q) => blob(q, [[560, 1010 + 8 * Math.sin(t * 2)], [900, 962], [1330, 1006 + 8 * Math.sin(t * 2 + 1)], [1420, 1300], [500, 1300]]), you.coat[0], sh(900, 940, 900, 1060, you.coat[1], 0.7));
      },
      out: schwenk([0, 1080], { lead: 0.34, dur: 1.15, seam(ctx, u) { const y = 1080 * q4(u); ctx.save(); ctx.globalAlpha *= lin(0, 0.2, u) * (1 - lin(0.8, 1, u)); form(ctx, poly(-10, y - 170, W + 20, 340), null, (c) => { const g = c.createLinearGradient(0, y - 170, 0, y + 170); g.addColorStop(0, rgba('#0d1236', 0)); g.addColorStop(0.5, rgba('#0d1236', 0.96)); g.addColorStop(1, rgba('#0d1236', 0)); c.fillStyle = g; c.fillRect(-10, y - 170, W + 20, 340); }); ctx.restore(); } }) },

    { id: '2.10',
      draw(ctx, t, s) {
        nah(ctx, 1.03 + 0.05 * s2(lin(s.a, s.b, t)), 960, 330, (c) => loeffelMeer(c, t, { zug: 0.5 * lin(s.a - 1, s.b + 1, t) }));
        const come = xo(lin(s.a - 0.1, s.a + 0.9, t));
        const [x, y] = [1330 + 5 * Math.sin(t * 0.9), mix(1500, 470, come) + 6 * Math.sin(t * 1.3)];
        halo(ctx, x, y, 620, '#ffcf8a', 0.3);
        loeffel(ctx, x, y, 640, { gold: 0, funke: 1, long: 3.4 });
        const drop = s.w('no,') - 0.12;
        const u = lin(drop - 0.45, drop, t);
        if (u > 0) {
          ctx.save();
          ctx.translate(x + 12, mix(-240, y + 20, c3i(u)) + 14 * ring(t - drop, 3, 6));
          ctx.rotate(-0.07 + 0.5 * (1 - u) + 0.05 * ring(t - drop, 2.4, 5));
          form(ctx, poly(-196 + 12, -122 + 16, 392, 244), rgba('#070a22', 0.55));
          form(ctx, poly(-196, -122, 392, 244), '#efe6cf', sh(-196, -122, 80, 60, '#fffaf0', 0.8), sh(196, 122, 0, 20, '#c2a07a', 0.6));
          type(ctx, 'NO,', 0, -16, { size: 104, align: 'center', color: '#1b1f4a' });
          type(ctx, 'THANK YOU', 0, 76, { size: 74, align: 'center', color: '#1b1f4a' });
          ctx.restore();
        }
      },
      out: werde({ from: (t) => [[1141, 385], [1532, 358], [1549, 601], [1158, 628]], to: [[1010, 806], [1082, 802], [1086, 902], [1014, 906]], colour: ['#efe6cf', '#f3ead4'], light: '#ffffff', open: 'form', lead: 0.45, dur: 1.15 }) },

    { id: '2.11',
      draw(ctx, t, s) {
        const z = mix(1.0, 1.05, lin(s.a, s.b, t));
        nah(ctx, z, 960, 420, (c) => {
          grund(c, 'durchreiche', [960, 560], 860, [[0, '#0a1032'], [0.35, '#1b2358'], [0.65, '#3f4a86'], [1, '#8fd0e4']], { low: 0.06, high: 0.6 });
          for (let i = 0; i < 6; i += 1) for (const side of [-1, 1]) form(c, poly(960 + side * (560 + i * 150) - 7, -120, 14, 960), rgba('#050820', 0.35)); // ribs of the wall, high as a church
          // the opening
          const bogen = (q, w, top) => { q.moveTo(960 - w, 742); q.lineTo(960 - w, top + 150); q.bezierCurveTo(960 - w, top + 30, 960 - w * 0.5, top, 960, top - 20); q.bezierCurveTo(960 + w * 0.5, top, 960 + w, top + 30, 960 + w, top + 150); q.lineTo(960 + w, 742); };
          form(c, (q) => bogen(q, 470, 384), '#33407e', sh(960, 380, 960, 520, '#8fb8dc', 0.5), sh(420, 0, 620, 0, '#0a1032', 0.6));
          form(c, (q) => bogen(q, 428, 420), '#37bde0', orb(960, 640, 460, '#ecfcff', 0.95), sh(530, 420, 760, 560, '#0f7f9f', 0.7), sh(1390, 420, 1160, 560, '#0f7f9f', 0.7));
          halo(c, 960, 600, 900, P.c1, 0.42 + 0.03 * Math.sin(t * 2));
          form(c, poly(430, 736, 1060, 46), '#4a3a5c', sh(960, 730, 960, 760, '#d6f6ff', 0.85), sh(0, 784, 0, 760, '#0a0d2a', 0.8));
          // the light falls on the floor
          form(c, poly(-120, 860, W + 240, 340), '#141a48', sh(960, 850, 960, 1080, '#4f8fb0', 0.45));
          form(c, [[540, 860], [1380, 860], [1720, 1200], [200, 1200]], rgba('#8fe6ff', 0.2));
          // the board above: one dish
          for (const x of [520, 1400]) form(c, limb([[x, -120], [x, 70]], [5, 5]), '#6a5a86');
          form(c, poly(400, 60, 1120, 300), '#2a1c3c', sh(400, 60, 900, 200, '#6a4a5c', 0.6), sh(0, 362, 0, 280, '#0a0a22', 0.7));
          brett(c, 426, 84, 1068, 128, { tone: 'nacht', l: 0.6 });
          type(c, 'PERFECT', 960, 186, { size: 124, align: 'center', color: '#ecfcff', sp: 16 });
          halo(c, 960, 146, 560, P.c1, 0.22, { flat: 0.3 });
          form(c, poly(426, 222, 1068, 118), '#120c26', sh(0, 220, 0, 262, '#000010', 0.7));
          // a hand with rolled up sleeves pushes in a second line, still empty
          const t0 = s.w('Kelly has');
          const push = s2(lin(t0 - 0.6, t0 + 0.75, t));
          if (t > t0 - 0.6) {
            const x = mix(1990, 426, push);
            const away = s2(lin(t0 + 0.95, t0 + 1.6, t));
            c.save();
            c.beginPath();
            c.rect(426, 200, 1700, 170);
            c.clip();
            brett(c, x, 222, 1068, 118, { tone: 'tag', l: 0.7 });
            c.restore();
            handBild(c, 'kelly', x + 1068 + 90 + 700 * away, 282 + 8 * Math.sin(t * 3), 430, { pose: POSE.flat, yaw: 180, roll: -90, look: HEMD.look, l: 0.6, r: 0.3, top: 0.6, sleeve: 150, arm: [3.4, 0.1] });
          }
          // you, with an empty slip
          schatten(c, 960, 1012, 90, 12, 0.6);
          personF(c, 960, 1010, 262, { t, back: 1, ...WHO.you, turn: 0.2 * Math.sin(t), nod: 0.6, arms: 'hold', raise: mix(0.1, 0.45, s2(lin(s.w('what on'), s.w('ask'), t))), l: 0.6, r: 0.6,
            thing: (q) => { q.rotate(0.05 * Math.sin(t * 2)); form(q, poly(-20, -300, 200, 280), '#f3ead4', sh(0, -300, 100, -60, '#ffffff', 0.7), sh(180, 0, 60, -120, '#9ab8c8', 0.6)); } });
        });
      },
      out: werde({ from: poly(426, 222, 1068, 118), to: poly(-90, 792, 2100, 300), colour: ['#e2b474', '#b98a5a'], light: '#fff0c4', open: 'hoch', lead: 0.42, dur: 1.15, turn: 0.5, push: 1.3 }) },
  ];
};
const castled = (c, x, y, h) => schatten(c, x + 20, y + 4, h * 0.24, 10, 0.3, '#3a2a66');
const perleKlein = (c, x, y, r) => form(c, circlePts(x, y, r, 40), '#cfd3e8', orb(x - r * 0.3, y - r * 0.4, r, '#ffffff', 0.95), orb(x + r * 0.4, y + r * 0.5, r * 0.8, '#7d86b8', 0.7));
/** The new machines of five decades on Kelly's shelf, foot at (x, y). on 0..1 */
function maschine(ctx, i, x, y, on, t) {
  const glow = farbe('#1a2a40', '#aef0ff', on);
  const lit = (c, px, py, r) => halo(c, px, py, r, P.c1, 0.55 * on * (0.92 + 0.08 * Math.sin(t * 3 + i)));
  if (i === 0) { // acoustic modem with its receiver
    form(ctx, [[x - 170, y - 96], [x + 170, y - 96], [x + 186, y], [x - 186, y]], '#b9a27c', sh(x - 180, y - 90, x + 40, y, '#f6e8c0', 0.7), sh(x + 186, y, x + 20, y - 40, '#5a4a4c', 0.7));
    for (const dx of [-104, 104]) form(ctx, (q) => q.ellipse(x + dx, y - 100, 58, 20, 0, 0, 7), '#2a2438', sh(0, y - 122, 0, y - 96, '#6a6080', 0.6));
    form(ctx, limb([[x - 108, y - 124], [x - 60, y - 178], [x + 60, y - 178], [x + 108, y - 124]], [44, 26, 26, 44]), '#3a3450', sh(x - 60, y - 210, x, y - 150, '#b9a8d0', 0.7));
    for (let k = 0; k < 4; k += 1) { const live = on * (0.5 + 0.5 * Math.sin(t * 9 + k * 2)); form(ctx, circlePts(x - 48 + k * 32, y - 40, 8, 16), farbe('#4a3a3c', '#ffd76a', live)); if (live > 0.2) halo(ctx, x - 48 + k * 32, y - 40, 34, P.g2, 0.7 * live, { grain: 0 }); }
  } else if (i === 1) { // the first camera without film
    form(ctx, (q) => q.roundRect(x - 170, y - 224, 340, 224, 26), '#8a93a8', sh(x - 180, y - 230, x + 60, y - 60, '#f0f4fa', 0.75), sh(x + 170, y, x, y - 90, '#2f3558', 0.7));
    form(ctx, poly(x - 150, y - 252, 90, 34), '#4a5070', sh(x - 150, y - 254, x - 80, y - 220, '#c9d0e0', 0.6));
    form(ctx, circlePts(x + 30, y - 106, 86), '#2a2c48', sh(x - 50, y - 180, x + 40, y - 90, '#a9b0c8', 0.7));
    form(ctx, circlePts(x + 30, y - 106, 58), farbe('#10142e', '#1f5a86', on), orb(x + 10, y - 130, 40, '#d6f6ff', 0.3 + 0.6 * on));
    lit(ctx, x + 30, y - 106, 170);
  } else if (i === 2) { // laptop
    form(ctx, [[x - 196, y - 22], [x + 196, y - 22], [x + 226, y], [x - 226, y]], '#aab2c4', sh(x - 220, y - 24, x + 60, y, '#ffffff', 0.7));
    form(ctx, (q) => q.roundRect(x - 188, y - 270, 376, 250, 14), '#6a7290', sh(x - 190, y - 270, x, y - 100, '#d9deea', 0.6));
    form(ctx, poly(x - 170, y - 252, 340, 212), glow, orb(x, y - 150, 220, '#ffffff', 0.55 * on));
    for (let k = 0; k < 6; k += 1) form(ctx, poly(x - 142, y - 224 + k * 28, (120 + ((k * 71) % 140)) * lin(k * 0.12, k * 0.12 + 0.4, on), 11), '#1f5a86');
    lit(ctx, x, y - 146, 320);
  } else if (i === 3) { // phone, leaning on a book
    form(ctx, poly(x - 60, y - 60, 190, 60), '#7a3560', sh(x - 60, y - 62, x + 60, y - 10, '#e08a9a', 0.6));
    ctx.save();
    ctx.translate(x - 10, y - 8);
    ctx.rotate(-0.1);
    form(ctx, (q) => q.roundRect(-84, -276, 168, 276, 24), '#20264a', sh(-90, -270, 0, -120, '#8a93b8', 0.7));
    form(ctx, (q) => q.roundRect(-72, -262, 144, 248, 16), glow, orb(0, -170, 160, '#ffffff', 0.5 * on));
    for (let k = 0; k < 12; k += 1) form(ctx, (q) => q.roundRect(-58 + (k % 3) * 42, -236 + Math.floor(k / 3) * 46, 32, 32, 8), ['#f6cf62', '#e08a9a', '#4f7be0', '#8fbda6', '#c58ad0'][k % 5]);
    ctx.restore();
    lit(ctx, x, y - 140, 250);
  } else { // glasses that see
    const sway = 3 * Math.sin(t * 1.4);
    for (const dx of [-98, 98]) form(ctx, (q) => q.roundRect(x + dx - 84, y - 176 + sway, 168, 120, 46), '#2a2c48', sh(x + dx - 84, y - 180, x + dx, y - 90, '#c9d0e8', 0.75));
    for (const dx of [-98, 98]) form(ctx, (q) => q.roundRect(x + dx - 68, y - 160 + sway, 136, 88, 34), glow, sh(x + dx - 70, y - 160, x + dx + 40, y - 70, '#ffffff', 0.75 * on));
    form(ctx, limb([[x - 18, y - 128 + sway], [x, y - 140 + sway], [x + 18, y - 128 + sway]], [7, 7]), '#2a2c48');
    for (const side of [-1, 1]) form(ctx, limb([[x + side * 178, y - 130 + sway], [x + side * 196, y - 70], [x + side * 204, y - 4]], [8, 7, 9]), '#2a2c48', sh(x - 210, 0, x + 210, 0, '#8a93b8', 0.4));
    form(ctx, poly(x - 14, y - 60, 28, 60), '#7a4a2c', sh(x - 14, 0, x + 10, 0, '#e0a060', 0.6));
    lit(ctx, x, y - 116, 330);
  }
}

// ═══ 2.13 to 2.25: protopia, your street, the two fingers, the evenings ═══
const teil2 = (T) => {
  const PRO = 'PROTOPIA';
  const BAU = 792; // the ground of the building site
  const buchstaben = memo('protopia', () => {
    const how = [['serif', 'tag', 1], ['serif', 'lampe', 2], ['serif', 'tag', 3], ['sans', 'tag', 4], ['serif', 'lampe', 5], ['sans', 'tag', 6], ['serif', 'tag', 7]];
    const make = (k) => how.map(([font, tone, seed], i) => ({ ...holzBuchstabe(PRO[i], Math.round((font === 'sans' ? 392 : 440) * k), { font, tone, seed, weight: 800 }), sign: PRO[i] }));
    const width = (list) => list.reduce((sum, { w }) => sum + w - 48, 0) + 262;
    const list = make(0.89);
    const wide = width(list);
    let x = 960 - wide / 2;
    for (const one of list) { one.x = x; x += one.w - 48; }
    return Object.assign(list, { ax: x + 26 });
  });
  const HANDWERK = LEUTE.map(({ look, hair }) => ({ look, hair }));
  /** The last A: two beams, the bar is missing until somebody brings it */
  const letztesA = (c, x, bar) => {
    const [top, foot] = [BAU - 262, BAU];
    const apex = x + 116;
    for (const side of [-1, 1]) {
      const leg = [[apex - 34, top], [apex + 34, top], [apex + side * 112 + 34, foot], [apex + side * 112 - 34, foot]];
      form(c, leg.map(([a, b]) => [a + 15, b + 5]), '#5c3222');
      clipTo(c, leg, (q) => { q.drawImage(holz('letters tag', 600, 700, { tone: 'tag' }), x - 40 + side * 60, top - 200); });
      form(c, leg, null, sh(apex + side * 60 - 70, 0, apex + side * 60 + 10, 0, '#fff3cf', 0.45), sh(apex + side * 80 + 90, foot, apex + side * 60, top + 90, '#6b3a20', 0.5));
    }
    if (bar) balken(c, apex, BAU - 86, 128, 42);
  };
  const balken = (c, x, y, w, h, rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); form(c, poly(-w / 2 + 8, -h / 2 + 4, w, h), '#5c3222'); brett(c, -w / 2, -h / 2, w, h, { tone: 'lampe', l: 0.6 }); c.restore(); };
  const hammer = (c, x, y, size, a) => { c.save(); c.translate(x, y); c.rotate(a); form(c, limb([[0, 0], [size, 0]], [size * 0.055, size * 0.05]), '#8a5a34', sh(0, -6, 0, 6, '#e8b776', 0.6)); form(c, poly(size * 0.82, -size * 0.2, size * 0.2, size * 0.42), '#4a5070', sh(size * 0.8, -20, size, 0, '#dfe4f6', 0.7)); c.restore(); };
  const leiter = (c, x, y, h, lean = 0) => { for (const dx of [-24, 24]) form(c, limb([[x + dx, y], [x + dx + lean, y - h]], [5, 5]), '#8a5a34', sh(x + dx + 8, 0, x + dx - 3, 0, '#ffe0a2', 0.7)); for (let i = 1; i < h / 34; i += 1) form(c, limb([[x - 24 + (lean * i * 34) / h, y - i * 34], [x + 24 + (lean * i * 34) / h, y - i * 34]], [3.6, 3.6]), '#a8703c'); };
  const baustelle = (c, t, s) => {
    grund(c, 'bau himmel', [560, 560], 1100, [[0, '#4f7f9a'], [0.3, '#7fb0b0'], [0.6, '#d9d0a0'], [0.85, '#ffe0a0'], [1, '#fff4cf']], { low: 0.08, high: 0.86, flat: 0.8 });
    for (let i = 0; i < 9; i += 1) form(c, poly(-60 + i * 250, 610 - ((i * 73) % 130), 130 + ((i * 37) % 60), 320), mixHex('#6f8f8a', '#d9c890', 0.35 + 0.05 * (i % 4)), sh(0, 460, 0, 740, '#f6e2ac', 0.7));
    // the plan behind
    const plan = s2(lin(s.w('Pro, as') + 0.18, s.w('progress') + 0.25, t));
    if (plan > 0) {
      const [w, h, top] = [1500, 330, 92];
      for (let i = 0; i < 5; i += 1) {
        const local = s2(lin(i * 0.14, i * 0.14 + 0.44, plan));
        if (local <= 0) continue;
        const x = 210 + (i * w) / 5;
        c.save();
        c.beginPath();
        c.rect(x - 1, top - 40, (w / 5) * local + 2, h + 90);
        c.clip();
        c.translate(x, 0);
        c.transform(Math.max(local, 0.01), (i % 2 ? 0.05 : -0.05) * (1 - local) - (local > 0.98 ? 0 : 0), 0, 1, 0, 0);
        c.translate(-x, 0);
        form(c, poly(x, top, w / 5, h), '#1f4f9a', sh(x, 0, x + w / 5, 0, i % 2 ? '#16307f' : '#4f7be0', 0.35 + 0.4 * (1 - local)));
        c.save();
        c.beginPath();
        c.rect(x, top, w / 5, h);
        c.clip();
        c.strokeStyle = rgba('#a9d3f0', 0.35);
        c.lineWidth = 1.6;
        c.beginPath();
        for (let k = 0; k < 32; k += 1) { c.moveTo(210 + k * 50, top); c.lineTo(210 + k * 50, top + h); }
        for (let k = 1; k < 7; k += 1) { c.moveTo(210, top + k * 50); c.lineTo(1710, top + k * 50); }
        c.stroke();
        type(c, 'PROGRESS', 960, top + 236, { size: 236, align: 'center', color: '#f3efe2', sp: 14 });
        c.strokeStyle = rgba('#f3efe2', 0.8);
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(250, top + 282); c.lineTo(1670, top + 282);
        for (const mx of [250, 720, 1200, 1670]) { c.moveTo(mx, top + 268); c.lineTo(mx, top + 296); }
        c.stroke();
        c.restore();
        c.restore();
      }
    }
    brett(c, -100, BAU, 2120, 330, { tone: 'tag', l: 0.35, dark: 0.55 });
    form(c, poly(-100, BAU, 2120, 330), null, sh(0, 1100, 0, 860, '#4a2a3a', 0.6));
  };

  // ── the street ──
  const KASTEN = STREIF_W * 1.12;
  const strasse = (c, t, s, { shift = 0, lift = () => 0 } = {}) => {
    for (let i = 0; i < 7; i += 1) {
      const x = -60 + i * KASTEN + shift;
      if (x > 2100 || x < -KASTEN - 100) continue;
      const up = lift(i);
      c.drawImage(hausBild(i), x, 24 - i * 9 - up, KASTEN - 7, 1130);
      form(c, poly(x - 7, -120, 7, 1320), farbe('#0d1030', '#6b3a20', i / 6));
      form(c, poly(x, -120, 5, 1320), rgba('#fff3cf', 0.35));
    }
  };
  const MITTE = [170, 206, 242]; // yaw of little things
  const STUFE = 806;

  // ── evenings ──
  const LAGEN = 118;
  const lagen = () => art('lagen', 2120, 1300, (c) => { // hundreds of evenings, each as thin as paper
    const r = prng(41);
    for (let i = 0; i < LAGEN; i += 1) {
      const y = i * 11;
      const colour = mixHex(['#2a2358', '#3b2f6e', '#5a3a62', '#8a4a4c', '#234a5e'][Math.floor(r() * 5)], '#ffb86a', 0.05 + 0.2 * r());
      form(c, poly(0, y, 2120, 11), colour, sh(1060, y - 1, 1060, y + 9, '#ffd9a0', 0.4));
      form(c, poly(0, y + 9.4, 2120, 1.8), '#0d0e2c');
      for (let k = 0; k < 9; k += 1) if (r() < 0.62) { const x = r() * 2100; form(c, poly(x, y + 2.2, 7, 6), r() < 0.8 ? '#ffe2a0' : '#fff6d8'); }
    }
  }, 1.5);

  // ── the shop ──
  const DOSE = { x: 640, y: 574, w: 340, h: 430, fuss: 170, rot: -0.13 }; // the tin with the dent, foot = how far its foot is below its middle
  const BILD = { oben: -122, hoch: 224, dreh: 150 }; // the street on its label: upper edge, height, how far it is turned
  const STRASSE = [0, 1, 2, 3, 4, 5, 6];
  const druck = () => art('dose strasse', STREIF_W * 7, 830, (c) => { STRASSE.forEach((i, k) => c.drawImage(hausBild(i), k * STREIF_W, -100, STREIF_W + 1, 1000)); form(c, poly(0, 0, STREIF_W * 7, 830), rgba('#f2d9a8', 0.14)); });
  const mass = BILD.hoch / 830; // one px of the street on the tin
  const aufDose = (px) => { const bogen = px * mass - BILD.dreh - 114; const r = DOSE.w / 2; return r * Math.sin(clamp(bogen / r, -1.5, 1.5)); }; // where a place of the street stands on the round tin
  const FENSTER = [3 * STREIF_W + 126, 326, 52, 64]; // the one window
  const FENSTERCHEN = () => { // the same in the picture of the shop, without camera
    const [x0, x1] = [aufDose(FENSTER[0]), aufDose(FENSTER[0] + FENSTER[2])];
    const [y0, y1] = [BILD.oben + FENSTER[1] * mass, BILD.oben + (FENSTER[1] + FENSTER[3]) * mass];
    const [mx, my] = [(x0 + x1) / 2, (y0 + y1) / 2];
    const [co, si] = [Math.cos(DOSE.rot), Math.sin(DOSE.rot)];
    return [DOSE.x + mx * co - my * si - (x1 - x0) / 2, DOSE.y + mx * si + my * co - (y1 - y0) / 2, x1 - x0, y1 - y0];
  };
  const grosseDose = (c, t) => {
    const { w, h, fuss } = DOSE;
    const [o, u] = [fuss - h, fuss];
    const rand = [[-w / 2, o], [w / 2, o], [w * 0.5, o + h * 0.36], [w * 0.4, o + h * 0.5], [w * 0.5, o + h * 0.66], [w / 2, u], [-w / 2, u], [-w * 0.5, o + h * 0.62], [-w * 0.47, o + h * 0.5], [-w * 0.5, o + h * 0.4]];
    form(c, rand, '#9aa4bc', sh(-w / 2, 0, w * 0.1, 0, '#ffffff', 0.75), sh(w / 2, 0, w * 0.1, 0, '#3a4468', 0.7));
    for (const y of [o + 16, o + 27, u - 28, u - 17]) form(c, limb([[-w / 2, y], [0, y + 9], [w / 2, y]], [2, 2.4, 2]), rgba('#4a5478', 0.6));
    clipTo(c, rand, (q) => {
      form(q, poly(-w / 2, o + 42, w, h - 84), '#7a8f6a', sh(-w / 2, 0, w * 0.1, 0, '#e6f0c0', 0.7), sh(w / 2, 0, w * 0.1, 0, '#22301f', 0.6));
      const strasse = druck();
      const licht = s2(lin(T.G('happening') - 0.08, T.G('happening') + 0.3, t));
      const r = w / 2;
      const an = licht > 0 ? hausBild(3, 1) : null;
      for (let x = -r + 1; x < r - 1; x += 4) { // the street goes round the tin
        const b = r * Math.asin(clamp(x / r, -1, 1));
        const b2 = r * Math.asin(clamp((x + 4) / r, -1, 1));
        const sx = (b + BILD.dreh + 114) / mass;
        if (sx < 0 || sx > STREIF_W * 7 - 20) continue;
        const y = BILD.oben + 7 * Math.sqrt(Math.max(0, 1 - (x / r) ** 2));
        const k = strasse.width / (STREIF_W * 7);
        q.drawImage(strasse, sx * k, 0, Math.max(1, ((b2 - b) / mass) * k), 830 * k, x, y, 4.6, BILD.hoch);
        if (an && sx > FENSTER[0] - 6 && sx < FENSTER[0] + FENSTER[2] + 6) {
          const k2 = an.width / STREIF_W;
          q.save();
          q.globalAlpha *= licht;
          q.drawImage(an, (sx - 3 * STREIF_W) * k2, (FENSTER[1] + 94) * k2, Math.max(1, ((b2 - b) / mass) * k2), (FENSTER[3] + 12) * k2, x, y + (FENSTER[1] - 6) * mass, 4.6, (FENSTER[3] + 12) * mass);
          q.restore();
        }
      }
      form(q, poly(-w / 2, BILD.oben, w, BILD.hoch + 8), null, sh(-w / 2 - 10, 0, -w * 0.3, 0, '#10122e', 0.75), sh(w / 2 + 6, 0, w * 0.16, 0, '#10122e', 0.85));
      // the dent
      form(q, [[w * 0.5, o + h * 0.34], [w * 0.17, o + h * 0.47], [w * 0.41, o + h * 0.5]], rgba('#ffffff', 0.3));
      form(q, [[w * 0.41, o + h * 0.5], [w * 0.17, o + h * 0.47], [w * 0.3, o + h * 0.58], [w * 0.5, o + h * 0.68]], rgba('#0c0f2c', 0.5));
      if (licht > 0) { const x = (aufDose(FENSTER[0]) + aufDose(FENSTER[0] + FENSTER[2])) / 2; const y = BILD.oben + 7 + (FENSTER[1] + 32) * mass; halo(q, x, y, 56, '#ffe29a', 0.85 * licht); halo(q, x, y, 15, '#fff6cf', 0.7 * licht, { grain: 0 }); }
    });
    form(c, (q) => q.ellipse(0, o, w / 2, w * 0.1, 0, 0, 7), '#c9d3e4', sh(-w / 2, 0, w * 0.2, 0, '#ffffff', 0.85));
    form(c, (q) => { q.ellipse(0, o + 3, w * 0.41, w * 0.074, 0, 0, 7); }, '#aab4cc', sh(0, o - 26, 0, o + 20, '#6a7496', 0.6));
    c.save();
    c.translate(-34, o + 96);
    c.rotate(-0.09);
    form(c, poly(-138 + 5, -45 + 7, 276, 90), rgba('#10122e', 0.45));
    form(c, poly(-138, -45, 276, 90), '#f6cf62', sh(-138, -45, 60, 40, '#fffbe2', 0.7));
    type(c, '1% BETTER', 0, 18, { size: 49, align: 'center', color: '#5a2a2c', font: 'sans', weight: 800 });
    c.restore();
  };
  /** The camera of the shop: [zoom, x, y of the place that stays where it is] */
  const ladenSicht = (t) => {
    const [a, b, c] = [T.G('Next to paradise'), T.G("You'd hardly"), T.G('Nobody has ever')];
    const hin = q4(lin(b - 0.6, b + 0.42, t));
    const z = Math.exp(mix(Math.log(mix(1.02, 1.07, lin(a, b, t))), Math.log(2.12), hin)) * (1 + 0.09 * s2(lin(b + 0.2, c + 0.4, t)));
    return [z, mix(1200, 412, hin), mix(560, 610, hin)];
  };
  function laden(ctx, t) {
    const [z, fx, fy] = ladenSicht(t);
    const fern = lin(1.15, 1.8, z);
    grund(ctx, 'laden', [1330, 200], 900, [[0, '#141a3a'], [0.35, '#3a3a5c'], [0.65, '#9a7a62'], [1, '#ffe6b4']], { low: 0.07, high: 0.72 });
    nah(ctx, z, fx, fy, (c) => {
      const weg = s2(lin(T.G('discount') + 0.62, T.G('discount') + 1.35, t)); // and off she goes with the pearl
      form(c, [[1240, -120], [1420, -120], [1700, 420], [960, 420]], rgba('#fff0c4', 0.2));
      halo(c, 1330, 240, 520, '#ffe6b4', 0.5);
      form(c, (q) => blob(q, [[1140, 372], [1200, 330], [1330, 352], [1460, 330], [1520, 372], [1500, 420], [1160, 420]]), '#5a2a5c', sh(1330, 320, 1330, 400, '#d99ac0', 0.7), sh(1520, 420, 1400, 380, '#1f1038', 0.6)); // up there, on velvet
      for (const x of [1172, 1488]) { form(c, circlePts(x, 372, 9, 16), '#d79f38', orb(x - 3, 368, 9, '#fffbe2', 0.9)); }
      brett(c, -100, 420, 2120, 46, { tone: 'lampe', l: 0.8 });
      form(c, poly(-100, 466, 2120, 90), null, sh(0, 466, 0, 552, '#0a0d24', 0.7));
      for (let i = 0; i < 5; i += 1) { const x = 90 + i * 168; dose(c, x, 420, 120, 168, i); }
      if (weg <= 0) perle(c, 1330, 232 + 2 * Math.sin(t), 118, { rand: 0.8 });
      // down here, the bin
      form(c, [[190, 640], [1090, 640], [1030, 1140], [250, 1140]], rgba('#0a0d24', 0.55));
      const r = prng(12);
      for (let i = 0; i < 26; i += 1) { c.save(); c.translate(270 + r() * 750, 660 + r() * 300 + (i < 8 ? 0 : 40)); c.rotate((r() - 0.5) * 2.6); dose(c, 0, 60, 104, 142, i); c.restore(); }
      c.save(); // the one with the dent
      c.translate(DOSE.x, DOSE.y);
      c.rotate(DOSE.rot + 0.02 * Math.sin(t * 1.2) * (1 - fern) + 0.08 * ring(t - T.G('that looks like'), 2, 3) * (1 - fern));
      grosseDose(c, t);
      c.restore();
      c.save();
      c.strokeStyle = '#8a93b0';
      c.lineWidth = 7;
      c.beginPath();
      for (let i = 0; i <= 9; i += 1) { c.moveTo(190 + i * 100, 640); c.lineTo(250 + i * 86.6, 1140); }
      for (let i = 1; i < 5; i += 1) { c.moveTo(190 + i * 14, 640 + i * 112); c.lineTo(1090 - i * 14, 640 + i * 112); }
      c.globalAlpha *= 0.55;
      c.stroke();
      c.restore();
      form(c, limb([[184, 700], [1096, 700]], [11, 11]), '#aab2c8', sh(0, 688, 0, 706, '#ffffff', 0.8));
      // the hand goes for the pearl
      const reach = s2(lin(T.G('discount') - 1.5, T.G('discount') + 0.1, t));
      const [wx, wy] = [260 * weg, -1250 * weg];
      if (weg > 0) perle(c, 1330 + wx, 232 + wy, 118, { rand: 0.8 });
      if (weg < 1) handBild(c, 'greif', mix(1650, 1500, reach) + 4 * Math.sin(t * 2) + wx, mix(1180, 520, reach) + wy, 420, { pose: POSE.reach, yaw: 150, roll: -14, look: WHO.you.look, l: 0.9, r: 0.3, top: 0.8, arm: [0.9, 3.6] });
    });
  }

  // ── the evenings on the stairs ──
  const PFLOCK = [512, 676, 840, 1004, 1168]; // the pegs
  const ABENDE = [ // what hangs there on evening 0 … 4
    [['jacke', '#56683a'], ['schal', '#7a3f6a'], ['ranzen'], ['schirm'], ['mantel', '#3f5678']],
    [['regen', '#2f7a80'], ['ranzen'], null, ['muetze', '#8f4a5e'], ['mantel', '#3f5678']],
    [['schal', '#5a7ab0'], ['mantel', '#4a2d63'], ['schirm'], ['jacke', '#7d86b8'], ['beutel']],
    [['muetze', '#3f6a8a'], ['schal', '#7a3f6a'], ['mantel', '#4a2d63'], ['schal', '#5f8a7a'], ['jacke', '#56683a']],
    [['ranzen'], ['hut'], ['jacke', '#8d78b8'], ['beutel'], ['regen', '#2f7a80']],
  ];
  const ding = (art2, col) => art(`haken ${art2} ${col ?? ''}`, 240, 460, (c) => {
    c.translate(120, 24);
    const [hell, tief] = [mixHex(col ?? '#8a5a34', '#ffe6b0', 0.55), mixHex(col ?? '#8a5a34', '#160c2a', 0.6)];
    const stoff = (...rest) => [col, sh(-100, 0, -16, 60, hell, 0.75), sh(104, 0, 26, 0, tief, 0.75), ...rest];
    if (art2 === 'jacke' || art2 === 'regen' || art2 === 'mantel') {
      const lang = art2 === 'mantel' ? 372 : 250;
      const w = art2 === 'mantel' ? 84 : 72;
      for (const side of [-1, 1]) form(c, limb([[side * w * 0.6, 48], [side * w * 1.02, lang * 0.42], [side * w * 0.94, lang * 0.74]], [24, 23, 17]), mixHex(col, '#160c2a', side > 0 ? 0.35 : 0.12), sh(side * w * 1.4, 0, side * w * 0.9, 0, side < 0 ? hell : tief, 0.7));
      form(c, (q) => blob(q, [[-16, 2], [16, 2], [w * 0.66, 34], [w * 0.8, 120], [w * 0.98, lang, 1], [w * 0.3, lang + 9], [-w * 0.3, lang - 4], [-w * 0.98, lang + 6, 1], [-w * 0.8, 120], [-w * 0.66, 34]]), ...stoff());
      form(c, limb([[2, 40], [6, lang * 0.6], [3, lang]], [2, 2.6, 2]), rgba(tief, 0.9));
      for (const fx of [-0.42, 0.46]) form(c, limb([[w * fx, 90], [w * fx * 1.2, lang * 0.7], [w * fx * 1.36, lang]], [1, 4, 5]), rgba(tief, 0.5));
      if (art2 === 'regen') form(c, (q) => blob(q, [[-34, 6], [0, -10], [34, 6], [44, 52], [0, 84], [-44, 52]]), mixHex(col, '#ffffff', 0.12), sh(-40, 0, 14, 40, hell, 0.8), sh(0, 90, 0, 40, tief, 0.6));
      else form(c, (q) => blob(q, [[-30, 14], [0, 4], [30, 14], [36, 42], [0, 62], [-36, 42]]), tief, sh(-36, 10, 10, 30, col, 0.7));
      for (let i = 0; i < 3; i += 1) form(c, circlePts(-9, 92 + i * lang * 0.18, 4.4, 12), hell);
    }
    if (art2 === 'schal') {
      form(c, limb([[20, 0], [32, 130], [26, 246]], [17, 21, 20]), mixHex(col, '#160c2a', 0.35));
      form(c, limb([[-10, 0], [-26, 150], [-18, 330]], [18, 23, 22]), ...stoff());
      for (const [x, y] of [[-22, 270], [-20, 298], [28, 206]]) form(c, limb([[x - 20, y], [x + 20, y + 2]], [6, 6]), mixHex(col, '#ffffff', 0.55));
      for (let i = 0; i < 5; i += 1) form(c, limb([[-36 + i * 9, 336], [-37 + i * 9, 364]], [2.4, 1.6]), hell);
    }
    if (art2 === 'muetze') {
      form(c, (q) => blob(q, [[-50, 98], [-46, 42], [-6, 14], [42, 40], [50, 96], [0, 108]]), ...stoff());
      form(c, (q) => q.roundRect(-58, 86, 116, 32, 14), mixHex(col, '#ffffff', 0.4), sh(-58, 0, 0, 0, '#ffffff', 0.5), sh(60, 0, 10, 0, tief, 0.6));
      for (let i = 0; i < 9; i += 1) form(c, limb([[-48 + i * 12, 90], [-48 + i * 12, 114]], [1.6, 1.6]), rgba(tief, 0.5));
      form(c, circlePts(0, 6, 22, 30), '#efe2c8', orb(-8, -4, 20, '#ffffff', 0.9), sh(16, 26, 0, 4, '#8a7a80', 0.6));
    }
    if (art2 === 'schirm') {
      form(c, (q) => { q.moveTo(0, 0); q.lineTo(0, 1); }, '#000000');
      form(c, limb([[2, 6], [20, -4], [30, 14], [14, 34], [6, 60]], [5, 5, 5, 5, 5]), '#8a5a34', sh(-6, 0, 16, 0, '#ffe0a2', 0.7));
      form(c, (q) => blob(q, [[-8, 58, 1], [22, 58, 1], [30, 120], [12, 330, 1], [4, 330, 1], [-22, 130]]), '#234a5e', sh(-26, 0, 0, 0, '#a9d3d6', 0.7), sh(34, 0, 8, 0, '#0a1030', 0.7));
      for (const x of [-5, 9]) form(c, limb([[x, 66], [x + 3, 180], [8, 320]], [1.6, 2, 1]), rgba('#0a1030', 0.6));
      form(c, limb([[8, 326], [8, 356]], [3, 2]), '#aab2c8');
      form(c, limb([[-22, 142], [28, 136]], [5, 5]), '#7a3f6a');
    }
    if (art2 === 'ranzen') {
      form(c, limb([[-50, 74], [0, 0], [50, 74]], [6, 7, 6]), '#5a3222', sh(-50, 0, 0, 0, '#e0a060', 0.6));
      form(c, (q) => q.roundRect(-72, 70, 144, 134, 18), '#7a4a2c', sh(-74, 70, 10, 160, '#f0b878', 0.7), sh(76, 204, 10, 130, '#2a1430', 0.7));
      form(c, (q) => { q.moveTo(-76, 74); q.lineTo(76, 74); q.lineTo(74, 140); q.quadraticCurveTo(0, 172, -74, 140); }, '#8f5a34', sh(-76, 70, 20, 130, '#ffd098', 0.7), sh(0, 172, 0, 128, '#3a1c18', 0.5));
      for (const x of [-34, 34]) { form(c, poly(x - 7, 118, 14, 48), '#4a2a24'); form(c, poly(x - 9, 146, 18, 13), '#c9b48c', sh(0, 146, 0, 154, '#ffffff', 0.6)); }
    }
    if (art2 === 'beutel') {
      form(c, limb([[-14, 84], [0, 0], [14, 84]], [3, 3.4, 3]), '#c9b48c');
      form(c, (q) => blob(q, [[-20, 74], [20, 74], [64, 140], [58, 226], [0, 252], [-58, 226], [-64, 140]]), '#3f6a6a', sh(-66, 0, 0, 0, '#bfe0d0', 0.75), sh(70, 240, 16, 170, '#10242e', 0.75));
      form(c, limb([[-24, 82], [24, 82]], [7, 7]), '#234a4e');
      for (const x of [-26, 4, 30]) form(c, limb([[x * 0.4, 92], [x, 150], [x * 1.3, 214]], [1, 4, 2]), rgba('#10242e', 0.5));
    }
    if (art2 === 'hut') {
      form(c, (q) => q.ellipse(0, 76, 104, 72, 0.12, 0, 7), '#cdb489', sh(-100, 10, 20, 90, '#fff6da', 0.8), sh(104, 150, 20, 90, '#6b4a3a', 0.6));
      form(c, (q) => q.ellipse(4, 70, 54, 40, 0.12, 0, 7), '#b99a6c', sh(-50, 30, 20, 80, '#ffeec4', 0.75), sh(58, 110, 10, 80, '#5a3a34', 0.6));
      form(c, (q) => { q.ellipse(4, 72, 57, 43, 0.12, 0, 7); q.ellipse(4, 69, 50, 36, 0.12, 7, 0, true); }, '#7a3f6a');
      for (const k of [0.72, 0.86]) { c.save(); c.strokeStyle = rgba('#8a6a4a', 0.5); c.lineWidth = 2; c.beginPath(); c.ellipse(0, 76, 104 * k, 72 * k, 0.12, 0, 7); c.stroke(); c.restore(); }
    }
  }, 1.3);
  const haken = (c, t, k) => {
    brett(c, 440, 236, 800, 42, { tone: 'lampe', l: 0.75, dark: 0.7 });
    form(c, poly(440, 278, 800, 40), null, sh(0, 276, 0, 316, '#120a28', 0.5));
    PFLOCK.forEach((x, i) => {
      const was = ABENDE[k][i];
      form(c, limb([[x, 256], [x + 3, 272], [x, 286]], [7, 6, 7.5]), '#c98f34', orb(x - 3, 280, 9, '#fffbe2', 0.8));
      if (!was) return;
      c.save();
      c.translate(x, 282);
      c.rotate((((i * 7 + k * 5) % 5) - 2) * 0.012 + 0.006 * Math.sin(t * 1.1 + i));
      c.save();
      c.globalAlpha *= 0.34; // its shadow on the wall, away from the lamp
      c.translate(30, 12);
      c.drawImage(memo(`haken schatten ${was}`, () => { const b = ding(...was); const [bild, q] = canvas(b.width, b.height); q.drawImage(b, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#120a28'; q.fillRect(0, 0, b.width, b.height); return bild; }), -120, -24, 240, 460);
      c.restore();
      c.drawImage(ding(...was), -120, -24, 240, 460);
      c.restore();
    });
  };

  return [
    { id: '2.13',
      draw(ctx, t, s) {
        const said = s.w('Pro, as');
        const step = bk(lin(said - 0.05, said + 0.45, t), 1.1);
        const dolly = 0.97 + 0.03 * lin(s.a, s.b, t); // below 1 on purpose (sky and bench go on for 100 px): the word and the carpenter beside it keep their air
        nah(ctx, dolly, 960, 640, (c) => {
          baustelle(c, t, s);
          const rise = (i) => 1 - bk(lin(s.a - 0.75 + i * 0.07, s.a - 0.1 + i * 0.07, t), 1.2);
          const list = buchstaben;
          const bar = s2(lin(said - 0.55, said - 0.1, t));
          const letters = (from, to) => { for (let i = from; i < to; i += 1) { const { picture, x, w, h } = list[i]; schatten(c, x + w / 2 + 12, BAU + 3, w * 0.42, 9, 0.35, '#3a1c28'); c.save(); c.beginPath(); c.rect(x - 60, -200, w + 120, BAU + 204); c.clip(); c.drawImage(picture, x, BAU - h + 34 + rise(i) * 420); c.restore(); } };
          // behind the letters: ladder and people
          leiter(c, list[4].x + 40, BAU, 360, 30);
          personF(c, list[4].x + 66, BAU - 210, 168, { t, back: 1, ...HANDWERK[1], arms: 'reach', raise: 0.7 + 0.3 * Math.sin(t * 6), l: 1, r: 0.3 });
          letters(3, 7);
          letztesA(c, list.ax, bar >= 1);
          personF(c, list[5].x + 70, BAU - 250, 166, { t, sit: 1, ...HANDWERK[2], arms: 'hold', raise: 0.5 + 0.5 * Math.sin(t * 5), l: 1, r: 0.3 });
          const ax = list.ax + 116;
          if (bar < 1) { // here comes the bar
            const x = mix(ax + 330, ax, bar);
            balken(c, x, mix(BAU - 122, BAU - 86, bar), 128, 42, 0.12 * Math.sin(bar * 6));
          }
          personS(c, mix(ax + 380, ax + 128, bar), BAU + 26, 232, { t, ph: (bar * 2.2), amp: Math.sin(Math.PI * clamp(bar)), flip: true, ...HANDWERK[5], arms: 'carry', hold: 1 - lin(0.95, 1, bar) * 0.6, load: () => {}, l: 1, r: 0.5 });
          c.save(); // PRO takes a step towards us
          c.translate(list[0].x + 330, BAU);
          c.scale(1 + 0.08 * step, 1 + 0.08 * step);
          c.translate(-list[0].x - 330 - 18 * step, -BAU + 28 * step);
          letters(0, 3);
          personS(c, list[0].x + 6, BAU + 40, 236, { t, ...HANDWERK[0], arms: 'open', act: 0.5, l: 0.8, r: 1 });
          hammer(c, list[0].x + 64, BAU - 108, 74, -0.9 + 0.8 * Math.abs(Math.sin(t * 6.5)));
          c.restore();
          personF(c, list[2].x + 110, BAU - 246 - 28 * step, 158, { t, sit: 1, ...HANDWERK[3], arms: 'reach', raise: 0.75 + 0.25 * Math.sin(t * 7), l: 1, r: 0.4 });
          staub(c, t, [100, 380, 1700, 420], 50, 12, '#fff6d8', 3);
          halo(c, 520, 560, 900, '#ffe2a0', 0.24);
        });
      },
      out: hinaus([792, 478, 336], { lead: 0.55, dur: 1.0 }) },

    { id: '2.15',
      draw(ctx, t, s) {
        const z = mix(1.02, 1.08, lin(s.a, s.b, t));
        nah(ctx, z, 960, 560, (c) => {
          grund(c, 'kuehl', [960, 200], 980, [[0, '#24406a'], [0.35, '#5f8fae'], [0.65, '#b9dbe0'], [1, '#f6fbf4']], { low: 0.1, high: 0.86 });
          const reihe = (y, h, seed, names) => {
            for (let i = 0; i < 9; i += 1) becher(c, 60 + i * 228 + (seed % 2) * 90, y, h, i > 0 && i < 7 ? names[i % names.length] : '', [['#e8b0b8', '#fbe6e0'], ['#a9c98f', '#eef6d8'], ['#f2cf7a', '#fff6d8'], ['#b8a0d0', '#f0e6fa'], ['#8fb8d8', '#e6f6ff']][(i * 2 + seed) % 5]);
            form(c, poly(-120, y, W + 240, 30), '#cfe0e4', sh(0, y - 2, 0, y + 14, '#ffffff', 0.9), sh(0, y + 32, 0, y + 14, '#4a7490', 0.6));
            form(c, poly(-120, y + 30, W + 240, 60), null, sh(0, y + 30, 0, y + 88, '#24406a', 0.55));
          };
          reihe(196, 230, 1, ['PLAIN', 'CHERRY', 'VANILLA', 'PEACH']);
          reihe(1010, 250, 2, ['']);
          for (const [x, name, k] of [[330, 'PEACH', 0], [1590, 'CHERRY', 1]]) becher(c, x, 724, 380, name, [['#f2cf7a', '#fff6d8'], ['#e8b0b8', '#fbe6e0']][k]);
          form(c, poly(-120, 724, W + 240, 34), '#cfe0e4', sh(0, 722, 0, 740, '#ffffff', 0.9), sh(0, 760, 0, 740, '#4a7490', 0.6));
          schatten(c, 960, 728, 200, 12, 0.35, '#24406a');
          becher(c, 960, 724, 480, '', ['#c98b4a', '#ffe9c0']);
          // its label shows the building site
          form(c, (q) => q.roundRect(778, 464, 364, 217, 14), '#7fb0b0', sh(778, 700, 1000, 520, '#ffe0a0', 0.8));
          form(c, poly(778, 622, 364, 46), '#c98b4a', sh(0, 620, 0, 660, '#ffe0a2', 0.6));
          type(c, 'PROTOPIA', 960, 624, { size: 84, align: 'center', color: '#8a4a24' });
          type(c, 'PROTOPIA', 957, 621, { size: 84, align: 'center', color: '#ffe9bc' });
          // a spoon sticks to the rim
          const stuck = s.w('yogurt') - 0.35;
          const wob = 0.22 * ring(t - stuck, 2.6, 4) + 0.02 * Math.sin(t * 2);
          const u = bk(lin(stuck - 0.4, stuck, t), 1);
          c.save();
          c.translate(mix(1700, 1176, u), mix(-260, 262, u));
          c.rotate(-2.5 + wob);
          loeffel(c, 0, -56, 170, { gold: 0, funke: 0, long: 5.4 });
          form(c, (q) => blob(q, [[-40, -108], [6, -128], [42, -96], [34, -40], [-4, -14], [-38, -46]]), '#fbf6ea', orb(8, -50, 50, '#ffffff', 0.9), sh(-30, -120, 0, -70, '#d9b8a8', 0.6));
          c.restore();
        });
      },
      out: kante({ lead: 0.12, dur: 1.05, over: true, slideA: [0, 60],
        line: (e) => Array.from({ length: 13 }, (_, i) => { const x = -80 + i * 174; return [x, mix(-560, 1720, e) + (960 - x) * 0.42]; }),
        edge(ctx, pts, u) { // the foil rolls back
          const r = 34 + 70 * Math.sin(Math.PI * clamp(u));
          form(ctx, limb(pts, [r, r * 1.1, r], 40), '#b9c4d8', sh(pts[6][0] - 20, pts[6][1] - r, pts[6][0] + 10, pts[6][1] + r * 0.2, '#ffffff', 0.9), sh(pts[6][0] + 20, pts[6][1] + r * 1.05, pts[6][0], pts[6][1] + r * 0.2, '#4a5580', 0.8));
        } }) },

    { id: '2.16',
      draw(ctx, t, s) {
        const [thing, trouble, work, that] = [s.w('new thing'), s.w('new trouble'), s.w('people get'), s.w('on that')];
        const near = s2(lin(s.r('2.17') - 0.55, s.r('2.17') + 0.55, t));
        const shift = mix(lin(s.a - 0.4, s.r('2.17'), t) * -130, -548, near);
        const z = mix(1.0, 1.36, near);
        const wave = lin(s.w('gets a') - 0.1, s.w('year') + 0.2, t) * 8;
        nah(ctx, z, 960, 800, (c) => {
          form(c, poly(-200, -400, 2400, 1700), '#1a1f4c');
          strasse(c, t, s, { shift, lift: (i) => 34 * Math.sin(Math.PI * clamp(wave - i)) });
          const X = (i, u) => -60 + (i + u) * KASTEN + shift;
          // the last year is a building site
          const gx = X(6, 0);
          for (const dx of [14, 236]) form(c, limb([[gx + dx, 836], [gx + dx, 210]], [5, 5]), '#6a4a34', sh(gx + dx + 6, 0, gx + dx - 4, 0, '#ffe0a2', 0.7));
          for (const py of [370, 540, 690]) form(c, poly(gx + 2, py, 252, 12), '#a8703c', sh(0, py - 2, 0, py + 10, '#ffe0a2', 0.7));
          form(c, limb([[gx + 14, 690], [gx + 236, 540]], [4, 4]), '#6a4a34');
          const hit = Math.abs(Math.sin(t * 6.5));
          personS(c, gx + 110, 370, 150, { t, ...LEUTE[2], arms: 'open', act: 0.4 + 0.4 * hit, l: 0.5, r: 1 });
          hammer(c, gx + 142, 262, 60, -1.2 + 1.1 * hit);
          personF(c, gx + 172, 540, 146, { t, back: 1, ...LEUTE[1], arms: 'reach', raise: 0.6 + 0.4 * Math.sin(t * 2), l: 0.5, r: 1 });
          // somebody waters the flowers in an earlier year
          personS(c, X(1, 0.62), 846, 168, { t, ...LEUTE[4], arms: 'pull', l: 0.4, r: 0.8 });
          // a year with something new, a year of trouble, a year of work
          c.save();
          c.beginPath();
          c.rect(X(3, 0), 300, KASTEN - 7, 900);
          c.clip();
          for (let i = 0; i < 4; i += 1) {
            const u = xo(lin(thing - 0.35 + i * 0.1, thing + 0.75 + i * 0.1, t));
            const x = mix(X(3, -0.4), X(3, 0.2 + i * 0.2), u);
            if (u > 0) { schatten(c, x, 902 + (i % 2) * 34, 44, 5, 0.4); roller(c, x, 902 + (i % 2) * 34, 104, { colour: '#2fa89a' }); }
          }
          c.restore();
          c.save();
          c.beginPath();
          c.rect(X(4, 0), 300, KASTEN - 7, 900);
          c.clip();
          for (let i = 0; i < 6; i += 1) {
            const u = lin(trouble - 0.4 + i * 0.09, trouble + 0.2 + i * 0.09, t);
            if (u <= 0) continue;
            const [x, y] = [mix(X(4, -0.4), X(4, 0.15 + ((i * 0.37) % 0.72)), xo(u)), 898 + ((i * 41) % 46)];
            const flat = [1.45, -1.5, 1.7, -1.2, 1.35, -1.75][i];
            roller(c, x, y, 110, { rot: flat * bk(lin(0.45, 1, u), 1.2), colour: '#2fa89a', flip: i % 2 > 0 });
          }
          if (t > trouble - 0.4) personF(c, X(4, mix(1.3, 0.52, xo(lin(trouble - 0.35, trouble + 0.45, t)))), 858, 172, { t, ...LEUTE[3], turn: Math.sin(t * 3) * 0.8, arms: 'down', l: 0.6, r: 1 });
          c.restore();
          c.save();
          c.beginPath();
          c.rect(X(5, 0), 300, KASTEN - 7, 900);
          c.clip();
          const rack = bk(lin(work - 0.25, work + 0.25, t), 1.2);
          for (let i = 0; i < 5; i += 1) {
            const x = X(5, 0.16 + i * 0.13);
            if (rack > 0.03) form(c, limb([[x - 14, 908], [x - 14, 908 - 62 * rack], [x + 14, 908 - 62 * rack], [x + 14, 908]], [4, 4, 4, 4]), '#6a7290', sh(x + 20, 0, x - 10, 0, '#eef1fb', 0.8));
            const u = s2(lin(work + 0.1 + i * 0.09, work + 0.5 + i * 0.09, t));
            if (u > 0) roller(c, x + 8, mix(1060, 926, u), 96, { rot: mix(1.2, -0.05, u), colour: '#2fa89a' });
          }
          personS(c, X(5, 0.86), 926, 178, { t, flip: true, ...LEUTE[0], bow: 0.35 * rack, arms: 'open', act: 0.3, l: 1, r: 0.5 });
          // and the next new thing looks round the corner
          const peek = s2(lin(that - 0.1, that + 0.45, t));
          if (peek > 0) lieferbox(c, X(5, mix(1.2, 0.8, peek)), 1010, 78, t);
          c.restore();
        });
      },
      out: { k: 'fn', lead: 0.5, dur: 1.2, fn(ctx, u, before, after) {
        if (u <= 0) return before(ctx);
        after(ctx);
        if (u >= 1) return;
        const bild = seite(before);
        const B = KASTEN * 1.36;
        const X = (i) => 960 + (-60 + i * KASTEN - 548 - 960) * 1.36;
        const stueck = (i) => { const [a, b] = [Math.max(0, X(i) - 10), Math.min(W, X(i) + B - 9)]; ctx.drawImage(bild, a, 0, b - a, H, a - X(i) - B / 2, -540, b - a, H); };
        [[4, 0.3, -0.05], [3, 0.35, 0.04], [2, 0.41, -0.05], [6, 0.38, 0.07]].forEach(([i, los, kipp]) => { // the other years let go one after the other
          const v = lin(los, los + 0.5, u);
          if (v >= 1) return;
          ctx.save(); ctx.translate(X(i) + B / 2, 540 + 1420 * v ** 2.1); ctx.rotate(kipp * v ** 1.4); stueck(i); ctx.restore();
        });
        const e = q4(lin(0, 0.56, u));
        ctx.save();
        ctx.globalAlpha *= 1 - lin(0.86, 1, u);
        ctx.translate(mix(X(5) + B / 2, 960, e), mix(540, 441, e));
        ctx.rotate((-Math.PI / 2) * e);
        ctx.scale(mix(1, 50 / B, q4(lin(0.06, 0.56, u))), mix(1, 2.06, e));
        stueck(5);
        const brettig = s2(lin(0.14, 0.46, u));
        if (brettig > 0) form(ctx, poly(-B / 2 - 5, -540, B, H), rgba('#8a5a34', brettig), sh(B / 2, 0, -B * 0.1, 0, '#ffd9a0', 0.75 * brettig), sh(-B / 2, 0, -B * 0.1, 0, '#2a1430', 0.7 * brettig));
        ctx.restore();
      } } },

    // One place, one camera: 2.18 shows the shop, and while everybody looks at the pearl the camera goes to the tin, 2.19
    { id: '2.18',
      draw: laden,
      out: { k: 'fn', lead: 0.6, dur: 1.0, fn(ctx, u, before, after) { (u < 0.5 ? before : after)(ctx); } } },

    { id: '2.19',
      draw: laden,
      out: durchsFenster((t) => { const [z, fx, fy] = ladenSicht(t); const [x, y, w, h] = FENSTERCHEN(); return [fx + (x - fx) * z, fy + (y - fy) * z, w * z, h * z]; }, { lead: 0.45, dur: 1.35 }) },

    { id: '2.20',
      draw(ctx, t, s) {
        const from = s.r('2.21');
        const bis = s.w('nothing happens') + 0.45;
        const rush = lin(from - 0.35, bis, t) * 4; // one evening after another
        const short = s2(lin(from - 0.2, bis, t));
        const k = Math.min(4, Math.round(rush)); // the coats change while the lamp is low
        const tief = rush <= 0 || rush >= 4 ? 0 : (0.5 + 0.5 * Math.cos(2 * Math.PI * (rush - Math.floor(rush) - 0.5))) ** 2.2;
        const an = 1 - 0.86 * tief;
        nah(ctx, 1.02 + 0.05 * lin(s.a, s.b, t), 960, 560, (c) => {
          grund(c, 'treppenabend', [430, 300], 1000, [[0, '#1a1236'], [0.35, '#4a2f5a'], [0.65, '#a86a52'], [1, '#ffd993']], { low: 0.07, high: 0.66 });
          // boards on the lower half of the wall
          flaeche(c, 'treppenwand unten', [-120, 636, 2160, 324], [480, 700], 1050, [[0, '#160f30'], [0.4, '#4a2a3c'], [0.75, '#8a5238'], [1, '#d99a58']], { low: 0.06, high: 0.62, extra: (x) => (Math.abs(((x + 4000) / 92) % 1 - 0.5) > 0.474 ? -0.16 : 0) });
          form(c, poly(-120, 626, 2160, 20), '#a8703c', sh(0, 624, 0, 642, '#ffe0a2', 0.7), sh(1700, 0, 900, 0, '#2a1838', 0.7));
          haken(c, t, k);
          lampe(c, 340, 196, { on: an, t });
          // the stairs go up on the right
          for (let i = 6; i >= 0; i -= 1) {
            const [x, y] = [1296 + i * 118, 862 - i * 92];
            form(c, poly(x, y, W + 120 - x, 1200 - y), mixHex('#6b3a20', '#1a1236', 0.2 + i * 0.08), sh(x, 0, x + 260, 0, '#c98b4a', 0.75 - i * 0.09));
            form(c, poly(x - 10, y - 10, W + 130 - x, 18), mixHex('#c98b4a', '#2a1838', 0.1 + i * 0.1), sh(x - 10, 0, x + 200, 0, '#ffe0a2', 0.8 - i * 0.09));
          }
          for (let i = 0; i < 7; i += 1) form(c, limb([[1352 + i * 118, 852 - i * 92], [1352 + i * 118, 640 - i * 92]], [6, 6]), '#8a5a34', sh(1340 + i * 118, 0, 1354 + i * 118, 0, '#ffe0a2', 0.6)); // the banister
          form(c, limb([[1290, 676], [1352, 636], [2070, 76]], [14, 13, 13]), '#a8703c', sh(1500, 480, 1520, 520, '#ffe0a2', 0.7));
          form(c, limb([[1296, 962], [1296, 672]], [15, 13]), '#a8703c', sh(1278, 0, 1300, 0, '#ffe0a2', 0.8));
          form(c, circlePts(1296, 654, 24, 30), '#c98b4a', orb(1288, 646, 22, '#ffe9bc', 0.9));
          form(c, poly(-120, 958, 2160, 260), '#6b3a20', sh(760, 940, 760, 1080, '#e0a060', 0.7), sh(1900, 0, 1300, 0, '#2a1838', 0.6));
          form(c, poly(-120, 952, 2160, 12), '#d9a05c', sh(1900, 0, 1100, 0, '#5a3222', 0.7));
          // the bench for the shoes. Hers get bigger, and nobody notices that either
          schatten(c, 560, 962, 230, 12, 0.4);
          form(c, poly(400, 838, 318, 114), rgba('#160c26', 0.55));
          for (const x of [402, 694]) form(c, poly(x, 832, 24, 126), '#7a4628', sh(x, 0, x + 18, 0, '#ffd9a0', 0.6));
          brett(c, 386, 814, 346, 28, { tone: 'lampe', deep: 16, l: 0.8 });
          const gross = mix(74, 98, k / 4);
          for (const [x, col, g] of [[470, SCHUH.grau, 104], [610, k > 2 ? ['#5a3f7a', '#e0c8f6', '#241438'] : ['#8d78b8', '#f0ddff', '#463564'], gross], [640, k > 2 ? ['#5a3f7a', '#e0c8f6', '#241438'] : ['#8d78b8', '#f0ddff', '#463564'], gross]]) schuh(c, x, 954 - (x === 610 ? 6 : 0), g, { colours: col, laces: false, l: 0.9, r: 0.3 });
          schatten(c, 640, 960, 150, 12, 0.4);
          personS(c, 700, 958, 560, { t, sit: 1, ...WHO.you, arms: 'desk', nod: -0.35 + 0.2 * Math.sin(t * 1.1), l: 0.9, r: 0.8 });
          schatten(c, 1300, 960, 130, 12, 0.4);
          const play = Math.max(0, Math.sin(t * 1.9));
          const hoch = mix(508, 532, short); // she does grow, in front of everybody
          kindSitz(c, 1300, 958, hoch, { t, flip: true, kurz: short, arm: [262 + 40 * play, -470 + 20 * play], nod: 0.4 * Math.sin(t * 1.3), l: 0.6, r: 1 });
          // cards, more of them every evening
          const karte = (x, y, rot, face, g = 1) => { c.save(); c.translate(x, y); c.rotate(rot); form(c, (q) => q.roundRect(-25 * g, -36 * g, 50 * g, 72 * g, 6 * g), face ? '#f3efe2' : '#2f6a5a', sh(-26 * g, -36 * g, 10 * g, 10 * g, face ? '#ffffff' : '#bfe0a8', 0.6)); if (face) form(c, circlePts(0, 0, 10 * g, 20), face); else form(c, poly(-17 * g, -28 * g, 34 * g, 56 * g), null, (q) => { q.strokeStyle = '#dff0b8'; q.lineWidth = 2.4 * g; q.strokeRect(-17 * g, -28 * g, 34 * g, 56 * g); }); c.restore(); };
          for (let i = 0; i < 5 + 4 * k; i += 1) karte(960 + (((i * 37) % 11) - 5) * (6 + i * 0.5), 942 - i * 3.2, 1.35 + (((i * 53) % 17) - 8) * 0.07, i % 2 ? '#8a3f5e' : '#1a2358', 0.9);
          for (let i = 0; i < 4; i += 1) karte(834 + i * 15, 724 + Math.abs(i - 1.5) * 6 + 3 * Math.sin(t * 1.3), -0.3 + i * 0.2, null);
          const e = hoch / 1000;
          const [hx, hy] = [1300 - e * (262 + 40 * play), 958 - e * (470 - 20 * play)];
          for (let i = 0; i < 4; i += 1) karte(hx - 34 + i * 14, hy - 34 + Math.abs(i - 1.5) * 5, -0.35 + i * 0.2, null);
          halo(c, 960, 560, 900, '#ffcf8a', 0.16);
          if (tief > 0) form(c, poly(-140, -140, 2200, 1400), rgba('#0a0720', 0.8 * tief));
        });
      },
      out: werde({ from: [[838, 690], [888, 690], [888, 762], [838, 762]], to: poly(484, 136, 554, 100), light: '#dff0b8', open: 'form', lead: 0.45, dur: 1.05, push: 1.2,
        skin(ctx, pts, u) { // the back of a card, and it is the back of a book
          const [xs, ys] = [pts.map((p) => p[0]), pts.map((p) => p[1])];
          const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
          const [w, h] = [x1 - x0, y1 - y0];
          form(ctx, pts, '#2f6a5a', sh(x1, y0, x0 + w * 0.3, y1, '#bfe0a8', 0.65), sh(0, y1 + 4, 0, y0 + h * 0.4, '#0f2c2c', 0.55));
          const buch = s2(lin(0.45, 0.9, u));
          ctx.save();
          ctx.globalAlpha *= 1 - lin(0.4, 0.75, u);
          ctx.strokeStyle = '#dff0b8';
          ctx.lineWidth = 3.4;
          ctx.strokeRect(x0 + w * 0.16, y0 + h * 0.12, w * 0.68, h * 0.76);
          ctx.restore();
          if (buch > 0) { // it opens a little and shows its pages
            const d = h * 0.33 * buch;
            form(ctx, poly(x0 - 2, (y0 + y1) / 2 - d, w * 0.95, 2 * d), '#efe3c4', sh(0, (y0 + y1) / 2 - d, 0, (y0 + y1) / 2, '#fffaf0', 0.7), sh(0, (y0 + y1) / 2 + d, 0, (y0 + y1) / 2, '#a88a6a', 0.7));
            for (let i = 1; i < 6; i += 1) form(ctx, poly(x0, (y0 + y1) / 2 - d + (i * d) / 3, w * 0.94, 1.6), rgba('#8a6a4a', 0.4));
          }
        } }) },

    { id: '2.22',
      draw(ctx, t, s) {
        const [lean, lay, pen, two] = [s.w('against'), s.w('lay a'), s.w('pencil'), s.w('two fingers')];
        const gone = s2(lin(s.r('2.23') - 0.25, s.r('2.23') + 0.4, t));
        const lift = s2(lin(s.r('2.23') - 0.55, s.r('2.23') + 0.1, t));
        const line = s2(lin(pen + 0.02, pen + 0.62, t));
        const fit = s2(lin(two + 0.02, two + 0.55, t));
        const z = 1.03 + 0.05 * s2(lin(two - 0.2, two + 1.4, t)) + 0.09 * s2(lin(s.r('2.23') + 0.1, s.b, t));
        nah(ctx, z, 1190, 515, (c) => {
          zweiFinger(c, t, { kopf: s2(lin(lean - 0.5, lean + 0.25, t)) * (1 - gone), buch: s2(lin(lay - 0.05, lay + 0.62, t)), stift: line, finger: fit, weg: lift });
          if (line > 0 && line < 1) for (let i = 0; i < 12; i += 1) { const born = i / 12; if (line > born) { const life = (line - born) * 1.4; form(c, circlePts(1000 + 384 * born + 8 * Math.sin(i * 4), 470 + 120 * life * life + i % 4, 2.6 * (1 - life * 0.6), 8), '#ffe2a6'); } } // the wood dusts
          const near = s2(lin(pen - 0.65, pen, t)) * (1 - s2(lin(pen + 0.66, pen + 1.2, t)));
          if (near > 0) stiftHand(c, mix(1900, 1000 + 384 * line, near), mix(1500, 468, near) + 2 * Math.sin(t * 22) * (line > 0 && line < 1 ? 1 : 0));
          const away = 1 - fit * (1 - s2(lin(s.r('2.23') - 0.35, s.r('2.23') + 0.25, t)));
          if (away < 1) zweiFingerHand(c, 1010 + 1000 * away, 515 + 60 * away, 94, { sway: 1.6 * Math.sin(t * 1.7) });
        });
      },
      out: spalt({ y: [462, 568], lead: 0.35, dur: 1.15 }) },

    { id: '2.24',
      draw(ctx, t, s) {
        const land = s2(lin(s.r('2.25') - 0.35, s.w('same way') + 0.35, t));
        const open = s2(lin(s.b - 0.95, s.b - 0.4, t));
        if (land < 1) {
          const drift = 30 * (t - s.a);
          nah(ctx, 1.02 + 0.04 * lin(s.a, s.b, t), 960, 540, (c) => {
            c.drawImage(lagen(), -100, -130 + drift);
            halo(c, 960, 540, 1100, '#ffcf8a', 0.3);
            form(c, poly(-120, -120, 2160, H + 240), null, sh(-120, 0, 420, 0, '#0a0d2a', 0.7), sh(2040, 0, 1500, 0, '#0a0d2a', 0.7));
          });
        }
        const swap = s2(lin(s.r('2.25') - 0.85, s.r('2.25') - 0.3, t));
        if (swap > 0) { ctx.save(); ctx.globalAlpha *= swap; jahre(ctx, t, land, open); ctx.restore(); }
        // the pencil lines, as high as houses, above and below
        const away = s2(lin(0, 0.7, land));
        for (const [y, dir] of [[-70, -1], [986, 1]]) {
          const edge = Array.from({ length: 24 }, (_, i) => [-60 + i * 90, 12 * Math.sin(i * 1.3) + 7 * Math.sin(i * 2.9)]);
          const dy = y + dir * 260 * away;
          if (away < 1) form(ctx, [...edge.map(([a, b]) => [a, dy + b]), ...edge.toReversed().map(([a, b]) => [a, dy + 150 - b * 0.7])], '#2a2138', sh(0, dir < 0 ? dy + 160 : dy - 10, 0, dir < 0 ? dy + 70 : dy + 70, '#8a7f9c', 0.75));
        }
        if (away < 1) { // you on the lower one, looking up
          const y = 990 + 260 * away;
          personF(ctx, 640, y, 150, { t, back: 1, ...WHO.you, nod: 1, turn: 0.4 * Math.sin(t * 0.8), l: 0.4, r: 0.9 });
        }
      },
      out: { ...openInto([700, 330, 520]), dur: 0.767 } },
  ];
};
/** A pot of yogurt: middle x, foot y, height h */
function becher(c, x, y, h, name, [colour, lit]) {
  const w = h * 0.86;
  form(c, [[x - w * 0.5, y - h * 0.94], [x + w * 0.5, y - h * 0.94], [x + w * 0.4, y], [x - w * 0.4, y]], '#f3efe6', sh(x - w * 0.52, 0, x - w * 0.1, 0, '#ffffff', 0.9), sh(x + w * 0.5, y, x + w * 0.1, y - h * 0.3, '#8fa8bc', 0.6));
  form(c, [[x - w * 0.475, y - h * 0.72], [x + w * 0.475, y - h * 0.72], [x + w * 0.418, y - h * 0.16], [x - w * 0.418, y - h * 0.16]], colour, sh(x - w * 0.5, 0, x + w * 0.05, 0, lit, 0.65));
  form(c, (q) => q.roundRect(x - w * 0.54, y - h, w * 1.08, h * 0.075, h * 0.03), '#c9d3e0', sh(x - w * 0.5, y - h, x, y - h * 0.95, '#ffffff', 0.9), sh(x + w * 0.54, y, x + w * 0.2, y - h * 0.9, '#5a6a90', 0.6));
  form(c, (q) => blob(q, [[x + w * 0.48, y - h * 0.99, 1], [x + w * 0.66, y - h * 1.01], [x + w * 0.64, y - h * 0.94], [x + w * 0.5, y - h * 0.93, 1]]), '#dfe6f0', sh(0, y - h * 1.02, 0, y - h * 0.94, '#ffffff', 0.7));
  if (name) type(c, name, x, y - h * 0.4, { size: h * 0.19, align: 'center', color: '#3a2a4a' });
}
/** A tin, foot at y, middle x */
function dose(c, x, y, w, h, i, dent = false) {
  const [colour, lit] = [['#7a8f6a', '#e6f0c0'], ['#a8665a', '#ffd0b0'], ['#5a7a9a', '#d0e6f6'], ['#8a6a9a', '#ecd0f6'], ['#b08a4a', '#ffe9b0']][i % 5];
  const side = dent ? [[-w / 2, -h], [w / 2, -h], [w * 0.5, -h * 0.72], [w * 0.36, -h * 0.5], [w * 0.5, -h * 0.26], [w / 2, 0], [-w / 2, 0], [-w * 0.5, -h * 0.4], [-w * 0.46, -h * 0.6]] : [[-w / 2, -h], [w / 2, -h], [w / 2, 0], [-w / 2, 0]];
  const put = side.map(([a, b]) => [x + a, y + b]);
  form(c, put, '#9aa4bc', sh(x - w / 2, 0, x + w * 0.1, 0, '#ffffff', 0.75), sh(x + w / 2, 0, x + w * 0.1, 0, '#3a4468', 0.7));
  clipTo(c, put, (q) => form(q, poly(x - w / 2, y - h * 0.84, w, h * 0.68), colour, sh(x - w / 2, 0, x + w * 0.1, 0, lit, 0.7), sh(x + w / 2, 0, x + w * 0.1, 0, '#2a1c40', 0.55)));
  form(c, (q) => q.ellipse(x, y - h, w / 2, w * 0.09, 0, 0, 7), '#c9d3e4', sh(x - w / 2, 0, x + w * 0.2, 0, '#ffffff', 0.8));
}
/** A little box on wheels that brings parcels: the next new thing */
function lieferbox(c, x, y, size, t) {
  scaled(c, x, y + 1.5 * Math.sin(t * 9), size / 100, (q) => {
    for (const wx of [-34, 0, 34]) form(q, circlePts(wx, -12, 13, 24), '#14102c', orb(wx - 4, -16, 11, '#8a84b8', 0.8));
    form(q, (p) => p.roundRect(-52, -92, 104, 76, 20), '#e6ecf4', sh(-54, -92, 20, -30, '#ffffff', 0.8), sh(54, -14, 10, -40, '#6a7aa0', 0.7));
    form(q, (p) => p.roundRect(-50, -66, 42, 24, 11), '#1a2a4a');
    for (const ex of [-38, -20]) form(q, circlePts(ex, -54, 5, 14), P.c1);
    form(q, limb([[34, -92], [38, -140]], [2.4, 2]), '#4a5070');
    form(q, circlePts(38, -142, 6, 14), '#f6cf62');
  });
}
/** The same layers as years: a land up to a mountain, every ridge hardly higher than the one before. m 0..1 = from layers to land, open 0..1 = a gap for the next picture */
function jahre(ctx, t, m, open) {
  const n = 58;
  grund(ctx, 'jahre himmel', [1280, 300], 900, [[0, '#2a2358'], [0.35, '#7a4a72'], [0.65, '#e0906a'], [1, '#ffe6ac']], { low: 0.1, high: 0.86 });
  halo(ctx, 1280, 250, 520, '#ffe6ac', 0.5 * m);
  const r = prng(5);
  for (let i = 0; i < n; i += 1) { // the farthest first
    const near = i / (n - 1);
    const flat = i * (1240 / n) - 90;
    const base = 1130 - 700 * (1 - near) ** 0.72;
    const high = 330 * (1 - near) ** 2.3;
    const seed = [r(), r(), r()];
    const pts = [];
    for (let x = -60; x <= 1980; x += 60) {
      const hill = high * Math.exp(-(((x - 1280) / mix(330, 900, near)) ** 2)) + 10 * near * Math.sin(x / 210 + seed[0] * 6) + 5 * Math.sin(x / 90 + seed[1] * 6);
      pts.push([x, mix(flat, base - hill, m)]);
    }
    const mist = 1 - near;
    const colour = mixHex(mixHex('#241c4c', '#7a4458', stufe(0.3 + 0.7 * seed[2] * 0.6)), '#f0a878', stufe(0.72 * mist));
    const shift = open * (pts[16][1] < 480 ? -260 : 300) * (Math.abs(pts[16][1] - 470) < 260 ? 1 : 0.5);
    form(ctx, [...pts.map(([x, y]) => [x, y + shift]), [1980, 1300], [-60, 1300]], colour);
    ctx.save();
    ctx.strokeStyle = rgba('#ffe2a6', 0.32 + 0.3 * mist);
    ctx.lineWidth = 1 + 1.6 * near;
    ctx.beginPath();
    pts.forEach(([x, y], k) => (k ? ctx.lineTo(x, y + shift) : ctx.moveTo(x, y + shift)));
    ctx.stroke();
    ctx.restore();
    const size = mix(3, 9, near);
    for (let k = 0; k < 4; k += 1) { const a = ((seed[0] * 7 + k * 0.27) % 1) * 1920; const j = Math.min(pts.length - 1, Math.round((a + 60) / 60)); if ((i * 7 + k * 3) % 5 < 3) form(ctx, poly(a, pts[j][1] + shift + 4 + size * 0.4, size, size * 0.85), '#ffe6ac'); }
  }
  form(ctx, VOLL, null, sh(0, 1140, 0, 760, '#1a1238', 0.55 * m));
  if (open > 0) { halo(ctx, 960, 476, 900, '#ffe0a0', 0.85 * open, { flat: 0.42 }); halo(ctx, 960, 476, 460, '#fff6d8', 0.7 * open, { flat: 0.55 }); }
}

// ═══ 2.27 to 2.37: one percent, the little shoes, the run, the party that never was ═══
const teil3 = (T) => {
  const BODEN = 872; // the ground of 2.27
  const HOCH = 3.02; // px of one board in the wide picture
  const STAPEL = [1190, 520]; // left edge and width of the stack
  /** Heights of the stack: 100 boards, then one percent more with every step of a life */
  const alter = (t, s) => 70 * lin(s.w('Give it') - 0.1, s.w('twice') + 0.32, t);
  const stapel = (c, height, from) => { // boards from the ground up to `height` px
    const [x, w] = STAPEL;
    const r = prng(90);
    const n = Math.ceil(height / HOCH);
    for (let i = 0; i < n; i += 1) {
      const [a, b] = [(r() - 0.5) * 14, (r() - 0.5) * 12];
      const tone = r();
      const y = BODEN - (i + 1) * HOCH;
      if (y > from + 1200) continue;
      const old = i < 100;
      const high = Math.min(HOCH, height - i * HOCH);
      c.fillStyle = mixHex(old ? '#a8703c' : '#d9a050', old ? '#d9a05c' : '#ffe0a0', stufe(tone));
      c.fillRect(x + a, BODEN - i * HOCH - high, w + b, high);
      c.fillStyle = old ? '#5a3222' : '#a8602c';
      c.fillRect(x + a, BODEN - i * HOCH - high * 0.24, w + b, high * 0.24);
    }
    form(c, poly(x - 10, BODEN - height, w + 20, height), null, sh(x - 10, 0, x + w * 0.35, 0, '#fff0c4', 0.35), sh(x + w + 10, 0, x + w * 0.5, 0, '#2a1430', 0.55));
  };
  /** You at that age. Behind the post with your marks the child becomes a grown-up, and later the stick is picked up on the way */
  const PFOSTEN28 = 372;
  const lebenX = (age) => mix(232, 1082, age / 70);
  const lebender = (c, t, age) => {
    const x = lebenX(age);
    const gross = age < 18 ? mix(104, 306, lin(0, 18, age) ** 0.72) : age < 50 ? mix(306, 326, lin(18, 24, age)) : mix(326, 298, lin(50, 70, age));
    const ph = (x - 232) / (0.6 * 290);
    schatten(c, x + 6, BODEN + 4, 26 + gross * 0.1, 7, 0.4);
    halo(c, x, BODEN - gross * 0.55, 230, '#ffd58a', 0.3);
    if (x < PFOSTEN28) kindS(c, x, BODEN, gross, { t, ph: ph * 1.25, amp: 0.9, who: DU_KIND, l: 0.4, r: 1 });
    else {
      const alt = lin(44, 66, age);
      const haar = farbe('#0c1132', '#e9e6f2', alt);
      const stock = age > 60;
      personS(c, x, BODEN, gross, { t, ph, amp: mix(0.85, 0.6, alt), look: { ...WHO.you.look, hair: haar }, hair: 'short', bow: 0.24 * lin(52, 70, age), arms: stock ? 'pull' : 'down', l: 0.4, r: 1 });
      const [sx, lehn] = stock ? [x + 0.19 * gross, 0.05 * Math.sin(2 * Math.PI * ph)] : [lebenX(60) + 60, 0.1];
      form(c, limb([[sx + lehn * 40, BODEN - 204], [sx - lehn * 130, BODEN - 3]], [5, 4.2]), '#8a4a2a', sh(sx - 8, 0, sx + 4, 0, '#ffd9a0', 0.6));
      form(c, limb([[sx + lehn * 40 - 20, BODEN - 208], [sx + lehn * 40, BODEN - 216], [sx + lehn * 40 + 5, BODEN - 200]], [5, 5.4, 5]), '#8a4a2a', sh(0, BODEN - 222, 0, BODEN - 206, '#ffd9a0', 0.6));
    }
    if (x < lebenX(60)) form(c, limb([[lebenX(60) + 64, BODEN - 204], [lebenX(60) + 47, BODEN - 3]], [5, 4.2]), '#8a4a2a', sh(lebenX(60) + 40, 0, lebenX(60) + 58, 0, '#ffd9a0', 0.6)); // it has been waiting there
    return [x, BODEN - gross];
  };

  // ── ten pairs ──
  const REGAL = [452, 838]; // two boards with five pairs each, height of their upper front edge
  const paarX = (i) => 236 + (i % 5) * 362;
  const paarY = (i) => REGAL[i < 5 ? 0 : 1];
  const PAAR = 2.16; // size of one pair
  const AUS = [2, 4, 7, 8]; // four of the ten
  const TON = [SCHUH.child, ['#7a3f2c', '#f0b080', '#2f1620'], ['#5a5038', '#e6d08a', '#241c22'], ['#6a3448', '#f0a8a0', '#2a1428'], ['#3f4a5c', '#c9d0d8', '#181a30']];
  const paar = (i, lit) => art(`paar ${i} ${lit}`, 176, 130, (c) => {
    const colours = lit ? TON[i % 5] : ['#1c1838', '#3a3560', '#0c0a22'];
    const long = 104 - ((i * 37) % 5) * 7;
    for (const [dx, dy] of [[26, -13], [-16, 0]]) schuh(c, 88 + dx, 116 + dy, long, { colours, laces: false, l: lit ? 1 : 0.4, r: 0.3 });
    const [bx, by] = [88 - 16 - long * 0.02, 116 - long * 0.4]; // the bow is still tied
    const lace = lit ? '#f3e6c6' : '#5a5484';
    for (const side of [-1, 1]) { form(c, (q) => { q.ellipse(bx + side * long * 0.1, by - long * 0.05, long * 0.1, long * 0.05, side * 0.5, 0, 7); }, null, (q) => { q.strokeStyle = lace; q.lineWidth = 3.4; q.beginPath(); q.ellipse(bx + side * long * 0.1, by - long * 0.05, long * 0.09, long * 0.045, side * 0.5, 0, 7); q.stroke(); }); form(c, limb([[bx, by], [bx + side * long * 0.09, by + long * 0.12]], [1.8, 1.5]), lace); }
    form(c, circlePts(bx, by, 3.2, 12), lace);
  }, 4.4);

  // ── the forest of posts ──
  const WALD = memo('wald', () => { const r = prng(61); return Array.from({ length: 21 }, (_, i) => ({ z: 1.5 * 1.155 ** (20 - i), x: ((i * 0.381966) % 1 - 0.5) * 2, tilt: r(), n: 1 + Math.floor(r() * 3), alt: [r(), r(), r()] })); });
  const GRIFF = 440;
  /** Where every post of 2.31 is at this moment, the farthest first */
  const waldJetzt = (t, s) => {
    const walk = 0.55 * s2(lin(s.a - 0.5, s.b + 0.6, t)) + 0.1 * (t - s.a) / 4;
    return WALD.map(({ z, x, n, alt }, i) => {
      const d = z - walk;
      const k = 640 / d;
      return { i, n, alt, d, k, w: 0.34 * k, foot: GRIFF + 1.02 * k, px: 960 + x * (120 + 2.0 * k) * 1.5 + (Math.abs(x) < 0.14 ? 0.3 * k * (x < 0 ? -1 : 1) : 0) };
    });
  };

  // ── a hundred pairs from above ──
  const RASTER = [20, 5];
  const DUNKEL = [[12, 2], [13, 2], [12, 3], [13, 3]].map(([a, b]) => b * 20 + a);
  const platz = (i) => [82 + (i % 20) * 92.4 + ((i * 29) % 13) - 6, 178 + Math.floor(i / 20) * 176 + ((i * 17) % 21) - 10];
  const oben = (i, lit) => art(`von oben ${i % 12} ${lit}`, 80, 104, (c) => {
    const [base, l, d] = lit ? [['#b06a8a', '#f8cfe0', '#5a2440'], ['#3f6a9a', '#bfe0f6', '#1c2c50'], ['#2f7f86', '#c4eef0', '#123a44'], ['#5a8a5a', '#d6f0b0', '#24402c'], ['#8a5fa8', '#ecd0f6', '#3c2458'], ['#e9e2d4', '#ffffff', '#9a8a94'], ['#7a4527', '#f0b56c', '#321a22']][(i * 5) % 7] : ['#26224a', '#4a4478', '#100c28'];
    for (const side of [-1, 1]) {
      c.save();
      c.translate(40 + side * 17, 52);
      c.rotate(side * 0.07);
      form(c, (q) => blob(q, [[-13, -30], [0, -42], [13, -30], [14, 0], [11, 34], [0, 41], [-11, 34], [-14, 0]]), base, sh(-16, -20, 6, 10, l, 0.75), sh(16, 40, 0, 10, d, 0.6));
      form(c, (q) => q.ellipse(0, 20, 8.5, 15, 0, 0, 7), d);
      for (let k = 0; k < 3; k += 1) form(c, limb([[-7, -4 - k * 7], [7, -6 - k * 7]], [1.4, 1.4]), lit ? '#fff6e0' : '#5a5484');
      c.restore();
    }
  }, 3);

  // ── the party ──
  const FAHNE = [330, 210, 1260, 236];
  const gerollt = (t, s) => s2(lin(s.r('2.36') - 0.1, s.r('2.37') - 0.25, t));

  return [
    { id: '2.27',
      fromClip: { k: 'fn', lead: 0.12, dur: 0.85, fn(ctx, u, clip, after) { // the picture is pressed into one thin board
        after(ctx);
        if (u >= 1) return;
        const [a, b] = [q4(lin(0, 0.8, u)), q4(lin(0.12, 1, u))];
        const place = [430, 238, 1060, 16]; // where the new board hangs at that moment
        const [x, y, w, h] = [mix(0, place[0], b), mix(0, place[1], a), mix(W, place[2], b), mix(H, place[3], a)];
        ctx.save();
        ctx.globalAlpha *= 1 - lin(0.86, 1, u);
        ctx.beginPath();
        ctx.rect(x, y, w, h);
        ctx.clip();
        ctx.translate(x, y);
        ctx.scale(w / W, h / H);
        clip(ctx);
        form(ctx, VOLL, rgba('#d9a050', s2(lin(0.45, 0.95, u))));
        ctx.restore();
      } },
      draw(ctx, t, s) {
        const out = s2(lin(s.w('Give it') - 0.45, s.w('Give it') + 0.45, t));
        const z = Math.exp(mix(Math.log(2.04), 0, out));
        const age = alter(t, s);
        const height = 100 * HOCH * 1.01 ** Math.min(70, age);
        const top = BODEN - height;
        const drop = s.w('percent') + 0.2;
        const landed = t >= drop;
        const push = 0.03 * lin(s.a, s.b, t);
        grund(ctx, 'werkstatt', [1450, 260], 1050, [[0, '#1a2a3c'], [0.35, '#46605c'], [0.65, '#a9a26a'], [1, '#fff0c0']], { low: 0.08, high: 0.74 });
        ctx.save(); // close to the top of the stack, then back until a whole life fits beside it
        const [fx, fy] = [mix(960, 960, out), mix(500, BODEN, out)];
        ctx.translate(fx, fy);
        ctx.scale(z * (1 + push), z * (1 + push));
        ctx.translate(-mix(STAPEL[0] + 260, 960, out), -mix(BODEN - 100 * HOCH + 10, BODEN, out));
        form(ctx, poly(-600, BODEN, 3400, 700), '#5a4a48', sh(1450, BODEN - 10, 1450, BODEN + 260, '#e0b478', 0.7));
        schatten(ctx, STAPEL[0] + 280, BODEN + 6, 330, 16, 0.4);
        stapel(ctx, height, top);
        if (!landed || age <= 0) { // the one that comes on top
          const u = c3i(lin(drop - 0.36, drop, t));
          const y = mix(BODEN - 100 * HOCH - 132, BODEN - 100 * HOCH - 9, landed ? 1 : u) + (landed ? 0 : 3 * Math.sin(t * 3));
          form(ctx, poly(STAPEL[0], y, STAPEL[1], 9), '#d9a050', sh(0, y - 1, 0, y + 6, '#fff0b8', 0.8), sh(0, y + 10, 0, y + 5, '#8a4a24', 0.7));
        }
        if (landed && age < 9) {
          const show = xo(lin(drop, drop + 0.35, t)) * (1 - lin(3, 9, age));
          type(ctx, '+1%', STAPEL[0] + 260, BODEN - 100 * HOCH - 40 + 20 * (1 - show), { size: 100, align: 'center', color: '#fff6d8', a: show });
          for (let i = 0; i < 9; i += 1) { const life = lin(drop, drop + 0.5, t); if (life > 0 && life < 1) form(ctx, circlePts(STAPEL[0] + i * 65 + (i - 4) * 14 * life, BODEN - 100 * HOCH - 6 - 30 * Math.sin(Math.PI * life), 4 * (1 - life), 8), '#ffe2a6'); }
        }
        // the life: with every step one more board
        if (out > 0.02) {
          const [lx, kopf] = lebender(ctx, t, age);
          schatten(ctx, PFOSTEN28 + 20, BODEN + 5, 96, 9, 0.45);
          pfosten(ctx, PFOSTEN28, -300, BODEN, 128, { tone: 'tag', side: 0.2, from: 260, l: 0.6 });
          [104, 146, 184, 216, 246, 272].forEach((hoch, i) => strich(ctx, PFOSTEN28 - 46, BODEN - hoch, 62 + (i % 2) * 8, { thick: 4.4, seed: 61 + i }));
          type(ctx, `AGE ${Math.max(1, Math.round(age))}`, lx, kopf - 40, { size: 60, align: 'center', color: '#ffeec2', a: lin(0.55, 0.9, out) * lin(PFOSTEN28 + 112, PFOSTEN28 + 176, lx) });
          if (age > 0 && age < 70) for (let i = 0; i < 3; i += 1) { // they come down one after the other
            const fall = (age * 0.34 + i / 3) % 1;
            const y = BODEN - height - 9 - 150 * (1 - fall * fall);
            form(ctx, poly(STAPEL[0] + 6 * Math.sin(i * 3 + Math.floor(age * 0.34 + i / 3)), y, STAPEL[1], 8), '#d9a050', sh(0, y - 1, 0, y + 6, '#fff0b8', 0.8), sh(0, y + 9, 0, y + 4, '#8a4a24', 0.7));
          }
          // where it started, and twice that
          const mark = lin(0.5, 1, out);
          form(ctx, poly(STAPEL[0] - 40, BODEN - 100 * HOCH - 1.5, 640, 3), rgba('#fff6d8', 0.7 * mark));
          const twice = bk(lin(s.w('twice') + 0.05, s.w('twice') + 0.4, t), 1.6);
          if (twice > 0) { // sawn out of one more board, it stands on the stack
            const { picture, w, h } = holzBuchstabe('×2', 190, { tone: 'tag', seed: 5 });
            schatten(ctx, STAPEL[0] + 270, BODEN - height + 1, 120, 6, 0.35);
            scaled(ctx, STAPEL[0] + 262, BODEN - height + 2, Math.max(0.01, twice), (c) => c.drawImage(picture, -w / 2, -h + 34, w, h));
          }
        }
        ctx.restore();
        halo(ctx, 1450, 200, 900, '#ffe6b0', 0.22);
      },
      // the camera goes up, and the topmost board goes along: it lifts off, reaches from wall to wall and is the next board of the shelf
      out: schwenk([0, 1080], { lead: 0.45, dur: 1.2, seam(ctx, u) {
        const e = q4(u);
        const [hebt, breit] = [s2(lin(0, 0.3, e)), s2(lin(0.02, 0.34, e))];
        const [x0, w] = [mix(STAPEL[0], -100, breit), mix(STAPEL[1], 2120, breit)];
        const y = H * e + mix(BODEN - 201 * HOCH, 0, hebt);
        const h = mix(9, 118, s2(lin(0.04, 0.6, e)));
        ctx.save();
        ctx.globalAlpha *= lin(0, 0.12, u);
        form(ctx, poly(x0, y + h, w, 90 * breit), null, sh(0, y + h - 4, 0, y + h + 90, '#0d1a24', 0.6 * breit));
        form(ctx, poly(x0, y, w, h), farbe('#d9a050', '#5a3a44', e), sh(0, y - 1, 0, y + h * 0.5, farbe('#fff0b8', '#c99665', e), 0.75), sh(0, y + h + 1, 0, y + h * 0.4, farbe('#8a4a24', '#160c26', e), 0.75));
        ctx.restore();
      } }) },

    { id: '2.29',
      draw(ctx, t, s) {
        const said = s.w('four in ten');
        const off = AUS.map((_, k) => s2(lin(said + 0.02 + k * 0.24, said + 0.5 + k * 0.24, t)));
        // from the first two pairs along the board and back, until all ten are in the picture
        const weit = q4(lin(s.r('2.30') - 0.3, said - 0.05, t));
        const [fx, fy] = [mix(mix(430, 640, s2(lin(s.a, s.r('2.30') + 0.6, t))), 960, weit), mix(372, 560, weit)];
        const z = Math.exp(mix(Math.log(2.08), Math.log(1.0), weit)) * (1 + 0.045 * s2(lin(said, s.b, t)));
        ctx.save();
        ctx.translate(960, 540);
        ctx.scale(z, z);
        ctx.translate(-mix(fx, 960, weit), -mix(fy, 540, weit));
        ((c) => {
          grund(c, 'altes regal', [960, 520], 1150, [[0, '#0d0a20'], [0.35, '#2c1a30'], [0.65, '#6a3a30'], [1, '#c98a48']], { low: 0.05, high: 0.46, flat: 0.8 });
          for (let i = 0; i < 24; i += 1) form(c, poly(-120 + i * 96, -120, 3, 1320), rgba('#0a0618', 0.35)); // boards of its back
          for (const x of [20, 1846]) { form(c, poly(x, -120, 54, 1320), '#4a2c30', sh(x, 0, x + 40, 0, '#c98a58', 0.5), sh(x + 60, 0, x + 20, 0, '#120a20', 0.7)); }
          const an = (i) => { const k = AUS.indexOf(i); return k < 0 ? 1 : 1 - off[k]; };
          for (let i = 0; i < 10; i += 1) {
            const flicker = an(i) * (0.9 + 0.1 * Math.sin(t * 7 + i * 2.1) * Math.sin(t * 3.1 + i));
            halo(c, paarX(i) + 40, paarY(i) - 96, 330, '#ffb35c', 0.7 * flicker, { flat: 0.95 });
          }
          for (const y of REGAL) {
            brett(c, -120, y, 2160, 72, { tone: 'nacht', deep: 26, l: 0.4, dark: 0.75 });
            form(c, poly(-120, y + 72, 2160, 110), null, sh(0, y + 72, 0, y + 180, '#05051a', 0.75));
          }
          for (let i = 0; i < 10; i += 1) {
            const on = an(i);
            const [x, y] = [paarX(i), paarY(i)];
            halo(c, x + 30, y + 6, 230, '#ffc070', 0.6 * on, { flat: 0.3 });
            schatten(c, x + 22, y - 4, 136, 11, 0.55);
            const platz2 = [x - 88 * PAAR, y - 4 - 116 * PAAR, 176 * PAAR, 130 * PAAR];
            c.drawImage(paar(i, 0), ...platz2);
            if (on > 0) { c.save(); c.globalAlpha *= on; c.drawImage(paar(i, 1), ...platz2); c.restore(); }
            // a tea light for each of them
            const [kx, ky] = [x + 158, y + 6];
            form(c, (q) => q.ellipse(kx, ky + 2, 34, 6, 0, 0, 7), rgba('#0a0618', 0.5));
            form(c, poly(kx - 19, ky - 44, 38, 44), '#e9d9b8', sh(kx - 20, 0, kx + 10, 0, '#fffaf0', 0.5 + 0.4 * on), sh(0, ky, 0, ky - 36, '#8a5a3a', 0.6));
            form(c, limb([[kx, ky - 42], [kx + 1, ky - 54]], [1.8, 1.4]), '#2a1a24');
            if (on > 0.02) { const w = 3 * Math.sin(t * 8 + i * 2); halo(c, kx, ky - 72, 60, '#ffe0a0', 0.8 * on); form(c, (q) => blob(q, [[kx + w, ky - 50 - 52 * on, 1], [kx + 13 * on + w * 0.4, ky - 64], [kx, ky - 48], [kx - 13 * on + w * 0.4, ky - 64]]), '#ffe9a8', orb(kx, ky - 60, 18, '#ffffff', 0.8)); }
            else { const smoke = t - (said + 0.5 + AUS.indexOf(i) * 0.24); if (smoke > 0 && smoke < 2.6) form(c, limb([[kx, ky - 52], [kx + 14 * Math.sin(t * 2), ky - 100 - 44 * smoke], [kx + 26 * Math.sin(t * 1.7 + 1), ky - 140 - 120 * smoke]], [2.2, 7, 2]), rgba('#a8a0c0', 0.42 * (1 - smoke / 2.6))); }
          }
          // painted on the board itself
          const cut = s2(lin(s.w('five') - 0.35, s.w('five') + 0.1, t));
          const [y1, w1] = [REGAL[0] + 53, 960];
          c.save();
          c.beginPath();
          c.rect(w1 - 560, REGAL[0], 1120 * cut, 80);
          c.clip();
          type(c, 'AROUND 1800 · UNDER 5', w1 + 2, y1 + 2, { size: 54, align: 'center', color: '#160c26', sp: 6 });
          type(c, 'AROUND 1800 · UNDER 5', w1, y1, { size: 54, align: 'center', color: '#ffe6b8', sp: 6 });
          c.restore();
        })(ctx);
        ctx.restore();
      },
      // the camera walks on past the side of a door, close to the lens, and behind it stand all the other doors
      out: { k: 'fn', lead: 0.5, dur: 1.3, fn(ctx, u, before, after) {
        const e = q4(u);
        const naht = mix(W + 450, -450, e);
        if (u < 1 && naht > -10) clipTo(ctx, poly(-10, -10, Math.min(W, naht) + 20, H + 20), (c) => { c.translate((naht - W - 450) * 0.42, 0); before(c); });
        if (u > 0 && naht < W) clipTo(ctx, poly(Math.max(-10, naht), -10, W + 20 - Math.max(-10, naht), H + 20), (c) => { c.translate((naht + 450) * 0.42, 0); after(c); });
        if (u <= 0 || u >= 1) return;
        for (const side of [-1, 1]) form(ctx, poly(naht + (side < 0 ? -420 : 0), -20, 420, H + 40), null, sh(naht + side * 130, 0, naht + side * 420, 0, '#0a0618', 0.7)); // it takes the light from both rooms
        pfosten(ctx, naht, -140, 1240, 380, { tone: 'nacht', side: 0.16, size: 'nah', from: 700, l: 0.75 });
        [1000, 884, 762].forEach((y, i) => strich(ctx, naht - 150, y, 250 + (i % 2) * 24, { thick: 13, seed: 77 + i, color: '#1c1230' }));
        form(ctx, poly(naht - 236, GRIFF - 30, 66, 60), '#7a4a20', sh(0, GRIFF - 34, 0, GRIFF + 10, '#f0c070', 0.6));
        form(ctx, circlePts(naht - 236, GRIFF, 58, 40), '#c98f34', orb(naht - 256, GRIFF - 24, 62, '#fffbe2', 0.9), sh(naht - 200, GRIFF + 70, naht - 220, GRIFF + 10, '#6a3a18', 0.7));
      } } },

    { id: '2.31',
      draw(ctx, t, s) {
        grund(ctx, 'waldnebel', [1080, 420], 1000, [[0, '#1c1440'], [0.35, '#4f3560'], [0.65, '#b0727a'], [1, '#f6cfa0']], { low: 0.08, high: 0.8, flat: 0.7 });
        halo(ctx, 1080, GRIFF, 620, '#ffe0b0', 0.4);
        form(ctx, poly(-120, 474, 2160, 730), '#6a3f58', sh(0, 474, 0, 640, '#e6a890', 0.85), sh(0, 1130, 0, 700, '#1c1440', 0.9)); // one floor for all of them
        for (let i = -12; i <= 12; i += 1) form(ctx, [[960 + i * 26, 474], [960 + i * 26 + 1.4, 474], [960 + i * 250 + 9, 1200], [960 + i * 250, 1200]], rgba('#2a1440', 0.3));
        const line = s2(lin(s.w('the marks') - 0.4, s.w('handle') + 0.25, t));
        waldJetzt(t, s).forEach(({ i, n, alt, d, k, w, foot, px }) => {
          const mist = clamp((d - 1.2) / 18);
          const top = -140;
          if (px < -300 || px > 2220) return;
          // its threshold, and the shadow away from the light in the middle
          const weg = px < 1080 ? -1 : 1;
          form(ctx, [[px - w * 0.6, foot], [px + w * 0.5, foot], [px + w * 0.5 + weg * 1.0 * k, foot + 0.42 * k], [px - w * 0.6 + weg * 1.0 * k, foot + 0.42 * k]], rgba('#1c1034', 0.42 * (1 - 0.8 * mist)));
          form(ctx, [[px - 0.62 * k, foot - 0.03 * k], [px + 0.62 * k, foot - 0.03 * k], [px + 0.68 * k, foot + 0.07 * k], [px - 0.68 * k, foot + 0.07 * k]], farbe('#a8784e', '#d39a86', mist), sh(0, foot - 0.04 * k, 0, foot + 0.05 * k, '#ffe2b4', 0.55));
          form(ctx, poly(px - 0.68 * k, foot + 0.07 * k, 1.36 * k, 0.05 * k), farbe('#4a2c38', '#a8707a', mist));
          const wood = lin(18, 40, w); // the grain comes out of the mist
          if (wood < 1) form(ctx, poly(px - w / 2, top, w, foot - top), '#a8706a', sh(px - w, 0, px + w * 0.2, 0, '#f3cf95', 0.7));
          const board2 = (size) => pfosten(ctx, px, Math.max(-140, top), Math.min(1260, foot), w, { tone: 'nacht', side: 0.16, size, from: (i * 137) % 600, l: 0.8 });
          const close = lin(170, 250, w); // finer wood for the ones close to the lens
          if (wood > 0 && close < 1) { ctx.save(); ctx.globalAlpha *= wood; board2('fern'); ctx.restore(); }
          if (close > 0) { ctx.save(); ctx.globalAlpha *= close; board2('nah'); ctx.restore(); }
          for (let m = 0; m < n + 1; m += 1) { // the marks: from the floor up, and none of them comes as high as the handle
            const my = foot - (0.3 + 0.115 * m + 0.05 * alt[m % 3]) * k;
            if (w > 26) strich(ctx, px - w * 0.36, my, w * 0.7, { thick: Math.max(2.6, w * 0.05), seed: i * 3 + m + 1, color: '#1c1230' });
            else ctx.fillRect(px - w * 0.3, my, w * 0.6, 1.8);
          }
          // the handle
          const r = 0.052 * k;
          form(ctx, poly(px - w * 0.5 - 0.02 * k, GRIFF - r * 0.7, r * 1.3, r * 1.4), '#7a4a20');
          form(ctx, circlePts(px - w * 0.5 - 0.02 * k, GRIFF, r, 24), '#c98f34', orb(px - w * 0.5 - 0.04 * k, GRIFF - r * 0.4, r, '#fffbe2', 0.9));
          form(ctx, [[px - w * 0.68, top], [px + w / 2 + 2, top], [px + w / 2 + 2, foot], [px - w * 0.68, foot]], rgba(farbe('#7a4a68', '#c98a84', mist), 0.86 * mist ** 0.6));
          halo(ctx, px + 0.1 * k, foot, 0.9 * k + 90, farbe('#6a4470', '#d9a0a0', mist), 0.62, { flat: 0.3, grain: 0.6 });
          if (i % 4 === 3) halo(ctx, 960 + 500 * Math.sin(i * 2 + t * 0.12), foot - 10, 1100, '#d9a0a0', 0.3, { flat: 0.16 });
        });
        if (line > 0) { // one thin line through all the handles
          form(ctx, poly(-60, GRIFF - 1.7, 2040 * line, 3.4), '#fff0c4');
          halo(ctx, -60 + 2040 * line, GRIFF, 60, '#fff0c4', 0.35 * (1 - lin(0.9, 1, line)));
          halo(ctx, 960, GRIFF, 1200, '#ffe6b0', 0.24 * line, { flat: 0.06 });
        }
      },
      out: { k: 'fn', lead: 0.42, dur: 1.15, fn(ctx, u, before, after) { // the line sinks, rises at its other edge, and pulls the floor up with it
        before(ctx);
        if (u <= 0) return;
        const [a, b] = [q4(lin(0.18, 1, u)), q4(lin(0, 0.8, u))];
        const [top, low] = [mix(GRIFF, -110, a), mix(GRIFF, H + 110, b)];
        ctx.save();
        clipTo(ctx, poly(-10, top, W + 20, Math.max(0.1, low - top)), (c) => { c.translate(0, (GRIFF - 540) * (1 - q4(u))); after(c); });
        ctx.restore();
        if (u < 1) for (const y of [top, low]) { form(ctx, poly(-10, y - 1.7, W + 20, 3.4), '#fff0c4'); halo(ctx, 960, y, 1300, '#ffe6b0', 0.3 * Math.sin(Math.PI * u), { flat: 0.05 }); }
      } } },

    { id: '2.32',
      draw(ctx, t, s) {
        const down = s2(lin(s.r('2.33') - 0.35, s.w('many') + 0.1, t));
        const go = Math.max(0, t - (s.b - 0.9));
        const mid = [1237, 602];
        const z = Math.exp(mix(Math.log(1.03), Math.log(3.1), down));
        ctx.save();
        const k = (z - 1) / 2.1;
        ctx.translate(mix(960, 960, k), mix(540, 520, k));
        ctx.scale(z, z);
        ctx.translate(-mix(960, mid[0], clamp(k)), -mix(540, mid[1], clamp(k)));
        grund(ctx, 'morgenboden', [420, 120], 1500, [[0, '#7a5f5c'], [0.3, '#c99a72'], [0.6, '#f0d09a'], [1, '#fff6da']], { low: 0.1, high: 0.85, extra: (x, y) => (Math.abs(((y + 4000) / 176) % 1 - 0.5) > 0.49 ? -0.12 : 0) });
        // light from the window, and it stops at the edge of the four
        for (let i = 0; i < 4; i += 1) form(ctx, [[-100 + i * 520, -100], [240 + i * 520, -100], [-60 + i * 520, 1180], [-400 + i * 520, 1180]], rgba('#fff8dc', 0.17));
        const pool = (grow) => blobPts([[1150, 462], [1240, 444], [1326, 458], [1344, 600], [1332, 764], [1238, 786], [1146, 768], [1130, 610]], [1237, 616], grow);
        form(ctx, (q) => blob(q, pool(1.06)), rgba('#3a2a58', 0.5));
        form(ctx, (q) => blob(q, pool(1)), '#2f2650', orb(1237, 616, 190, '#15112f', 0.8));
        const lit = (list) => list.forEach((i) => {
          const dark = DUNKEL.includes(i);
          const [x, y] = platz(i);
          const start = 0.02 * (i % 20) + 0.06 * (4 - Math.floor(i / 20));
          const run = dark ? 0 : Math.max(0, go - start);
          const step = run > 0 ? Math.abs(Math.sin(run * 14)) * lin(0, 0.12, run) : 0;
          const fidget = dark || down < 0.6 ? 0 : 0.05 * Math.sin(t * 11 + i * 3) * lin(0.6, 1, down);
          const y2 = y - 430 * run * run - 10 * step;
          if (y2 < -200) return;
          ctx.save();
          const round = i === 92 ? -190 : i === 93 ? 190 : 0; // these two run round the four
          ctx.translate(x + round * s2(lin(0, 0.3, run)), y2);
          ctx.rotate(((i * 31) % 17 - 8) * 0.012 + fidget);
          if (!dark) form(ctx, (q) => q.ellipse(9 + 6 * step, 10 + 8 * step, 36, 44, 0, 0, 7), rgba('#6a4450', 0.4));
          ctx.drawImage(oben(i, dark ? 0 : 1), -40, -52, 80, 104);
          ctx.restore();
        });
        lit(Array.from({ length: RASTER[0] * RASTER[1] }, (_, i) => i));
        ctx.restore();
      },
      out: kante({ lead: 0.4, dur: 1.15, over: false, slideA: [0, -160],
        line: (e) => Array.from({ length: 33 }, (_, i) => { const x = -60 + i * 64; return [x, mix(1330, -330, e) + (GRAT(x) - 480)]; }),
        edge(ctx, pts, u) {
          form(ctx, [...pts.map(([x, y]) => [x, y - 10]), ...pts.toReversed().map(([x, y]) => [x, y + 10])], '#fff0b8');
          for (let i = 2; i < pts.length; i += 5) halo(ctx, pts[i][0], pts[i][1], 330, '#ffd07a', 0.55 * Math.sin(Math.PI * clamp(u)));
        } }) },

    { id: '2.34',
      draw(ctx, t, s) {
        const z = 1.02 + 0.05 * s2(lin(s.a, s.b, t));
        nah(ctx, z, 1130, 420, (c) => kinderZurSonne(c, t, { a: s.a }));
        // one of them loses a shoe, and laughs
        const lost = s.w('may be') + 0.4;
        const u = t - lost;
        const x = 1530 - 34 * u;
        const h = Math.max(320, 760 - 96 * (t - s.a));
        const foot = 1090 - 34 * (t - s.a);
        schatten(ctx, x, foot, 0.2 * h, 0.03 * h, 0.35);
        renner(ctx, x, foot, h, { ph: t * 1.55 + 0.2, who: WHO.girl, joy: s2(lin(-0.1, 0.35, u)), sock: u > 0, turn: Math.sin(t * 5) * 0.5 });
        if (u > 0) {
          const v = u;
          const [sx, sy, big] = [x - 20 - 290 * v, foot - 60 - 860 * v + 960 * v * v, 70 + 90 * lin(0, 0.12, v) + 240 * v];
          if (sy < 1500) schuh(ctx, sx, Math.min(sy, 1500), big, { rot: 5.4 * v, colours: SCHUH.girl, laces: true, swing: Math.sin(t * 9), l: 0.4, r: 0.9 });
        }
        gras(ctx, t, 'lauf', {});
      },
      fast: (s) => [[s.a, s.b]],
      // the banner of 2.35 drops in front of the running children like a finishing line, and the camera goes back from it
      out: { k: 'fn', lead: 0.5, dur: 1.35, fn(ctx, u, before, after, t) {
        if (u >= 1) return after(ctx);
        const tief = mix(-190, H + 90, s2(lin(0, 0.6, u)));
        const zur = s2(lin(0.36, 1, u));
        const saum = FAHNE[1] + FAHNE[3];
        const rand = Array.from({ length: 34 }, (_, i) => [-66 + i * 62, tief - 28 + 15 * Math.sin((-66 + i * 62) / 210 - t * 4)]);
        if (tief < H + 60) {
          before(ctx);
          if (u > 0) form(ctx, [...rand, [W + 60, tief + 170], [-66, tief + 170]], null, sh(0, tief - 50, 0, tief + 150, '#5a2a30', 0.3)); // its shadow runs ahead
        }
        if (u <= 0) return;
        clipTo(ctx, [...rand, [W + 60, -200], [-66, -200]], (c) => {
          const z = Math.exp(mix(Math.log(2.3), 0, zur));
          c.translate(960, mix(tief, saum, zur));
          c.scale(z, z);
          c.translate(-960, -saum);
          after(c);
        });
        if (tief < H + 60) form(ctx, limb(rand, [7, 7, 7], 80), '#c9a884', sh(0, tief - 50, 0, tief, '#fffdf4', 0.5));
      } } },

    { id: '2.35',
      draw(ctx, t, s) {
        const roll = gerollt(t, s);
        const [fx, fy, fw, fh] = FAHNE;
        nah(ctx, mix(1.02, 1.07, lin(s.a, s.b, t)), 960, 520, (c) => {
          grund(c, 'festwiese', [420, 360], 1000, [[0, '#4f7a9a'], [0.3, '#8fb8c0'], [0.6, '#e6d9b0'], [0.85, '#ffe6b4'], [1, '#fffbe6']], { low: 0.1, high: 0.86, flat: 0.8 });
          form(c, (q) => { q.moveTo(-120, 700); for (let x = -120; x <= 2040; x += 60) q.lineTo(x, 640 - 26 * Math.sin(x / 330)); q.lineTo(2040, 900); q.lineTo(-120, 900); }, '#8fae8a', sh(420, 600, 420, 760, '#f3ecb8', 0.8));
          flaeche(c, 'festgras', [-120, 760, 2160, 440], [420, 800], 1100, [[0, '#3a5a3c'], [0.4, '#6f8f4a'], [0.75, '#c9c76a'], [1, '#fff0b0']], { low: 0.1, high: 0.76, flat: 0.5, extra: (x, y) => 0.04 * Math.sin(x / 6 + 3 * Math.sin(y / 30)) });
          for (const y of [690, 740, 800]) halo(c, 700 + 40 * Math.sin(t * 0.3 + y), y, 1200, '#fffbe6', 0.3, { flat: 0.09 });
          // strings of little flags
          for (const [a, b, dip] of [[[-60, 90], [fx, 120], 70], [[fx + fw, 120], [1990, 70], 70]]) {
            const rope = spline([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + dip], b], 14);
            form(c, limb(rope, [2.4, 2.4], 20), '#6a5a5c');
            rope.forEach(([x, y], i) => { if (i % 2) form(c, [[x - 17, y], [x + 17, y], [x + 4 * Math.sin(t * 2 + i), y + 44]], ['#d79f38', '#5a7ab0', '#a87ac0', '#6f9a6a'][(i >> 1) % 4], sh(x - 18, y, x + 14, y + 20, '#fffbe2', 0.5)); });
          }
          for (const x of [fx - 26, fx + fw + 26]) { form(c, limb([[x, 880], [x, 96]], [11, 9]), '#a8703c', sh(x - 14, 0, x + 4, 0, '#ffe9b8', 0.8)); form(c, circlePts(x, 88, 17, 24), '#d79f38', orb(x - 5, 82, 16, '#fffbe2', 0.9)); }
          // the band waits
          BAND.forEach((one, i) => {
            const x = 1250 + i * 150;
            const h = 292 + ((i * 41) % 26);
            schatten(c, x, 858, 62, 8, 0.3);
            personF(c, x, 856, h, { t: t + i, ...one, sit: 0, arms: i === 1 ? 'carry' : 'hold', raise: 0.02, load: i === 1 ? trommel : null, loadW: 300, turn: 0.7 * Math.sin(t * 0.7 + i * 2), nod: i === 2 ? -0.6 : 0, l: 1, r: 0.4, thing: i === 1 ? null : (q) => horn(q, i) });
            form(c, poly(x - 24, 856 - h * 1.005, 48, 13), '#6a2f58', sh(x - 26, 0, x + 10, 0, '#f0b0c0', 0.6)); // band caps
            form(c, poly(x - 28, 856 - h * 0.965, 56, 6), '#d79f38');
          });
          // the confetti that nobody threw
          form(c, [[760, 772], [960, 772], [934, 884], [786, 884]], '#b98a4a', sh(750, 780, 880, 860, '#ffe9b8', 0.7), sh(960, 880, 880, 800, '#6b3a20', 0.5));
          for (let i = 0; i < 7; i += 1) form(c, limb([[768 + i * 4, 790 + i * 15], [952 - i * 4, 790 + i * 15]], [1.6, 1.6]), '#8a5a34');
          const r = prng(22);
          for (let i = 0; i < 90; i += 1) { const a = r(); const y = 772 - 46 * Math.sin(Math.PI * a) * r(); c.save(); c.translate(766 + 188 * a, y); c.rotate(r() * 6); form(c, poly(-6, -4, 12, 8), ['#d79f38', '#5a7ab0', '#a87ac0', '#6f9a6a', '#f3efe2', '#c95a78'][i % 6]); c.restore(); }
          for (let i = 0; i < 6; i += 1) { const life = ((t * 0.3 + i * 0.17) % 1 + 1) % 1; form(c, poly(880 + 190 * life + i * 12, 740 - 50 * Math.sin(life * 4 + i) + 100 * life, 10, 7), rgba(['#d79f38', '#a87ac0', '#f3efe2'][i % 3], Math.sin(Math.PI * life))); }
          // the banner, and then the man who rolls it in
          const right = fx + fw * (1 - roll);
          c.save();
          c.beginPath();
          c.rect(fx - 4, fy - 40, Math.max(0.1, right - fx + 4), fh + 90);
          c.clip();
          const wave = (x) => 9 * Math.sin(x / 150 - t * 1.6);
          const edge = Array.from({ length: 30 }, (_, i) => fx + (i / 29) * fw);
          form(c, [...edge.map((x) => [x, fy + wave(x)]), ...edge.toReversed().map((x) => [x, fy + fh + wave(x + 60)])], '#f3e9d0', sh(fx, fy, fx + fw * 0.6, fy + fh, '#fffdf4', 0.7), sh(0, fy + fh + 16, 0, fy + fh * 0.5, '#c9a884', 0.5));
          type(c, 'THE DAY MORE CHILDREN LIVED', fx + fw / 2, fy + 106 + 5 * Math.sin(t * 1.6), { size: 90, align: 'center', color: '#5a2f58' });
          form(c, limb([[fx + 380, fy + 190 + 4 * Math.sin(t * 1.6)], [fx + 880, fy + 190 + 4 * Math.sin(t * 1.6 + 1)]], [2.8, 2.8]), '#5a2f58'); // the date is missing
          for (const dx of [540, 700]) form(c, limb([[fx + dx + 14, fy + 142], [fx + dx - 14, fy + 196]], [2.2, 2.2]), '#5a2f58');
          c.restore();
          if (roll > 0) {
            const rr = mix(9, 44, roll ** 0.6);
            form(c, poly(right - rr, fy - 14, 2 * rr, fh + 34), '#e6d8b8', sh(right - rr, 0, right + rr * 0.3, 0, '#fffdf4', 0.8), sh(right + rr, 0, right, 0, '#a8805c', 0.6));
            form(c, (q) => q.ellipse(right, fy - 14, rr, rr * 0.3, 0, 0, 7), '#c9b48c', orbIn(right, fy - 14, rr, '#8a6a4a', 0.6));
          }
          const manX = mix(fx + fw + 560, right + 104, s2(lin(s.r('2.36') - 1.1, s.r('2.36') - 0.1, t)));
          if (t > s.r('2.36') - 1.1) {
            const gone = fw * roll;
            schatten(c, manX, 890, 90, 10, 0.35);
            personS(c, manX, 888, 470, { t, flip: true, ph: gone / (0.6 * 470) + (fx + fw + 560 - manX) / 340, amp: 0.75, ...LEUTE[4], arms: 'open', act: 0.95, nod: 0.5, l: 1, r: 0.5 });
          }
        });
      },
      out: werde({ from: (t, s) => poly(FAHNE[0] - 40, FAHNE[1] - 10, 90, 270), to: () => BERG, colour: ['#f3e9d0', '#b9945a'], light: '#fffdf4', open: 'hebt', lead: 0.45, dur: 1.15, push: 1.15 }) },

    { id: '2.37',
      draw(ctx, t, s) {
        nah(ctx, mix(1.0, 1.06, lin(s.a, s.b, t)), 1500, 420, (c) => aussicht(c, t, s));
      },
      out: schwenk([0, -1080], { lead: 0.35, dur: 1.15, seam(ctx, u, t, s) { // the camera goes down with the pebble
        const top = 420 + (KURVE(1500) + 4 - 90 + 14 - 420) * 1.06;
        kiesel(ctx, mix(1659, 1011, s2(u)), mix(top, 903, u * u), 13.6 + 12 * Math.sin(Math.PI * u), mix(1.35, 14.566, u));
      } }) },
  ];
};
const blobPts = (pts, [cx, cy], k) => pts.map(([x, y]) => [cx + (x - cx) * k, cy + (y - cy) * k]);
const BAND = [{ look: dress('plum', 'tan'), hair: 'short' }, { look: dress('plum', 'deep'), hair: 'curl' }, { look: dress('plum', 'light', { hair: '#a7abc4' }), hair: 'short' }, { look: dress('plum', 'brown', { hair: '#2a1622' }), hair: 'bob' }];
/** The brass of the band, in units of the body, held in the right hand */
function horn(c, i) {
  const gold = ['#c98f34', '#fff0b8', '#6b3f1e'];
  c.save();
  c.rotate(i === 0 ? 0.5 : 0.25);
  form(c, limb([[0, -70], [0, 60], [6, 150]], [9, 11, 13]), gold[0], sh(-14, 0, 6, 0, gold[1], 0.8));
  if (i !== 2) form(c, limb([[0, -30], [58, -20], [62, 50], [4, 60]], [10, 10, 10, 10]), gold[0], sh(-14, -30, 40, 20, gold[1], 0.6));
  form(c, [[-8, 130], [20, 130], [72, 250], [-60, 250]], gold[0], sh(-60, 240, 10, 180, gold[1], 0.85), sh(72, 250, 20, 190, gold[2], 0.6));
  form(c, (q) => q.ellipse(6, 250, 66, 16, 0, 0, 7), gold[2], sh(-60, 0, 20, 0, gold[1], 0.5));
  c.restore();
}
function trommel(c, x, y, w, h) {
  form(c, poly(x - w / 2, y + 10, w, h), '#8a3f5c', sh(x - w / 2, 0, x, 0, '#f0b0c0', 0.7), sh(x + w / 2, 0, x + w * 0.1, 0, '#2a1430', 0.6));
  for (const dy of [4, h]) form(c, poly(x - w / 2 - 6, y + dy, w + 12, 20), '#d79f38', sh(x - w / 2, 0, x, 0, '#fff0b8', 0.8));
  form(c, (q) => q.ellipse(x, y + 6, w / 2, 22, 0, 0, 7), '#f3efe2');
}
const kiesel = (c, x, y, r, rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); form(c, (q) => blob(q, [[-r, 0], [-r * 0.6, -r * 0.7], [r * 0.4, -r * 0.8], [r, -r * 0.1], [r * 0.6, r * 0.7], [-r * 0.5, r * 0.7]]), '#8f8aa8', sh(-r, -r, r * 0.4, r * 0.4, '#ffffff', 0.75), sh(r, r, 0, 0, '#3a3560', 0.7)); c.restore(); };
/** The hill of 2.37: since 1800 */
const KURVE = (x) => { const u = clamp((x - 120) / 1330); return 812 - 392 * (0.12 * u + 0.88 / (1 + Math.exp(-(u - 0.62) * 9)) - 0.0033) - 6 * Math.sin(x / 70) * u + (x > 1560 ? ((x - 1560) ** 2) / 300 : 0); };
const BERG = [...Array.from({ length: 36 }, (_, i) => [-90 + i * 60, KURVE(-90 + i * 60)]), [2010, 1180], [-90, 1180]];
function aussicht(c, t, s) {
  grund(c, 'aussicht', [560, 330], 1100, [[0, '#2c4a7a'], [0.3, '#5f8fae'], [0.58, '#d9c9a8'], [0.82, '#ffdf9e'], [1, '#fffbe2']], { low: 0.1, high: 0.86, flat: 0.8 });
  halo(c, 560, 330, 520, '#fff0c0', 0.6);
  form(c, circlePts(560, 330, 70), '#fffbe2', orbIn(560, 330, 70, '#ffe08a', 0.5));
  for (const [base, amp, colour, lit, k] of [[560, 40, '#7f9fb0', '#ffe9b8', 230], [640, 54, '#5f8a92', '#f6dc9a', 170], [716, 44, '#4a7470', '#d9cf82', 130]]) form(c, (q) => { q.moveTo(-120, 1200); for (let x = -120; x <= 2040; x += 30) q.lineTo(x, base - amp * Math.sin(x / k + base) - amp * 0.4 * Math.sin(x / (k * 0.4))); q.lineTo(2040, 1200); }, colour, sh(560, base - 70, 560, base + 60, lit, 0.7));
  for (let i = 0; i < 26; i += 1) { const [x, y] = [470 + ((i * 197) % 560), 640 + ((i * 61) % 90)]; form(c, poly(x, y, 13, 11), '#fff0c4'); form(c, [[x - 3, y], [x + 6.5, y - 9], [x + 16, y]], '#a8566a'); } // the villages far below
  for (let i = 0; i < 5; i += 1) { const x = 260 + i * 90 + 14 * t; const y = 250 + ((i * 47) % 80); const f = 9 * Math.sin(t * 7 + i); form(c, limb([[x - 20, y - f], [x, y], [x + 20, y - f]], [1.6, 3, 1.6]), '#3a3a58'); }
  form(c, BERG, '#8a7a4a', sh(700, 180, 1000, 980, '#fff0b0', 0.75), sh(1900, 1100, 1300, 640, '#3a2a48', 0.75));
  const upTo = lin(s.a - 0.2, s.w('feel') + 0.2, t) * 1350;
  const track = Array.from({ length: 60 }, (_, i) => 120 + (i / 59) * upTo).map((x) => [x, KURVE(x) - 3]);
  form(c, limb(track, [6, 8, 9], 80), '#fff6d8', sh(0, 300, 0, 700, '#ffd76a', 0.4));
  type(c, 'CHILDREN WHO REACH FIVE', 122, 170, { size: 70, color: '#24304a', sp: 1, a: lin(s.a + 0.7, s.a + 1.05, t) });
  type(c, '1800', 118, 700, { size: 74, color: '#fff6d8' });
  type(c, 'ABOUT 6 IN 10', 122, 748, { size: 34, font: 'sans', weight: 700, sp: 2, color: '#fff6d8', a: 1 });
  type(c, 'TODAY', 1290, 300, { size: 66, align: 'right', color: '#24304a' });
  type(c, 'ABOUT 96 IN 100', 1290, 344, { size: 34, font: 'sans', weight: 700, sp: 2, align: 'right', color: '#24304a' });
  // you, on the best seat in history, with your back to it
  const [px, py] = [1530, KURVE(1500) + 4];
  form(c, (q) => blob(q, [[1400, py + 6], [1420, py - 92], [1500, py - 116], [1570, py - 84], [1590, py + 14]]), '#7a6f7a', sh(1400, py - 110, 1520, py, '#fff0c4', 0.75), sh(1590, py, 1510, py - 40, '#3a2a48', 0.6));
  personS(c, px - 10, py + 6, 430, { t, sit: 1, ...WHO.you, arms: 'open', act: 0.35, nod: -0.7, l: 1, r: 0.4 });
  const shake = Math.sin(t * 17) * s2(lin(s.w('better') - 0.5, s.w('better') - 0.2, t)) * (1 - s2(lin(s.b - 0.6, s.b - 0.3, t)));
  schuh(c, px + 136, py - 206 + 7 * shake, 108, { rot: 2.75 + 0.16 * shake, flip: true, laces: true, swing: -2.75 + 0.3 * shake, l: 1, r: 0.5 });
  const fall = t - (s.b - 0.5);
  if (fall > 0 && fall < 0.15) kiesel(c, px + 120, py - 90 + 620 * fall * fall, 13, fall * 9); // then the camera takes it along
}

// ═══ 2.38 to 2.50: the woman who lived here a hundred years ago, and what we would miss ═══
const teil4 = (T) => {
  const boden = (a) => mix(720, 860, lin(100, 1600, a));
  /** The woman's walk to the pump */
  const gang = (t, s) => { const go = lin(s.a - 0.3, s.b + 0.6, t); const x = mix(470, 1290, go); const ph = (x - 470) / (0.6 * 540); return { go, x, foot: boden(x), ph, swing: 0.32 * Math.sin(4 * Math.PI * ph) }; };
  const NAHT = 976; // the middle of the post
  const FRAU = WHO.woman1926;
  /** The hall twice: left a hundred years ago, right today. The right one is mirrored, so each half has its own lamp */
  const zweiFlure = (c, t) => {
    c.drawImage(flurBild('petroleum'), -100, -100);
    halo(c, 430, 330, 700, P.amber, 0.3 + 0.03 * Math.sin(t * 5) * Math.sin(t * 2.3));
    c.save();
    c.beginPath();
    c.rect(NAHT, -200, 1400, 1600);
    c.clip();
    c.translate(2 * NAHT, 0);
    c.scale(-1, 1);
    c.drawImage(flurBild('nacht'), -100, -100);
    lampe(c, FLUR.lamp.x, FLUR.lamp.y, { on: 1, t });
    c.restore();
    petroleum(c, 430, 262, t);
    // her time ends where the post begins to be ours
    pfosten(c, NAHT, -120, 760, 74, { tone: 'lampe', side: 0, size: 'fern', l: 0.8, r: 0.5 });
    form(c, poly(NAHT - 37, -120, 37, 880), rgba('#2a120e', 0.42));
    form(c, poly(NAHT - 1.2, -120, 2.4, 880), rgba('#ffe9b0', 0.55));
    for (let i = 0; i < 4; i += 1) strich(c, NAHT - 32, 640 - i * 40, 26, { thick: 3, seed: 40 + i, color: '#2a1410' });
    for (let i = 0; i < 5; i += 1) strich(c, NAHT + 6, 622 - i * 33, 26, { thick: 3, seed: 50 + i });
  };
  const STUFE = 726;
  const stufeBild = (c) => {
    form(c, poly(-120, 884, 2160, 20), rgba('#070a22', 0.5));
    c.save();
    c.beginPath();
    c.rect(-120, STUFE, NAHT + 120, 170);
    c.clip();
    brett(c, -120, STUFE, 2160, 160, { tone: 'nacht', l: 0.5, dark: 0.8 });
    c.restore();
    c.save();
    c.beginPath();
    c.rect(NAHT, STUFE, 1200, 170);
    c.clip();
    brett(c, -120, STUFE, 2160, 160, { tone: 'lampe', l: 0.5, dark: 0.7 });
    c.restore();
    form(c, poly(-120, STUFE - 8, 2160, 20), '#a8703c', sh(610, 0, 20, 0, '#5a3222', 0.7), sh(0, STUFE - 9, 0, STUFE + 8, '#ffe0a2', 0.6));
  };
  const TUERIN = [1410, 250, 300, 300]; // the window in the front door of 2.41
  /** What is outside the front door, for the opening 560 … 1360 × −120 … 880. The window of 2.41 shows its lower part */
  const januar = (c, t) => {
    form(c, poly(560, -260, 800, 1140), '#3f5f9e', sh(0, 640, 0, 60, '#dbe8fa', 0.85));
    for (let i = 0; i < 4; i += 1) { const x = 600 + i * 220; form(c, [[x - 70, 500], [x, 190 + (i % 2) * 60], [x + 70, 500]], '#2c4a7a', sh(x, 170, x, 420, '#eef4fc', 0.75)); }
    schnee(c, t, { n: 60, seed: 5, x0: 560, x1: 1360, y0: -60, y1: 560, big: 5, fall: 60, a: 0.8 });
    form(c, (q) => { q.moveTo(540, 1000); q.lineTo(540, 500); q.bezierCurveTo(680, 440, 760, 500, 900, 486); q.bezierCurveTo(1060, 470, 1140, 430, 1380, 492); q.lineTo(1380, 1000); }, '#dfe9f8', sh(0, 440, 0, 640, '#ffffff', 0.9), sh(0, 900, 0, 660, '#7f9fd0', 0.75)); // up to the handle
  };

  /** You on the left half are gone: from here on both sit in one hall */
  const schwester = (c, w, h, t) => { // what the phone shows
    form(c, poly(0, 0, w, h), '#7fc0d8', sh(w, 0, w * 0.2, h * 0.5, '#fff2c4', 0.85), sh(0, h, 0, h * 0.6, '#d9a35c', 0.7));
    form(c, circlePts(w * 0.8, h * 0.18, w * 0.13, 30), '#fffbe2');
    form(c, (q) => { q.moveTo(0, h); for (let i = 0; i <= 10; i += 1) q.lineTo((i / 10) * w, h * (0.62 + 0.03 * Math.sin(i * 1.4))); q.lineTo(w, h); }, '#c9764a', sh(w, h * 0.6, 0, h, '#ffce8a', 0.6));
    for (const x of [0.12, 0.9]) { form(c, limb([[w * x, h * 0.72], [w * (x + 0.02), h * 0.5]], [w * 0.018, w * 0.012]), '#5a3a3a'); for (let k = 0; k < 4; k += 1) form(c, circlePts(w * (x + 0.02) + w * 0.08 * Math.cos(k * 1.7), h * 0.47 + h * 0.03 * Math.sin(k * 1.7), w * 0.09, 24), '#6f8a4a', orb(w * x + w * 0.06, h * 0.44, w * 0.1, '#e6e08a', 0.7)); }
    personF(c, w * 0.48, h * 1.72, h * 1.5, { t, look: dress(COAT.flasche, 'tan', { hair: '#3a2230' }), hair: 'bob', arms: 'hold', raise: 0.72 + 0.2 * Math.sin(t * 5), turn: 0.3 * Math.sin(t * 2.4), l: 0.4, r: 1, nod: 0.2 * Math.sin(t * 3) });
  };
  /** Fern-like ice on the glass, thick at the rim */
  const eisblumen = (w, h) => art('eisblumen', w, h, (c) => {
    form(c, poly(0, 0, w, h), rgba('#dff1ff', 0.5), sh(0, 0, w * 0.3, h * 0.2, '#ffffff', 0.7), sh(w, h, w * 0.7, h * 0.8, '#ffffff', 0.6));
    const r = prng(14);
    const zweig = (x, y, a, lang, tief) => {
      const [x2, y2] = [x + Math.cos(a) * lang, y + Math.sin(a) * lang];
      form(c, limb([[x, y], [(x + x2) / 2 + 5 * Math.sin(a * 3), (y + y2) / 2], [x2, y2]], [tief * 1.3 + 0.8, tief + 0.6, 0.5], 16), '#ffffff');
      if (tief > 0) for (let i = 1; i < 8; i += 1) { const v = i / 8; for (const side of [-1, 1]) zweig(mix(x, x2, v), mix(y, y2, v), a + side * 0.95, lang * 0.34 * (1 - 0.7 * v) + 5, tief - 1); }
    };
    for (let i = 0; i < 26; i += 1) {
      const v = i / 26 + r() * 0.02;
      const um = v * 2 * (w + h);
      const [x, y, a] = um < w ? [um, 0, Math.PI / 2] : um < w + h ? [w, um - w, Math.PI] : um < 2 * w + h ? [2 * w + h - um, h, -Math.PI / 2] : [0, 2 * (w + h) - um, 0];
      zweig(x, y, a + (r() - 0.5) * 0.9, 90 + 120 * r(), 2);
    }
  }, 1.4);
  const eingefroren = (w, h) => art('schwester grob', 32, 54, (c) => { c.save(); c.scale(32 / w, 54 / h); schwester(c, w, h, 1.31); c.restore(); });

  // ── 2.41 ──
  const beere = () => art('riesenbeere', 1180, 940, (c) => {
    c.translate(590, 470);
    const outline = [[-20, -390], [190, -420], [400, -300], [450, -90], [370, 160], [190, 350], [10, 432], [-170, 360], [-370, 170], [-460, -80], [-410, -300], [-200, -420]];
    form(c, (q) => blob(q, outline), '#a83a55', sh(-460, -300, 100, 60, '#ff9aa0', 0.75), sh(460, 340, 40, 60, '#4a1230', 0.8));
    const inside = outline.map(([x, y]) => [x * 0.875, y * 0.875 - 2]);
    form(c, (q) => blob(q, inside), '#f6e6e0', sh(-400, -300, 0, 0, '#ffffff', 0.9), sh(420, 330, 60, 60, '#c9a0a8', 0.65));
    form(c, (q) => blob(q, inside.map(([x, y]) => [x * 0.96, y * 0.96])), '#fbf4ec', orb(-120, -150, 420, '#ffffff', 0.9), sh(380, 300, 40, 20, '#dcb9b9', 0.6));
    form(c, (q) => blob(q, [[0, -250], [90, -210], [130, -60], [90, 130], [6, 260], [-80, 130], [-122, -60], [-86, -210]]), '#e9d3cc', sh(-120, -200, 60, 60, '#b9929c', 0.75), sh(120, 200, 0, 60, '#ffffff', 0.6)); // it is hollow
    for (let i = 0; i < 22; i += 1) { const a = (i / 22) * 2 * Math.PI; const [x, y] = [Math.cos(a) * 170, -6 + Math.sin(a) * 285]; const [x2, y2] = [Math.cos(a) * 330, -6 + Math.sin(a) * 345]; form(c, limb([[x, y], [x2, y2]], [2, 3.4]), rgba('#e0b0b4', 0.7)); }
    const r = prng(8);
    for (let i = 0; i < 40; i += 1) { const a = (i / 40) * 2 * Math.PI + r() * 0.05; const k = 0.938; const p = blobAt(outline, a, k); form(c, (q) => q.ellipse(p[0], p[1], 5, 10, a, 0, 7), '#f0c060', orb(p[0] - 2, p[1] - 3, 7, '#fff6d0', 0.8)); }
    for (let i = 0; i < 7; i += 1) { const a = -Math.PI * (0.16 + 0.68 * (i / 6)); form(c, (q) => blob(q, [[0, -372, 1], [Math.cos(a - 0.16) * 150, -380 + Math.sin(a - 0.16) * 66], [Math.cos(a) * 260, -372 + Math.sin(a) * 90 + 34, 1], [Math.cos(a + 0.16) * 150, -372 + Math.sin(a + 0.16) * 44]]), '#4f7a3a', sh(-200, -470, 120, -340, '#d9e88a', 0.7)); }
    form(c, limb([[0, -380], [16, -430], [60, -462]], [15, 12, 14]), '#5f8a42', sh(-20, 0, 20, 0, '#dff09a', 0.6));
  });

  // ── the worries ──
  const SORGE = [[50, 400, 440, 'HUNGER', 760], [540, 290, 300, 'WATER', 760], [920, 200, 190, 'FEVER', 760]];
  // ── the line from outside, and from inside ──
  const LINIE = (x) => 760 - 330 * lin(0, 1920, x) ** 1.35;
  const blob2 = (pts, dx, dy) => spline([...pts, pts[0]], 8).map(([x, y]) => [x + dx, y + dy]);
  const GEROELL = memo('geroell', () => { const r = prng(73); return Array.from({ length: 100 }, (_, i) => ({ x: -160 + (i % 25) * 96 + r() * 60, layer: Math.floor(i / 25), dy: r() * 60, size: 110 + r() * 170, kind: Math.floor(r() * 5), rot: (r() - 0.5) * 0.7 })); });
  const stein = (k) => fels(`innen ${k}`, 260, 210, 20 + k * 7, [['#6a5a78', '#ffdca8', '#1f1838'], ['#7a5f68', '#ffe2b0', '#241a38'], ['#5a587c', '#e6dcc8', '#181638'], ['#80685c', '#ffe6b8', '#2a1c34'], ['#645070', '#ffd0a8', '#1c1434']][k], 0.2);

  return [
    { id: '2.38',
      draw(ctx, t, s) {
        const old = s.w('the woman');
        const come = s2(lin(old - 0.45, old + 0.5, t));
        const z = 1.02 + 0.06 * s2(lin(s.a, s.b, t));
        nah(ctx, z, NAHT, 560, (c) => {
          zweiFlure(c, t);
          stufeBild(c);
          schatten(c, 1300, 892, 190, 14, 0.5);
          const terrible = s2(lin(s.w('terrible') - 0.3, s.w('terrible') + 0.1, t)) * (1 - 0.5 * s2(lin(old, old + 0.6, t)));
          const waves = terrible * (0.55 + 0.45 * Math.sin(t * 5.5));
          personS(c, 1262, 890, 620, { t, flip: true, sit: 1, ...WHO.you, arms: 'open', act: waves, nod: 0.25 * terrible - 0.1, lean: 0.4 * terrible, l: 0.3, r: 1 });
          // the pebble has landed on the boards
          if (t >= s.a + 0.8) kiesel(c, 1010, 896 - 26 * Math.abs(Math.sin(6 * lin(s.a + 0.8, s.a + 1.6, t))) * (1 - lin(s.a + 0.8, s.a + 1.6, t)), 13, 2);
          // she lights up on her side: she was sitting there all along, now her lamp burns
          schatten(c, 640, 892, 190, 14, 0.5);
          const listen = 0.35 * Math.sin(t * 1.1);
          frauS(c, 690, 890, 610, { t: t + 2, sit: 1, arms: 'desk', nod: 0.15 + 0.3 * listen * come, turn: mix(-0.35, 0.95, come), l: 1, r: 0.45 });

          const dim = 0.72 * (1 - come);
          if (dim > 0.01) form(c, poly(-140, -140, NAHT + 140, 1400), rgba('#0d0818', dim));
          if (come > 0) halo(c, 450, 300, 800, '#ffb35c', 0.22 * come);
          const hundred = xo(lin(s.w('a hundred'), s.w('a hundred') + 0.45, t));
          type(c, '1926', 700, 230 - 10 * (1 - hundred), { size: 120, align: 'center', color: '#ffdf9c', a: hundred });
        });

      },
      out: werde({ from: [[1290, 182], [1394, 182], [1430, 250], [1254, 250]], to: rundeck(1096, 66, 520, 857, 61), open: 'form', lead: 0.55, dur: 1.45, push: 1.15, back: 1, fest: true, rim: '#dbeaf0',
        skin(ctx, pts, u, t) { // what lights up is a screen, and somebody waves in it
          const [xs, ys] = [0, 1].map((n) => pts.map((p) => p[n]));
          const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
          const [mx, my, w, h] = [(x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0];
          form(ctx, pts, farbe('#ffe9b0', '#20264a', u), sh(x0, y0, x0 + w * 0.3, y0 + h * 0.15, farbe('#ffffff', '#a9b4d8', u), 0.75), sh(x1, y1, x1 - w * 0.2, y1 - h * 0.2, farbe('#ffd58a', '#05071d', u), 0.7));
          const innen = pts.map(([x, y]) => [mx + (x - mx) * mix(0.9, 0.92, u), my + (y - my) * mix(0.8, 0.952, u)]);
          clipTo(ctx, innen, (c) => {
            form(c, pts, farbe('#fffbe2', '#bfe0ea', u));
            const da = s2(lin(0.12, 0.5, u));
            if (da > 0) { const k = Math.max(w * 0.92 / 470, h * 0.952 / 800); c.save(); c.translate(mx - 235 * k, my + h * 0.476 - 800 * k); c.scale(k, k); schwester(c, 470, 800, t); c.restore(); }
            if (da > 0 && da < 1) form(c, pts, rgba('#fffbe2', 1 - da)); // the picture comes up out of the lamp light
          });
        } }) },

    { id: '2.39',
      draw(ctx, t, s) {
        const frost = s.w('freezing');
        const hang = lin(frost - 0.05, frost + 0.1, t) * (1 - lin(frost + 0.66, frost + 0.8, t) * (1 - lin(frost + 1.15, frost + 1.3, t))); // it freezes, comes back for a moment, and freezes for good
        const cable = s2(lin(s.w('talking') - 0.3, s.w('Australia') + 0.4, t));
        const back = s2(lin(s.r('2.40') - 0.5, s.r('2.40') + 0.45, t));
        const nah2 = 1.02 + 0.12 * back;
        nah(ctx, nah2, 1800, 560, (c) => {
          grund(c, 'ozean himmel', [1500, 170], 1200, [[0, '#0d1440'], [0.3, '#22337a'], [0.6, '#6a7ab0'], [0.85, '#f0bf9a'], [1, '#fff0c8']], { low: 0.07, high: 0.78 });
          for (let i = 0; i < 22; i += 1) form(c, circlePts(40 + ((i * 211) % 900), 40 + ((i * 97) % 260), 2.4, 8), rgba('#fff6d8', 0.5 + 0.4 * Math.sin(t * 2 + i)));
          // the sea in cross-section
          const wasser = (x) => 560 + 7 * Math.sin(x / 90 + t * 1.6) + 4 * Math.sin(x / 37 - t * 2);
          form(c, (q) => { q.moveTo(-120, 1220); for (let x = -120; x <= 2040; x += 30) q.lineTo(x, wasser(x)); q.lineTo(2040, 1220); }, '#1d4a7a', sh(0, 552, 0, 690, '#7fd0d8', 0.75), sh(0, 1000, 0, 690, '#0a1238', 0.9));
          for (let i = 0; i < 7; i += 1) form(c, [[180 + i * 260, 560], [240 + i * 260, 560], [120 + i * 260, 1100], [-20 + i * 260, 1100]], rgba('#a9f0e6', 0.07));
          const grundlinie = (x) => 868 - 330 * Math.exp(-(((x + 60) / 330) ** 2)) * 1.5 - 60 * Math.sin(x / 260) * 0.5 - 300 * Math.exp(-(((x - 1980) / 300) ** 2)) * 1.6;
          form(c, (q) => { q.moveTo(-120, 1220); for (let x = -120; x <= 2040; x += 30) q.lineTo(x, grundlinie(x)); q.lineTo(2040, 1220); }, '#2a3a5c', sh(0, 380, 0, 720, '#8fa87a', 0.7), sh(0, 960, 0, 800, '#0a0d2a', 0.7));
          // your house and its door
          const [hx, hy] = [150, grundlinie(150) + 6];
          form(c, poly(hx - 70, hy - 120, 140, 120), '#c9a072', sh(hx + 80, 0, hx - 20, 0, '#ffe9b8', 0.7));
          form(c, [[hx - 90, hy - 116], [hx, hy - 196], [hx + 90, hy - 116]], '#7a3f3c', sh(hx + 80, 0, hx - 20, 0, '#f0a878', 0.7));
          form(c, poly(hx + 14, hy - 66, 32, 66), '#2f6a5a', sh(hx + 50, 0, hx + 14, 0, '#bfe0a8', 0.6));
          form(c, poly(hx - 44, hy - 80, 34, 34), '#ffe29a');
          halo(c, hx - 28, hy - 62, 90, '#ffd58a', 0.8);
          // the cable, all the way
          const weg = [[hx + 46, hy - 10], [330, grundlinie(330) - 4], [560, grundlinie(560) - 6], [860, grundlinie(860) - 6], [1130, grundlinie(1130) - 6], [1300, 826]];
          form(c, limb(weg, [4.5, 6, 7, 7], 70), '#120f30', sh(0, 600, 0, 900, '#6a7ab0', 0.4));
          const line = spline(weg, 90);
          for (let i = 0; i < 9; i += 1) { // words on their way, until they pile up
            const u = ((t * 0.55 + i / 9) % 1);
            const stop = 0.93 - i * 0.022;
            const at2 = clamp(t < frost ? u : u + (stop - u) * s2(lin(0, 0.5, t - frost))) * 89.99;
            const [p0, p1] = [line[Math.floor(at2)], line[Math.ceil(at2)]];
            const [px, py] = [mix(p0[0], p1[0], at2 % 1), mix(p0[1], p1[1], at2 % 1)];
            halo(c, px, py, 34, P.c1, 0.85, { grain: 0 });
          }
          for (let i = 0; i < 6; i += 1) { const way = ((i * 163 + t * 34) % 760) / 760; const x = 300 + 760 * way; const y = 640 + ((i * 71) % 170) * 0.8 + 8 * Math.sin(t * 2 + i); scaled(c, x, y, Math.min(1, way * 9, (1 - way) * 9), (q) => { form(q, (p) => blob(p, [[-20, 0], [0, -9], [18, 0], [0, 9]]), '#8fc8d0'); form(q, [[-17, 0], [-32, -9], [-32, 9]], '#8fc8d0'); }); }
          type(c, 'AUSTRALIA', 1752, 424, { size: 38, align: 'center', color: '#fff0c8', a: cable, sp: 4 });
          // the frame of the case, the glass, and the floor of the hall in front of it
          for (const [x0, w0, a] of [[210, 120, 0.07], [380, 34, 0.09], [760, 190, 0.05]]) form(c, [[x0 + 260, -120], [x0 + 260 + w0, -120], [x0 - 120 + w0, 884], [x0 - 120, 884]], rgba('#ffffff', a));
          form(c, poly(-120, 912, 2160, 320), '#4a3040', sh(1365, 900, 1365, 1080, '#c9a58a', 0.55), sh(0, 1120, 0, 980, '#140e2a', 0.75));
          for (let i = -9; i < 12; i += 1) form(c, [[960 + i * 150, 912], [963 + i * 150, 912], [966 + i * 236, 1200], [960 + i * 236, 1200]], rgba('#160c2a', 0.35));
          form(c, poly(-120, 876, 2160, 38), '#7a4a2c', sh(0, 875, 0, 892, '#ffd9a0', 0.85), sh(0, 915, 0, 898, '#2a1430', 0.7));
          halo(c, 1365, 985, 640, '#a9dcea', 0.32, { flat: 0.2 });
          schatten(c, 1372, 930, 300, 17, 0.6);
          // the telephone, as big as the news
          const [x, y, w, h] = [1130, 96, 470, 800];
          form(c, (q) => q.roundRect(x - 12, y - 8, w + 60, h + 32, 58), rgba('#070a22', 0.5));
          form(c, (q) => q.roundRect(x - 20, y - 20, w + 40, h + 40, 60), '#20264a', sh(x - 20, y, x + 120, y + 100, '#a9b4d8', 0.75), sh(x + w + 20, y + h, x + w - 90, y + h - 160, '#05071d', 0.7));
          c.save();
          c.beginPath();
          c.roundRect(x, y, w, h, 42);
          c.clip();
          if (hang < 1) { c.save(); c.translate(x, y); schwester(c, w, h, t); c.restore(); }
          if (hang > 0) {
            c.globalAlpha *= hang;
            c.imageSmoothingEnabled = false;
            c.drawImage(eingefroren(w, h), x, y, w, h);
            c.imageSmoothingEnabled = true;
            for (const [a, b, dx] of [[0.24, 0.05, 40], [0.52, 0.04, -52], [0.7, 0.06, 30]]) { c.save(); c.beginPath(); c.rect(x, y + a * h, w, b * h); c.clip(); c.imageSmoothingEnabled = false; c.drawImage(eingefroren(w, h), x + dx, y, w, h); c.restore(); }
          }
          c.restore();
          // and it really freezes: ice grows in from the rim of the glass, melts for a moment and comes back
          const eis = 0.5 * s2(lin(frost - 0.1, frost + 0.45, t)) * (1 - 0.7 * s2(lin(frost + 0.62, frost + 0.85, t)) * (1 - s2(lin(frost + 1.1, frost + 1.45, t)))) + 0.5 * s2(lin(frost + 1.2, frost + 3.2, t));
          if (eis > 0) {
            c.save();
            c.beginPath();
            c.roundRect(x, y, w, h, 42);
            c.clip(); // the ice never leaves the glass, not even at the rounded corners
            c.beginPath();
            c.rect(x - w, y - h, 3 * w, 3 * h);
            const frei = 210 * eis - 150 * (1 - lin(0, 0.15, eis)); // starts outside the rounded corners
            const loch = Array.from({ length: 72 }, (_, i) => { const a = (i / 72) * 2 * Math.PI; const rand = 1 + 0.09 * Math.sin(a * 7 + 1) + 0.06 * Math.sin(a * 13); return [x + w / 2 + (w / 2 + 40 - frei) * rand * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 0.55, y + h / 2 + (h / 2 + 40 - frei) * rand * Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** 0.55]; });
            loch.forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py)));
            c.closePath();
            c.clip('evenodd');
            c.drawImage(eisblumen(w, h), x, y, w, h);
            c.restore();
          }
          // she takes a look behind it
          if (t > s.r('2.40') - 1.7) {
            const w2 = s2(lin(s.r('2.40') - 1.7, s.r('2.40') + 0.75, t));
            const peek = s2(lin(s.w('what you') - 0.2, s.w('what you') + 0.35, t));
            const px = mix(-160, 965, w2);
            const ph = (mix(0, 1125, w2)) / (0.6 * 590);
            schatten(c, px, 968, 110, 12, 0.55);
            frauS(c, px, 966, 590, { t, ph, amp: Math.sin(Math.PI * w2) * 0.9, bow: 0.42 * peek, arms: peek > 0.02 ? 'open' : 'down', act: 0.2 * peek, turn: 1, away: 0.18 * peek, l: 1, r: 0.6 });
          }
        });
      },
      out: klapp({ x: 1920, lead: 0.42, dur: 1.1 }) },

    { id: '2.41',
      draw(ctx, t, s) {
        const ask = s2(lin(s.r('2.42') - 0.35, s.r('2.42') + 0.35, t));
        const z = mix(1.02, 1.08, lin(s.a, s.b, t));
        nah(ctx, z, mix(760, 1250, ask), 560, (c) => {
          grund(c, 'beerenzimmer', [700, 330], 1050, [[0, '#1a1438'], [0.35, '#4a3358'], [0.65, '#a86f5c'], [1, '#ffdba0']], { low: 0.07, high: 0.66 });
          form(c, poly(-120, 872, 2160, 330), '#5a3a34', sh(700, 860, 700, 1040, '#e0a868', 0.6), sh(2000, 900, 1200, 960, '#1a1238', 0.6));
          // the front door with its window
          const [wx, wy, ww, wh] = TUERIN;
          form(c, poly(wx - 90, -120, ww + 180, 992), '#7a4628', sh(wx - 90, 0, wx - 30, 0, '#ffe0a2', 0.8));
          form(c, poly(wx - 44, 60, ww + 88, 812), '#2f5f50', sh(wx - 50, 60, wx + 220, 500, '#bfe0b0', 0.55), sh(wx + ww + 60, 880, wx + 160, 500, '#0a1f28', 0.8));
          form(c, poly(wx - 14, wy - 14, ww + 28, wh + 28), '#7a4628', sh(wx - 20, wy - 20, wx + 100, wy + 100, '#ffe0a2', 0.6));
          c.save();
          c.beginPath();
          c.rect(wx, wy, ww, wh);
          c.clip();
          c.translate(wx, wy + wh);
          c.scale(ww / 800, ww / 800);
          c.translate(-560, -880);
          januar(c, t);
          c.restore();
          form(c, poly(wx + ww / 2 - 6, wy, 12, wh), '#7a4628');
          form(c, poly(wx, wy + wh / 2 - 6, ww, 12), '#7a4628');
          form(c, circlePts(wx - 14, 640, 17, 24), '#c98f34', orb(wx - 20, 633, 17, '#fffbe2', 0.95));
          halo(c, wx + ww / 2, wy + wh / 2, 420, '#bcd6ff', 0.4 * ask + 0.12);
          // the strawberry, as big as a room
          schatten(c, 700, 896, 330, 24, 0.5);
          const knock = [0.32, 0.6, 0.88].map((d) => s.w('tasted') - 0.18 + d);
          const shake = knock.reduce((sum, k) => sum + ring(t - k, 7, 9), 0);
          c.save();
          c.translate(700, 890);
          c.rotate(0.006 * shake);
          c.scale(1 + 0.004 * shake, 1);
          c.drawImage(beere(), -590, -888);
          c.restore();
          for (const k of knock) { const u = t - k; if (u > 0 && u < 0.7) { c.save(); c.strokeStyle = rgba('#c98a92', 0.75 * (1 - u / 0.7)); c.lineWidth = 7 * (1 - u); for (const e of [0, 0.35, 0.7]) { c.beginPath(); c.ellipse(700, 470, (60 + 300 * u) * (0.4 + e), (110 + 420 * u) * (0.4 + e) * 0.9, 0, 0, 7); c.stroke(); } c.restore(); } }
          // you knock at it
          const hit = knock.reduce((sum, k) => sum + Math.exp(-(((t - k) / 0.07) ** 2)), 0);
          schatten(c, 226, 906, 90, 11, 0.5);
          personS(c, 226 + 8 * hit, 902, 540, { t, ...WHO.you, arms: 'open', act: 0.72 + 0.25 * hit, turn: mix(1, 0.4, ask), nod: 0.1, l: 0.4, r: 1 });
          // she has a question
          const stand = 1268;
          schatten(c, stand, 910, 90, 11, 0.5);
          c.save(); // she turns round
          c.translate(stand, 906);
          c.scale(mix(0.42, 1, Math.min(1, Math.abs(2 * ask - 1) * 1.6)), 1);
          frauS(c, 0, 0, 520, { t: t + 1, flip: ask < 0.5, arms: 'open', act: 0.95 * lin(0.5, 1, ask), turn: Math.abs(2 * ask - 1), l: 0.7, r: 0.7 });
          c.restore();
        });
      },
      out: werde({ from: (t, s) => { const z = 1.08; return poly(1250 + (TUERIN[0] - 1250) * z, 560 + (TUERIN[1] - 560) * z, TUERIN[2] * z, TUERIN[3] * z); }, to: poly(960 - 400 * 1.02, 520 - 640 * 1.02, 800 * 1.02, 1000 * 1.02), open: 'form', lead: 0.8, dur: 1.35, back: 1, mit: true, fest: true, ease: s2,
        skin(ctx, pts, u, t) { // the same January, from the pane to the door
          const [xs, ys] = [pts.map((p) => p[0]), pts.map((p) => p[1])];
          const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
          clipTo(ctx, pts, (c) => {
            c.save(); c.translate(x0, y1); c.scale((x1 - x0) / 800, (x1 - x0) / 800); c.translate(-560, -880); januar(c, t); c.restore();
            const bar = (x1 - x0) * 0.04 * (1 - s2(lin(0.1, 0.6, u))); // the glazing bars get thinner as the door opens
            if (bar > 0.5) { form(c, poly((x0 + x1) / 2 - bar / 2, y0, bar, y1 - y0), '#7a4628'); form(c, poly(x0, (y0 + y1) / 2 - bar / 2, x1 - x0, bar), '#7a4628'); }
            const nahe = s2(lin(0.7, 1, u)); // the flakes that will fall in front of the door
            if (nahe > 0) nah(c, 1.025, 960, 520, (q) => schnee(q, t, { n: 46, seed: 8, x0: 420, x1: 1500, y0: 420, y1: 1090, big: 8, fall: 130, a: nahe }));
          }); } }) },

    { id: '2.43',
      draw(ctx, t, s) {
        const sits = s2(lin(s.w('has to sit') + 0.05, s.w('down') + 0.12, t));
        const z = 1.02 + 0.05 * lin(s.a, s.b, t);
        nah(ctx, z, 960, 520, (c) => {
          grund(c, 'offene tuer', [960, 420], 900, [[0, '#14123a'], [0.35, '#2f2f66'], [0.65, '#5f6a9c'], [1, '#c9dcf4']], { low: 0.05, high: 0.55 });
          form(c, poly(-120, 880, 2160, 320), '#4a3350', sh(960, 870, 960, 1060, '#c9dcf4', 0.55), sh(300, 880, 900, 960, '#1a1238', 0.5));
          // the frame, wide open
          form(c, poly(480, -120, 960, 1000), '#7a4628', sh(1440, 0, 1380, 0, '#ffd9a0', 0.5), sh(480, 0, 560, 0, '#ffd9a0', 0.5));
          c.save();
          c.beginPath();
          c.rect(560, -120, 800, 1000);
          c.clip();
          januar(c, t);
          // trodden into it, letter by letter
          const wort = lin(s.a + 0.4, s.a + 0.85, t);
          if (wort > 0) {
            c.save();
            c.beginPath();
            c.rect(560, 560, 800 * wort, 260);
            c.clip();
            type(c, 'JANUARY', 963, 727, { size: 168, align: 'center', color: '#ffffff' });
            type(c, 'JANUARY', 960, 722, { size: 168, align: 'center', color: '#5f7fb8' });
            c.restore();
          }
          c.restore();
          // a bowl of strawberries, set down in it when she hears the word
          const landet = s.a + 0.62;
          const faellt = lin(landet - 0.34, landet, t);
          const [bx, by] = [960, 486 - 760 * (1 - faellt * faellt) + 9 * ring(t - landet, 5, 8)];
          if (t > landet && t < landet + 0.7) { const v = (t - landet) / 0.7; for (let i = 0; i < 14; i += 1) { const a = -Math.PI * (0.06 + 0.88 * (i / 13)); const weit = 190 + 150 * v; form(c, circlePts(960 + weit * Math.cos(a), 500 + weit * 0.5 * Math.sin(a) + 190 * v * v, (13 - (i % 4) * 2) * (1 - v), 14), '#ffffff'); } }
          for (let i = 0; i < 11; i += 1) { const row = i < 6 ? 0 : i < 10 ? 1 : 2; const k = i - [0, 6, 10][row]; const n = [6, 4, 1][row]; const [x, y] = [bx + (k - (n - 1) / 2) * 52, by - 78 - row * 40]; erdbeere(c, x, y, 62, (i % 3 - 1) * 0.4); }
          form(c, (q) => blob(q, [[bx - 176, by - 72, 1], [bx + 176, by - 72, 1], [bx + 120, by + 20], [bx, by + 40], [bx - 120, by + 20]]), '#3f5fae', sh(bx - 180, by - 70, bx + 20, by, '#dbe8fa', 0.75), sh(bx + 170, by + 30, bx + 30, by - 20, '#141a48', 0.65));
          for (let i = 0; i < 7; i += 1) form(c, circlePts(bx - 128 + i * 43, by - 40, 9, 16), '#f3efe2');
          // the door leaf stands inwards, its handle at the height of the snow
          form(c, [[1360, -120], [1560, -190], [1560, 1030], [1360, 880]], '#2f5f50', sh(1350, 300, 1480, 330, '#dbe8fa', 0.7), sh(1570, 900, 1450, 700, '#0a1f28', 0.7));
          form(c, circlePts(1534, 470, 20, 24), '#c98f34', orb(1526, 462, 20, '#fffbe2', 0.95));
          schnee(c, t, { n: 46, seed: 8, x0: 420, x1: 1500, y0: 420, y1: 1090, big: 8, fall: 130 });
          // January, you say
          schatten(c, 300, 960, 120, 13, 0.5);
          personF(c, 300, 956, 640, { t, ...WHO.you, turn: 0.75, arms: 'hold', raise: 0.55 + 0.1 * Math.sin(t * 5) * (1 - sits), l: 0.2, r: 1, lean: -8 });
          // and she has to sit down
          form(c, poly(1590, 806, 400, 220), '#6b3a20', sh(1580, 0, 1720, 0, '#c9dcf4', 0.4));
          form(c, poly(1578, 794, 420, 20), '#a8703c');
          schatten(c, 1690, 966, 130, 13, 0.5);
          frauF(c, 1690, 962, 624, { t, sit: sits, turn: -0.8, nod: mix(0.1, 0.5, sits), arms: sits > 0.3 ? 'pocket' : 'down', lean: 10 * ring(t - s.w('sit') - 0.4, 2, 5), l: 1, r: 0.2 });
        });
      },
      out: kante({ lead: 0.45, dur: 1.2, over: true, slideA: [0, 120],
        line: (e, t) => Array.from({ length: 23 }, (_, i) => [-80 + i * 95, mix(-260, 1380, e) + 60 * Math.sin(i * 1.9) + 30 * Math.sin(i * 0.7 + t)]),
        edge(ctx, pts, u, t) { // a front of snowflakes, and each of them is a film
          pts.forEach(([x, y], i) => {
            for (let k = 0; k < 3; k += 1) {
              const [px, py] = [x + 34 * Math.sin(i * 3 + k * 2), y + (k - 1) * 84 + 20 * Math.sin(i + k)];
              const size = 1.0 + 0.55 * ((i * 7 + k * 5) % 4) / 3;
              const film = clamp(lin(0.0, 0.3, u) * 1.4 - (k === 2 ? 0.35 : 0));
              ctx.save();
              ctx.translate(px, py);
              ctx.rotate(Math.sin(i * 2.2 + k + t * 1.6) * 0.6);
              ctx.scale(mix(0.12, size, film), mix(0.12, size, film));
              ctx.drawImage(filmBild((i * 3 + k) % 8), -62, -46, 124, 92);
              ctx.restore();
            }
          });
        } }) },

    { id: '2.44',
      draw(ctx, t, s) {
        const kind = s2(lin(s.r('2.45') + 0.1, s.r('2.45') + 0.95, t)); // she pulls it up to your chin
        const deep = s2(lin(s.a - 0.6, s.w('choosing'), t));
        const z = 1.02 + 0.07 * lin(s.a, s.b, t);
        nah(ctx, z, 640, 620, (c) => {
          grund(c, 'filmnacht', [520, 420], 1000, [[0, '#070a24'], [0.35, '#141c50'], [0.65, '#33407e'], [1, '#8a93c8']], { low: 0.06, high: 0.6 });
          halo(c, 420, 560, 620, '#ffcf8a', 0.3);
          film2(c, t, 46, 5, 0.62, 60, 0.75); // far ones
          // she stands behind the sofa and bends over you
          const enter = s2(lin(s.r('2.45') - 0.75, s.r('2.45') + 0.2, t));
          if (enter > 0) frauS(c, mix(-420, 170, enter), 1170, 900, { t, ph: 1.1 * enter, amp: 0.4 * Math.sin(Math.PI * enter), bow: 0.3 * enter, nod: 0.35, arms: 'none', l: 0.4, r: 1 });
          // the sofa and your head on a cushion
          form(c, (q) => q.roundRect(-60, 560, 2060, 560, 60), '#4a2f5c', sh(300, 540, 420, 760, '#e0a0a8', 0.55), sh(0, 1100, 0, 800, '#120b28', 0.8));
          form(c, (q) => q.roundRect(-160, 440, 330, 700, 90), '#5a3a68', sh(170, 440, 20, 640, '#f0b8b0', 0.6));
          form(c, (q) => blob(q, [[120, 640], [250, 560], [480, 580], [570, 690], [500, 790], [240, 800], [130, 750]]), '#d8c6a8', sh(300, 550, 330, 700, '#fffaf0', 0.8), sh(400, 810, 380, 720, '#8a6a6a', 0.6));
          c.save();
          c.translate(400, 640);
          c.rotate(-1.42);
          scaled(c, 0, 0, 2.05, (q) => headF(q, WHO.you.look, 'short', 0.5, 0.2, { l: 0.5, r: 1 }));
          c.restore();
          form(c, (q) => blob(q, [[500, 690], [620, 640], [780, 660], [800, 800], [600, 830], [500, 790]]), WHO.you.look.coat[0], sh(620, 630, 640, 740, WHO.you.look.coat[1], 0.7));
          // the blanket: every tile a film
          const hill = decke(deep, kind, t);
          for (let row = -1; row < 9; row += 1) for (let i = 0; i < 18; i += 1) {
            const x = hill[0][0] + 50 + i * 110 + (row % 2 ? 34 : 0) + 12 * Math.sin(row * 2.3 + i);
            const y = yAuf(hill, x) + 34 + row * 70 * (0.8 + 0.2 * deep);
            c.save();
            c.translate(x, y);
            c.rotate(slopeAuf(hill, x) + 0.14 * Math.sin(i * 2.7 + row * 1.9));
            if (row < 0) c.scale(0.8, 0.8);
            c.drawImage(filmBild((i * 3 + (row + 1) * 5) % 8), -78, -58, 156, 116);
            c.restore();
          }
          // the hand with the remote has fallen asleep too
          const arm = 1 - kind;
          form(c, limb([[700, yAuf(hill, 740) + 60], [830, yAuf(hill, 830) + 18], [932, yAuf(hill, 930) + 6]], [46, 38, 32]), WHO.you.look.coat[0], sh(800, yAuf(hill, 830) - 40, 820, yAuf(hill, 830) + 30, WHO.you.look.coat[1], 0.7));
          form(c, (q) => blob(q, [[920, yAuf(hill, 930) - 26], [985, yAuf(hill, 980) - 30], [1012, yAuf(hill, 1000) + 4], [980, yAuf(hill, 980) + 30], [920, yAuf(hill, 930) + 30]]), WHO.you.look.skin[0], sh(930, yAuf(hill, 930) - 40, 950, yAuf(hill, 940) + 10, WHO.you.look.skin[1], 0.7));
          c.save();
          c.translate(1030, yAuf(hill, 1030) - 4 + 2 * arm * Math.sin(t * 1.4));
          c.rotate(0.12);
          form(c, (q) => q.roundRect(-52, -20, 176, 40, 14), '#1a1c34', sh(0, -22, 0, 4, '#a9b0d0', 0.7));
          for (let i = 0; i < 5; i += 1) form(c, circlePts(-24 + i * 28, -2, 6.5, 14), i ? '#c9d0e8' : '#c95a5a');
          c.restore();
          if (t > s.a) for (let i = 0; i < 3; i += 1) { const u = ((t * 0.42 + i / 3) % 1 + 1) % 1; type(c, 'z', 610 + 100 * u + i * 6, 480 - 220 * u, { size: 54 + 70 * u, font: 'italic', color: '#c9d4f6', a: Math.sin(Math.PI * u) }); }
          film2(c, t, 20, 9, 1.15, 120, 1, [60, 640]); // near ones, but not over your face
          // she is very kind about it
          if (enter > 0) {
            const hold = [mix(-300, 590, enter) - 50 * kind, mix(420, yAuf(hill, 600) - 6, enter)];
            const schulter = [mix(-520, 330, enter), 520];
            form(c, limb([schulter, [mix(schulter[0], hold[0], 0.5) - 10, mix(schulter[1], hold[1], 0.5) + 54], [hold[0] - 34, hold[1] - 6]], [46, 38, 30]), FRAU.look.coat[0], sh(0, 470, 0, 580, FRAU.look.coat[1], 0.6));
            form(c, (q) => blob(q, [[hold[0] - 44, hold[1] - 30], [hold[0] + 16, hold[1] - 36], [hold[0] + 42, hold[1] - 6], [hold[0] + 28, hold[1] + 24], [hold[0] - 34, hold[1] + 22]]), FRAU.look.skin[0], sh(hold[0], hold[1] - 40, hold[0], hold[1] + 14, FRAU.look.skin[1], 0.7));
            for (let i = 0; i < 3; i += 1) form(c, limb([[hold[0] + 26 - i * 17, hold[1] + 2], [hold[0] + 30 - i * 17, hold[1] + 32]], [9, 7.5]), FRAU.look.skin[0], sh(hold[0], hold[1] - 10, hold[0], hold[1] + 30, FRAU.look.skin[1], 0.6));
          }
        });
      },
      out: werde({ from: (t) => { const h = decke(1, 1, t); return [...h, [2060, 1200], [h[0][0], 1200]]; }, to: [...Array.from({ length: 20 }, (_, i) => [-90 + i * 112, 640 - 60 * Math.sin(i / 5)]), [2060, 1200], [-90, 1200]], colour: ['#3a4a90', '#b3c8ee'], light: '#ffffff', open: 'hebt', lead: 0.45, dur: 1.2, sinkt: 640 }) },

    { id: '2.46',
      draw(ctx, t, s) {
        const { go, x, foot, ph, swing } = gang(t, s);
        const pan = 60 * go;
        ctx.save();
        ctx.translate(-pan, 0);
        grund(ctx, 'blauer schnee', [1500, 260], 1200, [[0, '#0b1444'], [0.35, '#24408a'], [0.65, '#5f86c4'], [1, '#e6eefa']], { low: 0.06, high: 0.62 });
        for (let i = 0; i < 40; i += 1) form(ctx, circlePts(20 + ((i * 283) % 1980), 20 + ((i * 131) % 380), 2.2 + (i % 3) * 0.6, 8), rgba('#f4f8ff', 0.5 + 0.4 * Math.sin(t * 1.7 + i)));
        halo(ctx, 1500, 190, 330, '#dbe8ff', 0.7);
        form(ctx, circlePts(1500, 190, 62), '#f6f4ea', orbIn(1500, 190, 62, '#a9bce0', 0.6));
        for (let i = 0; i < 12; i += 1) { const px = -40 + i * 190; form(ctx, [[px - 70, 640], [px, 420 + ((i * 47) % 90)], [px + 70, 640]], '#1c3474', sh(px, 400, px, 600, '#a9c0ea', 0.55)); }
        const feld = (a) => 640 - 60 * Math.sin((a + 90) / 560) + 190 * lin(-90, 2100, a) * 0.3;
        form(ctx, (q) => { q.moveTo(-160, 1240); for (let a = -160; a <= 2160; a += 40) q.lineTo(a, feld(a)); q.lineTo(2160, 1240); }, '#a9c0ea', sh(1500, 560, 1300, 860, '#f4f8ff', 0.8), sh(0, 1100, 0, 820, '#2f4f9a', 0.7));
        // the house behind her: its door is open, warm
        form(ctx, poly(-160, 180, 330, 520), '#1f2550', sh(180, 0, 40, 0, '#6a86c4', 0.5));
        form(ctx, [[-160, 190], [-160, 30], [210, 196], [210, 214], [-160, 214]], '#e6eefa', sh(0, 220, 0, 90, '#7f9fd8', 0.6));
        form(ctx, poly(30, 380, 116, 330), '#ffcf8a', orb(88, 560, 190, '#fff6d8', 0.8));
        halo(ctx, 100, 600, 480, '#ffb35c', 0.6);
        // the trail
        for (let i = 0; i < 26; i += 1) { const px = 190 + i * 44; if (px > x - 24) continue; const py = boden(px) + (i % 2 ? 13 : -7); form(ctx, (q) => q.ellipse(px, py, 15, 7, 0.1, 0, 7), '#4f73b8', sh(px, py - 7, px, py + 6, '#2a4a90', 0.7)); }
        // the pump
        const [px, py] = [1560, boden(1560) - 6];
        schatten(ctx, px, py + 8, 90, 11, 0.35, '#1c3474');
        form(ctx, limb([[px, py], [px, py - 250]], [21, 18]), '#1f2a4a', sh(px - 24, 0, px + 8, 0, '#a9c0ea', 0.7));
        form(ctx, limb([[px, py - 226], [px + 90, py - 300], [px + 150, py - 210]], [10, 9, 8]), '#1f2a4a', sh(px, py - 310, px + 40, py - 240, '#a9c0ea', 0.6));
        form(ctx, limb([[px - 8, py - 186], [px - 70, py - 182], [px - 82, py - 140]], [13, 12, 11]), '#1f2a4a', sh(px - 90, py - 200, px - 30, py - 160, '#a9c0ea', 0.7));
        for (const [a, b, w] of [[px, py - 266, 30], [px + 90, py - 312, 18], [px - 44, py - 198, 26]]) form(ctx, (q) => q.ellipse(a, b, w, 11, 0, 0, 7), '#ffffff');
        // she goes, the bucket knocks at her knee
        const h = 540;
        schatten(ctx, x, foot + 6, 74, 10, 0.4, '#1c3474');
        form(ctx, [[x - 20, foot], [x + 30, foot], [x - 190, foot + 90], [x - 260, foot + 78]], rgba('#24408a', 0.3));
        frauS(ctx, x, foot, h, { t, ph, amp: 0.8, arms: 'down', wind: 0.15, l: 0.5, r: 1, kragen: false });
        form(ctx, (q) => blob(q, [[x - 42, foot - 448], [x, foot - 466], [x + 42, foot - 446], [x + 58, foot - 372], [x + 4, foot - 336], [x - 60, foot - 372]]), '#8a5f8a', sh(x + 56, 0, x - 10, 0, '#e6d6f6', 0.7)); // a shawl
        if (t < s.b - 0.75) eimer(ctx, x + 40, foot - 234, 92, swing); // from there on it flies ahead of her
        schnee(ctx, t, { n: 70, big: 5, fall: 70 });
        ctx.restore();
      },
      out: schwenk([-1920, 0], { lead: 0.75, dur: 1.25, ease: s2, seam(ctx, u, t, s) { // the bucket flies ahead of the camera and lands on its stone
        const e = s2(u);
        const from = gang(s.b - 0.75, s);
        const z = mix(1, 1.04, 0.5 / (s.r('2.48') - s.r('2.47')));
        const x = mix(from.x + 40 - 60 * from.go, 900 + (685 - 900) * z, e);
        const y = mix(from.foot - 234, 640 + (372 - 640) * z, e) - 110 * Math.sin(Math.PI * e);
        eimer(ctx, x, y, mix(92, 118 * z, e), from.swing * (1 - lin(0, 0.3, u)) + 0.4 * Math.sin(u * 3 * Math.PI) * (1 - u));
      } }) },

    { id: '2.47',
      draw(ctx, t, s) {
        const z = mix(1.0, 1.04, lin(s.a, s.b, t));
        const spot = s2(lin(s.w('improved') - 0.2, s.w('all') + 0.1, t));
        nah(ctx, z, 900, 640, (c) => {
          grund(c, 'ausstellung', [1080, 200], 1050, [[0, '#1c1a40'], [0.3, '#4a3f6c'], [0.6, '#b08a84'], [0.85, '#f0d3a4'], [1, '#fff6da']], { low: 0.1, high: 0.84 });
          form(c, poly(-120, 846, 2160, 360), '#6a5672', sh(1080, 830, 1080, 1010, '#f6dcb4', 0.7), sh(0, 1100, 0, 960, '#1c1a40', 0.7));
          for (const [x, w] of [[250, 460], [685, 370], [1020, 280], [1388, 300]]) form(c, [[x - 60, -120], [x + 60, -120], [x + w * 0.62, 850], [x - w * 0.62, 850]], rgba('#fff6da', 0.13));
          SORGE.forEach(([x, w, h, label, y], i) => {
            const cx = x + w / 2;
            sockel(c, x - 30, y, w + 60, 130);
            c.drawImage(fels(`sorge ${i}`, w, h, 31 + i * 5, [['#4a4668', '#ffd9a4', '#15122f'], ['#4f5a80', '#e6e4e0', '#15183a'], ['#6a4a66', '#ffc9a8', '#211234']][i], 0.16), cx - w * 0.55, y - h * 1.04 + 4);
            type(c, label, cx, y + 88, { size: [88, 74, 60][i], align: 'center', color: '#3a2a48', sp: 5 });
          });
          if (t >= s.a + 0.5) eimer(c, 685, 372, 118, 0);
          sockel(c, 1190, 760, 396, 130);
          form(c, (q) => blob(q, [[1262, 748], [1292, 684], [1388, 708], [1484, 684], [1514, 748], [1490, 768], [1286, 768]]), '#7a2f5c', sh(1382, 680, 1382, 740, '#f0a8c8', 0.75), sh(1520, 766, 1430, 730, '#2a1038', 0.6));
          for (const x of [1272, 1504]) form(c, circlePts(x, 758, 9, 14), '#d79f38', orb(x - 3, 755, 9, '#fffbe2', 0.9));
          halo(c, 1388, 680, 300, '#fff6d8', 0.3 * spot);
          kiesel(c, 1388, 686, 32, 0.2);
          type(c, 'THE PICTURE FROZE', 1388, 844, { size: 46, align: 'center', color: '#3a2a48', sp: 1 });
          // somebody looks at it for a long time
          schatten(c, 1730, 972, 96, 11, 0.4);
          personS(c, 1726, 968, 500, { t, flip: true, ...WHO.you, bow: 0.2, nod: 0.5, arms: 'down', l: 1, r: 0.3 });
        });
      },
      out: werde({ from: blob2([[-34, 0], [-20, -24], [14, -27], [34, -3], [20, 24], [-17, 24]], 1407, 688), to: [...Array.from({ length: 24 }, (_, i) => [-90 + i * 95, LINIE(-90 + i * 95)]), [2095, 1200], [-90, 1200]], colour: ['#8f8aa8', '#a07a80'], light: '#fff4d8', open: 'hebt', lead: 0.35, dur: 1.1, push: 1.4, back: 1 }) },

    { id: '2.48',
      draw(ctx, t, s) {
        const go = s2(lin(s.w('inside') - 0.1, s.w('protopia') + 0.5, t));
        const z = Math.exp(Math.log(15) * go);
        const ziel = [1010, LINIE(1010)];
        if (go < 0.86) nah(ctx, z, ...ziel, (c) => { // from outside: one smooth line that rises a little
          grund(c, 'linie aussen', [1500, 300], 1100, [[0, '#2a2a5c'], [0.35, '#7a6a94'], [0.65, '#dbb0a0'], [1, '#fff0c8']], { low: 0.12, high: 0.84 });
          form(c, (q) => { q.moveTo(-160, 1240); for (let x = -160; x <= 2080; x += 40) q.lineTo(x, LINIE(x)); q.lineTo(2080, 1240); }, '#8a6a7c', sh(1300, 460, 1000, 1000, '#f0c8a8', 0.6), sh(0, 1100, 0, 800, '#2a2a5c', 0.6));
          form(c, limb(Array.from({ length: 30 }, (_, i) => [-120 + i * 76, LINIE(-120 + i * 76)]), [8, 8, 8], 90), '#fff4cf');
        });
        const inside = s2(lin(0.5, 0.84, go));
        if (inside > 0) { // and from inside
          ctx.save();
          ctx.globalAlpha *= inside;
          const k = mix(0.62, 1.02, s2(lin(0.45, 1, go))) + 0.03 * lin(s.w('protopia'), s.b, t);
          nah(ctx, k, 960, 560, (c) => {
            grund(c, 'linie innen', [1500, 90], 1100, [[0, '#1a1638'], [0.35, '#5a3f5c'], [0.65, '#c98a6a'], [1, '#ffeac0']], { low: 0.06, high: 0.84 });
            const steil = (x) => 930 - 0.36 * (x + 100);
            for (let layer = 0; layer < 4; layer += 1) {
              if (layer === 1) form(c, [[-200, steil(-200) + 190], [2140, steil(2140) + 190], [2140, 1300], [-200, 1300]], '#231a3a');
              GEROELL.filter((one) => one.layer === layer).forEach(({ x, dy, size, kind, rot }) => {
                const y = steil(x) + 40 + layer * 150 + dy;
                c.save();
                c.translate(x, y);
                c.rotate(rot - 0.3);
                const w = size * (1 + layer * 0.35);
                c.drawImage(stein(kind), -w * 0.55, -w * 0.45, w * 1.1, w * 0.89);
                c.restore();
              });
              if (layer === 2) form(c, VOLL, null, (q) => { const g = q.createLinearGradient(700, 640, 860, 1080); g.addColorStop(0, rgba('#1a1434', 0)); g.addColorStop(1, rgba('#1a1434', 0.62)); q.fillStyle = g; q.fillRect(-300, -300, 2600, 1800); });
              if (layer === 0) { // you, with everything on your back
                const step = lin(s.w('protopia') - 0.6, s.b + 0.5, t);
                const slip = 26 * ring(t - s.w('trouble') - 0.05, 1.5, 3.5);
                const x = 700 + 190 * step - Math.abs(slip);
                const y = steil(x) + 26 + Math.abs(slip) * 0.4;
                personS(c, x, y, 440, { t, ph: step * 1.7, amp: 0.75, ...WHO.you, bow: 0.5 + 0.1 * Math.sin(step * 21), arms: 'pull', l: 0.3, r: 1 });
                rucksack(c, x + 26, y - 292, 1.0, 0.42 + 0.06 * Math.sin(step * 21));
              }
            }
            const r = prng(9);
            for (let i = 0; i < 9; i += 1) { const u = (((t * 0.6 + r()) % 1) + 1) % 1; const x = 760 - 700 * u + r() * 260; form(c, circlePts(x, steil(x) - 40 * Math.abs(Math.sin(u * 14)) + 20, 7 + 8 * r(), 7), '#6a5468', sh(x + 12, 0, x - 4, 0, '#ffdca8', 0.7)); } // it keeps coming down
            halo(c, 1500, 90, 760, '#ffe2ae', 0.45);
          });
          ctx.restore();
        }
      },
      out: trichter({ x: 836, y: 672, breit: 78, lead: 0.62, dur: 0.94 }) },

    { id: '2.49',
      draw(ctx, t, s) {
        const z = 1.04 + 0.04 * lin(s.a, s.b, t);
        nah(ctx, z, 930, 520, (c) => {
          grund(c, 'flur nah', [380, 210], 1000, [[0, '#0b1238'], [0.32, '#33265c'], [0.62, '#96583c'], [1, '#f2ad5c']], { low: 0.05, high: 0.62 });
          for (let i = 0; i < 20; i += 1) form(c, poly(-120 + i * 118, -120, 58, 1320), rgba('#fff0c4', 0.018));
          const breathe = 0.62 + 0.2 * Math.sin(t * 2.4);
          anlage(c, 1530, 330, 150, { muster: (h, i) => MUSTER.kreis(h, i) * breathe, l: 1, right: 0.6 });
          halo(c, 1530, 330, 620, P.c1, 0.26 * breathe);
          // your hand and the shoe, and the last of the sand
          const tip = 2.8 + 0.05 * Math.sin(t * 1.4);
          const [px, py] = [900, 330];
          handBild(c, 'schuh hinten', 640, 350, 430, { pose: POSE.bowl, yaw: 60, roll: 84, look: WHO.you.look, l: 0.9, r: 0.4, top: 0.4, arm: [-3.4, 0.6] });
          const muend = [px + 0.68 * (-0.942 * 254 + 0.335 * 440), py + 0.68 * (0.335 * 254 + 0.942 * 440)]; // where the opening is now
          const r = prng(6);
          for (let i = 0; i < 110; i += 1) {
            const life = (((t * 1.25 + r()) % 1) + 1) % 1;
            const [a, b] = [r(), r()];
            form(c, circlePts(muend[0] + 10 + 90 * (a - 0.5) * (1 - 0.5 * life) + 26 * life * (b - 0.5), muend[1] - 20 + 520 * life * life, 2.4 + 4 * b, 7), ['#d9b27a', '#b98a5a', '#f3dca8'][i % 3]);
          }
          schuh(c, px, py, 680, { rot: tip, flip: true, laces: true, swing: -tip + 0.16 * Math.sin(t * 2.2), l: 0.8, r: 0.8 });
          handBild(c, 'schuh vorn', 540, 540, 420, { pose: { ...POSE.clasp }, yaw: 20, roll: 78, look: WHO.you.look, l: 0.9, r: 0.4, top: 0.7, arm: [-3.2, 1.2] });
        });
      },
      out: werde({ from: circlePts(1554, 322, 150, 60), to: poly(430, 344, 1060, 176), colour: ['#7a5230', '#b9843c'], light: '#ffe9ae', open: 'form', lead: 0.04, dur: 0.9, turn: 0.5, push: 1.3 }) },

    { id: '2.50',
      draw(ctx, t, s) {
        const lift = s2(lin(s.w('have a look') - 0.35, s.w('look at') + 0.45, t));
        const wide = s2(lin(s.w('what you') - 0.25, s.w('miss') + 0.2, t));
        const z = 1 + 0.02 * lin(s.a, s.b, t) + 0.1 * lin(s.w('have a look'), s.b + 1.2, t) ** 1.5; // we go nearer until the cut, the bar stays where it is
        nah(ctx, z, 960, 430, (c) => {
          grund(c, 'tuer nah', [430, 90], 1000, [[0, '#040c18'], [0.35, '#0d2c30'], [0.65, '#1f5a4c'], [1, '#8fb48a']], { low: 0.05, high: 0.6 });
          for (const [x, y, w, h] of [[-80, -140, 900, 330], [1100, -140, 940, 330], [-80, 710, 900, 520], [1100, 710, 940, 520]]) { form(c, poly(x, y, w, h), '#0d2f30', sh(x + w, y + h, x + w * 0.6, y + h * 0.5, '#2f6a5a', 0.55), sh(x, y - 4, x, y + 60, '#040a14', 0.8)); }
          const dark = 1 - 0.8 * wide;
          form(c, (q) => q.roundRect(418, 322, 1084, 224, 26), '#6b451c', sh(418, 322, 900, 480, '#ffe9ae', 0.8 * dark), sh(1502, 546, 1200, 440, '#1f1218', 0.75));
          form(c, (q) => q.roundRect(444, 346, 1032, 176, 18), '#8a5f2a', sh(444, 346, 760, 500, '#ffe1a0', 0.6 * dark), sh(1476, 520, 1100, 440, '#2a1820', 0.7));
          for (const x of [474, 1446]) form(c, circlePts(x, 434, 13, 20), '#d79f38', orb(x - 4, 429, 13, '#fffbe2', 0.9 * dark));
          form(c, poly(510, 378, 900, 104), '#070a1c');
        });
        // warm gold outside, a bar right across everything in the end
        const open = 22 * lift;
        const [x0, x1] = [mix(510, -60, wide), mix(1410, 1980, wide)];
        if (lift > 0) {
          halo(ctx, 960, 430, 900 + 700 * wide, '#ffb84a', 0.55 * lift, { flat: mix(0.4, 0.26, wide) });
          for (let i = 0; i < 5; i += 1) form(ctx, [[mix(560, -40, wide) + i * 220, 440], [mix(700, 260, wide) + i * 240, 440], [mix(560, 200, wide) + i * 330, 1130], [mix(300, -260, wide) + i * 330, 1130]], rgba('#ffcf7a', 0.05 * lift));
          form(ctx, poly(x0, 430 - open, x1 - x0, 2 * open), '#ffd36a', sh(0, 430 + open + 1, 0, 430 - open * 0.2, '#f0a23a', 0.6), orb(960, 430, 900, '#fff6d0', 0.8));
        }
        // the flap, hinged at its upper edge, and one finger under it
        const hi = mix(104, 40, lift);
        const gone = s2(lin(s.w('you’d'.replace('’', "'")) + 0.1, s.w('miss') + 0.35, t));
        nah(ctx, z, 960, 430, (c) => {
          c.save();
          c.globalAlpha *= 1 - 0.85 * gone;
          form(c, [[510 - 26 * lift, 378], [1410 + 26 * lift, 378], [1410 + 14 * lift, 378 + (hi - 104) * 0 - 60 * lift + 104 * (1 - lift)], [510 - 14 * lift, 378 - 60 * lift + 104 * (1 - lift)]].map(([a, b]) => [a, b]), '#a8742f', sh(510, 370, 900, 470, '#ffeeb4', 0.8), sh(1410, 480, 1150, 420, '#3a2018', 0.6), lift > 0 ? sh(0, 330, 0, 300, '#ffdf8a', 0) : null);
          c.restore();
          const near = s2(lin(s.a - 0.1, s.w('have a look') - 0.35, t));
          if (gone < 1) handBild(c, 'klappe', 1010 + 60 * gone, mix(1260, 742, near) - 52 * lift + 640 * gone, 520, { pose: POSE.point, yaw: 180, roll: -4, look: WHO.you.look, l: 0.7, r: 0.35, top: 0.5, arm: [0.35, 3.6] });
        });
        if (wide > 0) form(ctx, VOLL, null, (c) => { c.fillStyle = rgba('#050818', 0.62 * wide); c.fillRect(-200, -200, 2320, 200 + 430 - open); c.fillRect(-200, 430 + open, 2320, 1000); });
        // outside it goes on: somebody walks by, a child runs the other way, a ball follows. At the end the bar is empty again, as 3.01 takes it over
        const los = s.w('miss') + 0.15;
        if (t > los && wide > 0.9) clipTo(ctx, poly(-10, 430 - open, W + 20, 2 * open), (c) => {
          for (const [wann, dauer, von, bis, h, who, takt] of [[0, 1.4, -320, 2240, 1050, WHO.captain, 1.5], [0.6, 1.0, 2200, -280, 640, WHO.girl, 2.6]]) {
            const v = lin(los + wann, los + wann + dauer, t);
            if (v > 0 && v < 1) personS(c, mix(von, bis, v), 430 + 0.13 * h, h, { t, ...who, look: flatLook('#6b3410'), flip: bis < von, ph: v * dauer * takt, amp: 1.1, l: 0, r: 0 });
          }
          const v = lin(los + 0.86, los + 1.72, t);
          if (v > 0 && v < 1) form(c, circlePts(mix(2060, -80, v), 452 - 58 * Math.abs(Math.sin(v * 8)), 30, 30), '#6b3410');
        });
        const r = prng(50);
        for (let i = 0; i < 44; i += 1) { // dust in the light that falls in
          const [a, b, d] = [r(), r(), 0.4 + 0.6 * r()];
          const fall = (((b + t * 0.035 * d) % 1) + 1) % 1;
          form(ctx, circlePts(180 + 1560 * a + 120 * (a - 0.5) * fall + 9 * Math.sin(t * 0.9 + i), 470 + 560 * fall, 1.4 + 1.8 * d, 8), rgba('#ffdc9a', 0.6 * wide * Math.sin(Math.PI * fall) * (0.6 + 0.4 * Math.sin(t * 2.2 + i * 1.7))));
        }
      } },
  ];
};
const blobAt = (outline, a, k) => { let best = [0, 0]; let near = 9; for (const [x, y] of even(outline.map(([p, q]) => [p, q]), 160)) { const d = Math.abs(Math.atan2(Math.sin(Math.atan2(y, x) - a), Math.cos(Math.atan2(y, x) - a))); if (d < near) { near = d; best = [x * k, y * k]; } } return best; };
/** Oil lamp of 1926 on the wall */
function petroleum(c, x, y, t) {
  form(c, limb([[x - 70, y - 60], [x - 30, y + 60], [x, y + 60]], [6, 6]), '#3a2018');
  form(c, (q) => blob(q, [[x - 34, y + 66], [x, y + 50], [x + 34, y + 66], [x + 26, y + 104], [x - 26, y + 104]]), '#a8702f', sh(x - 36, 0, x + 6, 0, '#ffe9ae', 0.8));
  form(c, (q) => blob(q, [[x - 13, y - 66, 1], [x + 13, y - 66, 1], [x + 16, y - 20], [x + 27, y + 18], [x + 14, y + 54, 1], [x - 14, y + 54, 1], [x - 27, y + 18], [x - 16, y - 20]]), '#ffdf9a', orb(x, y + 16, 46, '#fffbe2', 0.95));
  const f = 1 + 0.12 * Math.sin(t * 9) * Math.sin(t * 3.7);
  form(c, (q) => blob(q, [[x, y - 14 * f, 1], [x + 9, y + 24], [x, y + 40], [x - 9, y + 24]]), '#fffbe2');
}

function erdbeere(c, x, y, size, rot) {
  scaled(c, x, y, size / 100, (q) => {
    form(q, (p) => blob(p, [[0, -46], [44, -40], [46, 0], [20, 44], [0, 56], [-20, 44], [-46, 0], [-44, -40]]), '#b0405a', sh(-50, -40, 20, 10, '#ffb0a8', 0.7), sh(46, 50, 0, 10, '#4a1230', 0.6));
    for (let i = 0; i < 7; i += 1) form(q, (p) => p.ellipse(-24 + (i % 3) * 24 + (i > 2 ? 10 : 0), -18 + Math.floor(i / 3) * 24, 2.6, 4.6, 0, 0, 7), '#f0c060');
    for (const a of [-0.9, 0, 0.9]) form(q, (p) => blob(p, [[0, -44, 1], [Math.sin(a - 0.4) * 30, -54 - Math.cos(a) * 10], [Math.sin(a) * 46, -50 + Math.abs(a) * 14, 1], [Math.sin(a + 0.4) * 26, -42]]), '#5f8a42', sh(0, -66, 0, -40, '#dff09a', 0.6));
  }, rot);
}
/** Tin bucket hanging from its handle at (x, y) */
function eimer(c, x, y, size, rot) {
  scaled(c, x, y, size / 100, (q) => {
    form(q, limb([[-46, 62], [-30, 10], [0, 0], [30, 10], [46, 62]], [3, 3, 3, 3, 3]), '#4a5478');
    form(q, [[-52, 58], [52, 58], [38, 160], [-38, 160]], '#9aa6c4', sh(-54, 60, 14, 100, '#ffffff', 0.8), sh(52, 160, 10, 110, '#3a4470', 0.7));
    form(q, (p) => p.ellipse(0, 58, 52, 13, 0, 0, 7), '#3a4470', sh(-50, 0, 30, 0, '#c9d4ea', 0.7));
    for (const k of [82, 136]) form(q, limb([[-49 + (k - 58) * 0.137, k], [0, k + 9], [49 - (k - 58) * 0.137, k]], [1.8, 1.8]), '#6a769c');
  }, rot);
}
const sockel = (c, x, y, w, h) => { form(c, poly(x + 14, y + h, w, 18), rgba('#1c1a40', 0.35)); form(c, poly(x, y, w, h), '#e6d6c4', sh(x, y, x + w * 0.6, y + h, '#fffaf0', 0.8), sh(x + w, y + h, x + w * 0.55, y + h * 0.4, '#a08a98', 0.65)); form(c, poly(x - 12, y - 12, w + 24, 22), '#f3e8d8', sh(0, y - 13, 0, y + 6, '#ffffff', 0.8), sh(0, y + 11, 0, y + 2, '#a08a98', 0.5)); };
/** The upper edge of the blanket: deep 0..1 = how many films have fallen, kind 0..1 = pulled up to the chin */
const decke = (deep, kind, t) => Array.from({ length: 34 }, (_, i) => {
  const x = mix(560, 470, kind) + i * 48;
  const u = i / 33;
  return [x, mix(900, 640, deep) - 60 * kind * Math.exp(-(((u - 0.02) / 0.16) ** 2)) - (70 * Math.sin(Math.PI * Math.min(1, u * 1.7)) + 46 * Math.sin(u * 9)) * deep + 150 * u * u + 3 * Math.sin(t * 1.5 + i * 0.3)];
});
const yAuf = (line, x) => { const step = line[1][0] - line[0][0]; const at2 = clamp((x - line[0][0]) / step, 0, line.length - 1.001); const i = Math.floor(at2); return mix(line[i][1], line[i + 1][1], at2 - i); };
const slopeAuf = (line, x) => Math.atan2(yAuf(line, x + 40) - yAuf(line, x - 40), 80);
/** Films that fall like snow */
function film2(c, t, n, seed, size, fall, a, free = null) {
  const r = prng(seed);
  for (let i = 0; i < n; i += 1) {
    const [rx, ry, d, k] = [r(), r(), 0.6 + 0.4 * r(), Math.floor(r() * 8)];
    const y = ((ry * 1400 + t * fall * d) % 1400) - 160;
    const x = -60 + rx * 2040 + 40 * Math.sin(t * 0.8 + i);
    if (free && -60 + rx * 2040 > free[0] - 60 && -60 + rx * 2040 < free[1] + 60) continue;
    c.save();
    c.globalAlpha *= a;
    c.translate(x, y);
    c.rotate(0.5 * Math.sin(t * 0.9 + i * 1.7));
    c.scale(size * d * (0.75 + 0.25 * Math.cos(t * 1.3 + i)), size * d);
    c.drawImage(filmBild(k), -62, -46, 124, 92);
    c.restore();
  }
}
function rucksack(c, x, y, k, rot) {
  scaled(c, x, y, k, (q) => {
    form(q, (p) => p.roundRect(-140, -86, 150, 200, 44), '#7a4a2c', sh(-150, -60, -40, 40, '#f0b878', 0.7), sh(10, 120, -50, 40, '#2a1430', 0.7));
    form(q, (p) => p.roundRect(-150, -118, 162, 46, 23), '#4a5a86', sh(0, -122, 0, -84, '#d0dcf6', 0.7));
    form(q, (p) => p.roundRect(-126, 12, 100, 74, 18), '#8f5a34', sh(-126, 0, -40, 70, '#ffd098', 0.6));
    for (const dx of [-104, -40]) form(q, poly(dx, -80, 12, 160), '#4a2a24');
  }, rot);
}

export default (T) => [...teil1(T), ...teil2(T), ...teil3(T), ...teil4(T)];
