import React from "react";
import { GYM_CONFIG } from "../config";
import { Calendar } from "lucide-react";

// ==========================================
// HERO SECTION COMPONENT
// ==========================================
export default function Hero() {
  const scrollToBooking = () => {
    const el = document.getElementById("booking-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Pre-filled WhatsApp link builder
  const whatsappMessage = encodeURIComponent(
    `Hi, I want to book a free trial session at ${GYM_CONFIG.name}.`
  );
  const whatsappLink = `https://wa.me/${GYM_CONFIG.whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section 
      id="home" 
      className="hero-section"
      style={{ 
        backgroundImage: `linear-gradient(rgba(8, 8, 8, 0.75), rgba(8, 8, 8, 0.95)), url(${GYM_CONFIG.images.heroBg})` 
      }}
    >
      <div className="container">
        <div className="hero-content">
          {/* Location Badge */}
          <div className="hero-badge">
            <span className="hero-badge-dot"></span>
            {GYM_CONFIG.location}
          </div>

          {/* Main Headline */}
          <h1 className="hero-title">
            Transform Your Body
            <span>With Expert Training</span>
          </h1>

          {/* Subheadline */}
          <p className="hero-desc">
            {GYM_CONFIG.subHeadline}
          </p>

          {/* CTA Buttons */}
          <div className="hero-btns">
            <button className="btn btn-primary" onClick={scrollToBooking}>
              Book Free Trial <Calendar size={18} />
            </button>
            <a 
              href={whatsappLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-whatsapp"
            >
              WhatsApp Us 
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: "4px" }}>
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
