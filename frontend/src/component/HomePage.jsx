import { Link, useNavigate } from "react-router-dom";
import phoneMockup from "../images/phone-mockup.png"
import expenseChart from "../images/expense-chart.png"
import incomeChart from "../images/income-chart.png"
import expenseTable from "../images/expense-table.png"
import incomeTable from "../images/income-table.png"
import "../styleSheets/homePage.css";
import { useRecoilValue } from "recoil";
import { authAtom } from "../store/userAtom";
import { useEffect } from "react";
import userIcon from '../images/user-icon.png';
import Footer from "./Footer";
import Navbar from "./Navbar";

export default function HomePage() {
  const auth = useRecoilValue(authAtom)
  const navigate = useNavigate()

  useEffect(() => {
    document.body.style.display = "block"
    return () => {
      document.body.style.display = ""
      document.body.style.background = ""
    }
  }, [])

  useEffect(() => {
    setTimeout(() => {
      const haveVisited = sessionStorage.getItem("haveVisited")

      if (!haveVisited && auth.isLoggedIn) {
        sessionStorage.setItem("haveVisited", 'true')

        navigate("/dashboardPage", { replace: true })
      }
      else {
        sessionStorage.setItem("haveVisited", 'true')
      }
    }, 1000)
  }, [auth.isLoggedIn, navigate])

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="home-container">
      <Navbar />

      <div className="home-content">
        <div className="home-text">
          <h1 className="home-title">Track your expenses</h1>
          <p className="home-subtitle">
            BALANCEO is a digital service to manage your money with ease.
          </p>

          <Link to="/login" className="home-getstarted">
            Get Started
          </Link>

          <ul className="home-features">
            <li>
              <span className="checkmark">✔</span> Track income, expenses, and savings all in one place
            </li>
            <li>
              <span className="checkmark">✔</span> Visualize trends with intuitive charts
            </li>
            <li>
              <span className="checkmark">✔</span> Set and achieve your financial goals
            </li>
          </ul>
        </div>
        
        <div className="home-mockup">
          <img src={phoneMockup} alt="BALANCEO app mockup" />
        </div>
      </div>

      <div>
        <div className="reason">
          <h2>Why choose BALANCEO?</h2>
          <p>BALANCEO isn't just another expense tracker—it's a thoughtfully designed platform built for people who want clarity, control, and collaboration in their financial lives. Whether you're splitting costs with friends, managing monthly budgets, or tracking income sources, BALANCEO brings everything together in one intuitive dashboard. With smart analytics, clean visuals, and seamless group features, it turns financial chaos into calm. If you're tired of juggling spreadsheets or forgetting who paid what, BALANCEO is the upgrade your wallet deserves.</p>
        </div>
      </div>

      <div>
        <div className="home-body">
          <div className="left-body">
            <h3>Your Spending List</h3>
            <p>Get a detailed view of all your expenses at a glance.</p>
            <img src={expenseTable} alt="expense table" />
          </div>
          <div className="right-body">
            \            <h3>Spending Snapshots</h3>
            <p>Visualize your spending patterns with our interactive pie chart.</p>
            <img src={expenseChart} alt="Pie-chart" />
          </div>

        </div>

        <div className="home-body">
          <div className="left-body">
            <h3>Track Your Inflow</h3>
            <p>Keep tabs on your incoming funds effortlessly.</p>
            <img src={incomeTable} alt="income table" />
          </div>
          <div className="right-body">
            <h3>Where Money Comes From</h3>
            <p>Understand the sources of your income.</p>
            <img src={incomeChart} alt="Pie-chart" />
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
}