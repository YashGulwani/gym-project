import React from "react";
import { GYM_CONFIG } from "../config";
import { Dumbbell, Users, Flame, Zap, Activity, Apple } from "lucide-react";

// ==========================================
// SERVICES SECTION COMPONENT
// ==========================================
export default function Services() {
  const servicesList = [
    {
      title: "Weight Training",
      icon: <Dumbbell size={32} />,
      desc: "Build solid muscle mass and improve bone density with free weights, plates, and plate-loaded machines."
    },
    {
      title: "Personal Training",
      icon: <Users size={32} />,
      desc: "Get customized 1-on-1 coaching plans specifically tailored to your body type, fitness level, and timeline."
    },
    {
      title: "Fat Loss Program",
      icon: <Flame size={32} />,
      desc: "Scientific calorie-burning high-intensity training programs designed to shed fat while retaining lean muscle."
    },
    {
      title: "Strength Training",
      icon: <Zap size={32} />,
      desc: "Increase athletic power, improve compound lifts (Squat, Bench, Deadlift), and boost overall functional stamina."
    },
    {
      title: "Cardio",
      icon: <Activity size={32} />,
      desc: "Boost your metabolic rate, heart health, and aerobic endurance using premium treadmills, ellipticals, and spin bikes."
    },
    {
      title: "Diet Guidance",
      icon: <Apple size={32} />,
      desc: "Receive customized nutritional macros, lifestyle habits guidance, and easy-to-follow meal prep options."
    }
  ];

  return (
    <section id="services" className="section" style={{ backgroundColor: "var(--bg-primary)" }}>
      <div className="container">
        {/* Section Title */}
        <div className="section-title-wrapper">
          <span className="section-tag">What We Offer</span>
          <h2 className="section-title">
            Our <span>Services</span>
          </h2>
          <p className="section-subtitle">
            We offer premium, goal-oriented programs designed to help you achieve your desired body composition and strength levels.
          </p>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {servicesList.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon-box">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
