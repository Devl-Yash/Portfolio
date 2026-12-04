import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function Contact({ personal }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', text: '' });

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus({
          type: 'error',
          text: data.error || 'Failed to send message. Please try again.'
        });
        return;
      }

      setStatus({
        type: 'success',
        text: 'Message sent successfully! I will get back to you soon.'
      });
      setFormData({ name: '', email: '', message: '' });
    } catch {
      setStatus({
        type: 'error',
        text: 'Unable to reach the server. Please try again later.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section bg-alt">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          I am currently looking for internship opportunities and open to project collaborations.
          Feel free to reach out to me!
        </p>
        <div className="section-divider"></div>

        <div className="contact-grid">
          {/* Contact Details Card */}
          <div className="contact-info-card">
            <h3>Contact Details</h3>
            <p>You can directly contact me via email:</p>

            <div className="contact-item">
              <span className="contact-icon">✉️</span>
              <div>
                <span className="contact-label">Email:</span>
                <a href={`mailto:${personal.email}`} className="contact-value">
                  {personal.email}
                </a>
              </div>
            </div>

            {personal.location && (
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <div>
                  <span className="contact-label">Location:</span>
                  <span className="contact-value">{personal.location}</span>
                </div>
              </div>
            )}

            <div className="contact-item">
              <span className="contact-icon">💼</span>
              <div>
                <span className="contact-label">Profiles:</span>
                <div className="profiles-links">
                  {personal.linkedin && (
                    <a href={personal.linkedin} target="_blank" rel="noopener noreferrer">
                      <i className="fa-brands fa-linkedin"></i>
                    </a>
                  )}
                  {personal.github && (
                    <a href={personal.github} target="_blank" rel="noopener noreferrer">
                      <i className="fa-brands fa-github"></i>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Direct API Message Form */}
          <div className="contact-form-card">
            <h3>Send a Message</h3>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hello! I would like to discuss..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-block"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>

            {status.text && (
              <p
                className="form-note"
                style={{
                  color: status.type === 'error' ? '#dc2626' : '#16a34a',
                  marginTop: '0.75rem'
                }}
              >
                {status.text}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}