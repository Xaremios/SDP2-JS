import {useEffect, useState} from 'react';
import {useDebounce} from 'use-debounce';
import useSWR from 'swr';
import {getAllWithCount} from '@/api';
import {useSearchParams} from 'react-router-dom';
import {notificationStatus} from '@/utils/notificationStatus.ts';
import AsyncData from '@/components/AsyncData.tsx';
import {NotificationCard} from '@/notification/components/NotificationCard.tsx';
import {Notif} from '@/types/notif.ts';
import {NotificationStatusFilter} from '@/notification/components/NotificationStatusFilter.tsx';
import {useTranslation} from 'react-i18next';
import NotificationBackground from '@/assets/images/notificationBackground.png';

export default function NotificationsPage() {
  const { t } = useTranslation();

  const [selectedNotification, setSelectedNotification] = useState<Notif | null>(null);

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

  return (
    <div className="flex flex-row gap-8 p-10 bg-gray-50 min-h-screen h-screen">
      <div className="w-1/2 pr-8 h-full flex flex-col">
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
                onClick={() => setSelectedNotification(notification)}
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
                {t('page')} {pageIndex + 1} van {pageCount}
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
      <div className="hidden md:flex flex-1 flex-col p-6 border-l border-gray-300 bg-white overflow-auto">
        {selectedNotification ? (
          <>
            <h2 className="text-xl font-semibold mb-4">{selectedNotification.title}</h2>
            <p className="mb-2 text-gray-600">{selectedNotification.description}</p>
            <p className="text-sm text-gray-400 mb-4">
              {selectedNotification.timestamp.toLocaleString()}
            </p>
            <button
              className="mt-auto self-start px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              onClick={() => setSelectedNotification(null)}
            >
              {t('close')}
            </button>
          </>
        ) : (
          <img
            src={NotificationBackground}
            alt="Notificatie illustratie"
            className="w-full h-full object-cover"
          />
        )}
      </div>

    </div>

  );
}
