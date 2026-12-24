import { GRID, type LayoutMode } from './layout';

/** `area` is the Grid's width at that viewport; see docs/simulator/grid-reference.md. */
export const PRESETS = [
  { id: 'phone-small', label: 'Small phone, 360', mode: 'stacked', area: 328 },
  { id: 'phone', label: 'Phone, 412', mode: 'stacked', area: 380 },
  { id: 'tablet', label: 'Tablet, 968', mode: 'stacked', area: GRID.maxWidth },
  { id: 'desktop', label: 'Desktop', mode: 'columns', area: GRID.maxWidth },
] as const satisfies readonly { id: string; label: string; mode: LayoutMode; area: number }[];

export type PresetId = (typeof PRESETS)[number]['id'];

export const getPreset = (id: PresetId) => PRESETS.find((preset) => preset.id === id) ?? PRESETS[3];
