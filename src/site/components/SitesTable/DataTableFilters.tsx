import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { PlusIcon, SearchIcon } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { hasRole } from '@/lib/utils';
import { UserContext } from '@/contexts/Auth.context';
import * as React from 'react';
import { role } from '../../../utils/role';
import { useTranslation } from 'react-i18next';

type DataTableFiltersProps = {
  filterActive: boolean
  filterString: string
  onFilterActiveChange: (updater: boolean) => void
  onFilterStringChange: (updater: string) => void

};

export function DataTableFilters({filterActive, filterString, onFilterActiveChange, onFilterStringChange}:
DataTableFiltersProps) {
  const toggleActiveFilter = (checked: boolean) => {
    onFilterActiveChange(checked);
  };

  const { t } = useTranslation();

  const { user } = React.useContext(UserContext);

  return (
    <div className="flex items-center justify-center lg:justify-between py-4 space-x-9 flex-col lg:flex-row mb-7">
      <div className="flex items-center justify-center lg:justify-start gap-4 w-full mr-0">
        <h1 className="text-3xl font-bold mb-0">{t('overviewSites')}</h1>
        {(hasRole(user, role.MANAGER.toUpperCase()) || hasRole(user, role.ADMINISTRATOR.toUpperCase())) && (
          <Link to="/sites/new">
            <Button data-cy="site_add_btn" className="cursor-pointer w-7.5 h-7.5 bg-red-700 text-white hover:bg-red-800">
              <PlusIcon></PlusIcon>
            </Button>
          </Link>
        )}
      </div>
      <div className="flex items-center justify-center lg:justify-end gap-4 mt-8 lg:mt-0 w-full">
        <div className="flex items-center space-x-2">
          <span className="text-sm">{t('active')}: </span>
          <Switch
            checked={filterActive}
            onCheckedChange={toggleActiveFilter}
            className="data-[state=checked]:bg-blue-500 bg-gray-300 transition-colors cursor-pointer"
          />
        </div>
        <div className="relative w-full max-w-sm">
          <Input
            placeholder="Filter"
            onChange={(e) => onFilterStringChange(e.target.value)}
            value={filterString}
            data-cy="site_search_input"
            className="bg-white border-0 border-b border-gray-300 focus:border-b-blue-500
              focus:ring-0 rounded-none pr-10"
          />
          <SearchIcon className="absolute right-3 top-1/2 -translate-y-1/2
            text-gray-400 w-4 h-4 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
