import React from "react";
import "./Services.css";

const Services = () => {
  const services = [
    {
      title: "Local Moving",
      desc: "Stress-free same-city relocations. Our trained crews wrap, box, and handle your valuables with premium, localized transit protocols.",
      icon: "bi-house-door",
      color: "var(--accent-blue)"
    },
    {
      title: "Long Distance",
      desc: "Cross-country transit backed by real-time GPS tracking coordinates, firm scheduling, and dedicated moving coordinators.",
      icon: "bi-map",
      color: "var(--primary-orange)"
    },
    {
      title: "Commercial Moving",
      desc: "Office and corporate transitions with zero business downtime. We secure electronics, sensitive files, and system layouts.",
      icon: "bi-building",
      color: "var(--accent-purple)"
    },
    {
      title: "Packing Services",
      desc: "Delicate glassware, antiques, and bulk packing solutions using shock-absorbent wrapping paper and durable double-wall cardboard.",
      icon: "bi-box-seam",
      color: "#10b981" /* Green */
    },
    {
      title: "Storage Solutions",
      desc: "High-security climate-controlled storage facilities. Short-term and long-term storage options tailored to your schedule.",
      icon: "bi-archive",
      color: "#f59e0b" /* Amber */
    },
    {
      title: "Specialized Moving",
      desc: "Custom heavy-lifting equipment for handling pianos, fine artwork, structural pool tables, and priceless custom heirlooms.",
      icon: "bi-shield-check",
      color: "#ec4899" /* Pink */
    }
  ];

  return (
    <div className="section-padding services-section position-relative overflow-hidden" id="services">
      {/* Background Blobs */}
      <div className="bg-blob blob-blue" style={{ width: "300px", height: "300px", top: "10%", left: "-10%" }}></div>

      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <span className="section-badge">Premium Services</span>
          <h2 className="display-5 fw-bold text-primary mb-3">Moving Solutions Engineered For You</h2>
          <p className="text-secondary mx-auto mt-2" style={{ maxWidth: "600px", fontSize: "1.05rem" }}>
            From individual apartments to massive commercial office spaces, we utilize premium protective equipment to secure your transition.
          </p>
        </div>

        {/* Services Card Deck Grid */}
        <div className="row g-4">
          {services.map((s, idx) => (
            <div className="col-md-6 col-lg-4" key={idx}>
              <div className="service-card h-100 d-flex flex-column justify-content-between">
                <div>
                  <div 
                    className="service-card-icon-box"
                    style={{ 
                      color: s.color,
                      backgroundColor: `rgba(${
                        s.color.includes("blue") ? "59, 130, 246" : 
                        s.color.includes("orange") ? "255, 94, 20" : 
                        s.color.includes("purple") ? "138, 43, 226" : 
                        s.color.includes("10b981") ? "16, 185, 129" :
                        s.color.includes("f59e0b") ? "245, 158, 11" : "236, 72, 153"
                      }, 0.12)` 
                    }}
                  >
                    <i className={`bi ${s.icon} fs-4`}></i>
                  </div>
                  <h4 className="fw-bold text-primary mb-3" style={{ fontSize: "1.25rem" }}>
                    {s.title}
                  </h4>
                  <p className="text-secondary mb-0 small leading-relaxed">
                    {s.desc}
                  </p>
                </div>
                
                {/* Learn more interactive trigger */}
                <div className="service-card-footer pt-4 mt-auto">
                  <span className="text-primary-orange fw-bold fs-8 d-inline-flex align-items-center gap-1 service-link">
                    <span>Learn More</span>
                    <i className="bi bi-chevron-right chevron-icon"></i>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
