import React from "react";
import "./AboutHero.css";

const AboutHero = () => {
  return (
    <section className="about-hero-section" style={{ backgroundImage: "url('/images/bakery.png')" }}>
      <div className="about-hero-overlay">
        <div className="about-hero-content">
          <h1 className="about-hero-title">About Us</h1>
          <p className="about-hero-subtitle">Our story, craft, and warm hospitality</p>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
