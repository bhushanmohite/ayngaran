import Header from '../../components/common/Header/Header';
import Banner from '../../components/common/Banner/Banner';
import Footer from '../../components/common/Footer/Footer';
import SignUp from '../../components/layout/Signup/Signup';

function Signup() {
  return (
    <div className="min-h-screen">
      <Header />
      <Banner
        title="Sign Up"
        subtitle="Get in touch with our team"
        breadcrumbs={['Home', 'Sign Up']}
      />
      <SignUp />
      <Footer />
    </div>
  );
}

export default Signup;
