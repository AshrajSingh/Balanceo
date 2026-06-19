import { useRecoilState, useResetRecoilState, useSetRecoilState } from 'recoil'
import '../styleSheets/loginPage.css'
import { authAtom, expenseAtom, incomeAtom, signUpAtom } from '../store/userAtom'
import { googleSignIn, signInUser } from '../services/authService';
import toast from 'react-hot-toast';
import { signInSchema } from '../validations/userValidation';
import { useNavigate } from 'react-router-dom';
import { useRef, useState } from 'react';
import { FiArrowRight, FiBarChart2, FiEye, FiEyeOff, FiLock, FiMail, FiPieChart, FiShield, FiTrendingUp, FiUser, FiZap } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import logo from '../images/logo.png'
import { GoogleLogin } from '@react-oauth/google';

export default function SignInPage({ onBack }) {
    const [signIn, setSignIn] = useRecoilState(signUpAtom);
    const setAuth = useSetRecoilState(authAtom);
    const resetIncome = useResetRecoilState(incomeAtom)
    const resetExpense = useResetRecoilState(expenseAtom)

    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const usernameRef = useRef('')
    const emailRef = useRef('')
    const passwordRef = useRef('')
    const navigate = useNavigate()

    function handleInputChange(e, ref) {
        ref.current = e.target.value
    }

    function setUserdetails() {
        const userData = {
            username: usernameRef.current,
            email: emailRef.current,
            password: passwordRef.current
        };
        return userData
    }

    async function registerUser() {
        setIsLoading(true);
        const userData = setUserdetails()

        try {
            if (!userData.username || !userData.email || !userData.password) {
                setIsLoading(false)
                toast.error('Please fill in all fields');
                return;
            }
            const isValidData = signInSchema.safeParse(userData);

            if (!isValidData.success) {
                setIsLoading(false)
                isValidData.error.issues.map((err) => toast.error(err.message));
                return; 
            }
            const response = await signInUser(userData)

            localStorage.setItem("user", JSON.stringify({
                isLoggedIn: true,
                username: userData.username,
                user_id: response.user_id,
                token: response.token
            }))

            setAuth({ isLoggedIn: true, isChecked: true, user: userData.email })

            navigate("/dashboard")
            toast.success(response.message || 'User signed in successfully');

        } catch (error) {
            setIsLoading(false)
            toast.error(error.message || 'Something went wrong');
        }
    }

    return <div>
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

                <div className="login-box" onKeyDown={(e) => { if (e.key === 'Enter') { registerUser() } }}>
                    <h2 className="login-title">Welcome back</h2>
                    <p className='login-text'>Log in to continue to your account</p>

                    <div className="input-fields">
                        <label className="login-field">
                            <span className="login-label">Username</span>
                            <span className="input-shell">
                                <FiUser className="input-icon" aria-hidden="true" />
                                <input className="login-input" type="text" placeholder="Enter your username" onChange={(e) => handleInputChange(e, usernameRef)} />
                            </span>
                        </label>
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
                                <input className="login-input" type={showPassword ? "text" : "password"} placeholder="Set your password" onChange={(e) => handleInputChange(e, passwordRef)} />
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
                        <button className="forgot-password">Forgot Password?</button>
                    </div>
                    <button type="button" className="login-button" onClick={registerUser} disabled={isLoading}>
                        <span>{isLoading ? 'Loading...' : 'SIGN UP'}</span>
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

                                setSignIn({ email: userEmail });
                                setAuth({ isLoggedIn: true, isChecked: true, user: userEmail });
                                resetIncome();
                                resetExpense();
                                navigate('/dashboardPage');
                                toast.success(response.message || 'Google login successful');
                            } catch (error) {
                                toast.error(error.message || 'Google login failed');
                            } finally {
                                setIsLoading(false);
                            }
                        }}
                        onError={() => {
                            toast.error('Google Login Failed');
                        }}
                        theme="filled_blue"
                        size="large"
                        shape="rectangle"
                        text="continue_with"
                    />

                    <p className="register-text">
                        Already have an account? <button type="button" className="register-link" onClick={() => onBack && onBack()}>Log in</button>
                    </p>
                </div>
            </section>
            <p className="login-footnote"><FiShield aria-hidden="true" /> Your <span>privacy</span> and <strong>security</strong> are our top priority.</p>
        </div>
    </div>
}