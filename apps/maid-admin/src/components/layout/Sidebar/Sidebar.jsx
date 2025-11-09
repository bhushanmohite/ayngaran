import { Link, NavLink } from 'react-router-dom';
import Button from '../../ui/Button/Button';
import ayngaranLogo from '../../../assets/images/ayngaran-logo.png';

export default function Sidebar({ onClose }) {
  const handleLogout = () => {
    console.log('User logged out');
    // 👉 Add your logout logic here (e.g. clear auth token, redirect, etc.)
    onClose?.(); // close sidebar on mobile after logout
  };

  const handleLinkClick = () => {
    onClose?.(); // close sidebar when any nav link is clicked
  };

  return (
    <div className="w-64 bg-white shadow-md h-full flex flex-col p-4">
      {/* Logo */}
      <Link
        to="/"
        aria-label="Go to homepage"
        className="logo"
        onClick={handleLinkClick}
      >
        <img
          src={ayngaranLogo}
          alt="Ayngaran Employment Agency"
          className="h-12 w-auto"
        />
      </Link>

      {/* Navigation */}
      <nav className="space-y-2 mt-6 flex-1">
        <NavLink
          to="/"
          end
          onClick={handleLinkClick}
          className={({ isActive }) =>
            `block px-4 py-2 ${
              isActive
                ? 'bg-brand-red text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/maids"
          onClick={handleLinkClick}
          className={({ isActive }) =>
            `block px-4 py-2 ${
              isActive
                ? 'bg-brand-red text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`
          }
        >
          Maids
        </NavLink>

        <NavLink
          to="/employers"
          onClick={handleLinkClick}
          className={({ isActive }) =>
            `block px-4 py-2 ${
              isActive
                ? 'bg-brand-red text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`
          }
        >
          Employers
        </NavLink>
      </nav>

      {/* Logout Button - stays at the bottom */}
      <div className="mt-auto pt-4 border-t border-gray-200">
        <Button onClick={handleLogout} className="w-full">
          Logout
        </Button>
      </div>
    </div>
  );
}
