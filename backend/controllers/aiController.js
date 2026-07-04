const { GoogleGenAI } = require('@google/genai');
const Question = require('../models/Question');
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

exports.generateQuestions = async (req, res) => {
  try {
    const { role, experience, sessionId } = req.body;
    const prompt = `Generate 5 technical interview questions and answers for a ${role} with ${experience} of experience. Return ONLY a valid JSON array matching this format: [{"question": "...", "answer": "..."}]. Do not include markdown code block styling or text wrapping outside the array.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const cleanText = response.text.replace(/```json|```/g, '').trim();
    const data = JSON.parse(cleanText);

    const savedQuestions = [];
    for (let item of data) {
      const q = new Question({ sessionId, question: item.question, answer: item.answer });
      await q.save();
      savedQuestions.push(q);
    }

    res.json(savedQuestions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.explainConcept = async (req, res) => {
  try {
    const { questionId, questionText } = req.body;
    const prompt = `Break down the primary concept behind the following technical technical question in simple steps: "${questionText}". Provide a clean, insightful explanation under 150 words.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const explanation = response.text;
    const updatedQuestion = await Question.findByIdAndUpdate(questionId, { explanation }, { new: true });
    res.json(updatedQuestion);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};