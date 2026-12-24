import { createBrowserRouter } from 'react-router';
import { ErrorPage, HomePage, NotFoundPage } from './pages';
import { RootLayout } from './root-layout';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: ErrorPage,
    children: [
      { index: true, Component: HomePage },
      { path: '*', Component: NotFoundPage },
    ],
  },
]);
