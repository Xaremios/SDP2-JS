import {UserContext} from '@/contexts/Auth.context.tsx';
import * as React from 'react';

type NotificationStatusFilterProps = {
  filterRead: boolean
  filterString: string
  onFilterReadChange: (updater: boolean) => void
  onFilterStringChange: (updater: string) => void
};

export function NotificationStatusFilter( {filterRead, filterString, onFilterReadChange, onFilterStringChange}: NotificationStatusFilterProps) {
  const toggleReadFilter = (checked: boolean) => {
    onFilterReadChange(checked);
  };

  const {user} = React.useContext(UserContext);
}