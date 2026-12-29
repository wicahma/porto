import type { GridLayout, GridMetrics, Ndc, Point } from "./lego-types";

/**
 * The brick field spans the content column exactly (`brickSizePx` is fixed, so
 * the column width snaps to the nearest whole cell) and covers the container
 * height plus one cell of margin per side.
 */
export function computeGrid(
  layout: GridLayout,
  brickSizePx: number,
  pixelsPerWorld: number,
): GridMetrics {
  const { widthPx, heightPx, contentWidthPx, centerOffsetPx } = layout;
  if (widthPx <= 0 || heightPx <= 0 || brickSizePx <= 0 || pixelsPerWorld <= 0) {
    return { cols: 0, rows: 0, cellWorld: 0, count: 0, offsetX: 0 };
  }
  const gridWidthPx = contentWidthPx > 0 ? contentWidthPx : widthPx;
  const cols = Math.max(2, Math.round(gridWidthPx / brickSizePx));
  const rows = Math.max(2, Math.ceil(heightPx / brickSizePx) + 2);
  const cellWorld = brickSizePx / pixelsPerWorld;
  return {
    cols,
    rows,
    cellWorld,
    count: cols * rows,
    offsetX: centerOffsetPx / pixelsPerWorld,
  };
}

/** Writes container-relative NDC into `out`; false when the cursor is outside. */
export function pointerToNdc(
  out: Ndc,
  rect: DOMRect,
  clientX: number,
  clientY: number,
): boolean {
  if (rect.width === 0 || rect.height === 0) return false;
  const inside =
    clientX >= rect.left &&
    clientX <= rect.right &&
    clientY >= rect.top &&
    clientY <= rect.bottom;
  if (!inside) return false;
  out.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  out.y = -(((clientY - rect.top) / rect.height) * 2 - 1);
  return true;
}

/**
 * Writes the centre of the brick nearest to a world position into `out` and
 * clamps to the grid, so the hover always sits on a brick instead of between
 * four of them.
 */
export function snapToCell(
  out: Point,
  metrics: GridMetrics,
  x: number,
  y: number,
): void {
  const { cols, rows, cellWorld, offsetX } = metrics;
  if (cols <= 0 || rows <= 0 || cellWorld <= 0) {
    out.x = x;
    out.y = y;
    return;
  }
  const col = Math.min(
    cols - 1,
    Math.max(0, Math.round((x - offsetX) / cellWorld + (cols - 1) * 0.5)),
  );
  const row = Math.min(
    rows - 1,
    Math.max(0, Math.round((rows - 1) * 0.5 - y / cellWorld)),
  );
  out.x = offsetX + (col - (cols - 1) * 0.5) * cellWorld;
  out.y = ((rows - 1) * 0.5 - row) * cellWorld;
}

export function quantize(value: number, steps: number): number {
  return Math.round(value * steps) / steps;
}
