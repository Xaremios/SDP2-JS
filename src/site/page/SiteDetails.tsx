import { useParams, useSearchParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { DataTable as MachineTable } from '../components/MachinesTable/Table';
import { DataTable as MaintenanceTable } from '../components/MaintenancesTable/Table';
import { useMachineColumns } from '../components/MachinesTable/Columns';
import { useMaintenanceColumns } from '../components/MaintenancesTable/Columns';
import { machineStatus } from '@/utils/machineStatus.ts';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FilePenIcon } from 'lucide-react';
import { useDebounce } from 'use-debounce';

import AsyncData from '@/components/AsyncData.tsx';
import useSWR from 'swr';
import { getById, getAllWithCount, save } from '@/api';
import { Machine } from '@/types/machine';
import { Maintenance } from '@/types/maintenance';
import { useEffect, useState } from 'react';
import { DataTableFilters as MaintenanceDataTableFilters } from '../components/MaintenancesTable/DataTableFilters';
import { DataTableFilters as MachineDataTableFilters } from '../components/MachinesTable/DataTableFilters';
import { useTranslation } from 'react-i18next';
import useSWRMutation from 'swr/mutation';
import FloorPlanSvg from '@/assets/maps/plattegrond_site1.svg?raw';
import FloorPlan from '../components/FloorPlan';
import SitePlaceholder from '@/assets/images/site-placeholder.jpg';

