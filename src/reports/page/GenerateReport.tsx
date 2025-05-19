import { useParams } from 'react-router-dom';
import MaintenanceArchiveForm from '../components/MaintenanceArchiveForm';
import SiteReportForm from '../components/SiteReportForm';
import MachineStatusReport from '../components/MachineStatusReportForm';
import { useTranslation } from 'react-i18next';
import MaintenanceReportForm from '../components/MaintenanceReportForm';
import ReportFormBg from '@/assets/images/reportFormBG.png';

export default function GenerateReport() {
  const { t } = useTranslation();

  const { type } = useParams();

  const renderForm = () => {
    switch (type) {
      case 'archive':
        return <MaintenanceArchiveForm />;
      case 'site':
        return <SiteReportForm />;
      case 'machine':
        return <MachineStatusReport />;
      case 'maintenance':
        return <MaintenanceReportForm />;
      default:
        return <div>{t('unknownForm')}</div>;
    }
  };

  return (
    <div className="p-6 lg:p-18 bg-gray-50 flex flex-col items-start justify-start text-left"
      style={{
        backgroundImage: `url(${ReportFormBg})`,
        backgroundSize: '40%',
        backgroundPosition: 'right bottom',
        backgroundRepeat: 'no-repeat',
      }}>
      <div className="py-4 mb-7">
        <button
          onClick={() => window.history.back()}
          className="text-sm text-gray-300 hover:underline cursor-pointer font-medium pb-3"
        > ← {t('goBack')} </button>
        <h1 className="text-3xl font-bold mb-2">{t('generateReport')}</h1>
      </div>
      {renderForm()}
    </div>
  );
}
