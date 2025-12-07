// src/components/LandingPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate = useNavigate();

  const goUserLogin = () => navigate("/login");
  const goOwnerLogin = () => navigate("/owner-login");

  return (
    <div className="landing-root">
      {/* NAVBAR */}
      <header className="navbar">
        <div className="page-container navbar-inner">
          <div className="nav-brand">
            <div className="brand-logo">Ae</div>
            <div>
              <div className="brand-title">Arya E-bike Rentals</div>
              <div className="brand-subtitle">
                Per-hour electric scooter rentals
              </div>
            </div>
          </div>

          <nav className="nav-links">
            <button
              className="nav-link-btn"
              onClick={() =>
                document
                  .getElementById("section-fleet")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Fleet & Pricing
            </button>
            <button
              className="nav-link-btn"
              onClick={() =>
                document
                  .getElementById("section-how")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              How it works
            </button>
            <button
              className="nav-link-btn"
              onClick={() =>
                document
                  .getElementById("section-contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Contact
            </button>

            <button className="btn btn-outline btn-small" onClick={goOwnerLogin}>
              Owner Login
            </button>
            <button className="btn btn-primary btn-small" onClick={goUserLogin}>
              User Login
            </button>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="page-container hero-inner">
          <div className="hero-left">
            <h1 className="hero-title">
              Ride smart with{" "}
              <span className="hero-highlight">Arya E-bike Rentals</span>
            </h1>
            <p className="hero-subtitle">
              Pick an electric scooter, pay <strong>per hour</strong> and pay
              offline at pickup. No fuel, no drama.
            </p>

            <div className="hero-ctas">
              <button className="btn btn-primary" onClick={goUserLogin}>
                Book your ride
              </button>
              <a
                href="tel:+919999999999"
                className="btn btn-outline"
                style={{ textDecoration: "none" }}
              >
                Call us: +91 99999 99999
              </a>
            </div>

            <div className="hero-badges">
              <span className="hero-badge">₹ per-hour billing</span>
              <span className="hero-badge">100% electric fleet</span>
              <span className="hero-badge">Offline payment</span>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-scooter-card">
              <div className="hero-scooter-circle">🛵</div>
              <div>
                <div className="hero-scooter-title">Premium E-Scooters</div>
                <div className="hero-scooter-sub">
                  Perfect for deliveries, college commute and errands.
                </div>
              </div>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <div className="hero-stat-number">₹29</div>
                <div className="hero-stat-label">per hour (example)</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-number">0</div>
                <div className="hero-stat-label">fuel headache</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-number">24x7</div>
                <div className="hero-stat-label">GPS tracked</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="section-how" className="section">
        <div className="page-container">
          <h2 className="section-title">How Arya E-bike rentals works</h2>
          <p className="section-subtitle">
            Simple 4-step flow to get you on the road in minutes.
          </p>

          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-step">1</div>
              <h3>Sign up with mobile</h3>
              <p>Login with OTP. No passwords, no email.</p>
            </div>
            <div className="feature-card">
              <div className="feature-step">2</div>
              <h3>Choose your e-bike</h3>
              <p>See live availability, model details & battery level.</p>
            </div>
            <div className="feature-card">
              <div className="feature-step">3</div>
              <h3>Upload KYC</h3>
              <p>Upload Aadhaar, PAN and Driving License once.</p>
            </div>
            <div className="feature-card">
              <div className="feature-step">4</div>
              <h3>Pickup & pay offline</h3>
              <p>Pay in cash / UPI at the pickup point.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="section-fleet" className="section section-alt">
        <div className="page-container">
          <h2 className="section-title">Per-hour rental plans</h2>
          <p className="section-subtitle">
            Transparent pricing. Change values later any time in the UI.
          </p>

          <div className="pricing-grid">
            <div className="pricing-card">
              <div className="pricing-label">City Rider</div>
              <div className="pricing-price">
                ₹29<span>/hour</span>
              </div>
              <ul className="pricing-list">
                <li>Perfect for college & errands</li>
                <li>Includes basic helmet</li>
                <li>Live GPS tracking</li>
              </ul>
              <button className="btn btn-primary" onClick={goUserLogin}>
                Start booking
              </button>
            </div>

            <div className="pricing-card pricing-featured">
              <div className="pricing-tag">Most popular</div>
              <div className="pricing-label">Delivery Pro</div>
              <div className="pricing-price">
                ₹39<span>/hour</span>
              </div>
              <ul className="pricing-list">
                <li>Optimised for Swiggy / Zomato</li>
                <li>Higher-range scooters</li>
                <li>Priority support</li>
              </ul>
              <button className="btn btn-primary" onClick={goUserLogin}>
                Book Delivery Plan
              </button>
            </div>

            <div className="pricing-card">
              <div className="pricing-label">Night Rider</div>
              <div className="pricing-price">
                ₹35<span>/hour</span>
              </div>
              <ul className="pricing-list">
                <li>Late-night availability</li>
                <li>24x7 GPS monitoring</li>
                <li>Flexible timings</li>
              </ul>
              <button className="btn btn-primary" onClick={goUserLogin}>
                Ride at night
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="section-contact" className="section">
        <div className="page-container contact-grid">
          <div>
            <h2 className="section-title">Get in touch with Arya</h2>
            <p className="section-subtitle">
              Need bulk rentals for your delivery team or startup?
            </p>
            <p className="text-muted" style={{ marginTop: 8 }}>
              Call / WhatsApp us for long-term plans and franchise options.
            </p>

            <div
              style={{
                marginTop: 16,
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
              }}
            >
              <a
                href="tel:+919999999999"
                className="btn btn-outline"
                style={{ textDecoration: "none" }}
              >
                📞 +91 99999 99999
              </a>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
                style={{ textDecoration: "none" }}
              >
                WhatsApp us
              </a>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-title">Owner Panel</div>
            <p className="text-muted" style={{ marginTop: 4, fontSize: 13 }}>
              Login as <strong>Aarya</strong> to view bookings, KYC and live GPS
              of rented bikes.
            </p>
            <button
              className="btn btn-outline"
              style={{ marginTop: 12 }}
              onClick={goOwnerLogin}
            >
              Go to owner login
            </button>
          </div>
        </div>

        <div className="page-container footer">
          <span>© {new Date().getFullYear()} Arya E-bike Rentals</span>
          <span className="text-muted">
            Built for offline-payment EV rentals.
          </span>
        </div>
      </section>

      {/* FLOATING WHATSAPP */}
      <a
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noreferrer"
        className="floating-whatsapp"
        aria-label="Chat on WhatsApp"
      >
        💬
      </a>
    </div>
  );
};

export default LandingPage;
