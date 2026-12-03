const { db } = require('../config/database');

const GAP_THRESHOLDS = {
  MODERATE_MAX: 25 // 0 < gap <= 25 => Needs Improvement; > 25 => Major Skill Gap
};

function classifySkillStatus(currentProficiency, skillGap) {
  if (currentProficiency === null || currentProficiency === undefined) {
    return 'Not Assessed';
  }
  if (skillGap <= 0) {
    return 'Requirement Met';
  }
  if (skillGap <= GAP_THRESHOLDS.MODERATE_MAX) {
    return 'Needs Improvement';
  }
  return 'Major Skill Gap';
}

function calculateSkillMetrics({ requiredProficiency, importanceWeight, currentProficiency }) {
  if (currentProficiency === null || currentProficiency === undefined) {
    const assumedGapForPriority = requiredProficiency;
    return {
      current_proficiency: null,
      required_proficiency: requiredProficiency,
      skill_gap: null,
      status: 'Not Assessed',
      priority_score: Number(((assumedGapForPriority * importanceWeight) / 100).toFixed(2))
    };
  }

  const gap = Math.max(0, Number((requiredProficiency - currentProficiency).toFixed(2)));
  const status = classifySkillStatus(currentProficiency, gap);
  const priorityScore = Number(((gap * importanceWeight) / 100).toFixed(2));

  return {
    current_proficiency: Number(currentProficiency.toFixed(2)),
    required_proficiency: requiredProficiency,
    skill_gap: gap,
    status,
    priority_score: priorityScore
  };
}

function calculateCareerReadinessFromRows(skillAnalysisRows) {
  const totalRequiredSkills = skillAnalysisRows.length;
  if (totalRequiredSkills === 0) {
    return {
      readiness_score: 0,
      coverage_percentage: 0,
      is_provisional: true,
      total_skills: 0,
      assessed_count: 0,
      met_count: 0,
      improvement_count: 0,
      major_gap_count: 0,
      unassessed_count: 0
    };
  }

  let weightedProficiencySum = 0;
  let assessedWeightSum = 0;
  let assessedCount = 0;
  let metCount = 0;
  let improvementCount = 0;
  let majorGapCount = 0;
  let unassessedCount = 0;

  for (const row of skillAnalysisRows) {
    if (row.status === 'Not Assessed' || row.current_proficiency === null) {
      unassessedCount++;
      continue;
    }

    assessedCount++;
    weightedProficiencySum += row.current_proficiency * row.importance_weight;
    assessedWeightSum += row.importance_weight;

    if (row.status === 'Requirement Met') metCount++;
    else if (row.status === 'Needs Improvement') improvementCount++;
    else if (row.status === 'Major Skill Gap') majorGapCount++;
  }

  const readinessScore =
    assessedWeightSum > 0
      ? Number((weightedProficiencySum / assessedWeightSum).toFixed(2))
      : 0;

  const coveragePercentage = Number(((assessedCount / totalRequiredSkills) * 100).toFixed(2));

  return {
    readiness_score: readinessScore,
    coverage_percentage: coveragePercentage,
    is_provisional: assessedCount < totalRequiredSkills,
    total_skills: totalRequiredSkills,
    assessed_count: assessedCount,
    met_count: metCount,
    improvement_count: improvementCount,
    major_gap_count: majorGapCount,
    unassessed_count: unassessedCount
  };
}

function getStudentSkillGapAnalysis(userId, careerId) {
  const career = db.prepare('SELECT * FROM careers WHERE id = ?').get(careerId);
  if (!career) {
    return null;
  }

  const requiredSkills = db
    .prepare(
      `SELECT
        cs.skill_id,
        s.name AS skill_name,
        s.category,
        s.description,
        cs.required_proficiency,
        cs.importance_weight,
        cs.prerequisite_skill_id,
        prereq.name AS prerequisite_skill_name
      FROM career_skills cs
      JOIN skills s ON s.id = cs.skill_id
      LEFT JOIN skills prereq ON prereq.id = cs.prerequisite_skill_id
      WHERE cs.career_id = ?
      ORDER BY cs.importance_weight DESC, s.name ASC`
    )
    .all(careerId);

  // Fetch latest assessment result per skill for this user
  const latestResults = db
    .prepare(
      `SELECT ar.skill_id, ar.proficiency_percentage, ar.obtained_marks, ar.total_marks, ar.created_at
       FROM assessment_results ar
       INNER JOIN (
         SELECT skill_id, MAX(id) AS max_id
         FROM assessment_results
         WHERE user_id = ?
         GROUP BY skill_id
       ) latest ON ar.id = latest.max_id`
    )
    .all(userId);

  const proficiencyMap = new Map();
  for (const r of latestResults) {
    proficiencyMap.set(r.skill_id, r);
  }

  const skillsAnalysis = requiredSkills.map((reqSkill) => {
    const latest = proficiencyMap.get(reqSkill.skill_id);
    const currentProficiency = latest ? latest.proficiency_percentage : null;

    const metrics = calculateSkillMetrics({
      requiredProficiency: reqSkill.required_proficiency,
      importanceWeight: reqSkill.importance_weight,
      currentProficiency
    });

    return {
      skill_id: reqSkill.skill_id,
      skill_name: reqSkill.skill_name,
      category: reqSkill.category,
      description: reqSkill.description,
      importance_weight: reqSkill.importance_weight,
      prerequisite_skill_id: reqSkill.prerequisite_skill_id,
      prerequisite_skill_name: reqSkill.prerequisite_skill_name,
      last_assessed_at: latest ? latest.created_at : null,
      ...metrics
    };
  });

  // Sort by priority_score descending for actionable focus
  const sortedAnalysis = [...skillsAnalysis].sort((a, b) => b.priority_score - a.priority_score);
  const readiness = calculateCareerReadinessFromRows(sortedAnalysis);

  return {
    career,
    readiness,
    skills: sortedAnalysis
  };
}

module.exports = {
  GAP_THRESHOLDS,
  classifySkillStatus,
  calculateSkillMetrics,
  calculateCareerReadinessFromRows,
  getStudentSkillGapAnalysis
};
