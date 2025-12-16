import React from "react";
import "../css/Contact.css";

export default function Contact() {
  return (
    <div className="contact-container">
      <h1>Contact Us</h1>
      <p>If you have questions or need support, reach out to us:</p>

      <div className="contact-grid">
        <div className="contact-card">
          <h3>General Support</h3>
          <p>Email: support@CampusSwap.example</p>
        </div>

        <div className="contact-card">
          <h3>Partnerships</h3>
          <p>Email: partnerships@CampusSwap.example</p>
        </div>

        <div className="contact-card">
          <h3>Press</h3>
          <p>Email: press@CampusSwap.example</p>
        </div>
      </div>
    </div>
  );
}
