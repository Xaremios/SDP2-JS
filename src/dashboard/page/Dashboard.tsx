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

export function Dashboard() {
    const {
        data: sites = [],
        error: sitesError,
        isLoading: sitesLoading,
    } = useSWR<Site[]>('sites', getAll);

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
    } = useSWR<Machine[]>(selectedSite ? `/machines/sites/${selectedSite.id}` : null, getAll);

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
            <div className={"flex gap-8"}>
                <ScrapStats count={siteMetric?.scrap ?? 0} percentage={siteMetric?.scrapPercentageChange ?? 0}/>
                <ProductionTracking unitsByMachine={machineMetric?.unitsProduced ?? 0}
                                    machineName={machineMetric?.id ?? 0}
                                    unitsOnSite={siteMetric?.machines?.reduce((sum, machine) =>
                                        sum + machine.unitsProduced, 0) ?? 0}
                                    uptimeDate={new Intl.DateTimeFormat('en-GB').format(date)}
                                    uptimePercent={Math.random()}/>
            </div>
        </div>
    </>);
}