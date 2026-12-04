export default function Projects({ projects }) {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">Academic, self-study, and practice projects I have built.</p>
        <div className="section-divider"></div>

        <div className="projects-grid">
          {projects.map((proj) => (
            <div key={proj.id} className="project-card">
              <div>
                <div className="project-card-header">
                  <span className="project-type">{proj.type}</span>
                  <h3 className="project-title">{proj.title}</h3>
                </div>
                <p className="project-desc">{proj.description}</p>
                <div className="project-tech">
                  {proj.technologies.map((tech, i) => (
                    <span key={i}>{tech}</span>
                  ))}
                </div>
              </div>

              <div className="project-links">
                {proj.githubUrl && (
                  <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="link-btn">
                    GitHub Code ↗
                  </a>
                )}
                {proj.demoUrl && (
                  <a href={proj.demoUrl} target="_blank" rel="noopener noreferrer" className="link-btn">
                    Live Demo ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        
      </div>
    </section>
  );
}
