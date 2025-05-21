import {Link, useLocation} from 'react-router-dom';
import {Bell, House, LogOut, Menu, X} from 'lucide-react';
import {hasRole} from '@/lib/utils';
import {UserContext} from '@/contexts/Auth.context';
import * as React from 'react';
import {useEffect} from 'react';
import {role} from '../utils/role';
import {Button} from '../components/ui/button';
import {useTranslation} from 'react-i18next';
import {LanguageSwitcher} from './LanguageSwitcher';
import DelawareLogo from '@/assets/images/delaware-logo.png';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {useNotification} from '@/contexts/NotificationContext.tsx';
import {getAllWithCount} from '@/api';
import useSWR from 'swr';

export default function Navbar() {
  const { t } = useTranslation();
  const location = useLocation();
  const { user } = React.useContext(UserContext);

  const [menuOpen, setMenuOpen] = React.useState(false);
  const [isAlertOpen, setIsAlertOpen] = React.useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);

  const [unreadCount, setUnreadCount] = React.useState(0);
  const { openPanel } = useNotification();

  const { data: unreadData, error } = useSWR<{ count: number }>(
    '/notifications/unread-count',
    getAllWithCount,
    {
      refreshInterval: 60000,
    },
  );

  useEffect(() => {
    if (error) {
      console.error('Error fetching unread notification count:', error);
    }
  }, [error]);

  useEffect(() => {
    if (unreadData) {
      setUnreadCount(unreadData.count);
    }
  }, [unreadData]);

  const handleLogout = () => {
    window.location.href = '/logout';
  };

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const menuItems = [
    {
      to: '/dashboard',
      label: (
        <>
          <House className={`w-4 h-4 transition-colors duration-200 ${
            location.pathname === '/dashboard'
              ? 'text-red-800'
              : 'text-black group-hover:text-red-700'
          }`} />
          <span>{t('dashboard')}</span>
        </>
      ),
    },
    !hasRole(user, role.TECHNICIAN.toUpperCase()) && {
      to: '/sites',
      label: t('sites'),
    },
    (!hasRole(user, role.RESPONSIBLE.toUpperCase()) && !hasRole(user, role.TECHNICIAN.toUpperCase())) && {
      to: '/reports',
      label: t('tools'),
    },
    (!hasRole(user, role.RESPONSIBLE.toUpperCase()) && !hasRole(user, role.MANAGER.toUpperCase())) && {
      to: '/maintenances',
      label: t('maintenances'),
    },
  ];

  return (
    <nav className='px-6 lg:px-18 w-full bg-white shadow-md z-50 fixed top-0 left-0'>
      <div className='mx-auto py-8 relative flex items-center justify-between'>
        <img 
          src={DelawareLogo}
          alt="delaware-logo"
          className="h-[20px] pl-6 md:pl-0"
        />
        <div className='flex-grow'></div>

        <div className='flex gap-3 md:hidden'>
          <LanguageSwitcher />
          <Button className='bg-transparent shadow-none border-1 hover:bg-gray-100 transition-colors duration-200' onClick={toggleMenu}>
            {menuOpen ? (<X className='w-6 h-6 text-black' />) : 
              (<Menu className='w-6 h-6 text-black' />)}
          </Button>
        </div>

        <ul className='hidden md:flex space-x-6 font-medium items-center'>
          {menuItems.map((menuItem) => 
            menuItem ? (
              <li key={menuItem.to}>
                <Link to={menuItem.to}
                  className={`nav-link flex items-center justify-center space-x-1 pb-1.25 group 
                    ${location.pathname.includes(menuItem.to) ? 'border-b-2 border-red-700' : ''}
                    hover:text-red-700 transition-colors duration-200`}>
                  {menuItem.label}
                </Link>
              </li>
            ) : null,
          )}
        </ul>

        <ul className='hidden md:flex space-x-2 items-center ml-14'>
          <li>
            <LanguageSwitcher />
          </li>
          <li className="relative">
            <button
              onClick={openPanel}
              aria-label={t('notification.openNotifications')}
              className="relative focus:outline-none cursor-pointer mt-1"
            >
              <Bell className="bg-blue-500 p-2.5 h-9 w-9 rounded-full text-white hover:bg-blue-600 transition-colors duration-200" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-bold h-5 w-5 flex items-center justify-center rounded-full">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>
          </li>

          <li className='items-end h-9 w-9'>
            <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
              <AlertDialogTrigger>
                <LogOut className='cursor-pointer bg-red-700 p-2.5 h-9 w-9 rounded-full text-white hover:bg-red-800 transition-colors duration-200'/>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogTitle>{t('askLogout')}</AlertDialogTitle>
                <AlertDialogDescription>
                  {t('logoutAction')}
                </AlertDialogDescription>
                <div className='flex justify-end gap-4'>
                  <AlertDialogCancel className='cursor-pointer' onClick={() => setIsAlertOpen(false)}>{t('cancel')}</AlertDialogCancel>
                  <AlertDialogAction className='cursor-pointer' onClick={handleLogout}>{t('logout')}</AlertDialogAction>
                </div>
              </AlertDialogContent>
            </AlertDialog>
          </li>
        </ul>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className='md:hidden bg-white h-screen'>
          <ul className='flex flex-col space-y-6 py-4 px-1 font-medium'>
            {menuItems.map((menuItem) => 
              menuItem ? (
                <li key={menuItem.to}>
                  <Link
                    to={menuItem.to}
                    className={`px-5 flex items-center space-x-2 text-gray-800 hover:text-red-700 transition
                    ${location.pathname.includes(menuItem.to) ? 'text-red-700' : ''}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {menuItem.label}
                  </Link>
                </li>
              ) : null,
            )}

            <li className='pt-5 border-t mt-5'>
              <Link to='/notifications' className='px-5 flex items-center space-x-2 text-blue-600'>
                <Bell className='w-5 h-5' />
                <span>Notifications</span>
              </Link>
            </li>
            <li className='cursor-pointer px-5 pt-5 border-t flex text-red-700'>
              <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
                <AlertDialogTrigger>
                  <div className='cursor-pointer flex items-center space-x-2'>
                    <LogOut className='w-5 h-5'/>
                    <span>{t('logout')}</span>
                  </div>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogTitle>{t('askLogout')}</AlertDialogTitle>
                  <AlertDialogDescription>
                    {t('logoutAction')}
                  </AlertDialogDescription>
                  <div className='flex justify-end gap-4'>
                    <AlertDialogCancel className='cursor-pointer' onClick={() => setIsAlertOpen(false)}>{t('cancel')}</AlertDialogCancel>
                    <AlertDialogAction className='cursor-pointer' onClick={handleLogout}>{t('logout')}</AlertDialogAction>
                  </div>
                </AlertDialogContent>
              </AlertDialog>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
