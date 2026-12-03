const express = require('express');
const { requireAuth } = require('../middleware/authMiddleware');
const careerController = require('../controllers/careerController');

const router = express.Router();

// Public career listing for landing page preview & authenticated selection
router.get('/', careerController.listCareers);
router.get('/:id', careerController.getCareerDetails);
router.put('/selected', requireAuth, careerController.selectCareer);

module.exports = router;
