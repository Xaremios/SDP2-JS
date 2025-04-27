import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { DataTable } from '../components/MachinesTable/Table';
import { columns } from '../components/MachinesTable/Columns';
import { machineStatus } from '@/utils/machineStatus.ts';
import { Button } from '@/components/ui/button';
import { FilePenIcon } from 'lucide-react';

import AsyncData from '@/components/AsyncData.tsx';
import useSWR from 'swr';
import { getById, getAll } from '@/api';
import { Machine } from '@/types/machine';

export default function SiteDetails() {

  const { id } = useParams();
  const numericId = id && !isNaN(Number(id)) ? Number(id) : null;

  const { 
    data: site, 
    isLoading: isLoadingSites, 
    error: errorSites, 
  } = useSWR(numericId ? `sites/${id}` : null, getById);

  const {
    data: machines = [],
    isLoading: isLoadingMachines,
    error: errorMachines,
  } = useSWR<Machine[]>(`/machines/sites/${id}`, getAll);

  /*const { trigger: saveMachine, error: saveError } = useSWRMutation('machines', save);*/

  const allMachinesRunning = machines.every((machine) => machine.status === machineStatus.RUNNING);

  return (
    <div className="container w-auto fullheight">
      <AsyncData 
        loading={isLoadingSites || isLoadingMachines}
        error={errorSites || errorMachines}
      >
        <div className="flex flex-col lg:flex-row h-lvh w-lvw">
          {/* Sidebar */}
          <div className="w-full lg:w-[40%] lg:min-w-1/3 xl:min-w-1/4 bg-white p-6 lg:p-10 text-left">
            <button
              data-cy="go-back-button"
              onClick={() => window.history.back()}
              className="text-sm text-gray-300 hover:underline cursor-pointer font-medium pb-3"
            > ← %%Ga terug </button>

            <div className="flex items-center pb-6">
              <h2 className="text-3xl font-bold">{site?.name}</h2>
              <div className={`w-5 h-5 mt-0.5 rounded-full ml-3 mr-2 min-w-5
                ${allMachinesRunning ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <Link data-cy="edit-site-button" to={`/sites/${id}/edit`} onClick={(e) => e.stopPropagation()}>
                <Button variant='destructive' size='icon' className="cursor-pointer w-7.5 h-7.5 bg-red-700">
                  <FilePenIcon />
                </Button>
              </Link>
            </div>

            <div className="text-sm text-gray-400 italic pb-8" data-cy="site-address">
              <p>
                {site?.street} {site?.streetnumber}
                {site?.box ? ` Bus ${site.box}` : ''}, {site?.zipcode} {site?.city}
              </p>
            </div>

            <div className="w-full h-80 bg-gray-300 flex items-center justify-center text-gray-500">
              <img data-cy="site-image"
                src="../../../src/assets/images/site-placeholder.jpg"
                alt="Description of image"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h3 className="text-sm text-gray-700 pt-8 font-normal"
                data-cy="responsible-heading">%%Verantwoordelijke:</h3>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-red-700 text-red-300 rounded-sm flex items-center 
                  justify-center text-sm font-medium p-5 my-2 mr-3">
                  {site?.responsible?.firstname?.charAt(0)}.{site?.responsible?.lastname?.charAt(0)}.
                </div>
                <p className="text-sm font-bold text-gray-600">
                  {site?.responsible?.firstname} {site?.responsible?.lastname}
                </p>
              </div>
            </div>
            <Button data-cy="consult-maintenance-button" className="cursor-pointer bg-blue-500 hover:bg-blue-400 mt-8">
              %%Onderhouden raadplegen
            </Button>
          </div>

          {/* Main content - table */}
          <div className="w-full bg-gray-50 p-6 lg:p-10 h-auto" data-cy="machines-table">
            <DataTable 
              columns={columns} 
              data={machines}
              /*saveMachine={saveMachine}*/ />
          </div>
        </div>
      </AsyncData>
    </div>
  );
}
