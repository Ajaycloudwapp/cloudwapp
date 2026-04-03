import { useRef, useEffect, useState } from 'react';
import { FiArrowRight, FiPhone } from 'react-icons/fi';
import '../styles/Hero.css';

function CounterStat({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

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

  return (
    <div className="stat" ref={ref}>
      <span className="stat-number">{count}{suffix}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Build Scalable <span className="text-gradient">Mobile & Web Apps</span>
          </h1>
          <p className="hero-subtitle">
            Flutter, React & Node.js experts delivering fast, reliable solutions for Startups & Businesses
          </p>
          <div className="hero-ctas">
            <button className="btn btn-primary">
              <span>Get Free Consultation</span>
              <FiArrowRight />
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card glass">
            <div className="card-header">
              <div className="dot red"></div>
              <div className="dot yellow"></div>
              <div className="dot green"></div>
            </div>
            <div className="card-body">
              <div className="code-line">
                <span className="code-keyword">const</span> <span className="code-var">buildApp</span> <span className="code-keyword">=</span> () =&gt;
              </div>
              <div className="code-line indent">
                <span className="code-keyword">return</span> <span className="code-string">"Amazing App"</span>
              </div>
              <div className="code-line indent">
                <span className="code-keyword">{'}'}</span>
              </div>
            </div>
          </div>
          <div className="floating-icon"><span>⚡</span></div>
          <div className="floating-icon icon-2"><span>💡</span></div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
