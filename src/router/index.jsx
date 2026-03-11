import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import BoardPage from '../pages/BoardPage';
import NotFoundPage from '../pages/NotFoundPage';

const router = createBrowserRouter([
  { path: '/',  element: <BoardPage /> },
  { path: '*',  element: <NotFoundPage /> },
]);

export default function Router() {
  return <RouterProvider router={router} />;
}