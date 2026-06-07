import React, { useState } from "react";
import { GYM_CONFIG } from "../config";
import { MapPin, Phone, Clock, MessageSquare, Send, Check } from "lucide-react";

// ==========================================
// CONTACT SECTION COMPONENT
// ==========================================
export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  // WhatsApp link generator
  const whatsappMessage = encodeURIComponent(
    `Hi, I want to book a free trial session at ${GYM_CONFIG.name}.`
  );
  const whatsappLink = `https://wa.me/${GYM_CONFIG.whatsappNumber}?text=${whatsappMessage}`;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      alert("Please fill in all the fields.");
      return;
    }

    setSubmittedName(formData.name);
    setIsSubmitted(true);

    // Reset fields
    setFormData({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        {/* Title */}
        <div className="section-title-wrapper">
          <span className="section-tag">Find Us</span>
          <h2 className="section-title">
            Get In <span>Touch</span>
          </h2>
          <p className="section-subtitle">
            Have questions about pricing, membership, or corporate discounts? Walk in, call, or message us on socials.
          </p>
        </div>

        {/* Contact Info, Forms and Maps Grid */}
        <div className="contact-grid">
          {/* Info Details & Form Column */}
          <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
            
            {/* 1. Details list */}
            <div className="contact-info-list">
              {/* Address */}
              <div className="contact-item">
                <div className="contact-icon-box">
                  <MapPin size={24} />
                </div>
                <div className="contact-text">
                  <h4>Location Address</h4>
                  <p>{GYM_CONFIG.address}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="contact-item">
                <div className="contact-icon-box">
                  <Phone size={24} />
                </div>
                <div className="contact-text">
                  <h4>Call / WhatsApp</h4>
                  <p>
                    Phone: {GYM_CONFIG.phone}
                    <br />
                    WhatsApp: +{GYM_CONFIG.whatsappNumber}
                  </p>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="contact-item">
                <div className="contact-icon-box">
                  <Clock size={24} />
                </div>
                <div className="contact-text">
                  <h4>Operating Hours</h4>
                  <p>
                    {GYM_CONFIG.openingHours.weekdays}
                    <br />
                    {GYM_CONFIG.openingHours.sunday}
                  </p>
                </div>
              </div>

              {/* Social Redirection Buttons */}
              <div className="contact-socials-wrapper">
                <span className="socials-label">Connect Online</span>
                <div className="contact-social-icons">
                  {/* Instagram */}
                  <a 
                    href={GYM_CONFIG.instagramUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="social-icon-btn instagram"
                    aria-label="Follow us on Instagram"
                  >
                    <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  </a>

                  {/* WhatsApp */}
                  <a 
                    href={whatsappLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="social-icon-btn whatsapp"
                    aria-label="Send us a WhatsApp message"
                  >
                    <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* 2. Interactive Message Form */}
            <div 
              style={{
                backgroundColor: "var(--bg-secondary)",
                border: "1px solid var(--glass-border)",
                padding: "36px",
                borderRadius: "var(--border-radius-md)"
              }}
            >
              {isSubmitted ? (
                /* Success Thank You Card */
                <div style={{ textAlign: "center", padding: "10px 0", animation: "fadeIn 0.5s ease" }}>
                  <div 
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "50%",
                      backgroundColor: "rgba(204, 255, 0, 0.1)",
                      color: "var(--accent)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 20px auto",
                      border: "2px solid var(--accent)"
                    }}
                  >
                    <Check size={28} />
                  </div>
                  <h4 style={{ fontSize: "20px", marginBottom: "12px", textTransform: "uppercase", fontFamily: "var(--font-primary)" }}>
                    Message Sent!
                  </h4>
                  <p style={{ color: "var(--text-muted)", fontSize: "14px", marginBottom: "20px" }}>
                    Thank you, {submittedName}. We have received your query and will respond to your email address shortly.
                  </p>
                  <button 
                    className="btn btn-secondary" 
                    onClick={() => setIsSubmitted(false)}
                    style={{ width: "100%", padding: "10px 20px", fontSize: "14px" }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                /* Form Inputs */
                <form onSubmit={handleSubmit}>
                  <h3 style={{ fontSize: "20px", textTransform: "uppercase", marginBottom: "20px", fontFamily: "var(--font-primary)" }}>
                    Send Us A <span>Message</span>
                  </h3>
                  
                  <div className="form-group" style={{ marginBottom: "16px" }}>
                    <label className="form-label" htmlFor="contact-name" style={{ fontSize: "11px" }}>Your Name</label>
                    <input 
                      type="text" 
                      id="contact-name" 
                      name="name" 
                      placeholder="Name" 
                      className="form-control" 
                      value={formData.name}
                      onChange={handleChange}
                      style={{ padding: "10px 14px", fontSize: "14px" }}
                      required 
                    />
                  </div>

                  <div className="form-group" style={{ marginBottom: "16px" }}>
                    <label className="form-label" htmlFor="contact-email" style={{ fontSize: "11px" }}>Your Email</label>
                    <input 
                      type="email" 
                      id="contact-email" 
                      name="email" 
                      placeholder="Email Address" 
                      className="form-control" 
                      value={formData.email}
                      onChange={handleChange}
                      style={{ padding: "10px 14px", fontSize: "14px" }}
                      required 
                    />
                  </div>

                  <div className="form-group" style={{ marginBottom: "20px" }}>
                    <label className="form-label" htmlFor="contact-message" style={{ fontSize: "11px" }}>Message</label>
                    <textarea 
                      id="contact-message" 
                      name="message" 
                      placeholder="How can we help you?" 
                      className="form-control" 
                      rows="3"
                      value={formData.message}
                      onChange={handleChange}
                      style={{ padding: "10px 14px", fontSize: "14px", resize: "none", fontFamily: "var(--font-secondary)" }}
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: "100%", padding: "12px", fontSize: "14px" }}>
                    Send Message <Send size={14} style={{ marginLeft: "4px" }} />
                  </button>
                </form>
              )}
            </div>

          </div>

          {/* Styled Google Maps Column */}
          <div className="contact-map-card" style={{ height: "100%", minHeight: "450px" }}>
            <iframe 
              src={GYM_CONFIG.googleMapsEmbedUrl} 
              allowFullScreen="" 
              loading="lazy" 
              title="Google Map showing Gym Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
