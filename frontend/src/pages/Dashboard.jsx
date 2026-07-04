import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../utils/api';
import SessionModal from '../components/SessionModal';
import { Plus, Briefcase, Calendar, Trash2 } from 'lucide-react';

export default function Dashboard() {
  const [sessions, setSessions] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const fetchSessions = async () => {
    try {
      const { data } = await API.get('/sessions');
      setSessions(data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchSessions(); }, []);

  const handleCreateSession = async (role, experience) => {
    try {
      const { data } = await API.post('/sessions', { role, experience });
      navigate(`/session/${data._id}`);
    } catch (err) { console.error(err); }
  };

  const handleDeleteSession = async (id, e) => {
    e.stopPropagation();
    if (!confirm('Delete session permanently?')) return;
    try {
      await API.delete(`/sessions/${id}`);
      fetchSessions();
    } catch (err) { console.error(err); }
  };

  return (
    <div className="min-h-[calc(100vh-73px)] bg-slate-950 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-black">Your Sessions</h1>
            <p className="text-slate-400 text-sm">Review historical generations or deploy runtime agents.</p>
          </div>
          <button onClick={() => setIsModalOpen(true)} className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2.5 rounded-lg font-medium flex items-center gap-1.5 transition">
            <Plus size={18} /> New Track
          </button>
        </div>

        {sessions.length === 0 ? (
          <div className="border border-dashed border-slate-800 text-center py-16 rounded-xl text-slate-500">No session metrics found. Deploy your first workspace card.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sessions.map(s => (
              <div key={s._id} onClick={() => navigate(`/session/${s._id}`)} className="bg-slate-900 border border-slate-800 p-5 rounded-xl cursor-pointer hover:border-slate-700 transition flex flex-col justify-between group relative">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg"><Briefcase size={20} /></span>
                    <button onClick={(e) => handleDeleteSession(s._id, e)} className="text-slate-500 hover:text-rose-400 transition opacity-0 group-hover:opacity-100">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <h3 className="font-bold text-lg text-slate-200">{s.role}</h3>
                  <p className="text-sm text-slate-400 mt-1">{s.experience}</p>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-500 mt-4 border-t border-slate-800 pt-3">
                  <Calendar size={12} /> {new Date(s.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <SessionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onCreate={handleCreateSession} />
    </div>
  );
}