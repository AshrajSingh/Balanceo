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
  { icon: <IconShield />, title: "Budget & Goals", desc: "Set monthly budgets and achieve your savings goals." },
  { icon: <IconGroup />, title: "Group Management", desc: "Split bills, manage groups, and stay on the same page." },
  { icon: <IconShield />, title: "Secure & Private", desc: "Your data is encrypted and always protected." },
  { icon: <IconSync />, title: "Access Anywhere", desc: "Use BALANCEO on web, mobile, and tablets." },
];

const TESTIMONIALS = [
  { quote: "BALANCEO has completely changed the way I manage my money. The insights are insane!", name: "Alice Johnson", role: "Product Designer", stars: 5 },
  { quote: "Finally, an expense tracker that is simple, beautiful and actually helpful. Love the UI!", name: "Rohan Verma", role: "Software Engineer", stars: 5 },
  { quote: "The group expense feature is a lifesaver for trips and shared apartments.", name: "Sneha Patel", role: "Student", stars: 5 },
];

const STATS = [
  { value: "10,000+", label: "Active Users" },
  { value: "₹50Cr+", label: "Transactions Tracked" },
  { value: "99.9%", label: "Uptime & Reliability" },
  { value: "4.9/5", label: "User Rating" },
];

const HOW_IT_WORKS = [
  { num: 1, title: "Sign Up", desc: "Create your free account in seconds." },
  { num: 2, title: "Add Transactions", desc: "Add your income and expenses in just a few clicks." },
  { num: 3, title: "Grow & Save", desc: "Analyze, plan, and achieve your financial goals." },
];

const CATEGORIES = [
  { name: "Salary", amount: "₹20,000", pct: 50, color: "#00c49f" },
  { name: "Freelance", amount: "₹10,000", pct: 25, color: "#a855f7" },
  { name: "Investments", amount: "₹5,000", pct: 12, color: "#f5c842" },
  { name: "Others", amount: "₹5,000", pct: 13, color: "#3464ff" },
];

const RECENT_TXN = [
  { name: "Salary", date: "26 Jul at 09:05 AM", amount: "+₹20,000", pos: true },
  { name: "Apple Arcade", date: "26 Jul at 06:00 PM", amount: "-₹399", pos: false },
  { name: "Food & Dining", date: "26 Jul at 01:20 PM", amount: "-₹1,250", pos: false },
  { name: "Freelance Project", date: "25 Jul at 08:35 AM", amount: "+₹10,000", pos: true },
];

