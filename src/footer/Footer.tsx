import { Link, useLocation } from 'react-router-dom';
import { Facebook, Linkedin, Twitter } from 'lucide-react';
import { hasRole } from '@/lib/utils';
import { UserContext } from '@/contexts/Auth.context';
import * as React from 'react';
import { role } from '../utils/role';
import { useTranslation } from 'react-i18next';
import DelawareLogo from '@/assets/images/delaware-logo.png';

export default function Footer() {
  const location = useLocation();
  const { user } = React.useContext(UserContext);
  const { t } = useTranslation();

  const menuItems = [
    {
      to: '/dashboard',
      label: t('dashboard'),
    },
    !hasRole(user, role.TECHNICIAN.toUpperCase()) && {
      to: '/sites',
      label: t('sites'),
    },
    (!hasRole(user, role.RESPONSIBLE.toUpperCase()) && !hasRole(user, role.TECHNICIAN.toUpperCase())) && {
      to: '/tools',
      label: t('tools'),
    },
    (!hasRole(user, role.RESPONSIBLE.toUpperCase()) && !hasRole(user, role.MANAGER.toUpperCase())) && {
      to: '/maintenances',
      label: t('maintenances'),
    },
  ];

  return (
    <footer className="bg-white shadow-lg px-6 lg:px-20 py-12 mt-16 text-gray-700">
      <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
        {/* Info */}
        <div className='flex flex-col justify-center md:justify-start'>
          <img 
            src={DelawareLogo}
            alt="delaware-logo"
            className="h-[24px] w-auto self-center md:self-start mb-6"
          />
          <p className="text-sm italic text-gray-600 mb-4">
            {t('infoTextFooter')}
          </p>
          <p className="mt-4 text-sm text-gray-600">
            © {new Date().getFullYear()} delaware. All rights reserved.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            {menuItems.map((menuItem) =>
              menuItem ? (
                <li key={menuItem.to}>
                  <Link
                    to={menuItem.to}
                    className={`hover:text-red-700 hover:font-semibold transition duration-200 ${location.pathname.includes(menuItem.to) ? 'text-red-700' : 'text-gray-600'}`}
                  >
                    {menuItem.label}
                  </Link>
                </li>
              ) : null,
            )}
          </ul>
        </div>

        {/* Contact & Social */}
        <div className="text-center md:text-left flex flex-col items-center md:items-start">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Contact</h4>
          <p className="text-sm text-gray-600 mb-2">contact@delaware.com</p>
          <p className="text-sm text-gray-600 mb-4">+32 123 45 67 89</p>
          <div className="flex space-x-6 mt-6">
            <a href="#" aria-label="Facebook" className="hover:text-blue-600">
              <Facebook className="w-6 h-6" />
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-sky-500">
              <Twitter className="w-6 h-6" />
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-blue-700">
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </footer>

  );
}
