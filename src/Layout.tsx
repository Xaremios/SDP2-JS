import { Outlet, useLocation } from 'react-router-dom';
import { AuthProvider } from './contexts/Auth.context';
import Navbar from './navbar/Navbar';

export function Layout() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  return (
  // AuthProvider wraps the main content area (Outlet)
  // making it so the AuthProvider is rendered within the Router context
  // which is required as AuthProvider uses `useNavigate()`
    <AuthProvider>
      {!isLoginPage && (
        <main className="container">
          <Navbar />
          <Outlet />
        </main>
      )}
      {isLoginPage && <Outlet />}
    </AuthProvider>
  );
}
