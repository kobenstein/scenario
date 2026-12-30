// Film #120, station 4: already here, and the catch (rows 4.01 to 4.27).
import { closeInto, openInto, q4, lin, mix, s2, H, W } from '../../../../bausatz/index.mjs';
import * as B from '../lib/s4_teile.mjs';

const steg = (ctx, t, s) => {
  const L = B.eckeWeit(t, s);
  B.sticker(ctx, L, (c) => B.badesteg(c, t, s), (c) => B.rheinMitStempel(c, t, s), t);
};

export default () => [
  { id: '4.01', draw: steg, out: { k: 'fn', lead: 0.5, dur: 1.35, fn: (ctx, u, before, after, t, s) => {
    if (u >= 1) after(ctx); else B.sticker(ctx, B.eckeWeit(t, s) + 2500 * q4(u), (c) => B.badesteg(c, t, s), (c) => B.rheinMitStempel(c, t, s), t);
  } } },
  { id: '4.03', draw: (ctx, t, s) => B.rheinMitStempel(ctx, t, s), fast: (s) => [[B.wann(s, 'with their') - 0.45, B.wann(s, 'clothes') + 0.4]], out: B.tauchtAb },
  { id: '4.04', draw: (ctx, t, s) => B.singapur(ctx, t, s), fast: (s) => [[B.wann(s, 'cleaned up') - 0.2, B.wann(s, 'river') + 0.6]], out: B.stufenZuStreifen },
  { id: '4.05', draw: (ctx, t, s) => B.zebrastreifen(ctx, t, s), out: B.streifenZuBrettern },
  { id: '4.06', draw: (ctx, t, s) => B.stegEnde(ctx, t, s), out: B.einesBleibt },
  { id: '4.07', draw: (ctx, t, s) => B.einBrett(ctx, t, s), out: { ...openInto([340, 171.25, 1240]), dur: 0.767 } },
  { id: '4.09', screen: B.TAFEL9, draw: (ctx, t, s) => B.holzweg(ctx, t, s), out: B.brettZuMatte },
  { id: '4.10', draw: (ctx, t, s) => B.abo(ctx, t, s), out: B.durchDieTuer },
  { id: '4.11', draw: (ctx, t, s) => B.werkstatt(ctx, t, s), out: B.nadelZuNagel },
  { id: '4.14', draw: (ctx, t, s) => B.haken14(ctx, t, s), out: B.senkelZuSpur },
  { id: '4.15', draw: (ctx, t, s) => B.schritte(ctx, t, s), fast: (s) => [[B.wann(s, 'fix what') - 0.1, B.wann(s, 'broke') + 0.1]], out: B.hochHinaus },
  { id: '4.17', draw: (ctx, t, s) => B.riesenSchritt(ctx, t, s), out: B.horizontZuStrich },
  { id: '4.18', draw: (ctx, t, s) => B.zwischenDenStrichen(ctx, t, s), fast: (s) => [[B.wann(s, 'cover') - 0.4, B.wann(s, 'the next') + 0.2]], out: B.rissWirdKreide },
  { id: '4.20', draw: (ctx, t, s) => B.warnung(ctx, t, s), out: B.kreideWirdHolz },
  { id: '4.21', draw: (ctx, t, s) => B.schachtelOffen(ctx, t, s), out: { ...openInto(B.FACH), dur: 0.767 } },
  { id: '4.23', screen: B.FACH2, draw: (ctx, t, s) => B.verbrannt(ctx, t, s) },
  { id: '4.25', draw: (ctx, t, s) => B.gussform(ctx, t, s), fast: (s) => [[B.wann(s, 'decided') - 0.7, B.wann(s, 'decided') + 0.1], [B.wann(s, 'You know'), B.wann(s, 'You know') + 1]] },
];
