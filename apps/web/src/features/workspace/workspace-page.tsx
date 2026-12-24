export function WorkspacePage() {
  return (
    <>
      <h1 className="sr-only">Workspace</h1>
      <div className="flex flex-1 flex-col lg:flex-row">
        <section aria-label="Grid" className="grid min-h-80 flex-1 place-content-center p-6">
          <p className="border-border text-muted-foreground max-w-xs border border-dashed p-8 text-center">
            The Grid is empty. Adding tiles is not available yet.
          </p>
        </section>
        <aside
          aria-labelledby="tile-heading"
          className="border-border bg-surface border-t p-4 lg:w-72 lg:border-t-0 lg:border-l"
        >
          <h2 id="tile-heading" className="font-semibold">
            Selected tile
          </h2>
          <p className="text-muted-foreground mt-2 text-sm">No tile selected.</p>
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
