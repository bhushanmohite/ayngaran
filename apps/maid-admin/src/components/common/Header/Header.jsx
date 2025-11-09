import TopHeader from './TopHeader';
import MainHeader from './MainHeader';

function Header() {
  return (
    <>
      <header className="header fixed w-full z-50 shadow-lg">
        <MainHeader />
      </header>
      <div className="h-18"></div> {/* Spacer div */}
    </>
  );
}

export default Header;
