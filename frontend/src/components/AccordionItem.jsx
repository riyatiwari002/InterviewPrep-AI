import { useState } from 'react';
import { ChevronDown, ChevronUp, Pin, Sparkles } from 'lucide-react';

export default function AccordionItem({ item, onPin, onExplain }) {
  const [isOpen, setIsOpen] = useState(false);
  const [loadingExplanation, setLoadingExplanation] = useState(false);

  const handleExplain = async (e) => {
    e.stopPropagation();
    setLoadingExplanation(true);
    await onExplain(item._id, item.question);
    setLoadingExplanation(false);
  };

  return (
    <div className={`border rounded-xl transition ${item.isPinned ? 'border-amber-500/50 bg-slate-900/80' : 'border-slate-800 bg-slate-900'}`}>
      <div className="p-4 flex justify-between items-center cursor-pointer gap-4" onClick={() => setIsOpen(!isOpen)}>
        <div className="flex items-center gap-3">
          <button onClick={(e) => { e.stopPropagation(); onPin(item._id); }} className={`transition ${item.isPinned ? 'text-amber-400' : 'text-slate-500 hover:text-slate-300'}`}>
            <Pin size={18} fill={item.isPinned ? "currentColor" : "none"} />
          </button>
          <h3 className="font-medium text-slate-200">{item.question}</h3>
        </div>
        <div className="text-slate-400 flex items-center gap-2">
          {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </div>

      {isOpen && (
        <div className="p-4 border-t border-slate-800 bg-slate-950/50 text-slate-300 space-y-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 block mb-1">Suggested System Answer</span>
            <p className="leading-relaxed text-slate-300">{item.answer}</p>
          </div>
          
          {item.explanation ? (
            <div className="p-3 bg-indigo-950/30 border border-indigo-900/50 rounded-lg">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1 mb-1">
                <Sparkles size={12} /> Dynamic Concept Breakdown
              </span>
              <p className="text-sm leading-relaxed text-slate-300">{item.explanation}</p>
            </div>
          ) : (
            <button onClick={handleExplain} disabled={loadingExplanation} className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-semibold bg-indigo-500/10 px-3 py-1.5 rounded-md transition">
              {loadingExplanation ? 'Analyzing Concept...' : 'Explain Core Concept'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}