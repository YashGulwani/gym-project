import React from "react";
import { GYM_CONFIG } from "../config";
import { Award, Dumbbell, Clock, Target, Sparkles, Check } from "lucide-react";

// ==========================================
// WHY CHOOSE US SECTION COMPONENT
// ==========================================
export default function WhyChooseUs() {
  const features = [
    {
      title: "Certified Trainers",
      desc: "Our coaches hold globally recognized fitness certifications and years of practical client training experience.",
      icon: <Award size={28} />
    },
    {
      title: "Modern Equipment",
      desc: "Train on top-tier biomechanical equipment designed to maximize muscle stress and prevent joint injuries.",
      icon: <Dumbbell size={28} />
    },
    {
      title: "Beginner-Friendly",
      desc: "New to the gym? Our onboarding program ensures you learn proper forms and workouts safely at your own pace.",
      icon: <Check size={28} />
    },
    {
      title: "Flexible Timings",
      desc: "Open early morning to late night, fits perfectly into your hectic work and family schedules.",
      icon: <Clock size={28} />
    },
    {
      title: "Personal Attention",
      desc: "We track your progress regularly, ensuring your forms, diets, and lift progression stay optimal.",
      icon: <Target size={28} />
    },
    {
      title: "Clean Environment",
      desc: "Enjoy a fully sanitized, air-conditioned, energetic and clean workout facility with good vibes.",
      icon: <Sparkles size={28} />
    }
  ];

  return (
    <section id="why-choose-us" className="section" style={{ backgroundColor: "var(--bg-secondary)" }}>
      <div className="container">
        <div className="why-grid">
          {/* Content Column */}
          <div className="why-content">
            <span className="section-tag">Our Core Value</span>
            <h3>
              Why Choose <span>{GYM_CONFIG.logoName}</span>?
            </h3>
            <p>
              We believe fitness is a lifestyle, not a chore. That is why we have engineered a fitness ecosystem that removes obstacles, educates, and inspires you to progress week-after-week.
            </p>
            <p style={{ marginBottom: "30px" }}>
              Our values are centered around safety, science-based training, and a warm community feel that makes you look forward to walking through our doors.
            </p>

            {/* Micro bullet checklist */}
            <ul className="why-checklist">
              <li className="why-checklist-item">
                <span className="why-check-icon"><Check size={14} /></span>
                100% Personal focus on beginner lifters
              </li>
              <li className="why-checklist-item">
                <span className="why-check-icon"><Check size={14} /></span>
                Science-backed workout programs
              </li>
              <li className="why-checklist-item">
                <span className="why-check-icon"><Check size={14} /></span>
                Progress reviews every 15 days
              </li>
            </ul>
          </div>

          {/* Cards Grid Column */}
          <div className="why-features">
            {features.map((feat, idx) => (
              <div className="why-card" key={idx}>
                <div className="why-icon">{feat.icon}</div>
                <h4>{feat.title}</h4>
                <p>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
