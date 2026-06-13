import React from "react";
import "./Hero.css";

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="hero-section position-relative overflow-hidden">
      {/* Decorative glass background blobs */}
      <div className="bg-blob blob-orange" style={{ width: "350px", height: "350px", top: "-50px", right: "-50px" }}></div>
      <div className="bg-blob blob-blue" style={{ width: "300px", height: "300px", bottom: "-50px", left: "-50px" }}></div>

      <div className="container position-relative z-3">
        <div className="row align-items-center min-vh-100-minus-nav py-5">
          {/* Left Text Content */}
          <div className="col-lg-6 text-center text-lg-start mb-5 mb-lg-0">
            {/* Trust Badge */}
            <div className="hero-trust-badge d-inline-flex align-items-center mb-4">
              <span className="trust-icon-wrapper">
                <i className="bi bi-shield-fill-check"></i>
              </span>
              <span className="fw-bold fs-7 tracking-wide">Licensed &amp; Insured Nationwide</span>
            </div>

            {/* Headline */}
            <h1 className="display-3 fw-extrabold mb-3 lh-1 hero-title">
              Relocating Made <br />
              <span className="text-gradient-orange">Simple</span>
              <span> &amp; </span>
              <span className="text-gradient-blue">Stress-Free</span>
            </h1>

            {/* Subtitle Description */}
            <p className="lead mb-4 text-secondary hero-subtitle">
              From local apartments to cross-country corporate spaces, our elite logistics team handles packing, loading, and routing so you don't have to lift a finger.
            </p>

            {/* Action Buttons Group */}
            <div className="d-flex flex-column flex-sm-row justify-content-center justify-content-lg-start align-items-center gap-3 mb-5">
              <button 
                className="btn btn-primary-orange px-4 py-3 shadow-lg d-flex align-items-center gap-2 hero-btn-main"
                onClick={() => scrollToSection("quote")}
              >
                <span>Calculate Free Estimate</span>
                <i className="bi bi-arrow-right-short fs-4"></i>
              </button>
              <a 
                href="tel:5558901234" 
                className="btn btn-outline-navy px-4 py-3 d-inline-flex align-items-center gap-2 hero-btn-sub"
              >
                <i className="bi bi-telephone-fill phone-ring-icon text-primary-orange"></i>
                <span>Call (555) 890-1234</span>
              </a>
            </div>

            {/* Stats Metrics Subgrid */}
            <div className="row text-center text-sm-start g-3 hero-stats-grid pt-3 border-top border-opacity-10 border-secondary">
              <div className="col-6 col-sm-3 stat-col">
                <h4 className="fw-bold mb-0 text-gradient-orange">25,000+</h4>
                <small className="text-secondary fw-medium">Moves Completed</small>
              </div>
              <div className="col-6 col-sm-3 stat-col">
                <h4 className="fw-bold mb-0 text-gradient-blue">98%</h4>
                <small className="text-secondary fw-medium">Satisfaction Rate</small>
              </div>
              <div className="col-6 col-sm-3 stat-col">
                <h4 className="fw-bold mb-0 text-gradient-purple">15+</h4>
                <small className="text-secondary fw-medium">Years Experience</small>
              </div>
              <div className="col-6 col-sm-3 stat-col">
                <h4 className="fw-bold mb-0 text-primary-orange">Same-Day</h4>
                <small className="text-secondary fw-medium">Availability</small>
              </div>
            </div>
          </div>

          {/* Right Image Layout */}
          <div className="col-lg-6 d-flex justify-content-center justify-content-lg-end position-relative">
            <div className="hero-img-wrapper position-relative">
              {/* Decorative Frame */}
              <div className="image-frame-container shadow-lg">
                <img 
                  src="/Images/hero_moving_truck_photo.png" 
                  alt="SwiftMove premium relocation services" 
                  className="img-fluid w-100 d-block hero-img"
                />
              </div>

              {/* Floating Badge (Top-Right) */}
              <div className="hero-floating-badge badge-top-right d-none d-sm-flex">
                <div className="icon-circle bg-success-glow">
                  <i className="bi bi-check-lg text-success"></i>
                </div>
                <div>
                  <h6 className="fw-bold text-primary mb-0 fs-7">Fully Protected</h6>
                  <small className="text-secondary fs-8">All items fully insured</small>
                </div>
              </div>

              {/* Floating Badge (Bottom-Left) */}
              <div className="hero-floating-badge badge-bottom-left d-none d-sm-flex">
                <div className="icon-circle bg-blue-glow">
                  <i className="bi bi-geo-alt-fill text-primary"></i>
                </div>
                <div>
                  <h6 className="fw-bold text-primary mb-0 fs-7">Real-Time GPS</h6>
                  <small className="text-secondary fs-8">Track your moving truck</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
