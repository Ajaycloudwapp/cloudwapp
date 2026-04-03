import { useState, useEffect } from 'react';
import { FiSun, FiMoon } from 'react-icons/fi';
import '../styles/ThemeToggle.css';

function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setIsDark(savedTheme === 'dark');
    applyTheme(savedTheme === 'dark');
  }, []);

  const applyTheme = (dark: boolean) => {
    const body = document.body;
    if (dark) {
      body.setAttribute('data-theme', 'dark');
      body.style.background = '#0f172a';
      body.style.color = '#f1f5f9';
    } else {
      body.setAttribute('data-theme', 'light');
      body.style.background = '#ffffff';
      body.style.color = '#0f172a';
    }
  };

 const toggleTheme = () => {
  const newTheme = !isDark;
  setIsDark(newTheme);
  applyTheme(newTheme);

  const themeValue = newTheme ? 'dark' : 'light';
  localStorage.setItem('theme', themeValue);

  // 🔥 Notify other components
  window.dispatchEvent(new Event('themeChange'));
};

  return (
    <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme"
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
      {isDark ? <FiSun /> : <FiMoon />}
    </button>
  );
}

export default ThemeToggle;
