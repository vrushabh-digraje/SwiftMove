import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../redux/features/themeSlice";
import "./Navbar.css";

const Navbar = () => {
  const dispatch = useDispatch();
  const darkMode = useSelector((state) => state.theme.darkMode);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      // Find the element and scroll, compensating for navbar height (approx 80px)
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
    <nav className={`navbar navbar-expand-lg fixed-top custom-navbar ${scrolled ? "scrolled shadow-md" : "py-4"}`}>
      <div className="container">
        {/* Brand Logo */}
        <a 
          className="navbar-brand d-flex align-items-center fw-bold" 
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <img 
            src="/Images/logo.png" 
            alt="SwiftMove Logo" 
            height="36" 
            className="me-2"
          />
          <span style={{ fontFamily: "var(--font-heading)" }} className="fs-4 logo-text">
            Swift<span style={{ color: "var(--primary-orange)" }}>Move</span>
          </span>
        </a>

        {/* Hamburger Toggler */}
        <button 
          className="navbar-toggler border-0" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav" 
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto text-center gap-lg-1">
            <li className="nav-item">
              <a className="nav-link fw-semibold" href="#about" onClick={(e) => { e.preventDefault(); scrollToSection("about"); }}>
                About
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-semibold" href="#services" onClick={(e) => { e.preventDefault(); scrollToSection("services"); }}>
                Services
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-semibold" href="#how-it-works" onClick={(e) => { e.preventDefault(); scrollToSection("how-it-works"); }}>
                How It Works
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-semibold" href="#areas" onClick={(e) => { e.preventDefault(); scrollToSection("areas"); }}>
                Service Areas
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-semibold" href="#pricing" onClick={(e) => { e.preventDefault(); scrollToSection("pricing"); }}>
                Pricing
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-semibold" href="#testimonials" onClick={(e) => { e.preventDefault(); scrollToSection("testimonials"); }}>
                Reviews
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-semibold" href="#blog" onClick={(e) => { e.preventDefault(); scrollToSection("blog"); }}>
                Blog
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-semibold" href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection("contact"); }}>
                Contact
              </a>
            </li>
          </ul>

          {/* Action Buttons */}
          <div className="d-flex align-items-center justify-content-center gap-3 mt-3 mt-lg-0">
            {/* Theme Toggle Button */}
            <button 
              className="theme-toggle-btn" 
              onClick={() => dispatch(toggleTheme())}
              aria-label="Toggle dark mode"
              title="Toggle Theme Mode"
            >
              {darkMode ? (
                <i className="bi bi-sun-fill text-warning"></i>
              ) : (
                <i className="bi bi-moon-stars-fill text-primary"></i>
              )}
            </button>

            {/* Quote CTA Button */}
            <button 
              className="btn btn-primary-orange shadow-sm"
              onClick={() => scrollToSection("quote")}
            >
              Free Quote
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
