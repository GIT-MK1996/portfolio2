export default function Contact() {
  return (
    <div className="section" id="contact">
      <p className="section-label">Samenwerken?</p>
      <h2>Contact</h2>
      <p className="about-text">Interesse in samenwerken of heb je een vraag? Neem gerust contact op.</p>
      <div className="contact-grid">
        <div className="contact-item">
          <div className="label">Email</div>
          <div className="value" style={{ fontSize: "13px" }}>Martijn.kuyt5@hotmail.com</div>
        </div>
        <div className="contact-item">
          <div className="label">GitHub</div>
          <div className="value">GIT-MK1996</div>
        </div>
        <div className="contact-item">
          <div className="label">LinkedIn</div>
          <div className="value" style={{ color: "#bbb" }}>Nog toe te voegen</div>
        </div>
        <div className="contact-item">
          <div className="label">Locatie</div>
          <div className="value">Rotterdam, NL</div>
        </div>
      </div>
    </div>
  );
}