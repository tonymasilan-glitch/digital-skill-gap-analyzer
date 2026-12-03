const { db } = require('../config/database');
const { sendSuccess, sendError } = require('../utils/responseHandler');

function listCareers(req, res) {
  const careers = db
    .prepare(
      `SELECT
        c.*,
        COUNT(cs.id) AS required_skills_count
      FROM careers c
      LEFT JOIN career_skills cs ON cs.career_id = c.id
      GROUP BY c.id
      ORDER BY c.id ASC`
    )
    .all();

  return sendSuccess(res, { careers });
}

function getCareerDetails(req, res) {
  const careerId = Number(req.params.id);
  const career = db.prepare('SELECT * FROM careers WHERE id = ?').get(careerId);

  if (!career) {
    return sendError(res, 'Career path not found.', 404);
  }

  const skills = db
    .prepare(
      `SELECT
        cs.id,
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

  return sendSuccess(res, { career, skills });
}

function selectCareer(req, res) {
  const careerId = Number(req.body.career_id);
  const career = db.prepare('SELECT * FROM careers WHERE id = ?').get(careerId);

  if (!career) {
    return sendError(res, 'Invalid career selected.', 400);
  }

  // Changing career preserves all historical assessment_results
  db.prepare(
    `UPDATE student_profiles
     SET selected_career_id = ?, updated_at = CURRENT_TIMESTAMP
     WHERE user_id = ?`
  ).run(careerId, req.userId);

  return sendSuccess(res, { selected_career: career }, `Target career updated to ${career.title}.`);
}

module.exports = {
  listCareers,
  getCareerDetails,
  selectCareer
};
