import React, { useEffect } from 'react';
import './ServiceDetail.css';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    id: 1,
    title: 'High-Traffic API Gateway',
    category: 'Node.js / Express',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    desc: 'Built a robust API gateway handling over 10 million requests per day with zero downtime using Node.js and Redis.'
  },
  {
    id: 2,
    title: 'Cloud Infrastructure Setup',
    category: 'AWS / Terraform',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    desc: 'Designed and deployed an auto-scaling, highly available cloud infrastructure on AWS for a global enterprise.'
  },
  {
    id: 3,
    title: 'Secure Payment Gateway',
    category: 'Python / Django',
    image: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    desc: 'Developed a PCI-DSS compliant secure backend architecture for processing thousands of financial transactions daily.'
  },
  {
    id: 4,
    title: 'Database Optimization',
    category: 'PostgreSQL / Graphql',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    desc: 'Optimized complex database queries and implemented GraphQL to reduce application data loading times by 80%.'
  }
];

const Backend = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="web-dev-page">
      <div className="page-header">
        <div className="container">
          <h1>Backend <span className="highlight">Solutions</span></h1>
          <p>We build secure, scalable, and ultra-fast backend architectures that power the most complex web and mobile applications.</p>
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
            <h2>Need a rock-solid backend architecture?</h2>
            <Link to="/#contact" className="btn btn-primary cta-btn">
              Get a Free Quote <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Backend;
