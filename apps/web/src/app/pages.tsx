import { Link } from 'react-router';
import { buttonVariants } from '@/components/ui/button-variants';

function Page({ title, text }: { title: string; text: string }) {
  return (
    <div className="px-4 py-8">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="text-muted-foreground mt-2 max-w-prose">{text}</p>
    </div>
  );
}

export function SamplesPage() {
  return <Page title="Samples" text="No sample mini-apps yet. They will be listed here." />;
}

export function GuidePage() {
  return (
    <Page
      title="Guide"
      text="The in-app guide is not written yet. The Grid simulator guide is in the repository, at docs/user/grid-simulator.md."
    />
  );
}

export function NotFoundPage() {
  return (
    <>
      <h1 className="px-4 pt-8 text-2xl font-semibold">Page not found</h1>
      <Link to="/" className={`${buttonVariants()} mx-4 mt-4 self-start`}>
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
