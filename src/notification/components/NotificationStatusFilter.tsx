import {Input} from '@/components/ui/input.tsx';
import {SearchIcon} from 'lucide-react';
import {useTranslation} from 'react-i18next';

type NotificationStatusFilterProps = {
  filterRead: string;
  filterString: string;
  onFilterReadChange: (updater: string) => void;
  onFilterStringChange: (updater: string) => void;
};

export function NotificationStatusFilter({
  filterRead,
  filterString,
  onFilterReadChange,
  onFilterStringChange,
}: NotificationStatusFilterProps) {
  const { t } = useTranslation();

  const statusOptions = [
    { value: '', label: t('notification.all') },
    { value: 'UNREAD', label: t('notification.unread') },
    { value: 'READ', label: t('notification.read') },
    { value: 'NEW', label: t('notification.new') },
  ];

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
      <h1 className="text-2xl font-bold">{t('notification.allNotifs')}</h1>
      <div className="flex items-center gap-3">
        <div className="flex items-center space-x-2 w-full lg:w-auto">
          <span className="text-sm">{t('notification.status')}:</span>
          <select
            value={filterRead}
            onChange={(e) => onFilterReadChange(e.target.value)}
            className="border rounded px-2 py-2 bg-white cursor-pointer text-gray-400 [&>option]:text-black
          focus:text-black w-full lg:w-auto"
          >
            {statusOptions.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </div>
        <div className="relative w-full max-w-sm">
          <Input
            placeholder="Filter"
            onChange={(e) => onFilterStringChange(e.target.value)}
            value={filterString}
            className="bg-white border-0 border-b border-gray-300 focus:border-b-blue-500
              focus:ring-0 rounded-none pr-10"
          />
          <SearchIcon className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4
                                  pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
