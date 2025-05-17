import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import './index.css';
import {createBrowserRouter, RouterProvider} from 'react-router-dom';
import {LoginPage} from '@/login/page/LoginPage.tsx';
import {Layout} from '@/Layout.tsx';
import PrivateRoute from '@/components/PrivateRoute.tsx';
import SitesOverview from '@/site/page/SitesOverview.tsx';
import AddOrEditSite from './site/page/AddOrEditSite.tsx';
import SiteDetails from './site/page/SiteDetails.tsx';
import ToolsMainPage from './reports/page/ToolsMainPage.tsx';
import GenerateReport from './reports/page/GenerateReport.tsx';
import MachineDetails from './machine/page/MachineDetails.tsx';
import MaintenanceDetails from './maintenances/page/MaintenanceDetails.tsx';
import MaintenancesOverview from './maintenances/page/MaintenancesOverview.tsx';
import {Dashboard} from '@/dashboard/page/Dashboard.tsx';
import Logout from './navbar/Logout.tsx';
import NotificationsPage from '@/notification/page/Notifications.tsx';
import i18n from './i18n.ts';
import {I18nextProvider} from 'react-i18next';
import {NotificationProvider} from '@/contexts/NotificationContext.tsx';
import NotificationPopup from '@/notification/components/NotificationPopup.tsx';
import NotificationPanel from '@/notification/components/NotificationPanel.tsx';

const router = createBrowserRouter([
  {
    element: <Layout/>,
    children: [
      {
        element: <PrivateRoute />,
        children: [
          {
            path: '/',
            element: <Dashboard />,
          },
          {
            path: '/dashboard',
            element: <Dashboard />,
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
        path: 'sites/:siteId/machines',
        element: <PrivateRoute />,
        children: [
          {
            path: ':id',
            element: <PrivateRoute />,
            children: [
              {
                index: true,
                element: <MachineDetails />,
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
      {
        path: '/tools',
        element: <PrivateRoute />,
        children: [
          {
            index: true,
            element: <ToolsMainPage />,
          },
          {
            path: 'generate/:type',
            element: <PrivateRoute />,
            children: [
              {
                index: true,
                element: <GenerateReport />,
              },
            ],
          },
        ],
      },
      {
        path: '/notifications',
        element: <PrivateRoute />,
        children: [
          {
            index: true,
            element: <NotificationsPage/>,
          },
        ],
      },
      {
        path: '/logout',
        element: <Logout />,
      },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nextProvider i18n={i18n}>
      <NotificationProvider>
        <NotificationPopup />
        <NotificationPanel />
        <RouterProvider router={router}/>
      </NotificationProvider>
    </I18nextProvider>
  </StrictMode>,
);
