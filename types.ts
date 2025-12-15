export interface Habit {
  id: string;
  name: string;
  category: string;
  color: string;
  // completedDates stores ISO date strings (YYYY-MM-DD)
  completedDates: string[];
  streak: number;
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface Goal {
  id: string;
  title: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  deadline: string;
}

export type ViewState = 'dashboard' | 'journal' | 'analytics' | 'coach';

export interface DayData {
  date: Date;
  iso: string; // YYYY-MM-DD
  dayName: string; // Mon, Tue...
  dayNumber: number;
}
