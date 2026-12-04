export default function Footer({ personal }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-container">
        <p>&copy; {currentYear} {personal.name}. Built with clean React.</p>
        <a href="#hero" className="back-to-top">Back to top ↑</a>
      </div>
    </footer>
  );
}
