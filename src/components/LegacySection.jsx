import React from "react";
import "./LegacySection.css";

const LegacySection = () => {
  return (
    <section className="legacy-section">
      {/* Background Decorative Bulbs */}
      <div className="legacy-bulb legacy-bulb-1"></div>
      <div className="legacy-bulb legacy-bulb-2"></div>
      <div className="legacy-bulb legacy-bulb-3"></div>
      <div className="legacy-bulb legacy-bulb-4"></div>
      <div className="legacy-bulb legacy-bulb-5"></div>
      <div className="legacy-decoration legacy-dec-1"></div>
      <div className="legacy-decoration legacy-dec-2"></div>

      <div className="legacy-heading-wrapper">
        <img src="/images/legacy.png" alt="Legacy" className="legacy-heading-image" />
      </div>

      <div className="legacy-content">
        <div className="legacy-text">
          <h2 className="legacy-title">Hina Bakery Legacy</h2>
          <span className="legacy-badge">ISO Certified</span>
          <p className="legacy-description">
            Hina Sweets & Bakers has become synonymous with exceptional quality and taste in sweets and bakery products. Our legacy is built on artisanal craftsmanship, premium ingredients, and a heartfelt passion for creating memorable experiences.
          </p>
        </div>

        <div className="legacy-gallery">
          <div className="legacy-image legacy-image-1">
            <img src="/images/cake1.jpeg" alt="Legacy dessert" />
          </div>
          <div className="legacy-image legacy-image-2">
            <img src="/images/cake2.jpeg" alt="Legacy dessert" />
          </div>
          <div className="legacy-image legacy-image-3">
            <img src="/images/cake3.jpeg" alt="Legacy dessert" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LegacySection;
