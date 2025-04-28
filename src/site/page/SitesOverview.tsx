import { columns } from '../components/SitesTable/Columns';
import { DataTable } from '../components/SitesTable/Table';
import useSWR from 'swr';
import { getAll } from '@/api';
import { Site } from '@/types/site';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import AsyncData from '@/components/AsyncData';
import { useContext, useState } from 'react';
import { UserContext } from '@/contexts/Auth.context';
import { hasRole } from '@/lib/utils';
import { useDebounce } from 'use-debounce';
import { DataTableFilters } from '../components/SitesTable/DataTableFilters';

export default function SitesOverview() {
  const [filterActive, setFilterActive] = useState<boolean>(true);
  const [filterString, setFilterString] = useState<string>('');

  const [debouncedFilterString] = useDebounce(filterString, 300);

  const {
    data: sites = [],
    error: sitesError,
    isLoading: sitesLoading,
  } = useSWR<Site[]>(`sites?filterActive=${filterActive}&filterString=${debouncedFilterString}`, getAll);

  const { user } = useContext(UserContext);

  return (
    <div className="container w-auto fullheight">
      <div className="h-lvh w-lvw p-6 lg:p-18 bg-gray-50">
        {(hasRole(user, 'MANAGER') || hasRole(user, 'ADMINISTRATOR')) || hasRole(user, 'RESPONSIBLE') && (
          <Button><Link to={'/sites/new'}>Add site</Link></Button>
        )}
        <DataTableFilters
          filterActive={filterActive}
          filterString={filterString}
          onFilterActiveChange={setFilterActive}
          onFilterStringChange={setFilterString}
        />
        <AsyncData error={sitesError} loading={sitesLoading}>
          <DataTable
            columns={columns}
            data={sites}
          />
        </AsyncData>
      </div>
    </div>
  );
}
