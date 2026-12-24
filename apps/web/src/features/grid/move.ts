import { toPixels, type Layout, type LayoutMode } from './layout';

export function moveInList(layout: Layout, id: string, index: number): Layout {
  const tiles = [...layout.tiles];
  const from = tiles.findIndex((tile) => tile.id === id);
  if (from < 0) return layout;
  const [tile] = tiles.splice(from, 1);
  tiles.splice(Math.max(0, index), 0, tile!);
  return { ...layout, tiles };
}

/** The list position that puts the dragged tile's centre nearest to the pointer's target. */
export function dropIndex(
  layout: Layout,
  id: string,
  mode: LayoutMode,
  area: number,
  target: { x: number; y: number },
): number {
  let best = layout.tiles.findIndex((tile) => tile.id === id);
  let bestDistance = Infinity;
  // The current position is tried first, so it wins ties and tiles do not flicker.
  for (const index of [best, ...layout.tiles.keys()]) {
    const box = toPixels(moveInList(layout, id, index), mode, area).find((item) => item.id === id);
    if (!box) continue;
    const distance = Math.hypot(
      box.x + box.width / 2 - target.x,
      box.y + box.height / 2 - target.y,
    );
    if (distance < bestDistance) [best, bestDistance] = [index, distance];
  }
  return best;
}
