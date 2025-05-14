import {Smile} from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Props {
  healthiestMachineCode: string;
  healthPercent: number;
  iconSize?: number;
}

export function HealthStatus({
  healthiestMachineCode,
  healthPercent,
  iconSize = 32,
}: Props) {

  const { t } = useTranslation();

  return <div className="bg-white rounded-2xl shadow p-6 text-left flex items-center justify-between gap-10 flex-2">
    <div className="flex flex-col justify-between h-full">
      <div>
        <h3 className="text-lg font-bold text-gray-900">{t('health')}</h3>
        <p className="text-sm text-gray-400 mb-4">{t('of')} {t('site')}</p>
      </div>
      <div className='flex flex-col'>
        <button className="text-sm text-blue-500 text-left">{t('healthiestMachine')}</button>
        <span className="text-sm text-gray-700 mt-1 font-bold">{healthiestMachineCode}</span>
      </div>
    </div>

    <div
      className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl p-4 flex flex-col items-center justify-center w-full h-full">
      <div className="bg-teal-400 rounded-full p-2 mb-2">
        <Smile className="text-white" size={iconSize}/>
      </div>
      <span className="text-3xl font-bold text-white">{`${parseFloat((healthPercent * 100).toFixed(0))}%`}</span>
      <span className="text-xs text-blue-200 mt-1 text-center">{t('basedOnDowntime')}</span>
    </div>
  </div>;
}
