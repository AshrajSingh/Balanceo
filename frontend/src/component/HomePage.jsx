import { Link, useNavigate } from "react-router-dom";
import { useRecoilValue } from "recoil";
import { authAtom } from "../store/userAtom";
import { useEffect, useState } from "react";
import "../styleSheets/HomePage.css";
import dashboardMockUp from '../images/dashboardMockUp.png'

// ── icons (inline SVG so no extra deps) ──────────────────────
const IconShield = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>;
const IconChart = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>;
const IconGroup = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
const IconSync = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" /><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" /></svg>;
const IconArrow = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>;
const IconPlay = () => <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>;
const IconCheck = () => <svg viewBox="0 0 24 24" fill="none" stroke="#00c49f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>;
const IconStar = () => <svg viewBox="0 0 24 24" fill="#f5c842" stroke="#f5c842" strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>;
const IconMoon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>;

const FEATURES = [
  { icon: <IconChart />, title: "Track Everything", desc: "Monitor income, expenses, and savings in real-time." },
  { icon: <IconChart />, title: "Insightful Reports", desc: "Beautiful charts and reports to understand your money." },
  // { icon: <IconShield />, title: "Budget & Goals", desc: "Set monthly budgets and achieve your savings goals." },
  // { icon: <IconGroup />, title: "Group Management", desc: "Split bills, manage groups, and stay on the same page." },
  { icon: <IconShield />, title: "Secure & Private", desc: "Your data is encrypted and always protected." },
  { icon: <IconSync />, title: "Access Anywhere", desc: "Use BALANCEO on web, mobile, and tablets." },
];

const HOW_IT_WORKS = [
  { num: 1, title: "Sign Up", desc: "Create your free account in seconds." },
  { num: 2, title: "Add Transactions", desc: "Add your income and expenses in just a few clicks." },
  { num: 3, title: "Grow & Save", desc: "Analyze, plan, and achieve your financial goals." },
];

