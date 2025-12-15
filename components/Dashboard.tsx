import React, { useMemo } from 'react';
import { Habit, DayData } from '../types';
import HabitCard from './HabitCard';
import { PlusCircle, Calendar, Flame } from 'lucide-react';

interface DashboardProps {
  habits: Habit[];
  onToggleHabit: (id: string, date: string) => void;
  onAddHabit: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ habits, onToggleHabit, onAddHabit }) => {
  // Generate current week days
  const weekDays: DayData[] = useMemo(() => {
    const days: DayData[] = [];
    const today = new Date();
    // Start from Monday (assuming today is part of the week, simple implementation: current day - 3 to +3 for view context, or stick to actual week)
    // Let's show last 6 days + today for tracking purposes
    
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      days.push({
        date: d,
        iso: d.toISOString().split('T')[0],
        dayName: d.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 1), // M, T, W
        dayNumber: d.getDate()
      });
    }
    return days;
  }, []);

  const todayIso = new Date().toISOString().split('T')[0];
  const completedToday = habits.filter(h => h.completedDates.includes(todayIso)).length;
  const progress = habits.length > 0 ? Math.round((completedToday / habits.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Top Stats Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-200">
          <h2 className="text-lg font-medium opacity-90 mb-1">Daily Progress</h2>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-bold font-serif">{progress}%</span>
            <span className="mb-1 opacity-80">completed</span>
          </div>
          <div className="w-full bg-black/20 h-2 rounded-full mt-4 overflow-hidden">
            <div 
              className="bg-white h-full rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col justify-center">
          <div className="text-slate-500 text-sm font-medium uppercase tracking-wider mb-2">Total Active Habits</div>
          <div className="text-3xl font-bold text-slate-800 font-serif">{habits.length}</div>
          <p className="text-xs text-slate-400 mt-2">Consistent routines build success.</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col justify-center relative overflow-hidden">
           <div className="absolute top-0 right-0 w-24 h-24 bg-orange-50 rounded-full -mr-10 -mt-10 pointer-events-none"></div>
           <div className="relative z-10">
             <div className="text-slate-500 text-sm font-medium uppercase tracking-wider mb-2">Longest Streak</div>
             <div className="flex items-center gap-2">
                <span className="text-3xl font-bold text-slate-800 font-serif">
                  {Math.max(...habits.map(h => h.streak), 0)}
                </span>
                <Flame className="text-orange-500" size={24} />
             </div>
             <p className="text-xs text-slate-400 mt-2">Keep the fire burning!</p>
           </div>
        </div>
      </div>

      {/* Main Tracker List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2">
          <h2 className="text-xl font-bold text-slate-800 font-serif">Your Habits</h2>
          <div className="flex gap-2">
             <span className="text-sm text-slate-500 flex items-center bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm">
                <Calendar size={14} className="mr-2" /> {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
             </span>
             <button 
                onClick={onAddHabit}
                className="flex items-center text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-1.5 rounded-full transition-colors shadow-sm shadow-indigo-200"
              >
                <PlusCircle size={16} className="mr-1.5" /> New Habit
              </button>
          </div>
        </div>

        <div className="grid gap-3">
          {habits.map(habit => (
            <HabitCard 
              key={habit.id} 
              habit={habit} 
              weekDays={weekDays} 
              onToggle={onToggleHabit} 
            />
          ))}
          {habits.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
              <p className="text-slate-400">No habits tracked yet. Start your journey today.</p>
              <button onClick={onAddHabit} className="mt-4 text-indigo-600 font-medium hover:underline">Create your first habit</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;