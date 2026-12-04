import { useState, useEffect } from 'react';

export default function Navbar({ personal }) {
  const [theme, setTheme] = useState('light');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Load saved theme from localStorage on initial render
  useEffect(() => {
    const savedTheme = localStorage.getItem('user-theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  // Toggle between light and dark mode
  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('user-theme', nextTheme);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container nav-container">
        {/* Brand / Logo */}
        <a href="#hero" className="nav-logo" onClick={closeMobileMenu}>
          <span className="logo-bracket">&lt;</span>
          {personal.name.replace(/\s+/g, '')}
          <span className="logo-bracket"> /&gt;</span>
        </a>

        {/* Navigation Menu */}
        <nav className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <a href="#about" className="nav-link" onClick={closeMobileMenu}>About</a>
          <a href="#skills" className="nav-link" onClick={closeMobileMenu}>Skills</a>
          <a href="#projects" className="nav-link" onClick={closeMobileMenu}>Projects</a>
          <a href="#certificates" className="nav-link" onClick={closeMobileMenu}>Certificates</a>
          <a href="#education" className="nav-link" onClick={closeMobileMenu}>Education</a>
          <a href="#contact" className="nav-link" onClick={closeMobileMenu}>Contact</a>
        </nav>

        {/* Right Side Buttons: Theme Toggle & Resume */}
        <div className="nav-actions">
          <button 
            onClick={toggleTheme} 
            className="theme-btn" 
            aria-label="Toggle theme" 
            title="Switch theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          <a 
  href={personal.resumeUrl} 
  className="btn btn-outline" 
  target="_blank" 
  rel="noopener noreferrer"
>
  Resume
</a>

          {/* Mobile Hamburger Button */}
          <button 
            className="mobile-toggle" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            aria-label="Toggle mobile menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
