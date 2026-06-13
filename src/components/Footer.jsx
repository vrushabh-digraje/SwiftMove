import React from "react";
import "./Footer.css";

const Footer = () => {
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
    <footer className="footer-section pt-5 pb-4">
      <div className="container">
        <div className="row g-4 mb-5">
          {/* Column 1: Logo and contact info details */}
          <div className="col-lg-4 col-md-6">
            <a 
              className="d-flex align-items-center fw-bold text-white mb-3 text-decoration-none" 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <img 
                src="/Images/logo.png" 
                alt="SwiftMove Logo" 
                height="32" 
                className="me-2"
              />
              <span style={{ fontFamily: "var(--font-heading)" }} className="fs-4 text-white">
                Swift<span style={{ color: "var(--primary-orange)" }}>Move</span>
              </span>
            </a>
            <p className="small text-secondary leading-relaxed mb-4">
              Providing premium certified relocation and packing logistics. Safely transporting your belongings with real-time GPS tracking.
            </p>
            
            <ul className="list-unstyled d-flex flex-column gap-2.5 small text-secondary mb-4 p-0">
              <li className="d-flex align-items-center gap-2">
                <i className="bi bi-telephone-fill text-primary-orange fs-7"></i>
                <span className="text-secondary">(555) 890-1234</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <i className="bi bi-envelope-fill text-primary-orange fs-7"></i>
                <span className="text-secondary">support@swiftmove.com</span>
              </li>
              <li className="d-flex align-items-start gap-2">
                <i className="bi bi-geo-alt-fill text-primary-orange fs-7 mt-0.5"></i>
                <span className="text-secondary">456 Transit Parkway, Suite 100, Dallas, TX 75201</span>
              </li>
            </ul>

            {/* Social Connect links */}
            <div className="d-flex gap-2">
              {["facebook", "twitter", "instagram", "linkedin"].map((s, idx) => (
                <a 
                  key={idx}
                  href={`https://${s}.com/swiftmove`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="footer-social-icon text-decoration-none"
                >
                  <i className={`bi bi-${s} fs-5`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: SERVICES */}
          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold mb-3 small tracking-widest text-uppercase text-white">Services</h5>
            <ul className="list-unstyled d-flex flex-column gap-2.5 small p-0">
              <li>
                <a href="#services" className="footer-link text-decoration-none" onClick={(e) => { e.preventDefault(); scrollToSection("services"); }}>
                  Local Moving
                </a>
              </li>
              <li>
                <a href="#services" className="footer-link text-decoration-none" onClick={(e) => { e.preventDefault(); scrollToSection("services"); }}>
                  Long Distance
                </a>
              </li>
              <li>
                <a href="#services" className="footer-link text-decoration-none" onClick={(e) => { e.preventDefault(); scrollToSection("services"); }}>
                  Commercial Moving
                </a>
              </li>
              <li>
                <a href="#services" className="footer-link text-decoration-none" onClick={(e) => { e.preventDefault(); scrollToSection("services"); }}>
                  Packing Services
                </a>
              </li>
              <li>
                <a href="#services" className="footer-link text-decoration-none" onClick={(e) => { e.preventDefault(); scrollToSection("services"); }}>
                  Storage Solutions
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: COMPANY */}
          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold mb-3 small tracking-widest text-uppercase text-white">Company</h5>
            <ul className="list-unstyled d-flex flex-column gap-2.5 small p-0">
              <li>
                <a href="#about" className="footer-link text-decoration-none" onClick={(e) => { e.preventDefault(); scrollToSection("about"); }}>
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="footer-link text-decoration-none" onClick={(e) => e.preventDefault()}>
                  Movers Academy
                </a>
              </li>
              <li>
                <a href="#blog" className="footer-link text-decoration-none" onClick={(e) => { e.preventDefault(); scrollToSection("blog"); }}>
                  Guides &amp; Blog
                </a>
              </li>
              <li>
                <a href="#" className="footer-link text-decoration-none" onClick={(e) => e.preventDefault()}>
                  Careers info
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: SUPPORT */}
          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold mb-3 small tracking-widest text-uppercase text-white">Support</h5>
            <ul className="list-unstyled d-flex flex-column gap-2.5 small p-0">
              <li>
                <a href="#faq" className="footer-link text-decoration-none" onClick={(e) => { e.preventDefault(); scrollToSection("faq"); }}>
                  FAQ Accordion
                </a>
              </li>
              <li>
                <a href="#contact" className="footer-link text-decoration-none" onClick={(e) => { e.preventDefault(); scrollToSection("contact"); }}>
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="footer-link text-decoration-none" onClick={(e) => e.preventDefault()}>
                  Claims Registry
                </a>
              </li>
              <li>
                <a href="#" className="footer-link text-decoration-none" onClick={(e) => e.preventDefault()}>
                  DOT Licensing
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright details */}
        <div className="footer-bottom-bar pt-4 d-flex flex-column flex-sm-row justify-content-between align-items-center text-center text-sm-start small text-secondary">
          <p className="mb-2 mb-sm-0">
            &copy; 2026 SwiftMove. All rights reserved. Licensed &amp; Insured Carrier.
          </p>
          <div className="d-flex gap-3">
            <a href="#" className="footer-link text-decoration-none" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
            <a href="#" className="footer-link text-decoration-none" onClick={(e) => e.preventDefault()}>Terms of Service</a>
            <a href="#" className="footer-link text-decoration-none" onClick={(e) => e.preventDefault()}>Style Guide</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
