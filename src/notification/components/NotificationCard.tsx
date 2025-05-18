import clsx from 'clsx';
import {Notif} from '@/types/notif.ts';
import {useTranslation} from 'react-i18next';

type NotificationCardProps = {
  notification: Notif;
  onClick?: () => void;
};

export function NotificationCard({ notification, onClick }: NotificationCardProps) {
  const { description, timestamp, title, isRead, isNew } = notification;

  const { t } = useTranslation();

  // Status bepalen op basis van booleans
  let statusLabel = '';
  let statusClass = '';

  if (isNew) {
    statusLabel = t('notification.new');
    statusClass = 'bg-blue-500 text-white';
  } else if (!isRead) {
    statusLabel = ('notification.unread');
    statusClass = 'bg-red-500 text-white';
  } else {
    statusLabel = t('notification.read');
    statusClass = 'bg-gray-200 text-gray-400';
  }

  return (
    <div
      onClick={onClick}
      className={clsx(
        'cursor-pointer bg-white rounded-lg shadow-sm border px-4 py-3 flex justify-between items-center hover:shadow-md transition',
        isRead && 'opacity-60 pointer-events-none',
      )}
    >
      <div>
        <p className="text-xs text-gray-400">{new Date(timestamp).toLocaleDateString()}</p>
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      <div className="flex flex-col items-end gap-2">
        <span className={clsx('text-xs px-2 py-1 rounded-full', statusClass)}>
          {statusLabel}
        </span>
      </div>
    </div>
  );
}
