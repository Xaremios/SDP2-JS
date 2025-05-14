import {useTranslation} from 'react-i18next';
import {Package} from 'lucide-react';
import {Maintenance} from "@/types/maintenance.ts";

interface Props {
  siteName: string;
  maintenances: Maintenance[];
}

export function PlannedMaintenances({ siteName, maintenances }: Props) {
  const { t } = useTranslation();

  return (
    <div className="bg-white rounded-2xl shadow p-6 flex flex-col h-full">
      <h2 className="text-xl font-bold mb-1 text-left">{t('upcomingMaintenances')}</h2>
      <div className="text-gray-400 text-sm mb-4 text-left">{t('plannedServices')}</div>
      <div className="flex flex-col gap-3 overflow-y-auto pr-1 max-h-64">
        {maintenances.length === 0 ? (
          <div className="text-gray-400 text-center py-8">{t('noPlannedMaintenances')}</div>
        ) : (
            <>
              <div className="text-xs text-gray-500 mb-1 text-left">
                {t('location')}: <span className="font-semibold text-gray-700">{siteName}</span>
              </div>
              {maintenances.map(maintenance => (
                <div
                  key={maintenance.id}
                  className="rounded-xl p-3 border border-blue-400 bg-blue-50 flex flex-col gap-1 shadow-sm mb-2 border-l-5"
                >
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
                    <Package className="text-blue-400 w-4 h-4" />
                    <span>{new Date(maintenance.maintenancedate).toLocaleDateString('en-GB')}</span>
                  </div>
                  <div className="font-bold text-base text-blue-700 text-left">{maintenance.Machine?.code}</div>
                  <div className="text-xs text-gray-500 leading-tight text-left">{maintenance.reason ?? t("noReasonForMaintenance")}</div>
                </div>
              ))}
            </>
        )}
      </div>
    </div>
  );
} 