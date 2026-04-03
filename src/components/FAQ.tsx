import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import '../styles/FAQ.css';

const faqs = [
  { id: 1, question: 'What is the typical timeline for a mobile app development project?', answer: 'Most mobile apps take 3-6 months depending on complexity. Simple apps can be ready in 6-8 weeks, while complex apps may take 6-9 months.' },
  { id: 2, question: 'How much does it cost to build a mobile app?', answer: 'App costs vary based on complexity. Simple MVP apps start from ₹2-5 lakhs, medium complexity apps from ₹8-15 lakhs, and enterprise solutions from ₹25+ lakhs.' },
  { id: 3, question: 'Do you provide support after launching the app?', answer: 'Yes! We provide 24/7 post-launch support including bug fixes, performance optimization, and feature updates.' },
  { id: 4, question: 'What is your development process?', answer: 'Our process includes 6 main phases: Discovery, UI/UX Design, Development, Testing, Launch, and Ongoing Support.' },
  { id: 5, question: 'Can you help with both iOS and Android?', answer: 'Absolutely! We specialize in Flutter for cross-platform development (iOS + Android from one codebase).' },
  { id: 6, question: 'Do you sign NDAs for confidential projects?', answer: 'Yes, we sign NDAs and maintain strict confidentiality for all client projects.' },
];

function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null);

  return (
    <section className="section faq-section">
      <div className="container">
        <div className="section-title"><h2>Frequently Asked Questions</h2><p>Everything you need to know about our services</p></div>
        <div className="faq-container">
          <div className="faq-content">
            {faqs.map(faq => (
              <div key={faq.id} className="faq-item glass">
                <button className="faq-question" onClick={() => setOpenId(openId === faq.id ? null : faq.id)}>
                  <span>{faq.question}</span>
                  <FiChevronDown className={`chevron ${openId === faq.id ? 'open' : ''}`} />
                </button>
                {openId === faq.id && <div className="faq-answer"><p>{faq.answer}</p></div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
