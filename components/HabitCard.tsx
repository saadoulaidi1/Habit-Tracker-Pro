import React from 'react';
import { Habit, DayData } from '../types';
import { Check, Flame } from 'lucide-react';

interface HabitCardProps {
  habit: Habit;
  weekDays: DayData[];
  onToggle: (habitId: string, isoDate: string) => void;
}

const HabitCard: React.FC<HabitCardProps> = ({ habit, weekDays, onToggle }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-200">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Header Info */}
        <div className="flex items-center gap-3 min-w-[200px]">
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center text-white shadow-sm"
            style={{ backgroundColor: habit.color }}
          >
            {habit.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-semibold text-slate-800">{habit.name}</h3>
            <div className="flex items-center text-xs text-slate-500 gap-2">
              <span className="bg-slate-100 px-2 py-0.5 rounded-full">{habit.category}</span>
              <span className="flex items-center text-orange-500 font-medium">
                <Flame size={12} className="mr-0.5" /> {habit.streak} day streak
              </span>
            </div>
          </div>
        </div>

        {/* Days Grid */}
        <div className="flex justify-between flex-1 gap-2 max-w-xl">
          {weekDays.map((day) => {
            const isCompleted = habit.completedDates.includes(day.iso);
            const isToday = day.iso === new Date().toISOString().split('T')[0];
            
            return (
              <div key={day.iso} className="flex flex-col items-center gap-1">
                <span className={`text-[10px] font-bold uppercase ${isToday ? 'text-indigo-600' : 'text-slate-400'}`}>
                  {day.dayName}
                </span>
                <button
                  onClick={() => onToggle(habit.id, day.iso)}
                  className={`
                    w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-all duration-200
                    ${isCompleted 
                      ? 'bg-indigo-500 text-white shadow-md shadow-indigo-200 scale-100' 
                      : 'bg-slate-50 text-slate-300 hover:bg-slate-100 scale-95 hover:scale-100 border border-slate-200'
                    }
                  `}
                >
                  {isCompleted && <Check size={16} strokeWidth={3} />}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HabitCard;
