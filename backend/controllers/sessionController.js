const Session = require('../models/Session');
const Question = require('../models/Question');

exports.createSession = async (req, res) => {
  try {
    const { role, experience } = req.body;
    const newSession = new Session({ userId: req.user.id, role, experience });
    await newSession.save();
    res.status(201).json(newSession);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getSessions = async (req, res) => {
  try {
    const sessions = await Session.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getSessionById = async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);
    if (!session) return res.status(404).json({ message: 'Session not found' });
    res.json(session);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteSession = async (req, res) => {
  try {
    await Session.findByIdAndDelete(req.params.id);
    await Question.deleteMany({ sessionId: req.params.id });
    res.json({ message: 'Session removed successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};