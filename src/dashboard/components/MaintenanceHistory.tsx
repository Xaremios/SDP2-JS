import {Check, X} from 'lucide-react';
import {useTranslation} from 'react-i18next';
import {Maintenance} from "@/types/maintenance.ts";

interface Props {
  maintenances: Maintenance[];
}

export function MaintenanceHistory({ maintenances }: Props) {
  const { t } = useTranslation();

  return (
    <div className="bg-white rounded-2xl shadow p-6 flex flex-col max-w-xs h-full">
      <h2 className="text-xl font-bold mb-1 text-left">{t('maintenanceHistory')}</h2>
      <div className="text-gray-400 text-sm mb-4 text-left">{t('recentMaintenances')}</div>
      <div className="flex flex-col gap-3 overflow-y-auto pr-1" style={{ maxHeight: '18em' }}>
        {maintenances.map(maintenance => (
          <div
            key={maintenance.id}
            className={`rounded-xl p-3 border flex flex-col gap-1 shadow-sm ${
              maintenance.status === 'COMPLETED'
                ? 'border-green-400 bg-green-50 border-l-5'
                : 'border-red-400 bg-red-50'
            }`}
          >
            <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
              {maintenance.status === 'COMPLETED' ? (
                <Check className="text-green-500 w-4 h-4" />
              ) : (
                <X className="text-red-500 w-4 h-4" />
              )}
              <span>{new Date(maintenance.maintenancedate).toLocaleDateString('en-GB')} - {maintenance.id}</span>
            </div>
            <div className={`font-bold text-base text-left ${maintenance.status === 'COMPLETED' ? 'text-green-700' : 'text-red-700'}`}>{maintenance.Machine?.code}</div>
            <div className="text-xs text-gray-500 leading-tight text-left">{maintenance.reason ?? t("noReasonForMaintenance")}</div>
          </div>
        ))}
      </div>
    </div>
  );
} 