import { SearchIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { maintenanceStatus } from '@/utils/maintenanceStatus';
import { Checkbox } from '@/components/ui/checkbox';
import { useTranslation } from 'react-i18next';
import { useEnumLabel } from '@/utils/useEnumLabel';

type DataTableFiltersProps = {
  filterLatest: boolean
  filterString: string
  filterMaintenanceStatus: string
  onFilterLatestChange: (updater: boolean) => void
  onFilterStringChange: (updater: string) => void
  onFilterMaintenanceStatusChange: (updater: string) => void
};

export function DataTableFilters({
  filterLatest,
  filterString,
  filterMaintenanceStatus,
  onFilterLatestChange,
  onFilterStringChange,
  onFilterMaintenanceStatusChange,
}: DataTableFiltersProps) {
  const { t } = useTranslation();
  const statusOptions = Object.values(maintenanceStatus);

  const toggleLatestFilter = (checked: boolean) => {
    onFilterLatestChange(checked);
  };

  const getMaintenanceStatusLabel = useEnumLabel<typeof maintenanceStatus>('maintenanceStatus');

  return (
    <div className="flex items-center justify-center lg:justify-between py-4 space-x-9 flex-col lg:flex-row mb-7">
      <div className="flex items-center justify-center lg:justify-start gap-4 w-full mr-0">
        <h1 className="text-3xl font-bold mb-0">{t('overviewMaintenances')}</h1>
      </div>
      <div className="flex items-center justify-center lg:justify-end gap-4 mt-8 lg:mt-0 w-full">
        {/* Status + per machine together md and up */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 w-full lg:w-auto">
          {/* Search */}
          <div className="relative w-full lg:w-60">
            <Input
              placeholder="Filter"
              onChange={(e) => onFilterStringChange(String(e.target.value))}
              value={filterString}
              className="bg-white border-0 border-b border-gray-300 focus:border-b-blue-500
                        focus:ring-0 rounded-none pr-10"
              data-cy="maintenance_search_input"
            />
            <SearchIcon className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4
                                  pointer-events-none" />
          </div>
          {/* Status filter */}
          <div className="flex items-center space-x-2 w-full lg:w-auto">
            <span className="text-sm">{t('status')}: </span>
            <select
              value={filterMaintenanceStatus}
              onChange={(e) => onFilterMaintenanceStatusChange(String(e.target.value))}
              className="border rounded px-2 py-2 bg-white cursor-pointer text-gray-400 [&>option]:text-black
                      focus:text-black w-full lg:w-auto"
              data-cy="maintenance_status_input"
            >
              <option value="">{t('allStatuses')}</option>
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {getMaintenanceStatusLabel(status)}
                </option>
              ))}
            </select>
          </div>
          {/* Per machine filter */}
          <div className="flex items-center space-x-2">
            <Checkbox
              id="per-machine"
              checked={filterLatest}
              onCheckedChange={toggleLatestFilter}
              data-cy="maintenance_checkbox"
            />
            <label htmlFor="per-machine" className="text-sm">{t('perMachine')}</label>
          </div>
        </div>
      </div>
    </div>

  );
}
