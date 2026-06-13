import React, { useState } from "react";
import "./Testimonials.css";

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: "Robert Chen",
      initial: "R",
      moveType: "Local Chicago Move",
      stars: 5,
      feedback: "I was dreading moving my piano and antique furniture, but the specialty team handled everything with incredible care. Not a single scratch. Truly white-glove service.",
      color: "var(--accent-blue)"
    },
    {
      name: "Amanda Foster",
      initial: "A",
      moveType: "Commercial Office Move",
      stars: 5,
      feedback: "As a business owner, I needed zero downtime during our office relocation. SwiftMove planned every detail and had us up and running in the new space by Monday morning.",
      color: "var(--primary-orange)"
    },
    {
      name: "Brian & Kelly Adams",
      initial: "B",
      moveType: "Residential Interstate Move",
      stars: 5,
      feedback: "Moved our entire 4-bedroom house in one day. The crew was fast, careful, and nothing was damaged. Highly recommend the packing service, it saved us days of wrapping.",
      color: "var(--accent-purple)"
    }
  ];

  return (
    <div className="section-padding testimonials-section position-relative" id="testimonials">
      <div className="bg-blob blob-purple" style={{ width: "300px", height: "300px", top: "10%", left: "70%" }}></div>

      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <span className="section-badge">Client Reviews</span>
          <h2 className="display-5 fw-bold text-primary mb-3">Trusted by Families Nationwide</h2>
          <p className="text-secondary mx-auto mt-2" style={{ maxWidth: "600px", fontSize: "1.05rem" }}>
            Read through authentic reviews log details submitted by families and corporate entities relocated by SwiftMove.
          </p>
        </div>

        {/* Carousel layout cards grid */}
        <div className="row g-4 justify-content-center">
          {testimonials.map((t, idx) => (
            <div className="col-md-6 col-lg-4" key={idx}>
              <div 
                className={`glass-panel testimonial-card h-100 d-flex flex-column justify-content-between p-4 p-md-5 ${
                  activeIndex === idx ? "active-testimonial" : ""
                }`}
                onClick={() => setActiveIndex(idx)}
              >
                <div>
                  {/* Quotes Icon and rating stars */}
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div className="testimonial-rating">
                      {[...Array(t.stars)].map((_, i) => (
                        <i className="bi bi-star-fill text-warning me-1" key={i}></i>
                      ))}
                    </div>
                    <i className="bi bi-quote quote-symbol-icon text-secondary text-opacity-10 display-6"></i>
                  </div>

                  <p className="text-secondary mb-4 leading-relaxed testimonial-feedback text-opacity-80">
                    "{t.feedback}"
                  </p>
                </div>

                {/* Profile row */}
                <div className="d-flex align-items-center gap-3 border-top border-opacity-10 pt-3 mt-auto">
                  <div 
                    className="avatar-initials-box-glow"
                    style={{ 
                      background: `linear-gradient(135deg, ${t.color} 0%, #ffffff 100%)`
                    }}
                  >
                    {t.initial}
                  </div>
                  <div>
                    <h6 className="fw-bold mb-0 text-primary">{t.name}</h6>
                    <span className="testimonial-move-tag fs-8">{t.moveType}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Indicators dots layout */}
        <div className="carousel-indicators-dots d-flex justify-content-center gap-2 mt-5">
          {testimonials.map((_, idx) => (
            <button 
              key={idx} 
              className={`indicator-dot-pill ${activeIndex === idx ? "active" : ""}`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            ></button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
