import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { fetchProgressOverview } from '../services/skillGapService';
import { fetchAssessmentHistory } from '../services/assessmentService';

export default function ProgressPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [progress, setProgress] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchProgressOverview(), fetchAssessmentHistory()])
      .then(([progData, histList]) => {
        setProgress(progData);
        setHistory(Array.isArray(histList) ? histList : []);
      })
      .finally(() => setLoading(false));
  }, [user?.selected_career_id]);

  if (loading) {
    return (
      <div className="container py-5 text-center" style={{ color: '#241E2B' }}>
        <div className="spinner-border mb-3" style={{ color: '#6D597A' }} />
        <p>Loading Progress & Assessment History...</p>
      </div>
    );
  }

  const chronological = [...history].reverse();

  return (
    <div className="container py-4" style={{ maxWidth: '1040px', color: '#241E2B' }}>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">Progress Tracking & Assessment History</h2>
          <p className="text-muted mb-0">
            Monitor career readiness improvements across repeated assessments. Previous attempts are preserved.
          </p>
        </div>
        <button
          type="button"
          className="btn text-white px-4 fw-semibold"
          style={{ backgroundColor: '#6D597A', borderRadius: '10px' }}
          onClick={() => navigate('/assessment')}
        >
          Retake Assessment
        </button>
      </div>

      <div className="card border-0 shadow-sm p-4 mb-4" style={{ backgroundColor: '#FFFFFF', borderRadius: '14px' }}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold mb-0">Career Readiness Progression Over Time</h5>
          <span className="badge rounded-pill px-3 py-2" style={{ backgroundColor: '#F3EFF7', color: '#6D597A' }}>
            Current Readiness: {progress?.readiness_score ?? 0}%
          </span>
        </div>

        {chronological.length === 0 ? (
          <div className="text-center py-4 text-muted">
            Complete at least one assessment to visualize your career readiness progression.
          </div>
        ) : (
          <div className="d-grid gap-3 pt-2">
            {chronological.map((item, idx) => (
              <div key={item.id}>
                <div className="d-flex justify-content-between small mb-1">
                  <span className="fw-semibold">
                    Attempt #{idx + 1} · {item.career_title} ({new Date(item.submitted_at).toLocaleDateString()})
                  </span>
                  <span className="fw-bold" style={{ color: '#6D597A' }}>{item.overall_score}%</span>
                </div>
                <div className="progress" style={{ height: '12px', backgroundColor: '#F7F6FA' }}>
                  <div
                    className="progress-bar"
                    style={{
                      width: `${Math.max(4, item.overall_score)}%`,
                      backgroundColor: idx === chronological.length - 1 ? '#6D597A' : '#6B9AC4'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card border-0 shadow-sm p-4" style={{ backgroundColor: '#FFFFFF', borderRadius: '14px' }}>
        <h5 className="fw-bold mb-3">Complete Assessment Attempt History</h5>
        {history.length === 0 ? (
          <p className="text-muted mb-0">No completed attempts yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead style={{ backgroundColor: '#F7F6FA' }}>
                <tr>
                  <th>Attempt ID</th>
                  <th>Career Path</th>
                  <th>Skills Evaluated</th>
                  <th>Marks Obtained</th>
                  <th>Score %</th>
                  <th>Completed Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {history.map((item) => {
                  const skillsCount = item.skills_evaluated || Object.keys(item.skill_scores || {}).length || 0;
                  return (
                    <tr key={item.id}>
                      <td className="fw-semibold">#{item.id}</td>
                      <td>{item.career_title}</td>
                      <td>{skillsCount} Skills</td>
                      <td>
                        {item.correct_answers ?? 0} / {item.total_questions ?? 0}
                      </td>
                      <td>
                        <span className="badge rounded-pill px-3 py-1" style={{ backgroundColor: '#F3EFF7', color: '#6D597A' }}>
                          {item.overall_score ?? 0}%
                        </span>
                      </td>
                      <td>{item.submitted_at ? new Date(item.submitted_at).toLocaleDateString() : 'Today'}</td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-secondary"
                          onClick={() => navigate(`/assessment/results/${item.id}`)}
                        >
                          View Result
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}