import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(""); // Clear error when user changes inputs
  };

  const validateForm = () => {
    setError("");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!formData.username || formData.username.trim().length < 3) {
      setError("Username must be at least 3 characters long.");
      return false;
    }
    if (!formData.email || !emailRegex.test(formData.email)) {
      setError("Please enter a valid email address.");
      return false;
    }
    if (!formData.password || formData.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess("Registration successful! Redirecting to sign in...");
        setTimeout(() => {
          navigate("/login", { state: { message: "Registration successful! Please sign in with your credentials." } });
        }, 1500);
      } else {
        setError(data.message || "Registration failed. Email might already be in use.");
      }
    } catch (err) {
      console.error(err);
      setError("Error connecting to registration server. Please try again.");
    }
  };

  return (
    <div className="centered-form-container">
      <div className="auth-form">
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Shop<span style={{ color: 'var(--secondary-color)' }}>EZ</span></h1>
        </div>
        <h2>Create Account</h2>

        {error && (
          <div style={{
            background: '#fdf2f2',
            color: '#b12704',
            padding: '0.8rem',
            border: '1px solid #f5c6cb',
            borderRadius: '4px',
            marginBottom: '1rem',
            fontSize: '0.9rem',
            fontWeight: 500
          }}>
            ⚠️ {error}
          </div>
        )}

        {success && (
          <div style={{
            background: '#ebf6f0',
            color: '#067d62',
            padding: '0.8rem',
            border: '1px solid #c3e6cb',
            borderRadius: '4px',
            marginBottom: '1rem',
            fontSize: '0.9rem',
            fontWeight: 500
          }}>
            ✅ {success}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Your name</label>
            <input 
              type="text" 
              name="username" 
              className="form-input" 
              placeholder="First and last name"
              value={formData.username} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Email address</label>
            <input 
              type="email" 
              name="email" 
              className="form-input" 
              value={formData.email} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              name="password" 
              className="form-input" 
              placeholder="At least 6 characters"
              value={formData.password} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <input 
              type="password" 
              name="confirmPassword" 
              className="form-input" 
              value={formData.confirmPassword} 
              onChange={handleChange} 
              required 
            />
          </div>
          <button type="submit" className="btn-primary">Create your ShopEZ account</button>
        </form>

        <p style={{ marginTop: '1.5rem', fontSize: '0.85rem', color: '#111' }}>
          By creating an account, you agree to ShopEZ's Conditions of Use and Privacy Notice.
        </p>

        <hr style={{ margin: '1.5rem 0', border: 'none', borderTop: '1px solid var(--border-color)' }} />
        
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginBottom: '0.5rem' }}>Already have an account?</p>
          <Link to="/login">
            <button className="btn-secondary" style={{ width: '100%', background: '#e7e9ec', color: '#111', border: '1px solid #adb1b8' }}>
              Sign in
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
