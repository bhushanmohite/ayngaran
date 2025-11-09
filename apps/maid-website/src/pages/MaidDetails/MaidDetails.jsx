import Header from '../../components/common/Header/Header';
import Banner from '../../components/common/Banner/Banner';
import Footer from '../../components/common/Footer/Footer';
import MaidDetail from '../../components/layout/MaidDetail/MaidDetail';

function MaidDetails() {
  return (
    <div className="min-h-screen">
      <Header />
      <Banner
        title="Maid Details"
        subtitle="Get in touch with our team"
        breadcrumbs={['Home', 'Maid Details']}
      />
      <MaidDetail />
      <Footer />
    </div>
  );
}

export default MaidDetails;
