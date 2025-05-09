import {useSearchParams} from 'react-router-dom';
import { DataTable as MaintenanceTable } from '../../site/components/MaintenancesTable/Table';
import { useMaintenanceColumns } from '../../site/components/MaintenancesTable/Columns';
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

  const maintenanceColumns = useMaintenanceColumns();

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
    <div className="pt-15 p-6 lg:p-18 bg-gray-50">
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
  );
}
