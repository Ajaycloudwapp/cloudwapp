import { FiArrowRight, FiCheck } from 'react-icons/fi';
import '../styles/CTABanner.css';

function CTABanner() {
  return (
    <section className="cta-banner">
      <div className="container cta-container">
        <div className="cta-content">
          <h2>Ready to Transform Your Business?</h2>
          <p>Join 50+ companies that have successfully launched their dream projects with us. Get a free consultation with our team today.</p>
          <div className="cta-benefits">
            <div className="benefit"><FiCheck className="check-icon" /><span>Free 30-minute consultation</span></div>
            <div className="benefit"><FiCheck className="check-icon" /><span>Custom project proposal</span></div>
            <div className="benefit"><FiCheck className="check-icon" /><span>No obligation whatsoever</span></div>
          </div>
          <div className="cta-buttons">
            <a href="#contact" className="btn btn-primary">Get Free Consultation <FiArrowRight /></a>
            <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">WhatsApp Us</a>
          </div>
        </div>
        <div className="cta-visual">
          <div className="cta-card glass">
            <div className="card-item"><span className="card-number">1</span><h4>Discovery Call</h4><p>Understand your vision</p></div>
            <div className="card-divider"></div>
            <div className="card-item"><span className="card-number">2</span><h4>Proposal</h4><p>Custom plan & pricing</p></div>
            <div className="card-divider"></div>
            <div className="card-item"><span className="card-number">3</span><h4>Development</h4><p>Build your project</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTABanner;
