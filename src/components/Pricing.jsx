import React, { useState } from "react";
import "./Pricing.css";

const Pricing = () => {
  const [isPremium, setIsPremium] = useState(false);

  const tiers = [
    {
      title: "Studio / 1BR",
      subtitle: "Small apartments and studios",
      standardPrice: 299,
      premiumPrice: 449,
      popular: false,
      features: [
        { text: "2 Professional Movers", enabled: true },
        { text: "16ft Secured Moving Truck", enabled: true },
        { text: "Basic Wrapping Protection", enabled: true },
        { text: "Disassembly & Reassembly", enabled: true },
        { text: "Fragile Packing Assistance", enabled: isPremium },
        { text: "Short-Term Storage (10 Days)", enabled: isPremium }
      ]
    },
    {
      title: "2-3 Bedrooms",
      subtitle: "Houses and large apartments",
      standardPrice: 599,
      premiumPrice: 799,
      popular: true,
      features: [
        { text: "3-4 Professional Movers", enabled: true },
        { text: "26ft Heavy Cargo Truck", enabled: true },
        { text: "Full Double-Wall Wrapping", enabled: true },
        { text: "Disassembly & Reassembly", enabled: true },
        { text: "Complete Packing Assistance", enabled: isPremium },
        { text: "Climate Storage (30 Days)", enabled: isPremium }
      ]
    },
    {
      title: "4+ Bedrooms",
      subtitle: "Large homes and estates",
      standardPrice: 999,
      premiumPrice: 1299,
      popular: false,
      features: [
        { text: "5 Professional Movers", enabled: true },
        { text: "2 Multi-Axle Fleet Trucks", enabled: true },
        { text: "Custom Glass/Art Wrapping", enabled: true },
        { text: "Disassembly & Reassembly", enabled: true },
        { text: "Full Packing & Unpacking", enabled: true },
        { text: "Climate Storage (60 Days)", enabled: isPremium }
      ]
    }
  ];

  const handleQuoteClick = () => {
    const element = document.getElementById("quote");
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
    <div className="section-padding pricing-section position-relative" id="pricing">
      {/* Background blobs */}
      <div className="bg-blob blob-blue" style={{ width: "300px", height: "300px", top: "40%", right: "-10%" }}></div>

      <div className="container">
        {/* Header */}
        <div className="text-center mb-4">
          <span className="section-badge">Pricing Plans</span>
          <h2 className="display-5 fw-bold text-primary mb-3">Transparent Relocation Rates</h2>
          <p className="text-secondary mx-auto mt-2" style={{ maxWidth: "600px", fontSize: "1.05rem" }}>
            No hidden charges or surprise travel fees. Select the base rate structure matching your household size.
          </p>
        </div>

        {/* Pricing Interactive Toggle */}
        <div className="d-flex justify-content-center align-items-center gap-3 mb-5 pricing-toggle-wrapper">
          <span className={`fw-bold fs-7 transition-smooth ${!isPremium ? "text-primary-orange" : "text-secondary"}`}>Standard Move</span>
          <div className={`pricing-switch-track ${isPremium ? "active" : ""}`} onClick={() => setIsPremium(!isPremium)}>
            <div className="pricing-switch-handle"></div>
          </div>
          <span className={`fw-bold fs-7 transition-smooth ${isPremium ? "text-primary-orange" : "text-secondary"}`}>Premium Packing (Add-on)</span>
        </div>

        {/* Pricing Cards Grid */}
        <div className="row g-4 justify-content-center">
          {tiers.map((t, idx) => (
            <div className="col-md-6 col-lg-4" key={idx}>
              <div 
                className={`glass-panel pricing-card h-100 d-flex flex-column justify-content-between position-relative ${
                  t.popular ? "popular" : ""
                }`}
              >
                {t.popular && (
                  <span className="position-absolute top-0 start-50 translate-middle badge rounded-pill bg-primary-orange text-white px-3 py-2 popular-tag shadow-sm">
                    Most Popular
                  </span>
                )}

                <div>
                  {/* Title & Subtitle */}
                  <div className="text-center mb-4">
                    <h4 className="fw-bold text-primary mb-1">{t.title}</h4>
                    <p className="text-secondary small mb-3">{t.subtitle}</p>
                    <div className="d-flex align-items-baseline justify-content-center">
                      <span className="text-secondary small me-1">from</span>
                      <span className="price-value text-gradient-orange-blue">
                        ${isPremium ? t.premiumPrice : t.standardPrice}
                      </span>
                    </div>
                  </div>

                  <hr className="my-4 opacity-10" />

                  {/* Features checklist */}
                  <ul className="pricing-features-list p-0 mb-5 d-flex flex-column gap-3 list-unstyled">
                    {t.features.map((f, fIdx) => (
                      <li key={fIdx} className={`d-flex align-items-center gap-2 small ${f.enabled ? "" : "disabled-feature text-decoration-line-through text-secondary text-opacity-40"}`}>
                        {f.enabled ? (
                          <div className="badge-check-icon text-success bg-success bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center" style={{ width: "22px", height: "22px", flexShrink: 0 }}>
                            <i className="bi bi-check-lg" style={{ fontSize: "0.85rem" }}></i>
                          </div>
                        ) : (
                          <div className="badge-check-icon text-danger bg-danger bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center" style={{ width: "22px", height: "22px", flexShrink: 0 }}>
                            <i className="bi bi-x-lg" style={{ fontSize: "0.8rem" }}></i>
                          </div>
                        )}
                        <span className="fw-medium text-secondary">{f.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Button */}
                <button 
                  className={`btn w-100 ${
                    t.popular ? "btn-primary-orange" : "btn-outline-navy"
                  }`}
                  onClick={handleQuoteClick}
                >
                  Configure Estimate <i className="bi bi-chevron-right fs-8 ms-1"></i>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5 text-secondary small">
          * Final quotes are adjusted based on exact routing miles, high-value specialty items, and storage selections.
        </div>
      </div>
    </div>
  );
};

export default Pricing;
