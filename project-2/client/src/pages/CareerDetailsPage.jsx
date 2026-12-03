import React from 'react';
import { useParams, Link } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorAlert from '../components/common/ErrorAlert';
import { useFetch } from '../hooks/useFetch';
import { fetchCareerDetails } from '../services/careerService';

export default function CareerDetailsPage() {
  const { id } = useParams();
  const { data, loading, error } = useFetch(() => fetchCareerDetails(id), [id]);

  return (
    <AppLayout>
      <div className="mb-3">
        <Link to="/careers" className="btn btn-sm btn-outline-secondary">
          <i className="bi bi-arrow-left me-1"></i> Back to Careers
        </Link>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <ErrorAlert message={error} />
      ) : (
        <>
          <div className="card-clean p-4 mb-4">
            <h3 className="fw-bold">{data.career.title}</h3>
            <p className="text-muted mb-0">{data.career.description}</p>
          </div>

          <div className="card-clean p-4">
            <h5 className="fw-bold mb-3">Required Technical Skills & Benchmarks</h5>
            <div className="table-responsive">
              <table className="table align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Skill Name</th>
                    <th>Category</th>
                    <th>Required Proficiency</th>
                    <th>Importance Weight</th>
                    <th>Prerequisite</th>
                  </tr>
                </thead>
                <tbody>
                  {data.skills.map((s) => (
                    <tr key={s.id}>
                      <td>
                        <div className="fw-semibold">{s.skill_name}</div>
                        <small className="text-muted">{s.description}</small>
                      </td>
                      <td><span className="badge bg-light text-dark border">{s.category}</span></td>
                      <td><strong>{s.required_proficiency}%</strong></td>
                      <td>{s.importance_weight} / 10</td>
                      <td>
                        {s.prerequisite_skill_name ? (
                          <span className="badge bg-warning-subtle text-warning-emphasis">{s.prerequisite_skill_name}</span>
                        ) : (
                          <span className="text-muted small">None</span>
                        )}
                      </td>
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
