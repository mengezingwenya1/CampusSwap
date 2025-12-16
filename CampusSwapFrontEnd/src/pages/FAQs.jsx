import React, { useState } from "react";
import "../css/FooterPages.css";

export default function FAQs() {
  const [expanded, setExpanded] = useState(null);

  const faqs = [
    {
      id: 1,
      question: "How do I create an account?",
      answer: "Click the 'Sign Up' button in the top navigation, fill in your email and password, and verify your email address. You'll then be able to list items and make purchases.",
    },
    {
      id: 2,
      question: "How do I list an item for sale?",
      answer: "Go to your Profile, click 'Post an Item', fill in the product details (name, description, price, category), upload an image, and click 'Post'. Your item will be visible to other users immediately.",
    },
    {
      id: 3,
      question: "What payment methods do you accept?",
      answer: "We accept credit/debit card payments and bank transfers. You can select your preferred payment method during checkout.",
    },
    {
      id: 4,
      question: "How long does delivery take?",
      answer: "Delivery times depend on your location and the seller's location on campus. Most items are delivered within 1-3 business days.",
    },
    {
      id: 5,
      question: "Can I return an item?",
      answer: "Returns are handled between you and the seller. We recommend communicating with the seller through our messaging system if you have any issues with your purchase.",
    },
    {
      id: 6,
      question: "How do I contact a seller?",
      answer: "Click the 'Message Seller' button on any product listing to open a direct conversation with the seller. You can ask questions about the product or negotiate terms.",
    },
    {
      id: 7,
      question: "Is my personal information safe?",
      answer: "Yes, we use secure encryption to protect your personal and payment information. See our Privacy Policy for more details.",
    },
    {
      id: 8,
      question: "What if I have a dispute with a seller?",
      answer: "Contact our support team through the Messages section with details of the issue. Our team will help resolve any disputes.",
    },
  ];

  const toggleExpand = (id) => {
    setExpanded(expanded === id ? null : id);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Frequently Asked Questions</h1>
        <p>Find answers to common questions about CampusSwap</p>
      </div>

      <div className="page-content">
        <div className="faq-list">
          {faqs.map((faq) => (
            <div key={faq.id} className="faq-item">
              <button
                className="faq-question"
                onClick={() => toggleExpand(faq.id)}
              >
                <span>{faq.question}</span>
                <span className={`faq-icon ${expanded === faq.id ? "open" : ""}`}>
                  ▼
                </span>
              </button>
              {expanded === faq.id && (
                <div className="faq-answer">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
