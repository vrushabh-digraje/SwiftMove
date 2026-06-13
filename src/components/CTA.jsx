import React from "react";
import "./CTA.css";

const CTA = () => {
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
    <div className="section-padding cta-section position-relative overflow-hidden" id="cta">
      {/* Decorative blobs */}
      <div className="bg-blob blob-purple" style={{ width: "350px", height: "350px", top: "-50px", left: "-50px" }}></div>

      <div className="container position-relative z-3">
        <div className="glass-panel cta-glass-panel p-4 p-md-5 text-center">
          <h2 className="display-4 fw-bold text-gradient-orange-blue mb-3">Ready to Make Your Move?</h2>
          <p className="text-secondary mx-auto mb-4" style={{ maxWidth: "600px", fontSize: "1.05rem" }}>
            Join 25,000+ families and commercial companies who relocation-scheduled with SwiftMove. Get your guaranteed estimate today.
          </p>
          
          <div className="d-flex flex-column flex-sm-row justify-content-center align-items-center gap-3">
            <button 
              className="btn btn-primary-orange px-4 py-3 shadow"
              onClick={handleQuoteClick}
            >
              Configure Quote Estimate <i className="bi bi-chevron-right fs-8 ms-1"></i>
            </button>
            <a 
              href="tel:5558901234" 
              className="btn btn-outline-navy px-4 py-3 d-inline-flex align-items-center gap-2"
            >
              <i className="bi bi-telephone-fill"></i>
              <span>Speak with a Coordinator</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CTA;
