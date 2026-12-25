import { buttonVariants } from '@/components/ui/button-variants';
import { useGridStore } from './grid-store';
import { GRID, toPixels } from './layout';
import { getPreset } from './presets';

const button = buttonVariants({ variant: 'outline' });

export function TilePanel() {
  const { layout, selectedId, presetId, resizeTile, moveTile, removeTile } = useGridStore();
  const { mode, area } = getPreset(presetId);
  const index = layout.tiles.findIndex((tile) => tile.id === selectedId);
  const tile = layout.tiles[index];
  const box = toPixels(layout, mode, area)[index];

  if (!tile || !box) {
    return <p className="text-muted-foreground mt-2 text-sm">No tile selected.</p>;
  }

  const sizes = [
    { name: 'Width', key: 'width', max: layout.gridColumns },
    { name: 'Height', key: 'height', max: GRID.maxHeight },
  ] as const;

  return (
    <div className="mt-2 flex flex-col gap-3 text-sm">
      <p className="font-semibold">Tile {tile.id}</p>
      {sizes.map(({ name, key, max }) => (
        <div key={key} role="group" aria-label={name} className="flex items-center gap-2">
          <span className="flex-1">{name}</span>
          {([-1, 1] as const).map((by) => (
            <button
              key={by}
              type="button"
              className={`${button} ${by < 0 ? 'order-1' : 'order-3'}`}
              aria-label={`${by < 0 ? 'Decrease' : 'Increase'} ${key}`}
              aria-disabled={by < 0 ? tile[key] <= 1 : tile[key] >= max}
              onClick={() => {
                const next = { ...tile, [key]: tile[key] + by };
                resizeTile(tile.id, next.width, next.height);
              }}
            >
              {by < 0 ? '−' : '+'}
            </button>
          ))}
          <output className="order-2 w-6 text-center font-mono">{tile[key]}</output>
        </div>
      ))}
      {mode === 'stacked' && (
        <p className="text-muted-foreground">Width and columns apply to the desktop viewport.</p>
      )}
      <dl aria-live="polite">
        {[
          ['Tile', `${box.width} × ${box.height} px`],
          ['Mini-app area', `${box.width - 2 * GRID.inset} × ${box.height - 2 * GRID.inset} px`],
        ].map(([term, value]) => (
          <div key={term} className="border-border flex justify-between gap-4 border-b py-2">
            <dt className="text-muted-foreground">{term}</dt>
            <dd className="font-mono">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex gap-2">
        <button
          type="button"
          className={`${button} flex-1`}
          aria-disabled={index === 0}
          onClick={() => moveTile(tile.id, -1)}
        >
          Move earlier
        </button>
        <button
          type="button"
          className={`${button} flex-1`}
          aria-disabled={index === layout.tiles.length - 1}
          onClick={() => moveTile(tile.id, 1)}
        >
          Move later
        </button>
      </div>
      <button
        type="button"
        className={button}
        onClick={() => {
          removeTile(tile.id);
          document.getElementById('add-tile')?.focus();
        }}
      >
        Remove tile
      </button>
    </div>
  );
}
