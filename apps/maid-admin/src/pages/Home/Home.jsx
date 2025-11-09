import Header from '../../components/common/Header/Header';
import HomeBanner from '../../components/layout/HomeBanner/HomeBanner';
import WhoWeAre from '../../components/common/WhoWeAre/WhoWeAre';
import WhyChooseUs from '../../components/common/WhyChooseUs/WhyChooseUs';
import Testimonials from '../../components/common/Testimonials/Testimonials';
import Enquiry from '../../components/common/Enquiry/Enquiry';
import FaqHome from '../../components/layout/FaqHome/FaqHome';
import Footer from '../../components/common/Footer/Footer';

function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <HomeBanner />
      <WhoWeAre />
      <WhyChooseUs />
      <Testimonials />
      <Enquiry variant="default" />
      <FaqHome />
      <Footer />
    </div>
  );
}

export default Home;
