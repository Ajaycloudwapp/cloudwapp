import '../styles/TechStack.css';

const technologies = [
  { name: 'Flutter', category: 'Mobile', icon: '📱' },
  { name: 'React', category: 'Frontend', icon: '⚛️' },
  { name: 'Node.js', category: 'Backend', icon: '🟩' },
  { name: 'React Native', category: 'Mobile', icon: '📱' },
  { name: 'Laravel', category: 'Backend', icon: '🔴' },
  { name: 'Firebase', category: 'Backend', icon: '🔥' },
  { name: 'MongoDB', category: 'Database', icon: '📊' },
  { name: 'PostgreSQL', category: 'Database', icon: '🐘' },
  { name: 'AWS', category: 'Cloud', icon: '☁️' },
  { name: 'Docker', category: 'DevOps', icon: '🐳' },
  { name: 'Next.js', category: 'Frontend', icon: '▲' },
  { name: 'GraphQL', category: 'API', icon: '🔷' },
];

const categories = ['Frontend', 'Mobile', 'Backend', 'Database', 'Cloud', 'DevOps', 'API'];

function TechStack() {
  return (
    <section className="section tech-stack-section">
      <div className="container">
        <div className="section-title"><h2>Technology Stack</h2><p>We use cutting-edge technologies to build high-performance applications</p></div>
        <div className="tech-grid">
          {technologies.map(tech => (
            <div key={tech.name} className="tech-card glass">
              <div className="tech-icon">{tech.icon}</div>
              <h3>{tech.name}</h3>
              <p>{tech.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechStack;
