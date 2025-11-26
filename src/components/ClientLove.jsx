import React, { useState } from "react";
import "./ClientLove.css";

const testimonials = [
  {
    id: 1,
    name: "Sarah Ahmed",
    review: "Absolutely divine! The chocolate croissants are flaky, buttery perfection. Hina Bakery has become my go-to place for morning treats. The quality is unmatched!",
    rating: 5
  },
  {
    id: 2,
    name: "Mohammad Hassan",
    review: "Best bakery in town! Their sourdough bread is authentic and delicious. Fresh ingredients and traditional recipes make every visit special.",
    rating: 5
  },
  {
    id: 3,
    name: "Fatima Ali",
    review: "The cinnamon rolls are heavenly! Soft, warm, and perfectly spiced. The staff is always friendly and the bakery smells amazing. Highly recommend!",
    rating: 5
  },
  {
    id: 4,
    name: "Ahmed Khan",
    review: "Exceptional quality sweets and nimko. Every item is made with care and love. The French macarons are delicate and flavorful. A true gem!",
    rating: 5
  },
  {
    id: 5,
    name: "Zainab Malik",
    review: "Outstanding service and even better products! The blueberry muffins are my favorite - bursting with fresh berries. This bakery never disappoints!",
    rating: 5
  }
];

const ClientLove = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationPhase, setAnimationPhase] = useState('idle'); // 'idle', 'popup', 'sink', 'exit'
  const [nextCardIndex, setNextCardIndex] = useState(null);

  const handleCardClick = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    const nextIndex = (currentIndex + 1) % testimonials.length;
    
    // Phase 1: Pop up smoothly
    setAnimationPhase('popup');
    
    setTimeout(() => {
      // Phase 2: Sink down
      setAnimationPhase('sink');
      
      setTimeout(() => {
        // Phase 3: Exit section (move down and fade out)
        setAnimationPhase('exit');
        // Prepare next card below (invisible)
        setNextCardIndex(nextIndex);
        
        setTimeout(() => {
          // Phase 4: Next card enters from below
          setAnimationPhase('enter');
          
          setTimeout(() => {
            // Complete: Switch to next card and reset
            setCurrentIndex(nextIndex);
            setAnimationPhase('idle');
            setNextCardIndex(null);
            setIsAnimating(false);
          }, 400);
        }, 500);
      }, 450);
    }, 600);
  };

  const renderStars = (rating) => {
    return "★".repeat(rating);
  };

  return (
    <section className="client-love-section">
      {/* Background Decorative Bulbs */}
      <div className="client-bulb client-bulb-1"></div>
      <div className="client-bulb client-bulb-2"></div>
      <div className="client-bulb client-bulb-3"></div>
      <div className="client-bulb client-bulb-4"></div>
      <div className="client-bulb client-bulb-5"></div>
      <div className="client-decoration client-dec-1"></div>
      <div className="client-decoration client-dec-2"></div>

      <div className="client-heading-wrapper">
        <img src="/images/client.png" alt="Client Love" className="client-heading-image" />
      </div>

      <div className="client-cards-container">
        {testimonials.map((testimonial, index) => {
          const isActive = index === currentIndex;
          const isNextCard = index === nextCardIndex;
          
          // Only show the active card or the next card during animation
          if (!isActive && !isNextCard) {
            return null;
          }
          
          // Determine animation state
          let cardPhase = 'idle';
          let transform = 'translateY(0) scale(1)';
          let opacity = 1;
          
          if (isActive) {
            cardPhase = animationPhase;
            if (animationPhase === 'popup') {
              transform = 'translateY(-150px) scale(1.2)';
              opacity = 1;
            } else if (animationPhase === 'sink') {
              transform = 'translateY(50px) scale(0.95)';
              opacity = 1;
            } else if (animationPhase === 'exit') {
              transform = 'translateY(400px) scale(0.8)';
              opacity = 0;
            } else {
              transform = 'translateY(0) scale(1)';
              opacity = 1;
            }
          } else if (isNextCard) {
            if (animationPhase === 'exit') {
              // Next card positioned below, ready to enter (initially invisible)
              transform = 'translateY(400px) scale(0.85)';
              opacity = 0;
              cardPhase = 'waiting';
            } else if (animationPhase === 'enter') {
              // Next card animating up to center
              transform = 'translateY(0) scale(1)';
              opacity = 1;
              cardPhase = 'enter';
            }
          }
          
          return (
            <div
              key={testimonial.id}
              className={`client-card ${isActive ? 'active' : ''} ${cardPhase !== 'idle' && cardPhase !== 'waiting' ? `animating-${cardPhase}` : cardPhase === 'waiting' ? 'waiting' : ''}`}
              style={{
                transform: transform,
                opacity: opacity,
                pointerEvents: isActive && !isAnimating ? 'auto' : 'none'
              }}
              onClick={isActive && !isAnimating ? handleCardClick : undefined}
            >
              <div className="client-card-content">
                <div className="client-stars">{renderStars(testimonial.rating)}</div>
                <p className="client-review">"{testimonial.review}"</p>
                <h3 className="client-name">— {testimonial.name}</h3>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ClientLove;

