export default function Skills({ skills }) {
  return (
    <section id="skills" className="section bg-alt">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">A simple breakdown of the technologies and tools I work with.</p>
        <div className="section-divider"></div>

        <div className="skills-grid">
          {skills.map((category, index) => (
            <div key={index} className="skill-category">
              <div className="category-header">
                <span className="category-icon">{category.icon}</span>
                <h3>{category.category}</h3>
              </div>
              <div className="skill-badges">
                {category.items.map((skill, i) => (
                  <span key={i} className="badge">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
