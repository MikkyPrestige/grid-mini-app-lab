import { create } from 'zustand';
import { parseLayout, type Layout } from './layout';
import type { PresetId } from './presets';

/** Starting layout until saved layouts (M2.7) exist. Ids double as the visible tile numbers. */
export const sampleLayout: Layout = {
  title: 'Sample layout',
  gridColumns: 2,
  tiles: [
    { id: '1', width: 1, height: 1 },
    { id: '2', width: 1, height: 2 },
    { id: '3', width: 1, height: 1 },
    { id: '4', width: 2, height: 1 },
  ],
};

interface GridState {
  layout: Layout;
  selectedId: string | null;
  presetId: PresetId;
  setPreset(id: PresetId): void;
  select(id: string | null): void;
  setColumns(columns: number): void;
  addTile(): void;
  removeTile(id: string): void;
  resizeTile(id: string, width: number, height: number): void;
  moveTile(id: string, by: -1 | 1): void;
}

export const useGridStore = create<GridState>()((set) => {
  // Every edit passes through parseLayout, which enforces the size limits.
  const edit = (change: (layout: Layout) => Layout) =>
    set(({ layout }) => ({ layout: parseLayout(change(layout)) ?? layout }));

  return {
    layout: sampleLayout,
    selectedId: null,
    presetId: 'desktop',
    setPreset: (presetId) => set({ presetId }),
    select: (selectedId) => set({ selectedId }),
    setColumns: (gridColumns) => edit((layout) => ({ ...layout, gridColumns })),
    addTile: () => {
      set(({ layout, selectedId }) => {
        const id = String(Math.max(0, ...layout.tiles.map((tile) => Number(tile.id) || 0)) + 1);
        const next = parseLayout({
          ...layout,
          tiles: [...layout.tiles, { id, width: 1, height: 1 }],
        });
        return next ? { layout: next, selectedId: id } : { layout, selectedId };
      });
    },
    removeTile: (id) => {
      edit((layout) => ({ ...layout, tiles: layout.tiles.filter((tile) => tile.id !== id) }));
      set({ selectedId: null });
    },
    resizeTile: (id, width, height) =>
      edit((layout) => ({
        ...layout,
        tiles: layout.tiles.map((tile) => (tile.id === id ? { id, width, height } : tile)),
      })),
    moveTile: (id, by) =>
      edit((layout) => {
        const tiles = [...layout.tiles];
        const from = tiles.findIndex((tile) => tile.id === id);
        const [tile] = from < 0 ? [] : tiles.splice(from, 1);
        if (!tile) return layout;
        tiles.splice(Math.max(0, from + by), 0, tile);
        return { ...layout, tiles };
      }),
  };
});
