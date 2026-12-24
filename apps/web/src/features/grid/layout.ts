import { z } from 'zod';

/** Values come from docs/simulator/grid-reference.md. */
export const GRID = {
  maxWidth: 880,
  gap: 16,
  inset: 12,
  maxHeight: 6,
  stepRatio: { stacked: 0.56, columns: 0.75 },
} as const;

export type LayoutMode = keyof typeof GRID.stepRatio;

const tileSchema = z.object({ id: z.string().min(1), width: z.int(), height: z.int() });

const layoutSchema = z.object({
  title: z.string().max(100),
  gridColumns: z.int(),
  tiles: z.array(tileSchema).max(50),
});

export type Tile = z.infer<typeof tileSchema>;
export type Layout = z.infer<typeof layoutSchema>;

export interface Box {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/** Rejects wrong shapes (null); pulls out-of-range sizes back in and drops repeated ids. */
export function parseLayout(input: unknown): Layout | null {
  const result = layoutSchema.safeParse(input);
  if (!result.success) return null;

  const gridColumns = clamp(result.data.gridColumns, 2, 4);
  const seen = new Set<string>();
  const tiles = result.data.tiles
    .filter((tile) => !seen.has(tile.id) && seen.add(tile.id))
    .map((tile) => ({
      id: tile.id,
      width: clamp(tile.width, 1, gridColumns),
      height: clamp(tile.height, 1, GRID.maxHeight),
    }));

  return { title: result.data.title, gridColumns, tiles };
}

/** Places tiles in list order, each in the first free space from the top left. In grid cells. */
export function placeTiles({ gridColumns, tiles }: Layout, mode: LayoutMode): Box[] {
  const columns = mode === 'stacked' ? 1 : gridColumns;
  const taken = new Set<string>();

  return tiles.map(({ id, width: wanted, height }) => {
    const width = Math.min(wanted, columns);
    const cells = (x: number, y: number) =>
      Array.from(
        { length: width * height },
        (_, i) => `${x + (i % width)},${y + Math.floor(i / width)}`,
      );

    for (let y = 0; ; y++) {
      for (let x = 0; x + width <= columns; x++) {
        const area = cells(x, y);
        if (area.some((cell) => taken.has(cell))) continue;
        area.forEach((cell) => taken.add(cell));
        return { id, x, y, width, height };
      }
    }
  });
}

/** Converts cell placements to CSS pixels for a grid area of the given width. */
export function toPixels(layout: Layout, mode: LayoutMode, areaWidth: number): Box[] {
  const columns = mode === 'stacked' ? 1 : layout.gridColumns;
  const width = Math.min(areaWidth, GRID.maxWidth);
  const cell = Math.max(0, Math.floor((width - GRID.gap * (columns - 1)) / columns));
  const step = Math.round(cell * GRID.stepRatio[mode]);
  const span = (count: number, size: number) => count * size + (count - 1) * GRID.gap;

  return placeTiles(layout, mode).map((box) => ({
    id: box.id,
    x: box.x * (cell + GRID.gap),
    y: box.y * (step + GRID.gap),
    width: span(box.width, cell),
    height: span(box.height, step),
  }));
}
