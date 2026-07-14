import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Network from './pages/Network';
import Fleet from './pages/Fleet';
import Services from './pages/Services';
import Contact from './pages/Contact';

// Admin imports
import AdminLayout from './admin/AdminLayout';
import AdminLogin from './admin/Login';
import Dashboard from './admin/Dashboard';
import Reservations from './admin/Reservations';
import Colis from './admin/Colis';
import NouveauColis from './admin/NouveauColis';
import Flotte from './admin/Flotte';
import Chauffeurs from './admin/Chauffeurs';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/*" element={
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/network" element={<Network />} />
              <Route path="/fleet" element={<Fleet />} />
              <Route path="/services" element={<Services />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </Layout>
        } />

        {/* Admin Login */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Admin Routes */}
        <Route path="/admin/*" element={
          <AdminLayout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/reservations" element={<Reservations />} />
              <Route path="/colis" element={<Colis />} />
              <Route path="/nouveau-colis" element={<NouveauColis />} />
              <Route path="/flotte" element={<Flotte />} />
              <Route path="/chauffeurs" element={<Chauffeurs />} />
            </Routes>
          </AdminLayout>
        } />
      </Routes>
    </Router>
  );
}

export default App;