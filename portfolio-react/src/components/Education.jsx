export default function Education({ education }) {
  return (
    <section id="education" className="section">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="section-divider"></div>

        <div className="education-timeline">
          {education.map((item) => (
            <div key={item.id} className="education-card">
              {item.isCurrent && <div className="edu-badge">Current Degree</div>}
              <h3 className="edu-degree">{item.degree}</h3>
              {item.specialization && (
                <p className="edu-specialization">
                  Specialization: <strong>{item.specialization}</strong>
                </p>
              )}
              <p className="edu-institute">{item.institution}</p>
              <p className="edu-year">{item.year}</p>
              {item.subjects && (
                <div className="edu-courses">
                  <strong>Key Subjects / Stream:</strong> {item.subjects}
                </div>
              )}
              {item.marks && (
                <p className="edu-marks">Percentile : {item.marks}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
} 