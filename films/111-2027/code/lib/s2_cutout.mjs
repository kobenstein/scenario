// A whole picture cut out along one outline: what lies inside a year ring, what is seen through a round door.
// Painted straight through the outline, every single shape would be cut out twice. That takes three times as long, and at the edge the layers shimmer through as a bright hairline.
import { canvas, memo } from '../../../../bausatz/index.mjs';

/** draw(page) paints the picture on a page of its own, in the same place and size as on ctx. Then the page is put down in one stroke, inside path(ctx). Not to be used inside another cutOut */
export function cutOut(ctx, path, draw) {
  const { width, height } = ctx.canvas;
  const [page, on] = memo(`page for a cut-out ${width} ${height}`, () => canvas(width, height));
  on.reset();
  on.setTransform(ctx.getTransform());
  draw(on);
  ctx.save();
  ctx.beginPath();
  path(ctx);
  ctx.clip();
  ctx.resetTransform();
  ctx.drawImage(page, 0, 0);
  ctx.restore();
}
