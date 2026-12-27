// For transitions in which a whole picture bends, tips or folds: it is drawn once per frame on a canvas of its own and laid down again in small tiles.
import { canvas, freeze, H, memo, W } from '../../../../bausatz/index.mjs';

/** The picture that `draw(ctx)` paints now, as a canvas in full size (or w × h). One canvas per name, it is used again in every frame */
export function snapshot(name, draw, w = W, h = H) {
  const [picture, c] = memo(`snapshot ${name}`, () => canvas(w, h));
  c.reset();
  draw(c);
  return freeze(picture);
}

/** Lays a picture down in tiles, each of them moved, turned and stretched. at(u, v) → where a point of the picture (0..1) lies, in the units of ctx */
export function inTiles(ctx, picture, at, columns, rows, over = 4) {
  const [w, h] = [picture.width / columns, picture.height / rows];
  const corners = Array.from({ length: rows + 1 }, (_, row) => Array.from({ length: columns + 1 }, (__, column) => at(column / columns, row / rows)));
  for (let row = 0; row < rows; row++) for (let column = 0; column < columns; column++) {
    const [a, b, c, d] = [corners[row][column], corners[row][column + 1], corners[row + 1][column], corners[row + 1][column + 1]];
    const [mx, my] = [(a[0] + b[0] + c[0] + d[0]) / 4, (a[1] + b[1] + c[1] + d[1]) / 4];
    const [sx, sy] = [Math.max(0, column * w - over), Math.max(0, row * h - over)]; // they overlap a little
    const [ex, ey] = [Math.min(picture.width, (column + 1) * w + over), Math.min(picture.height, (row + 1) * h + over)];
    ctx.save();
    ctx.transform((b[0] - a[0] + d[0] - c[0]) / 2 / w, (b[1] - a[1] + d[1] - c[1]) / 2 / w, (c[0] - a[0] + d[0] - b[0]) / 2 / h, (c[1] - a[1] + d[1] - b[1]) / 2 / h, mx, my);
    ctx.drawImage(picture, sx, sy, ex - sx, ey - sy, sx - (column + 0.5) * w, sy - (row + 0.5) * h, ex - sx, ey - sy);
    ctx.restore();
  }
}
