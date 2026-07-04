import { useState } from 'react';
import { X } from 'lucide-react';

export default function SessionModal({ isOpen, onClose, onCreate }) {
  const [role, setRole] = useState('');
  const [experience, setExperience] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreate(role, experience);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 relative text-white">
        <button onClick={onClose} className="absolute right-4 top-4 text-slate-400 hover:text-white">
          <X size={20} />
        </button>
        <h2 className="text-xl font-bold mb-4">Start New Prep Session</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1">Target Job Role</label>
            <input type="text" placeholder="e.g. Frontend Engineer" required className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 focus:border-indigo-500 outline-none" value={role} onChange={e => setRole(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Experience Level</label>
            <select className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 focus:border-indigo-500 outline-none text-slate-300" value={experience} onChange={e => setExperience(e.target.value)} required>
              <option value="">Select Level</option>
              <option value="Junior (0-2 years)">Junior (0-2 years)</option>
              <option value="Mid-Level (2-5 years)">Mid-Level (2-5 years)</option>
              <option value="Senior (5+ years)">Senior (5+ years)</option>
            </select>
          </div>
          <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 py-2.5 rounded-lg font-semibold transition">
            Initialize AI Simulator
          </button>
        </form>
      </div>
    </div>
  );
}