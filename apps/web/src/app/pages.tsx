import { Link } from 'react-router';
import { buttonVariants } from '@/components/ui/button-variants';

export function HomePage() {
  return (
    <>
      <h1 className="text-2xl font-semibold">Workspace</h1>
      <p className="text-muted-foreground mt-2">
        In development. No testing tools are available yet.
      </p>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <Link to="/" className={`${buttonVariants()} mt-4`}>
        Back to workspace
      </Link>
    </>
  );
}

export function ErrorPage() {
  return (
    <main className="p-8" role="alert">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <a href="/" className={`${buttonVariants()} mt-4`}>
        Reload the Lab
      </a>
    </main>
  );
}
