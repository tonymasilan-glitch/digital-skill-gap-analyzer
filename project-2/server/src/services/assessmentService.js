const { db } = require('../config/database');
const { getStudentSkillGapAnalysis } = require('./skillGapService');

const QUESTIONS_PER_SKILL = 5;

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function startAssessment(userId, careerId, skillIds = null) {
  const career = db.prepare('SELECT id, title FROM careers WHERE id = ?').get(careerId);
  if (!career) {
    const err = new Error('Selected career not found.');
    err.statusCode = 404;
    throw err;
  }

  let targetSkillIds = [];
  if (Array.isArray(skillIds) && skillIds.length > 0) {
    targetSkillIds = skillIds.map(Number).filter(Boolean);
  } else {
    targetSkillIds = db
      .prepare('SELECT skill_id FROM career_skills WHERE career_id = ?')
      .all(careerId)
      .map((row) => row.skill_id);
  }

  if (targetSkillIds.length === 0) {
    const err = new Error('No skills configured for this career assessment.');
    err.statusCode = 400;
    throw err;
  }

  const info = db
    .prepare('INSERT INTO assessments (user_id, career_id, status) VALUES (?, ?, ?)')
    .run(userId, careerId, 'in_progress');

  const assessmentId = Number(info.lastInsertRowid);
  const questions = getQuestionsForSkills(targetSkillIds, QUESTIONS_PER_SKILL);

  return {
    assessment_id: assessmentId,
    career,
    total_questions: questions.length,
    questions
  };
}

function getQuestionsForSkills(skillIds, maxPerSkill = QUESTIONS_PER_SKILL) {
  const questionStmt = db.prepare(
    `SELECT q.id, q.skill_id, s.name AS skill_name, q.question_text, q.question_type, q.difficulty, q.marks
     FROM questions q
     JOIN skills s ON s.id = q.skill_id
     WHERE q.skill_id = ?`
  );

  const optionStmt = db.prepare(
    'SELECT id, question_id, option_text FROM question_options WHERE question_id = ?'
  );

  let selectedQuestions = [];

  for (const skillId of skillIds) {
    const pool = questionStmt.all(skillId);
    const shuffledPool = shuffleArray(pool).slice(0, maxPerSkill);
    selectedQuestions = selectedQuestions.concat(shuffledPool);
  }

  // Shuffle the overall question order AND shuffle the 4 options per question
  // Never expose is_correct or explanation prior to submission
  return shuffleArray(selectedQuestions).map((q) => ({
    ...q,
    options: shuffleArray(optionStmt.all(q.id))
  }));
}

function getAssessmentQuestions(userId, assessmentId) {
  const assessment = db
    .prepare(
      `SELECT a.*, c.title AS career_title
       FROM assessments a
       JOIN careers c ON c.id = a.career_id
       WHERE a.id = ? AND a.user_id = ?`
    )
    .get(assessmentId, userId);

  if (!assessment) {
    const err = new Error('Assessment not found.');
    err.statusCode = 404;
    throw err;
  }

  const skillIds = db
    .prepare('SELECT skill_id FROM career_skills WHERE career_id = ?')
    .all(assessment.career_id)
    .map((r) => r.skill_id);

  const questions = getQuestionsForSkills(skillIds, QUESTIONS_PER_SKILL);
  return {
    assessment,
    questions
  };
}

