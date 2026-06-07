import React, { useState, useEffect } from "react";
import { GYM_CONFIG } from "../config";
import { Menu, X, Dumbbell } from "lucide-react";

// ==========================================
// NAVBAR COMPONENT
// ==========================================
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Track scroll position to change navbar background opacity & update active section
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Simple active link tracker on scroll
      const sections = ["home", "about", "services", "why-choose-us", "results", "pricing", "testimonials", "gallery", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (sectionId) => {
    setIsOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToBooking = () => {
    setIsOpen(false);
    const el = document.getElementById("booking-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={`navbar-header ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-container">
        {/* Gym Brand Logo */}
        <a href="#home" className="logo" onClick={(e) => { e.preventDefault(); handleNavClick("home"); }}>
          <Dumbbell className="logo-icon" size={28} color="var(--accent)" />
          {GYM_CONFIG.logoName}<span>.</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav>
          <ul className={`nav-menu ${isOpen ? "active" : ""}`}>
            <li>
              <a 
                href="#home" 
                className={`nav-link ${activeSection === "home" ? "active" : ""}`}
                onClick={(e) => { e.preventDefault(); handleNavClick("home"); }}
              >
                Home
              </a>
            </li>
            <li>
              <a 
                href="#about" 
                className={`nav-link ${activeSection === "about" ? "active" : ""}`}
                onClick={(e) => { e.preventDefault(); handleNavClick("about"); }}
              >
                About
              </a>
            </li>
            <li>
              <a 
                href="#services" 
                className={`nav-link ${activeSection === "services" ? "active" : ""}`}
                onClick={(e) => { e.preventDefault(); handleNavClick("services"); }}
              >
                Services
              </a>
            </li>
            <li>
              <a 
                href="#pricing" 
                className={`nav-link ${activeSection === "pricing" ? "active" : ""}`}
                onClick={(e) => { e.preventDefault(); handleNavClick("pricing"); }}
              >
                Plans
              </a>
            </li>
            <li>
              <a 
                href="#testimonials" 
                className={`nav-link ${activeSection === "testimonials" ? "active" : ""}`}
                onClick={(e) => { e.preventDefault(); handleNavClick("testimonials"); }}
              >
                Reviews
              </a>
            </li>
            <li>
              <a 
                href="#contact" 
                className={`nav-link ${activeSection === "contact" ? "active" : ""}`}
                onClick={(e) => { e.preventDefault(); handleNavClick("contact"); }}
              >
                Contact
              </a>
            </li>
            {/* CTA in Mobile Menu Drawer */}
            <li className="hamburger-cta-only" style={{ marginTop: '20px', width: '100%', display: isOpen ? 'block' : 'none' }}>
              <button className="btn btn-primary" onClick={scrollToBooking} style={{ width: '100%' }}>
                Book Free Trial
              </button>
            </li>
          </ul>
        </nav>

        {/* Desktop CTA Action Button */}
        <div className="nav-cta">
          <button className="btn btn-secondary" onClick={scrollToBooking}>
            Book Free Trial
          </button>
        </div>

        {/* Mobile Toggle Button */}
        <button className="hamburger" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Navigation Menu">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </header>
  );
}
