import React from "react";
import { GYM_CONFIG } from "../config";

// ==========================================
// TRANSFORMATION / RESULTS SECTION COMPONENT
// ==========================================
export default function Transformation() {
  const transformations = [
    {
      name: "Marcus K.",
      goal: "Fat Loss Program",
      beforeWeight: "98 kg",
      afterWeight: "80 kg",
      duration: "12 Weeks",
      result: "Shredded 18kg & Toned Midsection",
      // Stock transformation placeholders (before: body composition focus, after: athlete focus)
      beforeImg: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=300&auto=format&fit=crop",
      afterImg: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=300&auto=format&fit=crop"
    },
    {
      name: "Jessica R.",
      goal: "Strength & Muscle Gain",
      beforeWeight: "58 kg",
      afterWeight: "64 kg",
      duration: "16 Weeks",
      result: "Lean Muscle Gain & Heavy Lifts",
      beforeImg: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=300&auto=format&fit=crop",
      afterImg: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=300&auto=format&fit=crop"
    },
    {
      name: "David H.",
      goal: "Powerlifting Reform",
      beforeWeight: "82 kg",
      afterWeight: "84 kg",
      duration: "24 Weeks",
      result: "Deadlift 110kg to 210kg Progression",
      beforeImg: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=300&auto=format&fit=crop",
      afterImg: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=300&auto=format&fit=crop"
    }
  ];

  return (
    <section id="results" className="section" style={{ backgroundColor: "var(--bg-primary)" }}>
      <div className="container">
        {/* Title */}
        <div className="section-title-wrapper">
          <span className="section-tag">Real Transformations</span>
          <h2 className="section-title">
            Our Clients' <span>Results</span>
          </h2>
          <p className="section-subtitle">
            See the real changes our members have achieved through dedicated routines, structured coaching, and customized nutrition plans.
          </p>
        </div>

        {/* Results Grid */}
        <div className="transform-grid">
          {transformations.map((client, idx) => (
            <div className="transform-card" key={idx}>
              {/* Before/After Split Image Container */}
              <div className="transform-images">
                <div className="transform-img-box">
                  <img src={client.beforeImg} alt={`${client.name} Before`} />
                  <span className="transform-badge before">Before</span>
                </div>
                <div className="transform-img-box">
                  <img src={client.afterImg} alt={`${client.name} After`} />
                  <span className="transform-badge after">After</span>
                </div>
              </div>

              {/* Transformation Body Details */}
              <div className="transform-body">
                <div className="transform-name">
                  <h4>{client.name}</h4>
                  <span className="transform-goal">{client.goal}</span>
                </div>
                <p style={{ fontSize: "14px", color: "var(--text-muted)", marginBottom: "16px" }}>
                  {client.result}
                </p>

                {/* Stats row */}
                <div className="transform-result-stat">
                  <div className="transform-stat-item">
                    <div className="val">{client.beforeWeight}</div>
                    <div className="lbl">Before</div>
                  </div>
                  <div className="transform-stat-item">
                    <div className="val">{client.afterWeight}</div>
                    <div className="lbl">After</div>
                  </div>
                  <div className="transform-stat-item">
                    <div className="val" style={{ color: "var(--accent)" }}>{client.duration}</div>
                    <div className="lbl">Duration</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
