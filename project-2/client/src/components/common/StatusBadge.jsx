import React from 'react';

export default function StatusBadge({ status }) {
  const map = {
    'Requirement Met': 'bg-success-subtle text-success border border-success-subtle',
    'Needs Improvement': 'bg-warning-subtle text-warning-emphasis border border-warning-subtle',
    'Major Skill Gap': 'bg-danger-subtle text-danger border border-danger-subtle',
    'Not Assessed': 'bg-secondary-subtle text-secondary border border-secondary-subtle',
    completed: 'bg-success-subtle text-success',
    in_progress: 'bg-primary-subtle text-primary',
    pending: 'bg-secondary-subtle text-secondary'
  };

  const labelMap = {
    completed: 'Completed',
    in_progress: 'In Progress',
    pending: 'Pending'
  };

  const cls = map[status] || 'bg-light text-dark';
  return <span className={`badge rounded-pill px-3 py-1 fw-medium ${cls}`}>{labelMap[status] || status}</span>;
}
