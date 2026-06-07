import React from "react";
import { Star } from "lucide-react";

// ==========================================
// TESTIMONIALS SECTION COMPONENT
// ==========================================
export default function Testimonials() {
  const reviews = [
    {
      name: "Ethan Thorne",
      program: "Fat Loss & Conditioning",
      text: "The training staff at IRON LEGION completely changed my perspective on fitness. I lost 15kg in just 3 months. The atmosphere is super motivating and clean. The trainer took care of every detail, from forms to diets.",
      stars: 5,
      initials: "ET"
    },
    {
      name: "Sophia Vance",
      program: "Strength Training Plan",
      text: "I was super nervous about lifting heavy weights as a beginner. The coaches here broke down compound lifts step-by-step. Now I can deadlift double my bodyweight safely. Love the premium equipment and support!",
      stars: 5,
      initials: "SV"
    },
    {
      name: "Ryan Gallagher",
      program: "Personal Training Client",
      text: "Having a dedicated coach who keeps tracking my weekly weight and body composition made all the difference. If you want real, tangible results and no BS fitness advice, this is the gym to join in the city.",
      stars: 5,
      initials: "RG"
    }
  ];

  return (
    <section id="testimonials" className="section" style={{ backgroundColor: "var(--bg-primary)" }}>
      <div className="container">
        {/* Title */}
        <div className="section-title-wrapper">
          <span className="section-tag">Success Stories</span>
          <h2 className="section-title">
            What Our <span>Members Say</span>
          </h2>
          <p className="section-subtitle">
            Don't just take our word for it. Here is the feedback from our members who have transformed their lives at our club.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="testimonials-grid">
          {reviews.map((rev, idx) => (
            <div className="testimonial-card" key={idx}>
              {/* Star Rating */}
              <div className="testimonial-stars">
                {[...Array(rev.stars)].map((_, i) => (
                  <Star key={i} size={18} fill="var(--accent)" stroke="var(--accent)" />
                ))}
              </div>

              {/* Review Text */}
              <p className="testimonial-text">
                "{rev.text}"
              </p>

              {/* User Bio Card */}
              <div className="testimonial-user">
                <div className="testimonial-avatar">
                  {rev.initials}
                </div>
                <div className="testimonial-user-info">
                  <h4>{rev.name}</h4>
                  <p>{rev.program}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
