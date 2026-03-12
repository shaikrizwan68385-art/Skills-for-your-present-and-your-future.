import React from 'react';
import './Hero.css';

const Hero = ({ onSignupClick }) => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-text-area">
          <p className="hero-eyebrow">LEARN AT YOUR OWN PACE</p>
          <h1 className="hero-title">
            Skills for your present<br />and your future.
          </h1>
          <p className="hero-subtitle">
            World-class courses taught by expert instructors. Start learning today and unlock your potential.
          </p>
          
          <div className="hero-actions">
            <button className="button hero-btn-primary" onClick={() => {
              document.querySelector('.courses-section')?.scrollIntoView({ behavior: 'smooth' });
            }}>Browse courses</button>
            <button className="button hero-btn-secondary" onClick={onSignupClick}>Sign up free</button>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat-item">
            <h3 className="stat-value">5+</h3>
            <p className="stat-label">EXPERT COURSES</p>
          </div>
          <div className="stat-item">
            <h3 className="stat-value">500K+</h3>
            <p className="stat-label">STUDENTS ENROLLED</p>
          </div>
          <div className="stat-item">
            <h3 className="stat-value">4.7★</h3>
            <p className="stat-label">AVERAGE RATING</p>
          </div>
          <div className="stat-item">
            <h3 className="stat-value">100%</h3>
            <p className="stat-label">FREE TO TRY</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
