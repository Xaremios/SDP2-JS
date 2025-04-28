import {useParams, useSearchParams} from 'react-router-dom';
import { Link } from 'react-router-dom';
import { DataTable } from '../components/MachinesTable/Table';
import { columns } from '../components/MachinesTable/Columns';
import { machineStatus } from '@/utils/machineStatus.ts';
import { Button } from '@/components/ui/button';
import { FilePenIcon } from 'lucide-react';

import AsyncData from '@/components/AsyncData.tsx';
import useSWR from 'swr';
import { getById, getAllWithCount } from '@/api';
import { Machine } from '@/types/machine';
import { useEffect, useState } from 'react';

export default function SiteDetails() {

  const { id } = useParams();
  const numericId = id && !isNaN(Number(id)) ? Number(id) : null;

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const { pageIndex, pageSize } = pagination;

  const { 
    data: site, 
    isLoading: isLoadingSites, 
    error: errorSites, 
  } = useSWR(numericId ? `sites/${id}` : null, getById);

  const {
    data,
    isLoading: isLoadingMachines,
    error: errorMachines,
  } = useSWR<{items: Machine[], totalCount: number}>(`/machines/sites/${id}?page=${pageIndex + 1}&amount=${pageSize}`,
    getAllWithCount);

  const machines: Machine[] = data?.items ?? [];
  const totalCount: number = data?.totalCount ?? 0;
  const pageCount = Math.ceil(totalCount / pageSize);

  /*const { trigger: saveMachine, error: saveError } = useSWRMutation('machines', save);*/

  // this should be an api call. right now this would need fetching of every single machine, which is not recommended
  // GET /api/site/1/machine/allRunning
  const allMachinesRunning = machines.every((machine) => machine.status === machineStatus.RUNNING);
  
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
    const amountParam = parseInt(searchParams.get('amount') || '1', 10);

    setPagination({
      pageIndex: pageParam - 1,
      pageSize: amountParam,
    });
  }, []);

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
              onClick={() => window.history.back()}
              className="text-sm text-gray-300 hover:underline cursor-pointer font-medium pb-3"
            > ← %%Ga terug </button>

            <div className="flex items-center pb-6">
              <h2 className="text-3xl font-bold">{site?.name}</h2>
              <div className={`w-5 h-5 mt-0.5 rounded-full ml-3 mr-2 min-w-5
                ${allMachinesRunning ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <Link to={`/sites/${id}/edit`} onClick={(e) => e.stopPropagation()}>
                <Button variant='destructive' size='icon' className="cursor-pointer w-7.5 h-7.5 bg-red-700">
                  <FilePenIcon />
                </Button>
              </Link>
            </div>

            <div className="text-sm text-gray-400 italic pb-8">
              <p>
                {site?.street} {site?.streetnumber}
                {site?.box ? ` Bus ${site.box}` : ''}, {site?.zipcode} {site?.city}
              </p>
            </div>

            <div className="w-full h-80 bg-gray-300 flex items-center justify-center text-gray-500">
              <img
                src="../../../src/assets/images/site-placeholder.jpg"
                alt="Description of image"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h3 className="text-sm text-gray-700 pt-8 font-normal">%%Verantwoordelijke:</h3>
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
            <Button className="cursor-pointer bg-blue-500 hover:bg-blue-400 mt-8">
              %%Onderhouden raadplegen
            </Button>
          </div>

          {/* Main content - table */}
          <div className="w-full bg-gray-50 p-6 lg:p-10 h-auto">
            <DataTable 
              columns={columns} 
              data={machines}
              pageCount={pageCount}
              pagination={pagination}
              onPaginationChange={setPagination}
              /*saveMachine={saveMachine}*/ />
          </div>
        </div>
      </AsyncData>
    </div>
  );
}
