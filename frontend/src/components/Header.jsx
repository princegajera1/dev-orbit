import React, { useState, useEffect } from 'react';
import './Header.css';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <div className="logo">
          <Link to="/">
            <h2>Dev <span className="highlight">Orbit</span></h2>
          </Link>
        </div>
        
        <nav className={`nav ${isMobileMenuOpen ? 'open' : ''}`}>
          <ul className="nav-list">
            <li><a href="/#home" onClick={() => setIsMobileMenuOpen(false)}>Home</a></li>
            <li><a href="/#about" onClick={() => setIsMobileMenuOpen(false)}>About Us</a></li>
            <li><a href="/#services" onClick={() => setIsMobileMenuOpen(false)}>Services</a></li>
            <li><a href="/#process" onClick={() => setIsMobileMenuOpen(false)}>Process</a></li>
            <li><a href="/#contact" className="btn btn-primary" onClick={() => setIsMobileMenuOpen(false)}>Contact Us</a></li>
          </ul>
        </nav>

        <button className="mobile-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
