import React from 'react';
import { Link } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorAlert from '../components/common/ErrorAlert';
import StatusBadge from '../components/common/StatusBadge';
import ReadinessCard from '../components/dashboard/ReadinessCard';
import SummaryStats from '../components/dashboard/SummaryStats';
import RecentAssessments from '../components/dashboard/RecentAssessments';
import SkillBarChart from '../components/charts/SkillBarChart';
import SkillRadarChart from '../components/charts/SkillRadarChart';
import SkillDoughnutChart from '../components/charts/SkillDoughnutChart';
import { useAuth } from '../context/AuthContext';
import { useFetch } from '../hooks/useFetch';
import { fetchSkillGapAnalysis, fetchRecommendations } from '../services/skillGapService';
import { fetchAssessmentHistory } from '../services/assessmentService';
import { fetchActiveRoadmap } from '../services/roadmapService';
import { formatPercent } from '../utils/formatters';

export default function DashboardPage() {
  const { user } = useAuth();
  const {
    data: gapData,
    loading: gapLoading,
    error: gapError,
    refetch
  } = useFetch(() => fetchSkillGapAnalysis(user?.selected_career_id), [user?.selected_career_id]);

  const { data: history } = useFetch(fetchAssessmentHistory, []);
  const { data: roadmap } = useFetch(() => fetchActiveRoadmap(user?.selected_career_id), [user?.selected_career_id]);
  const { data: recData } = useFetch(() => fetchRecommendations(user?.selected_career_id), [user?.selected_career_id]);

  const topGaps = (gapData?.skills || []).filter((s) => s.status !== 'Requirement Met').slice(0, 3);
  const latestScore =
    history && history.length > 0 && history[0].total_marks > 0
      ? Math.round((history[0].obtained_marks / history[0].total_marks) * 100)
      : null;

  return (
    <AppLayout>
      {/* Top Welcome & Academic Identity Header */}
      <div className="card-clean p-4 mb-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
              <span className="badge bg-primary-subtle text-primary">
                <i className="bi bi-mortarboard-fill me-1"></i>
                {user?.degree || 'BCA'} {user?.graduation_year ? `• Class of ${user.graduation_year}` : ''}
              </span>
              {user?.college_name && (
                <span className="badge bg-light text-dark border">{user.college_name}</span>
              )}
              <span className="badge" style={{ backgroundColor: '#EEF4FA', color: '#4A78A3' }}>
                Attempts Taken: {history?.length || 0}
              </span>
              {latestScore !== null && (
                <span className="badge bg-success-subtle text-success">
                  Latest Score: {latestScore}%
                </span>
              )}
            </div>
            <h3 className="fw-bold mb-1">Welcome back, {user?.full_name}</h3>
            <p className="text-muted small mb-0">
              Comprehensive career readiness analytics, skill gap diagnostics, and personalized study milestones for{' '}
              <strong>{user?.selected_career_title}</strong>.
            </p>
          </div>
          <div className="d-flex flex-wrap gap-2">
            <Link to="/report" className="btn btn-outline-secondary">
              <i className="bi bi-file-earmark-pdf me-1"></i> Export PDF
            </Link>
            <Link to="/roadmap" className="btn btn-outline-primary">
              <i className="bi bi-signpost-split me-1"></i> Roadmap
            </Link>
            <Link to="/assessment" className="btn btn-primary">
              <i className="bi bi-ui-checks-grid me-1"></i> Start Assessment
            </Link>
          </div>
        </div>
      </div>

      {gapLoading ? (
        <LoadingSpinner message="Computing career readiness and skill analytics..." />
      ) : gapError ? (
        <ErrorAlert message={gapError} onRetry={refetch} />
      ) : (
        <>
          {/* 4 KPI Summary Cards */}
          <div className="mb-4">
            <SummaryStats readiness={gapData?.readiness} />
          </div>

          {/* Readiness Card + Doughnut Breakdown */}
          <div className="row g-4 mb-4">
            <div className="col-lg-7">
              <ReadinessCard career={gapData?.career} readiness={gapData?.readiness} />
            </div>
            <div className="col-lg-5">
              <div className="card-clean p-4 h-100">
                <h5 className="fw-bold mb-3">Skill Status Breakdown</h5>
                <SkillDoughnutChart readiness={gapData?.readiness} />
              </div>
            </div>
          </div>

          {/* Priority Focus Areas & Next Recommended Action */}
          <div className="card-clean p-4 mb-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
              <div>
                <h5 className="fw-bold mb-0">Top Priority Skills to Improve First</h5>
                <small className="text-muted">
                  Ranked by weighted skill gap (`Gap × Importance Weight / 100`) and prerequisite order
                </small>
              </div>
              <Link to="/resources" className="btn btn-sm btn-outline-primary">
                View All Study Resources
              </Link>
            </div>

            {topGaps.length === 0 ? (
              <div className="alert alert-success mb-0 py-2 small">
                <i className="bi bi-trophy-fill me-2"></i>
                All required skills for {gapData?.career?.title} meet or exceed benchmark proficiency!
              </div>
            ) : (
              <div className="row g-3">
                {topGaps.map((skill, idx) => {
                  const rec = (recData?.recommendations || []).find((r) => r.skill_id === skill.skill_id);
                  const topResource = rec?.resources?.[0];
                  return (
                    <div className="col-md-4" key={skill.skill_id}>
                      <div className="border rounded-3 p-3 h-100 d-flex flex-column" style={{ backgroundColor: '#F7F6FA' }}>
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <span className="badge bg-primary">Priority #{idx + 1}</span>
                          <StatusBadge status={skill.status} />
                        </div>
                        <h6 className="fw-bold mb-1">{skill.skill_name}</h6>
                        <div className="small text-muted mb-2">
                          Current: <strong>{formatPercent(skill.current_proficiency)}</strong> • Target:{' '}
                          <strong>{skill.required_proficiency}%</strong> • Weight: <strong>{skill.importance_weight}/10</strong>
                        </div>
                        {skill.prerequisite_skill_name && (
                          <div className="small mb-2" style={{ color: '#4A78A3' }}>
                            <i className="bi bi-diagram-2 me-1"></i>
                            Prerequisite: <strong>{skill.prerequisite_skill_name}</strong>
                          </div>
                        )}
                        {topResource && (
                          <div className="mt-auto pt-2 border-top small">
                            <span className="text-muted d-block">Recommended Next:</span>
                            <span className="fw-semibold">{topResource.title}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Bar Chart + Radar Chart */}
          <div className="row g-4 mb-4">
            <div className="col-lg-7">
              <div className="card-clean p-4 h-100">
                <h5 className="fw-bold mb-3">Proficiency vs. Career Benchmark</h5>
                <SkillBarChart skills={gapData?.skills || []} />
              </div>
            </div>
            <div className="col-lg-5">
              <div className="card-clean p-4 h-100">
                <h5 className="fw-bold mb-3">Competency Radar</h5>
                <SkillRadarChart skills={gapData?.skills || []} />
              </div>
            </div>
          </div>

          {/* Complete Career Skill Matrix Snapshot Table */}
          <div className="card-clean p-4 mb-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h5 className="fw-bold mb-0">Career Skill Requirement Matrix</h5>
                <small className="text-muted">Live evaluation across every required skill for {gapData?.career?.title}</small>
              </div>
              <Link to="/skill-gap" className="small text-decoration-none fw-semibold">
                Full Gap Report <i className="bi bi-arrow-right"></i>
              </Link>
            </div>
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0 small">
                <thead className="table-light">
                  <tr>
                    <th>Skill</th>
                    <th>Category</th>
                    <th>Weight</th>
                    <th>Current</th>
                    <th>Required</th>
                    <th>Gap</th>
                    <th>Priority</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {(gapData?.skills || []).map((s) => (
                    <tr key={s.skill_id}>
                      <td className="fw-semibold">{s.skill_name}</td>
                      <td>{s.category}</td>
                      <td>{s.importance_weight}/10</td>
                      <td className="fw-semibold">{formatPercent(s.current_proficiency)}</td>
                      <td>{s.required_proficiency}%</td>
                      <td>{s.skill_gap === null ? '—' : `${s.skill_gap}%`}</td>
                      <td>{s.priority_score}</td>
                      <td><StatusBadge status={s.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent Assessments + Active Roadmap */}
          <div className="row g-4">
            <div className="col-lg-6">
              <RecentAssessments history={history || []} />
            </div>
            <div className="col-lg-6">
              <div className="card-clean p-4 h-100">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="fw-bold mb-0">Active Roadmap Progress</h5>
                  <Link to="/roadmap" className="small text-decoration-none fw-semibold">Manage Roadmap</Link>
                </div>
                {roadmap ? (
                  <>
                    <div className="d-flex justify-content-between small mb-1">
                      <span>{roadmap.title}</span>
                      <strong>
                        {roadmap.summary.completed_tasks}/{roadmap.summary.total_tasks} Tasks ({roadmap.summary.overall_progress}%)
                      </strong>
                    </div>
                    <div className="progress mb-3" style={{ height: 8 }}>
                      <div
                        className="progress-bar bg-primary"
                        style={{ width: `${roadmap.summary.overall_progress}%` }}
                      ></div>
                    </div>
                    <ul className="list-group list-group-flush">
                      {roadmap.tasks.slice(0, 5).map((t) => (
                        <li key={t.id} className="list-group-item px-0 d-flex justify-content-between align-items-center">
                          <div>
                            <div className="fw-medium small">#{t.priority_order} {t.skill_name}</div>
                            <small className="text-muted">{t.estimated_hours} hrs est. • Target: {t.target_date}</small>
                          </div>
                          <span className="badge bg-light text-dark border">{t.completion_percentage}%</span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <div className="text-center text-muted py-4">
                    <p className="mb-2">No active learning roadmap generated yet.</p>
                    <Link to="/roadmap" className="btn btn-sm btn-primary">Generate Roadmap</Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </AppLayout>
  );
}
