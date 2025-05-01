import {WelcomeCard} from "@/dashboard/components/WelcomeCard.tsx";
import useSWR from "swr";
import {getById} from "@/api";
import {SiteWithMetric} from "@/types/site.ts";

export function Dashboard() {
    const {
        data: siteMetricDates,
    } = useSWR<number[]>(
        `/sites/1/metric/dates`,
        getById
    );

    const {
        data: siteMetricData,
    } = useSWR<SiteWithMetric>(
        siteMetricDates ? `/sites/1/metric?date=${siteMetricDates[0]}` : null,
        getById
    );

    console.log(siteMetricDates)
    console.log(siteMetricData)

    return (<>
        <title>%%Dashboard</title>
        <div title="container">
            <WelcomeCard />
        </div>
    </>);
}