import React from 'react';
import './Services.css';
import { Layout, Smartphone, PenTool, TrendingUp, Monitor, Server, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const servicesData = [
  {
    icon: <Monitor size={40} />,
    title: 'Web Development',
    desc: 'Custom, scalable, and responsive websites built with modern frameworks.',
    link: '/web-development'
  },
  {
    icon: <Smartphone size={40} />,
    title: 'Mobile App Development',
    desc: 'Native and cross-platform mobile applications for iOS and Android.',
    link: '/mobile-app'
  },
  {
    icon: <PenTool size={40} />,
    title: 'UI/UX Design',
    desc: 'Intuitive and engaging user interfaces designed for optimal user experience.',
    link: '/ui-ux'
  },
  {
    icon: <TrendingUp size={40} />,
    title: 'Digital Marketing',
    desc: 'Strategic marketing solutions to boost your online presence and sales.',
    link: '/digital-marketing'
  },
  {
    icon: <Layout size={40} />,
    title: 'CMS Development',
    desc: 'Easy-to-manage content management systems like WordPress and Shopify.',
    link: '/cms'
  },
  {
    icon: <Server size={40} />,
    title: 'Backend Solutions',
    desc: 'Robust server-side architectures and API integrations.',
    link: '/backend'
  }
];

const Services = () => {
  const navigate = useNavigate();

  const handleCardClick = (link) => {
    if (link !== '#') {
      navigate(link);
    }
  };

  return (
    <section id="services" className="services section">
      <div className="container">
        <div className="section-title">
          <h2>Our <span style={{ color: 'var(--primary)' }}>Services</span></h2>
          <p>We offer a comprehensive suite of digital services designed to elevate your brand and streamline your operations.</p>
        </div>
        
        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div 
              key={index} 
              className="service-card" 
              onClick={() => handleCardClick(service.link)}
              style={{ cursor: service.link !== '#' ? 'pointer' : 'default' }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p style={{ marginBottom: '20px' }}>{service.desc}</p>
              
              {service.link !== '#' ? (
                <Link to={service.link} className="service-link">
                  Learn More <ArrowRight size={16} />
                </Link>
              ) : (
                <a href={service.link} className="service-link">
                  Learn More <ArrowRight size={16} />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
