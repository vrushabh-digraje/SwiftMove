import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateField, submitQuote, resetQuoteForm } from "../redux/features/quoteSlice";
import "./QuoteCalculator.css";

const QuoteCalculator = () => {
  const dispatch = useDispatch();
  const quoteState = useSelector((state) => state.quote);
  
  const {
    fromAddress,
    toAddress,
    distance,
    homeSize,
    packingService,
    moveDate,
    estimate,
    isSubmitted,
  } = quoteState;

  // Local wizard navigation state
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [options, setOptions] = useState({
    packing: true,
    storage: false,
    piano: false
  });

  const handleCheckboxToggle = (key) => {
    const updated = { ...options, [key]: !options[key] };
    setOptions(updated);

    if (key === "packing") {
      dispatch(updateField({ field: "packingService", value: updated.packing ? "standard" : "none" }));
    }
  };

  const handleInputChange = (field, value) => {
    dispatch(updateField({ field, value }));
  };

  // Fees calculations matching original values
  const baseCrewFee = homeSize === "studio" ? 150 : homeSize === "1-bed" ? 250 : homeSize === "2-bed" ? 450 : homeSize === "3-bed" ? 650 : 900;
  const distanceFee = Math.round(distance * 1.75);
  const packingFee = options.packing ? (homeSize === "studio" || homeSize === "1-bed" ? 100 : 250) : 0;
  const storageFee = options.storage ? 90 : 0;
  const pianoFee = options.piano ? 200 : 0;
  const grandTotal = baseCrewFee + distanceFee + packingFee + storageFee + pianoFee;

  const nextStep = () => {
    if (step === 1) {
      if (!fromAddress.trim() || !toAddress.trim()) {
        alert("Please enter both origin and destination addresses.");
        return;
      }
    }
    if (step === 2) {
      if (!homeSize) {
        alert("Please select your home size.");
        return;
      }
    }
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      alert("Please fill in your name and email address.");
      return;
    }
    dispatch(submitQuote());
  };

  const handleReset = () => {
    dispatch(resetQuoteForm());
    setStep(1);
    setName("");
    setEmail("");
    setPhone("");
    setOptions({ packing: true, storage: false, piano: false });
  };

  return (
    <div className="section-padding quote-calculator-section position-relative overflow-hidden" id="quote">
      <div className="bg-blob blob-orange" style={{ width: "300px", height: "300px", top: "10%", left: "80%" }}></div>

      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <span className="section-badge">Quote Wizard</span>
          <h2 className="display-5 fw-bold text-primary mb-3">Calculate Relocation Quote</h2>
          <p className="text-secondary mx-auto mt-2" style={{ maxWidth: "600px", fontSize: "1.05rem" }}>
            Walk through our multi-step routing planner to calculate a transparent flat-price estimate.
          </p>
        </div>

        {/* Wizard Split columns */}
        <div className="row g-4 align-items-start justify-content-center pt-3">
          
          {/* Left Column: Interactive Steps Form */}
          <div className="col-lg-7">
            <div className="glass-panel p-4 p-md-5 form-wizard-card">
              {!isSubmitted ? (
                <div>
                  {/* Wizard Header Progress Bar */}
                  <div className="wizard-progress-container mb-5">
                    <div 
                      className="wizard-progress-bar-glow" 
                      style={{ width: step === 1 ? "15%" : step === 2 ? "50%" : "85%" }}
                    ></div>
                    <div className="d-flex justify-content-between position-relative z-3">
                      <button className={`wizard-step-circle ${step >= 1 ? "active" : ""} ${step > 1 ? "completed" : ""}`} onClick={() => setStep(1)}>1</button>
                      <button className={`wizard-step-circle ${step >= 2 ? "active" : ""} ${step > 2 ? "completed" : ""}`} onClick={() => step > 1 && setStep(2)}>2</button>
                      <button className={`wizard-step-circle ${step >= 3 ? "active" : ""}`} onClick={() => step > 2 && setStep(3)}>3</button>
                    </div>
                    <div className="d-flex justify-content-between mt-2 text-secondary fw-semibold" style={{ fontSize: "0.8rem" }}>
                      <span>Route &amp; Date</span>
                      <span>Home Details</span>
                      <span>Book Moving Crew</span>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit}>
                    {/* STEP 1: ROUTE INFO */}
                    {step === 1 && (
                      <div className="row g-4">
                        <div className="col-12"><h5 className="fw-bold text-primary mb-1">Step 1: Relocation Route</h5></div>
                        
                        <div className="col-md-6">
                          <label className="form-label fw-bold text-primary">Starting Location (Origin)</label>
                          <div className="input-group">
                            <span className="input-group-text"><i className="bi bi-geo-alt text-secondary"></i></span>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="City, State or ZIP"
                              value={fromAddress}
                              onChange={(e) => handleInputChange("fromAddress", e.target.value)}
                              required
                            />
                          </div>
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-bold text-primary">Target Location (Destination)</label>
                          <div className="input-group">
                            <span className="input-group-text"><i className="bi bi-flag text-secondary"></i></span>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="City, State or ZIP"
                              value={toAddress}
                              onChange={(e) => handleInputChange("toAddress", e.target.value)}
                              required
                            />
                          </div>
                        </div>

                        <div className="col-12 mt-4">
                          <div className="d-flex justify-content-between align-items-center mb-2">
                            <label className="form-label fw-bold text-primary mb-0">Estimated Distance</label>
                            <span className="badge bg-primary-orange px-3 py-1.5 fs-7 rounded-pill shadow-sm">{distance} miles</span>
                          </div>
                          <input
                            type="range"
                            className="form-range custom-slider"
                            min="10"
                            max="1000"
                            step="10"
                            value={distance}
                            onChange={(e) => handleInputChange("distance", parseInt(e.target.value))}
                          />
                        </div>

                        <div className="col-md-12">
                          <label className="form-label fw-bold text-primary">Preferred Moving Date</label>
                          <div className="input-group">
                            <span className="input-group-text"><i className="bi bi-calendar3 text-secondary"></i></span>
                            <input
                              type="date"
                              className="form-control"
                              value={moveDate}
                              onChange={(e) => handleInputChange("moveDate", e.target.value)}
                              required
                            />
                          </div>
                        </div>

                        <div className="col-12 text-end mt-4">
                          <button type="button" className="btn btn-primary-orange px-4 py-2.5" onClick={nextStep}>
                            Next Step <i className="bi bi-chevron-right ms-1"></i>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 2: HOME SPECS */}
                    {step === 2 && (
                      <div className="row g-4">
                        <div className="col-12"><h5 className="fw-bold text-primary mb-1">Step 2: Home Specifications</h5></div>
                        
                        <div className="col-md-12">
                          <label className="form-label fw-bold text-primary">Home / Office Size</label>
                          <select
                            className="form-select"
                            value={homeSize}
                            onChange={(e) => handleInputChange("homeSize", e.target.value)}
                            required
                          >
                            <option value="studio">Studio Apartment</option>
                            <option value="1-bed">1 Bedroom Apartment/Home</option>
                            <option value="2-bed">2 Bedroom Apartment/Home</option>
                            <option value="3-bed">3 Bedroom Apartment/Home</option>
                            <option value="4-plus">4+ Bedroom Estate/Home</option>
                          </select>
                        </div>
                        
                        <div className="col-12">
                          <label className="form-label fw-bold text-primary d-block mb-3">Additional Add-ons</label>
                          <div className="d-flex flex-column gap-3">
                            
                            <div className={`glow-switch-box ${options.packing ? "active" : ""}`} onClick={() => handleCheckboxToggle("packing")}>
                              <div className="d-flex align-items-center gap-3">
                                <i className={`bi fs-4 ${options.packing ? "bi-check-circle-fill text-success" : "bi-circle text-secondary"}`}></i>
                                <div>
                                  <span className="fw-bold text-primary d-block small">Professional Packing Service</span>
                                  <span className="text-secondary small" style={{ fontSize: "0.8rem" }}>Movers securely wrap glassware, porcelain, and electronics in custom bubble sheets.</span>
                                </div>
                              </div>
                            </div>

                            <div className={`glow-switch-box ${options.storage ? "active" : ""}`} onClick={() => handleCheckboxToggle("storage")}>
                              <div className="d-flex align-items-center gap-3">
                                <i className={`bi fs-4 ${options.storage ? "bi-check-circle-fill text-success" : "bi-circle text-secondary"}`}></i>
                                <div>
                                  <span className="fw-bold text-primary d-block small">Climate-Controlled Storage (+$90/mo)</span>
                                  <span className="text-secondary small" style={{ fontSize: "0.8rem" }}>Safe, climate-controlled warehouse vaults monitored with secured entry.</span>
                                </div>
                              </div>
                            </div>

                            <div className={`glow-switch-box ${options.piano ? "active" : ""}`} onClick={() => handleCheckboxToggle("piano")}>
                              <div className="d-flex align-items-center gap-3">
                                <i className={`bi fs-4 ${options.piano ? "bi-check-circle-fill text-success" : "bi-circle text-secondary"}`}></i>
                                <div>
                                  <span className="fw-bold text-primary d-block small">Heavy Instrument / Piano Transit (+$200)</span>
                                  <span className="text-secondary small" style={{ fontSize: "0.8rem" }}>Equipped with custom heavy straps, loading dollies, and structural ramp crews.</span>
                                </div>
                              </div>
                            </div>

                          </div>
                        </div>

                        <div className="col-12 d-flex justify-content-between mt-4">
                          <button type="button" className="btn btn-outline-navy px-4" onClick={prevStep}>
                            <i className="bi bi-chevron-left me-1"></i> Back
                          </button>
                          <button type="button" className="btn btn-primary-orange px-4" onClick={nextStep}>
                            Next Step <i className="bi bi-chevron-right ms-1"></i>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 3: CONTACT DETAILS */}
                    {step === 3 && (
                      <div className="row g-4">
                        <div className="col-12"><h5 className="fw-bold text-primary mb-1">Step 3: Contact &amp; Schedule</h5></div>
                        
                        <div className="col-md-12">
                          <label className="form-label fw-bold text-primary">Your Full Name</label>
                          <div className="input-group">
                            <span className="input-group-text"><i className="bi bi-person text-secondary"></i></span>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="John Smith"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              required
                            />
                          </div>
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-bold text-primary">Email Address</label>
                          <div className="input-group">
                            <span className="input-group-text"><i className="bi bi-envelope text-secondary"></i></span>
                            <input
                              type="email"
                              className="form-control"
                              placeholder="john.smith@example.com"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              required
                            />
                          </div>
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-bold text-primary">Phone Number</label>
                          <div className="input-group">
                            <span className="input-group-text"><i className="bi bi-telephone text-secondary"></i></span>
                            <input
                              type="tel"
                              className="form-control"
                              placeholder="(555) 890-1234"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="col-12 d-flex justify-content-between mt-4">
                          <button type="button" className="btn btn-outline-navy px-4" onClick={prevStep}>
                            <i className="bi bi-chevron-left me-1"></i> Back
                          </button>
                          <button type="submit" className="btn btn-primary-orange px-4">
                            Schedule Relocation Crew
                          </button>
                        </div>
                      </div>
                    )}
                  </form>
                </div>
              ) : (
                /* Book Success card panel */
                <div className="text-center py-4 animate__animated animate__zoomIn">
                  <div className="bg-success bg-opacity-10 text-success rounded-circle p-4 mb-4 d-inline-flex align-items-center justify-content-center" style={{ width: "85px", height: "85px" }}>
                    <i className="bi bi-check-circle-fill display-5"></i>
                  </div>
                  <h3 className="fw-bold text-primary mb-2">Relocation Booked!</h3>
                  <p className="text-secondary small mx-auto mb-4" style={{ maxWidth: "450px" }}>
                    Thank you, <strong>{name}</strong>! Your flat-rate quote details have been successfully locked. A coordinator will email you at <strong>{email}</strong> shortly.
                  </p>

                  <div className="bg-theme-accent p-3 rounded-3 text-start small mb-4 border border-opacity-5" style={{ fontSize: "0.85rem" }}>
                    <div className="mb-2"><strong>Origin Route:</strong> {fromAddress}</div>
                    <div className="mb-2"><strong>Destination:</strong> {toAddress}</div>
                    <div className="mb-2"><strong>Move Date:</strong> {moveDate}</div>
                    <div className="mb-2"><strong>Relocation Class:</strong> {homeSize.toUpperCase().replace("-", " ")}</div>
                    <div className="mb-0"><strong>Guaranteed Price:</strong> <span className="text-primary-orange fw-bold">${grandTotal}</span></div>
                  </div>

                  <button className="btn btn-outline-orange px-4 py-2" onClick={handleReset}>
                    Calculate New Quote
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Live summary ticket panel */}
          <div className="col-lg-4">
            <div className="d-flex flex-column gap-4">
              
              {/* Live pricing breakdown ticket */}
              <div className="glass-panel pricing-receipt-card p-4">
                <div className="receipt-header border-bottom border-dashed pb-3 mb-3">
                  <h5 className="fw-bold text-primary mb-0">Estimate Invoice</h5>
                  <small className="text-secondary">SwiftMove Guaranteed Flat Rate</small>
                </div>

                <div className="d-flex flex-column gap-3 mb-4">
                  <div className="d-flex justify-content-between small text-secondary">
                    <span>Base Crew Allocation:</span>
                    <strong className="text-primary">${baseCrewFee}</strong>
                  </div>
                  <div className="d-flex justify-content-between small text-secondary">
                    <span>Transit Miles ({distance} mi):</span>
                    <strong className="text-primary">${distanceFee}</strong>
                  </div>
                  {options.packing && (
                    <div className="d-flex justify-content-between small text-secondary">
                      <span>Packing Protection:</span>
                      <strong className="text-primary">${packingFee}</strong>
                    </div>
                  )}
                  {options.storage && (
                    <div className="d-flex justify-content-between small text-secondary">
                      <span>Climate Vault:</span>
                      <strong className="text-primary">${storageFee}</strong>
                    </div>
                  )}
                  {options.piano && (
                    <div className="d-flex justify-content-between small text-secondary">
                      <span>Piano Handler Extra:</span>
                      <strong className="text-primary">${pianoFee}</strong>
                    </div>
                  )}
                </div>

                <div className="receipt-total border-top border-dashed pt-3 d-flex justify-content-between align-items-center">
                  <span className="fw-bold text-primary">Flat Rate Price:</span>
                  <span className="price-counter text-gradient-orange-blue">${grandTotal}</span>
                </div>
              </div>

              {/* Trust Badge Grid */}
              <div className="glass-panel p-4 trust-badges-card">
                <h6 className="fw-bold text-primary mb-3">Certified Carrier Protection</h6>
                <div className="d-flex flex-column gap-3">
                  <div className="d-flex align-items-center gap-3">
                    <div className="badge-shield-circle bg-blue-glow text-primary">
                      <i className="bi bi-shield-fill-check"></i>
                    </div>
                    <div>
                      <h6 className="fw-bold mb-0 text-primary" style={{ fontSize: "0.85rem" }}>USDOT Accredited</h6>
                      <small className="text-secondary fs-8">Registered interstate freight carrier</small>
                    </div>
                  </div>

                  <div className="d-flex align-items-center gap-3">
                    <div className="badge-shield-circle bg-success-glow text-success">
                      <i className="bi bi-patch-check-fill"></i>
                    </div>
                    <div>
                      <h6 className="fw-bold mb-0 text-primary" style={{ fontSize: "0.85rem" }}>A+ Accredited Member</h6>
                      <small className="text-secondary fs-8">Better Business Bureau compliance</small>
                    </div>
                  </div>
                </div>
              </div>

              {/* Call Hotline */}
              <div className="h-100 p-4 rounded-3 text-white hotline-promo-card pulse-phone">
                <h6 className="fw-bold mb-1">Speak with a Specialist</h6>
                <p className="fs-8 mb-3 opacity-75">Modify scheduling or request custom route packing</p>
                <a href="tel:5558901234" className="hotline-phone-link d-inline-flex align-items-center gap-2">
                  <i className="bi bi-telephone-fill"></i>
                  <span className="fw-bold">(555) 890-1234</span>
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default QuoteCalculator;
