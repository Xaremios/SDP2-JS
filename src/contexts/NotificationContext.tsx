// src/contexts/NotificationContext.tsx
import React, {createContext, useContext, useState} from 'react';
import type {Notif} from '@/types/notif'; // Pas pad aan indien nodig

interface NotificationContextProps {
  notification: Notif | null;
  showNotification: (notif: Notif) => void;
  hideNotification: () => void;
}

const NotificationContext = createContext<NotificationContextProps | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notification, setNotification] = useState<Notif | null>(null);

  const showNotification = (notif: Notif) => {
    setNotification(notif);
    setTimeout(() => setNotification(null), 5000);
  };

  const hideNotification = () => setNotification(null);

  return (
    <NotificationContext.Provider value={{ notification, showNotification, hideNotification }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) throw new Error('useNotification must be used within a NotificationProvider');
  return context;
};
