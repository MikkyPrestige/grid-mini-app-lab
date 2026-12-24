import { useCallback, useState } from 'react';
import { buttonVariants } from '@/components/ui/button-variants';
import { cn } from '@/utils/cn';
import { useGridStore } from './grid-store';
import { LayoutTabs } from './layout-tabs';
import { GRID, toPixels, type Box } from './layout';
import { getPreset, PRESETS } from './presets';
import { snapSteps } from './resize';
import { CORNERS, type Corner } from './corners';
import { dropIndex, moveInList } from './move';
import { followsDrag, useDrag } from './use-drag';

export function GridCanvas() {
  const { layout, selectedId, select, setColumns, addTile, resizeTile, moveTile } = useGridStore();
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

  const resize = useDrag<{ box: Box; corner: Corner }>(({ box, corner }, dx, dy) => {
    const next = preview(box, corner, dx, dy);
    resizeTile(box.id, next.columns, next.rows);
    select(box.id);
  });
  const outline =
    resize.drag &&
    preview(resize.drag.item.box, resize.drag.item.corner, resize.drag.dx, resize.drag.dy);

  // Moving a tile reorders the list, so the other tiles make room while it is dragged.
  const targetIndex = (box: Box, dx: number, dy: number) =>
    dropIndex(layout, box.id, mode, area, {
      x: box.x + box.width / 2 + dx / scale,
      y: box.y + box.height / 2 + dy / scale,
    });
  const move = useDrag<Box>((box, dx, dy) => {
    const from = layout.tiles.findIndex((tile) => tile.id === box.id);
    moveTile(box.id, targetIndex(box, dx, dy) - from);
    select(box.id);
  });
  const moving = move.drag;
  const arranged = moving
    ? toPixels(
        moveInList(layout, moving.item.id, targetIndex(moving.item, moving.dx, moving.dy)),
        mode,
        area,
      )
    : boxes;
  const landing = moving && arranged.find((box) => box.id === moving.item.id);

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
            const dragged = moving?.item.id === box.id;
            // Tiles are rendered in their old order so the dragged element keeps the pointer.
            const at = arranged.find((item) => item.id === box.id) ?? box;
            const drag = move.handlers(box);
            return (
              <div
                key={box.id}
                className={cn(
                  'group absolute',
                  dragged
                    ? 'z-20 opacity-80'
                    : moving && 'transition-all duration-150 motion-reduce:transition-none',
                )}
                style={{
                  left: dragged ? box.x * scale + moving.dx : at.x * scale,
                  top: dragged ? box.y * scale + moving.dy : at.y * scale,
                  width: box.width * scale,
                  height: box.height * scale,
                }}
              >
                <button
                  type="button"
                  aria-pressed={selected}
                  {...drag}
                  // On touch, only a selected tile drags, so swiping the others still scrolls.
                  onPointerDown={(event) => {
                    if (event.pointerType !== 'touch' || selected) drag.onPointerDown(event);
                  }}
                  onClick={(event) => {
                    if (!followsDrag(event)) select(selected ? null : box.id);
                  }}
                  className={cn(
                    'bg-surface border-border flex size-full cursor-grab flex-col items-center justify-center rounded-lg border',
                    selected && 'border-accent touch-none border-2',
                    dragged && 'cursor-grabbing shadow-lg',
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
                    {...resize.handlers({ box, corner })}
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
          {landing && (
            <div
              data-testid="move-outline"
              className="border-accent bg-accent/10 pointer-events-none absolute rounded-lg border-2 border-dashed"
              style={{
                left: landing.x * scale,
                top: landing.y * scale,
                width: landing.width * scale,
                height: landing.height * scale,
              }}
            />
          )}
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
