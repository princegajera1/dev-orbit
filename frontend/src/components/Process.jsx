import React from 'react';
import './Process.css';
import { Search, PenTool, Code, Rocket } from 'lucide-react';

const processData = [
  { step: '01', icon: <Search size={32} />, title: 'Research & Analysis' },
  { step: '02', icon: <PenTool size={32} />, title: 'Design & Prototyping' },
  { step: '03', icon: <Code size={32} />, title: 'Development' },
  { step: '04', icon: <Rocket size={32} />, title: 'Testing & Launch' }
];

const Process = () => {
  return (
    <section id="process" className="process section bg-light">
      <div className="container">
        <div className="section-title">
          <h2>Working <span style={{ color: 'var(--primary)' }}>Process</span></h2>
          <p>Our streamlined workflow ensures successful project delivery on time, every time.</p>
        </div>
        
        <div className="process-grid">
          {processData.map((item, index) => (
            <div key={index} className="process-item">
              <div className="process-icon-wrap">
                <div className="process-step">{item.step}</div>
                <div className="process-icon">{item.icon}</div>
              </div>
              <h3>{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
