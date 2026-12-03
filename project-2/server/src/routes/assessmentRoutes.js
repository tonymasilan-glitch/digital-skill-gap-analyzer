const express = require('express');
const { requireAuth } = require('../middleware/authMiddleware');
const assessmentController = require('../controllers/assessmentController');

const router = express.Router();

router.get('/', requireAuth, assessmentController.getAssessmentOverview);
router.post('/start', requireAuth, assessmentController.startAssessment);
router.get('/history', requireAuth, assessmentController.getHistory);
router.get('/results/:id', requireAuth, assessmentController.getResultById);
router.get('/:id/questions', requireAuth, assessmentController.getQuestions);
router.post('/:id/submit', requireAuth, assessmentController.submitAssessment);

module.exports = router;
