import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { saveAuthData } from '../api/api.js';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/auth/login', { email, password });
      const data = response.data;
      saveAuthData(data);

      // Redirect user based on their role
      if (data.role === 'SYSTEM_ADMIN') {
        navigate('/admin/dashboard');
      } else if (data.role === 'STORE_OWNER') {
        navigate('/owner/dashboard');
      } else {
        navigate('/user/dashboard');
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please check your credentials.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="text-center mb-4">
          <h3 className="fw-bold text-primary mb-1">StoreRate</h3>
          <p className="text-muted small mb-0">Sign in to your account</p>
        </div>

        {error && <div className="alert alert-danger py-2 small">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>

        <div className="text-center mt-3 small">
          New user? <Link to="/register">Create an account</Link>
        </div>

        <hr className="my-3" />
        <div className="small text-muted">
          <div className="fw-semibold mb-1">Demo Accounts (seeded on startup):</div>
          <div>Admin: <code>admin@storerating.com</code> / <code>Admin@123</code></div>
          <div>Owner: <code>owner1@storerating.com</code> / <code>Owner@123</code></div>
          <div>User: <code>user1@storerating.com</code> / <code>User@123</code></div>
        </div>
      </div>
    </div>
  );
}

export default Login;
