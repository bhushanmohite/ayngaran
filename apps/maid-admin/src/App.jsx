import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Login from './pages/Login/Login';
import Signup from './pages/Signup/Signup';
import ScrollToTop from './components/common/ScrollToTop/ScrollToTop';
import Landing from './components/layout/Landing/Landing';
import Dashboard from './components/layout/Dashboard/Dashboard';
import Maids from './components/layout/Maids/Maids';
import Employers from './components/layout/Employers/Employers';
import AddMaid from './components/layout/AddMaid/AddMaid';
import EditMaid from './components/layout/EditMaid/EditMaid';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Admin Layout */}
        <Route path="/" element={<Landing />}>
          <Route index element={<Dashboard />} />
          <Route path="maids" element={<Maids />} />
          <Route path="maids/add" element={<AddMaid />} />
          <Route path="maids/:id/edit" element={<EditMaid />} />
          <Route path="employers" element={<Employers />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
