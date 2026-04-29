import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import WebDevelopment from './pages/WebDevelopment';
import MobileApp from './pages/MobileApp';
import UiUx from './pages/UiUx';
import DigitalMarketing from './pages/DigitalMarketing';
import Cms from './pages/Cms';
import Backend from './pages/Backend';
import ServicesPage from './pages/ServicesPage';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main style={{ minHeight: '80vh' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/web-development" element={<WebDevelopment />} />
            <Route path="/mobile-app" element={<MobileApp />} />
            <Route path="/ui-ux" element={<UiUx />} />
            <Route path="/digital-marketing" element={<DigitalMarketing />} />
            <Route path="/cms" element={<Cms />} />
            <Route path="/backend" element={<Backend />} />
            <Route path="/services" element={<ServicesPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
