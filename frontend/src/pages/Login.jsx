
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

// CHANGED: Import actual company logo
import companyLogo from "../assets/company-logo.webp";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Existing authentication flow preserved
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify({ email, password })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }

            console.log("Login successful!");
            console.log("Admin:", data.admin);

            navigate("/dashboard", { replace: true });

        } catch (error) {
            setError(error.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="login-page">

            {/* LEFT BRAND PANEL */}
            <section className="login-showcase">

                {/* CHANGED: Actual company logo */}
                <header className="showcase-brand">
                    <img
                        src={companyLogo}
                        alt="Company logo"
                        className="company-logo"
                    />

                    <h2>EMPLOYEE MANAGEMENT SYSTEM</h2>
                    <span>ONE WORKSPACE. COMPLETE CONTROL.</span>
                </header>

                <div className="showcase-content">

                    <span className="showcase-tag">
                        YOUR WORKSPACE, SIMPLIFIED
                    </span>

                    <h1>
                        Manage your team.
                        <br />
                        <span>Grow together.</span>
                    </h1>

                    <p>
                        A smarter way to manage employees, track company
                        assets and keep your workforce organized.
                    </p>

                    <div className="showcase-features">

                        <div className="showcase-feature">
                            <span className="feature-icon lavender-icon">
                                01
                            </span>

                            <div>
                                <strong>Employee Management</strong>
                                <small>
                                    Keep your team information organized.
                                </small>
                            </div>
                        </div>

                        <div className="showcase-feature">
                            <span className="feature-icon peach-icon">
                                02
                            </span>

                            <div>
                                <strong>Asset Management</strong>
                                <small>
                                    Manage and assign company assets.
                                </small>
                            </div>
                        </div>

                    </div>
                </div>

                <div className="showcase-decoration decoration-one"></div>
                <div className="showcase-decoration decoration-two"></div>

                <footer className="showcase-footer">
                    © {new Date().getFullYear()} Employee Management System
                </footer>

            </section>

            {/* RIGHT LOGIN PANEL */}
            <section className="login-form-area">

                <div className="login-card">

                    <div className="login-card-heading">

                        <span className="login-eyebrow">
                            ADMINISTRATOR ACCESS
                        </span>

                        <h2>Welcome back!</h2>

                        <p>
                            Sign in to access your employee management
                            dashboard.
                        </p>

                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="login-form-group">

                            <label htmlFor="email">
                                Email Address
                            </label>

                            <input
                                type="email"
                                id="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    setError("");
                                }}
                                autoComplete="username"
                                required
                            />

                        </div>

                        <div className="login-form-group">

                            <label htmlFor="password">
                                Password
                            </label>

                            <div className="login-password-wrapper">

                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                        setError("");
                                    }}
                                    autoComplete="current-password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="login-toggle-password"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>

                            </div>

                        </div>

                        {error && (
                            <div className="login-error">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="login-button"
                            disabled={loading}
                        >
                            {loading ? "Signing in..." : "Sign in"}

                            {!loading && <span>→</span>}
                        </button>

                    </form>

                    <div className="login-security-note">
                        <span className="security-dot"></span>
                        Secure administrator access
                    </div>

                </div>

            </section>

        </main>
    );
}

export default Login;
