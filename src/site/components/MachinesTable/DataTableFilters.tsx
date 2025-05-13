import { machineStatus } from '../../../utils/machineStatus';
import { productionStatus } from '../../../utils/productionStatus';

import { SearchIcon } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { useTranslation } from 'react-i18next';

import { useEnumLabel } from '@/utils/useEnumLabel';

type DataTableFiltersProps = {
  filterActive: boolean
  filterString: string
  filterStatus: string,
  filterProductionStatus: string
  onFilterActiveChange: (updater: boolean) => void
  onFilterStringChange: (updater: string) => void
  onFilterStatusChange: (updater: string) => void
  onFilterProductionStatusChange: (updater: string) => void
};

export function DataTableFilters({
  filterActive,
  filterString,
  filterStatus,
  filterProductionStatus,
  onFilterActiveChange,
  onFilterStringChange,
  onFilterStatusChange,
  onFilterProductionStatusChange,
}: DataTableFiltersProps) {
  const statusOptions = Object.values(machineStatus);
  const productionStatusOptions = Object.values(productionStatus);

  const toggleActiveFilter = (checked: boolean) => {
    onFilterActiveChange(checked);
  };

  const { t } = useTranslation();
  const getStatusLabel = useEnumLabel<typeof machineStatus>('machineStatus');
  const getProductionStatusLabel = useEnumLabel<typeof productionStatus>('productionStatus');

  return (
    <>
      {/* Filters */}
      <div className="flex flex-col lg:flex-row flex-wrap lg:items-center gap-4 py-4 mb-7 w-full">

        {/* Active + Search together md and up */}
        <div className="flex flex-row md:items-center gap-4 w-full lg:w-auto">
          {/* Active switch */}
          <div className="flex items-center space-x-2 w-full md:w-auto">
            <span className="text-sm">{t('active')}: </span>
            <Switch
              checked={filterActive}
              onCheckedChange={toggleActiveFilter}
              className="data-[state=checked]:bg-blue-500 bg-gray-300 transition-colors cursor-pointer"
              data-cy="active-switch"
            />
          </div>

          {/* Search */}
          <div className="relative w-full lg:w-60">
            <Input
              placeholder="Filter"
              onChange={(e) => onFilterStringChange(String(e.target.value))}
              value={filterString}
              className="bg-white border-0 border-b border-gray-300 focus:border-b-blue-500
                        focus:ring-0 rounded-none pr-10"
              data-cy="search-input"
            />
            <SearchIcon className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4
                                  pointer-events-none" />
          </div>
        </div>

        {/* Status + Productionstatus together md and up */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 w-full lg:w-auto">
          {/* Status filter */}
          <div className="flex items-center space-x-2 w-full lg:w-auto">
            <span className="text-sm">{t('status')}: </span>
            <select
              value={filterStatus}
              onChange={(e) => onFilterStatusChange(String(e.target.value))}
              className="border rounded px-2 py-2 bg-white cursor-pointer text-gray-400 [&>option]:text-black
                      focus:text-black w-full lg:w-auto"
            >
              <option value="">{t('allStatuses')}</option>
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {getStatusLabel(status)}
                </option>
              ))}
            </select>
          </div>

          {/* Production Status filter */}
          <div className="flex items-center space-x-2 w-full lg:w-auto">
            <span className="text-sm">{t('productionStatusLabel')}: </span>
            <select
              value={filterProductionStatus}
              onChange={(e) => onFilterProductionStatusChange(String(e.target.value))}
              className="border rounded px-2 py-2 bg-white cursor-pointer text-gray-400 [&>option]:text-black
                      focus:text-black w-full lg:w-auto"
              data-cy="status-filter-select"
            >
              <option value="">{t('allStatuses')}</option>
              {productionStatusOptions.map((status) => (
                <option key={status} value={status}>
                  {getProductionStatusLabel(status)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </>
  );
}
