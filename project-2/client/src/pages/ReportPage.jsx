import React, { useState, useEffect } from 'react';
import { fetchSkillGapReport } from '../services/skillGapService';

export default function ReportPage() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSkillGapReport()
      .then((data) => setReport(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="container py-5 text-center" style={{ color: '#241E2B' }}>
        <div className="spinner-border mb-3" style={{ color: '#6D597A' }} />
        <p>Generating Competency & Skill Gap Report...</p>
      </div>
    );
  }

  const student = report?.student || {};
  const career = report?.career || {};
  const skills = report?.skills || [];
  const roadmap = report?.roadmap || [];

  return (
    <div className="container py-4" style={{ maxWidth: '960px', color: '#241E2B' }}>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 d-print-none">
        <div>
          <h2 className="fw-bold mb-1">Academic Skill Gap & Readiness Report</h2>
          <p className="text-muted mb-0">Exportable competency evaluation summary for portfolio or placement review.</p>
        </div>
        <button
          type="button"
          className="btn text-white px-4 fw-semibold"
          style={{ backgroundColor: '#6D597A', borderRadius: '10px' }}
          onClick={() => window.print()}
        >
          Print / Save as PDF
        </button>
      </div>

      <div className="card border-0 shadow-sm p-4 mb-4" style={{ backgroundColor: '#FFFFFF', borderRadius: '14px' }}>
        <div className="border-bottom pb-3 mb-3 d-flex justify-content-between align-items-start flex-wrap gap-2">
          <div>
            <h4 className="fw-bold mb-1">{student.full_name || 'Student Candidate'}</h4>
            <div className="text-muted small">
              {student.degree || 'BCA'} · {student.college_name || "St. Joseph's College"} · Class of {student.graduation_year || 2027}
            </div>
            <div className="text-muted small">{student.email}</div>
          </div>
          <div className="text-end">
            <div className="small text-muted">Target Career Path</div>
            <div className="fw-bold fs-5" style={{ color: '#6D597A' }}>{career.title || 'Full Stack Developer'}</div>
            <div className="small text-muted">Generated: {new Date().toLocaleDateString()}</div>
          </div>
        </div>

        <div className="row g-3 text-center mb-4">
          <div className="col-md-4">
            <div className="p-3 rounded-3" style={{ backgroundColor: '#F7F6FA' }}>
              <div className="small text-muted">Overall Career Readiness</div>
              <div className="fs-3 fw-bold" style={{ color: '#6D597A' }}>{report?.readiness_score ?? 0}%</div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-3 rounded-3" style={{ backgroundColor: '#F7F6FA' }}>
              <div className="small text-muted">Skills Evaluated</div>
              <div className="fs-3 fw-bold" style={{ color: '#241E2B' }}>{skills.length}</div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="p-3 rounded-3" style={{ backgroundColor: '#F7F6FA' }}>
              <div className="small text-muted">Roadmap Tasks Completed</div>
              <div className="fs-3 fw-bold" style={{ color: '#6B9AC4' }}>
                {report?.summary?.completed_tasks ?? 0} / {report?.summary?.total_tasks ?? roadmap.length}
              </div>
            </div>
          </div>
        </div>

        <h5 className="fw-bold mb-3">Skill Gap Evaluation Matrix</h5>
        <div className="table-responsive mb-4">
          <table className="table align-middle">
            <thead style={{ backgroundColor: '#F7F6FA' }}>
              <tr>
                <th>Skill Domain</th>
                <th>Category</th>
                <th>Current</th>
                <th>Required</th>
                <th>Gap</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {skills.map((s) => (
                <tr key={s.skill_id}>
                  <td className="fw-semibold">{s.skill_name}</td>
                  <td>{s.category}</td>
                  <td>{s.is_assessed ? `${s.current_score}%` : 'Not Assessed'}</td>
                  <td>{s.required_level}%</td>
                  <td className="fw-semibold">{s.gap}%</td>
                  <td>
                    <span className="badge rounded-pill px-3 py-1" style={{ backgroundColor: '#F3EFF7', color: '#6D597A' }}>
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h5 className="fw-bold mb-3">Recommended Upskilling Action Plan</h5>
        <div className="d-grid gap-2">
          {roadmap.map((step) => (
            <div key={step.id} className="p-3 rounded-3 d-flex justify-content-between align-items-center" style={{ backgroundColor: '#F7F6FA' }}>
              <div>
                <div className="fw-semibold">
                  Step {step.step_number}: {step.skill_name} ({step.priority})
                </div>
                <small className="text-muted">Recommended Resource: {step.resource_title}</small>
              </div>
              <span className="badge" style={{ backgroundColor: step.completed ? '#6B9AC4' : '#6D597A', color: '#FFFFFF' }}>
                {step.completed ? 'Completed' : `${step.estimated_hours} hrs`}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}