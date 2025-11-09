import Header from '../../components/common/Header/Header';
import Banner from '../../components/common/Banner/Banner';
import WhoWeAre from '../../components/common/WhoWeAre/WhoWeAre';
import OurProcess from '../../components/layout/OurProcess/OurProcess';
import OurApproach from '../../components/layout/OurApproach/OurApproach';
import WhyChooseUs from '../../components/common/WhyChooseUs/WhyChooseUs';
import Testimonials from '../../components/common/Testimonials/Testimonials';
import Footer from '../../components/common/Footer/Footer';

function AboutUs() {
  return (
    <div className="min-h-screen">
      <Header />
      <Banner
        title="About Us"
        subtitle="Learn more about our mission and values"
        breadcrumbs={['Home', 'About Us']}
      />
      <WhoWeAre />
      <OurProcess />
      <OurApproach />
      <WhyChooseUs />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default AboutUs;
