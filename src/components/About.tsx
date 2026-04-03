import { useRef, useEffect, useState } from 'react';
import '../styles/About.css';

function Counter({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLHeadingElement>(null);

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

  return <h3 ref={ref}>{count}{suffix}</h3>;
}

function About() {
  return (
    <section className="section about-section">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2>About Cloudwapp Technologies</h2>
            <p>We're a passionate team of developers and designers who love turning ideas into digital reality. For over 5 years, we've been helping startups and businesses build scalable, beautiful applications that users love.</p>
            <p>Our mission is simple: <strong>Make great technology accessible to every business.</strong> Whether you're a startup with a groundbreaking idea or an established company looking to innovate, we're here to help you succeed.</p>
          </div>
          <div className="about-visual">
            <div className="about-card glass">
              <div className="stat-box"><Counter end={5} suffix="+" /><p>Years of Experience</p></div>
              <div className="stat-box"><Counter end={500} suffix="+" /><p>Projects Delivered</p></div>
              <div className="stat-box"><Counter end={50} suffix="+" /><p>Happy Clients</p></div>
              <div className="stat-box"><Counter end={98} suffix="%" /><p>Client Satisfaction</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
