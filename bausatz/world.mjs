// The world as dots, for maps of light, people and cables
import fs from 'node:fs';
import { memo } from './light.mjs';

const MAP = JSON.parse(fs.readFileSync(new URL('./data/world.json', import.meta.url), 'utf8'));

/** Every land dot of the grid as { lon, lat }. Project it yourself, for example x = (lon + 180) * 5 */
export const worldDots = () => memo('world dots', () => MAP.rows.flatMap((row, down) => {
  const lat = MAP.north - MAP.step * (down + 0.5);
  const bits = [...row].flatMap((digit) => [...parseInt(digit, 16).toString(2).padStart(4, '0')]);
  return bits.flatMap((bit, across) => (bit === '1' ? [{ lon: MAP.west + MAP.step * (across + 0.5), lat }] : []));
}));

/** 34 large cities as [lon, lat], from Los Angeles to Wellington */
export const CITIES = MAP.cities;
