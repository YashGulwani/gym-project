import React from "react";
import { GYM_CONFIG } from "../config";
import { Award, ShieldCheck, Users } from "lucide-react";

// ==========================================
// ABOUT SECTION COMPONENT
// ==========================================
export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          {/* Image Container with Badges */}
          <div className="about-img-container">
            <img 
              src={GYM_CONFIG.images.aboutBg} 
              alt="Elite trainers assisting clients at gym" 
            />
            {/* Experience badge overlay */}
            <div className="about-experience-badge">
              <span className="num">10+</span>
              <span className="txt">Years of Elite coaching</span>
            </div>
            <div className="about-img-overlay">
              <p style={{ color: "var(--accent)", fontWeight: "bold", fontSize: "14px", textTransform: "uppercase" }}>
                Beginner Friendly Environment
              </p>
            </div>
          </div>

          {/* About Information Column */}
          <div className="about-info">
            <span className="section-tag">About Our Gym</span>
            <h3>
              Welcome To <span>{GYM_CONFIG.name}</span>
            </h3>
            <p>
              Founded with a vision to build a thriving fitness community, {GYM_CONFIG.name} provides a supportive environment that motivates you to reach your true physical potential. Whether your goal is fat loss, strength gain, or athletic excellence, we offer the resources to make it happen.
            </p>
            <p>
              We boast certified personal trainers who bring decades of combined experience, premium bio-mechanically sound strength machines, dedicated free weight sections, and an overall motivating atmosphere that keeps you focused on your progress.
            </p>

            {/* Quick Stats Grid */}
            <div className="about-stats">
              <div className="stat-item">
                <h4>15+</h4>
                <p>Certified Coaches</p>
              </div>
              <div className="stat-item">
                <h4>50+</h4>
                <p>Modern Equipment</p>
              </div>
              <div className="stat-item">
                <h4>2000+</h4>
                <p>Members Trained</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
