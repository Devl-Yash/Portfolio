export default function Certificates({ certificates }) {
  return (
    <section id="certificates" className="section bg-alt">
      <div className="container">
        <h2 className="section-title">Certifications</h2>
        <p className="section-subtitle">Courses and technical certifications I have completed.</p>
        <div className="section-divider"></div>

        <div className="certificates-grid">
          {certificates.map((cert) => (
            <div key={cert.id} className="certificate-card">
              <div className="cert-icon">📜</div>
              <div className="cert-details" style={{ width: '100%' }}>
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">Issued by: <strong>{cert.issuer}</strong></p>
                <p className="cert-date">Completed: {cert.year}</p>

                {cert.image && (
                  <img
                    src={cert.image}
                    alt={`${cert.title} Certificate`}
                    style={{
                      width: '100%',
                      maxWidth: '100%',
                      height: '180px',
                      objectFit: 'contain',
                      backgroundColor: '#0b1120',
                      borderRadius: '8px',
                      marginTop: '12px',
                      marginBottom: '12px',
                      display: 'block',
                    }}
                  />
                )}

                {cert.link && (
                  <a href={cert.link} target="_blank" rel="noopener noreferrer" className="cert-link">
                    View Certificate ↗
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