import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import {LoginPage} from '@/login/page/LoginPage.tsx';
import {Layout} from '@/Layout.tsx';
import PrivateRoute from '@/components/PrivateRoute.tsx';

const router = createBrowserRouter([
  {
    element: <Layout/>,
    children: [
      {
        element: <PrivateRoute />,
        children: [
          {
            path: '/',
            element: <App />,
          },
        ],
      },
      {
        path: '/login',
        element: <LoginPage />,
      },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
