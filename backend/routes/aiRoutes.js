const express = require('express');
const router = express.Router();
const { generateQuestions, explainConcept } = require('../controllers/aiController');
const authMiddleware = require('../middleware/authMiddleware');

// AI ऑपरेशन्स के लिए यूज़र टोकन होना ज़रूरी है
router.use(authMiddleware);

// @route   POST /api/ai/generate
router.post('/generate', generateQuestions);

// @route   POST /api/ai/explain
router.post('/explain', explainConcept);

module.exports = router;