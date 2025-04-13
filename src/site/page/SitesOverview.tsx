import { columns } from '../components/SitesTable/Columns';
import { DataTable } from '../components/SitesTable/Table';
import useSWR from 'swr';
import { getAll } from '@/api';
import { Site } from '@/types/site';

export default function SitesOverview() {
  const {
    data: sites = [],
  } = useSWR<Site[]>('sites', getAll);

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={sites} />
    </div>
  );
}
