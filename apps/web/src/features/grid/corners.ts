export const CORNERS = {
  nw: { x: -1, y: -1, className: 'top-0 left-0 cursor-nwse-resize' },
  ne: { x: 1, y: -1, className: 'top-0 right-0 cursor-nesw-resize' },
  sw: { x: -1, y: 1, className: 'bottom-0 left-0 cursor-nesw-resize' },
  se: { x: 1, y: 1, className: 'right-0 bottom-0 cursor-nwse-resize' },
} as const;

export type Corner = keyof typeof CORNERS;
