import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { fetchActiveRoadmap, updateRoadmapTaskProgress } from '../services/roadmapService';

export default function RoadmapPage() {
  const { user } = useAuth();
  const [roadmapData, setRoadmapData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const loadRoadmap = async () => {
    try {
      setLoading(true);
      const data = await fetchActiveRoadmap();
      setRoadmapData(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRoadmap();
  }, [user?.selected_career_id]);

  const handleProgressUpdate = async (step, payload) => {
    try {
      setUpdatingId(step.id);
      await updateRoadmapTaskProgress(step.id, payload);
      await loadRoadmap();
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading && !roadmapData) {
    return (
      <div className="container py-5 text-center" style={{ color: '#241E2B' }}>
        <div className="spinner-border mb-3" style={{ color: '#6D597A' }} />
        <p>Building Personalized Learning Roadmap...</p>
      </div>
    );
  }

  const steps = roadmapData?.steps || roadmapData?.roadmap || [];
  const summary = roadmapData?.summary || {};
  const careerTitle = roadmapData?.career?.title || user?.selected_career_title || 'Target Career';

  return (
    <div className="container py-4" style={{ maxWidth: '980px', color: '#241E2B' }}>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">Personalized Learning Roadmap</h2>
          <p className="text-muted mb-0">
            Target Role: <strong>{careerTitle}</strong> · Prioritized study plan with curated resources for each skill gap.
          </p>
        </div>
        <div className="d-flex gap-3">
          <div className="px-3 py-2 rounded-3 text-center" style={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E0EC' }}>
            <div className="small text-muted">Roadmap Progress</div>
            <div className="fw-bold fs-5" style={{ color: '#6D597A' }}>
              {summary.completion_percentage ?? 0}% ({summary.completed_tasks ?? 0}/{summary.total_tasks ?? steps.length})
            </div>
          </div>
          <div className="px-3 py-2 rounded-3 text-center" style={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E0EC' }}>
            <div className="small text-muted">Total Study Time</div>
            <div className="fw-bold fs-5" style={{ color: '#6B9AC4' }}>
              {summary.estimated_total_hours ?? 0} hrs
            </div>
          </div>
        </div>
      </div>

      <div className="d-grid gap-4">
        {steps.map((step) => {
          const pct = step.progress_percentage ?? (step.completed ? 100 : 0);
          const isCompleted = pct >= 100 || step.completed;
          const resources = Array.isArray(step.resources) && step.resources.length > 0
            ? step.resources
            : [{
                id: step.id,
                title: step.resource_title,
                provider: step.resource_provider || 'Official Docs',
                type: step.resource_type || 'Study Guide',
                url: step.resource_url
              }];

          return (
            <div
              key={step.id}
              className="card border-0 shadow-sm p-4"
              style={{ backgroundColor: '#FFFFFF', borderRadius: '14px' }}
            >
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span
                  className="badge rounded-pill px-3 py-1"
                  style={{ backgroundColor: '#F3EFF7', color: '#6D597A' }}
                >
                  Step #{step.step_number} · {step.priority}
                </span>
                <span
                  className="badge rounded-pill px-3 py-1"
                  style={{
                    backgroundColor: isCompleted ? '#E6F4EA' : pct > 0 ? '#EBF3FA' : '#F7F6FA',
                    color: isCompleted ? '#1E7E34' : pct > 0 ? '#2B6CB0' : '#6C757D'
                  }}
                >
                  {isCompleted ? 'Completed' : pct > 0 ? 'In Progress' : 'Pending'}
                </span>
              </div>

              <div className="d-flex flex-wrap justify-content-between align-items-baseline gap-2 mb-3">
                <h4 className="fw-bold mb-0">{step.skill_name}</h4>
                <small className="text-muted">
                  Current: <strong>{step.current_score}%</strong> · Target: <strong>{step.target_score}%</strong>
                </small>
              </div>

              {/* Curated Resources Box for this Skill */}
              <div className="p-3 rounded-3 mb-3" style={{ backgroundColor: '#F7F6FA', border: '1px solid #EAE5F0' }}>
                <div className="small fw-semibold text-muted mb-2">
                  Recommended Study Resources ({resources.length})
                </div>
                <div className="d-grid gap-2">
                  {resources.map((res) => (
                    <div
                      key={res.id}
                      className="d-flex flex-wrap justify-content-between align-items-center gap-2 p-2 rounded-2 bg-white border"
                    >
                      <div>
                        <div className="fw-semibold small">{res.title}</div>
                        <small className="text-muted">
                          {res.provider || 'Docs'} · {res.type || 'Guide'} {res.duration ? `· ${res.duration}` : ''}
                        </small>
                      </div>
                      <a
                        href={res.url || `https://www.google.com/search?q=${encodeURIComponent(res.title)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-sm text-white px-3"
                        style={{ backgroundColor: '#6B9AC4' }}
                      >
                        Open Resource &rarr;
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              <div className="d-flex flex-wrap gap-4 small text-muted mb-3">
                <span>Est. Duration: <strong>{step.estimated_hours} hrs</strong></span>
                <span>Start: <strong>{step.start_date}</strong></span>
                <span>Target: <strong>{step.target_date}</strong></span>
              </div>

              <div className="mb-3">
                <div className="d-flex justify-content-between small mb-1">
                  <span className="fw-semibold">Task Completion</span>
                  <span className="fw-bold" style={{ color: '#6D597A' }}>{pct}%</span>
                </div>
                <div className="progress" style={{ height: '8px', backgroundColor: '#E5E0EC' }}>
                  <div
                    className="progress-bar"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: isCompleted ? '#2E7D32' : '#6D597A',
                      transition: 'width 0.25s ease'
                    }}
                  />
                </div>
              </div>

              <div className="d-flex flex-wrap gap-2">
                {isCompleted ? (
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary px-3"
                    disabled={updatingId === step.id}
                    onClick={() => handleProgressUpdate(step, { completed: false, progress_percentage: 0, status: 'pending' })}
                  >
                    Reopen Task
                  </button>
                ) : (
                  <>
                    {pct === 0 && (
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary px-3"
                        disabled={updatingId === step.id}
                        onClick={() => handleProgressUpdate(step, { status: 'in_progress', progress_percentage: 25 })}
                      >
                        Start Learning
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-primary px-3"
                      disabled={updatingId === step.id}
                      onClick={() => handleProgressUpdate(step, { progress_percentage: Math.min(100, pct + 25) })}
                    >
                      +25% Progress
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm text-white px-3 fw-semibold"
                      style={{ backgroundColor: '#2E7D32' }}
                      disabled={updatingId === step.id}
                      onClick={() => handleProgressUpdate(step, { completed: true, progress_percentage: 100, status: 'completed' })}
                    >
                      Mark Completed
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}