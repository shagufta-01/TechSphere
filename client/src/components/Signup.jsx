import { useState } from "react";
import "./Signup.css";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    console.log("Signup Details:", formData);
    alert("Signup UI ready! Backend integration coming soon.");
  };

  return (
    <div className="ts-signup-page">
      <div className="ts-signup-card">
        <div className="ts-signup-brand">
          <div className="ts-signup-logo">T</div>
          <h2>
            TechSphere<span>.</span>
          </h2>
        </div>

        <div className="ts-signup-heading">
          <span>START YOUR JOURNEY</span>
          <h1>Create Account</h1>
          <p>Join TechSphere and start learning new technologies.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="ts-signup-field">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="ts-signup-field">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="ts-signup-field">
            <label>Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              minLength={8}
              required
            />
          </div>

          <div className="ts-signup-field">
            <label>Confirm Password</label>
            <div className="ts-signup-password">
              <input
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                minLength={8}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button type="submit" className="ts-signup-btn">
            Create Account →
          </button>
        </form>

        <div className="ts-signup-login">
          Already have an account?
          <a href="/login"> Sign In</a>
        </div>

        <div className="ts-signup-footer">
          © 2026 TechSphere. All Rights Reserved.
        </div>
      </div>
    </div>
  );
}

export default Signup;
