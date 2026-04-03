import { FiMessageCircle, FiPenTool, FiCode, FiCheckCircle, FiHeadphones } from 'react-icons/fi';
import '../styles/Process.css';

const steps = [
  { number: '1', title: 'Consultation', description: 'We understand your vision, business goals, and target audience', icon: FiMessageCircle },
  { number: '2', title: 'UI/UX Design', description: 'Beautiful, intuitive designs that users love', icon: FiPenTool },
  { number: '3', title: 'Development', description: 'Clean, scalable code using latest technologies', icon: FiCode },
  { number: '4', title: 'Testing', description: 'Comprehensive QA to ensure zero bugs at launch', icon: FiCheckCircle },
  { number: '5', title: 'Launch', description: 'Smooth deployment to production with zero downtime', icon: FiCheckCircle }
];

function Process() {
  return (
    <section className="section process-section">
      <div className="container">
        <div className="section-title"><h2>Our Process</h2><p>Professional methodology ensuring quality and timely delivery</p></div>
        <div className="process-timeline">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="process-item">
                <div className="process-card glass">
                  <div className="step-number">{step.number}</div>
                  <div className="step-icon"><Icon /></div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                {index < steps.length - 1 && <div className="process-arrow">→</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Process;
