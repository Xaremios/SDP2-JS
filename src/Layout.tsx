import { Outlet, useLocation } from 'react-router-dom';
import { AuthProvider } from './contexts/Auth.context';
import Navbar from './navbar/Navbar';
import Footer from './footer/Footer';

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
        {!isLoginPage && <Navbar />}
        <div className='flex-1'>
          <Outlet />
        </div>
        {!isLoginPage && <Footer />}
      </main>
    </AuthProvider>
  );
}
