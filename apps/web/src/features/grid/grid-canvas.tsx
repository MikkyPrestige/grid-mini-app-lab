import { useCallback, useState } from 'react';
import { cn } from '@/utils/cn';
import { useGridStore } from './grid-store';
import { GRID, toPixels } from './layout';

export function GridCanvas() {
  const { layout, selectedId, select } = useGridStore();
  const [available, setAvailable] = useState(0);

  const measure = useCallback((node: HTMLDivElement) => {
    const observer = new ResizeObserver(() => setAvailable(node.clientWidth));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Sizes are simulated at the full Grid width, then scaled to fit the screen.
  const boxes = toPixels(layout, 'columns', GRID.maxWidth);
  const scale = Math.min(1, available / GRID.maxWidth);
  const bottom = Math.max(0, ...boxes.map((box) => box.y + box.height));

  return (
    <div className="mx-auto w-full max-w-[880px]">
      <p className="text-muted-foreground mb-3 text-sm">
        Desktop Grid, {layout.gridColumns} columns, shown at {Math.round(scale * 100)}%. An
        approximation of Universal Everything.
      </p>
      <div ref={measure} className="relative" style={{ height: bottom * scale }}>
        {boxes.map((box, index) => (
          <button
            key={box.id}
            type="button"
            aria-pressed={box.id === selectedId}
            onClick={() => select(box.id === selectedId ? null : box.id)}
            className={cn(
              'bg-surface border-border absolute flex cursor-pointer flex-col items-center justify-center rounded-lg border',
              box.id === selectedId && 'border-accent border-2',
            )}
            style={{
              left: box.x * scale,
              top: box.y * scale,
              width: box.width * scale,
              height: box.height * scale,
            }}
          >
            <span className="text-sm font-semibold">Tile {index + 1}</span>
            <span className="text-muted-foreground font-mono text-xs">
              {box.width} × {box.height}
              <span className="sr-only"> pixels</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function TileDetails() {
  const { layout, selectedId } = useGridStore();
  const index = layout.tiles.findIndex((tile) => tile.id === selectedId);
  const tile = layout.tiles[index];
  const box = toPixels(layout, 'columns', GRID.maxWidth)[index];

  if (!tile || !box) {
    return <p className="text-muted-foreground mt-2 text-sm">No tile selected.</p>;
  }

  const rows = [
    ['Steps', `${tile.width} wide, ${tile.height} high`],
    ['Tile', `${box.width} × ${box.height} px`],
    ['Mini-app area', `${box.width - 2 * GRID.inset} × ${box.height - 2 * GRID.inset} px`],
  ];

  return (
    <dl className="mt-2 text-sm">
      {rows.map(([term, value]) => (
        <div key={term} className="border-border flex justify-between gap-4 border-b py-2">
          <dt className="text-muted-foreground">{term}</dt>
          <dd className="font-mono">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
