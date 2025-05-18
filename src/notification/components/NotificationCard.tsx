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
    statusLabel = t('notification.unread');
    statusClass = 'bg-red-500 text-white';
  } else {
    statusLabel = t('notification.read');
    statusClass = 'bg-gray-200 text-gray-400';
  }

  return (
    <div
      onClick={onClick}
      className={clsx(
        'cursor-pointer bg-white rounded-lg shadow-lg border px-8 py-6 flex justify-between items-center hover:shadow-xl transition min-h-[140px]',
        isRead && 'opacity-60 pointer-events-none',
      )}
    >
      <div className="flex flex-col justify-center h-full flex-1">
        <p className="text-xs text-gray-400 text-center">{new Date(timestamp).toLocaleDateString()}</p>
        <h3 className="font-bold text-xl text-center">{title}</h3>
        <p className="text-base text-gray-600 text-center">{description}</p>
      </div>
      <div className="flex flex-col items-end gap-2 ml-4">
        <span className={clsx('text-xs px-3 py-1 rounded-full', statusClass)}>
          {statusLabel}
        </span>
      </div>
    </div>
  );
}
