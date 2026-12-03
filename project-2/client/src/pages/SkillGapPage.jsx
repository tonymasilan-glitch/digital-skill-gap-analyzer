import React from 'react';
import { Link } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorAlert from '../components/common/ErrorAlert';
import StatusBadge from '../components/common/StatusBadge';
import SkillBarChart from '../components/charts/SkillBarChart';
import { useAuth } from '../context/AuthContext';
import { useFetch } from '../hooks/useFetch';
import { fetchSkillGapAnalysis } from '../services/skillGapService';
import { formatPercent } from '../utils/formatters';

export default function SkillGapPage() {
  const { user } = useAuth();
  const { data, loading, error, refetch } = useFetch(
    () => fetchSkillGapAnalysis(user?.selected_career_id),
    [user?.selected_career_id]
  );

  return (
    <AppLayout>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div>
          <h3 className="fw-bold mb-1">Skill Gap Analysis</h3>
          <p className="text-muted small mb-0">
            Comparing your evaluated skill proficiency against <strong>{data?.career?.title}</strong> industry benchmarks.
          </p>
        </div>
        <div className="d-flex gap-2">
          <Link to="/assessment" className="btn btn-outline-primary">
            Assess Missing Skills
          </Link>
          <Link to="/roadmap" className="btn btn-primary">
            Generate Roadmap
          </Link>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <ErrorAlert message={error} onRetry={refetch} />
      ) : (
        <>
          <div className="card-clean p-4 mb-4">
            <h5 className="fw-bold mb-3">Proficiency Comparison Chart</h5>
            <SkillBarChart skills={data.skills} />
          </div>

          <div className="card-clean p-4">
            <h5 className="fw-bold mb-3">Detailed Skill Gap Matrix</h5>
            <div className="table-responsive">
              <table className="table align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Skill</th>
                    <th>Weight</th>
                    <th>Current Proficiency</th>
                    <th>Required</th>
                    <th>Skill Gap</th>
                    <th>Status</th>
                    <th>Priority Score</th>
                  </tr>
                </thead>
                <tbody>
                  {data.skills.map((s) => (
                    <tr key={s.skill_id}>
                      <td>
                        <div className="fw-semibold">{s.skill_name}</div>
                        <small className="text-muted">{s.category}</small>
                      </td>
                      <td>{s.importance_weight}/10</td>
                      <td className="fw-semibold">{formatPercent(s.current_proficiency)}</td>
                      <td>{s.required_proficiency}%</td>
                      <td>
                        {s.skill_gap === null ? (
                          <span className="text-muted small">Pending Assessment</span>
                        ) : (
                          <span className={s.skill_gap > 0 ? 'text-danger fw-bold' : 'text-success fw-bold'}>
                            {s.skill_gap}%
                          </span>
                        )}
                      </td>
                      <td><StatusBadge status={s.status} /></td>
                      <td><strong>{s.priority_score}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </AppLayout>
  );
}
