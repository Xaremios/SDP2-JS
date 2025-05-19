import {WelcomeCard} from '@/dashboard/components/WelcomeCard.tsx';
import useSWR from 'swr';
import {getAll, getAllWithCount, getById} from '@/api';
import {Site, SiteMetric} from '@/types/site.ts';
import {useContext, useEffect, useMemo, useState} from 'react';
import SiteMachineDateFilters from '@/dashboard/components/SiteMachineDateFilters.tsx';
import AsyncData from '@/components/AsyncData.tsx';
import {Machine} from '@/types/machine.ts';
import {ScrapStats} from '@/dashboard/components/ScrapStats.tsx';
import {ProductionTracking} from '@/dashboard/components/ProductionTracking.tsx';
import {HealthStatus} from '@/dashboard/components/HealthStatus.tsx';
import {AmountOfMachines} from '@/dashboard/components/AmountOfMachines.tsx';
import {DowntimeTracking} from '@/dashboard/components/DowntimeTracking.tsx';
import {useTranslation} from 'react-i18next';
import {DateRange} from 'react-day-picker';
import {MachinesInNeed} from '@/dashboard/components/MachinesInNeed.tsx';
import {useNavigate} from 'react-router-dom';
import {UserContext} from '@/contexts/Auth.context';
import SiteStatusFilters from '@/dashboard/components/SiteStatusFilters.tsx';
import MachinesOverview from '@/dashboard/components/MachinesOverview.tsx';
import {MaintenanceHistory} from '@/dashboard/components/MaintenanceHistory.tsx';
import {Maintenance} from '@/types/maintenance.ts';
import {PlannedMaintenances} from '@/dashboard/components/PlannedMaintenances';
import {TopMachinesCard} from '@/dashboard/components/TopMachinesCard';

