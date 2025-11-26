import "swiper/css";
import "swiper/css/autoplay";
import React, { useLayoutEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import './Item.css';

gsap.registerPlugin(ScrollTrigger);

const ItemSlider = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const containerRef = useRef(null);
  const headerRef = useRef(null);
  const sliderRef = useRef(null);
  const popupRef = useRef(null);

  const bakeryItems = [
    {
      id: 1,
      name: "Chocolate Croissant",
      description: "Buttery, flaky croissant filled with rich dark chocolate. Perfectly baked to golden perfection with layers of delicate pastry that melt in your mouth. A classic French pastry that's both crisp and tender.",
      price: "$3.50",
      image: "/images/item1.jpeg",
      bgImage: "/images/item1.jpeg",
      ingredients: ["Butter Croissant", "Dark Chocolate", "Egg Wash", "Sugar Glaze"]
    },
    {
      id: 2,
      name: "Blueberry Muffin",
      description: "Moist and fluffy muffin bursting with fresh blueberries. Topped with a sweet crumb topping that adds the perfect texture contrast. Made with real blueberries and baked fresh daily.",
      price: "$2.75",
      image: "/images/item2.jpeg",
      bgImage: "/images/item2.jpeg",
      ingredients: ["Fresh Blueberries", "All-purpose Flour", "Butter", "Brown Sugar", "Vanilla"]
    },
    {
      id: 3,
      name: "Cinnamon Roll",
      description: "Soft, pillowy dough swirled with cinnamon sugar and topped with creamy cream cheese frosting. Freshly baked and served warm with the perfect balance of sweetness and spice.",
      price: "$4.25",
      image: "/images/item3.jpeg",
      bgImage: "/images/item 3.jpeg",
      ingredients: ["Brioche Dough", "Cinnamon", "Cream Cheese", "Powdered Sugar", "Butter"]
    },
    {
      id: 4,
      name: "French Macarons",
      description: "Delicate almond meringue cookies with a crisp shell and soft, chewy interior. Available in various flavors with ganache or buttercream filling. A beautiful and elegant treat.",
      price: "$2.50 each",
      image: "/images/item4.jpeg",
      bgImage: "/images/item4.jpeg",
      ingredients: ["Almond Flour", "Egg Whites", "Sugar", "Food Coloring", "Buttercream"]
    },
    {
      id: 5,
      name: "Sourdough Bread",
      description: "Artisan sourdough bread with a crisp, golden crust and soft, airy interior. Naturally leavened with our 50-year-old starter for that perfect tangy flavor. Baked in stone-hearth ovens.",
      price: "$6.00",
      image: "/images/item5.jpeg",
      bgImage: "/images/item5.jpeg",
      ingredients: ["Organic Flour", "Sourdough Starter", "Water", "Sea Salt", "Time"]
    },
    {
      id: 6,
      name: "Nimko",
      description: "Artisan sourdough bread with a crisp, golden crust and soft, airy interior. Naturally leavened with our 50-year-old starter for that perfect tangy flavor. Baked in stone-hearth ovens.",
      price: "$6.00",
      image: "/images/item6.jpeg",
      bgImage: "/images/item6.jpeg",
      ingredients: ["Organic Flour", "Sourdough Starter", "Water", "Sea Salt", "Time"]
    }
  ];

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

      // Slider Container Animation
      gsap.fromTo(sliderRef.current,
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sliderRef.current,
            start: "top 85%",
          }
        }
      );

      // Background Bulbs Floating Animation
      gsap.to(".bg-hanging-bulb", {
        y: -20,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.5
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  // 3D Tilt Effect
  const handleMouseMove = (e, itemRef) => {
    const { left, top, width, height } = itemRef.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;

    gsap.to(itemRef, {
      rotationY: x * 20,
      rotationX: -y * 20,
      transformPerspective: 1000,
      ease: "power1.out",
      duration: 0.5
    });
  };

  const handleMouseLeave = (itemRef) => {
    gsap.to(itemRef, {
      rotationY: 0,
      rotationX: 0,
      ease: "power1.out",
      duration: 0.5
    });
  };

  const handleItemClick = (item) => {
    setSelectedItem(item);
  };

  const closePopup = () => {
    setSelectedItem(null);
  };

  return (
    <div ref={containerRef} className="bakery-slider-container">
      {/* Background Decorative Elements */}
      <div className="bg-hanging-bulb bg-hanging-bulb-1"></div>
      <div className="bg-hanging-bulb bg-hanging-bulb-2"></div>
      <div className="bg-hanging-bulb bg-hanging-bulb-3"></div>
      <div className="bg-decoration bg-decoration-1"></div>
      <div className="bg-decoration bg-decoration-2"></div>

      <div ref={headerRef} className="slider-header">
        <img src="/images/item.png" alt="Items" className="slider-heading-image" />
      </div>

      <div ref={sliderRef} className="slider-wrapper">
        <Swiper
          modules={[Autoplay]}
          loop={true}
          speed={1200}
          autoplay={{
            delay: 4500,
            disableOnInteraction: false,
          }}
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 15 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 30 },
          }}
          className="item-swiper"
        >
          {bakeryItems.map((item) => (
            <SwiperSlide key={item.id}>
              <div
                className="slider-item"
                onClick={() => handleItemClick(item)}
                onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
                onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
              >
                <div
                  className="item-image"
                  style={{ backgroundImage: `url(${item.image})` }}
                >
                  <div className="item-overlay">
                    <h3 className="item-name">{item.name}</h3>
                    <p className="item-price">{item.price}</p>
                    <button className="view-details-btn">View Details</button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Popup Modal */}
      {selectedItem && (
        <div className="popup-overlay" onClick={closePopup}>
          <div
            className="popup-bg-image"
            style={{ backgroundImage: `url(${selectedItem.bgImage})` }}
          >
            <div className="popup-bg-overlay"></div>
          </div>

          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-popup-btn"
              onClick={(e) => {
                e.stopPropagation();
                closePopup();
              }}
              aria-label="Close popup"
            >
              ×
            </button>

            <div className="popup-image-section">
              <div
                className="popup-main-image"
                style={{ backgroundImage: `url(${selectedItem.image})` }}
              ></div>
            </div>

            <div className="popup-info-section">
              <h2 className="popup-item-name">{selectedItem.name}</h2>
              <p className="popup-item-price">{selectedItem.price}</p>

              <div className="popup-description">
                <p>{selectedItem.description}</p>
              </div>

              <div className="ingredients-section">
                <h4>Ingredients:</h4>
                <div className="ingredients-list">
                  {selectedItem.ingredients.map((ingredient, index) => (
                    <span key={index} className="ingredient-tag">
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>

              <div className="popup-actions">
                <button className="add-to-cart-btn">
                  Add to Cart
                </button>
                <button className="favorite-btn">
                  ♡ Favorite
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ItemSlider;