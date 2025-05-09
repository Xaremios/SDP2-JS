import {ArrowDown, ArrowUp} from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Props {
  percentage: number;
  count: number;
}

export function ScrapStats({percentage, count}: Props) {
  const isNegative = percentage < 0;
  const bgColor = isNegative ? 'bg-green-500' : 'bg-red-500';
  const textColor = isNegative ? 'text-green-500' : 'text-red-500';
  const ArrowIcon = isNegative ? ArrowDown : ArrowUp;

  const { t } = useTranslation();

  return (
    <div className="bg-white rounded-2xl shadow p-4 flex-1 min-w-50 text-center content-center">
      <div className="flex items-center justify-center gap-1 mb-2">
        <div className={`${bgColor} relative rounded-full p-1.5 `}>
          <ArrowIcon className={'text-white w-7 h-7 '}/>
          <span className={`${textColor} absolute top-0 left-12 font-semibold`}>{`${parseFloat((percentage * 100).toFixed(1))}%`}</span>
        </div>
      </div>
      <div className="text-2xl font-bold mb-1">{count} {`${count === 1 ? t('unit') : t('units')}`}</div>
      <div className="text-sm text-gray-500">{t('ofScrapOnTheSiteToday')}</div>
    </div>
  );
}
