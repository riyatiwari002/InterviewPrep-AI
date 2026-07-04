import { useState, useContext } from 'react';
import { UserContext } from '../context/UserContext';
import API from '../utils/api';
import { X } from 'lucide-react';

export default function AuthModal({ isOpen, onClose }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const { setUser } = useContext(UserContext);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const endpoint = isSignUp ? '/auth/signup' : '/auth/login';
      const { data } = await API.post(endpoint, form);
      localStorage.setItem('token', data.token);
      setUser(data.user);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication error failed.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 relative text-white">
        <button onClick={onClose} className="absolute right-4 top-4 text-slate-400 hover:text-white">
          <X size={20} />
        </button>
        <h2 className="text-2xl font-bold mb-4">{isSignUp ? 'Create Account' : 'Welcome Back'}</h2>
        {error && <p className="text-rose-400 text-sm mb-3">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <div>
              <label className="block text-sm text-slate-400 mb-1">Full Name</label>
              <input type="text" required className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 focus:border-indigo-500 outline-none" onChange={e => setForm({...form, name: e.target.value})} />
            </div>
          )}
          <div>
            <label className="block text-sm text-slate-400 mb-1">Email Address</label>
            <input type="email" required className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 focus:border-indigo-500 outline-none" onChange={e => setForm({...form, email: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Password</label>
            <input type="password" required className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 focus:border-indigo-500 outline-none" onChange={e => setForm({...form, password: e.target.value})} />
          </div>
          <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 py-2.5 rounded-lg font-semibold mt-2 transition">
            {isSignUp ? 'Sign Up' : 'Sign In'}
          </button>
        </form>
        <p className="text-sm text-slate-400 mt-4 text-center">
          {isSignUp ? 'Already have an account?' : 'New here?'} 
          <button onClick={() => setIsSignUp(!isSignUp)} className="text-indigo-400 ml-1 hover:underline">
            {isSignUp ? 'Login' : 'Create one'}
          </button>
        </p>
      </div>
    </div>
  );
}