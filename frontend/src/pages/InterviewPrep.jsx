import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../utils/api';
import AccordionItem from '../components/AccordionItem';
import { ArrowLeft, Sparkles, Loader2 } from 'lucide-react';

export default function InterviewPrep() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [session, setSession] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [generating, setGenerating] = useState(false);
  const [visibleCount, setVisibleCount] = useState(5);

  const fetchData = async () => {
    try {
      const sRes = await API.get(`/sessions/${id}`);
      setSession(sRes.data);
      const qRes = await API.get(`/questions/session/${id}`);
      setQuestions(qRes.data);
    } catch (err) { navigate('/dashboard'); }
  };

  useEffect(() => { fetchData(); }, [id]);

  const handleGenerateQuestions = async () => {
    setGenerating(true);
    try {
      await API.post('/ai/generate', { role: session.role, experience: session.experience, sessionId: id });
      fetchData();
    } catch (err) { console.error(err); }
    setGenerating(false);
  };

  const handlePin = async (qId) => {
    try {
      await API.put(`/questions/${qId}/pin`);
      fetchData();
    } catch (err) { console.error(err); }
  };

  const handleExplain = async (qId, questionText) => {
    try {
      const { data } = await API.post('/ai/explain', { questionId: qId, questionText });
      setQuestions(questions.map(q => q._id === qId ? data : q));
    } catch (err) { console.error(err); }
  };

  if (!session) return <div className="text-white p-8">Initializing target scope...</div>;

  return (
    <div className="min-h-[calc(100vh-73px)] bg-slate-950 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <button onClick={() => navigate('/dashboard')} className="flex items-center gap-1.5 text-slate-400 hover:text-white mb-6 text-sm transition">
          <ArrowLeft size={16} /> Return to Workspace
        </button>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-black text-slate-100">{session.role}</h1>
            <p className="text-slate-400 text-sm mt-0.5">Focus Track Level: {session.experience}</p>
          </div>
          <button onClick={handleGenerateQuestions} disabled={generating} className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 transition shrink-0">
            {generating ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />}
            {questions.length > 0 ? 'Generate More' : 'Trigger AI Diagnostics'}
          </button>
        </div>

        <div className="space-y-3">
          {questions.slice(0, visibleCount).map(q => (
            <AccordionItem key={q._id} item={q} onPin={handlePin} onExplain={handleExplain} />
          ))}
        </div>

        {questions.length > visibleCount && (
          <div className="text-center mt-6">
            <button onClick={() => setVisibleCount(p => p + 5)} className="bg-slate-900 hover:bg-slate-800 border border-slate-800 px-6 py-2 rounded-lg text-sm text-slate-300 font-medium transition">
              Load More Questions
            </button>
          </div>
        )}
      </div>
    </div>
  );
}