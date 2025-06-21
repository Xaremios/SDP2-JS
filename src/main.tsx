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
import NotificationsPage from '@/notification/page/NotificationsPage.tsx';
import i18n from './i18n.ts';
import { I18nextProvider } from 'react-i18next';
import NotAuthorized from '@/errorPages/NotAuthorized.tsx';
import NotFound from '@/errorPages/NotFound.tsx';
import { Navigate } from 'react-router-dom';
import { role } from '@/utils/role';

const router = createBrowserRouter([
  {
    element: <Layout/>,
    children: [
      {
        path: '/',
        element: <Navigate replace to="/dashboard" />,
      },
      {
        path: '/login',
        element: <LoginPage />,
      },
      {
        path: '/logout',
        element: <Logout />,
      },
      {
        path: '/dashboard',
        element: <PrivateRoute />,
        children: [
          {
            index: true,
            element: <Dashboard />,
          },
        ],
      },
      {
        path: '/sites',
        element: <PrivateRoute requiredRole={[role.ADMINISTRATOR,role.MANAGER,role.RESPONSIBLE]}/>,
        children: [
          {
            index: true,
            element: <SitesOverview />,
          },
          {
            path: 'new',
            element: <PrivateRoute requiredRole={[role.ADMINISTRATOR, role.MANAGER]} />,
            children: [
              {
                index: true,
                element: <AddOrEditSite />,
              },
            ],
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
                element: <PrivateRoute requiredRole={[role.ADMINISTRATOR, role.MANAGER, role.RESPONSIBLE]} />,
                children: [
                  {
                    index: true,
                    element: <AddOrEditSite />,
                  },
                ],
              },
              {
                path: 'machines',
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
            ],
          },
        ],
      },
      {
        path: '/maintenances',
        element: <PrivateRoute requiredRole={[role.ADMINISTRATOR, role.TECHNICIAN]}/>,
        children: [
          {
            index: true,
            element: <MaintenancesOverview />,
          },
        ],
      },
      {
        path: '/maintenances/:id',
        element: <PrivateRoute />,
        children: [
          {
            index: true,
            element: <MaintenanceDetails />,
          },
        ],
      },
      {
        path: '/reports',
        element: <PrivateRoute requiredRole={[role.ADMINISTRATOR, role.MANAGER]}/>,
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
        path: '/not-authorized', 
        element: <NotAuthorized />,
      },
      { 
        path: '*', 
        element: <NotFound />,
      },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nextProvider i18n={i18n}>
      <RouterProvider router={router}/>
    </I18nextProvider>
  </StrictMode>,
);
