import React from 'react';
import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/formatters';

export default function RecentAssessments({ history = [] }) {
  return (
    <div className="card-clean p-4 h-100">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="fw-bold mb-0">Recent Assessments</h5>
        <Link to="/progress" className="small text-decoration-none">View All</Link>
      </div>

      {history.length === 0 ? (
        <div className="text-center text-muted py-4">
          <p className="mb-2">No assessments completed yet.</p>
          <Link to="/assessment" className="btn btn-sm btn-outline-primary">Start First Assessment</Link>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Career Track</th>
                <th>Score</th>
                <th>Date</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {history.slice(0, 5).map((item) => {
                const pct = item.total_marks > 0 ? Math.round((item.obtained_marks / item.total_marks) * 100) : 0;
                return (
                  <tr key={item.id}>
                    <td className="fw-medium">{item.career_title}</td>
                    <td>
                      <span className="badge bg-primary-subtle text-primary">{pct}%</span>
                    </td>
                    <td className="text-muted small">{formatDate(item.completed_at)}</td>
                    <td className="text-end">
                      <Link to={`/assessment/results/${item.id}`} className="btn btn-sm btn-light">
                        Review
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