export default function HomePage() {
  const auth = useRecoilValue(authAtom);
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("Home");

  useEffect(() => {
    document.body.style.background = "#05070b";
    return () => { document.body.style.background = ""; };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "features", "how-it-works", "stats", "testimonials"];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 80 && rect.bottom > 80) {
            setActiveNav(id === "home" ? "Home" : id === "features" ? "Features" : id === "how-it-works" ? "How It Works" : "");
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["Home", "Features", "How It Works", "Pricing", "About", "Blog"];

  return (
    <div className="hp-root">

      {/* ── NAVBAR ──────────────────────────────────────────── */}
      <header className="hp-nav">
        <div className="hp-nav-inner">
          <span className="hp-logo" onClick={() => navigate("/")}>BALANCEO<sup>®</sup></span>

          <nav className="hp-nav-links">
            {navItems.map(item => (
              <a
                key={item}
                className={`hp-nav-item ${activeNav === item ? "hp-nav-active" : ""}`}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => setActiveNav(item)}
              >
                {item}
              </a>
            ))}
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

            <div className="hp-social-proof">
              <div className="hp-avatars">
                {["A", "R", "S", "M", "K"].map((l, i) => (
                  <div key={i} className="hp-avatar" style={{ zIndex: 5 - i }}>{l}</div>
                ))}
              </div>
              <span className="hp-proof-text">Trusted by 10,000+ users worldwide</span>
              <span className="hp-stars">{[...Array(5)].map((_, i) => <IconStar key={i} />)}</span>
              <span className="hp-rating">4.9/5</span>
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
            {/* mini dashboard */}
            <div className="hp-mini-dash">
              <div className="hp-mini-dash-header">
                <span className="hp-chart-label">Dashboard Overview</span>
                <span className="hp-period-pill">This Month ∨</span>
              </div>

              <div className="hp-mini-stats">
                {[
                  { label: "Total Income", val: "₹72,24,933", pos: true },
                  { label: "Total Expense", val: "₹4,53,793", pos: false },
                  { label: "Total Balance", val: "₹2,71,136", pos: true },
                ].map(s => (
                  <div key={s.label} className="hp-mini-stat">
                    <p className="hp-ds-label">{s.label}</p>
                    <p className={`hp-mini-val ${s.pos ? "hp-teal" : "hp-red"}`}>{s.val}</p>
                    <p className="hp-ds-change hp-teal">+12.5% from last month</p>
                  </div>
                ))}
              </div>

              {/* line chart simulation */}
              <div className="hp-line-chart-wrap">
                <p className="hp-chart-label" style={{ marginBottom: "0.75rem" }}>Income vs Expense Trend</p>
                <div className="hp-line-legend">
                  <span className="hp-ll-dot" style={{ background: "#00c49f" }} /><span>Income</span>
                  <span className="hp-ll-dot" style={{ background: "#a855f7", marginLeft: "1rem" }} /><span>Expense</span>
                </div>
                <div className="hp-line-chart">
                  <svg viewBox="0 0 520 120" preserveAspectRatio="none" className="hp-line-svg">
                    <defs>
                      <linearGradient id="incG" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#00c49f" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#00c49f" stopOpacity="0" />
                      </linearGradient>
                      <linearGradient id="expG" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#a855f7" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {/* Y grid */}
                    {[20, 40, 60, 80, 100].map(y => (
                      <line key={y} x1="0" y1={y} x2="520" y2={y} stroke="#1e1e22" strokeWidth="1" />
                    ))}
                    {/* income area */}
                    <path d="M0 90 C60 85 100 70 150 60 S240 30 290 35 S380 20 430 15 S490 10 520 8 L520 120 L0 120Z" fill="url(#incG)" />
                    <path d="M0 90 C60 85 100 70 150 60 S240 30 290 35 S380 20 430 15 S490 10 520 8" fill="none" stroke="#00c49f" strokeWidth="2.5" strokeLinecap="round" />
                    {/* expense area */}
                    <path d="M0 100 C50 98 100 95 150 90 S240 82 290 80 S380 75 430 70 S490 65 520 62 L520 120 L0 120Z" fill="url(#expG)" />
                    <path d="M0 100 C50 98 100 95 150 90 S240 82 290 80 S380 75 430 70 S490 65 520 62" fill="none" stroke="#a855f7" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                  <div className="hp-line-dates">
                    {["1 Jul", "5 Jul", "10 Jul", "15 Jul", "20 Jul", "25 Jul", "30 Jul"].map(d => (
                      <span key={d}>{d}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* top categories */}
              <div className="hp-top-cats">
                <div className="hp-top-cats-header">
                  <span className="hp-chart-label">Top Categories</span>
                  <span className="hp-period-pill">This Month ∨</span>
                </div>
                {CATEGORIES.map(c => (
                  <div key={c.name} className="hp-cat-row">
                    <div className="hp-cat-dot" style={{ background: c.color }} />
                    <span className="hp-cat-name">{c.name}</span>
                    <div className="hp-cat-bar-wrap">
                      <div className="hp-cat-bar" style={{ width: `${c.pct}%`, background: c.color }} />
                    </div>
                    <span className="hp-cat-amt">{c.amount}</span>
                    <span className="hp-cat-pct">{c.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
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
              {i < HOW_IT_WORKS.length - 1 && <div className="hp-how-arrow">→</div>}
              <div className="hp-how-icon"><IconGroup /></div>
              <h3 className="hp-how-title">{s.title}</h3>
              <p className="hp-how-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── STATS ───────────────────────────────────────────── */}
      <section id="stats" className="hp-section hp-stats">
        {STATS.map(s => (
          <div key={s.label} className="hp-stat-card">
            <p className="hp-stat-value">{s.value}</p>
            <p className="hp-stat-label">{s.label}</p>
          </div>
        ))}
      </section>

      {/* ── TESTIMONIALS ────────────────────────────────────── */}
      <section id="testimonials" className="hp-section hp-testimonials">
        <h2 className="hp-section-heading">Loved by <span className="hp-teal">Users</span></h2>
        <div className="hp-testimonials-grid">
          {TESTIMONIALS.map(t => (
            <div key={t.name} className="hp-testimonial-card">
              <span className="hp-quote-mark">"</span>
              <p className="hp-testimonial-text">{t.quote}</p>
              <div className="hp-testimonial-author">
                <div className="hp-testimonial-avatar">{t.name[0]}</div>
                <div>
                  <p className="hp-testimonial-name">{t.name}</p>
                  <p className="hp-testimonial-role">{t.role}</p>
                </div>
                <div className="hp-testimonial-stars">
                  {[...Array(t.stars)].map((_, i) => <IconStar key={i} />)}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="hp-dots">
          <span className="hp-dot hp-dot-active" /><span className="hp-dot" /><span className="hp-dot" />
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
            <div className="hp-footer-socials">
              {["𝕏", "in", "▣", "⌥"].map((s, i) => (
                <button key={i} className="hp-social-btn">{s}</button>
              ))}
            </div>
          </div>

          {[
            { heading: "Product", links: ["Features", "How It Works", "Pricing", "Changelog"] },
            { heading: "Company", links: ["About Us", "Blog", "Careers", "Contact"] },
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