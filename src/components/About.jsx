import React, { useState } from "react";

const About = () => {
  const [activeTab, setActiveTab] = useState("mission");

  const tabContents = {
    mission: {
      title: "Our Transition Mission",
      desc: "We understand that moving is not just shifting cargo; it's transitioning your life, home, or business. We aim to make this transition seamless through meticulous inventory planning, punctual arrivals, and respectful handlers.",
      list: ["Punctual arrivals guaranteed", "Fully cataloged item packing", "Customized protective coverings"]
    },
    training: {
      title: "Movers Training Academy",
      desc: "Unlike standard moving services, every member of our road crew undergoes rigorous training. They specialize in safe navigation, loading distributions, and delicate handling of fragile glassware, electronics, and heavy appliances.",
      list: ["80+ hours mandatory training", "Specialized heavy loaders", "Art & antique packing experts"]
    },
    tracking: {
      title: "GPS-Tracked Fleet Delivery",
      desc: "Our vehicles are integrated with digital dispatch tracking. You'll receive real-time updates of your truck's route path, cargo temperature controls, and an exact ETA calculation directly on your mobile device.",
      list: ["Live truck GPS routing", "Automatic ETA notifications", "Secured cargo lock systems"]
    }
  };

  const benefits = [
    {
      icon: "bi-person-workspace",
      title: "Trained Crew",
      desc: "MOvers complete certified coursework in wrapping, packaging, and safe transit.",
      color: "var(--accent-blue)"
    },
    {
      icon: "bi-cash-coin",
      title: "Flat Estimates",
      desc: "Transparent hourly rates or flat-price quotes. Zero surprise charges or travel hidden fees.",
      color: "var(--primary-orange)"
    },
    {
      icon: "bi-shield-check",
      title: "Full Coverage",
      desc: "Operated under comprehensive liability protection policies for absolute peace of mind.",
      color: "var(--accent-purple)"
    },
    {
      icon: "bi-box-seam-fill",
      title: "Sleek Wrapping",
      desc: "We use high-grade boxes, custom bubble packs, and robust corner wraps for safety.",
      color: "#10b981" /* Emerald green */
    }
  ];

  return (
    <div className="section-padding position-relative overflow-hidden" id="about">
      {/* Background decoration elements */}
      <div className="bg-blob blob-purple" style={{ width: "300px", height: "300px", top: "20%", left: "80%" }}></div>

      <div className="container">
        <div className="row align-items-center">
          {/* Left Text / Tab Column */}
          <div className="col-lg-6 mb-5 mb-lg-0">
            <span className="section-badge">About Our Company</span>
            <h2 className="display-5 fw-bold mt-2 mb-4 text-primary leading-tight">
              Your Trusted Partners in Every Relocation
            </h2>
            <p className="text-secondary mb-4 leading-relaxed">
              At SwiftMove, we specialize in making moving stress-free. Established with a vision to modernize moving logistics, we've successfully managed over 25,000 relocations.
            </p>

            {/* Tab Pill Headers */}
            <div className="d-flex flex-wrap gap-2 mb-4 p-1 rounded-3 bg-theme-accent border" style={{ maxWidth: "fit-content" }}>
              <button 
                className={`btn btn-sm py-2 px-3 border-0 ${activeTab === "mission" ? "btn-primary-orange" : "btn-outline-navy text-secondary"}`}
                onClick={() => setActiveTab("mission")}
              >
                Our Mission
              </button>
              <button 
                className={`btn btn-sm py-2 px-3 border-0 ${activeTab === "training" ? "btn-primary-orange" : "btn-outline-navy text-secondary"}`}
                onClick={() => setActiveTab("training")}
              >
                Movers Academy
              </button>
              <button 
                className={`btn btn-sm py-2 px-3 border-0 ${activeTab === "tracking" ? "btn-primary-orange" : "btn-outline-navy text-secondary"}`}
                onClick={() => setActiveTab("tracking")}
              >
                GPS Tracking
              </button>
            </div>

            {/* Tab Content Display */}
            <div className="tab-pane-content glass-panel p-4 mb-4 border-opacity-10 shadow-sm animate__animated animate__fadeIn">
              <h5 className="fw-bold text-primary mb-2">{tabContents[activeTab].title}</h5>
              <p className="text-secondary small mb-3 leading-relaxed">{tabContents[activeTab].desc}</p>
              <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                {tabContents[activeTab].list.map((item, i) => (
                  <li key={i} className="d-flex align-items-center gap-2 small fw-semibold text-primary">
                    <i className="bi bi-patch-check-fill text-primary-orange"></i>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Benefits Card Grid Column */}
          <div className="col-lg-6 ps-lg-5">
            <div className="row g-4">
              {benefits.map((b, idx) => (
                <div className="col-sm-6" key={idx}>
                  <div className="glass-panel p-4 h-100 d-flex flex-column align-items-start position-relative overflow-hidden">
                    {/* Glowing background corner accent */}
                    <div 
                      className="position-absolute opacity-5" 
                      style={{ 
                        width: "80px", 
                        height: "80px", 
                        bottom: "-20px", 
                        right: "-20px", 
                        borderRadius: "50%", 
                        background: b.color 
                      }}
                    ></div>
                    
                    <div 
                      className="rounded-3 p-3 mb-3 d-inline-flex" 
                      style={{ 
                        backgroundColor: `rgba(${b.color === "var(--accent-blue)" ? "59, 130, 246" : b.color === "var(--primary-orange)" ? "255, 94, 20" : b.color === "var(--accent-purple)" ? "138, 43, 226" : "16, 185, 129"}, 0.12)`, 
                        color: b.color,
                        borderRadius: "12px"
                      }}
                    >
                      <i className={`bi ${b.icon} fs-4`}></i>
                    </div>
                    <h5 className="fw-bold text-primary mb-2">{b.title}</h5>
                    <p className="text-secondary mb-0 leading-relaxed" style={{ fontSize: "0.85rem" }}>{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
