import React from "react";
import { GYM_CONFIG } from "./config";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Transformation from "./components/Transformation";
import Pricing from "./components/Pricing";
import BookingForm from "./components/BookingForm";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import "./App.css";

// ==========================================
// MAIN APP COMPONENT
// ==========================================
function App() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* 1. Header & Navigation */}
      <Navbar />

      {/* 2. Hero banner */}
      <Hero />

      {/* 3. About Us */}
      <About />

      {/* 4. Gym Services */}
      <Services />

      {/* 5. Why Choose Us */}
      <WhyChooseUs />

      {/* 6. Transformations / Results */}
      <Transformation />

      {/* 7. Membership Pricing Plans */}
      <Pricing />

      {/* 8. Free Trial Booking Form */}
      <BookingForm />

      {/* 9. Client Reviews */}
      <Testimonials />

      {/* 10. Photo Gallery */}
      <Gallery />

      {/* 11. Gym Location details & contact details */}
      <Contact />

      {/* 12. Footer section */}
      <footer className="footer-bar">
        <div className="container">
          <div className="footer-logo">
            {GYM_CONFIG.logoName}<span>.</span>
          </div>
          <p style={{ marginBottom: "8px" }}>
            {GYM_CONFIG.address}
          </p>
          <p style={{ fontSize: "12px", color: "var(--text-muted)" }}>
            &copy; {currentYear} {GYM_CONFIG.name}. All rights reserved. Made for premium fitness.
          </p>
        </div>
      </footer>
    </>
  );
}

export default App; 