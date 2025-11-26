import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import "./Hero.css";

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const btnRef = useRef(null);
  const overlayRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Initial state
      gsap.set([titleRef.current, descRef.current, btnRef.current], {
        opacity: 0,
        y: 50
      });

      // Overlay animation
      gsap.fromTo(overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.5, ease: "power2.out" }
      );

      // Content animations timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.to(titleRef.current, {
        y: 0,
        opacity: 1,
        duration: 1.2,
        delay: 0.5
      })
        .to(descRef.current, {
          y: 0,
          opacity: 1,
          duration: 1,
        }, "-=0.8")
        .to(btnRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          scale: 1,
        }, "-=0.6");

    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleButtonHover = (e) => {
    gsap.to(e.target, {
      scale: 1.1,
      duration: 0.3,
      ease: "back.out(1.7)",
      boxShadow: "0 0 20px rgba(255, 210, 0, 0.6)"
    });
  };

  const handleButtonLeave = (e) => {
    gsap.to(e.target, {
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
      boxShadow: "none"
    });
  };

  return (
    <section ref={heroRef} className="hero-section" style={{ backgroundImage: "url('/images/hinabanner.jpeg')" }}>
      <div ref={overlayRef} className="hero-overlay">
        <div className="hero-content">
          <h1 ref={titleRef}>
            <span className="line">Welcome to</span>
            <span className="brand">
              H<span className="highlight">i</span>na Bakers
            </span>
          </h1>
          <p ref={descRef} className="hero-description">Delicious Sweets, Fresh Nimko, and Love in Every Bite!</p>
          <button
            ref={btnRef}
            className="hero-button"
            onMouseEnter={handleButtonHover}
            onMouseLeave={handleButtonLeave}
          >
            Explore More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
