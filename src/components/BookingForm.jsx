import React, { useState } from "react";
import { GYM_CONFIG } from "../config";
import { CalendarCheck, ShieldCheck, Dumbbell, Sparkles, Check } from "lucide-react";

// ==========================================
// BOOKING FORM SECTION COMPONENT
// ==========================================
export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    goal: "Weight Training",
    timeSlot: "Morning (6:00 AM - 10:00 AM)"
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name.trim() || !formData.phone.trim()) {
      alert("Please enter both your Name and Phone Number.");
      return;
    }

    // Save submitted name to display in the success message
    setSubmittedName(formData.name);
    setIsSubmitted(true);
    
    // Reset form fields
    setFormData({
      name: "",
      phone: "",
      goal: "Weight Training",
      timeSlot: "Morning (6:00 AM - 10:00 AM)"
    });
  };

  return (
    <section id="booking-form" className="section booking-section">
      <div className="container">
        <div className="booking-grid">
          {/* Information/Onboarding column */}
          <div className="booking-info">
            <span className="section-tag">Start Today</span>
            <h3>
              Book Your <span>Free Trial</span> Session
            </h3>
            <p>
              Take the first step towards your dream physique. Fill out the form, and our gym manager will reach out within 2 hours to activate your trial pass and schedule your first session.
            </p>

            <ul className="booking-benefits">
              <li className="booking-benefit-item">
                <div className="booking-benefit-icon">
                  <Sparkles size={24} />
                </div>
                <div className="booking-benefit-text">
                  <h4>No Commitment Required</h4>
                  <p>Experience the entire facility, equipment, and environment for free without paying a single dollar.</p>
                </div>
              </li>
              <li className="booking-benefit-item">
                <div className="booking-benefit-icon">
                  <Dumbbell size={24} />
                </div>
                <div className="booking-benefit-text">
                  <h4>1-on-1 Fitness Evaluation</h4>
                  <p>Get a complimentary body composition analysis and trainer consultation on your first day.</p>
                </div>
              </li>
              <li className="booking-benefit-item">
                <div className="booking-benefit-icon">
                  <ShieldCheck size={24} />
                </div>
                <div className="booking-benefit-text">
                  <h4>Premium Locker & Showers</h4>
                  <p>Complimentary lockers, steam rooms, and showers are available for all trial members.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Form Card / Success Card Column */}
          <div className="booking-card-wrapper">
            {isSubmitted ? (
              /* Premium Success Thank You Card */
              <div 
                className="booking-card-form success-card" 
                style={{ 
                  textAlign: "center", 
                  padding: "50px 30px", 
                  animation: "fadeIn 0.5s ease" 
                }}
              >
                <div 
                  className="success-icon-box" 
                  style={{ 
                    width: "70px", 
                    height: "70px", 
                    borderRadius: "50%", 
                    backgroundColor: "rgba(204, 255, 0, 0.1)", 
                    color: "var(--accent)", 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center", 
                    margin: "0 auto 24px auto",
                    border: "2px solid var(--accent)",
                    boxShadow: "0 0 15px rgba(204, 255, 0, 0.2)"
                  }}
                >
                  <Check size={36} />
                </div>
                <h4 style={{ fontSize: "24px", marginBottom: "16px", textTransform: "uppercase", fontFamily: "var(--font-primary)" }}>
                  Thank You, {submittedName}!
                </h4>
                <p style={{ color: "var(--text-muted)", marginBottom: "30px", fontSize: "15px" }}>
                  Your free trial session booking request has been received. Our team will contact you shortly to confirm your selected time slot. Get ready to train!
                </p>
                <button 
                  className="btn btn-secondary" 
                  onClick={() => setIsSubmitted(false)}
                  style={{ width: "100%" }}
                >
                  Book Another Session
                </button>
              </div>
            ) : (
              /* Input Form */
              <div className="booking-card-form">
                <form onSubmit={handleSubmit}>
                  {/* Name Input */}
                  <div className="form-group">
                    <label className="form-label" htmlFor="client-name">Your Full Name</label>
                    <input
                      type="text"
                      id="client-name"
                      name="name"
                      placeholder="e.g. John Doe"
                      className="form-control"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Phone Input */}
                  <div className="form-group">
                    <label className="form-label" htmlFor="client-phone">Phone Number</label>
                    <input
                      type="tel"
                      id="client-phone"
                      name="phone"
                      placeholder="e.g. +1 234 567 8900"
                      className="form-control"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Grid for Dropdowns */}
                  <div className="form-group-row">
                    {/* Fitness Goal Dropdown */}
                    <div className="form-group">
                      <label className="form-label" htmlFor="fitness-goal">Fitness Goal</label>
                      <select
                        id="fitness-goal"
                        name="goal"
                        className="form-control"
                        value={formData.goal}
                        onChange={handleChange}
                      >
                        <option value="Weight Training">Weight Training</option>
                        <option value="Personal Training">Personal Training</option>
                        <option value="Fat Loss Program">Fat Loss Program</option>
                        <option value="Strength Training">Strength Training</option>
                        <option value="Cardio">Cardio</option>
                        <option value="Diet Guidance">Diet Guidance</option>
                      </select>
                    </div>

                    {/* Preferred Time Dropdown */}
                    <div className="form-group">
                      <label className="form-label" htmlFor="preferred-time">Preferred Time Slot</label>
                      <select
                        id="preferred-time"
                        name="timeSlot"
                        className="form-control"
                        value={formData.timeSlot}
                        onChange={handleChange}
                      >
                        <option value="Morning (6:00 AM - 10:00 AM)">Morning (6 AM - 10 AM)</option>
                        <option value="Mid-Day (11:00 AM - 3:00 PM)">Mid-Day (11 AM - 3 PM)</option>
                        <option value="Evening (4:00 PM - 8:00 PM)">Evening (4 PM - 8 PM)</option>
                        <option value="Night (8:00 PM - 10:00 PM)">Night (8 PM - 10 PM)</option>
                      </select>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button type="submit" className="btn btn-primary form-btn">
                    Confirm Free Booking <CalendarCheck size={18} />
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