export default function HomePage() {
  const auth = useRecoilValue(authAtom);
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("Home");

  useEffect(() => {
    // document.body.style.background = "#05070b";
    document.body.style.backgroundImage = "url('../images/background.png')";
    return () => { document.body.style.background = ""; };
  }, []);


  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="hp-root">

      {/* ── NAVBAR ──────────────────────────────────────────── */}
      <header className="hp-nav">
        <div className="hp-nav-inner">
          <span className="hp-logo" onClick={() => navigate("/")}>BALANCEO<sup>®</sup></span>

          <nav className="hp-nav-links">
            {["Home", "Features", "How It Works", "About"].map((item) => {
              const path = item === "Home" ? "/" : `/${item.toLowerCase()}Page`
              return (
                <span
                  key={item}
                  className={`hp-nav-item ${isActive(path) ? "hp-nav-active" : ""}`}
                  onClick={() => navigate(path)}
                >
                  {item}
                </span>
              )
            })}
            {/* <span className={`nav-item ${isActive('/userProfile') ? "nav-active" : ""}`} onClick={() => navigate('/userProfile')}>Account</span> */}
          </nav>

          <div className="hp-nav-right">
            <button className="hp-moon-btn" aria-label="Toggle theme"><IconMoon /></button>
            {auth.isLoggedIn
              ? <button className="hp-cta-btn" onClick={() => navigate("/dashboardPage")}>Dashboard <IconArrow /></button>
              : <Link to="/login" className="hp-cta-btn">Get Started Free <IconArrow /></Link>
            }
          </div>
        </div>
      </header>

      {/* ── HERO ────────────────────────────────────────────── */}
      <section id="home" className="hp-hero">
        <div className="hp-hero-inner">

          {/* Left text */}
          <div className="hp-hero-text">
            <span className="hp-hero-pill">Smart Finance, Better Future.</span>
            <h1 className="hp-hero-heading">
              Track. Manage.<br />
              Grow Your <span className="hp-teal">Money.</span>
            </h1>
            <p className="hp-hero-sub">
              All-in-one finance tracker to help you manage income, expenses, budgets, and savings effortlessly.
            </p>

            <div className="hp-hero-btns">
              {auth.isLoggedIn
                ? <button className="hp-btn-primary" onClick={() => navigate("/dashboardPage")}>Go to Dashboard <IconArrow /></button>
                : <Link to="/login" className="hp-btn-primary">Get Started Free <IconArrow /></Link>
              }
              <button className="hp-btn-ghost"><IconPlay /> Watch Demo</button>
            </div>

            <div className="hp-trust-pills">
              {[
                { icon: <IconShield />, title: "100% Secure", sub: "Bank-level encryption" },
                { icon: <IconChart />, title: "Smart Analytics", sub: "Insights that matter" },
                { icon: <IconGroup />, title: "Group Friendly", sub: "Split, track & collaborate" },
                { icon: <IconSync />, title: "Sync Anywhere", sub: "Access on all devices" },
              ].map(p => (
                <div key={p.title} className="hp-trust-pill">
                  <span className="hp-trust-icon">{p.icon}</span>
                  <div>
                    <p className="hp-trust-title">{p.title}</p>
                    <p className="hp-trust-sub">{p.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: dashboard + phone mockup */}
          <div className="hp-hero-visuals">
            <img src={dashboardMockUp} alt="dashboardMockUp" />
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE ──────────────────────────────────────── */}
      <section id="features" className="hp-section hp-why">
        <h2 className="hp-section-heading">Why Choose <span className="hp-teal">BALANCEO?</span></h2>
        <div className="hp-features-grid">
          {FEATURES.map(f => (
            <div key={f.title} className="hp-feature-card">
              <div className="hp-feature-icon">{f.icon}</div>
              <h3 className="hp-feature-title">{f.title}</h3>
              <p className="hp-feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── DASHBOARD SHOWCASE ──────────────────────────────── */}
      <section className="hp-section hp-showcase">
        <div className="hp-showcase-inner">

          <div className="hp-showcase-left">
            <p className="hp-eyebrow">POWERFUL DASHBOARD</p>
            <h2 className="hp-showcase-heading">Everything at a Glance</h2>
            <p className="hp-showcase-desc">
              Our clean and intuitive dashboard gives you a real-time overview of your finances so you can make smarter decisions.
            </p>
            <ul className="hp-showcase-list">
              {["Real-time balance updates", "Interactive charts & reports", "Category-wise breakdown", "Export and share reports"].map(i => (
                <li key={i} className="hp-showcase-li"><IconCheck />{i}</li>
              ))}
            </ul>
            <button className="hp-btn-primary" onClick={() => auth.isLoggedIn ? navigate("/dashboardPage") : navigate("/login")}>
              Explore Dashboard <IconArrow />
            </button>
          </div>

          <div className="hp-showcase-right">
            <img src={dashboardMockUp} alt="dashboardMockUp" />
          </div>

        </div>
      </section>

      {/* ── HOW IT WORKS ────────────────────────────────────── */}
      <section id="how-it-works" className="hp-section hp-how">
        <h2 className="hp-section-heading">How It <span className="hp-teal">Works</span></h2>
        <div className="hp-how-steps">
          {HOW_IT_WORKS.map((s, i) => (
            <div key={s.num} className="hp-how-step">
              <div className="hp-how-num">{s.num}</div>
              {/* {i < HOW_IT_WORKS.length - 1 && <span className="hp-how-arrow">→</span>} */}
              <div className="hp-how-icon"><IconGroup /></div><span className="hp-how-arrow">→</span>
              <h3 className="hp-how-title">{s.title}</h3>
              <p className="hp-how-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>


      {/* ── CTA BANNER ──────────────────────────────────────── */}
      <section className="hp-cta-banner">
        <div className="hp-cta-inner">
          <div>
            <h2 className="hp-cta-heading">Ready to Take Control of Your Finances?</h2>
            <p className="hp-cta-sub">Join thousands of smart users who are already managing their money better with BALANCEO.</p>
          </div>
          {auth.isLoggedIn
            ? <button className="hp-cta-btn hp-cta-btn-big" onClick={() => navigate("/dashboardPage")}>Go to Dashboard <IconArrow /></button>
            : <Link to="/login" className="hp-cta-btn hp-cta-btn-big">Get Started Free <IconArrow /></Link>
          }
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────── */}
      <footer className="hp-footer">
        <div className="hp-footer-top">
          <div className="hp-footer-brand">
            <span className="hp-logo">BALANCEO<sup>®</sup></span>
            <p className="hp-footer-brand-desc">Smart finance for a better tomorrow.</p>
            {/* <div className="hp-footer-socials">
              {["𝕏", "in", "▣", "⌥"].map((s, i) => (
                <button key={i} className="hp-social-btn">{s}</button>
              ))}
            </div> */}
          </div>

          {[
            { heading: "Product", links: ["Features", "How It Works", "Changelog"] },
            { heading: "Company", links: ["About Us", "Blog", "Contact"] },
            { heading: "Support", links: ["Help Center", "Privacy Policy", "Terms of Use", "Refund Policy"] },
          ].map(col => (
            <div key={col.heading} className="hp-footer-col">
              <h4 className="hp-footer-col-heading">{col.heading}</h4>
              {col.links.map(l => (
                <a key={l} href="#" className="hp-footer-link">{l}</a>
              ))}
            </div>
          ))}

          <div className="hp-footer-col">
            <h4 className="hp-footer-col-heading">Newsletter</h4>
            <p className="hp-footer-newsletter-desc">Get latest updates and financial tips.</p>
            <div className="hp-newsletter-form">
              <input className="hp-newsletter-input" placeholder="Enter your email" type="email" />
              <button className="hp-newsletter-btn"><IconArrow /></button>
            </div>
          </div>
        </div>

        <div className="hp-footer-bottom">
          <p>© 2026 BALANCEO. All rights reserved.</p>
          <p>Track every rupee · Finances, Simplified</p>
        </div>
      </footer>

    </div>
  );
}