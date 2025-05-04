import {UserContext} from '@/contexts/Auth.context.tsx';
import {useContext} from 'react';
import {Link} from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import WelcomeSplash from '../../assets/images/Background.png';

export function WelcomeCard() {
  const {user} = useContext(UserContext);

  return (
    <div style={{
      backgroundImage: `url(${WelcomeSplash})`,
    }}
    className="bg-cover bg-center text-white p-4 w-100 rounded-2xl flex flex-col items-start pl-8 min-h-55 min-w-110">
      <h2 className="text-3xl font-bold pt-5 pb-1">
        %%Welcome
      </h2>
      <p>
        %%Nice to see you again, {user?.firstname} {user?.lastname}!
      </p>
      <div className='flex gap-2 mt-auto items-center pb-4'>
        <Link
          to="./personalize"
          className="underline"
        >%%Personalize dashboard</Link>
        <ArrowRight size={20}/>
      </div>
      
    </div>
  );
}