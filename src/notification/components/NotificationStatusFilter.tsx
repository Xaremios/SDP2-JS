import {Input} from '@/components/ui/input.tsx';
import {notificationStatus} from '@/utils/notificationStatus.ts';
import {SearchIcon} from 'lucide-react';

type NotificationStatusFilterProps = {
  filterRead: string
  filterString: string
  onFilterReadChange: (updater: string) => void
  onFilterStringChange: (updater: string) => void
};

export function NotificationStatusFilter( {filterRead, filterString, onFilterReadChange, onFilterStringChange}: NotificationStatusFilterProps) {

  const statusOptions = Object.values(notificationStatus);

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
      {/* Titel */}
      <h1 className="text-2xl font-bold">%%Alle notificaties</h1>

      {/* Status filter en zoekbox */}
      <div className="flex items-center gap-3">
        {/* Status filter */}
        <div className="flex items-center space-x-2 w-full lg:w-auto">
          <span className="text-sm">%%Status:</span>
          <select
            value={filterRead}
            onChange={(e) => onFilterReadChange(String(e.target.value))}
            className="border rounded px-2 py-2 bg-white cursor-pointer text-gray-400 [&>option]:text-black
          focus:text-black w-full lg:w-auto"
          >
            <option value="">%%Alle statussen</option>
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
        {/* Zoekbox */}
        <div className="relative w-full max-w-sm">
          <Input
            placeholder="Filter"
            onChange={(e) => onFilterStringChange(String(e.target.value))}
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