function submitAssessment(userId, assessmentId, answers) {
  const assessment = db
    .prepare('SELECT * FROM assessments WHERE id = ? AND user_id = ?')
    .get(assessmentId, userId);

  if (!assessment) {
    const err = new Error('Assessment not found.');
    err.statusCode = 404;
    throw err;
  }

  if (assessment.status === 'completed') {
    const err = new Error('This assessment has already been submitted.');
    err.statusCode = 400;
    throw err;
  }

  if (!Array.isArray(answers) || answers.length === 0) {
    const err = new Error('Please answer all questions before submitting.');
    err.statusCode = 400;
    throw err;
  }

  const submitTransaction = db.transaction(() => {
    const questionStmt = db.prepare('SELECT id, skill_id, marks FROM questions WHERE id = ?');
    const optionStmt = db.prepare(
      'SELECT id, question_id, is_correct FROM question_options WHERE id = ? AND question_id = ?'
    );
    const insertAnswerStmt = db.prepare(
      `INSERT INTO assessment_answers (assessment_id, question_id, selected_option_id, is_correct, marks_awarded)
       VALUES (?, ?, ?, ?, ?)`
    );

    const skillScoreMap = new Map();

    for (const ans of answers) {
      const qId = Number(ans.question_id);
      const optId = Number(ans.selected_option_id);

      const question = questionStmt.get(qId);
      if (!question) {
        const err = new Error(`Invalid question ID: ${qId}`);
        err.statusCode = 400;
        throw err;
      }

      const option = optionStmt.get(optId, qId);
      if (!option) {
        const err = new Error(`Invalid option selected for question ID: ${qId}`);
        err.statusCode = 400;
        throw err;
      }

      const isCorrect = option.is_correct === 1 ? 1 : 0;
      const marksAwarded = isCorrect ? question.marks : 0;

      insertAnswerStmt.run(assessmentId, qId, optId, isCorrect, marksAwarded);

      if (!skillScoreMap.has(question.skill_id)) {
        skillScoreMap.set(question.skill_id, { obtained: 0, total: 0 });
      }
      const tally = skillScoreMap.get(question.skill_id);
      tally.obtained += marksAwarded;
      tally.total += question.marks;
    }

    const insertResultStmt = db.prepare(
      `INSERT INTO assessment_results (assessment_id, user_id, skill_id, obtained_marks, total_marks, proficiency_percentage)
       VALUES (?, ?, ?, ?, ?, ?)`
    );

    for (const [skillId, tally] of skillScoreMap.entries()) {
      const proficiency = tally.total > 0 ? Number(((tally.obtained / tally.total) * 100).toFixed(2)) : 0;
      insertResultStmt.run(assessmentId, userId, skillId, tally.obtained, tally.total, proficiency);
    }

    db.prepare(
      `UPDATE assessments SET status = 'completed', completed_at = CURRENT_TIMESTAMP WHERE id = ?`
    ).run(assessmentId);

    const gapAnalysis = getStudentSkillGapAnalysis(userId, assessment.career_id);
    if (gapAnalysis) {
      const r = gapAnalysis.readiness;
      db.prepare(
        `INSERT INTO student_progress (user_id, career_id, readiness_score, coverage_percentage, skills_met_count, skills_gap_count)
         VALUES (?, ?, ?, ?, ?, ?)`
      ).run(
        userId,
        assessment.career_id,
        r.readiness_score,
        r.coverage_percentage,
        r.met_count,
        r.improvement_count + r.major_gap_count
      );
    }
  });

  submitTransaction();
  return getAssessmentResultDetails(userId, assessmentId);
}

function getAssessmentResultDetails(userId, assessmentId) {
  const assessment = db
    .prepare(
      `SELECT a.*, c.title AS career_title
       FROM assessments a
       JOIN careers c ON c.id = a.career_id
       WHERE a.id = ? AND a.user_id = ?`
    )
    .get(assessmentId, userId);

  if (!assessment) {
    const err = new Error('Assessment result not found.');
    err.statusCode = 404;
    throw err;
  }

  const skillResults = db
    .prepare(
      `SELECT ar.*, s.name AS skill_name, s.category
       FROM assessment_results ar
       JOIN skills s ON s.id = ar.skill_id
       WHERE ar.assessment_id = ? AND ar.user_id = ?
       ORDER BY ar.proficiency_percentage ASC`
    )
    .all(assessmentId, userId);

  const reviewQuestions = db
    .prepare(
      `SELECT
        aa.question_id,
        q.question_text,
        q.explanation,
        q.marks,
        s.name AS skill_name,
        aa.selected_option_id,
        aa.is_correct,
        aa.marks_awarded
      FROM assessment_answers aa
      JOIN questions q ON q.id = aa.question_id
      JOIN skills s ON s.id = q.skill_id
      WHERE aa.assessment_id = ?
      ORDER BY aa.id ASC`
    )
    .all(assessmentId);

  const optionsStmt = db.prepare(
    'SELECT id, option_text, is_correct FROM question_options WHERE question_id = ? ORDER BY id ASC'
  );

  const detailedAnswers = reviewQuestions.map((item) => ({
    ...item,
    options: optionsStmt.all(item.question_id)
  }));

  const totalObtained = skillResults.reduce((sum, r) => sum + r.obtained_marks, 0);
  const totalPossible = skillResults.reduce((sum, r) => sum + r.total_marks, 0);

  return {
    assessment,
    summary: {
      obtained_marks: totalObtained,
      total_marks: totalPossible,
      overall_percentage: totalPossible > 0 ? Number(((totalObtained / totalPossible) * 100).toFixed(2)) : 0
    },
    skill_results: skillResults,
    answers: detailedAnswers
  };
}

function getAssessmentHistory(userId) {
  return db
    .prepare(
      `SELECT
        a.id,
        a.career_id,
        c.title AS career_title,
        a.status,
        a.started_at,
        a.completed_at,
        COALESCE(SUM(ar.obtained_marks), 0) AS obtained_marks,
        COALESCE(SUM(ar.total_marks), 0) AS total_marks,
        COUNT(ar.id) AS skills_evaluated
      FROM assessments a
      JOIN careers c ON c.id = a.career_id
      LEFT JOIN assessment_results ar ON ar.assessment_id = a.id
      WHERE a.user_id = ? AND a.status = 'completed'
      GROUP BY a.id
      ORDER BY a.completed_at DESC, a.id DESC`
    )
    .all(userId);
}

module.exports = {
  startAssessment,
  getAssessmentQuestions,
  submitAssessment,
  getAssessmentResultDetails,
  getAssessmentHistory
};
