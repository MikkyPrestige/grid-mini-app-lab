import { PROJECT_NAME } from '@grid-lab/shared';
import { Link, Outlet } from 'react-router';

export function RootLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:p-3">
        Skip to content
      </a>
      <header className="border-border border-b px-4 py-3">
        <Link to="/" className="font-semibold">
          {PROJECT_NAME}
        </Link>
      </header>
      <main id="main" tabIndex={-1} className="flex-1 px-4 py-8">
        <Outlet />
      </main>
      <footer className="border-border text-muted-foreground border-t px-4 py-3 text-sm">
        Independent community project. Not affiliated with or endorsed by LUKSO.
      </footer>
    </div>
  );
}
