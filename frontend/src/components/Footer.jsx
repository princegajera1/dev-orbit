import React, { useState } from 'react';
import './Footer.css';
import { ArrowRight } from 'lucide-react';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://formsubmit.co/ajax/princegajera944@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          email: email,
          _subject: "New Newsletter Subscriber!",
          _autoresponse: "Hello! Welcome to Dev Orbit. Thank you for subscribing to our newsletter! We will keep you updated with the latest news, updates, and tech insights. Have a great day!"
        })
      });
      const result = await res.json();
      if (result.success === 'true' || result.success === true) {
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-col">
            <div className="logo footer-logo">
              <h2>Dev <span className="highlight">Orbit</span></h2>
            </div>
            <p className="footer-desc">
              We are a leading IT company providing world-class web and mobile development services. We build digital products that power your business.
            </p>
            <div className="social-links">
              <a href="https://facebook.com/devorbit" target="_blank" rel="noreferrer"><FaFacebookF size={18} /></a>
              <a href="https://twitter.com/devorbit" target="_blank" rel="noreferrer"><FaTwitter size={18} /></a>
              <a href="https://linkedin.com/company/devorbit" target="_blank" rel="noreferrer"><FaLinkedinIn size={18} /></a>
              <a href="https://instagram.com/devorbit" target="_blank" rel="noreferrer"><FaInstagram size={18} /></a>
            </div>
          </div>
          
          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><a href="/#home"><ArrowRight size={16} /> Home</a></li>
              <li><a href="/#about"><ArrowRight size={16} /> About Us</a></li>
              <li><a href="/#services"><ArrowRight size={16} /> Services</a></li>
              <li><a href="/#process"><ArrowRight size={16} /> Process</a></li>
              <li><a href="/#contact"><ArrowRight size={16} /> Contact Us</a></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h3>Services</h3>
            <ul className="footer-links">
              <li><Link to="/web-development"><ArrowRight size={16} /> Web Development</Link></li>
              <li><a href="/#services"><ArrowRight size={16} /> Mobile Apps</a></li>
              <li><a href="/#services"><ArrowRight size={16} /> UI/UX Design</a></li>
              <li><a href="/#services"><ArrowRight size={16} /> Digital Marketing</a></li>
              <li><a href="/#services"><ArrowRight size={16} /> SEO Optimization</a></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h3>Newsletter</h3>
            <p className="footer-desc">Subscribe to our newsletter to get the latest updates and news.</p>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input 
                type="email" 
                name="email"
                placeholder="Email Address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
              <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                {status === 'sending' ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
            {status === 'success' && <p className="status-msg success">Thanks for subscribing! An email has been sent.</p>}
            {status === 'error' && <p className="status-msg error">Subscription failed. Try again.</p>}
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Dev Orbit. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
