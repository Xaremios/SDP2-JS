import { Link, useLocation } from 'react-router-dom';
import { House, Bell, LogOut } from 'lucide-react';
import { hasRole } from '@/lib/utils';
import { UserContext } from '@/contexts/Auth.context';
import * as React from 'react';
import { role } from '../utils/role';

export default function Navbar() {
  const location = useLocation();
  const { user } = React.useContext(UserContext);

  return (
    <nav className='px-6 lg:px-18 bg-gray-50 w-full bg-white shadow-md z-50 fixed top-0 left-0'>
      <div className='mx-auto py-8 relative flex items-center justify-between'>
        <img 
          src="../src/assets/images/delaware-logo.png" 
          alt="delaware-logo"
          className="h-[20px]"
        />
        <div className='flex-grow'></div>
        <ul className='flex space-x-6 font-medium items-center'>
          {[
            {
              to: '/dashboard',
              label: (
                <>
                  <House className={`w-4 h-4 transition-colors duration-200
                  ${ location.pathname === '/dashboard' ? 
                  'text-red-800' : 'text-black group-hover:text-red-700'}`}/>
                  <span>%%Dashboard</span>
                </>
              ),
            },
            !hasRole(user, role.TECHNICIAN.toUpperCase()) && {
              to: '/sites',
              label: '%%Sites',
            },
            (!hasRole(user, role.RESPONSIBLE.toUpperCase()) && !hasRole(user, role.TECHNICIAN.toUpperCase())) && {
              to: '/tools',
              label: '%%Tools',
            },
            (!hasRole(user, role.RESPONSIBLE.toUpperCase()) && !hasRole(user, role.MANAGER.toUpperCase())) && {
              to: '/maintenances',
              label: '%%Maintenances',
            },
          ].map((menuItem) => 
            menuItem ? (  // Zorg ervoor dat we geen null/undefined items renderen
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
        <ul className='flex space-x-2 items-center ml-14'>
          <li>
            <Link to='/'>
              <Bell className='bg-blue-500 p-2.5 h-9 w-9 rounded-full text-white hover:bg-blue-600 transition-colors duration-200'/>
            </Link>
          </li>
          <li>
            <Link to='/logout'>
              <LogOut className='bg-red-700 p-2.5 h-9 w-9 rounded-full text-white hover:bg-red-800 transition-colors duration-200'/>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
