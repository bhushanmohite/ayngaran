import Header from '../../components/common/Header/Header';
import Banner from '../../components/common/Banner/Banner';
import Footer from '../../components/common/Footer/Footer';
import SearchMaid from '../../components/layout/SearchMaid/SearchMaid';

function MaidDetails() {
  return (
    <div className="min-h-screen">
      <Header />
      <Banner
        title="Find a Maid"
        subtitle="Get in touch with our team"
        breadcrumbs={['Home', 'Find a Maid']}
      />
      <SearchMaid />
      <Footer />
    </div>
  );
}

export default MaidDetails;
