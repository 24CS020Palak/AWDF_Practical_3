function Footer({ email }) {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <h3 className="footer-name">Palak Donga</h3>
          <p className="footer-role">Computer Engineering Student (24CS020)</p>
          <p className="footer-contact">
            Contact: <a href={`mailto:${email}`} className="footer-link">{email}</a>
          </p>
        </div>
        <div className="footer-divider"></div>
        <p className="footer-copyright">
          &copy; 2026 Palak Donga &bull; AWDF Practical 3 &bull; All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
