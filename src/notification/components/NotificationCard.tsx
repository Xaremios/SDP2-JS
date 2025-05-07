import clsx from 'clsx';
import {notificationStatus} from '@/utils/notificationStatus.ts';

type Notification = {
  description: string;
  timestamp: string;
  title: string;
  read: notificationStatus;
  site_id: string;
  createdAt: string;
};

type NotificationCardProps = {
  notification: Notification;
  onClick?: () => void;
};

export function NotificationCard({ notification, onClick }: NotificationCardProps) {
  const { description, timestamp, title, read} = notification;

  const statusLabels: Record<notificationStatus, { label: string; className: string }> = {
    [notificationStatus.NEW]: { label: 'Nieuw', className: 'bg-blue-500 text-white' },
    [notificationStatus.READ]: { label: 'Gelezen', className: 'bg-gray-200 text-gray-400' },
    [notificationStatus.ALL]: { label: 'Alle', className: 'bg-green-500 text-white' },
  };

  const statusInfo = statusLabels[read] ?? statusLabels[notificationStatus.READ];

  return (
    <div
      onClick={onClick}
      className="cursor-pointer bg-white rounded-lg shadow-sm border px-4 py-3 flex justify-between items-center hover:shadow-md transition"
    >
      <div>
        <p className="text-xs text-gray-400">{new Date(timestamp).toLocaleDateString()}</p>
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      <div className="flex flex-col items-end gap-2">
        <span className={clsx('text-xs px-2 py-1 rounded-full', statusInfo.className)}>
          {statusInfo.label}
        </span>
      </div>
    </div>
  );
}
