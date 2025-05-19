import {useTranslation} from 'react-i18next';
import {Machine} from '@/types/machine.ts';

interface Props {
  title: string;
  subtitle: string;
  machines: Machine[];
  color: 'green' | 'red';
}

export function TopMachinesCard({ title, subtitle, machines, color }: Props) {
  const { t } = useTranslation();

  return (
    <div className="bg-white rounded-2xl shadow p-6 flex flex-col h-full">
      <h2 className="text-xl font-bold mb-1 text-left">{t(title)}</h2>
      <div className="text-gray-400 text-sm mb-4 text-left">{t(subtitle)}</div>
      <div className="flex flex-col gap-2 overflow-y-auto pr-1">
        {machines.length === 0 ? (
          <div className="text-gray-400 text-center py-8">{t('noMachines')}</div>
        ) : (
          machines.slice(0, 5).map((machine, idx) => (
            <div key={machine.code} className="flex items-center gap-3 p-2 rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className={`min-w-8 min-h-8 flex items-center justify-center rounded-full font-bold text-lg text-white ${color === 'green' ? 'bg-green-400' : 'bg-red-500'}`}>{idx + 1}</div>
              <div className="flex flex-col flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-base">{machine.code}</span>
                  <span className="text-xs text-gray-500">{machine.Site.name}</span>
                </div>
                <div className="flex gap-3 text-xs mt-0.5 items-center">
                  <span className="bg-gray-100 text-gray-400 rounded-full px-4 py-1 font-medium text-sm truncate max-w-64" title={t(`productionStatus.${machine.productionstatus}`)}>{t(`productionStatus.${machine.productionstatus}`)}</span>
                  <span className={`${color === 'green' ? 'text-green-500' : 'text-red-500'}`}>{t(`machineStatus.${machine.status}`)}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
} 