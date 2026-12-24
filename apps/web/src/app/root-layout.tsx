import { PROJECT_NAME } from '@grid-lab/shared';
import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router';

const sections = [
  ['/', 'Workspace'],
  ['/samples', 'Samples'],
  ['/guide', 'Guide'],
] as const;

export function RootLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <ScrollRestoration />
      <a href="#main" className="sr-only focus:not-sr-only focus:p-3">
        Skip to content
      </a>
      <header className="border-border bg-surface flex flex-wrap items-center gap-x-8 border-b px-4">
        <Link to="/" className="flex items-center gap-2 py-3 font-semibold">
          <span aria-hidden="true" className="bg-accent size-3" />
          {PROJECT_NAME}
        </Link>
        <nav aria-label="Main" className="flex gap-5 text-sm">
          {sections.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end
              className="text-muted-foreground aria-[current=page]:border-accent aria-[current=page]:text-foreground border-b-2 border-transparent py-3"
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main id="main" tabIndex={-1} className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <footer className="border-border text-muted-foreground bg-surface border-t px-4 py-2 text-xs">
        Built for the{' '}
        <a
          href="https://lukso.network"
          target="_blank"
          rel="noreferrer"
          className="text-primary font-semibold underline"
        >
          LUKSO
        </a>{' '}
        ecosystem. Independent community tool.
      </footer>
    </div>
  );
}
