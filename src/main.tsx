import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import {LoginPage} from '@/login/page/LoginPage.tsx';
import {Layout} from '@/Layout.tsx';
import PrivateRoute from '@/components/PrivateRoute.tsx';
import SitesOverview from '@/site/page/SitesOverview.tsx';
import AddOrEditSite from './site/page/AddOrEditSite.tsx';
import SiteDetails from './site/page/SiteDetails.tsx';
import MaintenanceDetails from './maintenances/page/MaintenanceDetails.tsx';
import React from 'react';
import MaintenancesOverview from './maintenances/page/MaintenancesOverview.tsx';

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
      {
        path: '/sites',
        element: <PrivateRoute />,
        children: [
          {
            index: true,
            element: <SitesOverview />,
          },
          {
            path: 'new',
            element: <AddOrEditSite />,
          },
          {
            path: ':id',
            element: <PrivateRoute />,
            children: [
              {
                index: true,
                element: <SiteDetails />,
              },
              {
                path: 'edit',
                element: <AddOrEditSite />,
              },
            ],
          },
        ],
      },
      {
        path: '/machines',
        element: <PrivateRoute />,
        children: [
          {
            path: ':id',
            element: <PrivateRoute />,
            children: [
              {
                index: true,
                element: <App />,
              },
            ],
          },
        ],
      },
      {
        path: '/maintenances',
        element: <PrivateRoute />,
        children: [
          {
            index: true,
            element: <MaintenancesOverview />,
          },
          {
            path: ':id',
            element: <PrivateRoute />,
            children: [
              {
                index: true,
                element: <MaintenanceDetails />,
              },
            ],
          },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
);
