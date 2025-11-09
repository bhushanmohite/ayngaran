import Header from '../../components/common/Header/Header';
import Banner from '../../components/common/Banner/Banner';
import Services from '../../components/layout/Services/Services';
import Footer from '../../components/common/Footer/Footer';

function ServicesPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <Banner
        title="Our Services"
        subtitle="Comprehensive domestic helper services"
        breadcrumbs={['Home', 'Our Services']}
      />
      <Services />
      <Footer />
    </div>
  );
}

export default ServicesPage;
