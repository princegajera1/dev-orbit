import React, { useState, useEffect } from 'react';
import './Hero.css';
import { Link } from 'react-router-dom';

const words = ["Web Development", "Mobile Apps", "UI/UX Design", "Digital Marketing", "E-Commerce"];

const Hero = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        <div className="hero-content animate-fade">
          <h1>
            We Build Premium <br />
            <span className="rotating-text">{words[currentWordIndex]}</span> <br />
            Solutions.
          </h1>
          <p>
            Dev Orbit is a top-tier technology agency providing cutting-edge solutions to help businesses thrive in the digital era.
          </p>
          <div className="hero-btns">
            <a href="/#contact" className="btn btn-primary">Get Started</a>
            <Link to="/services" className="btn btn-outline">Our Services</Link>
          </div>
        </div>
        <div className="hero-image animate-fade">
          <div className="blob-bg"></div>
          <img src="/hero.png" alt="Dev Orbit Technology" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
