import { columns } from '../components/SitesTable/Columns';
import { DataTable } from '../components/SitesTable/Table';
import useSWR from 'swr';
import { getAllWithCount } from '@/api';
import { Site } from '@/types/site';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import AsyncData from '@/components/AsyncData';
import { useContext, useState } from 'react';
import { UserContext } from '@/contexts/Auth.context';
import { hasRole } from '@/lib/utils';

export default function SitesOverview() {
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const { pageIndex, pageSize } = pagination;

  const {
    data,
    error: sitesError,
    isLoading: sitesLoading,
  } = useSWR<{ items: Site[]; totalCount: number }>(`sites?page=${pageIndex + 1}&amount=${pageSize}`, getAllWithCount);

  const sites: Site[] = data?.items ?? [];
  const totalCount: number = data?.totalCount ?? 0;
  const pageCount = Math.ceil(totalCount / pageSize);

  const { user } = useContext(UserContext);

  return (
    <div className="container w-auto fullheight">
      <div className="h-lvh w-lvw p-6 lg:p-18 bg-gray-50">
        {(hasRole(user, 'MANAGER') || hasRole(user, 'ADMINISTRATOR')) || hasRole(user, 'RESPONSIBLE') && (
          <Button><Link to={'/sites/new'}>Add site</Link></Button>
        )}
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
