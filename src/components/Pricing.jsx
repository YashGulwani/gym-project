import React from "react";
import { GYM_CONFIG } from "../config";
import { Check } from "lucide-react";

// ==========================================
// PRICING / PLANS SECTION COMPONENT
// ==========================================
export default function Pricing() {
  const handleEnquire = (planName) => {
    // Scroll to the booking form
    const formEl = document.getElementById("booking-form");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth" });
    }

    // Automatically select the fitness goal in the form based on the chosen plan
    const selectEl = document.getElementById("fitness-goal");
    if (selectEl) {
      if (planName.toLowerCase().includes("personal")) {
        selectEl.value = "Personal Training";
      } else if (planName.toLowerCase().includes("quarterly")) {
        selectEl.value = "Strength Training";
      } else {
        selectEl.value = "Weight Training";
      }
      // Trigger a change event so React state in BookingForm updates (if listening)
      selectEl.dispatchEvent(new Event("change", { bubbles: true }));
    }
  };

  return (
    <section id="pricing" className="section" style={{ backgroundColor: "var(--bg-secondary)" }}>
      <div className="container">
        {/* Title */}
        <div className="section-title-wrapper">
          <span className="section-tag">Flexible Membership</span>
          <h2 className="section-title">
            Choose Your <span>Plan</span>
          </h2>
          <p className="section-subtitle">
            Premium fitness shouldn't break the bank. Choose the plan that best fits your goals and schedule. No hidden registration fees.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="pricing-grid">
          {GYM_CONFIG.pricing.map((plan) => (
            <div 
              className={`pricing-card ${plan.popular ? "popular" : ""}`} 
              key={plan.id}
            >
              {/* Hot/Popular plan badge */}
              {plan.popular && <span className="pricing-popular-badge">Most Popular</span>}

              <div className="pricing-header">
                <h3 className="pricing-name">{plan.name}</h3>
                <div className="pricing-price-box">
                  <span className="pricing-price">{plan.price}</span>
                  <span className="pricing-period">/ {plan.period}</span>
                </div>
              </div>

              {/* List of Features */}
              <ul className="pricing-features-list">
                {plan.features.map((feature, index) => (
                  <li className="pricing-feature-item" key={index}>
                    <Check size={18} className="pricing-check" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Action Button */}
              {/* NOTE: You can change this button to directly open WhatsApp with a prefilled message if needed. */}
              {/* Simply replace onClick with a standard wa.me link containing plan.enquiryText. */}
              <button 
                className="btn btn-secondary pricing-btn"
                style={{ width: "100%", marginTop: "auto" }}
                onClick={() => handleEnquire(plan.name)}
              >
                Enquire Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
