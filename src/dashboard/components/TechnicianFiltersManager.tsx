import {ComboBox} from '@/dashboard/components/ComboBox.tsx';
import {Site} from '@/types/site.ts';
import {useTranslation} from 'react-i18next';
import {useMemo} from 'react';

interface StatusOption {
  id: number;
  value: string;
  name: string;
}

interface Props {
  sites: Site[];
  selectedSite: Site | undefined;
  setSelectedSite: (site: Site) => void;
  selectedStatus: StatusOption;
  setSelectedStatus: (status: StatusOption) => void;
}

export default function TechnicianFiltersManager({
  sites,
  selectedSite,
  setSelectedSite,
  selectedStatus,
  setSelectedStatus,
}: Props) {
  const { t } = useTranslation();

  const statusOptions: StatusOption[] = useMemo(() => [
    { id: 0, value: 'ALL', name: t('allMachineStatuses') },
    { id: 1, value: 'HEALTHY', name: t('productionStatus.HEALTHY') },
    { id: 2, value: 'NEEDS_MAINTENANCE', name: t('productionStatus.NEEDS_MAINTENANCE') },
    { id: 3, value: 'FAILING', name: t('productionStatus.FAILING') },
  ], [t]);

  return (
    <div className={'flex gap-6 flex-wrap'}>
      <div className={'flex gap-2 items-center'}>
        {t('site')}:
        <ComboBox
          values={sites}
          selectedValue={selectedSite}
          setSelectedValue={(selectedValue) => setSelectedSite(sites.find((site) => site.id === selectedValue.id)!)}
        />
      </div>
      <div className={'flex gap-2 items-center'}>
        {t('status')}:
        <ComboBox
          values={statusOptions}
          selectedValue={selectedStatus}
          setSelectedValue={(v) => setSelectedStatus(v as StatusOption)}
        />
      </div>
    </div>
  );
} 