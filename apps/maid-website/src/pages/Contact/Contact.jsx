import Header from '../../components/common/Header/Header';
import Banner from '../../components/common/Banner/Banner';
import ContactDetails from '../../components/layout/ContactDetails/ContactDetails';
import Enquiry from '../../components/common/Enquiry/Enquiry';
import GoogleMap from '../../components/layout/GoogleMap/GoogleMap';
import Footer from '../../components/common/Footer/Footer';

function Contact() {
  return (
    <div className="min-h-screen">
      <Header />
      <Banner
        title="Contact Us"
        subtitle="Get in touch with our team"
        breadcrumbs={['Home', 'Contact Us']}
      />
      <ContactDetails />
      <Enquiry
        variant="light"
        subtitleText="SEND US A MESSAGE"
        titleText="Ready to Connect? Let's Start the Conversation"
        formTitle="Send Your Message Now!"
      />
      <GoogleMap />
      <Footer />
    </div>
  );
}

export default Contact;
