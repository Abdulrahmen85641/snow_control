import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { useAuth } from './AuthContext';

// ─── Core Types ────────────────────────────────────────────────────────────────

export interface Task {
  id: string;
  title: string;
  priority: 'high' | 'medium' | 'low';
  estimate: string;
  done: boolean;
}

export interface Habit {
  id: string;
  name: string;
  color: string;
  days: { completed: boolean }[];
}

export interface Transaction {
  id: string;
  name: string;
  date: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
}

export interface SavingsGoal {
  id: string;
  name: string;
  saved: number;
  target: number;
  color: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  text: string;
  mood: 'great' | 'okay' | 'low';
}

export interface Workout {
  id: string;
  type: string;
  date: string;
  duration: string;
  calories: number;
}

export interface Goal {
  id: string;
  name: string;
  current: number;
  target: number;
  unit: string;
  color: string;
}

export interface Course {
  id: string;
  name: string;
  platform: string;
  lessonsCompleted: number;
  lessonsTotal: number;
  color: string;
  status: 'not-started' | 'in-progress' | 'completed';
}

export interface Book {
  id: string;
  title: string;
  author: string;
  pagesRead: number;
  pagesTotal: number;
  color: string;
  completed: boolean;
}

export interface Contact {
  id: string;
  name: string;
  initials: string;
  relation: string;
  count: number;
}

export interface UpcomingEvent {
  id: string;
  name: string;
  person: string;
  date: string;
  type: string;
  tagColor: string;
}

export interface EcoTask {
  id: string;
  title: string;
  done: boolean;
  impact: number;
}

export interface Room {
  id: string;
  name: string;
  status: 'clean' | 'attention' | 'progress';
}

// ─── Dashboard Store ────────────────────────────────────────────────────────────

export interface DashboardData {
  tasks: Task[];
  habits: Habit[];
  transactions: Transaction[];
  savingsGoals: SavingsGoal[];
  journal: JournalEntry[];
  workouts: Workout[];
  goals: Goal[];
  courses: Course[];
  readingList: Book[];
  contacts: Contact[];
  upcomingEvents: UpcomingEvent[];
  ecoTasks: EcoTask[];
  rooms: Room[];
  streak: number;
  overallProgress: number;
}

function uid() {
  return Math.random().toString(36).slice(2);
}

