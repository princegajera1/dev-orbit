import React, { useEffect } from 'react';
import './ServicesPage.css';
import { Layout, Smartphone, PenTool, TrendingUp, Monitor, Server, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const servicesList = [
  {
    icon: <Monitor size={48} />,
    title: 'Web Development',
    desc: 'Custom, scalable, and responsive websites built with modern frameworks. We specialize in React, Node.js, and complex web architectures.',
    link: '/web-development'
  },
  {
    icon: <Smartphone size={48} />,
    title: 'Mobile App Development',
    desc: 'Native and cross-platform mobile applications for iOS and Android. Build an app that your users will love.',
    link: '/mobile-app'
  },
  {
    icon: <PenTool size={48} />,
    title: 'UI/UX Design',
    desc: 'Intuitive and engaging user interfaces designed for optimal user experience. We conduct deep research to understand your audience.',
    link: '/ui-ux'
  },
  {
    icon: <TrendingUp size={48} />,
    title: 'Digital Marketing',
    desc: 'Strategic marketing solutions to boost your online presence and sales. SEO, SEM, and social media campaigns that convert.',
    link: '/digital-marketing'
  },
  {
    icon: <Layout size={48} />,
    title: 'CMS Development',
    desc: 'Easy-to-manage content management systems like WordPress and Shopify. Take control of your content without coding.',
    link: '/cms'
  },
  {
    icon: <Server size={48} />,
    title: 'Backend Solutions',
    desc: 'Robust server-side architectures, database design, and secure RESTful API integrations powering your digital products.',
    link: '/backend'
  }
];

const ServicesPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="services-page">
      <div className="page-header">
        <div className="container">
          <h1>Our <span className="highlight">Services</span></h1>
          <p>We provide a comprehensive suite of digital services designed to elevate your brand, streamline your operations, and skyrocket your growth.</p>
        </div>
      </div>

      <section className="services-list-section section">
        <div className="container">
          <div className="services-page-grid">
            {servicesList.map((service, index) => (
              <div key={index} className="services-page-card">
                <div className="sp-icon-wrapper">{service.icon}</div>
                <h2>{service.title}</h2>
                <p>{service.desc}</p>
                {service.link !== '#' ? (
                  <Link to={service.link} className="sp-link">View Projects <ArrowRight size={18} /></Link>
                ) : (
                  <a href={service.link} className="sp-link">Learn More <ArrowRight size={18} /></a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
