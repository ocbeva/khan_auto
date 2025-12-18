import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-page">
      {/* Герой секция */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">KHAN AUTO</h1>
          <p className="hero-subtitle">
            Curated selection of exceptional automobiles
          </p>
          <div className="hero-line"></div>
          <p className="hero-description">
            Discreet acquisition of premium vehicles for the discerning individual.
            Where rarity meets refinement.
          </p>
          <div className="hero-actions">
            <Link to="/catalog" className="hero-button">View Collection</Link>
            <Link to="/contacts" className="hero-button-outline">Private Consultation</Link>
          </div>
        </div>
      </section>

      {/* Преимущества */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Discerning Excellence</h2>
            <p className="section-subtitle">
              Our commitment to unparalleled quality and discretion
            </p>
          </div>
          
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-number">01</div>
              <h3 className="feature-title">Provenance Verified</h3>
              <p className="feature-text">
                Every vehicle undergoes exhaustive authentication and history verification.
              </p>
            </div>
            
            <div className="feature-item">
              <div className="feature-number">02</div>
              <h3 className="feature-title">Discrete Acquisition</h3>
              <p className="feature-text">
                Confidential transactions tailored to individual requirements and timelines.
              </p>
            </div>
            
            <div className="feature-item">
              <div className="feature-number">03</div>
              <h3 className="feature-title">White Glove Service</h3>
              <p className="feature-text">
                Comprehensive concierge services from acquisition to ongoing maintenance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Призыв к действию */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Begin Your Journey</h2>
            <p className="cta-text">
              Schedule a private consultation to discuss your requirements.
            </p>
            <Link to="/contacts" className="cta-button">
              Request Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;