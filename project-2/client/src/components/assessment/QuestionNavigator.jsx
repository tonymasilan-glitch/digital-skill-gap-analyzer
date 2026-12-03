import React from 'react';

export default function QuestionNavigator({
  questions,
  currentIndex,
  answersMap,
  onJump
}) {
  return (
    <div className="card-clean p-3">
      <div className="fw-semibold small mb-2">Question Navigator</div>
      <div className="d-flex flex-wrap gap-2">
        {questions.map((q, idx) => {
          const isAnswered = Boolean(answersMap[q.id]);
          const isCurrent = idx === currentIndex;
          let btnClass = 'btn-outline-secondary';
          if (isCurrent) btnClass = 'btn-primary';
          else if (isAnswered) btnClass = 'btn-success';

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onJump(idx)}
              className={`btn btn-sm ${btnClass}`}
              style={{ width: 38, height: 38 }}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>
      <div className="mt-3 pt-2 border-top small text-muted d-flex justify-content-between">
        <span>Answered: {Object.keys(answersMap).length} / {questions.length}</span>
        <span>Remaining: {questions.length - Object.keys(answersMap).length}</span>
      </div>
    </div>
  );
}
