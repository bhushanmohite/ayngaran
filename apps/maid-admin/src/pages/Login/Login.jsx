import Header from '../../components/common/Header/Header';
import Banner from '../../components/common/Banner/Banner';
import Footer from '../../components/common/Footer/Footer';
import LogIn from '../../components/layout/Login/Login';

function Login() {
  return (
    <div className="min-h-screen">
      <Header />
      <Banner
        title="Ayngaran Log In"
        subtitle="Get in touch with our team"
        breadcrumbs={['Home', 'Ayngaran Log In']}
      />
      <LogIn />
      <Footer />
    </div>
  );
}

export default Login;
