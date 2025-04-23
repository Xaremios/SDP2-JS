import { columns } from '../components/SitesTable/Columns';
import { DataTable } from '../components/SitesTable/Table';
import useSWR from 'swr';
import { getAll } from '@/api';
import { Site } from '@/types/site';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import AsyncData from '@/components/AsyncData';
import { useContext } from 'react';
import { UserContext } from '@/contexts/Auth.context';
import { hasRole } from '@/lib/utils';

export default function SitesOverview() {
  const {
    data: sites = [],
    error: sitesError,
    isLoading: sitesLoading,
  } = useSWR<Site[]>('sites', getAll);

  const { user } = useContext(UserContext);

  return (
    <div className="container w-auto fullheight">
      <div className="h-lvh w-lvw p-6 lg:p-18 bg-gray-50">
      <h1>%%Overzicht sites</h1>
      {(hasRole(user, 'MANAGER') || hasRole(user, 'ADMINISTRATOR')) || hasRole(user, 'RESPONSIBLE') && (
        <Button><Link to={'/sites/new'}>Add site</Link></Button>
      )}
      <AsyncData error={sitesError} loading={sitesLoading}>
        <DataTable columns={columns} data={sites} />
      </AsyncData>
      </div>
    </div>
  );
}
