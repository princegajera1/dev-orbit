import React, { useEffect } from 'react';
import './ServiceDetail.css';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    id: 1,
    title: 'Fintech Dashboard Redesign',
    category: 'UX Research / Figma',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    desc: 'Redesigned a legacy banking dashboard to improve usability, resulting in a 40% increase in user retention.'
  },
  {
    id: 2,
    title: 'Travel Booking App UI',
    category: 'Prototyping / UI Design',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    desc: 'Created a visually stunning and highly intuitive interface for a next-gen flight and hotel booking platform.'
  },
  {
    id: 3,
    title: 'E-Learning Platform',
    category: 'User Testing / Wireframing',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    desc: 'Developed comprehensive wireframes and conducted user testing for a platform catering to over 100k students.'
  },
  {
    id: 4,
    title: 'Healthcare App Design System',
    category: 'Design System / Accessibility',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    desc: 'Built a fully accessible, scalable design system from scratch for a major healthcare provider network.'
  }
];

const UiUx = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="web-dev-page">
      <div className="page-header">
        <div className="container">
          <h1>UI/UX <span className="highlight">Design</span></h1>
          <p>We craft intuitive, engaging, and accessible user interfaces backed by deep user research. Explore our design case studies.</p>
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
            <h2>Ready to transform your user experience?</h2>
            <Link to="/#contact" className="btn btn-primary cta-btn">
              Get a Free Quote <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default UiUx;
