import {ComboBox} from "@/dashboard/components/ComboBox.tsx";
import {Site} from "@/types/site.ts";
import {Machine} from "@/types/machine.ts";
import {DatePicker} from "@/dashboard/components/DatePicker.tsx";

interface Props {
    sites: Site[];
    selectedSite: Site|undefined;
    setSelectedSite: (site: Site) => void;

    machines: Machine[];
    selectedMachine: Machine|undefined;
    setSelectedMachine: (machine: Machine) => void;

    date: Date|undefined;
    setDate: (date: Date|undefined) => void;
}

export default function MetricFilters({sites, selectedSite, setSelectedSite, machines, selectedMachine, setSelectedMachine, date, setDate}: Props) {
    return <div className={"flex gap-6"}>
        <DatePicker date={date} setDate={setDate} />
        <div className={"flex gap-2 items-center"}>
            %%Machine:
            <ComboBox values={machines} selectedValue={selectedMachine} setSelectedValue={selectedValue => setSelectedMachine(machines.find(machine => machine.id === selectedValue.id)!)} />
        </div>
        <div className={"flex gap-2 items-center"}>
            %%Site:
            <ComboBox values={sites} selectedValue={selectedSite} setSelectedValue={selectedValue => setSelectedSite(sites.find(site => site.id === selectedValue.id)!)} />
        </div>
    </div>;
};