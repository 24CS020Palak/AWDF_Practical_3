function About({ student }) {
  return (
    <section className="section-container">
      <div className="section-header">
        <span className="section-badge">DISCOVER</span>
        <h2 className="section-title">ABOUT ME</h2>
        <div className="section-line"></div>
      </div>

      <div className="about-card">
        <div className="about-bio">
          <p className="about-paragraph">
            My name is <strong>{student}</strong>. I am a Computer Engineering
            student who enjoys programming, web development, and modern React architectures.
          </p>
          <p className="about-paragraph">
            In this practical, I demonstrate client-side API consumption,
            handling asynchronous data fetching with `fetch()` and `useEffect()`,
            and managing reactive UI states (loading, error, and search filtering).
          </p>
        </div>

        <div className="about-details-grid">
          <div className="detail-box">
            <span className="detail-icon">🎓</span>
            <div className="detail-info">
              <span className="detail-label">Education</span>
              <span className="detail-value">Computer Engineering (24CS020)</span>
            </div>
          </div>

          <div className="detail-box">
            <span className="detail-icon">💡</span>
            <div className="detail-info">
              <span className="detail-label">Interest</span>
              <span className="detail-value">React, APIs &amp; Web Development</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
