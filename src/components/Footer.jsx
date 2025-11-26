import React from "react";
import "./Footer.css";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";


const Footer = () => {
    const tickerText = "Hina Sweets & Bakers near Upmor shop no100 • ";
    
    return (
      <footer className="footer">
        {/* 🔥 Infinite Looping Ticker */}
        <div className="footer-ticker">
          <div className="ticker-track">
            {[...Array(6)].map((_, i) => (
              <p key={i}>{tickerText}</p>
            ))}
          </div>
        </div>
  
        <div className="footer-content">
          <div className="footer-logo-section">
            <img src="/images/logo_org.png" alt="logo" className="footer-logo" />
            <h2 className="footer-title">Footer</h2>
          </div>
  
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#menu">Menu</a>
            <a href="#contact">Contact</a>
          </div>
  
          <div className="footer-socials">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaLinkedinIn /></a>
          </div>
        </div>
  
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Footer | All Rights Reserved</p>
        </div>
      </footer>
    );
  };
  
  export default Footer;