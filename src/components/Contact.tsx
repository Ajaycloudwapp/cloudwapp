import { useState, FormEvent, ChangeEvent } from 'react';
import { FiPhone, FiMail, FiMessageCircle } from 'react-icons/fi';
import '../styles/Contact.css';

interface FormData {
  name: string;
  phone: string;
  whatsapp: string;
  email: string;
  projectTitle: string;
  projectBudget: string;
  projectTimeline: string;
  projectDetail: string;
}

function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '', phone: '', whatsapp: '', email: '',
    projectTitle: '', projectBudget: '', projectTimeline: '', projectDetail: '',
  });
  const [status, setStatus] = useState<{ type: string; message: string } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Contact number is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Please enter a valid email';
    if (!formData.projectDetail.trim()) newErrors.projectDetail = 'Project detail is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setStatus({ type: 'error', message: 'Please fill all required fields correctly' });
      return;
    }

    setStatus({ type: 'success', message: "Thank you! We'll contact you within 24 hours." });
    setFormData({ name: '', phone: '', whatsapp: '', email: '', projectTitle: '', projectBudget: '', projectTimeline: '', projectDetail: '' });
    setErrors({});
    setTimeout(() => setStatus(null), 5000);
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-header"><h2>Let's Create an Amazing Project Together!</h2><p>Get a free consultation and custom quote for your project</p></div>
        <div className="contact-wrapper">
          <div className="contact-form-container">
            <h3>Let's Connect & Collaborate</h3>
            {status && <div className={`form-status ${status.type}`}>{status.message}</div>}
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Your Name *</label>
                <input id="name" type="text" name="name" placeholder="Enter your full name" value={formData.name} onChange={handleChange} className={errors.name ? 'error' : ''} />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Your Contact Number *</label>
                  <input id="phone" type="tel" name="phone" placeholder="+91-XXXX-XXXX-XX" value={formData.phone} onChange={handleChange} className={errors.phone ? 'error' : ''} />
                  {errors.phone && <span className="error-text">{errors.phone}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="whatsapp">Your WhatsApp Number</label>
                  <input id="whatsapp" type="tel" name="whatsapp" placeholder="+91-XXXX-XXXX-XX" value={formData.whatsapp} onChange={handleChange} />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input id="email" type="email" name="email" placeholder="your@email.com" value={formData.email} onChange={handleChange} className={errors.email ? 'error' : ''} />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="projectTitle">Project Title</label>
                  <input id="projectTitle" type="text" name="projectTitle" placeholder="e.g. E-commerce App" value={formData.projectTitle} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="projectBudget">Project Budget</label>
                  <select id="projectBudget" name="projectBudget" value={formData.projectBudget} onChange={handleChange}>
                    <option value="">Select Budget Range</option>
                    <option value="< $5,000">&lt; $5,000</option>
                    <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                    <option value="$10,000 - $25,000">$10,000 - $25,000</option>
                    <option value="$25,000 - $50,000">$25,000 - $50,000</option>
                    <option value="$50,000+">$50,000+</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="projectTimeline">Project Timeline</label>
                <select id="projectTimeline" name="projectTimeline" value={formData.projectTimeline} onChange={handleChange}>
                  <option value="">Select Timeline</option>
                  <option value="< 1 month">&lt; 1 month</option>
                  <option value="1 - 3 months">1 - 3 months</option>
                  <option value="3 - 6 months">3 - 6 months</option>
                  <option value="6+ months">6+ months</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="projectDetail">Project Detail *</label>
                <textarea id="projectDetail" name="projectDetail" placeholder="Tell us about your project requirements, features, and goals..." value={formData.projectDetail} onChange={handleChange} rows={5} className={errors.projectDetail ? 'error' : ''} />
                {errors.projectDetail && <span className="error-text">{errors.projectDetail}</span>}
              </div>
              <button type="submit" className="btn btn-submit">Send Message</button>
            </form>
          </div>
          <div className="contact-info-container">
            <div className="contact-info-card glass">
              <h3>Quick Contact</h3>
              <p>Prefer to reach us directly? We're here to help!</p>
              <div className="contact-methods">
                <a href="tel:+919999999999" className="contact-method glass"><div className="method-icon"><FiPhone /></div><div className="method-content"><h4>Call Us</h4><p>+91-XXX-XXX-XXXX</p></div></a>
                <a href="mailto:hello@cloudwapp.com" className="contact-method glass"><div className="method-icon"><FiMail /></div><div className="method-content"><h4>Email Us</h4><p>hello@cloudwapp.com</p></div></a>
                <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="contact-method glass"><div className="method-icon"><FiMessageCircle /></div><div className="method-content"><h4>WhatsApp</h4><p>Quick response chat</p></div></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
