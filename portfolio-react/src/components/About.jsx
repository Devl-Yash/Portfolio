export default function About({ about }) {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="section-divider"></div>

        <div className="about-grid">
          {/* Paragraphs */}
          <div className="about-text">
            {about.paragraphs.map((p, index) => (
              <p key={index}>{p}</p>
            ))}
          </div>

          {/* Quick Highlights Card */}
          <div className="about-card">
            <h3>Quick Highlights</h3>
            <ul className="highlights-list">
              {about.highlights.map((item, index) => (
                <li key={index}>
                  <strong>{item.label}:</strong> {item.value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
