import React from 'react';
import {useNotification} from '@/contexts/NotificationContext';
import {useTranslation} from 'react-i18next';

const NotificationPopup: React.FC = () => {
  const { notification, hideNotification } = useNotification();
  const { t } = useTranslation();

  if (!notification) return null;

  return (
    <div className="fixed top-6 right-6 z-50 w-full max-w-sm">
      <div className="relative bg-white border border-gray-200 rounded-lg shadow-lg p-4 transition-all animate-fade-in">
        <button
          className="cursor-pointer absolute top-2 right-2 text-gray-400 hover:text-gray-600"
          onClick={hideNotification}
          aria-label={t('notification.close', 'Sluiten')}
        >
          &times;
        </button>
        <div className="font-semibold text-lg text-gray-900 mb-1">{notification.title}</div>
        <div className="text-gray-700 mb-2">{notification.description}</div>
        <div className="text-xs text-gray-500">
          {notification.Site?.name && (
            <>Locatie: {notification.Site.name}<br /></>
          )}
          {new Date(notification.timestamp).toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default NotificationPopup;
