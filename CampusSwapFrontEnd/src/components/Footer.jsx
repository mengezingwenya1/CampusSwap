import React from "react";
import { FaTwitter, FaInstagram, FaFacebookF } from "react-icons/fa";
import "../css/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <a href="/faqs">FAQs</a>
        <a href="/terms">Terms of Service</a>
        <a href="/privacy">Privacy Policy</a>
        <a href="/resources">University Resources</a>
      </div>

      <div className="footer-socials">
        <a href="https://twitter.com" target="_blank" rel="noreferrer">
          <FaTwitter />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer">
          <FaInstagram />
        </a>
        <a href="https://facebook.com" target="_blank" rel="noreferrer">
          <FaFacebookF />
        </a>
      </div>

      <div className="footer-bottom">
        <p>© 2025 CampusSwap. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
