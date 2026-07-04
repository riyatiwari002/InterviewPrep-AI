import { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { Link, useNavigate } from 'react-router-dom';
import { Terminal, LogOut } from 'lucide-react';

export default function Navbar({ onAuthOpen }) {
  const { user, logout } = useContext(UserContext);
  const navigate = useNavigate();

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-slate-900 border-b border-slate-800 text-white">
      <Link to="/" className="flex items-center gap-2 font-bold text-xl text-indigo-400">
        <Terminal size={24} /> <span>PrepGenius AI</span>
      </Link>
      <div className="flex gap-4 items-center">
        {user ? (
          <>
            <Link to="/dashboard" className="text-slate-300 hover:text-white transition">Dashboard</Link>
            <span className="text-slate-400">|</span>
            <span className="text-indigo-300 font-medium">{user.name}</span>
            <button onClick={() => { logout(); navigate('/'); }} className="p-2 hover:bg-slate-800 rounded-full text-rose-400 transition">
              <LogOut size={18} />
            </button>
          </>
        ) : (
          <button onClick={onAuthOpen} className="bg-indigo-600 hover:bg-indigo-500 px-5 py-2 rounded-lg font-medium transition">
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
}