import {ComboBox} from '@/dashboard/components/ComboBox.tsx';
import {Site} from '@/types/site.ts';
import {Machine} from '@/types/machine.ts';
import {DateRangePicker} from '@/dashboard/components/DateRangePicker.tsx';
import {useTranslation} from 'react-i18next';
import {DateRange} from 'react-day-picker';

interface Props {
  sites: Site[];
  selectedSite: Site|undefined;
  setSelectedSite: (site: Site) => void;

  machines: Machine[];
  selectedMachine: Machine|undefined;
  setSelectedMachine: (machine: Machine) => void;

  dateRange: DateRange|undefined;
  setDateRange: (dateRange: DateRange|undefined) => void;
}

export default function SiteMachineDateFilters({sites, selectedSite, setSelectedSite, machines, selectedMachine, setSelectedMachine, dateRange, setDateRange}: Props) {

  const { t } = useTranslation();

  return <div className={'flex gap-6 flex-wrap'}>
    <DateRangePicker dateRange={dateRange} setDateRange={setDateRange} />
    <div className={'flex gap-2 items-center'}>
      {t('machine')}:
      <ComboBox values={machines} selectedValue={selectedMachine} setSelectedValue={(selectedValue) => setSelectedMachine(machines.find((machine) => machine.id === selectedValue.id)!)} />
    </div>
    <div className={'flex gap-2 items-center'}>
      {t('site')}:
      <ComboBox values={sites} selectedValue={selectedSite} setSelectedValue={(selectedValue) => setSelectedSite(sites.find((site) => site.id === selectedValue.id)!)} />
    </div>
  </div>;
};
