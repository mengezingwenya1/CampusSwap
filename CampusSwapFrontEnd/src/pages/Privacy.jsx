import React from "react";
import "../css/FooterPages.css";

export default function Privacy() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Privacy Policy</h1>
        <p>Last updated: December 2025</p>
      </div>

      <div className="page-content legal-content">
        <section>
          <h2>1. Information We Collect</h2>
          <p>
            We collect information you provide directly, such as when you create an account, list items, or make purchases. This includes:
          </p>
          <ul>
            <li>Name and email address</li>
            <li>Profile information</li>
            <li>Payment information</li>
            <li>Delivery addresses</li>
            <li>Product listings and descriptions</li>
            <li>Messages and communications</li>
          </ul>
        </section>

        <section>
          <h2>2. How We Use Your Information</h2>
          <p>
            We use the information we collect to:
          </p>
          <ul>
            <li>Provide and improve our services</li>
            <li>Process transactions and send related information</li>
            <li>Send promotional communications (with your consent)</li>
            <li>Respond to your inquiries and customer support requests</li>
            <li>Monitor and analyze trends, usage, and activities</li>
            <li>Detect and prevent fraudulent transactions and other illegal activities</li>
          </ul>
        </section>

        <section>
          <h2>3. Information Sharing</h2>
          <p>
            We do not sell, trade, or rent your personal information to third parties. We may share information with service providers who assist us in operating our website and conducting business, subject to confidentiality agreements.
          </p>
        </section>

        <section>
          <h2>4. Data Security</h2>
          <p>
            We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
          </p>
        </section>

        <section>
          <h2>5. Cookies</h2>
          <p>
            Our website uses cookies to enhance your experience. You can choose to disable cookies through your browser settings, but this may affect your ability to use certain features of our website.
          </p>
        </section>

        <section>
          <h2>6. Your Rights</h2>
          <p>
            You have the right to access, modify, or delete your personal information. To exercise these rights, please contact us through our support system.
          </p>
        </section>

        <section>
          <h2>7. Third-Party Links</h2>
          <p>
            Our website may contain links to third-party websites. We are not responsible for their privacy practices or content. We encourage you to review their privacy policies.
          </p>
        </section>

        <section>
          <h2>8. Changes to This Policy</h2>
          <p>
            We may update this privacy policy from time to time. We will notify you of any changes by updating the "Last updated" date of this Privacy Policy.
          </p>
        </section>

        <section>
          <h2>9. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us through our Messages system or submit a support request.
          </p>
        </section>
      </div>
    </div>
  );
}
