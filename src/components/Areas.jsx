import React from "react";
import "./Areas.css";

const Areas = () => {
  const localLocations = [
    { name: "Chicago Metro Hub", detail: "Same-Day Booking", badge: "Direct Dispatch", icon: "bi-check-circle-fill text-success" },
    { name: "Milwaukee Region", detail: "Daily Scheduled Moves", badge: "~1.5 Hr Transit", icon: "bi-check-circle-fill text-success" },
    { name: "Indianapolis Hub", detail: "Fully Stationed Crews", badge: "~3 Hr Transit", icon: "bi-check-circle-fill text-success" }
  ];

  const longDistanceRoutes = [
    { name: "Chicago to New York", detail: "~790 miles", badge: "2-Day Delivery", icon: "bi-arrow-right-circle-fill text-primary-orange" },
    { name: "Chicago to Los Angeles", detail: "~2,015 miles", badge: "5-Day Guaranteed", icon: "bi-arrow-right-circle-fill text-primary-orange" },
    { name: "Chicago to Dallas Metro", detail: "~920 miles", badge: "3-Day Delivery", icon: "bi-arrow-right-circle-fill text-primary-orange" }
  ];

  return (
    <div className="section-padding areas-section position-relative" id="areas">
      {/* Background blobs */}
      <div className="bg-blob blob-purple" style={{ width: "300px", height: "300px", top: "25%", left: "5%" }}></div>

      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <span className="section-badge">Service Coverage</span>
          <h2 className="display-5 fw-bold text-primary mb-3">Expansive Dispatch Network</h2>
          <p className="text-secondary mx-auto mt-2" style={{ maxWidth: "600px", fontSize: "1.05rem" }}>
            Whether you are changing streets locally or cross-country, we manage active transport crews stationed at strategic regional hubs.
          </p>
        </div>

        {/* Areas Card deck layout */}
        <div className="row g-4 justify-content-center">
          {/* Local Moves Card */}
          <div className="col-md-6 col-lg-5">
            <div className="glass-panel area-card h-100 p-4 p-md-5">
              <div className="d-flex align-items-center gap-3 mb-4">
                <div className="area-icon-box bg-blue-glow text-primary">
                  <i className="bi bi-geo-alt-fill fs-4"></i>
                </div>
                <div>
                  <h3 className="fw-bold text-primary mb-0" style={{ fontSize: "1.4rem" }}>
                    Local Relocations
                  </h3>
                  <small className="text-secondary fw-semibold">Same-city &amp; nearby hubs dispatch</small>
                </div>
              </div>
              
              <ul className="area-routes-list d-flex flex-column gap-3 p-0 list-unstyled">
                {localLocations.map((item, idx) => (
                  <li key={idx} className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center p-3 rounded-3 border">
                    <span className="fw-bold text-primary d-flex align-items-center gap-2 mb-2 mb-sm-0">
                      <i className={`bi ${item.icon} fs-5`}></i>
                      <span>{item.name}</span>
                    </span>
                    <div className="d-flex align-items-center gap-2">
                      <span className="text-secondary small">{item.detail}</span>
                      <span className="badge bg-info bg-opacity-10 text-primary border border-info border-opacity-25 rounded-pill px-2.5 py-1" style={{ fontSize: "0.75rem" }}>{item.badge}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Long Distance Moves Card */}
          <div className="col-md-6 col-lg-5">
            <div className="glass-panel area-card h-100 p-4 p-md-5">
              <div className="d-flex align-items-center gap-3 mb-4">
                <div className="area-icon-box bg-orange-glow text-primary-orange">
                  <i className="bi bi-globe2 fs-4"></i>
                </div>
                <div>
                  <h3 className="fw-bold text-primary mb-0" style={{ fontSize: "1.4rem" }}>
                    Interstate Transits
                  </h3>
                  <small className="text-secondary fw-semibold">Cross-country lines &amp; coordinates</small>
                </div>
              </div>

              <ul className="area-routes-list d-flex flex-column gap-3 p-0 list-unstyled">
                {longDistanceRoutes.map((item, idx) => (
                  <li key={idx} className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center p-3 rounded-3 border">
                    <span className="fw-bold text-primary d-flex align-items-center gap-2 mb-2 mb-sm-0">
                      <i className={`bi ${item.icon} fs-5`}></i>
                      <span>{item.name}</span>
                    </span>
                    <div className="d-flex align-items-center gap-2">
                      <span className="text-secondary small">{item.detail}</span>
                      <span className="badge bg-warning bg-opacity-10 text-primary-orange border border-warning border-opacity-25 rounded-pill px-2.5 py-1" style={{ fontSize: "0.75rem" }}>{item.badge}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Areas;
