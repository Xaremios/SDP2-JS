import { useMemo } from 'react';
import ToolCard from '../components/ToolCard';
import { useTranslation } from 'react-i18next';

function useToolCards() {
  const { t } = useTranslation();

  return useMemo(() => [
    {
      type: 'maintenance',
      title: t('maintenanceReport'),
      description: t('reportAfterExecutingAMaintenance'),
      accentColor: '#83B9FF',
      iconSrc: '../../../src/assets/images/PDF-icon.png',
      bgImage: '../../../src/assets/images/tools1.png',
      gradientFrom: '#4284F1',
      gradientTo: '#255EBB',
    },
    {
      type: 'machine',
      title: t('machineStatusReport'),
      description: t('viewOfAllMachineInformation'),
      accentColor: '#A683FF',
      iconSrc: '../../../src/assets/images/PDF-icon.png',
      bgImage: '../../../src/assets/images/tools2.png',
      gradientFrom: '#7F42F1',
      gradientTo: '#6125BB',
    },
    {
      type: 'site',
      title: t('siteReport'),
      description: t('viewOfAllSiteInformation'),
      accentColor: '#FF8383',
      iconSrc: '../../../src/assets/images/PDF-icon.png',
      bgImage: '../../../src/assets/images/tools3.png',
      gradientFrom: '#C32829',
      gradientTo: '#721007',
    },
    {
      type: 'archive',
      title: t('reportArchive'),
      description: t('viewOfPastMaintenances'),
      accentColor: '#8FDE75',
      iconSrc: '../../../src/assets/images/PDF-icon.png',
      bgImage: '../../../src/assets/images/tools4.png',
      gradientFrom: '#65AC52',
      gradientTo: '#116214',
    },
  ], [t]);
}

export default function ToolsMainPage() {
  const toolCards = useToolCards();

  const { t } = useTranslation();

  return (
    <div className="p-6 lg:p-18 bg-gray-50 flex flex-col items-start justify-start text-left"
      style={{
        backgroundImage: 'url("../../../src/assets/images/toolsBG.png")',
        backgroundSize: '55%',
        backgroundPosition: 'right bottom',
        backgroundRepeat: 'no-repeat',
      }}>
      <div className="py-4 mb-7">
        <h1 className="text-3xl font-bold mb-3">{t('tools')}</h1>
        <h3 className="text-xl">{t('chooseTheRightToolToGenerateTheDesiredReport')}</h3>
      </div>

      <div className="pb-20 flex flex-row flex-wrap w-full gap-6 text-white">
        {toolCards.map((props, index) => (
          <ToolCard key={index} {...props} />
        ))}
      </div>
    </div>
  );
}
