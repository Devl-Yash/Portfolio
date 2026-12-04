export default function Hero({ personal }) {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          {/* Status Badge */}
          <div className="hero-badge">{personal.badge}</div>

          {/* Main Title */}
          <h1 className="hero-title">
            Hi, I'm <span className="highlight-text">{personal.name}</span>
          </h1>

          {/* Subtitle / Role */}
          <p className="hero-subtitle">{personal.title}</p>

          {/* Short Bio */}
          <p className="hero-description">{personal.bio}</p>

          {/* CTA Buttons */}
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View My Projects</a>
            <a href="#contact" className="btn btn-secondary">Get In Touch</a>
          </div>

          {/* Quick Contact Links */}
          <div className="hero-socials">
            {personal.github && (
              <a href={personal.github} target="_blank" rel="noopener noreferrer" className="social-link">
                <i class="fa-brands fa-github"></i>
              </a>
            )}
            {personal.linkedin && (
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">
                <i class="fa-brands fa-linkedin"></i>
              </a>
            )}
            {personal.email && (
              <a href={`mailto:${personal.email}`} className="social-link">
                <i class="fa-solid fa-envelope"></i>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
