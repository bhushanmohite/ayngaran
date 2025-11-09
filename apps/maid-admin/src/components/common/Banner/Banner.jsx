import iconCare from '../../../assets/images/banner-bg.png';

function Banner({ title = 'About Us', breadcrumbs = [] }) {
  return (
    <section className="relative bg-brand-red py-10 lg:py-12">
      <div
        className="absolute top-0 left-[-170px] md:left-[-100px] lg:left-0 w-full h-25 lg:h-28 bg-no-repeat bg-contain bg-left-top"
        style={{ backgroundImage: `url(${iconCare})` }}
      ></div>
      <div className="container mx-auto px-4">
        {/* Subtle pattern overlay */}
        <div className="flex flex-col items-center justify-center text-center text-white space-y-3 relative z-10">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl font-bold tracking-wide">
            {title}
          </h1>

          {/* Breadcrumb Navigation */}
          {breadcrumbs.length > 0 && (
            <nav className="text-md opacity-90 drop-shadow-md">
              {breadcrumbs.map((crumb, index) => (
                <span key={index}>
                  {index !== 0 && <span className="mx-3">/</span>}
                  {index !== breadcrumbs.length - 1 ? (
                    <a
                      href="#"
                      className="hover:underline transition-opacity duration-300"
                    >
                      {crumb}
                    </a>
                  ) : (
                    <span>{crumb}</span>
                  )}
                </span>
              ))}
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}

export default Banner;
