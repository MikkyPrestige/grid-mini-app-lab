import { GridCanvas } from '../grid/grid-canvas';
import { TilePanel } from '../grid/tile-panel';

export function WorkspacePage() {
  return (
    <>
      <h1 className="sr-only">Workspace</h1>
      <div className="flex flex-1 flex-col lg:flex-row">
        <section aria-label="Grid" className="min-w-0 flex-1 p-4 lg:p-6">
          <GridCanvas />
        </section>
        <aside
          aria-labelledby="tile-heading"
          className="border-border bg-surface border-t p-4 lg:w-72 lg:border-t-0 lg:border-l"
        >
          <h2 id="tile-heading" className="font-semibold">
            Selected tile
          </h2>
          <TilePanel />
        </aside>
      </div>
      <Panel title="Events" text="No provider events. The mock provider is not available yet." />
      <Panel title="Diagnostics" text="No findings. Diagnostics are not available yet." />
    </>
  );
}

function Panel({ title, text }: { title: string; text: string }) {
  return (
    <details className="border-border bg-surface border-t px-4">
      <summary className="cursor-pointer py-2 text-sm font-semibold">{title}</summary>
      <p className="text-muted-foreground pb-3 text-sm">{text}</p>
    </details>
  );
}
