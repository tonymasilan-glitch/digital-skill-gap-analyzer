import React from 'react';

export default function QuestionCard({
  question,
  questionIndex,
  totalQuestions,
  selectedOptionId,
  onSelectOption
}) {
  if (!question) return null;

  return (
    <div className="card-clean p-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3 pb-2 border-bottom">
        <span className="badge bg-primary-subtle text-primary">
          Skill: {question.skill_name}
        </span>
        <div className="d-flex gap-2">
          <span className="badge bg-light text-dark border text-capitalize">{question.difficulty}</span>
          <span className="badge bg-light text-dark border">{question.marks} Marks</span>
        </div>
      </div>

      <div className="text-muted small mb-1">
        Question {questionIndex + 1} of {totalQuestions}
      </div>
      <h5 className="fw-semibold mb-4 lh-base">{question.question_text}</h5>

      <div className="d-flex flex-column gap-2">
        {question.options.map((opt, idx) => {
          const isSelected = selectedOptionId === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelectOption(question.id, opt.id)}
              className={`text-start p-3 rounded-3 border transition-all d-flex align-items-center gap-3 ${
                isSelected
                  ? 'border-primary bg-primary-soft text-dark fw-medium'
                  : 'bg-white border-secondary-subtle text-dark'
              }`}
            >
              <span
                className={`rounded-circle d-inline-flex align-items-center justify-content-center fw-bold ${
                  isSelected ? 'bg-primary text-white' : 'bg-light text-secondary border'
                }`}
                style={{ width: 30, height: 30, flexShrink: 0 }}
              >
                {String.fromCharCode(65 + idx)}
              </span>
              <span>{opt.option_text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
