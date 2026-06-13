import React from "react";
import "./StatsBanner.css";

const StatsBanner = () => {
  const stats = [
    {
      num: "25k+",
      label: "Relocations Completed",
      icon: "bi-house-heart"
    },
    {
      num: "99.8%",
      label: "Safe Delivery Rate",
      icon: "bi-shield-check"
    },
    {
      num: "60+",
      label: "GPS-Tracked Trucks",
      icon: "bi-truck"
    },
    {
      num: "24/7",
      label: "Support Assistance",
      icon: "bi-headset"
    }
  ];

  return (
    <div className="stats-banner-section position-relative">
      <div className="container">
        <div className="glass-panel stats-floating-bar py-4 px-3 px-md-5">
          <div className="row g-4 text-center align-items-center">
            {stats.map((s, idx) => (
              <div className="col-6 col-lg-3 stat-banner-card" key={idx}>
                <div className="d-flex flex-column flex-md-row align-items-center justify-content-center gap-3">
                  <div className="stat-banner-icon bg-primary-orange bg-opacity-10 text-primary-orange">
                    <i className={`bi ${s.icon}`}></i>
                  </div>
                  <div className="text-md-start">
                    <div className="stats-banner-number text-gradient-orange-blue">{s.num}</div>
                    <div className="stats-banner-label">{s.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsBanner;
