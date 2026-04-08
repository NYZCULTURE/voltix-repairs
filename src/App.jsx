import { useState } from "react";
import heroImg from "./assets/technician.jpg";
import "./App.css";

function App() {
  const [showNumber, setShowNumber] = useState(false);

  return (
    <div className="app">
      <div className="container">

        {/* HERO */}
        <section className="hero">
          <div className="avatar">
            <img src={heroImg} alt="Repair technician" />
            <span className="status">Available</span>
          </div>

          <h1 className="heading">Voltix Repairs</h1>
          <p className="tagline">
            Residential & Commercial Repairs • Appliances • Plumbing
          </p>

          <button
            className="primary-btn"
            onClick={() => setShowNumber(true)}
          >
            📞 Call Now
          </button>

          {showNumber && (
            <p className="phone">071 758 6931</p>
          )}
        </section>

        {/* SERVICES */}
        <section className="services">
          <h2 className="section-title">Services</h2>

          <div className="service-grid">
            <div className="service-card">
              🧺 Washing Machine Repairs (Homes & Businesses)
            </div>
            <div className="service-card">
              🧊 Fridge & Freezer Repairs (Offices & Shops)
            </div>
            <div className="service-card">
              🚿 Plumbing & Pipe Repairs (Residential & Commercial)
            </div>
            <div className="service-card">
              ⚡ Electrical Faults (Homes, Offices & Stores)
            </div>
          </div>
        </section>

        {/* SERVICE AREA */}
        <section className="location">
          <h2 className="section-title">Service Area</h2>
          <p className="location-text">
            Providing professional residential and commercial repair services
            in Langa, Cape Town and surrounding areas.
          </p>

          <div className="map-wrapper">
            <iframe
              title="Service Area Map"
              src="https://www.google.com/maps?q=Langa%20Cape%20Town&output=embed"
              loading="lazy"
            />
          </div>
        </section>

        {/* TRUST */}
        <section className="trust">
          <div className="trust-item">✅ Homes & Apartments</div>
          <div className="trust-item">✅ Offices & Businesses</div>
          <div className="trust-item">✅ Shops & Commercial Spaces</div>
          <div className="trust-item">✅ Professional Call‑Outs</div>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <p>Serving Langa & surrounding areas, Cape Town 🇿🇦</p>
          <p>Voltix Repairs</p>
        </footer>

      </div>
    </div>
  );
}

export default App;