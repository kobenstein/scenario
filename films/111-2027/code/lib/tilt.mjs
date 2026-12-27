// A flat picture that lies on the ground while the camera looks up: from straight down to the horizon.
import { canvas, H, memo, W } from '../../../../bausatz/index.mjs';

const EDGE = 100; // px that the sheet is larger than the screen on every side

/**
 * Draws a picture that was painted from exactly above as the ground of a camera that tilts up round one point.
 * picture = canvas in px of that top view · about = [x, y] the point in it that the camera looks at · x, y = where this point is on the screen
 * size = screen px per picture px at the beginning · pitch = radians, 0 = straight down, π/2 = to the horizon · sink = picture px that the ground lies below the point
 * there(away) → 0..1 = how much of the picture is there, away = picture px in front of (+, up in the picture) or behind the point
 * Returns the height of the horizon on the screen.
 */
export function tiltedGround(ctx, picture, { about, x, y, size, pitch, sink = 0, f = 1700, there = () => 1, strip = 4 }) {
  const [sin, cos] = [Math.sin(pitch), Math.cos(pitch)];
  const above = sink + f * cos; // height of the camera over the ground
  const awayAt = (row) => { // which line of the picture lies on this line of the screen
    const slope = (y - row) / (f * size);
    const toGround = cos - slope * sin;
    return toGround > 1e-3 ? { away: (above * (sin + slope * cos)) / toGround - f * sin, scale: (f * size * toGround) / above } : null;
  };
  // first on a sheet of its own, line by line without overlap: a half transparent room would otherwise show every seam
  const [sheet, c] = memo('tilted ground', () => canvas(W + 2 * EDGE, H + 2 * EDGE));
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, W + 2 * EDGE, H + 2 * EDGE);
  for (let row = -EDGE; row < H + EDGE; row += strip) {
    const [far, near] = [awayAt(row), awayAt(row + strip)];
    if (!far || !near) continue;
    const [top, bottom] = [about[1] - far.away, about[1] - near.away];
    const alpha = there((far.away + near.away) / 2);
    if (alpha <= 0 || bottom <= 0 || top >= picture.height) continue;
    const { scale } = awayAt(row + strip / 2);
    c.globalAlpha = alpha;
    c.drawImage(picture, 0, top, picture.width, bottom - top, x - about[0] * scale + EDGE, row + EDGE, picture.width * scale, strip);
  }
  ctx.drawImage(sheet, -EDGE, -EDGE);
  return y - (f * size * cos) / Math.max(sin, 1e-3);
}
