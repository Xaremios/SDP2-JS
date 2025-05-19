import {Outlet, useLocation} from 'react-router-dom';
import {AuthProvider} from './contexts/Auth.context';
import Navbar from './navbar/Navbar';
import Footer from './footer/Footer';
import NotificationPopup from '@/notification/components/NotificationPopup.tsx';
import NotificationPanel from '@/notification/components/NotificationPanel.tsx';
import {NotificationProvider} from './contexts/NotificationContext';

export function Layout() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  return (
  // AuthProvider wraps the main content area (Outlet)
  // making it so the AuthProvider is rendered within the Router context
  // which is required as AuthProvider uses `useNavigate()`
    <AuthProvider>
      <main style={!isLoginPage ? { minHeight: 'calc(100vh - 100px)' } : {}} 
        className={`${!isLoginPage ? 'mt-25 bg-gray-50 flex flex-col justify-between' : 'bg-gray-50 min-h-[87vh]'}`}>
        <NotificationProvider>
          {!isLoginPage && <Navbar />}
          {!isLoginPage && (
            <>
              <NotificationPopup />
              <NotificationPanel/>
            </>
          )}
          <Outlet />
          {!isLoginPage && <Footer />}
        </NotificationProvider>
      </main>
    </AuthProvider>
  );
}
