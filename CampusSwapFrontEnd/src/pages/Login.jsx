import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/Auth.css";
import { loginUser } from "../api/userApi";
import { useAuth } from "../context/AuthContext";
import { validateEmail } from "../utils/validation";
import { getErrorMessage } from "../utils/errorHandler";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    
    // Validate email format
    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }
    
    if (!password || password.length < 6) {
      setError("Please enter your password");
      return;
    }
    
    setLoading(true);
    try {
      const user = await loginUser({ email, password });
      // backend should return user object
      login(user);
      
      // Check if user has an admin role and redirect to admin dashboard
      if (user.role && (user.role === "SUPER_ADMIN" || user.role === "MODERATOR" || user.role === "SUPPORT")) {
        navigate("/admin");
      } else {
        navigate("/profile");
      }
    } catch (err) {
      const userFriendlyError = getErrorMessage(err);
      setError(userFriendlyError);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            placeholder="Enter your email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Enter your password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit" className="auth-btn" disabled={loading}>
          {loading ? "Signing in..." : "Login"}
        </button>

        {error && <p className="error">{error}</p>}

        <p className="auth-link">
          Don’t have an account? <a href="/signup">Sign up</a>
        </p>
      </form>
    </div>
  );
};

export default Login;
