import { useTranslation } from 'react-i18next';

interface Props {
  count: number;
  onShowMachines: () => void;
}

export function MachinesInNeed({ count, onShowMachines }: Props) {
  const { t } = useTranslation();

  return (
    <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-start">
      <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl w-14 h-14 flex items-center justify-center mx-auto mb-3">
        <span className="text-white text-3xl font-bold">{count}</span>
      </div>
      <div className="mb-1">
        <h2 className="text-lg font-bold text-black">{t('machinesInNood')}</h2>
      </div>
      <div className="mb-3">
        <p className="text-gray-400 text-sm text-left">
          {t('machinesInNoodSubtitle')}
        </p>
      </div>
      <button
        className="text-blue-600 text-sm font-medium hover:underline mt-auto cursor-pointer"
        onClick={onShowMachines}
        type="button"
      >
        {t('showMachinesInNood')} <span aria-hidden>→</span>
      </button>
    </div>
  );
} 