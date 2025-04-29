import { columns } from '../components/SitesTable/Columns';
import { DataTable } from '../components/SitesTable/Table';
import useSWR from 'swr';
import { getAllWithCount } from '@/api';
import { Site } from '@/types/site';
import { Button } from '@/components/ui/button';
import { Link, useSearchParams } from 'react-router-dom';
import AsyncData from '@/components/AsyncData';
import { useContext, useEffect, useState } from 'react';
import { UserContext } from '@/contexts/Auth.context';
import { hasRole } from '@/lib/utils';
import { useDebounce } from 'use-debounce';
import { DataTableFilters } from '../components/SitesTable/DataTableFilters';

export default function SitesOverview() {
  const [filterActive, setFilterActive] = useState<boolean>(true);
  const [filterString, setFilterString] = useState<string>('');

  const [debouncedFilterString] = useDebounce(filterString, 300);

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const { pageIndex, pageSize } = pagination;

  const {
    data,
    error: sitesError,
    isLoading: sitesLoading,
  } = useSWR<{ items: Site[]; totalCount: number }>(
    `sites?filterActive=${filterActive}&filterString=${debouncedFilterString}&page=${pageIndex + 1}&amount=${pageSize}`,
    getAllWithCount,
  );

  const sites: Site[] = data?.items ?? [];
  const totalCount: number = data?.totalCount ?? 0;
  const pageCount = Math.ceil(totalCount / pageSize);

  const { user } = useContext(UserContext);
  
  const [searchParams, setSearchParams] = useSearchParams();

  // Sync pagination state to URL params
  useEffect(() => {
    setSearchParams({
      page: (pageIndex + 1).toString(),
      amount: pageSize.toString(),
    });
  }, [pageIndex, pageSize, setSearchParams]);

  // Sync pagination state when opening the page
  useEffect(() => {
    const pageParam = parseInt(searchParams.get('page') || '1', 10);
    const amountParam = parseInt(searchParams.get('amount') || '10', 10);

    setPagination({
      pageIndex: pageParam - 1,
      pageSize: amountParam,
    });
  }, [searchParams]);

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
            pageCount={pageCount}
            pagination={pagination}
            onPaginationChange={setPagination}
          />
        </AsyncData>
      </div>
    </div>
  );
}
