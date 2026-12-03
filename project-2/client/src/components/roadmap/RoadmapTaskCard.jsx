import React from 'react';
import StatusBadge from '../common/StatusBadge';
import { formatDate } from '../../utils/formatters';

export default function RoadmapTaskCard({ task, onUpdateProgress, updating }) {
  return (
    <div className="card-clean p-4 mb-3">
      <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
        <div>
          <span className="badge bg-primary-subtle text-primary me-2">Step #{task.priority_order}</span>
          <span className="badge bg-light text-dark border">{task.skill_category}</span>
          <h5 className="fw-bold mt-2 mb-1">{task.skill_name}</h5>
        </div>
        <StatusBadge status={task.status} />
      </div>

      <p className="text-muted small mb-3">{task.learning_objectives}</p>

      {task.resource_title && (
        <div className="bg-light rounded-3 p-3 mb-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
          <div>
            <div className="small text-muted">Recommended Resource ({task.resource_type})</div>
            <div className="fw-semibold">{task.resource_title}</div>
          </div>
          {task.resource_url && (
            <a
              href={task.resource_url}
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm btn-outline-primary"
            >
              Open Reference <i className="bi bi-box-arrow-up-right ms-1"></i>
            </a>
          )}
        </div>
      )}

      <div className="row g-2 align-items-center small text-muted mb-3">
        <div className="col-sm-4">
          <i className="bi bi-clock me-1"></i> Est. Duration: <strong>{task.estimated_hours} hrs</strong>
        </div>
        <div className="col-sm-4">
          <i className="bi bi-calendar-event me-1"></i> Start: <strong>{formatDate(task.start_date)}</strong>
        </div>
        <div className="col-sm-4">
          <i className="bi bi-flag me-1"></i> Target: <strong>{formatDate(task.target_date)}</strong>
        </div>
      </div>

      <div className="mb-3">
        <div className="d-flex justify-content-between small mb-1">
          <span>Task Completion</span>
          <strong>{task.completion_percentage}%</strong>
        </div>
        <div className="progress" style={{ height: 8 }}>
          <div
            className={`progress-bar ${task.status === 'completed' ? 'bg-success' : 'bg-primary'}`}
            style={{ width: `${task.completion_percentage}%` }}
          ></div>
        </div>
      </div>

      <div className="d-flex flex-wrap gap-2">
        {task.status === 'pending' && (
          <button
            type="button"
            disabled={updating}
            className="btn btn-sm btn-outline-primary"
            onClick={() => onUpdateProgress(task.id, { status: 'in_progress', completion_percentage: 25 })}
          >
            <i className="bi bi-play-circle me-1"></i> Start Learning
          </button>
        )}
        {task.status !== 'completed' && (
          <>
            <button
              type="button"
              disabled={updating}
              className="btn btn-sm btn-outline-secondary"
              onClick={() =>
                onUpdateProgress(task.id, {
                  status: 'in_progress',
                  completion_percentage: Math.min(90, task.completion_percentage + 25)
                })
              }
            >
              +25% Progress
            </button>
            <button
              type="button"
              disabled={updating}
              className="btn btn-sm btn-success"
              onClick={() => onUpdateProgress(task.id, { status: 'completed', completion_percentage: 100 })}
            >
              <i className="bi bi-check2-circle me-1"></i> Mark Completed
            </button>
          </>
        )}
        {task.status === 'completed' && (
          <button
            type="button"
            disabled={updating}
            className="btn btn-sm btn-outline-secondary"
            onClick={() => onUpdateProgress(task.id, { status: 'in_progress', completion_percentage: 50 })}
          >
            Reopen Task
          </button>
        )}
      </div>
    </div>
  );
}
