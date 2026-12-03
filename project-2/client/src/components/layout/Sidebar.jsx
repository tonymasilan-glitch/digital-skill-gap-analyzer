import React from 'react';
import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/dashboard', icon: 'bi-speedometer2', label: 'Dashboard' },
  { to: '/careers', icon: 'bi-briefcase', label: 'Career Paths' },
  { to: '/assessment', icon: 'bi-ui-checks-grid', label: 'Skill Assessment' },
  { to: '/skill-gap', icon: 'bi-bar-chart-steps', label: 'Skill Gap Analysis' },
  { to: '/resources', icon: 'bi-book', label: 'Learning Resources' },
  { to: '/roadmap', icon: 'bi-signpost-split', label: 'Learning Roadmap' },
  { to: '/progress', icon: 'bi-graph-up', label: 'Progress Tracking' },
  { to: '/report', icon: 'bi-file-earmark-pdf', label: 'PDF Report' },
  { to: '/profile', icon: 'bi-person-circle', label: 'Student Profile' }
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <aside className={`sidebar-wrapper p-3 ${isOpen ? 'open' : ''}`}>
      <div className="d-flex align-items-center justify-content-between mb-4 px-2 pt-1">
        <div className="d-flex align-items-center gap-2">
          <span
            className="rounded-3 d-inline-flex align-items-center justify-content-center text-white"
            style={{ width: 36, height: 36, backgroundColor: '#6D597A' }}
          >
            <i className="bi bi-graph-up-arrow"></i>
          </span>
          <div>
            <div className="fw-bold lh-1" style={{ fontSize: '0.98rem', color: '#241E2B' }}>Skill Gap</div>
            <small style={{ fontSize: '0.75rem', color: '#6B9AC4', fontWeight: 600 }}>Analyzer V1.0</small>
          </div>
        </div>
        <button type="button" className="btn btn-sm btn-light d-lg-none" onClick={onClose}>
          <i className="bi bi-x-lg"></i>
        </button>
      </div>

      <div
        className="text-uppercase fw-semibold px-2 mb-2"
        style={{ fontSize: '0.72rem', letterSpacing: '0.06em', color: '#8A8096' }}
      >
        Student Workspace
      </div>

      <nav>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onClose}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <i className={`bi ${item.icon}`}></i>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
