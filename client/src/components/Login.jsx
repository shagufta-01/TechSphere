import React, { useState } from "react";
import "./Login.css";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Login details:", formData);
    alert("Login UI is ready! Backend integration coming soon.");
  };

  return (
    <div className="ts-login-page">
      <div className="ts-login-wrapper">
        {/* Left Section */}
        <div className="ts-login-left">
          <div className="ts-login-brand">
            <div className="ts-brand-icon">T</div>
            <h2>TechSphere</h2>
          </div>

          <div className="ts-login-intro">
            <span className="ts-small-heading">LEARN. BUILD. INNOVATE.</span>

            <h1>
              Welcome Back to
              <span> TechSphere!</span>
            </h1>

            <p>
              Continue your journey towards becoming a skilled developer. Learn
              new technologies, build real-world projects and grow your future.
            </p>

            <div className="ts-login-features">
              <div>
                <span>✓</span>
                Industry-focused learning
              </div>

              <div>
                <span>✓</span>
                Practical project experience
              </div>

              <div>
                <span>✓</span>
                Learn at your own pace
              </div>
            </div>
          </div>

          <div className="ts-left-footer">
            Empowering the next generation of innovators.
          </div>
        </div>

        {/* Right Section */}
        <div className="ts-login-right">
          <div className="ts-form-header">
            <span className="ts-form-tag">YOUR LEARNING JOURNEY</span>

            <h2>Login</h2>

            <p>Enter your credentials to access your account.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="ts-input-group">
              <label htmlFor="email">Email Address</label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="example@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="ts-input-group">
              <label htmlFor="password">Password</label>

              <div className="ts-password-field">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="ts-show-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="ts-form-options">
              <label className="ts-remember">
                <input
                  type="checkbox"
                  name="remember"
                  checked={formData.remember}
                  onChange={handleChange}
                />
                Remember me
              </label>

              <a href="/forgot-password">Forgot Password?</a>
            </div>

            <button type="submit" className="ts-login-button">
              Sign In <span>→</span>
            </button>
          </form>

          <div className="ts-create-account">
            Don't have an account?
            <a href="/signup"> Create Account</a>
          </div>

          <div className="ts-form-footer">
            © 2026 TechSphere. All Rights Reserved.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
