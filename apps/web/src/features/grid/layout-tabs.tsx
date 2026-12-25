import { useState } from 'react';
import { useStore } from 'zustand';
import { buttonVariants } from '@/components/ui/button-variants';
import { useGridStore } from './grid-store';
import { libraryStore, MAX_LAYOUTS } from './library';

const button = buttonVariants({ variant: 'outline' });

const notices = {
  invalid: 'Your saved layouts could not be read. Your next change will replace them.',
  newer: 'Your layouts were saved by a newer version of the Lab. Changes are not being saved.',
  unavailable: 'This browser is blocking storage. Changes will be lost on reload.',
};

export function LayoutTabs() {
  const { layouts, activeId, layout, openLayout, createLayout, renameLayout, deleteLayout } =
    useGridStore();
  const { status, saveFailed, reset } = useStore(libraryStore);
  const [action, setAction] = useState<'rename' | 'delete' | null>(null);
  // Which button takes focus back when a rename or delete form closes.
  const [returnTo, setReturnTo] = useState<'rename' | 'delete' | null>(null);
  const close = (to: 'rename' | 'delete' | null) => {
    setAction(null);
    setReturnTo(to);
  };

  const notice =
    status === 'invalid' || status === 'newer' || status === 'unavailable'
      ? notices[status]
      : saveFailed && 'Your last change could not be saved.';

  return (
    <div className="mb-3 text-sm">
      <nav aria-label="Saved layouts" className="border-border flex flex-wrap gap-x-4 border-b">
        {layouts.map((saved) => (
          <button
            key={saved.id}
            type="button"
            aria-current={saved.id === activeId ? 'page' : undefined}
            onClick={() => {
              close(null);
              openLayout(saved.id);
            }}
            className="text-muted-foreground aria-[current=page]:border-accent aria-[current=page]:text-foreground max-w-48 cursor-pointer truncate border-b-2 border-transparent py-2 font-semibold"
          >
            {saved.layout.title}
          </button>
        ))}
        <button
          type="button"
          className="text-primary cursor-pointer py-2"
          disabled={layouts.length >= MAX_LAYOUTS}
          onClick={() => {
            close(null);
            createLayout();
          }}
        >
          New layout
        </button>
      </nav>

      <div className="mt-2 flex flex-wrap items-center gap-2">
        {action === null && (
          <>
            <button
              type="button"
              className={button}
              autoFocus={returnTo === 'rename'}
              onClick={() => setAction('rename')}
            >
              Rename
            </button>
            <button
              type="button"
              className={button}
              disabled={layouts.length < 2}
              autoFocus={returnTo === 'delete'}
              onClick={() => setAction('delete')}
            >
              Delete
            </button>
          </>
        )}
        {action === 'rename' && (
          <form
            className="flex flex-wrap items-center gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              renameLayout(String(new FormData(event.currentTarget).get('title')));
              close('rename');
            }}
          >
            <input
              name="title"
              aria-label="Layout name"
              defaultValue={layout.title}
              maxLength={100}
              required
              autoFocus
              className="bg-surface border-border h-9 rounded-md border px-2"
            />
            <button type="submit" className={button}>
              Save name
            </button>
            <button type="button" className={button} onClick={() => close('rename')}>
              Cancel
            </button>
          </form>
        )}
        {action === 'delete' && (
          <>
            <span>Delete “{layout.title}”? This cannot be undone.</span>
            <button
              type="button"
              className={button}
              onClick={() => {
                deleteLayout();
                close('rename');
              }}
            >
              Delete layout
            </button>
            <button type="button" className={button} autoFocus onClick={() => close('delete')}>
              Cancel
            </button>
          </>
        )}
      </div>

      {notice && (
        <p role="status" className="border-accent mt-2 border-l-4 pl-3">
          {notice}{' '}
          {status === 'newer' && (
            <button
              type="button"
              className="underline"
              onClick={() => {
                reset();
                // Keep the work on screen: save it in place of the discarded data.
                const { layouts, activeId } = useGridStore.getState();
                libraryStore.getState().setData({ layouts, activeId });
              }}
            >
              Reset saved layouts
            </button>
          )}
        </p>
      )}
    </div>
  );
}
