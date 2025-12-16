import React from "react";
import "../css/FooterPages.css";

export default function UniversityResources() {
  const resources = [
    {
      category: "Academic Support",
      items: [
        { name: "Tutoring Services", description: "Find peer tutors for various subjects" },
        { name: "Library Resources", description: "Access to digital and physical library materials" },
        { name: "Writing Center", description: "Help with essays and academic writing" },
        { name: "Career Services", description: "Resume, interview prep, and job listings" },
      ],
    },
    {
      category: "Student Services",
      items: [
        { name: "Student Health Center", description: "Medical and mental health services" },
        { name: "Counseling Services", description: "Personal and academic counseling" },
        { name: "Disability Services", description: "Support and accommodations for students with disabilities" },
        { name: "Student Activities", description: "Clubs, events, and recreational programs" },
      ],
    },
    {
      category: "Housing & Dining",
      items: [
        { name: "Housing Office", description: "On-campus and off-campus housing resources" },
        { name: "Residential Life", description: "Community programs and residence life" },
        { name: "Dining Services", description: "Meal plans and dining locations" },
        { name: "Campus Safety", description: "Security services and emergency resources" },
      ],
    },
    {
      category: "Financial Aid",
      items: [
        { name: "Financial Aid Office", description: "Scholarships, grants, and loans" },
        { name: "Student Employment", description: "On-campus job opportunities" },
        { name: "Financial Literacy", description: "Budgeting and financial planning workshops" },
        { name: "Bursary Programs", description: "Emergency funds and bursary information" },
      ],
    },
    {
      category: "Technology & IT",
      items: [
        { name: "IT Help Desk", description: "Technical support and account assistance" },
        { name: "Computer Labs", description: "Access to computers and software" },
        { name: "WiFi & Network", description: "Campus internet and connectivity" },
        { name: "Online Learning Tools", description: "Learning management systems and platforms" },
      ],
    },
    {
      category: "Campus Amenities",
      items: [
        { name: "Gym & Recreation", description: "Fitness facilities and sports programs" },
        { name: "Student Center", description: "Central hub for student activities" },
        { name: "Bookstore", description: "Textbooks, supplies, and merchandise" },
        { name: "Transportation", description: "Campus shuttle and parking information" },
      ],
    },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>University Resources</h1>
        <p>Discover helpful resources and services available to campus students</p>
      </div>

      <div className="page-content">
        <div className="resources-grid">
          {resources.map((section, idx) => (
            <div key={idx} className="resource-section">
              <h2>{section.category}</h2>
              <div className="resource-items">
                {section.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="resource-item">
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="resources-notice">
          <h3>💡 Tip</h3>
          <p>
            Many of these resources are free for enrolled students. Contact your university's main office or visit the student portal for more information on accessing these services.
          </p>
        </div>
      </div>
    </div>
  );
}
