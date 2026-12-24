// Modell-Sperre für Render-Skripte: Der Endrender startet nur mit Nachweis (siehe tools/modell_sperre.py).
//   import { modellSperre } from '../tools/modell_sperre.mjs';
//   modellSperre(einstiegsdatei, { vorschau: massstab < 1 || argumente.includes('--vorschau') });
// Verkleinerte Vorschauen und alles, was ausdrücklich als --vorschau läuft, bleiben frei.
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function modellSperre(einstieg, { vorschau = false } = {}) {
  if (vorschau) return;
  const datei = path.resolve(einstieg), [ordner, film] = path.relative(ROOT, datei).split(path.sep);
  if (ordner !== 'films') return;                                                  // Tests und Stilproben außerhalb von films/
  const lauf = spawnSync('python3', ['tools/modell_sperre.py', '--film', `films/${film}`, '--schritt', 'render', '--einstieg', path.relative(ROOT, datei)], { cwd: ROOT, stdio: 'inherit' });
  if (lauf.status !== 0) process.exit(lauf.status ?? 2);
}
