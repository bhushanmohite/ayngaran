import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './pages/Home/Home';
import AboutUs from './pages/About/About-Us';
import Services from './pages/Services/Services';
import FAQ from './pages/FAQ/faq';
import FindMaid from './pages/FindMaid/FindMaid';
import MaidDetails from './pages/MaidDetails/MaidDetails';
import ContactUs from './pages/Contact/Contact';
import Login from './pages/Login/Login';
import Signup from './pages/Signup/Signup';
import ScrollToTop from './components/common/ScrollToTop/ScrollToTop';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/services" element={<Services />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/find-maid" element={<FindMaid />} />
        <Route path="/maid-details" element={<MaidDetails />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}

export default App;
