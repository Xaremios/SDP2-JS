import { useParams } from 'react-router-dom';
import MaintenanceArchiveForm from '../components/MaintenanceArchiveForm';
import SiteReportForm from '../components/SiteReportForm';
import MachineStatusReport from '../components/MachineStatusReportForm';
import MaintenanceReportForm from '../components/MaintenanceReportForm';

export default function GenerateReport() {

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
        return <div>%%Onbekend formulier</div>;
    }
  };

  return (
    <div className="container w-auto th-lvh">
      <div className="h-full w-lvw p-6 lg:p-18 bg-gray-50 flex flex-col items-start justify-start text-left"
        style={{
          backgroundImage: 'url("../../../src/assets/images/reportFormBG.png")',
          backgroundSize: '55%',
          backgroundPosition: 'right bottom',
          backgroundRepeat: 'no-repeat',
        }}>
        <div className="py-4 mb-7">
          <button
            onClick={() => window.history.back()}
            className="text-sm text-gray-300 hover:underline cursor-pointer font-medium pb-3"
          > ← %%Ga terug </button>
          <h1 className="text-3xl font-bold mb-2">%%Rapport genereren</h1>
        </div>
        {renderForm()}
      </div>
    </div>
  );
}