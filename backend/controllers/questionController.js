const Question = require('../models/Question');

exports.addQuestion = async (req, res) => {
  try {
    const { sessionId, question, answer } = req.body;
    const newQuestion = new Question({ sessionId, question, answer });
    await newQuestion.save();
    res.status(201).json(newQuestion);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getQuestionsBySession = async (req, res) => {
  try {
    const questions = await Question.find({ sessionId: req.params.sessionId }).sort({ isPinned: -1, createdAt: -1 });
    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.togglePinQuestion = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);
    if (!question) return res.status(404).json({ message: 'Question missing' });
    
    question.isPinned = !question.isPinned;
    await question.save();
    res.json(question);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};