export default function SiteDetails() {
  const { t } = useTranslation();

  const maintenanceColumns = useMaintenanceColumns();
  const { id } = useParams();
  const numericId = id && !isNaN(Number(id)) ? Number(id) : null;

  const [filterActive, setFilterActive] = useState<boolean>(true);
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [filterProductionStatus, setFilterProductionStatus] = useState<string>('');
  const [filterMaintenanceStatus, setFilterMaintenanceStatus] = useState<string>('');
  const [filterLatest, setFilterLatest] = useState<boolean>(false);
  
  const [machineFilterString, setMachineFilterString] = useState<string>('');
  const [debouncedMachineFilterString] = useDebounce(machineFilterString, 300);
  const [maintenanceFilterString, setMaintenanceFilterString] = useState<string>('');
  const [debouncedMaintenanceFilterString] = useDebounce(maintenanceFilterString, 300);

  const [machinePagination, setMachinePagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const { pageIndex: machinePageIndex, pageSize: machinePageSize } = machinePagination;

  const [maintenancePagination, setMaintenancePagination] = useState({
    pageIndex: 0,
    pageSize: 5,
  });
  const { pageIndex: maintenancePageIndex, pageSize: maintenancePageSize } = maintenancePagination;

  const {
    data: site,
    isLoading: isLoadingSites,
    error: errorSites,
  } = useSWR(numericId ? `sites/${id}` : null, getById);

  const {
    data: allMachinesRunning,
    isLoading: isLoadingAllRunning,
    error: errorAllRunning,
  } = useSWR(numericId ? `sites/${id}/machine/allRunning` : null, getById);

  const {
    data: machinesFloorPlan,
    isLoading: isLoadingMachinesFloorPlan,
    error: errorMachinesFloorPlan,
  } = useSWR(numericId ? `machines/sites/${id}/coordinates` : null, getById);

  const {
    data: machineData,
    isLoading: isLoadingMachines,
    error: errorMachines,
    mutate: mutateMachines,
  } = useSWR<{items: Machine[], totalCount: number}>(
    `/machines/sites/${id}?filterActive=${filterActive}&filterString=${debouncedMachineFilterString}&
filterStatus=${filterStatus}&filterProductionStatus=${filterProductionStatus}&page=${machinePageIndex + 1}&amount=${machinePageSize}`,
    getAllWithCount);

  const {
    data: maintenanceData,
    isLoading: isLoadingMaintenances,
    error: errorMaintenances,
  } = useSWR<{items: Maintenance[], 
    totalCount: number}>(`/sites/${id}/maintenances?filterLatest=${filterLatest}&filterString=${debouncedMaintenanceFilterString}&
status=${filterMaintenanceStatus}&page=${maintenancePageIndex + 1}&amount=${maintenancePageSize}`, getAllWithCount);

  const machines: Machine[] = machineData?.items ?? [];
  const totalMachinesCount: number = machineData?.totalCount ?? 0;
  const machinePageCount = Math.ceil(totalMachinesCount / machinePageSize);

  const maintenances: Maintenance[] = maintenanceData?.items ?? [];
  const totalMaintenancesCount: number = maintenanceData?.totalCount ?? 0;
  const maintenancePageCount = Math.ceil(totalMaintenancesCount / maintenancePageSize);

  const { trigger: saveMachine, error: saveError } = useSWRMutation<void, unknown, string, {id?: number, status: machineStatus}>('machines', save);

  const machineColumns = useMachineColumns(saveMachine, mutateMachines);

  // this should be an api call. right now this would need fetching of every single machine, which is not recommended
  // GET /api/site/1/machine/allRunning
  //const allMachinesRunning = machines.every((machine) => machine.status === machineStatus.RUNNING);

  const [searchParams, setSearchParams] = useSearchParams();

  // Sync pagination state to URL params
  useEffect(() => {
    const nextPage    = (machinePageIndex + 1).toString();
    const nextAmount  = machinePageSize.toString();
    const currentPage = searchParams.get('machinePage');
    const currentAmt  = searchParams.get('machineAmount');

    // only if different
    if (currentPage !== nextPage || currentAmt !== nextAmount) {
      const p = new URLSearchParams(searchParams);
      p.set('machinePage', nextPage);
      p.set('machineAmount', nextAmount);
      setSearchParams(p, { replace: true });
    }
  }, [machinePageIndex, machinePageSize, searchParams, setSearchParams]);
  
  useEffect(() => {
    const nextPage    = (maintenancePageIndex + 1).toString();
    const nextAmount  = maintenancePageSize.toString();
    const currentPage = searchParams.get('maintenancePage');
    const currentAmt  = searchParams.get('maintenanceAmount');

    if (currentPage !== nextPage || currentAmt !== nextAmount) {
      const p = new URLSearchParams(searchParams);
      p.set('maintenancePage', nextPage);
      p.set('maintenanceAmount', nextAmount);
      setSearchParams(p, { replace: true });
    }
  }, [maintenancePageIndex, maintenancePageSize, searchParams, setSearchParams]);

  // Sync pagination state when opening the page
  useEffect(() => {
    const mPage  = parseInt(searchParams.get('machinePage')    ?? '1', 10);
    const mSize  = parseInt(searchParams.get('machineAmount')  ?? '10', 10);
    const mtPage = parseInt(searchParams.get('maintenancePage')?? '1', 10);
    const mtSize = parseInt(searchParams.get('maintenanceAmount')?? '10', 10);

    setMachinePagination({ pageIndex: mPage - 1, pageSize: mSize });
    setMaintenancePagination({ pageIndex: mtPage - 1, pageSize: mtSize });
  }, []);

  useEffect(() => {
    const filterProductionStatusParam = searchParams.get('filterProductionStatus');
    if (filterProductionStatusParam && filterProductionStatusParam !== filterProductionStatus) {
      setFilterProductionStatus(filterProductionStatusParam);
    }
  }, []);

  return (
    <AsyncData
      loading={isLoadingSites || isLoadingAllRunning}
      error={errorSites || errorAllRunning || saveError}
    >
      <div className="flex flex-col lg:flex-row">
        {/* Sidebar */}
        <div className="lg:w-1/3 xl:w-1/4 bg-white lg:p-10 text-left flex flex-col">
          <div className="order-1 lg:order-2 w-full h-50 lg:h-80 bg-gray-300
              flex items-center justify-center text-gray-500">
            <img
              data-cy="site-image"
              src={SitePlaceholder}
              alt="Description of image"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="order-2 lg:order-1 px-10 pt-8 lg:px-0 lg:pt-6">
            <button
              data-cy="go-back-button"
              onClick={() => window.history.back()}
              className="text-sm text-gray-300 hover:underline cursor-pointer font-medium pb-3"
            > ← {t('goBack')} </button>

            <div className="flex items-center pb-3 lg:pb-6">
              <h2 className="text-3xl font-bold">{site?.name}</h2>
              <div className={`w-5 h-5 mt-0.5 rounded-full ml-3 mr-2 min-w-5
                ${allMachinesRunning?.allRunning ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <Link data-cy="edit-site-button" to={`/sites/${id}/edit`} onClick={(e) => e.stopPropagation()}>
                <Button variant='destructive' size='icon' className="cursor-pointer w-7.5 h-7.5 bg-red-700">
                  <FilePenIcon />
                </Button>
              </Link>
            </div>

            <div className="text-sm text-gray-400 italic lg:pb-8" data-cy="site-address">
              <p>
                {site?.street} {site?.streetnumber}
                {site?.box ? ` Bus ${site.box}` : ''}, {site?.zipcode} {site?.city}
              </p>
            </div>
          </div>
          {/* Responsible/Actions Section */}
          <div className="order-3 lg:order-3 p-10 lg:p-0 lg:py-5 flex flex-col md:flex-row lg:flex-col">
            <div className="md:mr-auto lg:mr-0">
              <h3 className="text-sm text-gray-700 lg:pt-8 font-normal"
                data-cy="responsible-heading">{t('responsible')}:</h3>
              <div className="flex items-center space-x-2 bg-gray-100 md:bg-transparent p-4 py-3 md:p-0 mt-4 md:mt-0
                rounded-xl md:rounded-none">
                <div className="w-8 h-8 bg-red-700 text-red-300 rounded-sm flex items-center
                  justify-center text-sm font-medium p-5 my-2 mr-3">
                  {site?.responsible?.firstname?.charAt(0)}.{site?.responsible?.lastname?.charAt(0)}.
                </div>
                <p className="text-sm font-bold text-gray-600">
                  {site?.responsible?.firstname} {site?.responsible?.lastname}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main content - table */}
        <div className="p-10 lg:w-2/3 xl:w-3/4 bg-gray-50 lg:pb-10 pb-30">
          <Tabs defaultValue="machines">
            <TabsList className="flex space-x-4 mb-4">
              <TabsTrigger value="machines">{t('machines')}</TabsTrigger>
              <TabsTrigger value="maintenances" data-cy="maintenance_tab">{t('maintenances')}</TabsTrigger>
              <TabsTrigger value="floorplan">{t('floorplan')}</TabsTrigger>
            </TabsList>

            {/* Machines Tab Content */}
            <TabsContent value="machines" data-cy="machines-table">
              <MachineDataTableFilters
                filterActive={filterActive}
                filterProductionStatus={filterProductionStatus}
                filterStatus={filterStatus}
                filterString={machineFilterString}
                onFilterActiveChange={setFilterActive}
                onFilterProductionStatusChange={setFilterProductionStatus}
                onFilterStatusChange={setFilterStatus}
                onFilterStringChange={setMachineFilterString}
              />
              <AsyncData loading={isLoadingMachines} error={errorMachines}>
                <MachineTable
                  columns={machineColumns}
                  data={machines}
                  pageCount={machinePageCount}
                  pagination={machinePagination}
                  onPaginationChange={setMachinePagination}
                  siteId={id}
                  /*saveMachine={saveMachine}*/
                />
              </AsyncData>
            </TabsContent>

            {/* Maintenances Tab Content */}
            <TabsContent value="maintenances">
              <MaintenanceDataTableFilters
                filterLatest={filterLatest}
                filterMaintenanceStatus={filterMaintenanceStatus}
                filterString={maintenanceFilterString}
                onFilterLatestChange={setFilterLatest}
                onFilterMaintenanceStatusChange={setFilterMaintenanceStatus}
                onFilterStringChange={setMaintenanceFilterString}
              />
              <AsyncData loading={isLoadingMaintenances} error={errorMaintenances}>
                <MaintenanceTable 
                  columns={maintenanceColumns} 
                  data={maintenances}
                  pageCount={maintenancePageCount}
                  pagination={maintenancePagination}
                  onPaginationChange={setMaintenancePagination}
                />
              </AsyncData>
            </TabsContent>

            {/* Floor Plan Tab Content */}
            <TabsContent value="floorplan">
              <AsyncData loading={isLoadingMachinesFloorPlan} error={errorMachinesFloorPlan}>
                <div className='w-[100%] lg:w-[75%] xl:w-[55%] 2xl:w-[45%]'>
                  <FloorPlan floorplanSvg={FloorPlanSvg} machines={machinesFloorPlan} siteId={id}></FloorPlan>
                </div>
              </AsyncData>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </AsyncData>
  );
}
