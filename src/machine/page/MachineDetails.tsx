import {useParams, useNavigate} from 'react-router-dom';
import useSWR, { mutate } from 'swr';
import AsyncData from '@/components/AsyncData.tsx';
import { getById, save } from '@/api';
import { Button } from '@/components/ui/button';
import useSWRMutation from 'swr/mutation';
import { Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useEnumLabel } from '@/utils/useEnumLabel';
import { machineStatus } from '@/utils/machineStatus';
import { productionStatus } from '@/utils/productionStatus';
import MachinePlaceholder from '@/assets/images/machine-placeholder.jpg';

export default function MachineDetails() {
  const { t } = useTranslation();

  const getMachineStatusLabel = useEnumLabel<typeof machineStatus>('machineStatus');
  const getProductionStatusLabel = useEnumLabel<typeof productionStatus>('productionStatus');

  const navigate = useNavigate();

  const { id } = useParams();
  const numericId = id && !isNaN(Number(id)) ? Number(id) : null;
  
  const { 
    data: machine, 
    isLoading: isLoadingMachine, 
    error: errorMachine, 
  } = useSWR(numericId ? `machines/${id}` : null, getById);

  const { 
    data: lastMaintenance, 
    isLoading: isLoadingLastMaintenance, 
    error: errorLastMaintenance, 
  } = useSWR(numericId ? `machines/${id}/maintenances/lastMaintenance` : null, getById);

  const { 
    trigger: saveMachine, 
    error: saveError, 
  } = useSWRMutation('machines', save);

  let imageUrl: string | null = null;

  if (machine?.image) {
    const byteArray = new Uint8Array(Object.values(machine.image));
    const blob = new Blob([byteArray], { type: 'image/jpeg' });
    imageUrl = URL.createObjectURL(blob);
  }

  function formatUptime(lastDowntime: string): string {
    const last = new Date(lastDowntime);
    const now = new Date();
  
    const uptime = now.getTime() - last.getTime();
    if (isNaN(uptime) || uptime < 0) return '—';
  
    const totalMinutes = Math.floor(uptime / 1000 / 60);
    const days = Math.floor(totalMinutes / (60 * 24));
    const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
    const minutes = totalMinutes % 60;
  
    return `${days}d ${hours}u ${minutes}m`;
  }

  function formatLastMaintenanceDate(lastMaintenance: string): string {
    const last = new Date(lastMaintenance);
    if (isNaN(last.getTime())) 
      return '';
  
    return new Intl.DateTimeFormat('nl-BE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).format(last);
  }

  function countDaysSinceLastMaintenance(lastMaintenance: string): number {
    const last = new Date(lastMaintenance);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - last.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }

  const statusColors: Record<string, string> = {
    RUNNING: 'text-green-500 bg-green-500',
    STOPPED_AUTO: 'text-red-500 bg-red-500',
    STOPPED_MANUAL: 'text-red-500 bg-red-500',
    STARTABLE: 'text-blue-500 bg-blue-500',
  };
  
  const productionStatusColors: Record<string, string> = {
    HEALTHY: 'text-green-500 bg-green-500',
    NEEDS_MAINTENANCE: 'text-blue-500 bg-blue-500',
    FAILING: 'text-red-500 bg-red-500',
  };

  const buildMachineData = (status: string) => ({
    name: machine.name,
    code: machine.code,
    productinfo: machine.productinfo,
    productionstatus: machine.productionstatus,
    active: machine.active,
    technician_id: machine.technician_id,
    site_id: machine.site_id,
    image_name: machine.image_name,
    last_downtime: status === 'STOPPED_MANUAL' ? new Date() : machine.last_downtime,
    status,
  });

  const handleStart = async () => {
    if (!numericId || !machine) return;
    await saveMachine({ id: machine.id, ...buildMachineData('RUNNING') });
    mutate(`machines/${id}`);
  };
  
  const handleStop = async () => {
    if (!numericId || !machine) return;
    await saveMachine({ id: machine.id, ...buildMachineData('STOPPED_MANUAL') });
    mutate(`machines/${id}`);
  };
  
  return (
    <AsyncData 
      loading={isLoadingMachine || isLoadingLastMaintenance}
      error={errorMachine || saveError || errorLastMaintenance}
    >
      <div className="flex flex-col lg:flex-row">
        {/* Sidebar */}
        <div className="lg:w-[40%] min-w-1/2 xl:min-w-150 bg-white 
          lg:p-20 lg:pt-10 lg:pr-15 text-left flex flex-col">
          <div className="flex-1 order-2 lg:order-1 px-10 pt-8 lg:px-0 lg:pt-6">
            <button
              onClick={() => window.history.back()}
              className="text-sm text-gray-300 hover:underline cursor-pointer font-medium pb-3"
            > ← {t('goBack')} </button>

            {/* Title + technician */}
            <div className="flex pb-6">
              <h2 className="text-3xl font-bold" data-cy="machine_name">{machine?.name}</h2>
              <div className={`w-5 h-5 mt-2 rounded-full ml-3 mr-2 min-w-5
                  ${machine?.status === 'RUNNING' && machine?.productionstatus === 
                  'HEALTHY' ? 'bg-green-500' : 'bg-red-500'}`}
              data-cy="machine_status_circle"></div>
            </div>
            <h3 className="text-sm text-gray-700 pt-6 font-normal">{t('technician')}:</h3>
            <div className="flex items-center space-x-2 bg-gray-100 md:bg-transparent p-4 py-3 md:p-0 mt-4 md:mt-0 
                                rounded-xl md:rounded-none">
              <div className="w-8 h-8 bg-red-700 text-red-300 rounded-sm flex items-center 
                                  justify-center text-sm font-medium p-5 my-2 mr-3"
              >
                {machine?.User?.firstname?.charAt(0)}.{machine?.User?.lastname?.charAt(0)}.
              </div>
              <p className="text-sm font-bold text-gray-600" data-cy="machine_technician">
                {machine?.User?.firstname} {machine?.User?.lastname}
              </p>
            </div>

            {/* Code */}
            <hr className="my-6 border-t border-gray-200" />
            <p className="text-sm text-gray-400">
              <span className="font-bold">{t('code')}</span>: {machine?.code}
            </p>

            {/* Overall information */}
            <div className="mt-6 text-sm">
              <div className="grid grid-cols-2">
                <span className="font-bold">{t('site')}:</span>
                <span>{machine?.Site?.name || '—'}</span>
              </div>
              <div className="grid grid-cols-2 pb-4">
                <span className="font-bold">{t('location')}:</span>
                <p>
                  {machine?.Site?.street ? 
                    `${machine?.Site?.street ?? ''} 
                      ${machine?.Site?.streetnumber ?? ''} 
                      ${machine?.Site?.box ? ` Bus ${machine?.Site?.box}` : ''}, 
                      ${machine?.Site?.zipcode ?? ''} 
                      ${machine?.Site?.city ?? ''}`.trim()
                    : '—'}
                </p>
              </div>
              <div className="grid grid-cols-2">
                <span className="font-bold">{t('status')}:</span>
                <span className="flex items-center">
                  <span className={`w-3 h-3 rounded-full mr-2 
                      ${statusColors[machine?.status ?? '']?.split(' ')[1] || 'bg-gray-300'}`}></span>
                  <span className={`font-bold 
                      ${statusColors[machine?.status ?? '']?.split(' ')[0] || 'text-gray-500'}`}>
                    {getMachineStatusLabel(machine?.status) || '—'}
                  </span>
                </span>
              </div>
              <div className="grid grid-cols-2 pb-4">
                <span className="font-bold">{t('productionStatusLabel')}:</span>
                <span className="flex items-center">
                  <span className={`w-3 h-3 rounded-full mr-2 
                      ${productionStatusColors[machine?.productionstatus ?? '']?.split(' ')[1] || 'bg-gray-300'}`}>
                  </span>
                  <span className={`font-bold 
                      ${productionStatusColors[machine?.productionstatus ?? '']?.split(' ')[0] || 'text-gray-500'}`}>
                    {getProductionStatusLabel(machine?.productionstatus) || '—'}
                  </span>
                </span>
              </div>
              <div className="grid grid-cols-2 pb-4">
                <span className="font-bold">{t('uptime')}:</span>
                <span className="text-red-500 font-bold">
                  {machine?.last_downtime ? formatUptime(machine.last_downtime) : '—'}
                </span>
              </div>
              <div className="grid grid-cols-2">
                <span className="font-bold">{t('lastMaintenance')}:</span>
                <span data-cy="machine_lmdate">
                  {lastMaintenance ? formatLastMaintenanceDate(lastMaintenance.maintenancedate) : '—'}</span>
              </div>
              <hr className="my-8 border-t border-gray-200" />
            </div>
            {/* Start / Stop machine */}
            <div className="flex justify-between items-center gap-6 w-full pb-20 lg:pb-5">
              <Button disabled={machine?.status === 'RUNNING'}
                onClick={handleStart} 
                className="text-md cursor-pointer bg-green-500 hover:bg-green-400 flex-1"
                data-cy="machine_start_button">
                {t('start')}
              </Button>
              <Button disabled={machine?.status !== 'RUNNING'} 
                onClick={handleStop}
                className="text-md cursor-pointer bg-red-500 hover:bg-red-400 flex-1"
                data-cy="machine_stop_button">
                {t('stop')}
              </Button>
            </div>
          </div>
        </div>
        {/* Image, info and cta maintenance */}
        <div className="xl:p-20 xl:pt-0 lg:pb-10 pb-30 bg-white lg:bg-gray-50 w-full">
          {/* Image + Maintenance */} 
          <div className="order-1 lg:order-2 h-80 lg:h-[55%] xl:pr-[10%] relative">
            {machine?.image ? (
              <img
                src={imageUrl ?? ''}
                alt={machine.image_name ?? 'Machine image'}
                className="w-full h-full object-cover bg-amber-400"
              />
            ) : (
              <img
                src={MachinePlaceholder}
                alt="Description of image"
                className="w-full h-full object-cover"
                data-cy="machine_img_placeholder"
              />
            )}
            
            {/* Info */}
            <div className="text-left mt-20 xl:mt-17 px-15 xl:px-0">
              <p className="font-bold mb-4">{t('productInfo')}:</p>
              <p>{machine?.productinfo}</p>
            </div>

            {/* Maintenance */}
            <div className="mt-20 lg:mt-0 relative lg:absolute lg:top-50 lg:right-10 xl:right-0 
                    lg:rounded-xl z-10 lg:text-left p-7 flex flex-col bg-gray-50 lg:bg-white w-full lg:w-65 pb-20 
                    pt-15 lg:pt-7 lg:pb-7 text-center">
              <div className="flex gap-4 mb-4 lg:justify-start lg:items-start items-center justify-center">
                <Info className="w-9 h-9 lg:w-12 lg:h-12 text-gray-500" />
                <h2 className="font-bold text-2xl mr-2">{t('maintenanceNeeded')}?</h2>
              </div>
              <p className="mb-7">
                {t('theLastTimeThisMachineHadMaintenanceWas')} <span
                  className="font-bold">
                  {lastMaintenance ? countDaysSinceLastMaintenance(lastMaintenance.maintenancedate) : '???'}
                </span> {t('daysAgo')}
              </p>
              <Button
                className="text-md cursor-pointer bg-blue-500 hover:bg-blue-400 w-full mb-3">
                {t('requestMaintenance')}
              </Button>
              <Button data-cy="maintenance_view_button"
                className="text-sm font-bold underline text-black bg-transparent 
                            hover:underline hover:bg-transparent cursor-pointer pb-3 w-full"
                onClick={(e) => {
                  navigate('/maintenances/' + lastMaintenance.id);
                  e.stopPropagation();
                }}
              >
                {t('viewLastMaintenance')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AsyncData>
  );
}
