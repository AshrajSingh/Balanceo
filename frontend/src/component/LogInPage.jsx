import '../styleSheets/loginPage.css'
import SigninPage from '../component/SignInPage';
import { useRef, useState } from 'react';
import { useResetRecoilState, useSetRecoilState } from 'recoil';
import toast from 'react-hot-toast';
import { googleSignIn, logInUser } from '../services/authService';
import { useNavigate } from 'react-router-dom';
import { authAtom, expenseAtom, incomeAtom, logInAtom } from '../store/userAtom';
import { FiArrowRight, FiBarChart2, FiEye, FiEyeOff, FiLock, FiMail, FiPieChart, FiShield, FiTrendingUp, FiZap } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import logo from '../images/logo.png'
import { GoogleLogin } from '@react-oauth/google';


export default function LoginPage() {

  const [isFlipped, setIsFlipped] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const setAuth = useSetRecoilState(authAtom)
  const setLogin = useSetRecoilState(logInAtom);
  const resetIncome = useResetRecoilState(incomeAtom)
  const resetExpense = useResetRecoilState(expenseAtom)

  const emailRef = useRef("");
  const passwordRef = useRef("");
  const navigate = useNavigate()

  function handleInputChange(e, ref) {
    ref.current = e.target.value
  }

  function setUserdetails() {
    const userData = {
      email: emailRef.current,
      password: passwordRef.current
    };
    return userData
  }

  async function loginUser() {
    setIsLoading(true);
    const userData = setUserdetails()

    try {
      if (!userData.email || !userData.password) {
        setIsLoading(false)
        toast.error("email or password is empty");
        return;
      }

      const response = await logInUser(userData)
      setLogin(userData)

      localStorage.setItem("user", JSON.stringify({
        user_id: response.user_id,
        user: userData.email,
        username: response.username,
        token: response.token
      }))

      setAuth({ isLoggedIn: true, isChecked: true, user: userData.email })
      localStorage.setItem("auth", JSON.stringify({ isLoggedIn: true, user: userData.email }))

      resetIncome()
      resetExpense()

      navigate("/dashboardPage")
      toast.success(response.message || 'Login Successful')
    }
    catch (error) {
      setIsLoading(false)
      toast.error('Login Failed' + (error.message ? `: ${error.message}` : ''));
    }
    finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <div className="flip-card">
        <div className={`flip-card-inner${isFlipped ? " flipped" : ""}`}>
          <div className="flip-card-front">
            <div className="login-wrapper">
              <section className="login-shell" aria-label="Login to Balanceo">
                <div className="login-brand-panel">
                  <div className="brand-mark" aria-hidden="true">
                    <img src={logo} alt="Balanceo Logo" />
                  </div>
                  <p className="brand-name">BALANCEO</p>
                  <p className="brand-tagline">Finances,</p>
                  <p className="brand-copy">Track your income, manage expenses and grow your wealth with confidence.</p>

                  <div className="finance-orbit" aria-hidden="true">
                    <div className="wallet-tile"><FiShield /></div>
                    <div className="chart-card">
                      <span>Total Balance</span>
                      <strong>₹ 64,250.00</strong>
                      <em>↗ 12.5%</em>
                      <div className="sparkline">
                        <span></span>
                      </div>
                    </div>
                    <div className="expense-card">
                      <FiPieChart />
                      <div>
                        <span>Expenses</span>
                        <strong>₹ 15,200</strong>
                      </div>
                    </div>
                    <div className="mini-bars"><FiBarChart2 /></div>
                    <div className="mini-pie"><FiPieChart /></div>
                  </div>

                  <div className="trust-row">
                    <div>
                      <FiShield />
                      <strong>Secure</strong>
                      <span>Your data is always protected</span>
                    </div>
                    <div>
                      <FiZap />
                      <strong>Fast</strong>
                      <span>Lightning fast and reliable</span>
                    </div>
                    <div>
                      <FiTrendingUp />
                      <strong>Insightful</strong>
                      <span>Smart insights for better decisions</span>
                    </div>
                  </div>
                </div>

                <div className="login-box" onKeyDown={(e) => { if (e.key === 'Enter') { loginUser() } }}>
                  <h2 className="login-title">Welcome back</h2>
                  <p className='login-text'>Log in to continue to your account</p>

                  <div className="input-fields">
                    <label className="login-field">
                      <span className="login-label">Email</span>
                      <span className="input-shell">
                        <FiMail className="input-icon" aria-hidden="true" />
                        <input className="login-input" type="text" placeholder="Enter your email" onChange={(e) => handleInputChange(e, emailRef)} />
                      </span>
                    </label>

                    <label className="login-field">
                      <span className="login-label">Password</span>
                      <span className="input-shell">
                        <FiLock className="input-icon" aria-hidden="true" />
                        <input className="login-input" type={showPassword ? "text" : "password"} placeholder="Enter your password" onChange={(e) => handleInputChange(e, passwordRef)} />
                        <button
                          type="button"
                          className="eye-btn"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <FiEyeOff /> : <FiEye />}
                        </button>
                      </span>
                    </label>
                  </div>

                  <div className="login-options">
                    <button className="forgot-password edit-custom-hover" data-tooltip="Coming Soon...">Forgot Password?</button>
                  </div>
                  <button className="login-button" onClick={loginUser} disabled={isLoading}>
                    <span>{isLoading ? 'Loading...' : 'LOGIN'}</span>
                    <FiArrowRight aria-hidden="true" />
                  </button>

                  <div className="login-divider"><span>or</span></div>

                  <GoogleLogin
                    onSuccess={async (credentialResponse) => {
                      const credential = credentialResponse?.credential;
                      if (!credential) {
                        toast.error('Google credential missing');
                        return;
                      }

                      try {
                        setIsLoading(true);
                        const response = await googleSignIn(credential);
                        const userEmail = response.username || '';

                        localStorage.setItem('user', JSON.stringify({
                          user_id: response.user_id,
                          user: userEmail,
                          username: response.username,
                          token: response.token
                        }));

                        setLogin({ email: userEmail });
                        setAuth({ isLoggedIn: true, isChecked: true, user: userEmail });

                        resetIncome();
                        resetExpense();

                        navigate('/dashboardPage');
                        toast.success(response.message || 'Google login successful');
                      }
                      catch (error) {
                        toast.error(error.message || 'Google login failed');
                      }
                      finally {
                        setIsLoading(false);
                      }
                    }}
                    onError={() => { toast.error('Google Login Failed'); }}
                    theme="filled_blue" size="large" shape="rectangle" text="continue_with"
                  />

                  <p className="register-text">
                    Don't have an account? <button className="register-link" onClick={() => setIsFlipped(true)}>Sign up</button>
                  </p>
                </div>
              </section>

              <p className="login-footnote"><FiShield aria-hidden="true" /> Your <span>privacy</span> and <strong>security</strong> are our top priority.</p>
            </div>
          </div>

          <div className="flip-card-back">
            <SigninPage onBack={() => setIsFlipped(false)} />
          </div>
        </div>
      </div>
    </>
  );
}
