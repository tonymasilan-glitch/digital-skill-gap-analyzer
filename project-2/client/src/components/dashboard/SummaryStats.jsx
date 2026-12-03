import React from 'react';

export default function SummaryStats({ readiness }) {
  if (!readiness) return null;

  const stats = [
    {
      label: 'Skills Assessed',
      value: `${readiness.assessed_count} / ${readiness.total_skills}`,
      icon: 'bi-check2-square',
      color: 'text-primary',
      bg: 'bg-primary-subtle'
    },
    {
      label: 'Requirement Met',
      value: readiness.met_count,
      icon: 'bi-award',
      color: 'text-success',
      bg: 'bg-success-subtle'
    },
    {
      label: 'Needs Improvement',
      value: readiness.improvement_count,
      icon: 'bi-exclamation-circle',
      color: 'text-warning-emphasis',
      bg: 'bg-warning-subtle'
    },
    {
      label: 'Major Skill Gaps',
      value: readiness.major_gap_count,
      icon: 'bi-x-octagon',
      color: 'text-danger',
      bg: 'bg-danger-subtle'
    }
  ];

  return (
    <div className="row g-3">
      {stats.map((item) => (
        <div className="col-6 col-xl-3" key={item.label}>
          <div className="card-clean p-3 d-flex align-items-center gap-3">
            <div className={`rounded-3 d-flex align-items-center justify-content-center ${item.bg} ${item.color}`} style={{ width: 46, height: 46 }}>
              <i className={`bi ${item.icon} fs-5`}></i>
            </div>
            <div>
              <div className="text-muted small">{item.label}</div>
              <div className="fs-4 fw-bold">{item.value}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
