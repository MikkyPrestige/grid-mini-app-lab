import { create } from 'zustand';
import type { Layout } from './layout';

/** Placeholder tiles until editing (M2.5) and saved layouts (M2.7) exist. */
const sample: Layout = {
  title: 'Sample layout',
  gridColumns: 2,
  tiles: [
    { id: 'a', width: 1, height: 1 },
    { id: 'b', width: 1, height: 2 },
    { id: 'c', width: 1, height: 1 },
    { id: 'd', width: 2, height: 1 },
  ],
};

interface GridState {
  layout: Layout;
  selectedId: string | null;
  select(id: string | null): void;
}

export const useGridStore = create<GridState>()((set) => ({
  layout: sample,
  selectedId: null,
  select: (selectedId) => set({ selectedId }),
}));
