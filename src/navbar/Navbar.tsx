import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className='px-1 sm:px-6 w-lvw bg-gray-50'>
      <div className='mx-auto relative flex h-16 items-center justify-between space-x-4'>
          <div className='flex-grow-1'></div>
          <div className=''>
          <Link className='nav-link' to='/dashboard'>
            Dashboard
          </Link>
        </div>
        <div className=''>
          <Link className='nav-link' to='/Sites'>
            Sites
          </Link>
        </div>
        <div className=''>
          <Link className='nav-link' to='/logout'>
            Log out
          </Link>
        </div>

      </div>
    </nav>
  );
}
