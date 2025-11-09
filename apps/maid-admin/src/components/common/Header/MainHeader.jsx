import { Link } from 'react-router-dom';
import './MainHeader.css';
import ayngaranLogo from '../../../assets/images/ayngaran-logo.png';

function MainHeader() {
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
        </div>
      </div>
    </header>
  );
}

export default MainHeader;
