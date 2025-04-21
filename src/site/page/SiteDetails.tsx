import { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { DataTable } from '../components/MachinesTable/Table';
import { columns } from '../components/MachinesTable/Columns';
import { machineStatus } from '@/utils/machineStatus.ts';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { FilePenIcon } from 'lucide-react';

import AsyncData from '../components/AsyncData.tsx';
import useSWR from 'swr';
import { getById } from '@/api';
import MACHINE_DATA from '../../api/mock_data.ts';
import { productionStatus } from '@/utils/productionStatus.ts';
/*import { Machine } from '@/types/machine';*/

export default function SiteDetails() {

  const { id } = useParams();
  console.log('URL param id:', id);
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
  const [search, setSearch] = useState<string>('');
  const [isActive, setIsActive] = useState<boolean>(true);
  const [productionStatusFilter, setProductionStatusFilter] = useState<string>('all');

  const filteredMachines = useMemo(
    () =>
      MACHINE_DATA.filter((m) => {
        const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase());
        const matchesActive = isActive ? m.status === machineStatus.RUNNING : m.status !== machineStatus.RUNNING;
        const matchesPStatus = productionStatusFilter === 'all'
          ? true
          : m.productionstatus === productionStatusFilter;
        return matchesSearch && matchesActive && matchesPStatus;
      }),
    [search, isActive, productionStatusFilter],
  );

  return (
    <div className="container">
      <AsyncData 
        loading={isLoadingSites} 
        error={errorSites}
      >
        <div className="flex">
          {/* Sidebar */}
          <div className="w-1/3 bg-gray-500 p-10">
            <button data-cy="go-back-button"
              onClick={() => window.history.back()}
              className="text-sm text-blue-600 hover:underline"
            > ← %%Ga terug </button>

            <div className="flex items-center">
              <h2 className="text-2xl font-bold">{site?.name}</h2>
              <div className={`w-4 h-4 rounded-full mr-2 ${allMachinesRunning ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <Link data-cy="edit-site-button" to={`/sites/${id}/edit`} onClick={(e) => e.stopPropagation()}>
                <Button variant='outline' size='icon'>
                  <FilePenIcon />
                </Button>
              </Link>
            </div>

            <div className="text-sm text-gray-700" data-cy="site-address">
              <p>
                {site?.street} {site?.streetnumber}
                {site?.box ? ` Bus ${site.box}` : ''}, {site?.zipcode} {site?.city}
              </p>
            </div>

            <div className="w-full h-50 bg-gray-300 flex items-center justify-center text-gray-500">
              <img data-cy="site-image"
                src="../../../vite.svg" // Vervang dit met de juiste afbeelding URL
                alt="Description of image"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600" data-cy="responsible-heading">%%Verantwoordelijke</h3>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-white rounded-sm flex items-center justify-center text-sm font-bold">
                  {site?.responsible?.firstname?.charAt(0)}.{site?.responsible?.lastname?.charAt(0)}.
                </div>
                <p className="text-sm font-semibold text-gray-600">
                  {site?.responsible?.firstname} {site?.responsible?.lastname}
                </p>
              </div>
            </div>

            <button data-cy="consult-maintenance-button" 
                    className="bg-blue-600 text-white hover:bg-blue-700 transition">
              %%Onderhouden raadplegen
            </button>
          </div>

          {/* Main content - table */}
          <div className="flex-1 bg-gray-50 p-10" data-cy="machines-section">
            <div className="mb-4 flex items-center justify-between space-x-3">
              <div className="flex items-center space-x-2">
                <label htmlFor="active-switch" className="text-sm font-semibold">%%Actief:</label>
                <Switch
                  id="active-switch"
                  data-cy="active-switch"
                  checked={isActive}
                  onCheckedChange={() => setIsActive((prev) => !prev)}
                />
              </div>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                data-cy="search-input"
                placeholder="Zoek machines..."
                className="w-full p-2 border rounded"
              />
              <div className="flex items-center space-x-2">
                <label htmlFor="status-filter" className="text-sm font-semibold">%%Productiestatus:</label>
                <select
                  id="production-status-filter"
                  id="production-status-filter" data-cy="status-filter-select"
                  value={productionStatusFilter}
                  onChange={(e) => setProductionStatusFilter(e.target.value)}
                  className="w-full p-2 border rounded mt-2"
                >
                  <option value="all">%%Alle</option>
                  {Object.keys(productionStatus).map((status) => (
                    <option key={status} value={productionStatus[status as keyof typeof productionStatus]}>
                      {productionStatus[status as keyof typeof productionStatus]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <DataTable 
              columns={columns} 
              data={filteredMachines}
              /*saveMachine={saveMachine}*/ />
          </div>
        </div>
      </AsyncData>
    </div>
  );
}