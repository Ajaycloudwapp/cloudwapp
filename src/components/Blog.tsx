import { FiArrowRight, FiCalendar, FiUser } from 'react-icons/fi';
import '../styles/Blog.css';

const articles = [
  { id: 1, title: 'Cost to Build a Mobile App in India', excerpt: 'Understanding the investment required for your app development project.', author: 'Rajesh Kumar', date: 'March 28, 2024', readTime: '5 min read', category: 'App Development', image: '📱', tags: ['Mobile', 'Pricing', 'Guide'] },
  { id: 2, title: 'Flutter vs React Native: Which Should You Choose?', excerpt: 'Complete comparison of Flutter and React Native. Performance, development time, and best use cases.', author: 'Priya Sharma', date: 'March 20, 2024', readTime: '8 min read', category: 'Technology', image: '⚡', tags: ['Flutter', 'React Native', 'Comparison'] },
  { id: 3, title: '5 Key Features Every Startup App Must Have', excerpt: 'Essential features that every successful startup app needs. MVP definition and must-have functionality.', author: 'Amit Verma', date: 'March 15, 2024', readTime: '6 min read', category: 'Startup', image: '🚀', tags: ['Startup', 'Features', 'MVP'] },
];

function Blog() {
  return (
    <section className="section blog-section">
      <div className="container">
        <div className="section-title"><h2>Our Blog & Insights</h2><p>Latest articles, tips, and insights about app & web development</p></div>
        <div className="blog-grid">
          {articles.map(article => (
            <article key={article.id} className="blog-card glass">
              <div className="blog-image">
                <span>{article.image}</span>
                <span className="category-badge">{article.category}</span>
              </div>
              <div className="blog-content">
                <h3>{article.title}</h3>
                <p className="blog-excerpt">{article.excerpt}</p>
                <div className="blog-meta">
                  <div className="meta-item"><FiCalendar className="icon" /><span>{article.date}</span></div>
                  <div className="meta-item"><FiUser className="icon" /><span>{article.author}</span></div>
                  <div className="meta-item"><span className="read-time">{article.readTime}</span></div>
                </div>
                <div className="blog-tags">{article.tags.map(tag => <span key={tag} className="tag small">{tag}</span>)}</div>
                <a href="#blog-article" className="read-more">Read Article <FiArrowRight /></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Blog;
