const express = require('express');
const { requireAuth } = require('../middleware/authMiddleware');
const reportController = require('../controllers/reportController');

const router = express.Router();

router.get('/skill-gap', requireAuth, reportController.getSkillGapReport);
router.get('/assessment/:id', requireAuth, reportController.getAssessmentReport);

module.exports = router;
