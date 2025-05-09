import {useEffect, useState} from 'react';
import {useNavigate, useLocation} from 'react-router-dom';
import {SignInForm} from '@/login/components/SignInForm.tsx';
import {useAuth} from '@/contexts/auth.ts';
import DelawareLogo from '../../assets/images/Delaware.svg';
import LoginSplash from '../../assets/images/LoginSplash.png';
import { Greeting } from '../components/Greeting';
import Loader from '@/components/Loader';
import { useTranslation } from 'react-i18next';

export function LoginPage() {
  const {isAuthed, ready} = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showExpiredMessage, setShowExpiredMessage] = useState(false);

  const { t } = useTranslation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('sessionExpired') === 'true') {
      setShowExpiredMessage(true);
      navigate(location.pathname, {replace: true});
    }

    if (!ready) {
      return; // Do nothing if we don't know the auth status yet
    }

    if (isAuthed) {
      // Check if there's a redirect query parameter
      const params = new URLSearchParams(location.search);
      const redirectTo = params.get('redirect') || '/';

      navigate(redirectTo, {replace: true});
    }
  }, [ready, isAuthed, navigate, location.search, location.pathname]);

  // While checking auth status, show loading OR if logged in, the useEffect above will trigger navigation
  // and in the meanwhile show loading
  if (!ready || isAuthed) {
    return <Loader/>;
  }

  // If ready and NOT logged in, render the actual login form.
  return (
    <>
      <title>{t('login')}</title>
      <div className="flex min-h-screen">
        <div
          className="hidden md:block md:w-1/2 bg-cover bg-center relative overflow-hidden"
          style={{ backgroundImage: `url(${LoginSplash})` }}
        >
        </div>

        <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-8 md:p-16 bg-white">
          <div className="w-full max-w-sm mb-10 flex justify-end">
            <img src={DelawareLogo} alt="Delaware Logo" className="h-8" />
          </div>

          <div className="w-full max-w-sm">
            <p className="text-gray-500 text-m mb-1 text-left">{t('enterYourDetails')}</p>
            <h1 className="text-3xl font-bold mb-8 text-left">
              <Greeting/>
            </h1>
            {showExpiredMessage && (
              <div data-cy='expired_label_error'
                className="mb-4 p-3 bg-yellow-100 text-yellow-800 border border-yellow-300 rounded text-center">
                {t('yourSessionHasExpired')}. {t('pleaseLogInAgain')}.
              </div>
            )}
            <SignInForm/>
          </div>
        </div>
      </div>
    </>
  );
}
