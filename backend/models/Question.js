const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  sessionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Session', required: true },
  question: { type: String, required: true },
  answer: { type: String, required: true },
  explanation: { type: String, default: '' },
  isPinned: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Question', QuestionSchema);