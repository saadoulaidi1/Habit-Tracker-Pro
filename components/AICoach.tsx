import React, { useState } from 'react';
import { Habit } from '../types';
import { getHabitAdvice } from '../services/geminiService';
import { Sparkles, Bot, MessageSquareQuote, Loader2 } from 'lucide-react';

interface AICoachProps {
  habits: Habit[];
}

const AICoach: React.FC<AICoachProps> = ({ habits }) => {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetAdvice = async () => {
    setLoading(true);
    const result = await getHabitAdvice(habits);
    setAdvice(result);
    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-full mb-4">
            <Sparkles className="text-indigo-600 w-8 h-8" />
        </div>
        <h2 className="text-3xl font-bold font-serif text-slate-800">Intelligent Habit Monitor</h2>
        <p className="text-slate-500 max-w-lg mx-auto">
          Connect with Gemini AI to analyze your habit patterns, identify weak spots, and get personalized motivation.
        </p>
      </div>

      <div className="flex justify-center">
        <button
          onClick={handleGetAdvice}
          disabled={loading}
          className="relative group bg-slate-900 hover:bg-slate-800 text-white px-8 py-3 rounded-full font-medium transition-all shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {loading ? (
             <>
                <Loader2 className="animate-spin w-5 h-5" />
                Analyzing Patterns...
             </>
          ) : (
             <>
                <Bot className="w-5 h-5" />
                Generate Insights
             </>
          )}
          <div className="absolute inset-0 rounded-full ring-2 ring-white/20 group-hover:ring-white/40 transition-all" />
        </button>
      </div>

      {advice && (
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden animate-fade-in-up">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-1"></div>
          <div className="p-8">
            <div className="flex items-start gap-4">
              <MessageSquareQuote className="text-indigo-400 w-10 h-10 flex-shrink-0" />
              <div className="prose prose-slate max-w-none">
                <h3 className="text-lg font-semibold text-slate-800 mb-2">Coach's Analysis</h3>
                <div className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                  {advice}
                </div>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-slate-100 flex justify-between items-center text-sm text-slate-400">
               <span>Powered by Gemini 2.5 Flash</span>
               <span>{new Date().toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      )}

      {/* Placeholder visuals if no advice yet */}
      {!advice && !loading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 opacity-50 select-none pointer-events-none filter blur-[1px]">
            {[1, 2, 3].map((i) => (
                <div key={i} className="bg-slate-50 h-32 rounded-xl border border-slate-200"></div>
            ))}
        </div>
      )}
    </div>
  );
};

export default AICoach;
