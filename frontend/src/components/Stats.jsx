import React, { useState, useEffect, useRef } from 'react';
import './Stats.css';

const statsData = [
  { label: 'Happy Clients', value: 500, suffix: '+' },
  { label: 'Projects Completed', value: 850, suffix: '+' },
  { label: 'Years Experience', value: 10, suffix: '+' },
  { label: 'Team Experts', value: 50, suffix: '+' },
];

const Stats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (statsRef.current) {
      observer.observe(statsRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats section" ref={statsRef}>
      <div className="container stats-container">
        {statsData.map((stat, index) => (
          <div key={index} className="stat-card">
            <h3 className="stat-value">
              {isVisible ? (
                <Counter end={stat.value} duration={2000} />
              ) : (
                '0'
              )}
              {stat.suffix}
            </h3>
            <p className="stat-label">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const Counter = ({ end, duration }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(Math.ceil(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration]);

  return <span>{count}</span>;
};

export default Stats;
