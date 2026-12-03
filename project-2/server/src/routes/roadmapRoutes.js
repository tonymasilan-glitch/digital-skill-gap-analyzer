const express = require('express');
const { requireAuth } = require('../middleware/authMiddleware');
const roadmapController = require('../controllers/roadmapController');

const router = express.Router();

router.get('/', requireAuth, roadmapController.getRoadmap);
router.post('/generate', requireAuth, roadmapController.generateRoadmap);
router.put('/tasks/:id', requireAuth, roadmapController.updateTask);
router.patch('/tasks/:id/progress', requireAuth, roadmapController.updateTask);

module.exports = router;
