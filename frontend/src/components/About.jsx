import React from 'react';
import './About.css';
import { CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="about section bg-light">
      <div className="container about-container">
        <div className="about-image">
          <div className="image-wrapper">
            <img src="/about.png" alt="About Dev Orbit" />
            <div className="experience-badge">
              <span className="years">10+</span>
              <span className="text">Years<br/>Experience</span>
            </div>
          </div>
        </div>
        <div className="about-content">
          <div className="section-title" style={{ textAlign: 'left', marginBottom: '30px' }}>
            <h2>About <span style={{ color: 'var(--primary)' }}>Dev Orbit</span></h2>
            <p style={{ margin: '0' }}>We are a team of passionate developers, designers, and strategists.</p>
          </div>
          <p className="about-desc">
            At Dev Orbit, we transform your ideas into reality. With over a decade of experience, we specialize in delivering scalable, high-performance web and mobile applications that drive business growth.
          </p>
          <ul className="about-list">
            <li><CheckCircle className="icon" size={20} /> Premium Web & App Development</li>
            <li><CheckCircle className="icon" size={20} /> Cutting-edge Technologies</li>
            <li><CheckCircle className="icon" size={20} /> 100% Client Satisfaction</li>
            <li><CheckCircle className="icon" size={20} /> 24/7 Dedicated Support</li>
          </ul>
          <a href="#contact" className="btn btn-primary">Discover More</a>
        </div>
      </div>
    </section>
  );
};

export default About;
