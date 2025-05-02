import {useParams, Link} from 'react-router-dom';
import useSWR from 'swr';
import { getById } from '@/api';
import AsyncData from '@/components/AsyncData';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { useContext } from 'react';
import { UserContext } from '@/contexts/Auth.context';
import { hasRole } from '@/lib/utils';

export default function MaintenanceDetails() {

  const { id } = useParams();
  const numericId = id && !isNaN(Number(id)) ? Number(id) : null;

  const statusColors: Record<string, string> = {
    COMPLETED: 'text-green-500 bg-green-500',
    IN_PROGRESS: 'text-red-500 bg-red-500',
    SCHEDULED: 'text-blue-500 bg-blue-500',
  };
  
  const statusLabels: Record<string, string> = {
    COMPLETED: 'Voltooid',
    IN_PROGRESS: 'In uitvoering',
    SCHEDULED: 'Ingepland',
  };  

  const { 
    data: maintenance, 
    isLoading: isLoadingMaintenance, 
    error: errorMaintenance, 
  } = useSWR(numericId ? `maintenances/${id}` : null, getById);

  const { user } = useContext(UserContext);

  return (
    <div className="container min-h-screen w-lvw">
      <div className="bg-gray-50 min-h-screen w-lvw relative pt-6 lg:pt-18">
        <div data-cy="maintenance_details"
          className="px-6 lg:px-18 min-h-screen w-lvw"
          style={{
            backgroundImage: 'url("../../../src/assets/images/maintenanceDetailsBG.png")',
            backgroundSize: '55%',
            backgroundPosition: 'right top',
            backgroundRepeat: 'no-repeat',
          }}>
          <AsyncData error={errorMaintenance} loading={isLoadingMaintenance}>
            <div className="flex flex-col items-start pb-3 lg:pb-6 max-w-lg">
              <button
                onClick={() => window.history.back()}
                className="text-sm text-gray-300 hover:underline cursor-pointer font-medium pb-3"
              > ← %%Ga terug </button>
              <div className="flex items-center gap-x-4 mb-3">
                <h1 data-cy="maintenance_details_title"
                  className="text-3xl font-bold text-left">%%Onderhoud {maintenance?.id}</h1>
                {maintenance?.report && (
                  <Button
                    variant='destructive'
                    size='icon'
                    className="cursor-pointer w-7.5 h-7.5 bg-red-700"
                    onClick={() => {
                      const byteArray = new Uint8Array(Object.values(maintenance.report));
                      const blob = new Blob([byteArray], { type: 'application/pdf' });
                      const link = document.createElement('a');
                      link.href = URL.createObjectURL(blob);
                      link.download = `onderhoud_${maintenance.id}.pdf`;
                      link.click();
                    }}
                  >
                    <Download />
                  </Button>
                )}
              </div>
              <p className="text-sm mb-10">
                {hasRole(user, 'TECHNICIAN') ? (
                  <span className="underline">
                    {maintenance?.Machine.Site?.name}: %%Onderhouden
                  </span>
                ) : (
                  <Link
                    to={`/sites/${maintenance?.Machine.site_id}`}
                    className="underline"
                  >
                    {maintenance?.Machine.Site?.name}: %%Onderhouden
                  </Link>
                )}
                {' '} &gt; {maintenance?.id}
              </p>
              <p>
                <span className="flex items-center">
                  <span
                    className={`w-3 h-3 rounded-full mr-2 ${
                      statusColors[maintenance?.status ?? '']?.split(' ')[1] || 'bg-gray-300'
                    }`}
                  ></span>
                  <span
                    className={`font-bold ${
                      statusColors[maintenance?.status ?? '']?.split(' ')[0] || 'text-gray-500'
                    }`}
                  >
                    {statusLabels[maintenance?.status] || '—'}
                  </span>
                </span>
              </p>
              <div className="flex flex-col items-start gap-x-4 gap-y-1 mt-3">
                <p data-cy="maintenance_details_date">
                  <span className="font-bold mr-3">%%Uitvoeringsdatum: </span>
                  {maintenance?.maintenancedate &&
                    new Date(maintenance.maintenancedate).toLocaleDateString(undefined, {
                      day: '2-digit',
                      month: 'long',
                      year: 'numeric',
                    })}
                </p>
                <p data-cy="maintenance_details_starttime">
                  <span className="font-bold mr-3">%%Starttijdstip: </span>
                  {maintenance?.starttime &&
                    new Date(maintenance.starttime).toLocaleTimeString(undefined, {
                      hour: '2-digit',
                      minute: '2-digit',
                    }).replace(':', 'u')}
                </p>
                <p data-cy="maintenance_details_endtime">
                  <span className="font-bold mr-3">%%Eindtijdstip: </span>
                  {maintenance?.endtime &&
                    new Date(maintenance.endtime).toLocaleTimeString(undefined, {
                      hour: '2-digit',
                      minute: '2-digit',
                    }).replace(':', 'u')}
                </p>
                {maintenance?.User && (
                  <div className="flex items-center gap-2">
                    <span className="font-bold mr-3">%%Technieker:</span>
                    <div className="w-5 h-5 rounded-full text-white flex items-center 
                        justify-center text-xs bg-red-700"> 
                      {`${maintenance.User.firstname?.[0] ?? ''}${maintenance.User.lastname?.[0] ?? ''}`
                        .toUpperCase()}
                    </div>
                    <span data-cy="maintenance_details_techn">
                      {`${maintenance.User.firstname} ${maintenance.User.lastname}`}</span>
                  </div>
                )}
                <p data-cy="maintenance_details_machine">
                  <span className="font-bold mr-3">%%Machine: </span>
                  {maintenance?.Machine.code}
                </p>
                <p className="mt-5 flex text-left">
                  <span className="font-bold mr-3">%%Reden:</span>
                  <span className="flex-1" data-cy="maintenance_details_reason">
                    {maintenance?.reason}
                    {maintenance?.reason}
                    {maintenance?.reason}
                    {maintenance?.reason}
                    {maintenance?.reason}
                    {maintenance?.reason}
                    {maintenance?.reason}
                    {maintenance?.reason}
                  </span>
                </p>

                <p className="mt-5" data-cy="maintenance_details_remark">
                  <span className="font-bold mr-3">
                    %%Opmerkingen: </span>
                  {maintenance?.remarks}
                </p>
              </div>
            </div>
          </AsyncData>
        </div>
      </div>
    </div>
  );
}