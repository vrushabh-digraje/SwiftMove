import React, { useEffect } from "react";
import { useSelector } from "react-redux";

// Components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsBanner from "./components/StatsBanner";
import About from "./components/About";
import Services from "./components/Services";
import HowItWorks from "./components/HowItWorks";
import Areas from "./components/Areas";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import QuoteCalculator from "./components/QuoteCalculator";
import CTA from "./components/CTA";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const darkMode = useSelector((state) => state.theme.darkMode);

  // Sync theme with Bootstrap 5 data-bs-theme attribute
  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <div className="app-container">
      <Navbar />
      
      <main>
        <section id="hero">
          <Hero />
        </section>

        <section id="stats">
          <StatsBanner />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="services">
          <Services />
        </section>

        <section id="how-it-works">
          <HowItWorks />
        </section>

        <section id="areas">
          <Areas />
        </section>

        <section id="pricing">
          <Pricing />
        </section>

        <section id="testimonials">
          <Testimonials />
        </section>

        <section id="faq">
          <FAQ />
        </section>

        <section id="quote">
          <QuoteCalculator />
        </section>

        <section id="cta">
          <CTA />
        </section>

        <section id="blog">
          <Blog />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
