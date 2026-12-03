const express = require('express');
const { requireAuth } = require('../middleware/authMiddleware');
const recommendationController = require('../controllers/recommendationController');

const router = express.Router();

router.get('/', requireAuth, recommendationController.getRecommendations);

module.exports = router;
