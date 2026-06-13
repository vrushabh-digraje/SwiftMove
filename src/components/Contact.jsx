import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  updateContactField,
  submitContactStart,
  submitContactSuccess,
  submitContactFailure,
  resetContactStatus,
} from "../redux/features/contactSlice";
import "./Contact.css";

const Contact = () => {
  const dispatch = useDispatch();
  const contactState = useSelector((state) => state.contact);

  const {
    name,
    email,
    phone,
    subject,
    message,
    loading,
    success,
    error,
  } = contactState;

  const handleFieldChange = (field, value) => {
    dispatch(updateContactField({ field, value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      alert("Please fill in all required fields.");
      return;
    }

    dispatch(submitContactStart());

    // Mock API Call delay (1.2 seconds)
    setTimeout(() => {
      try {
        dispatch(submitContactSuccess());
      } catch (err) {
        dispatch(submitContactFailure("Failed to send message. Please try again."));
      }
    }, 1200);
  };

  return (
    <div className="section-padding contact-section position-relative" id="contact">
      <div className="bg-blob blob-purple" style={{ width: "300px", height: "300px", bottom: "10%", left: "75%" }}></div>

      <div className="container">
        {/* Header */}
        <div className="text-center mb-5">
          <span className="section-badge">Get In Touch</span>
          <h2 className="display-5 fw-bold text-primary mb-3">Connect With Support</h2>
          <p className="text-secondary mx-auto mt-2" style={{ maxWidth: "600px", fontSize: "1.05rem" }}>
            Have questions about pricing, storage options, or special moving requirements? Message us directly and we'll reply shortly.
          </p>
        </div>

        <div className="row g-5 align-items-start">
          {/* Left Column: Info list */}
          <div className="col-lg-5">
            <h4 className="fw-bold text-primary mb-4">Contact Information</h4>
            <div className="d-flex flex-column gap-4 contact-info-list">
              
              {/* Phone */}
              <div className="contact-info-item d-flex align-items-start gap-3">
                <div className="contact-icon-box bg-orange-glow text-primary-orange">
                  <i className="bi bi-telephone-fill fs-4"></i>
                </div>
                <div>
                  <h6 className="fw-bold mb-0 text-primary">Call Us Toll-Free</h6>
                  <p className="text-secondary mb-0">(555) 890-1234</p>
                  <small className="text-secondary opacity-75">Mon - Sun: 7:00 AM - 9:00 PM EST</small>
                </div>
              </div>

              {/* Email */}
              <div className="contact-info-item d-flex align-items-start gap-3">
                <div className="contact-icon-box bg-blue-glow text-primary">
                  <i className="bi bi-envelope-fill fs-4"></i>
                </div>
                <div>
                  <h6 className="fw-bold mb-0 text-primary">Email Support</h6>
                  <p className="text-secondary mb-0">support@swiftmove.com</p>
                  <small className="text-secondary opacity-75">For quotes, adjustments, and receipts</small>
                </div>
              </div>

              {/* Address */}
              <div className="contact-info-item d-flex align-items-start gap-3">
                <div className="contact-icon-box bg-purple-glow text-primary-orange" style={{ backgroundColor: "rgba(138, 43, 226, 0.12)", color: "var(--accent-purple)" }}>
                  <i className="bi bi-geo-alt-fill fs-4"></i>
                </div>
                <div>
                  <h6 className="fw-bold mb-0 text-primary">HQ Address</h6>
                  <p className="text-secondary mb-0">456 Transit Parkway, Suite 100</p>
                  <small className="text-secondary opacity-75">Dallas, Texas 75201</small>
                </div>
              </div>

            </div>

            <hr className="my-5 opacity-10" />

            {/* Social Links */}
            <h5 className="fw-bold text-primary mb-3">Connect With Us</h5>
            <div className="d-flex gap-3">
              {["facebook", "twitter", "instagram", "linkedin"].map((s, idx) => (
                <a 
                  key={idx}
                  href={`https://${s}.com/swiftmove`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-icon-btn rounded-circle d-flex align-items-center justify-content-center border"
                >
                  <i className={`bi bi-${s} fs-5`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Form Panel */}
          <div className="col-lg-7">
            <div className="glass-panel p-4 p-md-5 contact-form-card">
              {success && (
                <div className="alert alert-success alert-dismissible fade show p-4 rounded-4 shadow-sm" role="alert">
                  <div className="d-flex gap-3">
                    <i className="bi bi-check-circle-fill fs-3 text-success"></i>
                    <div>
                      <h6 className="alert-heading fw-bold mb-1">Message Sent Successfully!</h6>
                      <p className="mb-0 small text-secondary">
                        Thank you for reaching out. We have logged your request and a customer support agent will reply back within 15 minutes.
                      </p>
                    </div>
                  </div>
                  <button 
                    type="button" 
                    className="btn-close" 
                    onClick={() => dispatch(resetContactStatus())}
                    aria-label="Close"
                  ></button>
                </div>
              )}

              {error && (
                <div className="alert alert-danger alert-dismissible fade show p-4 rounded-4" role="alert">
                  <div className="d-flex gap-3">
                    <i className="bi bi-exclamation-triangle-fill fs-3 text-danger"></i>
                    <div>
                      <h6 className="alert-heading fw-bold mb-1">Error Submitting Message</h6>
                      <p className="mb-0 small">{error}</p>
                    </div>
                  </div>
                  <button 
                    type="button" 
                    className="btn-close" 
                    onClick={() => dispatch(resetContactStatus())} 
                    aria-label="Close"
                  ></button>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row g-4">
                  {/* Name */}
                  <div className="col-md-6">
                    <label htmlFor="contactName" className="form-label fw-bold text-primary">
                      Full Name <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="contactName"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => handleFieldChange("name", e.target.value)}
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="col-md-6">
                    <label htmlFor="contactEmail" className="form-label fw-bold text-primary">
                      Email Address <span className="text-danger">*</span>
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="contactEmail"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => handleFieldChange("email", e.target.value)}
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div className="col-md-6">
                    <label htmlFor="contactPhone" className="form-label fw-bold text-primary">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="form-control"
                      id="contactPhone"
                      placeholder="(555) 000-0000"
                      value={phone}
                      onChange={(e) => handleFieldChange("phone", e.target.value)}
                    />
                  </div>

                  {/* Subject */}
                  <div className="col-md-6">
                    <label htmlFor="contactSubject" className="form-label fw-bold text-primary">
                      Subject
                    </label>
                    <select
                      className="form-select"
                      id="contactSubject"
                      value={subject}
                      onChange={(e) => handleFieldChange("subject", e.target.value)}
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Billing Question">Billing &amp; Invoices</option>
                      <option value="Moving Adjustment">Moving Order Adjustment</option>
                      <option value="Claims / Insurances">Claims &amp; Insurances</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="col-12">
                    <label htmlFor="contactMessage" className="form-label fw-bold text-primary">
                      Your Message <span className="text-danger">*</span>
                    </label>
                    <textarea
                      className="form-control"
                      id="contactMessage"
                      rows="5"
                      placeholder="Tell us what you need help with..."
                      value={message}
                      onChange={(e) => handleFieldChange("message", e.target.value)}
                      required
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <div className="col-12 mt-4">
                    <button 
                      type="submit" 
                      className="btn btn-primary-orange w-100 py-3 shadow"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Sending Message...
                        </>
                      ) : (
                        "Send Message"
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
