const test = require('node:test');
const assert = require('node:assert/strict');
const {
  calculateSkillMetrics,
  calculateCareerReadinessFromRows
} = require('../src/services/skillGapService');
const { orderSkillsWithPrerequisites } = require('../src/services/roadmapService');

test('Skill proficiency & gap calculation - Requirement Met', () => {
  const res = calculateSkillMetrics({
    requiredProficiency: 80,
    importanceWeight: 9,
    currentProficiency: 85
  });
  assert.equal(res.skill_gap, 0);
  assert.equal(res.status, 'Requirement Met');
  assert.equal(res.priority_score, 0);
});

test('Skill gap calculation - Needs Improvement (<= 25)', () => {
  const res = calculateSkillMetrics({
    requiredProficiency: 80,
    importanceWeight: 10,
    currentProficiency: 60
  });
  assert.equal(res.skill_gap, 20);
  assert.equal(res.status, 'Needs Improvement');
  assert.equal(res.priority_score, 2);
});

test('Skill gap calculation - Major Skill Gap (> 25)', () => {
  const res = calculateSkillMetrics({
    requiredProficiency: 85,
    importanceWeight: 8,
    currentProficiency: 40
  });
  assert.equal(res.skill_gap, 45);
  assert.equal(res.status, 'Major Skill Gap');
  assert.equal(res.priority_score, 3.6);
});

test('Unassessed skill is never treated as 0 proficiency', () => {
  const res = calculateSkillMetrics({
    requiredProficiency: 80,
    importanceWeight: 9,
    currentProficiency: null
  });
  assert.equal(res.current_proficiency, null);
  assert.equal(res.skill_gap, null);
  assert.equal(res.status, 'Not Assessed');
});

test('Weighted Career Readiness excludes unassessed skills and marks provisional', () => {
  const rows = [
    { current_proficiency: 80, importance_weight: 10, status: 'Requirement Met' },
    { current_proficiency: 50, importance_weight: 5, status: 'Major Skill Gap' },
    { current_proficiency: null, importance_weight: 8, status: 'Not Assessed' }
  ];
  const readiness = calculateCareerReadinessFromRows(rows);
  // (80*10 + 50*5) / (10 + 5) = 1050 / 15 = 70
  assert.equal(readiness.readiness_score, 70);
  assert.equal(readiness.is_provisional, true);
  assert.equal(readiness.assessed_count, 2);
  assert.equal(readiness.unassessed_count, 1);
  assert.equal(readiness.coverage_percentage, 66.67);
});

test('Roadmap topological sorting places prerequisite skills first', () => {
  const items = [
    { skill_id: 3, skill_name: 'React', priority_score: 5.0, prerequisite_skill_id: 2 },
    { skill_id: 2, skill_name: 'JavaScript', priority_score: 3.0, prerequisite_skill_id: 1 },
    { skill_id: 1, skill_name: 'HTML/CSS', priority_score: 1.0, prerequisite_skill_id: null }
  ];
  const ordered = orderSkillsWithPrerequisites(items);
  assert.deepEqual(
    ordered.map((i) => i.skill_id),
    [1, 2, 3]
  );
});
