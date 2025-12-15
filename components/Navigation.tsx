import React from 'react';
import { ViewState } from '../types';
import { LayoutDashboard, BarChart2, CheckSquare, Sparkles } from 'lucide-react';

interface NavigationProps {
  currentView: ViewState;
  onChange: (view: ViewState) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, onChange }) => {
  const navItems: { id: ViewState; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'journal', label: 'Journal', icon: <CheckSquare size={20} /> },
    { id: 'analytics', label: 'Analytics', icon: <BarChart2 size={20} /> },
    { id: 'coach', label: 'AI Coach', icon: <Sparkles size={20} /> },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 md:border-none md:relative md:bg-transparent md:block z-50 pb-safe md:pb-0">
      <div className="flex md:flex-col justify-around md:justify-start md:gap-2 p-2 md:p-0">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className={`
              flex flex-col md:flex-row items-center md:gap-3 p-2 md:px-4 md:py-3 rounded-xl transition-all duration-200
              ${currentView === item.id 
                ? 'text-indigo-600 bg-indigo-50 font-medium' 
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
              }
            `}
          >
            {item.icon}
            <span className="text-[10px] md:text-sm mt-1 md:mt-0">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
