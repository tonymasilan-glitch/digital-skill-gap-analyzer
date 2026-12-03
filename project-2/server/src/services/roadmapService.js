const { db } = require('../config/database');
const { getRecommendationsForStudent } = require('./recommendationService');

/**
 * Topologically orders skills so prerequisites appear before dependent skills,
 * while preserving descending priority_score among unlocked skills.
 */
function orderSkillsWithPrerequisites(skillItems) {
  const byId = new Map(skillItems.map((item) => [item.skill_id, item]));
  const visited = new Set();
  const ordered = [];

  // Sort candidates by highest priority first
  const sortedCandidates = [...skillItems].sort((a, b) => b.priority_score - a.priority_score);

  function visit(item) {
    if (visited.has(item.skill_id)) return;
    visited.add(item.skill_id);

    // If prerequisite is also in the gap list, visit it first
    const prereqId = item.prerequisite_skill_id;
    if (prereqId && byId.has(prereqId) && !visited.has(prereqId)) {
      visit(byId.get(prereqId));
    }

    ordered.push(item);
  }

  for (const item of sortedCandidates) {
    visit(item);
  }

  return ordered;
}

function addDaysISO(baseDate, daysToAdd) {
  const d = new Date(baseDate);
  d.setDate(d.getDate() + daysToAdd);
  return d.toISOString().split('T')[0];
}

function getActiveRoadmap(userId, careerId) {
  const roadmap = db
    .prepare(
      `SELECT lr.*, c.title AS career_title
       FROM learning_roadmaps lr
       JOIN careers c ON c.id = lr.career_id
       WHERE lr.user_id = ? AND lr.career_id = ? AND lr.status = 'active'
       ORDER BY lr.id DESC LIMIT 1`
    )
    .get(userId, careerId);

  if (!roadmap) {
    return null;
  }

  const tasks = db
    .prepare(
      `SELECT
        rt.*,
        s.name AS skill_name,
        s.category AS skill_category,
        res.title AS resource_title,
        res.url AS resource_url,
        res.resource_type,
        res.difficulty AS resource_difficulty
      FROM roadmap_tasks rt
      JOIN skills s ON s.id = rt.skill_id
      LEFT JOIN learning_resources res ON res.id = rt.resource_id
      WHERE rt.roadmap_id = ?
      ORDER BY rt.priority_order ASC`
    )
    .all(roadmap.id);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === 'completed').length;
  const overallProgress =
    totalTasks > 0
      ? Math.round(tasks.reduce((sum, t) => sum + t.completion_percentage, 0) / totalTasks)
      : 0;

  return {
    ...roadmap,
    summary: {
      total_tasks: totalTasks,
      completed_tasks: completedTasks,
      overall_progress: overallProgress
    },
    tasks
  };
}

function generatePersonalizedRoadmap(userId, careerId) {
  const recData = getRecommendationsForStudent(userId, careerId);
  if (!recData) {
    const err = new Error('Career not found for roadmap generation.');
    err.statusCode = 404;
    throw err;
  }

  // Enrich with prerequisite_skill_id from career_skills
  const prereqRows = db
    .prepare('SELECT skill_id, prerequisite_skill_id FROM career_skills WHERE career_id = ?')
    .all(careerId);
  const prereqMap = new Map(prereqRows.map((r) => [r.skill_id, r.prerequisite_skill_id]));

  const gapItems = recData.recommendations.map((rec) => ({
    ...rec,
    prerequisite_skill_id: prereqMap.get(rec.skill_id) || null
  }));

  const orderedItems = orderSkillsWithPrerequisites(gapItems);

  // Preserve previous task progress by skill_id if an active roadmap already exists
  const existingRoadmap = getActiveRoadmap(userId, careerId);
  const previousProgressMap = new Map();
  if (existingRoadmap) {
    for (const task of existingRoadmap.tasks) {
      previousProgressMap.set(task.skill_id, {
        status: task.status,
        completion_percentage: task.completion_percentage
      });
    }
  }

  const runGeneration = db.transaction(() => {
    if (existingRoadmap) {
      db.prepare(`UPDATE learning_roadmaps SET status = 'archived', updated_at = CURRENT_TIMESTAMP WHERE id = ?`).run(
        existingRoadmap.id
      );
    }

    const title = `${recData.career.title} Personalized Learning Roadmap`;
    const info = db
      .prepare('INSERT INTO learning_roadmaps (user_id, career_id, title, status) VALUES (?, ?, ?, ?)')
      .run(userId, careerId, title, 'active');

    const newRoadmapId = Number(info.lastInsertRowid);
    const insertTaskStmt = db.prepare(
      `INSERT INTO roadmap_tasks
       (roadmap_id, skill_id, resource_id, priority_order, learning_objectives, estimated_hours, start_date, target_date, status, completion_percentage)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );

    const today = new Date();
    let dayOffset = 0;

    orderedItems.forEach((item, index) => {
      const topResource = item.resources[0] || null;
      const estimatedHours = topResource ? topResource.estimated_hours : 6;
      const durationDays = Math.max(3, Math.ceil(estimatedHours / 2));

      const startDate = addDaysISO(today, dayOffset);
      const targetDate = addDaysISO(today, dayOffset + durationDays);
      dayOffset += durationDays;

      const prev = previousProgressMap.get(item.skill_id);
      const status = prev ? prev.status : 'pending';
      const completionPct = prev ? prev.completion_percentage : 0;

      const targetText =
        item.current_proficiency === null
          ? `Complete baseline assessment and achieve >= ${item.required_proficiency}% proficiency in ${item.skill_name}.`
          : `Raise ${item.skill_name} proficiency from ${item.current_proficiency}% to >= ${item.required_proficiency}%.`;

      insertTaskStmt.run(
        newRoadmapId,
        item.skill_id,
        topResource ? topResource.id : null,
        index + 1,
        targetText,
        estimatedHours,
        startDate,
        targetDate,
        status,
        completionPct
      );
    });
  });

  runGeneration();
  return getActiveRoadmap(userId, careerId);
}

function updateRoadmapTask(userId, taskId, { status, completion_percentage }) {
  const task = db
    .prepare(
      `SELECT rt.*
       FROM roadmap_tasks rt
       JOIN learning_roadmaps lr ON lr.id = rt.roadmap_id
       WHERE rt.id = ? AND lr.user_id = ?`
    )
    .get(taskId, userId);

  if (!task) {
    const err = new Error('Roadmap task not found.');
    err.statusCode = 404;
    throw err;
  }

  let nextStatus = status || task.status;
  let nextPct =
    completion_percentage !== undefined ? Number(completion_percentage) : task.completion_percentage;

  if (nextStatus === 'completed') {
    nextPct = 100;
  } else if (nextPct === 100) {
    nextStatus = 'completed';
  } else if (nextPct > 0 && nextStatus === 'pending') {
    nextStatus = 'in_progress';
  } else if (nextStatus === 'pending') {
    nextPct = 0;
  }

  db.prepare('UPDATE roadmap_tasks SET status = ?, completion_percentage = ? WHERE id = ?').run(
    nextStatus,
    nextPct,
    taskId
  );

  db.prepare('UPDATE learning_roadmaps SET updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(
    task.roadmap_id
  );

  return db
    .prepare(
      `SELECT rt.*, s.name AS skill_name
       FROM roadmap_tasks rt
       JOIN skills s ON s.id = rt.skill_id
       WHERE rt.id = ?`
    )
    .get(taskId);
}

module.exports = {
  orderSkillsWithPrerequisites,
  getActiveRoadmap,
  generatePersonalizedRoadmap,
  updateRoadmapTask
};
