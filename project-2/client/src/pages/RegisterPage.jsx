import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PublicNavbar from '../components/layout/PublicNavbar';
import { useAuth } from '../context/AuthContext';
import { fetchCareers } from '../services/careerService';

const DEFAULT_CAREERS = [
  { id: 1, title: 'Full Stack Developer' },
  { id: 2, title: 'Frontend Developer' },
  { id: 3, title: 'Backend Developer' },
  { id: 4, title: 'Python Developer' },
  { id: 5, title: 'Data Analyst' }
];

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [careers, setCareers] = useState(DEFAULT_CAREERS);
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    password: '',
    college_name: '',
    degree: 'BCA',
    graduation_year: 2027,
    selected_career_id: 1
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchCareers()
      .then((list) => {
        if (Array.isArray(list) && list.length > 0) {
          setCareers(list);
          setForm((prev) => ({ ...prev, selected_career_id: list[0].id }));
        }
      })
      .catch(() => {
        // Keep DEFAULT_CAREERS fallback
      });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'selected_career_id' || name === 'graduation_year' ? Number(value) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex flex-column" style={{ backgroundColor: '#F7F6FA' }}>
      <PublicNavbar />
      <div className="container my-auto py-5">
        <div className="row justify-content-center">
          <div className="col-md-7 col-lg-6">
            <div className="card-clean p-4 p-md-5">
              <h3 className="fw-bold mb-1">Student Registration</h3>
              <p className="text-muted small mb-4">
                Create your local profile to start evaluating your skills offline.
              </p>

              {error && <div className="alert alert-danger py-2 small">{error}</div>}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Full Name *</label>
                  <input
                    type="text"
                    name="full_name"
                    className="form-control"
                    placeholder="e.g., Tony Masilan Money"
                    value={form.full_name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="row g-3 mb-3">
                  <div className="col-sm-6">
                    <label className="form-label small fw-semibold">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="student@college.edu"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-sm-6">
                    <label className="form-label small fw-semibold">Password (Min 8 chars) *</label>
                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      minLength={8}
                      value={form.password}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="row g-3 mb-3">
                  <div className="col-sm-6">
                    <label className="form-label small fw-semibold">College / University</label>
                    <input
                      type="text"
                      name="college_name"
                      className="form-control"
                      placeholder="St. Joseph's College"
                      value={form.college_name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-sm-3">
                    <label className="form-label small fw-semibold">Degree</label>
                    <input
                      type="text"
                      name="degree"
                      className="form-control"
                      value={form.degree}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-sm-3">
                    <label className="form-label small fw-semibold">Grad Year</label>
                    <input
                      type="number"
                      name="graduation_year"
                      className="form-control"
                      value={form.graduation_year}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label small fw-semibold">Target Career Path</label>
                  <select
                    name="selected_career_id"
                    className="form-select"
                    value={form.selected_career_id}
                    onChange={handleChange}
                  >
                    {careers.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <button type="submit" className="btn btn-primary w-100 py-2" disabled={submitting}>
                  {submitting ? 'Creating Account...' : 'Register & Launch Dashboard'}
                </button>
              </form>

              <p className="text-center small text-muted mt-4 mb-0">
                Already registered? <Link to="/login">Sign in here</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}