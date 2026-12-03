import React from 'react';
import { Link } from 'react-router-dom';

export default function ReadinessCard({ career, readiness }) {
  if (!readiness) return null;

  return (
    <div className="card-clean p-4 h-100">
      <div className="d-flex justify-content-between align-items-start mb-2">
        <div>
          <span className="text-muted small text-uppercase fw-semibold">Career Readiness Score</span>
          <h4 className="fw-bold mb-0 mt-1">{career?.title}</h4>
        </div>
        {readiness.is_provisional && (
          <span className="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle">
            Provisional Score
          </span>
        )}
      </div>

      <div className="my-3 d-flex align-items-baseline gap-3">
        <span className="display-5 fw-bold text-primary-blue">{readiness.readiness_score}%</span>
        <span className="text-muted small">
          Assessment Coverage: <strong>{readiness.coverage_percentage}%</strong> ({readiness.assessed_count}/{readiness.total_skills} skills)
        </span>
      </div>

      <div className="progress mb-3" style={{ height: 10 }}>
        <div
          className="progress-bar bg-primary"
          role="progressbar"
          style={{ width: `${readiness.readiness_score}%` }}
        ></div>
      </div>

      {readiness.is_provisional ? (
        <p className="small text-muted mb-3">
          <i className="bi bi-info-circle me-1 text-primary"></i>
          Score is calculated across your <strong>{readiness.assessed_count} assessed skill(s)</strong>. Assess the remaining {readiness.unassessed_count} skill(s) for a complete readiness score.
        </p>
      ) : (
        <p className="small text-success mb-3">
          <i className="bi bi-check-circle-fill me-1"></i>
          All required career skills have been evaluated.
        </p>
      )}

      <div className="d-flex gap-2">
        <Link to="/assessment" className="btn btn-primary btn-sm">
          <i className="bi bi-play-fill me-1"></i> Take Assessment
        </Link>
        <Link to="/skill-gap" className="btn btn-outline-secondary btn-sm">
          View Skill Breakdown
        </Link>
      </div>
    </div>
  );
}
