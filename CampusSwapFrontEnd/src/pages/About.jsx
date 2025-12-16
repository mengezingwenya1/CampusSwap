import React from "react";
import "../css/About.css";

export default function About() {
  return (
    <div className="about-container">
      <h1>About InvenFlow</h1>
      <p>
        InvenFlow helps campus communities buy, sell, and trade items easily.
        Built with a focus on simplicity and speed.
      </p>

      <section className="team">
        <h2>Our Team</h2>
        <p>Small team of students and engineers building tools for campus life.</p>
      </section>

      <section className="mission">
        <h2>Our Mission</h2>
        <p>
          Reduce waste and help students save money by making it easy to find
          second-hand essentials.
        </p>
      </section>
    </div>
  );
}
