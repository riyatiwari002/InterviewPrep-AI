import { ArrowRight, Cpu, ShieldCheck, Layers } from 'lucide-react';

export default function Landing({ onAuthOpen }) {
  return (
    <div className="min-h-[calc(100vh-73px)] bg-slate-950 text-white flex flex-col items-center justify-center px-6 text-center">
      <div className="absolute top-20 w-72 h-72 bg-indigo-600/10 rounded-full filter blur-3xl"></div>
      <h1 className="text-5xl md:text-6xl font-black tracking-tight max-w-3xl leading-tight mb-6">
        Master Technical Interviews Using <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Generative AI</span>
      </h1>
      <p className="text-slate-400 text-lg md:text-xl max-w-2xl mb-8">
        Generate custom mock sessions, evaluate structural answers, and breakdown complex algorithmic workflows dynamically tailored to your track level.
      </p>
      <button onClick={onAuthOpen} className="group bg-indigo-600 hover:bg-indigo-500 px-8 py-4 rounded-xl font-semibold flex items-center gap-2 transition text-lg shadow-xl shadow-indigo-600/20">
        Get Started Free <ArrowRight className="group-hover:translate-x-1 transition" size={20} />
      </button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mt-20 relative z-10">
        <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-xl text-left">
          <Cpu className="text-indigo-400 mb-3" size={28} />
          <h3 className="font-bold text-lg mb-2">Gemini 2.5 Architecture</h3>
          <p className="text-slate-400 text-sm">Instantly creates specific domain test configurations across framework configurations.</p>
        </div>
        <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-xl text-left">
          <Layers className="text-indigo-400 mb-3" size={28} />
          <h3 className="font-bold text-lg mb-2">Accordion Study Engine</h3>
          <p className="text-slate-400 text-sm">Keep review sessions clean, managing answers and nested concept summaries on-demand.</p>
        </div>
        <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-xl text-left">
          <ShieldCheck className="text-indigo-400 mb-3" size={28} />
          <h3 className="font-bold text-lg mb-2">Pinned Progress Maps</h3>
          <p className="text-slate-400 text-sm">Pin critical logic exceptions to global session states for dedicated targeted tracking.</p>
        </div>
      </div>
    </div>
  );
}