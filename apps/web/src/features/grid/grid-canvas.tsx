import { useCallback, useState } from 'react';
import { buttonVariants } from '@/components/ui/button-variants';
import { cn } from '@/utils/cn';
import { useGridStore } from './grid-store';
import { LayoutTabs } from './layout-tabs';
import { GRID, toPixels, type Box } from './layout';
import { getPreset, PRESETS } from './presets';
import { snapSteps } from './resize';
import { CORNERS, useCornerResize, type Corner } from './use-corner-resize';

export function GridCanvas() {
  const { layout, selectedId, select, setColumns, addTile, resizeTile } = useGridStore();
  const { presetId, setPreset } = useGridStore();
  const { mode, area } = getPreset(presetId);
  const stacked = mode === 'stacked';
  const [available, setAvailable] = useState(0);

  const measure = useCallback((node: HTMLDivElement) => {
    const observer = new ResizeObserver(() => setAvailable(node.clientWidth));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Sizes are simulated at the full Grid width, then scaled to fit the screen.
  const boxes = toPixels(layout, mode, area);
  const scale = Math.min(1, available / area);
  const bottom = Math.max(0, ...boxes.map((box) => box.y + box.height));

  const columns = stacked ? 1 : layout.gridColumns;
  const cell = Math.floor((area - GRID.gap * (columns - 1)) / columns);
  const step = Math.round(cell * GRID.stepRatio[mode]);

  /** The free-form outline for a drag, and the size it will snap to. */
  function preview(box: Box, corner: Corner, dx: number, dy: number) {
    const sign = CORNERS[corner];
    const saved = layout.tiles.find((tile) => tile.id === box.id);
    const width = stacked
      ? box.width
      : Math.min(area, Math.max(80, box.width + (sign.x * dx) / scale));
    const height = Math.max(80, box.height + (sign.y * dy) / scale);
    return {
      // The opposite corner stays put while dragging.
      left: sign.x > 0 ? box.x : box.x + box.width - width,
      top: sign.y > 0 ? box.y : box.y + box.height - height,
      width,
      height,
      // Stacked tiles are always full width, so dragging keeps the saved width.
      columns: stacked && saved ? saved.width : snapSteps(width, cell, columns),
      rows: snapSteps(height, step, GRID.maxHeight),
    };
  }

  const { drag, handlers } = useCornerResize((box, corner, dx, dy) => {
    const next = preview(box, corner, dx, dy);
    resizeTile(box.id, next.columns, next.rows);
    select(box.id);
  });
  const outline = drag && preview(drag.box, drag.corner, drag.dx, drag.dy);

  return (
    <div className="mx-auto w-full max-w-[880px]">
      <LayoutTabs />
      <fieldset className="mb-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <legend className="sr-only">Viewport</legend>
        {PRESETS.map((preset) => (
          <label key={preset.id} className="flex items-center gap-1.5">
            <input
              type="radio"
              name="viewport"
              className="accent-primary"
              checked={preset.id === presetId}
              onChange={() => setPreset(preset.id)}
            />
            {preset.label}
          </label>
        ))}
      </fieldset>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-sm">
        <label className="flex items-center gap-2">
          Columns
          <select
            value={layout.gridColumns}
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
        {stacked ? 'Stacked tiles' : `${columns} columns`}, {area} px Grid shown at{' '}
        {Math.round(scale * 100)}%. An approximation of Universal Everything.
      </p>
      <div ref={measure}>
        <div className="relative mx-auto" style={{ width: area * scale, height: bottom * scale }}>
          {boxes.map((box) => {
            const selected = box.id === selectedId;
            return (
              <div
                key={box.id}
                className="group absolute"
                style={{
                  left: box.x * scale,
                  top: box.y * scale,
                  width: box.width * scale,
                  height: box.height * scale,
                }}
              >
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => select(selected ? null : box.id)}
                  className={cn(
                    'bg-surface border-border flex size-full cursor-pointer flex-col items-center justify-center rounded-lg border',
                    selected && 'border-accent border-2',
                  )}
                >
                  <span className="text-sm font-semibold">Tile {box.id}</span>
                  <span className="text-muted-foreground font-mono text-xs">
                    {box.width} × {box.height}
                    <span className="sr-only"> pixels</span>
                  </span>
                </button>
                {(Object.keys(CORNERS) as Corner[]).map((corner) => (
                  <div
                    key={corner}
                    aria-hidden="true"
                    data-testid={`resize-${corner}-${box.id}`}
                    {...handlers(box, corner)}
                    // 32 px grab area around a smaller visible square.
                    className={cn(
                      'absolute flex size-8 touch-none p-1.5',
                      CORNERS[corner].className,
                      !selected &&
                        'pointer-events-none opacity-0 group-hover:pointer-events-auto group-hover:opacity-100',
                    )}
                  >
                    <span className="bg-accent size-full rounded-sm" />
                  </div>
                ))}
              </div>
            );
          })}
          {outline && (
            <div
              data-testid="resize-outline"
              className="border-accent bg-accent/10 pointer-events-none absolute z-10 flex items-center justify-center rounded-lg border-2 border-dashed"
              style={{
                left: outline.left * scale,
                top: outline.top * scale,
                width: outline.width * scale,
                height: outline.height * scale,
              }}
            >
              <span className="bg-surface rounded px-2 py-1 font-mono text-xs">
                {stacked ? `${outline.rows} high` : `${outline.columns} × ${outline.rows}`}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
