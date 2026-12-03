import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  fetchAssessmentOverview,
  startNewAssessment,
  submitAssessmentAnswers
} from '../services/assessmentService';

export default function AssessmentPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [quizStarted, setQuizStarted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const loadOverview = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await fetchAssessmentOverview(user?.selected_career_id);
      setOverview(data);
    } catch (err) {
      setError(err.message || 'Failed to load assessment overview.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOverview();
  }, [user?.selected_career_id]);

  // Support Backspace key during quiz to step back to the previous question
  useEffect(() => {
    if (!quizStarted) return;
    const onKeyDown = (e) => {
      if (e.key === 'Backspace' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        setCurrentIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quizStarted]);

  const handleStart = async () => {
    try {
      setLoading(true);
      setError('');
      const session = await startNewAssessment(user?.selected_career_id);
      const loadedQuestions = session?.questions || [];
      if (!loadedQuestions.length) {
        throw new Error('No assessment questions available for this career path.');
      }
      setQuestions(loadedQuestions);
      setAnswers({});
      setCurrentIndex(0);
      setQuizStarted(true);
    } catch (err) {
      setError(err.message || 'Unable to start assessment.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOption = (questionId, optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      setError('');
      const result = await submitAssessmentAnswers({
        career_id: overview?.career?.id || user?.selected_career_id || 1,
        answers
      });
      setQuizStarted(false);
      if (result?.id) {
        navigate(`/assessment/results/${result.id}`);
      } else {
        await loadOverview();
      }
    } catch (err) {
      setError(err.message || 'Failed to submit assessment.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center" style={{ color: '#241E2B' }}>
        <div className="spinner-border mb-3" style={{ color: '#6D597A' }} role="status" />
        <p className="fw-medium">Loading Technical Skill Assessment...</p>
      </div>
    );
  }

  if (quizStarted && questions.length > 0) {
    const currentQ = questions[currentIndex];
    const answeredCount = Object.keys(answers).length;
    const progressPct = Math.round(((currentIndex + 1) / questions.length) * 100);

    return (
      <div className="container py-4" style={{ maxWidth: '820px', color: '#241E2B' }}>
        <div className="mb-3">
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            onClick={() => setQuizStarted(false)}
          >
            &larr; Back to Assessment Overview
          </button>
        </div>

        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <span
              className="badge rounded-pill px-3 py-2 mb-1"
              style={{ backgroundColor: '#6D597A', color: '#FFFFFF' }}
            >
              {currentQ.skill_name} · {currentQ.difficulty || 'Standard'}
            </span>
            <h5 className="mb-0 mt-1 fw-bold">
              Question {currentIndex + 1} of {questions.length}
            </h5>
          </div>
          <div className="text-end">
            <small className="text-muted d-block">
              Answered: {answeredCount} / {questions.length}
            </small>
            <small className="text-muted">Tip: Press Backspace for previous question</small>
          </div>
        </div>

        <div className="progress mb-4" style={{ height: '8px', backgroundColor: '#E5E0EC' }}>
          <div
            className="progress-bar"
            style={{ width: `${progressPct}%`, backgroundColor: '#6D597A' }}
          />
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <div
          className="card border-0 shadow-sm p-4 mb-4"
          style={{ backgroundColor: '#FFFFFF', borderRadius: '14px' }}
        >
          <h5 className="fw-semibold mb-4" style={{ lineHeight: '1.5' }}>
            {currentQ.question || currentQ.question_text}
          </h5>

          <div className="d-grid gap-3">
            {(currentQ.options || []).map((opt, idx) => {
              const optionLabel = typeof opt === 'string' ? opt : opt.text || opt.label;
              const isSelected = answers[currentQ.id] === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(currentQ.id, idx)}
                  className="text-start p-3 rounded-3 border d-flex align-items-center gap-3"
                  style={{
                    backgroundColor: isSelected ? '#F3EFF7' : '#FFFFFF',
                    borderColor: isSelected ? '#6D597A' : '#DEE2E6',
                    borderWidth: isSelected ? '2px' : '1px',
                    color: '#241E2B'
                  }}
                >
                  <span
                    className="d-inline-flex align-items-center justify-content-center rounded-circle fw-bold"
                    style={{
                      width: '30px',
                      height: '30px',
                      minWidth: '30px',
                      backgroundColor: isSelected ? '#6D597A' : '#F7F6FA',
                      color: isSelected ? '#FFFFFF' : '#241E2B'
                    }}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{optionLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center">
          <button
            type="button"
            className="btn btn-outline-secondary px-4"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
          >
            &larr; Previous (Backspace)
          </button>

          <div className="d-flex gap-2">
            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                className="btn px-4 text-white"
                style={{ backgroundColor: '#6D597A' }}
                onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
              >
                Next Question &rarr;
              </button>
            ) : (
              <button
                type="button"
                className="btn px-4 text-white fw-semibold"
                style={{ backgroundColor: '#6B9AC4' }}
                disabled={submitting || answeredCount === 0}
                onClick={handleSubmit}
              >
                {submitting ? 'Calculating Scores...' : 'Submit Assessment'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const career = overview?.career || {};
  const skills = career.skills || [];
  const history = overview?.history || [];

  return (
    <div className="container py-4" style={{ maxWidth: '960px', color: '#241E2B' }}>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">Technical Skill Assessment</h2>
          <p className="text-muted mb-0">
            Target Role: <strong>{career.title || 'Full Stack Developer'}</strong> ·{' '}
            <button
              type="button"
              className="btn btn-link p-0 align-baseline text-decoration-none"
              style={{ color: '#6D597A', fontWeight: 600 }}
              onClick={() => navigate('/careers')}
            >
              Change Career
            </button>
          </p>
        </div>
        <button
          type="button"
          className="btn btn-lg text-white px-4 fw-semibold shadow-sm"
          style={{ backgroundColor: '#6D597A', borderRadius: '10px' }}
          onClick={handleStart}
        >
          Start Skill Assessment ({overview?.total_questions || 15} Questions)
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-4 mb-4">
        <div className="col-md-7">
          <div className="card border-0 shadow-sm p-4 h-100" style={{ backgroundColor: '#FFFFFF', borderRadius: '14px' }}>
            <h5 className="fw-bold mb-3">Skills Evaluated in This Assessment</h5>
            <div className="list-group list-group-flush">
              {skills.map((skill) => (
                <div
                  key={skill.id}
                  className="list-group-item px-0 py-3 d-flex justify-content-between align-items-center"
                >
                  <div>
                    <div className="fw-semibold">{skill.name}</div>
                    <small className="text-muted">{skill.category}</small>
                  </div>
                  <span
                    className="badge rounded-pill px-3 py-2"
                    style={{ backgroundColor: '#F7F6FA', color: '#6D597A', border: '1px solid #E2DCE9' }}
                  >
                    Benchmark: {skill.required_level}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-md-5">
          <div className="card border-0 shadow-sm p-4 h-100" style={{ backgroundColor: '#FFFFFF', borderRadius: '14px' }}>
            <h5 className="fw-bold mb-3">Recent Attempts ({history.length})</h5>
            {history.length === 0 ? (
              <p className="text-muted mb-0">
                No attempts recorded yet. Click <strong>Start Skill Assessment</strong> to evaluate your skills.
              </p>
            ) : (
              <div className="d-grid gap-2">
                {history.slice(0, 5).map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-3 d-flex justify-content-between align-items-center"
                    style={{ backgroundColor: '#F7F6FA' }}
                  >
                    <div>
                      <div className="fw-semibold">{item.career_title}</div>
                      <small className="text-muted">
                        {new Date(item.submitted_at).toLocaleDateString()} · {item.correct_answers}/{item.total_questions} correct
                      </small>
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm text-white"
                      style={{ backgroundColor: '#6B9AC4' }}
                      onClick={() => navigate(`/assessment/results/${item.id}`)}
                    >
                      {item.overall_score}% View
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}