export function Dashboard() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user } = useContext(UserContext);

  const {
    data: sites = [],
    error: sitesError,
    isLoading: sitesLoading,
  } = useSWR<Site[]>('sites/overview', getAll);

  const [selectedSite, setSelectedSite] = useState<Site>();
  useEffect(() => {
    if (sites.length > 0 && !selectedSite) {
      setSelectedSite(sites[0]);
    }
  }, [sitesLoading, selectedSite, sites]);

  const {
    data: machines = [],
    error: machinesError,
    isLoading: machinesLoading,
  } = useSWR<Machine[]>(selectedSite ? `/machines/sites/${selectedSite.id}?page=1&amount=999999&filterActive=true&filterString=&filterStatus=&filterProductionStatus=` : null, getAll);

  const [selectedMachine, setSelectedMachine] = useState<Machine>();
  useEffect(() => {
    if (machines.length > 0 && !selectedMachine) {
      setSelectedMachine(machines[0]);
    }
  }, [machinesLoading, selectedSite, selectedMachine, machines]);

  const siteMetricDates = useSWR<number[]>(
    selectedSite ? `/sites/${selectedSite.id}/metric/dates` : null,
    getById,
  ).data?.map((unixTimestamp) => new Date(unixTimestamp)) ?? [];

  const [dateRange, setDateRange] = useState<DateRange>();
  useEffect(() => {
    if (siteMetricDates.length > 0 && !dateRange) {
      // Set initial date range to latest date available
      setDateRange({ from: siteMetricDates[0], to: siteMetricDates[0] });
    }
  }, [siteMetricDates, selectedSite, dateRange]);

  const {
    data: siteMetrics = [],
  } = useSWR<SiteMetric[]>(
    selectedSite && dateRange?.from ?
      `/sites/${selectedSite.id}/metrics?startDate=${dateRange.from.getTime()}&endDate=${dateRange.to ? dateRange.to.getTime() : dateRange.from.getTime()}` :
      null,
    getById,
  );

  // Calculate accumulated metrics across the date range
  const aggregatedMetrics = useMemo(() => {
    if (!siteMetrics || siteMetrics.length === 0) {
      return undefined;
    }

    let totalScrap = 0;
    let totalUnitsProduced = 0;
    const machineUnitsMap = new Map<number, number>();
    const machineDowntimeMap = new Map<number, number>();

    siteMetrics.forEach((metric) => {
      totalScrap += metric.scrap || 0;

      metric.machines.forEach((machine) => {
        totalUnitsProduced += machine.unitsProduced || 0;

        const currentUnits = machineUnitsMap.get(machine.id) || 0;
        machineUnitsMap.set(machine.id, currentUnits + (machine.unitsProduced || 0));

        const currentDowntime = machineDowntimeMap.get(machine.id) || 0;
        machineDowntimeMap.set(machine.id, currentDowntime + (machine.downtimeHours || 0));
      });
    });

    let healthiestMachineId = -1;
    let lowestAverageDowntime = Number.MAX_VALUE;

    machineDowntimeMap.forEach((totalDowntime, machineId) => {
      const avgDowntime = totalDowntime / siteMetrics.length;
      if (avgDowntime < lowestAverageDowntime) {
        lowestAverageDowntime = avgDowntime;
        healthiestMachineId = machineId;
      }
    });

    const totalDays = siteMetrics.length;
    const totalMachines = siteMetrics[0].machines.length;
    const totalPossibleUptime = totalDays * totalMachines * 24;
    const totalDowntime = [...machineDowntimeMap.values()].reduce((sum, hours) => sum + hours, 0);
    const healthPercent = (totalPossibleUptime - totalDowntime) / totalPossibleUptime;

    const selectedMachineUnits = selectedMachine ? (machineUnitsMap.get(selectedMachine.id) || 0) : 0;

    return {
      totalScrap,
      totalUnitsProduced,
      selectedMachineUnits,
      healthiestMachineId,
      healthPercent,
    };
  }, [siteMetrics, selectedMachine]);

  const downtimeRecords = useMemo(() => computeDowntimeRecords(siteMetrics), [siteMetrics]);

  const healthiestMachineCode = useMemo(() => {
    if (!aggregatedMetrics?.healthiestMachineId) return '';
    return machines.find((m) => m.id === aggregatedMetrics.healthiestMachineId)?.code || '';
  }, [aggregatedMetrics, machines]);

  const [selectedStatus, setSelectedStatus] = useState({ id: 0, value: 'ALL', name: t('allMachineStatuses') });

  // Filter machines for technician view
  const filteredMachines = useMemo(() => {
    return selectedStatus.value === 'ALL' ? machines : machines.filter((m) => m.productionstatus === selectedStatus.value);
  }, [machines, selectedStatus]);

  const {
    data: technicianMaintenances = { items: [], totalCount: 0 },
  } = useSWR<{ items: Maintenance[]; totalCount: number }>(user?.role === 'TECHNICIAN' ? '/users/me/maintenances?page=1&amount=999999&filterLatest=false' : null, getAllWithCount);

  const {
    data: siteMaintenances = { items: [], totalCount: 0 },
  } = useSWR<{items: Maintenance[],
    totalCount: number}>(
    selectedSite
      ? `/sites/${selectedSite.id}/maintenances?filterLatest=${false}&page=1&amount=999999`
      : null,
    getAllWithCount,
  );

  const healthiestMachines = machines
    .filter((machine) => machine.productionstatus === 'HEALTHY' && machine.status === 'RUNNING')
    .slice(0, 5);

  const failingMachines = machines
    .filter((machine) => machine.productionstatus === 'FAILING' || machine.status !== 'RUNNING')
    .slice(0, 5);

  return (<>
    <title>{t('dashboard')}</title>
    <div className={'p-10 flex gap-6 flex-col'}>
      {/* Filters holder */}
      <AsyncData error={sitesError} loading={sitesLoading}>
        <AsyncData error={machinesError} loading={machinesLoading}>
          <div>
            {(user?.role === 'MANAGER' || user?.role === 'ADMINISTRATOR') ? <SiteMachineDateFilters
              sites={sites} selectedSite={selectedSite}
              setSelectedSite={(site) => {
                setSelectedSite(site);
                setSelectedMachine(undefined);
                setDateRange(undefined);
              }} machines={machines}
              selectedMachine={selectedMachine} setSelectedMachine={setSelectedMachine}
              dateRange={dateRange} setDateRange={setDateRange}/> :
              user?.role === 'TECHNICIAN' || user?.role === 'RESPONSIBLE' ? <SiteStatusFilters
                sites={sites}
                selectedSite={selectedSite}
                setSelectedSite={(site) => {
                  setSelectedSite(site);
                  setSelectedMachine(undefined);
                  setDateRange(undefined);
                }}
                selectedStatus={selectedStatus}
                setSelectedStatus={setSelectedStatus}
              /> : <div></div>
            }
          </div>
        </AsyncData>
      </AsyncData>
      {(user?.role === 'MANAGER' || user?.role === 'ADMINISTRATOR') &&
        <div className={'flex gap-6 flex-wrap'}>
          <WelcomeCard/>
          <ScrapStats
            count={aggregatedMetrics?.totalScrap ?? 0}
            percentage={siteMetrics[0]?.scrapPercentageChange ?? 0}
          />
          <ProductionTracking
            unitsByMachine={aggregatedMetrics?.selectedMachineUnits ?? 0}
            machineCode={selectedMachine?.code ?? ''}
            unitsOnSite={aggregatedMetrics?.totalUnitsProduced ?? 0}
            uptimeDate={dateRange?.from && dateRange?.to ?
              `${new Intl.DateTimeFormat('en-GB').format(dateRange.from)} - ${new Intl.DateTimeFormat('en-GB').format(dateRange.to)}` :
              dateRange?.from ? new Intl.DateTimeFormat('en-GB').format(dateRange.from) : ''}
            uptimePercent={aggregatedMetrics?.healthPercent ?? 0}
          />
          <AmountOfMachines amountOfMachines={machines.length}/>
          <HealthStatus
            healthPercent={aggregatedMetrics?.healthPercent ?? 0}
            healthiestMachineCode={healthiestMachineCode}
          />
          {Object.values(downtimeRecords).length > 0 && <DowntimeTracking downtimeRecords={downtimeRecords}/>}
        </div>
      }
      {(user?.role === 'TECHNICIAN' || user?.role === 'RESPONSIBLE') &&
          <div className={'flex gap-6 flex-wrap'}>
            <WelcomeCard/>
            <MachinesInNeed
              count={machines.filter((m) => m.productionstatus === 'NEEDS_MAINTENANCE').length}
              onShowMachines={() => selectedSite && navigate(`/sites/${selectedSite.id}?filterProductionStatus=NEEDS_MAINTENANCE`)}
            />
            {user.role === 'TECHNICIAN' ?
              <>
                <MaintenanceHistory
                  maintenances={technicianMaintenances.items}
                />
                <PlannedMaintenances
                  siteName={selectedSite?.name ?? ''}
                  maintenances={siteMaintenances.items
                    .filter((maintenance) => new Date(maintenance.maintenancedate) > new Date(2020, 1, 1))}
                />
              </> :
              <>
                <TopMachinesCard
                  title="healthiestMachines"
                  subtitle="top5"
                  machines={healthiestMachines}
                  color="green"
                />
                <TopMachinesCard
                  title="failingMachines"
                  subtitle="worst5"
                  machines={failingMachines}
                  color="red"
                />
              </>
            }
            <MachinesOverview filteredMachines={filteredMachines}/>
          </div>
      }
    </div>
  </>);
}

function computeDowntimeRecords(siteMetrics?: SiteMetric[]): Record<string, number> {
  if (!siteMetrics || siteMetrics.length === 0) {
    return {};
  }

  const downtimeRecords: Record<string, number> = {}; // Record is TS' equivalent of a Dictionary/Map in other languages

  siteMetrics.forEach((siteMetric) =>
    siteMetric.machines.forEach((machine) =>
      downtimeRecords[siteMetric.date] = (downtimeRecords[siteMetric.date] || 0) + (machine.downtimeHours || 0),
    ),
  );

  return downtimeRecords;
}
