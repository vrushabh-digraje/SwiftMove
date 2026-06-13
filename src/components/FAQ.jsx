import React, { useState } from "react";
import "./FAQ.css";

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      q: "Are my belongings insured during the move?",
      a: "Yes! We are fully licensed, USDOT registered, and carry comprehensive liability insurance. Standard cargo protection is included in every move, and we offer premium valuation coverage options for high-value items."
    },
    {
      q: "How far in advance should I book?",
      a: "We recommend booking at least 2-4 weeks in advance, especially during the peak moving season (May to September). However, we do accommodate last-minute same-day and next-day moves depending on fleet availability."
    },
    {
      q: "Do you provide packing services?",
      a: "Absolutely! We offer flexible packing packages ranging from self-packing support (we drop off boxes) to partial fragile-item wrapping, all the way to full-service white-glove packing and unpacking."
    },
    {
      q: "Can you move specialty items like pianos?",
      a: "Yes, our specialized teams are trained to transport heavy, high-value, and delicate items such as pianos, pool tables, antiques, and fine art using custom crates and padding."
    },
    {
      q: "Do you offer storage solutions?",
      a: "Yes, we provide safe, climate-controlled, and 24/7 video-monitored storage facilities. We can store your belongings short-term between moves or long-term, vault-indexed."
    }
  ];

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="section-padding bg-theme-accent border-top border-bottom">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <span className="section-badge">FAQ</span>
          <h2 className="display-5 fw-bold text-primary mb-3">Frequently Asked Questions</h2>
          <p className="text-secondary mx-auto mt-2" style={{ maxWidth: "600px", fontSize: "1.05rem" }}>
            Find answers to common questions about our moving services and process.
          </p>
        </div>

        {/* Accordion List */}
        <div className="faq-accordion">
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div className="faq-item" key={idx}>
                <button 
                  className={`faq-question-btn ${isOpen ? "active" : ""}`}
                  onClick={() => handleToggle(idx)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.q}</span>
                  <span className="faq-toggle-icon">
                    <i className="bi bi-plus-lg"></i>
                  </span>
                </button>
                <div className={`faq-answer-panel ${isOpen ? "show" : ""}`}>
                  <div className="faq-answer-text">{faq.a}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
