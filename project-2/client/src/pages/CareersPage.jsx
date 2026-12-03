import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { fetchAllCareers } from '../services/careerService';

export default function CareersPage() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchAllCareers()
      .then((list) => setCareers(Array.isArray(list) ? list : []))
      .finally(() => setLoading(false));
  }, []);

  const handleSelectCareer = async (career) => {
    try {
      setSavingId(career.id);
      setMessage('');
      await updateProfile({
        selected_career_id: career.id,
        selected_career_title: career.title
      });
      setMessage(`Target career switched to "${career.title}".`);
    } finally {
      setSavingId(null);
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center" style={{ color: '#241E2B' }}>
        <div className="spinner-border mb-3" style={{ color: '#6D597A' }} />
        <p>Loading Career Paths...</p>
      </div>
    );
  }

  return (
    <div className="container py-4" style={{ maxWidth: '1040px', color: '#241E2B' }}>
      <div className="mb-4">
        <h2 className="fw-bold mb-1">Explore Career Paths</h2>
        <p className="text-muted mb-0">
          Select or switch your target industry role at any time. Your skill benchmarks, assessments, and roadmap will update automatically.
        </p>
      </div>

      {message && (
        <div className="alert d-flex justify-content-between align-items-center" style={{ backgroundColor: '#F3EFF7', borderColor: '#6D597A', color: '#241E2B' }}>
          <span>{message}</span>
          <button
            type="button"
            className="btn btn-sm text-white"
            style={{ backgroundColor: '#6D597A' }}
            onClick={() => navigate('/assessment')}
          >
            Take Assessment Now
          </button>
        </div>
      )}

      <div className="row g-4">
        {careers.map((career) => {
          const isCurrent = Number(user?.selected_career_id) === Number(career.id);
          return (
            <div key={career.id} className="col-md-6">
              <div
                className="card h-100 p-4 shadow-sm"
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '14px',
                  border: isCurrent ? '2px solid #6D597A' : '1px solid #E5E0EC'
                }}
              >
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <h4 className="fw-bold mb-0">{career.title}</h4>
                  {isCurrent ? (
                    <span className="badge rounded-pill px-3 py-2 text-white" style={{ backgroundColor: '#6D597A' }}>
                      Active Target
                    </span>
                  ) : (
                    <span className="badge rounded-pill px-3 py-2" style={{ backgroundColor: '#F7F6FA', color: '#6B9AC4' }}>
                      {career.demand_level} Demand
                    </span>
                  )}
                </div>

                <p className="text-muted small mb-3">{career.description}</p>
                <div className="small fw-semibold mb-3" style={{ color: '#6D597A' }}>
                  Compensation Range: {career.avg_salary}
                </div>

                <div className="mb-4">
                  <div className="small fw-semibold mb-2">Required Core Skills:</div>
                  <div className="d-flex flex-wrap gap-2">
                    {(career.skills || []).map((s) => (
                      <span
                        key={s.id}
                        className="badge fw-normal px-2 py-1"
                        style={{ backgroundColor: '#F7F6FA', color: '#241E2B', border: '1px solid #E2DCE9' }}
                      >
                        {s.name} ({s.required_level}%)
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-auto">
                  <button
                    type="button"
                    className="btn w-100 fw-semibold"
                    disabled={isCurrent || savingId === career.id}
                    onClick={() => handleSelectCareer(career)}
                    style={{
                      backgroundColor: isCurrent ? '#E5E0EC' : '#6D597A',
                      color: isCurrent ? '#241E2B' : '#FFFFFF',
                      borderRadius: '10px'
                    }}
                  >
                    {isCurrent ? 'Currently Selected Career' : savingId === career.id ? 'Switching...' : 'Set as Target Career'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}