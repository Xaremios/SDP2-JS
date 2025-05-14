import {UserContext} from '@/contexts/Auth.context.tsx';
import {useContext} from 'react';
import {Link} from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import WelcomeSplash from '../../assets/images/Background.png';
import { useTranslation } from 'react-i18next';

export function WelcomeCard() {
  const {user} = useContext(UserContext);

  const { t } = useTranslation();

  return (
    <div style={{
      backgroundImage: `url(${WelcomeSplash})`,
    }}
    className="bg-cover bg-center text-white p-4 w-100 rounded-2xl flex flex-col items-start px-8 min-h-55 flex-2 text-left">
      <h2 className="text-3xl font-bold pt-5 pb-1">
        {t('welcome')}
      </h2>
      <p>
        {t('niceToSeeYouAgain')}, {user?.firstname} {user?.lastname}!
      </p>
      <div className='flex gap-2 mt-auto items-center pb-4'>
        <Link
          to="./personalize"
          className="underline"
        >{t('personalizeDashboard')}</Link>
        <ArrowRight size={20}/>
      </div>
      
    </div>
  );
}
