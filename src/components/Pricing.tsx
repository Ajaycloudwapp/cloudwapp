import { FiCheck } from 'react-icons/fi';
import '../styles/Pricing.css';

const plans = [
  {
    id: 1, name: 'Startup MVP', price: '₹2,50,000', duration: 'Starting from',
    description: 'Perfect for validating your app idea quickly', timeline: '6-8 weeks',
    features: ['Core features & MVP', '1 Platform (iOS or Android)', '3-4 Screen flows', 'Basic UI/UX Design', '1 Round of revisions', 'API Integration', '1 Month Free Support', 'Source code included'],
    highlighted: false,
  },
  {
    id: 2, name: 'Standard App', price: '₹8,00,000', duration: 'Starting from',
    description: 'Full-featured app for market launch', timeline: '3-4 months',
    features: ['Complete feature set', 'iOS + Android (Flutter)', '8-10 Screen flows', 'Premium UI/UX Design', '2 Rounds of revisions', 'Multiple API Integration', 'Testing & QA', '3 Months Free Support', 'Analytics Integration', 'Source code + Documentation'],
    highlighted: true,
  },
  {
    id: 3, name: 'Enterprise Solution', price: '₹25,00,000+', duration: 'Custom pricing',
    description: 'Complex apps with advanced features', timeline: '4-6 months',
    features: ['Unlimited features', 'Multi-platform', 'Unlimited screen flows', 'Bespoke UI/UX Design', 'Unlimited revisions', 'Complex API Integration', 'Comprehensive Testing', '6 Months Free Support', 'Advanced Analytics', 'Dedicated Team', 'Custom Backend', 'Security Audit Included'],
    highlighted: false,
  },
];

function Pricing() {
  return (
    <section className="section pricing-section">
      <div className="container">
        <div className="section-title"><h2>Simple, Transparent Pricing</h2><p>No hidden costs. All-inclusive packages with clear deliverables.</p></div>
        <div className="pricing-grid">
          {plans.map(plan => (
            <div key={plan.id} className={`pricing-card glass ${plan.highlighted ? 'featured' : ''}`}>
              {plan.highlighted && <div className="badge-featured">Most Popular</div>}
              <div className="plan-header"><h3>{plan.name}</h3><p className="plan-description">{plan.description}</p></div>
              <div className="plan-price">
                <span className="duration">{plan.duration}</span>
                <span className="price">{plan.price}</span>
                <span className="timeline">Timeline: {plan.timeline}</span>
              </div>
              <a href="#contact" className="btn btn-primary plan-cta">Get Quote</a>
              <div className="plan-divider"></div>
              <ul className="plan-features">
                {plan.features.map((f, i) => (
                  <li key={i}><FiCheck style={{ color: 'var(--cw-success)', flexShrink: 0 }} /> {f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
