import { createBrowserRouter } from 'react-router';
import { ErrorPage, GuidePage, NotFoundPage, SamplesPage } from './pages';
import { WorkspacePage } from '../features/workspace/workspace-page';
import { RootLayout } from './root-layout';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: ErrorPage,
    children: [
      { index: true, Component: WorkspacePage },
      { path: 'samples', Component: SamplesPage },
      { path: 'guide', Component: GuidePage },
      { path: '*', Component: NotFoundPage },
    ],
  },
]);
