const express = require('express');
const { requireAuth } = require('../middleware/authMiddleware');
const skillGapController = require('../controllers/skillGapController');

const router = express.Router();

router.get('/', requireAuth, skillGapController.getSkillGap);
router.get('/career-readiness', requireAuth, skillGapController.getCareerReadiness);

module.exports = router;
