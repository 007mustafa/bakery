import React from "react";
import "./TestHero.css";

const TestHero = () => {
  return (
    <section className="about-hero-section" style={{ backgroundImage: "url('/images/bakery.png')" }}>
      <div className="about-hero-overlay">
        <div className="about-hero-content">
          <h1 className="about-hero-title">Testimonials</h1>
          <p className="about-hero-subtitle">The Love and Trust by our customer's</p>
        </div>
      </div>
    </section>
  );
};

export default TestHero;