function today() {
  return new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// New users start with a completely empty dashboard
function getEmptyData(): DashboardData {
  return {
    tasks: [],
    habits: [],
    transactions: [],
    savingsGoals: [],
    journal: [],
    workouts: [],
    goals: [],
    courses: [],
    readingList: [],
    contacts: [],
    upcomingEvents: [],
    ecoTasks: [],
    rooms: [],
    streak: 0,
    overallProgress: 0,
  };
}

// ─── Context Type ────────────────────────────────────────────────────────────────

interface DashboardDataContextType {
  data: DashboardData;

  // Tasks
  addTask: (title: string, priority: Task['priority'], estimate: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;

  // Habits
  addHabit: (name: string, color: string) => void;
  toggleHabitDay: (habitId: string, dayIndex: number) => void;
  deleteHabit: (id: string) => void;

  // Transactions
  addTransaction: (name: string, amount: number, type: 'income' | 'expense', category: string) => void;
  deleteTransaction: (id: string) => void;

  // Savings Goals
  addSavingsGoal: (name: string, target: number, color: string) => void;
  updateSavingsGoal: (id: string, saved: number) => void;
  deleteSavingsGoal: (id: string) => void;

  // Journal
  addJournalEntry: (text: string, mood: JournalEntry['mood']) => void;
  deleteJournalEntry: (id: string) => void;

  // Workouts
  addWorkout: (type: string, duration: string, calories: number) => void;
  deleteWorkout: (id: string) => void;

  // Goals
  addGoal: (name: string, target: number, unit: string, color: string) => void;
  updateGoalProgress: (id: string, current: number) => void;
  deleteGoal: (id: string) => void;

  // Courses
  addCourse: (name: string, platform: string, lessonsTotal: number, color: string) => void;
  updateCourseProgress: (id: string, lessonsCompleted: number) => void;
  deleteCourse: (id: string) => void;

  // Reading List
  addBook: (title: string, author: string, pagesTotal: number, color: string) => void;
  updateBookProgress: (id: string, pagesRead: number) => void;
  deleteBook: (id: string) => void;

  // Contacts
  addContact: (name: string, relation: string) => void;
  deleteContact: (id: string) => void;

  // Events
  addEvent: (name: string, person: string, date: string, type: string) => void;
  deleteEvent: (id: string) => void;

  // Eco Tasks
  addEcoTask: (title: string, impact: number) => void;
  toggleEcoTask: (id: string) => void;
  deleteEcoTask: (id: string) => void;

  // Rooms
  addRoom: (name: string) => void;
  updateRoomStatus: (id: string, status: Room['status']) => void;
  deleteRoom: (id: string) => void;
}

const DashboardDataContext = createContext<DashboardDataContextType | null>(null);

function getStorageKey(username: string) {
  return `verve_dashboard_v2_${username}`;
}

export function DashboardDataProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const username = user?.username || '_guest';

  const [data, setData] = useState<DashboardData>(() => {
    try {
      const stored = localStorage.getItem(getStorageKey(username));
      if (stored) return JSON.parse(stored);
    } catch { /* use empty */ }
    return getEmptyData();
  });

  // Reload when user changes (multi-account support)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(getStorageKey(username));
      setData(stored ? JSON.parse(stored) : getEmptyData());
    } catch {
      setData(getEmptyData());
    }
  }, [username]);

  // Auto-save
  useEffect(() => {
    localStorage.setItem(getStorageKey(username), JSON.stringify(data));
  }, [data, username]);

  // ── Tasks ──────────────────────────────────────────────────────────────────
  const addTask = useCallback((title: string, priority: Task['priority'], estimate: string) => {
    setData(p => ({ ...p, tasks: [{ id: uid(), title, priority, estimate, done: false }, ...p.tasks] }));
  }, []);

  const toggleTask = useCallback((id: string) => {
    setData(p => ({ ...p, tasks: p.tasks.map(t => t.id === id ? { ...t, done: !t.done } : t) }));
  }, []);

  const deleteTask = useCallback((id: string) => {
    setData(p => ({ ...p, tasks: p.tasks.filter(t => t.id !== id) }));
  }, []);

  // ── Habits ────────────────────────────────────────────────────────────────
  const addHabit = useCallback((name: string, color: string) => {
    const habit: Habit = { id: uid(), name, color, days: Array(7).fill(null).map(() => ({ completed: false })) };
    setData(p => ({ ...p, habits: [...p.habits, habit] }));
  }, []);

  const toggleHabitDay = useCallback((habitId: string, dayIndex: number) => {
    setData(p => ({
      ...p,
      habits: p.habits.map(h =>
        h.id !== habitId ? h : {
          ...h,
          days: h.days.map((d, i) => i === dayIndex ? { completed: !d.completed } : d),
        }
      ),
    }));
  }, []);

  const deleteHabit = useCallback((id: string) => {
    setData(p => ({ ...p, habits: p.habits.filter(h => h.id !== id) }));
  }, []);

  // ── Transactions ──────────────────────────────────────────────────────────
  const addTransaction = useCallback((name: string, amount: number, type: 'income' | 'expense', category: string) => {
    const tx: Transaction = {
      id: uid(), name, date: today(), category, type,
      amount: type === 'expense' ? -Math.abs(amount) : Math.abs(amount),
    };
    setData(p => ({ ...p, transactions: [tx, ...p.transactions] }));
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setData(p => ({ ...p, transactions: p.transactions.filter(t => t.id !== id) }));
  }, []);

  // ── Savings Goals ─────────────────────────────────────────────────────────
  const addSavingsGoal = useCallback((name: string, target: number, color: string) => {
    setData(p => ({ ...p, savingsGoals: [...p.savingsGoals, { id: uid(), name, target, saved: 0, color }] }));
  }, []);

  const updateSavingsGoal = useCallback((id: string, saved: number) => {
    setData(p => ({
      ...p,
      savingsGoals: p.savingsGoals.map(g => g.id === id ? { ...g, saved: Math.min(saved, g.target) } : g),
    }));
  }, []);

  const deleteSavingsGoal = useCallback((id: string) => {
    setData(p => ({ ...p, savingsGoals: p.savingsGoals.filter(g => g.id !== id) }));
  }, []);

  // ── Journal ───────────────────────────────────────────────────────────────
  const addJournalEntry = useCallback((text: string, mood: JournalEntry['mood']) => {
    setData(p => ({ ...p, journal: [{ id: uid(), date: today(), text, mood }, ...p.journal] }));
  }, []);

  const deleteJournalEntry = useCallback((id: string) => {
    setData(p => ({ ...p, journal: p.journal.filter(j => j.id !== id) }));
  }, []);

  // ── Workouts ──────────────────────────────────────────────────────────────
  const addWorkout = useCallback((type: string, duration: string, calories: number) => {
    setData(p => ({ ...p, workouts: [{ id: uid(), type, date: today(), duration, calories }, ...p.workouts] }));
  }, []);

  const deleteWorkout = useCallback((id: string) => {
    setData(p => ({ ...p, workouts: p.workouts.filter(w => w.id !== id) }));
  }, []);

  // ── Goals ────────────────────────────────────────────────────────────────
  const addGoal = useCallback((name: string, target: number, unit: string, color: string) => {
    setData(p => ({ ...p, goals: [...p.goals, { id: uid(), name, target, unit, color, current: 0 }] }));
  }, []);

  const updateGoalProgress = useCallback((id: string, current: number) => {
    setData(p => ({
      ...p,
      goals: p.goals.map(g => g.id === id ? { ...g, current: Math.min(current, g.target) } : g),
    }));
  }, []);

  const deleteGoal = useCallback((id: string) => {
    setData(p => ({ ...p, goals: p.goals.filter(g => g.id !== id) }));
  }, []);

  // ── Courses ───────────────────────────────────────────────────────────────
  const addCourse = useCallback((name: string, platform: string, lessonsTotal: number, color: string) => {
    setData(p => ({
      ...p,
      courses: [...p.courses, { id: uid(), name, platform, lessonsTotal, lessonsCompleted: 0, color, status: 'not-started' }],
    }));
  }, []);

  const updateCourseProgress = useCallback((id: string, lessonsCompleted: number) => {
    setData(p => ({
      ...p,
      courses: p.courses.map(c => {
        if (c.id !== id) return c;
        const status = lessonsCompleted >= c.lessonsTotal ? 'completed' : lessonsCompleted > 0 ? 'in-progress' : 'not-started';
        return { ...c, lessonsCompleted, status };
      }),
    }));
  }, []);

  const deleteCourse = useCallback((id: string) => {
    setData(p => ({ ...p, courses: p.courses.filter(c => c.id !== id) }));
  }, []);

  // ── Reading List ──────────────────────────────────────────────────────────
  const addBook = useCallback((title: string, author: string, pagesTotal: number, color: string) => {
    setData(p => ({
      ...p,
      readingList: [...p.readingList, { id: uid(), title, author, pagesTotal, pagesRead: 0, color, completed: false }],
    }));
  }, []);

  const updateBookProgress = useCallback((id: string, pagesRead: number) => {
    setData(p => ({
      ...p,
      readingList: p.readingList.map(b => {
        if (b.id !== id) return b;
        return { ...b, pagesRead, completed: pagesRead >= b.pagesTotal };
      }),
    }));
  }, []);

  const deleteBook = useCallback((id: string) => {
    setData(p => ({ ...p, readingList: p.readingList.filter(b => b.id !== id) }));
  }, []);

  // ── Contacts ──────────────────────────────────────────────────────────────
  const addContact = useCallback((name: string, relation: string) => {
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    setData(p => ({ ...p, contacts: [...p.contacts, { id: uid(), name, initials, relation, count: 0 }] }));
  }, []);

  const deleteContact = useCallback((id: string) => {
    setData(p => ({ ...p, contacts: p.contacts.filter(c => c.id !== id) }));
  }, []);

  // ── Events ────────────────────────────────────────────────────────────────
  const addEvent = useCallback((name: string, person: string, date: string, type: string) => {
    const tagColor = type === 'birthday' ? '#FF6B5B' : type === 'date' ? '#8DB0A4' : '#006D62';
    setData(p => ({ ...p, upcomingEvents: [...p.upcomingEvents, { id: uid(), name, person, date, type, tagColor }] }));
  }, []);

  const deleteEvent = useCallback((id: string) => {
    setData(p => ({ ...p, upcomingEvents: p.upcomingEvents.filter(e => e.id !== id) }));
  }, []);

  // ── Eco Tasks ─────────────────────────────────────────────────────────────
  const addEcoTask = useCallback((title: string, impact: number) => {
    setData(p => ({ ...p, ecoTasks: [...p.ecoTasks, { id: uid(), title, impact, done: false }] }));
  }, []);

  const toggleEcoTask = useCallback((id: string) => {
    setData(p => ({ ...p, ecoTasks: p.ecoTasks.map(t => t.id === id ? { ...t, done: !t.done } : t) }));
  }, []);

  const deleteEcoTask = useCallback((id: string) => {
    setData(p => ({ ...p, ecoTasks: p.ecoTasks.filter(t => t.id !== id) }));
  }, []);

  // ── Rooms ─────────────────────────────────────────────────────────────────
  const addRoom = useCallback((name: string) => {
    setData(p => ({ ...p, rooms: [...p.rooms, { id: uid(), name, status: 'clean' }] }));
  }, []);

  const updateRoomStatus = useCallback((id: string, status: Room['status']) => {
    setData(p => ({ ...p, rooms: p.rooms.map(r => r.id === id ? { ...r, status } : r) }));
  }, []);

  const deleteRoom = useCallback((id: string) => {
    setData(p => ({ ...p, rooms: p.rooms.filter(r => r.id !== id) }));
  }, []);

  return (
    <DashboardDataContext.Provider value={{
      data,
      addTask, toggleTask, deleteTask,
      addHabit, toggleHabitDay, deleteHabit,
      addTransaction, deleteTransaction,
      addSavingsGoal, updateSavingsGoal, deleteSavingsGoal,
      addJournalEntry, deleteJournalEntry,
      addWorkout, deleteWorkout,
      addGoal, updateGoalProgress, deleteGoal,
      addCourse, updateCourseProgress, deleteCourse,
      addBook, updateBookProgress, deleteBook,
      addContact, deleteContact,
      addEvent, deleteEvent,
      addEcoTask, toggleEcoTask, deleteEcoTask,
      addRoom, updateRoomStatus, deleteRoom,
    }}>
      {children}
    </DashboardDataContext.Provider>
  );
}

export function useDashboardData() {
  const ctx = useContext(DashboardDataContext);
  if (!ctx) throw new Error('useDashboardData must be used within DashboardDataProvider');
  return ctx;
}
