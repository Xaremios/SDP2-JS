import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { DataTable } from '../components/MachinesTable/Table';
import { columns } from '../components/MachinesTable/Columns';
import { machineStatus } from '@/utils/machineStatus.ts';
import { Button } from '@/components/ui/button';
import { FilePenIcon } from 'lucide-react';

import AsyncData from '../components/AsyncData.tsx';
import useSWR from 'swr';
import { getById } from '@/api';
import MACHINE_DATA from '../../api/mock_data.ts';
/*import { Machine } from '@/types/machine';*/

export default function SiteDetails() {

  const { id } = useParams();
  const numericId = id && !isNaN(Number(id)) ? Number(id) : null;

  const { 
    data: site, 
    isLoading: isLoadingSites, 
    error: errorSites, 
  } = useSWR(numericId ? `sites/${id}` : null, getById);

  /*
  const {
    data: machines = [],
    isLoading: isLoadingMachines,
    error: errorMachines,
  } = useSWR<Machine[]>('machines', getAll);
  const { trigger: saveMachine, error: saveError } = useSWRMutation('machines', save);*/

  const allMachinesRunning = MACHINE_DATA.every((machine) => machine.status === machineStatus.RUNNING);

  return (
    <div className="container">
      <AsyncData 
        loading={isLoadingSites} 
        error={errorSites}
      >
        <div className="flex">
          {/* Sidebar */}
          <div className="w-1/3 bg-gray-500 p-10">
            <button
              onClick={() => window.history.back()}
              className="text-sm text-blue-600 hover:underline"
            > ← %%Ga terug </button>

            <div className="flex items-center">
              <h2 className="text-2xl font-bold">{site?.name}</h2>
              <div className={`w-4 h-4 rounded-full mr-2 ${allMachinesRunning ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <Link to={`/sites/${id}/edit`} onClick={(e) => e.stopPropagation()}>
                <Button variant='outline' size='icon'>
                  <FilePenIcon />
                </Button>
              </Link>
            </div>

            <div className="text-sm text-gray-700">
              <p>
                {site?.street} {site?.streetnumber}
                {site?.box ? ` Bus ${site.box}` : ''}, {site?.zipcode} {site?.city}
              </p>
            </div>

            <div className="w-full h-50 bg-gray-300 flex items-center justify-center text-gray-500">
              <img
                src="../../../vite.svg" // Vervang dit met de juiste afbeelding URL
                alt="Description of image"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600">%%Verantwoordelijke</h3>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-white rounded-sm flex items-center justify-center text-sm font-bold">
                  {site?.responsible?.firstname?.charAt(0)}.{site?.responsible?.lastname?.charAt(0)}.
                </div>
                <p className="text-sm font-semibold text-gray-600">
                  {site?.responsible?.firstname} {site?.responsible?.lastname}
                </p>
              </div>
            </div>

            <button className="bg-blue-600 text-white hover:bg-blue-700 transition">
              %%Onderhouden raadplegen
            </button>
          </div>

          {/* Main content - table */}
          <div className="flex-1 bg-gray-50 p-10">
            <DataTable 
              columns={columns} 
              data={MACHINE_DATA}
              /*saveMachine={saveMachine}*/ />
          </div>
        </div>
      </AsyncData>
    </div>
  );
}