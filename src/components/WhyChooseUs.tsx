import { FiZap, FiCode, FiHeadphones, FiTrendingUp, FiShield, FiUsers } from 'react-icons/fi';
import '../styles/WhyChoose.css';

const reasons = [
  { id: 1, title: 'Fast Delivery', description: 'We understand time is money. Agile development ensures your project launches on schedule.', icon: FiZap },
  { id: 2, title: 'Clean Code', description: 'Scalable, maintainable code that grows with your business without technical debt.', icon: FiCode },
  { id: 3, title: 'Strong Communication', description: "Regular updates, transparent reporting, and open channels. You're always in the loop.", icon: FiHeadphones },
  { id: 4, title: 'Proven Results', description: '500+ projects delivered, 50+ happy clients, 98% satisfaction rate across 5+ years.', icon: FiTrendingUp },
  { id: 5, title: 'Post-Launch Support', description: "24/7 monitoring, bug fixes, and continuous improvements. We don't abandon you after launch.", icon: FiShield },
  { id: 6, title: 'Expert Team', description: 'Certified developers with expertise in Flutter, React, Node.js, and more.', icon: FiUsers },
];

function WhyChooseUs() {
  return (
    <section className="section why-choose-section">
      <div className="container">
        <div className="why-choose-header"><h2>Why Choose Cloudwapp?</h2><p>We're not just a development company. We're your technology partner committed to your success.</p></div>
        <div className="reasons-grid">
          {reasons.map(r => {
            const Icon = r.icon;
            return (
              <div key={r.id} className="reason-card glass">
                <div className="reason-icon"><Icon /></div>
                <h3>{r.title}</h3>
                <p>{r.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
