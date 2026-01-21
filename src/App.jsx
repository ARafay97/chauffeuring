// src/Home.jsx
import { useState } from "react";
import "./App.css";

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <div className="home fade-in">
      {/* HEADER */}
      <header className="site-header">
        <div className="header-inner">
          <div className="brand-nav">
            <a className="brand" href="/">
              Elite Chauffering
            </a>

            <nav className="nav">
              <a href="#fleet">Fleet</a>
              <a href="#services">Services</a>
              <a href="#contact">Contact</a>
            </nav>
          </div>

          <div className="header-actions">
            <button className="icon-btn" aria-label="Search">
              <IconSearch />
            </button>
            <button className="icon-btn" aria-label="Account">
              <IconUser />
            </button>
            <button className="icon-btn" aria-label="Bookings">
              <IconCalendar />
            </button>

            <button
              className="icon-btn menu-btn"
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
            >
              <IconMenu />
            </button>
          </div>
        </div>

        {open && (
          <div className="mobile-menu">
            <a href="#fleet" onClick={() => setOpen(false)}>
              Fleet
            </a>
            <a href="#services" onClick={() => setOpen(false)}>
              Services
            </a>
            <a href="#contact" onClick={() => setOpen(false)}>
              Contact
            </a>
          </div>
        )}
      </header>

      {/* TICKER */}
      <div className="announce">
        <div className="ticker">
          <span className="gold item">Luxury Chauffeur Services</span>
          <span className="dot">•</span>
          <span className="item">Airport Transfers • Corporate • Events</span>
          <span className="dot">•</span>
          <span className="item">24/7 Bookings • Fixed Prices</span>
          <span className="dot">•</span>

          {/* Duplicate for seamless loop */}
          <span className="gold item" style={{ marginLeft: 32 }}>
            Luxury Chauffeur Services
          </span>
          <span className="dot">•</span>
          <span className="item">Airport Transfers • Corporate • Events</span>
          <span className="dot">•</span>
          <span className="item">24/7 Bookings • Fixed Prices</span>
          <span className="dot">•</span>
        </div>
      </div>

      {/* HERO */}
      <section className="hero">
        <video className="hero-video" autoPlay muted loop playsInline>
          <source src="/car.mp4" type="video/mp4" />
        </video>

        <div className="hero-content">
          <div className="hero-box">
            <h1>Executive Chauffeuring. Seamless Travel.</h1>
            <p>Premium vehicles, professional drivers, and on-time service—every time.</p>

            <div className="hero-actions">
              <a className="btn btn-outline" href="#fleet">
                View fleet
              </a>
              <a className="btn btn-gold" href="#contact">
                Get a quote
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FLEET */}
      <section id="fleet" className="section">
        <div className="section-title">
          <h2>FLEET</h2>
          <p>Select the perfect vehicle for your journey.</p>
        </div>

        <div className="cards">
          <CarCard
            title="Executive Saloon"
            desc="Ideal for business travel and city transfers."
            seats="Up to 3 passengers"
            bags="2–3 luggage"
            tag="Most Popular"
          />
          <CarCard
            title="Luxury Sedan"
            desc="Extra comfort, privacy, and premium finish."
            seats="Up to 3 passengers"
            bags="2–3 luggage"
            tag="Premium"
          />
          <CarCard
            title="Executive SUV"
            desc="Spacious ride for families, groups, and long trips."
            seats="Up to 6 passengers"
            bags="4–6 luggage"
            tag="Spacious"
          />
          <CarCard
            title="VIP People Carrier"
            desc="Perfect for airport runs and group transport."
            seats="Up to 7 passengers"
            bags="6–8 luggage"
            tag="Group"
          />
          <CarCard
            title="Wedding & Events"
            desc="Arrive in style for weddings, parties, and VIP nights."
            seats="Custom"
            bags="Custom"
            tag="Events"
          />
          <CarCard
            title="Business Class Van"
            desc="Executive transport for teams and corporate travel."
            seats="Up to 8 passengers"
            bags="6–10 luggage"
            tag="Corporate"
          />
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section" style={{ paddingTop: 0 }}>
        <div className="section-title">
          <h2>SERVICES</h2>
          <p>Reliable, discreet, and tailored to your schedule.</p>
        </div>

        <div className="cards">
          <InfoCard
            title="Airport Transfers"
            desc="Meet & greet, flight monitoring, and stress-free pickups."
          />
          <InfoCard
            title="Corporate Travel"
            desc="Punctual executive transport for meetings and roadshows."
          />
          <InfoCard
            title="Hourly Hire"
            desc="Book by the hour for flexible multi-stop journeys."
          />
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section" style={{ paddingTop: 0 }}>
        <div className="section-title">
          <h2>CONTACT</h2>
          <p>Phone, WhatsApp, email, service areas, and booking form/link.</p>
        </div>

        <div className="cards">
          <InfoCard title="Call / WhatsApp" desc="+44 0000 000000" />
          <InfoCard title="Email" desc="bookings@chauffeurco.com" />
          <InfoCard title="Hours" desc="24/7 by appointment • Fixed prices available" />
        </div>
      </section>
    </div>
  );
}

function CarCard({ title, desc, seats, bags, tag }) {
  return (
    <div className="card">
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
        <h3 style={{ margin: 0 }}>{title}</h3>
        {tag ? <span className="pill">{tag}</span> : null}
      </div>
      <p>{desc}</p>

      <div className="meta">
        <span className="meta-item">👤 {seats}</span>
        <span className="meta-item">🧳 {bags}</span>
      </div>

      <a className="link" href="#contact">
        Request this vehicle
      </a>
    </div>
  );
}

function InfoCard({ title, desc }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}

/* Icons */
function IconSearch() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M10 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M21 21l-4.35-4.35"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
function IconUser() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M20 21a8 8 0 1 0-16 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}
function IconCalendar() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M7 3v2M17 3v2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M4 7h16v14H4V7Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M4 11h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M8 15h3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
function IconMenu() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
