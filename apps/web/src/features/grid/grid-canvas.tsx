import { useCallback, useRef, useState, type PointerEvent } from 'react';
import { buttonVariants } from '@/components/ui/button-variants';
import { cn } from '@/utils/cn';
import { useGridStore } from './grid-store';
import { GRID, toPixels } from './layout';

export function GridCanvas() {
  const { layout, selectedId, select, setColumns, addTile, resizeTile } = useGridStore();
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

  const selected = boxes.find((box) => box.id === selectedId);
  const columns = layout.gridColumns;
  const cell = (GRID.maxWidth - GRID.gap * (columns - 1)) / columns;
  const step = Math.round(Math.floor(cell) * GRID.stepRatio.columns);

  // Corner dragging; the panel's size buttons are the keyboard equivalent. Sizes are measured from
  // where the drag began, because a widened tile can move to another row while being dragged.
  const start = useRef({ x: 0, y: 0, width: 0, height: 0 });

  function beginDrag(event: PointerEvent<HTMLDivElement>) {
    if (!selected) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const { width, height } = selected;
    start.current = { x: event.clientX, y: event.clientY, width, height };
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    if (!selected || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const direction = event.currentTarget.dataset.side === 'left' ? -1 : 1;
    const width = start.current.width + (direction * (event.clientX - start.current.x)) / scale;
    const height = start.current.height + (event.clientY - start.current.y) / scale;
    resizeTile(
      selected.id,
      Math.round((width + GRID.gap) / (cell + GRID.gap)),
      Math.round((height + GRID.gap) / (step + GRID.gap)),
    );
  }

  return (
    <div className="mx-auto w-full max-w-[880px]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-sm">
        <label className="flex items-center gap-2">
          Columns
          <select
            value={columns}
            onChange={(event) => setColumns(Number(event.target.value))}
            className="bg-surface border-border h-9 rounded-md border px-2"
          >
            {[2, 3, 4].map((count) => (
              <option key={count}>{count}</option>
            ))}
          </select>
        </label>
        <button
          id="add-tile"
          type="button"
          className={buttonVariants()}
          disabled={layout.tiles.length >= 50}
          onClick={addTile}
        >
          Add tile
        </button>
      </div>
      <p className="text-muted-foreground mb-3 text-sm">
        Desktop Grid, {layout.gridColumns} columns, shown at {Math.round(scale * 100)}%. An
        approximation of Universal Everything.
      </p>
      <div ref={measure} className="relative" style={{ height: bottom * scale }}>
        {boxes.map((box) => (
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
            <span className="text-sm font-semibold">Tile {box.id}</span>
            <span className="text-muted-foreground font-mono text-xs">
              {box.width} × {box.height}
              <span className="sr-only"> pixels</span>
            </span>
          </button>
        ))}
        {selected &&
          (['left', 'right'] as const).map((side) => (
            <div
              key={side}
              aria-hidden="true"
              data-testid={`resize-${side}`}
              onPointerDown={beginDrag}
              data-side={side}
              onPointerMove={drag}
              className={cn(
                'bg-accent absolute size-5 touch-none rounded-sm',
                side === 'left' ? 'cursor-nesw-resize' : 'cursor-nwse-resize',
              )}
              style={{
                left:
                  (selected.x + (side === 'right' ? selected.width : 0)) * scale -
                  (side === 'right' ? 20 : 0),
                top: (selected.y + selected.height) * scale - 20,
              }}
            />
          ))}
      </div>
    </div>
  );
}
