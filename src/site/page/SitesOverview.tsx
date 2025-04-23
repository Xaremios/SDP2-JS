import { columns } from '../components/SitesTable/Columns';
import { DataTable } from '../components/SitesTable/Table';
import useSWR from 'swr';
import { getAll } from '@/api';
import { Site } from '@/types/site';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export default function SitesOverview() {
  const {
    data: sites = [],
  } = useSWR<Site[]>('sites', getAll);

  return (
    <div className="container mx-auto py-10">
      <h1>%%Overzicht sites</h1>
      <Button data-cy="site_add_btn"><Link to={'/sites/new'}>Add site</Link></Button>
      <DataTable columns={columns} data={sites} />
    </div>
  );
}
