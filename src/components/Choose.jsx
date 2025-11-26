import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Choose.css";

gsap.registerPlugin(ScrollTrigger);

const cardBackground = "url('/images/banner.jpg')";

const reasons = [
  {
    id: 1,
    title: "Freshly Baked Daily",
    description:
      "Every morning our ovens come alive with artisan breads, pastries, and sweets crafted in small batches for unmatched freshness.",
  },
  {
    id: 2,
    title: "Premium Ingredients",
    description:
      "We source the finest chocolates, seasonal fruits, and organic flours to deliver bold flavors in every bite.",
  },
  {
    id: 3,
    title: "Signature Recipes",
    description:
      "From our classic sourdough to heritage family desserts, each recipe is perfected with love and tradition.",
  },
  {
    id: 4,
    title: "Warm Hospitality",
    description:
      "Step into a welcoming space where every guest is treated like family and every visit feels special.",
  },
];

const Choose = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: -50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 80%",
          }
        }
      );

      // Cards Animation
      cardsRef.current.forEach((card, index) => {
        const direction = index % 2 === 0 ? -50 : 50;

        gsap.fromTo(card,
          { opacity: 0, x: direction },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            }
          }
        );
      });

      // Background Bulbs Floating
      gsap.to(".choose-bulb", {
        y: -15,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.7
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <section ref={sectionRef} className="choose-section">
      <div className="bg-hanging-bulb choose-bulb choose-bulb-1" />
      <div className="bg-hanging-bulb choose-bulb choose-bulb-2" />
      <div className="bg-hanging-bulb choose-bulb choose-bulb-3" />
      <div className="bg-decoration choose-dec-1" />
      <div className="bg-decoration choose-dec-2" />

      <div ref={headerRef} className="choose-header">
        <img
          src="/images/choose.png"
          alt="Choose Us"
          className="choose-heading-image"
        />
      </div>

      <div className="choose-staggered">
        {reasons.map((reason, index) => (
          <article
            key={reason.id}
            ref={addToRefs}
            className={`choose-card stagger-card ${index % 2 === 0 ? "left" : "right"
              }`}
            style={{ backgroundImage: cardBackground }}
          >
            <div className="choose-card-overlay" />
            <div className="choose-card-content">
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Choose;
