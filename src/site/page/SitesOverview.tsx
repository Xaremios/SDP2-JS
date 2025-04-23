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
    
    <div className="container w-auto fullheight">
      <div className="h-lvh w-lvw p-6 lg:p-18 bg-gray-50">
        <DataTable columns={columns} data={sites} />
      </div>
    </div>
  );
}
