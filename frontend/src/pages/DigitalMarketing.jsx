import React, { useEffect } from 'react';
import './ServiceDetail.css';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    id: 1,
    title: 'Global SEO Campaign',
    category: 'SEO / Organic Growth',
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    desc: 'Executed a global SEO strategy for a B2B software company, increasing organic traffic by 300% in 6 months.'
  },
  {
    id: 2,
    title: 'Social Media Domination',
    category: 'SMM / Content Strategy',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    desc: 'Managed a viral social media campaign that grew followers across Instagram and TikTok by over 500k.'
  },
  {
    id: 3,
    title: 'High-Converting PPC Ad',
    category: 'Google Ads / SEM',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    desc: 'Optimized Google Ads spending for an e-commerce brand, reducing CPC by 40% and doubling the conversion rate.'
  },
  {
    id: 4,
    title: 'Email Marketing Automation',
    category: 'CRM / Email Strategy',
    image: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    desc: 'Built an automated drip sequence using Mailchimp that generated $1M in direct revenue in its first year.'
  }
];

const DigitalMarketing = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="web-dev-page">
      <div className="page-header">
        <div className="container">
          <h1>Digital <span className="highlight">Marketing</span></h1>
          <p>We use data-driven marketing strategies to increase your visibility, drive traffic, and boost conversions. See our success stories.</p>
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
            <h2>Ready to skyrocket your growth?</h2>
            <Link to="/#contact" className="btn btn-primary cta-btn">
              Get a Free Quote <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DigitalMarketing;
