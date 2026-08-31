import { useState } from "react";

function Contact() {
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    alert(`Thank you! Your message: "${message}" has been received.`);
  };

  return (
    <section className="section-container">
      <div className="section-header">
        <span className="section-badge">GET IN TOUCH</span>
        <h2 className="section-title">CONTACT ME</h2>
        <div className="section-line"></div>
      </div>

      <div className="contact-card">
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              Name
            </label>
            <input
              type="text"
              id="name"
              className="form-input"
              placeholder="Enter your name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="form-input"
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message" className="form-label">
              Message (Controlled Input)
            </label>
            <input
              type="text"
              id="message"
              className="form-input"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter your message"
            />
          </div>

          <button type="submit" className="btn btn-primary btn-submit">
            Send Message
          </button>
        </form>

        <div className="contact-preview-box">
          <h3 className="preview-heading">Real-Time Message Preview</h3>
          <div className="preview-content">
            <p className="preview-message">
              <strong>Your message:</strong> {message || <span className="preview-placeholder">Start typing in the message box above...</span>}
            </p>
            <p className="preview-count">
              <strong>Character count:</strong> <span className="count-badge">{message.length}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
