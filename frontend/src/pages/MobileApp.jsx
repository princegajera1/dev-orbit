import React, { useEffect } from 'react';
import './ServiceDetail.css';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    id: 1,
    title: 'Fitness Tracking App',
    category: 'React Native / Firebase',
    image: 'https://images.unsplash.com/photo-1526502781254-207d57fb4a7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    desc: 'A cross-platform fitness app with real-time workout tracking, personalized goals, and social sharing features.'
  },
  {
    id: 2,
    title: 'Food Delivery Delivery',
    category: 'Flutter / Node.js',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    desc: 'An intuitive food delivery application with live GPS tracking, advanced filtering, and instant payments.'
  },
  {
    id: 3,
    title: 'Smart Home Controller',
    category: 'Swift / IoT',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    desc: 'An iOS native app allowing users to control their smart home devices seamlessly from anywhere.'
  },
  {
    id: 4,
    title: 'Crypto Wallet App',
    category: 'Kotlin / Web3',
    image: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    desc: 'A highly secure Android crypto wallet featuring biometric login and real-time market data visualization.'
  }
];

const MobileApp = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="web-dev-page">
      <div className="page-header">
        <div className="container">
          <h1>Mobile App <span className="highlight">Development</span></h1>
          <p>We build native and cross-platform mobile experiences that users love. Check out some of our top mobile applications below.</p>
        </div>
      </div>

      <section className="portfolio-section section">
        <div className="container">
          <div className="portfolio-grid">
            {projects.map((project) => (
              <div key={project.id} className="portfolio-card">
                <div className="portfolio-image">
                  <img src={project.image} alt={project.title} />
                  <div className="portfolio-overlay">
                    <a href="#" className="view-project-btn"><ExternalLink size={20} /></a>
                  </div>
                </div>
                <div className="portfolio-info">
                  <span className="portfolio-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.desc}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="cta-section">
            <h2>Ready to start your mobile project?</h2>
            <Link to="/#contact" className="btn btn-primary cta-btn">
              Get a Free Quote <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MobileApp;
