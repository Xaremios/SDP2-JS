import { useTranslation } from 'react-i18next';

interface Props {
  amountOfMachines: number;
}

export function AmountOfMachines({amountOfMachines}: Props) {

  const { t } = useTranslation();

  return <div className="bg-white rounded-2xl shadow p-6 flex items-center justify-center flex-1">
    <div className="flex flex-col items-center text-center">
      <h2 className="text-xl font-bold mb-4">{t('thisSiteHas')}</h2>
      <div className="bg-gradient-to-br from-blue-400 to-blue-600 text-white rounded-xl p-4 mb-4 min-w-22 items-center">
        <div className="text-5xl font-semibold mb-1 text-center">{amountOfMachines}</div>
      </div>
      <h2 className="text-xl font-bold">{t('machines')}</h2>
    </div>
  </div>;
}
