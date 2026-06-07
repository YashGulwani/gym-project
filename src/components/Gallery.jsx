import React from "react";
import { GYM_CONFIG } from "../config";
import { ZoomIn, Eye } from "lucide-react";

// ==========================================
// GALLERY SECTION COMPONENT
// ==========================================
export default function Gallery() {
  const galleryItems = [
    {
      title: "Strength Zone",
      subtitle: "Plate Loaded & Selectorized Machines",
      img: GYM_CONFIG.images.gallery1
    },
    {
      title: "Free Weights Area",
      subtitle: "Dumbbells up to 50kg & Squat Racks",
      img: GYM_CONFIG.images.gallery2
    },
    {
      title: "Cardio Arena",
      subtitle: "Smart Treadmills, Bikes & Climbers",
      img: GYM_CONFIG.images.gallery4
    },
    {
      title: "Functional Training",
      subtitle: "Bumper Plates, Kettlebells & Turf Zone",
      img: GYM_CONFIG.images.gallery3
    },
    {
      title: "Group Classes",
      subtitle: "Spacious studio for cardio/HIT sessions",
      img: GYM_CONFIG.images.gallery5
    },
    {
      title: "Recovery Zone",
      subtitle: "Yoga mats, foam rollers & stretch area",
      img: GYM_CONFIG.images.gallery6
    }
  ];

  return (
    <section id="gallery" className="section" style={{ backgroundColor: "var(--bg-secondary)" }}>
      <div className="container">
        {/* Title */}
        <div className="section-title-wrapper">
          <span className="section-tag">Tour Our Space</span>
          <h2 className="section-title">
            Our <span>Facility</span>
          </h2>
          <p className="section-subtitle">
            Take a virtual tour of our premium spaces. We house the finest equipment and keep everything fully sanitized.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {galleryItems.map((item, idx) => (
            <div className="gallery-item" key={idx}>
              <img src={item.img} alt={item.title} loading="lazy" />
              
              {/* Overlay on hover */}
              <div className="gallery-overlay">
                <Eye size={32} className="gallery-overlay-icon" />
                <h4>{item.title}</h4>
                <p>{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
