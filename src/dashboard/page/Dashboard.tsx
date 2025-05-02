import {WelcomeCard} from "@/dashboard/components/WelcomeCard.tsx";
import useSWR from "swr";
import {getAll, getById} from "@/api";
import {Site, SiteMetric} from "@/types/site.ts";
import {useEffect, useMemo, useState} from "react";
import MetricFilters from "@/dashboard/components/MetricFilters.tsx";
import AsyncData from "@/components/AsyncData.tsx";
import {Machine} from "@/types/machine.ts";
import {ScrapStats} from "@/dashboard/components/ScrapStats.tsx";
import {ProductionTracking} from "@/dashboard/components/ProductionTracking.tsx";
import {HealthStatus} from "@/dashboard/components/HealthStatus.tsx";
import {AmountOfMachines} from "@/dashboard/components/AmountOfMachines.tsx";
import {DowntimeTracking} from "@/dashboard/components/DowntimeTracking.tsx";

export function Dashboard() {
    const {
        data: sites = [],
        error: sitesError,
        isLoading: sitesLoading,
    } = useSWR<Site[]>('sites?page=1&amount=999999', getAll);

    const [selectedSite, setSelectedSite] = useState<Site>();
    useEffect(() => {
        if (sites.length > 0 && !selectedSite) {
            setSelectedSite(sites[0]);
        }
    }, [sitesLoading]);

    const {
        data: machines = [],
        error: machinesError,
        isLoading: machinesLoading,
    } = useSWR<Machine[]>(selectedSite ? `/machines/sites/${selectedSite.id}?page=1&amount=999999` : null, getAll);

    const [selectedMachine, setSelectedMachine] = useState<Machine>();
    useEffect(() => {
        if (machines.length > 0 && !selectedMachine) {
            setSelectedMachine(machines[0]);
        }
    }, [machinesLoading, selectedSite]);

    const siteMetricDates = useSWR<number[]>(
        selectedSite ? `/sites/${selectedSite.id}/metric/dates` : null,
        getById
    ).data?.map(unixTimestamp => new Date(unixTimestamp)) ?? [];

    const [date, setDate] = useState<Date>();
    useEffect(() => {
        if (siteMetricDates && !date) {
            setDate(siteMetricDates[0])
        }
    }, [siteMetricDates, selectedSite]);

    const {
        data: siteMetric,
    } = useSWR<SiteMetric>(
        selectedSite && date ? `/sites/${selectedSite.id}/metric?date=${date.getTime()}` : null,
        getById
    );

    const machineMetric = useMemo(() =>
        siteMetric?.machines?.find(machine => machine.id === selectedMachine?.id), [siteMetric, selectedMachine]
    );

    let siteMetrics = useSWR<SiteMetric[]>(
        selectedSite ? `/sites/${selectedSite.id}/metrics` : null,
        getById
    ).data;

    const downtimeRecords = useMemo(() => computeDowntimeRecords(siteMetrics), [siteMetric]);


    return (<>
        <title>%%Dashboard</title>
        <div className={"p-10 flex gap-6 flex-col"}>
            <div className={"flex gap-6 flex-wrap"}>
                <WelcomeCard/>
                {/* Filters holder */}
                <AsyncData error={sitesError} loading={sitesLoading}>
                    <AsyncData error={machinesError} loading={machinesLoading}>
                        <div>
                            <MetricFilters sites={sites} selectedSite={selectedSite}
                                           setSelectedSite={site => {
                                               setSelectedSite(site);
                                               setSelectedMachine(undefined);
                                               setDate(undefined);
                                           }} machines={machines}
                                           selectedMachine={selectedMachine} setSelectedMachine={setSelectedMachine}
                                           date={date} setDate={setDate}/>
                        </div>
                    </AsyncData>
                </AsyncData>
            </div>
            <div className={"flex gap-8 flex-wrap"}>
                <ScrapStats count={siteMetric?.scrap ?? 0} percentage={siteMetric?.scrapPercentageChange ?? 0}/>
                <ProductionTracking unitsByMachine={machineMetric?.unitsProduced ?? 0}
                                    machineName={machineMetric?.id ?? 0}
                                    unitsOnSite={siteMetric?.machines?.reduce((sum, machine) =>
                                        sum + machine.unitsProduced, 0) ?? 0}
                                    uptimeDate={new Intl.DateTimeFormat('en-GB').format(date)}
                                    uptimePercent={Math.random()}/>
                {/* If the site metric is falsy, return 0 otherwise; map the list of machines inside `siteMetric` to a list of numbers representing the amount of hours of uptime per machine. Each number is then divided by 24 to get the uptime as a percentage for a given machine on one day. These percentages then get summed and divided by the amount of machines to obtain the average uptime of the site, based on the uptime of all the machines on said site */}
                <HealthStatus
                    healthPercent={siteMetric ? siteMetric.machines.map(machine => (24 - machine.downtimeHours) / 24).reduce((sum, uptime) => sum + uptime) / siteMetric.machines.length : 0}
                    healthiestMachine={machineMetric}/>
                <AmountOfMachines amountOfMachines={machines.length}/>
                {Object.values(downtimeRecords).length && <DowntimeTracking downtimeRecords={downtimeRecords}/>}
            </div>
        </div>
    </>);
}

function computeDowntimeRecords(siteMetrics?: SiteMetric[]): Record<string, number> {
    if (!siteMetrics) {
        return {};
    }

    const downtimeRecords: Record<string, number> = {}; // Record is TS' equivalent of a Dictionary/Map in other languages

    siteMetrics.forEach(siteMetric =>
        siteMetric.machines.forEach(machine =>
            downtimeRecords[siteMetric.date] = (downtimeRecords[siteMetric.date] || 0) + machine.downtimeHours
        )
    );

    return downtimeRecords;
}