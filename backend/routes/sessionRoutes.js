const express = require('express');
const router = express.Router();
const { createSession, getSessions, getSessionById, deleteSession } = require('../controllers/sessionController');
const authMiddleware = require('../middleware/authMiddleware');

// सभी सेशन्स रूट्स के लिए ऑथेंटिकेशन अनिवार्य है
router.use(authMiddleware);

// @route   POST /api/sessions
router.post('/', createSession);

// @route   GET /api/sessions
router.get('/', getSessions);

// @route   GET /api/sessions/:id
router.get('/:id', getSessionById);

// @route   DELETE /api/sessions/:id
router.delete('/:id', deleteSession);

module.exports = router;