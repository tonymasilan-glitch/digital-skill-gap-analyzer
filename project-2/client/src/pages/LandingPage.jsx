import React from 'react';
import { Link } from 'react-router-dom';
import PublicNavbar from '../components/layout/PublicNavbar';
import { useFetch } from '../hooks/useFetch';
import { fetchAllCareers } from '../services/careerService';

export default function LandingPage() {
  const { data: careers } = useFetch(fetchAllCareers, []);

  return (
    <div className="d-flex flex-column min-vh-100">
      <PublicNavbar />

      {/* Hero Section */}
      <section className="py-5 bg-white border-bottom">
        <div className="container py-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill mb-3">
                100% Offline-First Career Readiness Platform
              </span>
              <h1 className="display-5 fw-bold text-dark mb-3">
                Identify Your Technical Skill Gaps & Build a Data-Driven Learning Roadmap
              </h1>
              <p className="lead text-muted mb-4">
                Evaluate your real technical proficiency through scenario-based assessments, benchmark against industry career requirements, and follow a prerequisite-ordered study plan — completely offline on your local machine.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/register" className="btn btn-primary btn-lg px-4">
                  Create Student Account
                </Link>
                <Link to="/login" className="btn btn-outline-secondary btn-lg px-4">
                  Student Login
                </Link>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="card-clean p-4 bg-light">
                <h5 className="fw-bold mb-3">How It Works</h5>
                <div className="d-flex gap-3 mb-3">
                  <span className="badge bg-primary rounded-circle d-flex align-items-center justify-content-center" style={{ width: 28, height: 28 }}>1</span>
                  <div>
                    <div className="fw-semibold">Choose Your Target Career</div>
                    <small className="text-muted">Select from Full Stack, Frontend, Backend, Python Developer, or Data Analyst.</small>
                  </div>
                </div>
                <div className="d-flex gap-3 mb-3">
                  <span className="badge bg-primary rounded-circle d-flex align-items-center justify-content-center" style={{ width: 28, height: 28 }}>2</span>
                  <div>
                    <div className="fw-semibold">Complete Skill Assessments</div>
                    <small className="text-muted">Answer preloaded technical and scenario MCQs stored locally in SQLite.</small>
                  </div>
                </div>
                <div className="d-flex gap-3 mb-3">
                  <span className="badge bg-primary rounded-circle d-flex align-items-center justify-content-center" style={{ width: 28, height: 28 }}>3</span>
                  <div>
                    <div className="fw-semibold">Analyze Weighted Readiness</div>
                    <small className="text-muted">Pinpoint exact skill gaps, priority weights, and provisional coverage.</small>
                  </div>
                </div>
                <div className="d-flex gap-3">
                  <span className="badge bg-primary rounded-circle d-flex align-items-center justify-content-center" style={{ width: 28, height: 28 }}>4</span>
                  <div>
                    <div className="fw-semibold">Execute Personalized Roadmap</div>
                    <small className="text-muted">Follow prerequisite-ordered tasks and export printable PDF reports.</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Career Paths Section */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Supported Career Tracks</h2>
            <p className="text-muted">Pre-configured with industry proficiency benchmarks, skill weights, and prerequisites</p>
          </div>
          <div className="row g-4">
            {(careers || []).map((c) => (
              <div className="col-md-6 col-lg-4" key={c.id}>
                <div className="card-clean p-4 h-100">
                  <div className="bg-primary-soft text-primary-blue rounded-3 d-inline-flex align-items-center justify-content-center mb-3" style={{ width: 48, height: 48 }}>
                    <i className={`bi ${c.icon} fs-4`}></i>
                  </div>
                  <h5 className="fw-bold">{c.title}</h5>
                  <p className="text-muted small mb-3">{c.description}</p>
                  <span className="badge bg-light text-dark border">
                    {c.required_skills_count} Core Skills Evaluated
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-top py-4 mt-auto">
        <div className="container d-flex flex-wrap justify-content-between align-items-center text-muted small">
          <span>Digital Skill Gap Analyzer — Offline-First BCA Final Year Project</span>
          <span>React + Node.js + Express + SQLite</span>
        </div>
      </footer>
    </div>
  );
}
