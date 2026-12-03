import React, { useState, useEffect } from 'react';
import AppLayout from '../components/layout/AppLayout';
import { useAuth } from '../context/AuthContext';
import { useFetch } from '../hooks/useFetch';
import { fetchAllCareers } from '../services/careerService';
import { updateStudentProfile } from '../services/authService';

export default function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const { data: careers } = useFetch(fetchAllCareers, []);

  const [form, setForm] = useState({
    full_name: '',
    college_name: '',
    degree: '',
    graduation_year: '',
    selected_career_id: 1,
    bio: ''
  });
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        full_name: user.full_name || '',
        college_name: user.college_name || '',
        degree: user.degree || '',
        graduation_year: user.graduation_year || '',
        selected_career_id: user.selected_career_id || 1,
        bio: user.bio || ''
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg({ type: '', text: '' });
    try {
      await updateStudentProfile(form);
      await refreshUser();
      setStatusMsg({ type: 'success', text: 'Profile updated successfully.' });
    } catch (err) {
      setStatusMsg({ type: 'danger', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppLayout>
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card-clean p-4">
            <h4 className="fw-bold mb-1">Student Profile</h4>
            <p className="text-muted small mb-4">Manage your academic details and preferred career path.</p>

            {statusMsg.text && (
              <div className={`alert alert-${statusMsg.type} py-2 small`}>{statusMsg.text}</div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Full Name</label>
                  <input
                    type="text"
                    name="full_name"
                    className="form-control"
                    required
                    value={form.full_name}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Email (Read-Only)</label>
                  <input type="email" className="form-control bg-light" value={user?.email || ''} disabled />
                </div>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">College / Institution</label>
                  <input
                    type="text"
                    name="college_name"
                    className="form-control"
                    value={form.college_name}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-3">
                  <label className="form-label small fw-semibold">Degree</label>
                  <input
                    type="text"
                    name="degree"
                    className="form-control"
                    value={form.degree}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-3">
                  <label className="form-label small fw-semibold">Graduation Year</label>
                  <input
                    type="number"
                    name="graduation_year"
                    className="form-control"
                    value={form.graduation_year}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold">Preferred Career Path</label>
                <select
                  name="selected_career_id"
                  className="form-select"
                  value={form.selected_career_id}
                  onChange={handleChange}
                >
                  {(careers || []).map((c) => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
                <div className="form-text">
                  Switching careers preserves all your previous assessment scores.
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label small fw-semibold">Career Objective / Bio</label>
                <textarea
                  name="bio"
                  rows={3}
                  className="form-control"
                  value={form.bio}
                  onChange={handleChange}
                  placeholder="Briefly describe your technical interests and target roles..."
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : 'Save Profile Changes'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
