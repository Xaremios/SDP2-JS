import React, {createContext, useContext, useState} from 'react';
import type {Notif} from '@/types/notif';

interface NotificationContextProps {
  notification: Notif | null;
  showNotification: (notif: Notif) => void;
  hideNotification: () => void;
  isPanelOpen: boolean;
  openPanel: () => void;
  closePanel: () => void;
}

const NotificationContext = createContext<NotificationContextProps | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notification, setNotification] = useState<Notif | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const showNotification = (notif: Notif) => {
    setNotification(notif);
    setTimeout(() => setNotification(null), 5000);
  };

  const hideNotification = () => setNotification(null);

  const openPanel = () => setIsPanelOpen(true);
  const closePanel = () => setIsPanelOpen(false);

  return (
    <NotificationContext.Provider
      value={{
        notification,
        showNotification,
        hideNotification,
        isPanelOpen: isPanelOpen,
        openPanel: openPanel,
        closePanel: closePanel,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) throw new Error('useNotification must be used within a NotificationProvider');
  return context;
};
