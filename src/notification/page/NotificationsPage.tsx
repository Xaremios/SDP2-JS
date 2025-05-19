import {useEffect, useState} from 'react';
import {useDebounce} from 'use-debounce';
import useSWR, {mutate} from 'swr';
import {getAllWithCount, save} from '@/api';
import {useSearchParams} from 'react-router-dom';
import {notificationStatus} from '@/utils/notificationStatus.ts';
import AsyncData from '@/components/AsyncData.tsx';
import {NotificationCard} from '@/notification/components/NotificationCard.tsx';
import {Notif} from '@/types/notif.ts';
import {NotificationStatusFilter} from '@/notification/components/NotificationStatusFilter.tsx';
import {useTranslation} from 'react-i18next';
import NotificationBackground from '@/assets/images/notificationBackground.png';
import {useNavigate} from 'react-router';
import useSWRMutation from 'swr/mutation';

export default function NotificationsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [filterRead, setFilterRead] = useState<string>(notificationStatus.ALL);

  const [filterString, setFilterString] = useState<string>('');
  const [debouncedFilterString] = useDebounce(filterString, 300);

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const {pageIndex, pageSize} = pagination;

  const {
    data,
    error: notificationsError,
    isLoading: notificationsLoading,
  } = useSWR<{ items: Notif[]; totalCount: number }>(
    (() => {
      let query = `notifications?filterString=${debouncedFilterString}&page=${pageIndex + 1}&amount=${pageSize}`;
      if (filterRead === 'READ') query += '&isRead=true';
      else if (filterRead === 'UNREAD') query += '&isRead=false';
      return query;
    })(),
    getAllWithCount,
  );

  const notificationsRaw: Notif[] = (data?.items ?? []).map((n) => {
    const timestamp = new Date(n.timestamp);
    const isNew = Date.now() - timestamp.getTime() < 24 * 60 * 60 * 1000;

    return {
      ...n,
      timestamp,
      isNew,
    };
  });

  const notifications = notificationsRaw.filter((n) => {
    if (filterRead === 'NEW') return n.isNew;
    return true;
  });

  const totalCount: number = data?.totalCount ?? 0;
  const pageCount = Math.ceil(totalCount / pageSize);

  const [searchParams, setSearchParams] = useSearchParams();
  
  useEffect(() => {
    setSearchParams({
      page: (pageIndex + 1).toString(),
      amount: pageSize.toString(),
    });
  }, [pageIndex, pageSize, setSearchParams]);

  useEffect(() => {
    const pageParam = parseInt(searchParams.get('page') || '1', 10);
    const amountParam = parseInt(searchParams.get('amount') || '10', 10);

    setPagination({
      pageIndex: pageParam - 1,
      pageSize: amountParam,
    },
    );
  }, [searchParams]);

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
    <div className="flex flex-row gap-8 p-10 bg-gray-50 min-h-screen h-screen">
      <div className="w-full md:w-1/2 pr-0 md:pr-8 h-full flex flex-col items-center md:items-start">
        <NotificationStatusFilter
          filterRead={filterRead}
          filterString={filterString}
          onFilterReadChange={setFilterRead}
          onFilterStringChange={setFilterString}
        />
        <AsyncData loading={notificationsLoading} error={notificationsError}>
          <div className="flex-1 flex flex-col overflow-y-auto gap-4 pr-2">
            {notifications.length === 0 && !notificationsLoading && (
              <div className="text-gray-400 mt-8">{t('notification.noNotifsFound')}</div>
            )}
            {notifications.map((notification) => (
              <NotificationCard
                key={notification.timestamp.toISOString()}
                notification={notification}
                onClick={() => handleNotificationClick(notification)}
              />
            ))}
            <div className="flex gap-2 items-center justify-center mt-4 self-center">
              <button
                className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50"
                onClick={() => setPagination({ ...pagination, pageIndex: pageIndex - 1 })}
                disabled={pageIndex === 0}
              >
                {t('previous')}
              </button>
              <span>
                {t('notification.page')} {pageIndex + 1} van {pageCount}
              </span>
              <button
                className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50"
                onClick={() => setPagination({ ...pagination, pageIndex: pageIndex + 1 })}
                disabled={pageIndex >= pageCount - 1}
              >
                {t('next')}
              </button>
            </div>
          </div>
        </AsyncData>
      </div>
      <div className="hidden md:flex flex-1 items-center justify-center">
        <img
          src={NotificationBackground}
          alt="Notificatie illustratie"
          className="max-w-full max-h-[500px] object-contain"
        />
      </div>

    </div>

  );
}
