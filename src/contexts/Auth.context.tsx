import {
  createContext,
  useState,
  useCallback,
  useMemo,
  type ReactNode, useEffect,
} from 'react';
import useSWRMutation from 'swr/mutation';
import useSWR from 'swr';
import * as api from '../api';
import {User} from '@/types/user.ts';
import {useNavigate} from 'react-router-dom';

export const JWT_TOKEN_KEY = 'jwtToken'; // Key for localStorage

export interface AuthContextType {
  token: string | null;
  user: User | null | undefined;
  error: Error | null; // Type for potential errors during login or user fetch
  loading: boolean;
  isAuthed: boolean;
  ready: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  mutateUser: () => Promise<User | null | undefined>;
}

interface AuthProviderProps {
  children: ReactNode;
}

interface UserContextType {
  user: User | null | undefined;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
}

export const UserContext = createContext<UserContextType>({
  user: null,
  setUser: () => {},
});

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(JWT_TOKEN_KEY));
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const {
    data: user, // The fetched user data
    isLoading: userLoading, // True while fetching user data
    error: userError, // Any error during user fetch
    mutate: mutateUser, // Function to trigger a manual refetch of user data
  } = useSWR<User | null>(token ? 'users/me' : null, api.getById, {
    onSuccess: (u) => setCurrentUser(u),
    onError: () => setCurrentUser(null),
  });

  const {
    trigger: doLogin, // Function to initiate the login API call
    isMutating: loginLoading, // True while the login API call is in progress
    error: loginError, // Any error during the login attempt
    reset: resetLoginMutation, // Function to reset the mutation state (error, loading)
  } = useSWRMutation('sessions', api.post);

  const login = useCallback(
    async (email: string, password: string): Promise<boolean> => {
      // Reset previous login errors before a new attempt
      if (loginError) resetLoginMutation();

      try {
        // Trigger the login mutation with email and password
        const response = await doLogin({ email, password });
        const newToken = response?.token;

        if (!newToken || typeof newToken !== 'string') {
          throw new Error('Authentication failed: Invalid token received.');
        }

        localStorage.setItem(JWT_TOKEN_KEY, newToken);
        setToken(newToken);

        // Manually trigger a refetch of the user data now that we have a new token
        await mutateUser();

        return true; // Login successful
      } catch {
        setToken(null);
        localStorage.removeItem(JWT_TOKEN_KEY);
        return false; // Login failed
      }
    },
    [doLogin, mutateUser, loginError, resetLoginMutation],
  );

  const logout = useCallback(() => {
    localStorage.removeItem(JWT_TOKEN_KEY);
    setToken(null);
    // Clear the user data in SWR cache without refetching (optimistic update)
    mutateUser(null, false);
    navigate('/login?sessionExpired=true', { replace: true });
  }, [mutateUser, navigate]);

  useEffect(() => {
    const handleTokenExpired = () => {
      // Check if already logged out to prevent multiple navigations if event fires rapidly
      if (localStorage.getItem(JWT_TOKEN_KEY)) {
        logout();
      }
    };

    window.addEventListener('tokenExpired', handleTokenExpired);

    return () => {
      window.removeEventListener('tokenExpired', handleTokenExpired);
    };
  }, [logout]);

  // useMemo prevents recalculating the context value on every render unless dependencies change.
  const authValue: AuthContextType = useMemo(
    () => ({
      token,
      user,
      error: (loginError as Error | null) || (userError as Error | null),
      loading: loginLoading || (!!token && userLoading),
      isAuthed: !!token && !!user,
      ready: !userLoading || !!user || !!userError, // Consider ready if loaded, user exists or an error occurred
      login,
      logout,
      mutateUser,
    }),
    [token, user, loginError, userError, loginLoading, userLoading, login, logout, mutateUser],
  );

  return (
    <UserContext.Provider value={{ user: currentUser, setUser: setCurrentUser }}>
      <AuthContext.Provider value={authValue}>{children}</AuthContext.Provider>
    </UserContext.Provider>
  );
};
