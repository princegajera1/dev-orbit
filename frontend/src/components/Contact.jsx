import React, { useState } from 'react';
import './Contact.css';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevents redirection
    setStatus('sending');
    
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message
        }),
      });
      
      const result = await res.json();
      
      if (result.success === 'true' || result.success === true) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="section-title">
          <h2>Get in <span style={{ color: 'var(--primary)' }}>Touch</span></h2>
          <p>Have a project in mind? Let's discuss how we can help your business grow.</p>
        </div>

        <div className="contact-wrapper">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p className="contact-desc">We're here to help and answer any question you might have. We look forward to hearing from you.</p>
            
            <div className="info-item">
              <a href="https://maps.google.com/?q=Ahmedabad,+Gujarat,+India" target="_blank" rel="noreferrer" className="info-icon hover-icon"><MapPin /></a>
              <div>
                <h4>Our Location</h4>
                <p><a href="https://maps.google.com/?q=Ahmedabad,+Gujarat,+India" target="_blank" rel="noreferrer" style={{color: 'inherit', textDecoration: 'none'}}>Ahmedabad, Gujarat, India</a></p>
              </div>
            </div>
            
            <div className="info-item">
              <a href="tel:+919876543210" className="info-icon hover-icon"><Phone /></a>
              <div>
                <h4>Phone Number</h4>
                <p><a href="tel:+919876543210" style={{color: 'inherit', textDecoration: 'none'}}>+91 98765 43210</a></p>
              </div>
            </div>
            
            <div className="info-item">
              <a href="mailto:princegajera944@gmail.com" className="info-icon hover-icon"><Mail /></a>
              <div>
                <h4>Email Address</h4>
                <p><a href="mailto:princegajera944@gmail.com" style={{color: 'inherit', textDecoration: 'none'}}>princegajera944@gmail.com</a></p>
              </div>
            </div>
          </div>

          <div className="contact-form-wrap">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="input-group">
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your Name" required />
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your Email" required />
              </div>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number" required />
              <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Your Message" rows="5" required></textarea>
              <button type="submit" className="btn btn-primary submit-btn">
                {status === 'sending' ? 'Sending...' : <><Send size={18} /> Send Message</>}
              </button>
              {status === 'success' && <p className="status-msg success">Message sent successfully!</p>}
              {status === 'error' && <p className="status-msg error">Error sending message. Please try again later.</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
