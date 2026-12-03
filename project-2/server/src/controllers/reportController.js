const { sendSuccess } = require('../utils/responseHandler');
const reportService = require('../services/reportService');

function getSkillGapReport(req, res, next) {
  try {
    const report = reportService.buildFullSkillGapReport(req.userId);
    return sendSuccess(res, { report });
  } catch (err) {
    next(err);
  }
}

function getAssessmentReport(req, res, next) {
  try {
    const assessmentId = Number(req.params.id);
    const report = reportService.buildAssessmentReport(req.userId, assessmentId);
    return sendSuccess(res, { report });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getSkillGapReport,
  getAssessmentReport
};
