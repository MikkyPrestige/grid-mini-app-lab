import { create } from 'zustand';
import { parseLayout, type Layout } from './layout';
import { libraryStore, MAX_LAYOUTS, sampleLayout, type Library, type SavedLayout } from './library';
import type { PresetId } from './presets';

/** The active layout of a library, falling back to the first one. */
export function fromLibrary({ layouts, activeId }: Library) {
  const active = layouts.find((saved) => saved.id === activeId) ?? layouts[0];
  return {
    layouts,
    activeId: active?.id ?? '1',
    layout: active?.layout ?? sampleLayout,
    selectedId: null,
  };
}

interface GridState {
  layouts: SavedLayout[];
  activeId: string;
  openLayout(id: string): void;
  createLayout(): void;
  renameLayout(title: string): void;
  deleteLayout(): void;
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
  const write = ({ layouts, activeId }: GridState, layout: Layout) => ({
    layout,
    layouts: layouts.map((saved) => (saved.id === activeId ? { id: activeId, layout } : saved)),
  });
  const edit = (change: (layout: Layout) => Layout) =>
    set((state) => write(state, parseLayout(change(state.layout)) ?? state.layout));

  return {
    ...fromLibrary(libraryStore.getState().data),
    openLayout: (id) => set(({ layouts }) => fromLibrary({ layouts, activeId: id })),
    createLayout: () =>
      set(({ layouts }) => {
        if (layouts.length >= MAX_LAYOUTS) return {};
        const id = String(Math.max(0, ...layouts.map((saved) => Number(saved.id) || 0)) + 1);
        const layout = { title: `Layout ${id}`, gridColumns: 2, tiles: [] };
        return fromLibrary({ layouts: [...layouts, { id, layout }], activeId: id });
      }),
    renameLayout: (title) => {
      const trimmed = title.trim().slice(0, 100);
      if (trimmed) edit((layout) => ({ ...layout, title: trimmed }));
    },
    // There is always at least one layout.
    deleteLayout: () =>
      set(({ layouts, activeId }) => {
        if (layouts.length < 2) return {};
        const index = layouts.findIndex((saved) => saved.id === activeId);
        const rest = layouts.filter((saved) => saved.id !== activeId);
        const next = rest[Math.max(0, index - 1)];
        return fromLibrary({ layouts: rest, activeId: next?.id ?? '' });
      }),
    presetId: 'desktop',
    setPreset: (presetId) => set({ presetId }),
    select: (selectedId) => set({ selectedId }),
    setColumns: (gridColumns) => edit((layout) => ({ ...layout, gridColumns })),
    addTile: () =>
      set((state) => {
        const { tiles } = state.layout;
        const id = String(Math.max(0, ...tiles.map((tile) => Number(tile.id) || 0)) + 1);
        const next = parseLayout({
          ...state.layout,
          tiles: [...tiles, { id, width: 1, height: 1 }],
        });
        return next ? { ...write(state, next), selectedId: id } : {};
      }),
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

// Every change to the library is saved as it happens.
useGridStore.subscribe((state, previous) => {
  if (state.layouts === previous.layouts && state.activeId === previous.activeId) return;
  libraryStore.getState().setData({ layouts: state.layouts, activeId: state.activeId });
});
