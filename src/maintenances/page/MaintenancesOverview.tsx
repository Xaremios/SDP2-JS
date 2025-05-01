import {useSearchParams} from 'react-router-dom';
import { DataTable as MaintenanceTable } from '../../site/components/MaintenancesTable/Table';
import { columns as maintenanceColumns } from '../../site/components/MaintenancesTable/Columns';
import { useDebounce } from 'use-debounce';
import AsyncData from '@/components/AsyncData.tsx';
import useSWR from 'swr';
import { getAllWithCount } from '@/api';
import { Maintenance } from '@/types/maintenance';
import { useEffect, useState } from 'react';
import { 
  DataTableFilters as MaintenanceDataTableFilters, 
} from '../../site/components/MaintenancesTable/DataTableFilters';

export default function MaintenancesOverview() {

  const [filterString, setFilterString] = useState<string>('');
  const [filterMaintenanceStatus, setFilterMaintenanceStatus] = useState<string>('');
  const [filterLatest, setFilterLatest] = useState<boolean>(false);
  const [debouncedFilterString] = useDebounce(filterString, 300);

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const { pageIndex, pageSize } = pagination;

  const {
    data: maintenanceData,
    isLoading: isLoadingMaintenances,
    error: errorMaintenances,
  } = useSWR<{items: Maintenance[], 
    totalCount: number}>(`/users/me/maintenances?filterLatest=${filterLatest}&filterString=${debouncedFilterString}&
status=${filterMaintenanceStatus}&page=${pageIndex + 1}&amount=${pageSize}`, getAllWithCount);

  const maintenances: Maintenance[] = maintenanceData?.items ?? [];
  const totalCount: number = maintenanceData?.totalCount ?? 0;
  const pageCount = Math.ceil(totalCount / pageSize);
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
    <div className="container fullheight w-auto">
      <div className="bg-gray-50 min-h-screen w-lvw pt-6 lg:pt-18 flex flex-col items-center">
        <div className="flex flex-col items-start pb-3 lg:pb-6">
          <button
            onClick={() => window.history.back()}
            className="text-sm text-gray-300 hover:underline cursor-pointer font-medium pb-3"
          > ← %%Ga terug </button>
          <div className="flex items-center gap-x-4 mb-3">
            <h1 className="text-3xl font-bold text-left">%%Mijn onderhouden</h1>
          </div>
          <div className="flex flex-col items-start gap-x-4 gap-y-1 mt-3">
            <MaintenanceDataTableFilters
              filterLatest={filterLatest}
              filterMaintenanceStatus={filterMaintenanceStatus}
              filterString={filterString}
              onFilterLatestChange={setFilterLatest}
              onFilterMaintenanceStatusChange={setFilterMaintenanceStatus}
              onFilterStringChange={setFilterString}
            />
            <AsyncData loading={isLoadingMaintenances} error={errorMaintenances}>
              <MaintenanceTable 
                columns={maintenanceColumns} 
                data={maintenances}
                pageCount={pageCount}
                pagination={pagination}
                onPaginationChange={setPagination}
              />
            </AsyncData>
          </div>
        </div>
      </div>
    </div>
  );
}
