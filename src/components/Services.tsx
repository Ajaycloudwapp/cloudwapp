import { FiSmartphone, FiGlobe, FiPenTool, FiCpu } from 'react-icons/fi';
import '../styles/Services.css';

const services = [
  { id: 1, title: 'Mobile App Development', icon: FiSmartphone, description: 'Native iOS & Android apps, Flutter development for cross-platform solutions', benefits: ['Fast deployment', 'Cross-platform support', 'High performance'] },
  { id: 2, title: 'Web Development', icon: FiGlobe, description: 'React, Next.js, Node.js, and Laravel for scalable web applications', benefits: ['Responsive design', 'SEO optimized', 'Scalable architecture'] },
  { id: 3, title: 'UI/UX Design', icon: FiPenTool, description: 'Beautiful, intuitive interfaces with focus on user experience', benefits: ['User-centric design', 'Modern aesthetics', 'Accessibility'] },
  { id: 4, title: 'Custom Software Solutions', icon: FiCpu, description: 'Tailored solutions for your specific business needs and requirements', benefits: ['Custom features', 'Business logic', 'Integration ready'] },
  { id: 5, title: 'Maintenance & Support', icon: FiCpu, description: '24/7 support, bug fixes, and continuous improvements for your apps', benefits: ['24/7 availability', 'Proactive monitoring', 'Regular updates'] },
];

function Services() {
  return (
    <section className="section services-section">
      <div className="container">
        <div className="section-title"><h2>Our Services</h2><p>Comprehensive solutions for your digital transformation</p></div>
        <div className="services-grid">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div key={service.id} className="service-card glass">
                <div className="service-icon"><IconComponent /></div>
                <h3>{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <ul className="service-benefits">
                  {service.benefits.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
