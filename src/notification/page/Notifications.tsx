import {useEffect, useState} from 'react';
import {useDebounce} from 'use-debounce';
import useSWR from 'swr';
import {getAllWithCount} from '@/api';
import {useSearchParams} from 'react-router-dom';
import {notificationStatus} from '@/utils/notificationStatus.ts';

export default function NotificationsPage() {
  const [filterRead, setFilterRead] = useState<string>(notificationStatus.ALL.toString);

  const [filterString, setFilterStrnig] = useState<string>('');
  const [debouncedFilterString] = useDebounce(filterString, 300);

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const {pageIndex, pageSize} = pagination;

  const {
    data,
    error,
    isLoading,
  } = useSWR(
    `notifications?${filterRead ? `status=${filterRead}&` : ''}search=${debouncedFilterString}`,
    getAllWithCount,
  );

  const notifications : Notification[] = data?.items ?? [];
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

}
