import { useRef, useEffect, useState } from 'react';
import '../styles/Clients.css';

const clients = [
  { id: 1, name: 'TechStart India', logo: '🏢' },
  { id: 2, name: 'E-Commerce Solutions', logo: '🛒' },
  { id: 3, name: 'Healthcare Platform', logo: '⚕️' },
  { id: 4, name: 'Fintech Startup', logo: '💳' },
  { id: 5, name: 'EdTech Platform', logo: '🎓' },
  { id: 6, name: 'Travel & Tourism', logo: '✈️' },
  { id: 7, name: 'Food Delivery', logo: '🍕' },
  { id: 8, name: 'Social Platform', logo: '👥' },
];

function CounterValue({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStarted(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let start: number; let frame: number;
    const animate = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 2000, 1);
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * end));
      if (p < 1) frame = requestAnimationFrame(animate); else setCount(end);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [started, end]);

  return <span className="stat-value" ref={ref}>{count}{suffix}</span>;
}

function Clients() {
  return (
    <section className="section clients-section">
      <div className="container">
        <div className="section-title"><h2>Trusted by Industry Leaders</h2><p>Join 50+ companies that have transformed their business with our solutions</p></div>
        <div className="clients-grid">
          {clients.map(c => (
            <div key={c.id} className="client-card glass">
              <div className="client-logo">{c.logo}</div>
              <h4>{c.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Clients;
