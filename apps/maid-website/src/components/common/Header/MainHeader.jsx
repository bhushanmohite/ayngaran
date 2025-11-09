import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './MainHeader.css';
import ayngaranLogo from '../../../assets/images/ayngaran-logo.png';
import Button from '../../ui/Button/Button';

function MainHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname;

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about-us' },
    { name: 'Our Services', path: '/services' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact Us', path: '/contact-us' },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="main-header flex justify-between items-center py-4">
          {/* Logo */}
          <Link
            to="/"
            aria-label="Go to homepage"
            className="logo flex-shrink-0"
          >
            <img
              src={ayngaranLogo}
              alt="Ayngaran Employment Agency"
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Nav - now shows at lg breakpoint (≥1024px) */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-9">
            <ul className="flex space-x-6 xl:space-x-9 items-center">
              {navItems.map(({ name, path }) => (
                <li key={path}>
                  <Link
                    to={path}
                    className={`text-base xl:text-lg font-medium transition-colors ${
                      currentPath === path
                        ? 'text-brand-red'
                        : 'text-brand-blue hover:text-brand-red'
                    }`}
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Primary CTA Button */}
            <Button href="/find-maid">Find a Maid</Button>
          </nav>

          {/* Mobile Menu Button - visible below lg (1024px) */}
          <button
            aria-label={
              isOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="lg:hidden flex flex-col justify-between w-8 h-7 focus:outline-none relative cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span
              className={`absolute left-0 top-1/2 h-0.5 w-8 bg-brand-blue transform transition duration-300 ease-in-out ${
                isOpen ? 'rotate-45' : '-translate-y-2'
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 h-0.5 w-8 bg-brand-blue transform transition duration-300 ease-in-out ${
                isOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 h-0.5 w-8 bg-brand-blue transform transition duration-300 ease-in-out ${
                isOpen ? '-rotate-45' : 'translate-y-2'
              }`}
            />
          </button>
        </div>

        {/* Mobile Dropdown Nav - visible below lg (1024px) */}
        <nav
          className={`lg:hidden transition-all duration-300 overflow-hidden ${
            isOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <ul className="flex flex-col space-y-4 bg-gray-50 p-4 shadow-md rounded-md">
            {navItems.map(({ name, path }) => (
              <li key={path}>
                <Link
                  to={path}
                  onClick={() => setIsOpen(false)}
                  className={`block text-base font-medium transition-colors ${
                    currentPath === path
                      ? 'text-brand-red'
                      : 'text-brand-blue hover:text-brand-red'
                  }`}
                >
                  {name}
                </Link>
              </li>
            ))}

            {/* CTA Button in Mobile */}
            <li>
              <Link to="/find-maid" onClick={() => setIsOpen(false)}>
                <Button className="w-full text-center">Find a Maid</Button>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default MainHeader;
