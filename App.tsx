import React, { useState, useEffect } from 'react';
import { Habit, ViewState, Category } from './types';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import Analytics from './components/Analytics';
import AICoach from './components/AICoach';
import { Plus, X } from 'lucide-react';

// Default initial data for demo purposes
const DEFAULT_HABITS: Habit[] = [
  { id: '1', name: 'Morning Meditation', category: 'Wellness', color: '#6366f1', completedDates: [], streak: 3 },
  { id: '2', name: 'Read 30 Mins', category: 'Growth', color: '#ec4899', completedDates: [], streak: 12 },
  { id: '3', name: 'Drink 3L Water', category: 'Health', color: '#10b981', completedDates: [], streak: 0 },
  { id: '4', name: 'Workout', category: 'Health', color: '#f59e0b', completedDates: [], streak: 5 },
];

const CATEGORIES: Category[] = [
  { id: '1', name: 'Wellness', color: '#6366f1' },
  { id: '2', name: 'Health', color: '#10b981' },
  { id: '3', name: 'Growth', color: '#ec4899' },
  { id: '4', name: 'Productivity', color: '#f59e0b' },
];

function App() {
  const [view, setView] = useState<ViewState>('dashboard');
  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem('zenith_habits');
    return saved ? JSON.parse(saved) : DEFAULT_HABITS;
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitCategory, setNewHabitCategory] = useState(CATEGORIES[0].name);

  useEffect(() => {
    localStorage.setItem('zenith_habits', JSON.stringify(habits));
  }, [habits]);

  const toggleHabit = (id: string, date: string) => {
    setHabits(prev => prev.map(h => {
      if (h.id !== id) return h;
      
      const isCompleted = h.completedDates.includes(date);
      let newDates: string[];
      
      if (isCompleted) {
        newDates = h.completedDates.filter(d => d !== date);
      } else {
        newDates = [...h.completedDates, date];
      }

      // Simple streak calculation (re-calculate based on dates)
      // Sort dates, check consecutive days backwards from today
      const sorted = [...newDates].sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
      let currentStreak = 0;
      let checkDate = new Date();
      checkDate.setHours(0,0,0,0);
      
      // Check if completed today, if not check yesterday
      const todayStr = checkDate.toISOString().split('T')[0];
      const hasDoneToday = newDates.includes(todayStr);
      
      // If we haven't done it today, the streak is based on yesterday, 
      // but if we toggle OFF today, we need to re-calc.
      // For simplicity in this demo: we just count consecutive days present in the array going back from today/yesterday.
      
      // Re-calc simple logic:
      let streak = 0;
      const today = new Date().toISOString().split('T')[0];
      if (newDates.includes(today)) {
          streak = 1;
          let d = new Date();
          while (true) {
              d.setDate(d.getDate() - 1);
              const iso = d.toISOString().split('T')[0];
              if (newDates.includes(iso)) streak++;
              else break;
          }
      } else {
           // check if yesterday was done
          let d = new Date();
          d.setDate(d.getDate() - 1);
          const yest = d.toISOString().split('T')[0];
          if (newDates.includes(yest)) {
             streak = 0; // Current streak is 0 if not done today? Or should it persist? 
             // Usually streaks persist until the day ends. Let's assume streak is "active run".
             // Let's count back from yesterday for the stored value.
              let d2 = new Date();
              d2.setDate(d2.getDate() - 1);
              while (true) {
                  const iso = d2.toISOString().split('T')[0];
                  if (newDates.includes(iso)) streak++;
                  else break;
                  d2.setDate(d2.getDate() - 1);
              }
          }
      }

      return {
        ...h,
        completedDates: newDates,
        streak: streak
      };
    }));
  };

  const addHabit = () => {
    if (!newHabitName.trim()) return;
    
    const category = CATEGORIES.find(c => c.name === newHabitCategory) || CATEGORIES[0];
    
    const newHabit: Habit = {
      id: Date.now().toString(),
      name: newHabitName,
      category: category.name,
      color: category.color,
      completedDates: [],
      streak: 0
    };
    
    setHabits([...habits, newHabit]);
    setNewHabitName('');
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-20 md:pb-0">
      
      {/* Mobile Header */}
      <div className="md:hidden bg-white p-4 sticky top-0 z-30 shadow-sm border-b border-slate-100 flex justify-between items-center">
        <h1 className="text-xl font-bold font-serif text-slate-800 tracking-tight">ZENITH.</h1>
        <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold text-xs">
          JD
        </div>
      </div>

      <div className="flex max-w-7xl mx-auto">
        {/* Sidebar (Desktop) */}
        <aside className="hidden md:flex flex-col w-64 h-screen sticky top-0 p-6 border-r border-slate-200 bg-white">
          <div className="mb-10 px-2">
            <h1 className="text-3xl font-bold font-serif text-slate-800 tracking-tight">ZENITH.</h1>
            <p className="text-xs text-slate-400 mt-1 tracking-widest uppercase">Habit Tracking System</p>
          </div>
          
          <Navigation currentView={view} onChange={setView} />
          
          <div className="mt-auto p-4 bg-slate-50 rounded-xl border border-slate-100">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">JD</div>
               <div>
                 <div className="text-sm font-bold text-slate-800">Jane Doe</div>
                 <div className="text-xs text-slate-500">Pro Member</div>
               </div>
             </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 lg:p-12 max-w-5xl mx-auto w-full">
          {view === 'dashboard' && (
            <div className="animate-fade-in">
               <Dashboard 
                  habits={habits} 
                  onToggleHabit={toggleHabit} 
                  onAddHabit={() => setIsModalOpen(true)} 
                />
            </div>
          )}
          {view === 'analytics' && (
            <div className="animate-fade-in">
              <Analytics habits={habits} />
            </div>
          )}
          {view === 'coach' && (
             <div className="animate-fade-in pt-8">
               <AICoach habits={habits} />
             </div>
          )}
           {view === 'journal' && (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4 animate-fade-in">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                 <Plus className="text-slate-400" />
              </div>
              <h2 className="text-2xl font-serif font-bold text-slate-800">Journal Feature Coming Soon</h2>
              <p className="text-slate-500 max-w-md">We are building a reflective space for you to document your journey alongside your data.</p>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Navigation */}
      <Navigation currentView={view} onChange={setView} />

      {/* Add Habit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm transition-opacity">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl scale-100 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-serif font-bold text-slate-800">New Habit</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={24} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Habit Name</label>
                <input 
                  type="text" 
                  value={newHabitName}
                  onChange={(e) => setNewHabitName(e.target.value)}
                  placeholder="e.g., Read 10 pages" 
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  autoFocus
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                <div className="grid grid-cols-2 gap-2">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setNewHabitCategory(cat.name)}
                      className={`px-3 py-2 rounded-lg text-sm border transition-all ${
                        newHabitCategory === cat.name 
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700 font-medium' 
                        : 'border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-2.5 rounded-xl text-slate-600 font-medium hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={addHabit}
                disabled={!newHabitName.trim()}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 disabled:opacity-50 disabled:shadow-none"
              >
                Create Habit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
