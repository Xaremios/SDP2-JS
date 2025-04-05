import {Navigate, Outlet, useLocation} from 'react-router-dom';
import {useAuth} from '../contexts/auth';
import {BounceLoader} from 'react-spinners';

/**
 * A component that protects routes requiring authentication.
 *
 * If the user is authenticated (and the auth status is ready), it renders the
 * child route using <Outlet />.
 * If the user is not authenticated, it redirects them to the /login page,
 * preserving the originally requested path in the 'redirect' query parameter.
 * If the authentication status is not yet ready, it displays a loading indicator.
 */
export default function PrivateRoute() {
  const { isAuthed, ready } = useAuth();
  // Get the current location object to preserve the path during redirect
  const location = useLocation();

  if (!ready) {
    return (<BounceLoader />);
  }

  if (isAuthed) {
    return <Outlet />; // Renders the component defined in the child route
  }

  // Encode the redirect path to handle special characters in the URL safely.
  const redirectPath = encodeURIComponent(location.pathname + location.search);
  const loginPath = `/login?redirect=${redirectPath}`;

  // 'replace' ensures the login page replaces the current entry in the
  // browser's history, so the user doesn't hit "back" and land on the
  // protected route again after being redirected.
  return <Navigate to={loginPath} replace />;
}