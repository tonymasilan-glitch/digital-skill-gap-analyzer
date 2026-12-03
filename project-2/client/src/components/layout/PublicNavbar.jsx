import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function PublicNavbar() {
  const { user } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top py-3" style={{ borderColor: '#E4DFEC' }}>
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/" style={{ color: '#241E2B' }}>
          <span
            className="text-white rounded-3 d-inline-flex align-items-center justify-content-center"
            style={{ width: 36, height: 36, backgroundColor: '#6D597A' }}
          >
            <i className="bi bi-graph-up-arrow"></i>
          </span>
          <span>Digital Skill Gap Analyzer</span>
        </Link>
        <div className="d-flex align-items-center gap-2">
          <span
            className="badge d-none d-md-inline-flex align-items-center gap-1 me-2 px-3 py-2"
            style={{ backgroundColor: '#EEF4FA', color: '#4A78A3', border: '1px solid #C8DDF0' }}
          >
            <i className="bi bi-hdd-fill"></i> Offline-Ready
          </span>
          {user ? (
            <Link to="/dashboard" className="btn btn-primary">
              Go to Dashboard <i className="bi bi-arrow-right ms-1"></i>
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline-primary">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
