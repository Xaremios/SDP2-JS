import { Outlet } from 'react-router-dom';
import { AuthProvider } from './contexts/Auth.context';

export function Layout() {
    return (
        // AuthProvider wraps the main content area (Outlet)
        // making it so the AuthProvider is rendered within the Router context
        // which is required as AuthProvider uses `useNavigate()`
        <AuthProvider>
            <main className="container mx-auto p-4">
                <Outlet />
            </main>
        </AuthProvider>
    );
}