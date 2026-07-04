const express = require('express');
const router = express.Router();
const { addQuestion, getQuestionsBySession, togglePinQuestion } = require('../controllers/questionController');
const authMiddleware = require('../middleware/authMiddleware');

// सभी क्वेश्चन्स रूट्स प्रोटेक्टेड हैं
router.use(authMiddleware);

// @route   POST /api/questions
router.post('/', addQuestion);

// @route   GET /api/questions/session/:sessionId
router.get('/session/:sessionId', getQuestionsBySession);

// @route   PUT /api/questions/:id/pin
router.put('/:id/pin', togglePinQuestion);

module.exports = router;