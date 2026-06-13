import React from "react";
import "./HowItWorks.css";

const HowItWorks = () => {
  const steps = [
    {
      num: "01",
      title: "Request a Estimate",
      desc: "Use our interactive wizard calculator or call a moving coordinator to secure your flat-price quote.",
      icon: "bi-calculator-fill"
    },
    {
      num: "02",
      title: "Confirm & Schedule",
      desc: "Pick your preferred date. We lock in your rates, prepare customized wrapping packs, and assign your crew.",
      icon: "bi-calendar-check-fill"
    },
    {
      num: "03",
      title: "Packing & Transit",
      desc: "Our trained road crew wraps furniture, indexes boxes, loads the truck, and handles transport with GPS route logs.",
      icon: "bi-truck"
    },
    {
      num: "04",
      title: "Settling & Checkout",
      desc: "We unload, place heavy furniture where you request, help unbox, and complete a final check checklist.",
      icon: "bi-house-check-fill"
    }
  ];

  return (
    <div className="section-padding how-it-works-section position-relative" id="how-it-works">
      {/* Decorative vector shape blobs */}
      <div className="bg-blob blob-orange" style={{ width: "300px", height: "300px", bottom: "10%", right: "-10%" }}></div>

      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <span className="section-badge">Seamless Process</span>
          <h2 className="display-5 fw-bold text-primary mb-3">Your Move in 4 Simple Steps</h2>
          <p className="text-secondary mx-auto mt-2" style={{ maxWidth: "600px", fontSize: "1.05rem" }}>
            We've engineered every stage of the moving cycle to ensure complete transparency, safety, and speed.
          </p>
        </div>

        {/* Timeline Grid layout */}
        <div className="timeline-wrapper pt-4">
          <div className="timeline-line-glow"></div>
          <div className="row g-4 justify-content-center">
            {steps.map((s, idx) => (
              <div className="col-md-6 col-lg-3 timeline-step-col" key={idx}>
                <div className="glass-panel timeline-step-card p-4 text-center h-100 position-relative">
                  {/* Floating index number badge */}
                  <span className="step-num-badge">{s.num}</span>

                  {/* Icon Box */}
                  <div className="step-icon-box bg-primary-orange bg-opacity-10 text-primary-orange mx-auto mb-4">
                    <i className={`bi ${s.icon} fs-4`}></i>
                  </div>

                  <h5 className="fw-bold text-primary mb-2 mt-2">{s.title}</h5>
                  <p className="text-secondary mb-0 small leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
