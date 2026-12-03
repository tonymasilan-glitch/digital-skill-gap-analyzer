import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PublicNavbar from '../components/layout/PublicNavbar';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login({ email, password });
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex flex-column">
      <PublicNavbar />
      <div className="container py-5 my-auto">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card-clean p-4 p-md-5">
              <h3 className="fw-bold mb-1">Welcome Back</h3>
              <p className="text-muted small mb-4">Sign in to access your offline skill dashboard and roadmap.</p>

              {error && <div className="alert alert-danger py-2 small">{error}</div>}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label small fw-semibold">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-primary w-100 py-2" disabled={submitting}>
                  {submitting ? 'Signing In...' : 'Login'}
                </button>
              </form>

              <div className="text-center mt-4 small text-muted">
                New student? <Link to="/register">Create an account</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
