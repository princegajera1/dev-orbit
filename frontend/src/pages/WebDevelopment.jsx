import React, { useEffect } from 'react';
import './ServiceDetail.css';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    category: 'Shopify / React',
    image: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    desc: 'A high-converting e-commerce platform for a fashion brand, featuring headless architecture and ultra-fast loading speeds.'
  },
  {
    id: 2,
    title: 'FinTech Dashboard',
    category: 'React / Node.js',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    desc: 'An intuitive dashboard for a financial institution to monitor real-time stock analytics and user portfolio performance.'
  },
  {
    id: 3,
    title: 'Healthcare Portal',
    category: 'Next.js / Express',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    desc: 'A secure and compliant patient portal allowing users to book appointments and view medical records online.'
  },
  {
    id: 4,
    title: 'SaaS Landing Page',
    category: 'Vite / Tailwind',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    desc: 'A conversion-optimized landing page for a B2B SaaS startup with dynamic pricing tables and 3D animations.'
  }
];

const WebDevelopment = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="web-dev-page">
      <div className="page-header">
        <div className="container">
          <h1>Web <span className="highlight">Development</span></h1>
          <p>We build robust, scalable, and stunning web applications tailored to your specific business needs. Take a look at some of our recent web projects below.</p>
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
            <h2>Ready to start your project?</h2>
            <Link to="/#contact" className="btn btn-primary cta-btn">
              Get a Free Quote <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WebDevelopment;
