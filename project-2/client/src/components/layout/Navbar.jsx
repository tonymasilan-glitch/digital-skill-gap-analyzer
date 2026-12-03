import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar({ onToggleSidebar }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="top-navbar bg-white border-bottom px-4 py-3 d-flex align-items-center justify-content-between sticky-top">
      <div className="d-flex align-items-center gap-3">
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm d-lg-none"
          onClick={onToggleSidebar}
        >
          <i className="bi bi-list fs-5"></i>
        </button>
        <div>
          <span className="text-muted small d-none d-sm-inline">Target Career: </span>
          <Link to="/careers" className="fw-semibold text-decoration-none text-primary-blue">
            {user?.selected_career_title || 'Select Career'}
          </Link>
        </div>
      </div>

      <div className="d-flex align-items-center gap-3">
        <span className="badge bg-light text-dark border d-none d-md-inline-flex align-items-center gap-1">
          <i className="bi bi-database-check text-success"></i> Local SQLite
        </span>
        <div className="text-end d-none sm-block">
          <div className="fw-semibold small">{user?.full_name}</div>
        </div>
        <button type="button" className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
          <i className="bi bi-box-arrow-right me-1"></i> Logout
        </button>
      </div>
    </header>
  );
}
