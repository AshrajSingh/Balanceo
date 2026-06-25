import "../styleSheets/aboutPage.css";
import logo from '../images/logo.png'

const IconGroup = () => <svg viewBox="0 0 24 24" width="35" height="35" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
const IconChart = () => <svg viewBox="2.5 0 20 24" width="30" height="40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>;
const IconWallet = () => <svg viewBox="0 0 24 24" width="35" height="35" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v6z" /><path d="M16 8h.01" /></svg>;
const IconPieChart = () => <svg viewBox="0 0 24 24" width="35" height="35" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8.11 2.79" /><path d="M22 12A10 10 0 0 0 12 2v10z" /></svg>;

export default function AboutPage() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <div className="hero-content">

          <span className="about-badge">
            About BALANCEO
          </span>

          <h1>
            Our Mission is Simple:
            <span> Help You Take Control.</span>
          </h1>

          <p>
            BALANCEO is an all-in-one personal finance tracker
            built to help you manage income, expenses,
            budgets and savings with confidence.
          </p>

          <div className="hero-features">

            <div className="feature">
              <i className="fa-solid fa-shield"></i>
              <h4>100% Secure</h4>
              <p>Bank-level protection</p>
            </div>

            <div className="feature">
              <i className="fa-solid fa-bolt"></i>
              <h4>Fast</h4>
              <p>Built for daily use</p>
            </div>

            <div className="feature">
              <i className="fa-solid fa-cloud"></i>
              <h4>Anywhere</h4>
              <p>Web, mobile, tablet</p>
            </div>

            <div className="feature">
              <i className="fa-solid fa-user"></i>
              <h4>User First</h4>
              <p>Designed for real people</p>
            </div>

          </div>

        </div>

        <div className="hero-logo-area">
          <div className="logo-ring">
            <div className="orbit-icon" style={{ top: '-1.7rem', width: '20%', height: '18%' }}><IconChart /></div>
          </div>

          <div className="logo-ring2">
            <div className="orbit-icon" style={{ top: '16rem', right: '10rem', width: '12%', height: '12%' }}><IconGroup /></div>
          </div>

          <div className="logo-ring3">
            <div className="orbit-icon" style={{ right:'15rem', width: '12%', height: '15%' }}><IconPieChart /></div>
          </div>

          <div className="logo-ring4">
            <div className="orbit-icon" style={{ top: '18rem',left:'-11rem', width: '10%', height: '10%' }}><IconWallet /></div>
          </div>

          <img src={logo} alt="Balanceo" className="hero-logo" />
        </div>
      </section>

      <section className="stats-section">

        <div className="stat-card">
          <h2>10,000+</h2>
          <p>Active Users</p>
        </div>

        <div className="stat-card">
          <h2>₹50Cr+</h2>
          <p>Transactions Tracked</p>
        </div>

        <div className="stat-card">
          <h2>99.9%</h2>
          <p>Uptime</p>
        </div>

        <div className="stat-card">
          <h2>4.9/5</h2>
          <p>User Rating</p>
        </div>

      </section>

      <section className="story-mission">

        <div className="story-card">

          <h3>Why We Built BALANCEO</h3>

          <p>
            Managing money shouldn't be complicated.
            We created BALANCEO to bring clarity,
            simplicity and control to personal finance.
          </p>

          <button>
            Join Our Journey
          </button>

        </div>

        <div className="mission-card">

          <h3>Empower Better Financial Decisions</h3>

          <ul>
            <li>Make budgeting simple</li>
            <li>Provide real-time insights</li>
            <li>Build a secure financial future</li>
          </ul>

        </div>

      </section>

      <section className="values-section">

        <h2>Our Core Values</h2>

        <div className="values-grid">

          <div className="value-card">
            <h4>Trust & Security</h4>
            <p>Your data is private.</p>
          </div>

          <div className="value-card">
            <h4>Simplicity</h4>
            <p>Clean and intuitive.</p>
          </div>

          <div className="value-card">
            <h4>User Focused</h4>
            <p>Built for real people.</p>
          </div>

          <div className="value-card">
            <h4>Transparency</h4>
            <p>No hidden surprises.</p>
          </div>

          <div className="value-card">
            <h4>Continuous Improvement</h4>
            <p>Always evolving.</p>
          </div>

        </div>

      </section>

      <section className="cta-section">

        <div>

          <h2>
            Ready To Take Control Of Your Finances?
          </h2>

          <p>
            Join thousands of users already managing
            money better with BALANCEO.
          </p>

        </div>

        <button>
          Get Started Free
        </button>

      </section>

    </div>
  );
}