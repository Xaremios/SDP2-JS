import React, {useEffect} from 'react';
import useSWR, {mutate} from 'swr';
import {useNavigate} from 'react-router-dom';
import {Notif} from '@/types/notif.ts';
import {useNotification} from '@/contexts/NotificationContext';
import {useTranslation} from 'react-i18next';
import {ArrowRight, Bell, X} from 'lucide-react';
import {getAll, save} from '@/api';
import useSWRMutation from 'swr/mutation';

const NotificationPanel: React.FC = () => {
  const navigate = useNavigate();
  const { isPanelOpen, closePanel } = useNotification();

  const { t } = useTranslation();

  const { data : notifications, error, isLoading, mutate: mutateNotifications  } = useSWR<Notif[]>(
    isPanelOpen ? '/notifications/recent-five' : null,
    getAll,
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    },
  );

  useEffect(() => {
    if (isPanelOpen) {
      document.body.classList.add('overflow-hidden');
      mutateNotifications();
    }else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => document.body.classList.remove('overflow-hidden');
  }, [isPanelOpen, mutateNotifications]);

    type UpdateNotificationArgs = {
      id: number;
      isRead: boolean;
    };

    const { trigger: markAsRead } = useSWRMutation<void, unknown, 'notifications', UpdateNotificationArgs>(
      'notifications',
      save,
    );

    async function handleNotificationClick(notification: Notif) {
      if (!notification.isRead) {
        await markAsRead({ id: notification.id, isRead: true });
        mutate('/notifications/unread-count');
      }
      navigate(`/sites/${notification.site_id}`);
    }

    return (
      <div className={`fixed inset-0 z-50 ${isPanelOpen ? '' : 'pointer-events-none'}`}>
        <div
          className={`cursor-pointer fixed inset-0 bg-black bg-opacity-30 transition-opacity duration-300 ${isPanelOpen ? 'opacity-30' : 'opacity-0'}`}
          onClick={closePanel}
        />
        <aside
          className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-lg transition-transform duration-300 ${isPanelOpen ? 'translate-x-0' : 'translate-x-full'}`}
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-2">
              <Bell className="text-black w-5 h-5" />
              <span className="font-bold text-lg">{t('notification.drawerTitle')}</span>
            </div>
            <button
              aria-label={t('notification.close')}
              className="cursor-pointer bg-blue-500 hover:bg-blue-600 transition-colors duration-200 rounded-full p-1.5"
              onClick={closePanel}
            >
              <X className="text-white w-5 h-5" />
            </button>
          </div>
          <div className="overflow-y-auto p-4 space-y-4" style={{ maxHeight: 'calc(100vh - 120px)' }}>
            {isLoading && <div>{t('notification.loading')}</div>}
            {error && <div>{t('notification.error')}</div>}
            {notifications && notifications.length === 0 && <div>{t('notification.empty')}</div>}
            {notifications &&
                        notifications.map((notif) => {
                          let badge = null;
                          let cardStyle = '';
                          if (notif.isNew) {
                            badge = (
                              <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
                                {t('notification.new')}
                              </span>
                            );
                          } else if (!notif.isRead) {
                            badge = (
                              <span className="bg-red-100 text-red-700 text-xs font-semibold px-3 py-1 rounded-full">
                                {t('notification.unread')}
                              </span>
                            );
                          } else {
                            badge = (
                              <span className="bg-gray-100 text-gray-400 text-xs font-semibold px-3 py-1 rounded-full">
                                {t('notification.read')}
                              </span>
                            );
                            cardStyle = 'opacity-50';
                          }

                          return (
                            <button
                              key={notif.id}
                              className={`cursor-pointer w-full flex items-center justify-between bg-white rounded-xl border p-4 shadow-sm hover:bg-gray-100 transition ${cardStyle}`}
                              onClick={() => {
                                closePanel();
                                handleNotificationClick(notif);
                                navigate(`/sites/${notif.site_id}`);
                              }}
                            >
                              <div className="flex flex-col text-left">
                                <div className="text-xs text-gray-400">{new Date(notif.timestamp).toLocaleDateString()}</div>
                                <div className="font-semibold">{notif.title}</div>
                                <div className="text-gray-700 text-sm">{notif.description}</div>
                              </div>
                              <div className="flex flex-col items-end gap-2">
                                <ArrowRight className={`w-5 h-5 ${notif.isRead ? 'text-gray-300' : 'text-black'}`} />
                                {badge}
                              </div>
                            </button>
                          );
                        })}
          </div>
          <div className="p-4 border-t">
            <button
              className="cursor-pointer w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
              onClick={() => {
                closePanel();
                navigate('/notifications');
              }}
            >
              {t('notification.viewAll')}
            </button>
          </div>
        </aside>
      </div>
    );
};

export default NotificationPanel;