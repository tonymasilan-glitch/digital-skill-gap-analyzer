import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchAssessmentResultById } from '../services/assessmentService';
import { fetchSkillGapAnalysis } from '../services/skillGapService';

export default function AssessmentResultPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [gapData, setGapData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetchAssessmentResultById(id),
      fetchSkillGapAnalysis()
    ])
      .then(([resData, gap]) => {
        setResult(resData);
        setGapData(gap);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="container py-5 text-center" style={{ color: '#241E2B' }}>
        <div className="spinner-border mb-3" style={{ color: '#6D597A' }} />
        <p>Loading Assessment Results...</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="container py-5 text-center" style={{ color: '#241E2B' }}>
        <h4>No assessment result found.</h4>
        <button
          type="button"
          className="btn text-white mt-3"
          style={{ backgroundColor: '#6D597A' }}
          onClick={() => navigate('/assessment')}
        >
          Take Assessment
        </button>
      </div>
    );
  }

  const skills = gapData?.skills || [];

  return (
    <div className="container py-4" style={{ maxWidth: '900px', color: '#241E2B' }}>
      <div
        className="card border-0 shadow-sm p-4 mb-4"
        style={{ backgroundColor: '#FFFFFF', borderRadius: '14px' }}
      >
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <span className="badge rounded-pill px-3 py-2 mb-2" style={{ backgroundColor: '#F3EFF7', color: '#6D597A' }}>
              Assessment Completed
            </span>
            <h2 className="fw-bold mb-1">{result.career_title} — Result Summary</h2>
            <p className="text-muted mb-0">
              Score: <strong>{result.overall_score}%</strong> ({result.correct_answers} of {result.total_questions} questions correct)
            </p>
          </div>
          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn text-white fw-semibold"
              style={{ backgroundColor: '#6D597A' }}
              onClick={() => navigate('/skill-gap')}
            >
              View Skill Gap Analysis
            </button>
            <button
              type="button"
              className="btn text-white fw-semibold"
              style={{ backgroundColor: '#6B9AC4' }}
              onClick={() => navigate('/roadmap')}
            >
              Open Learning Roadmap
            </button>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm p-4" style={{ backgroundColor: '#FFFFFF', borderRadius: '14px' }}>
        <h5 className="fw-bold mb-3">Skill-by-Skill Breakdown</h5>
        <div className="d-grid gap-3">
          {skills.map((s) => (
            <div key={s.skill_id} className="p-3 rounded-3" style={{ backgroundColor: '#F7F6FA' }}>
              <div className="d-flex justify-content-between align-items-center mb-1">
                <span className="fw-semibold">{s.skill_name}</span>
                <span>
                  Your Score: <strong>{s.current_score}%</strong> / Target: <strong>{s.required_level}%</strong>
                </span>
              </div>
              <div className="progress" style={{ height: '8px', backgroundColor: '#E5E0EC' }}>
                <div
                  className="progress-bar"
                  style={{
                    width: `${s.current_score}%`,
                    backgroundColor: s.current_score >= s.required_level ? '#6B9AC4' : '#6D597A'
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}