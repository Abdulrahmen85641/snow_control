import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { useAuth } from './AuthContext';
import * as defaults from '@/data/dashboardData';

// All the dashboard data in one store, keyed by user
export interface DashboardData {
  // Overview
  weeklyProgress: typeof defaults.weeklyProgressData;
  overviewCards: typeof defaults.overviewCategoryCards;
  todayPriorities: typeof defaults.todayPriorities;

  // Health
  activityRings: typeof defaults.activityRings;
  heartRate: typeof defaults.heartRateData;
  workoutHistory: typeof defaults.workoutHistory;
  nutrition: typeof defaults.nutritionSegments;

  // Finance
  spending: typeof defaults.spendingCategories;
  savingsGoals: typeof defaults.savingsGoals;
  investments: typeof defaults.investments;
  transactions: typeof defaults.transactions;

  // Growth
  growthGoals: typeof defaults.growthGoals;
  habits: typeof defaults.habitTrackerData;
  mood: typeof defaults.moodData;
  journal: typeof defaults.journalEntries;
  achievements: typeof defaults.achievements;

  // Time
  timeSegments: typeof defaults.timeSegments;
  todayTasks: typeof defaults.todayTasks;
  weeklyProductivity: typeof defaults.weeklyProductivityData;
  focusSessions: typeof defaults.focusSessions;

  // Relationships
  relationshipGauges: typeof defaults.relationshipGauges;
  interactions: typeof defaults.interactions;
  upcomingEvents: typeof defaults.upcomingEvents;
  topContacts: typeof defaults.topContacts;

  // Learning
  learningHours: typeof defaults.learningHoursData;
  courses: typeof defaults.courses;
  skills: typeof defaults.skillNodes;
  readingList: typeof defaults.readingList;
  knowledgeCards: typeof defaults.knowledgeCards;

  // Environment
  rooms: typeof defaults.rooms;
  energy: typeof defaults.energyData;
  ecoTasks: typeof defaults.ecoTasks;
  monthlyComparison: typeof defaults.monthlyComparison;
  maintenance: typeof defaults.maintenanceItems;

  // User preferences
  streak: number;
  overallProgress: number;
}

function getDefaultData(): DashboardData {
  return {
    weeklyProgress: [...defaults.weeklyProgressData],
    overviewCards: defaults.overviewCategoryCards.map(c => ({ ...c })),
    todayPriorities: defaults.todayPriorities.map(p => ({ ...p })),
    activityRings: defaults.activityRings.map(r => ({ ...r })),
    heartRate: [...defaults.heartRateData],
    workoutHistory: defaults.workoutHistory.map(w => ({ ...w })),
    nutrition: defaults.nutritionSegments.map(n => ({ ...n })),
    spending: [...defaults.spendingCategories],
    savingsGoals: defaults.savingsGoals.map(s => ({ ...s })),
    investments: defaults.investments.map(i => ({ ...i })),
    transactions: defaults.transactions.map(t => ({ ...t })),
    growthGoals: defaults.growthGoals.map(g => ({ ...g })),
    habits: defaults.habitTrackerData.map(h => ({ ...h, days: h.days.map(d => ({ ...d })) })),
    mood: [...defaults.moodData],
    journal: defaults.journalEntries.map(j => ({ ...j })),
    achievements: defaults.achievements.map(a => ({ ...a })),
    timeSegments: defaults.timeSegments.map(s => ({ ...s })),
    todayTasks: defaults.todayTasks.map(t => ({ ...t })),
    weeklyProductivity: [...defaults.weeklyProductivityData],
    focusSessions: defaults.focusSessions.map(f => ({ ...f })),
    relationshipGauges: defaults.relationshipGauges.map(g => ({ ...g })),
    interactions: defaults.interactions.map(i => ({ ...i })),
    upcomingEvents: defaults.upcomingEvents.map(e => ({ ...e })),
    topContacts: defaults.topContacts.map(c => ({ ...c })),
    learningHours: [...defaults.learningHoursData],
    courses: defaults.courses.map(c => ({ ...c })),
    skills: defaults.skillNodes.map(s => ({ ...s })),
    readingList: defaults.readingList.map(b => ({ ...b })),
    knowledgeCards: defaults.knowledgeCards.map(k => ({ ...k })),
    rooms: defaults.rooms.map(r => ({ ...r })),
    energy: [...defaults.energyData],
    ecoTasks: defaults.ecoTasks.map(e => ({ ...e })),
    monthlyComparison: defaults.monthlyComparison.map(m => ({ ...m })),
    maintenance: defaults.maintenanceItems.map(m => ({ ...m })),
    streak: 14,
    overallProgress: 76,
  };
}

interface DashboardDataContextType {
  data: DashboardData;
  updateData: <K extends keyof DashboardData>(key: K, value: DashboardData[K]) => void;
  resetData: () => void;
  toggleTaskDone: (taskIndex: number) => void;
  toggleHabitDay: (habitIndex: number, dayIndex: number) => void;
  toggleEcoTask: (taskIndex: number) => void;
  addTransaction: (name: string, amount: number, type: 'income' | 'expense') => void;
  addJournalEntry: (text: string, mood: 'great' | 'okay' | 'low') => void;
  updateSavingsGoal: (goalIndex: number, newSaved: number) => void;
}

const DashboardDataContext = createContext<DashboardDataContextType | null>(null);

function getStorageKey(username: string) {
  return `verve_dashboard_${username}`;
}

export function DashboardDataProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const username = user?.username || '_guest';

  const [data, setData] = useState<DashboardData>(() => {
    try {
      const stored = localStorage.getItem(getStorageKey(username));
      if (stored) return JSON.parse(stored);
    } catch { /* use defaults */ }
    return getDefaultData();
  });

  // Reload data when user changes
  useEffect(() => {
    try {
      const stored = localStorage.getItem(getStorageKey(username));
      if (stored) {
        setData(JSON.parse(stored));
      } else {
        setData(getDefaultData());
      }
    } catch {
      setData(getDefaultData());
    }
  }, [username]);

  // Save on every update
  useEffect(() => {
    localStorage.setItem(getStorageKey(username), JSON.stringify(data));
  }, [data, username]);

  const updateData = useCallback(<K extends keyof DashboardData>(key: K, value: DashboardData[K]) => {
    setData(prev => ({ ...prev, [key]: value }));
  }, []);

  const resetData = useCallback(() => {
    setData(getDefaultData());
  }, []);

  const toggleTaskDone = useCallback((taskIndex: number) => {
    setData(prev => {
      const tasks = [...prev.todayTasks];
      tasks[taskIndex] = { ...tasks[taskIndex], done: !tasks[taskIndex].done };
      return { ...prev, todayTasks: tasks };
    });
  }, []);

  const toggleHabitDay = useCallback((habitIndex: number, dayIndex: number) => {
    setData(prev => {
      const habits = prev.habits.map((h, hi) => {
        if (hi !== habitIndex) return h;
        const days = h.days.map((d, di) => {
          if (di !== dayIndex) return d;
          return { ...d, completed: !d.completed };
        });
        return { ...h, days };
      });
      return { ...prev, habits };
    });
  }, []);

  const toggleEcoTask = useCallback((taskIndex: number) => {
    setData(prev => {
      const tasks = [...prev.ecoTasks];
      tasks[taskIndex] = { ...tasks[taskIndex], done: !tasks[taskIndex].done };
      return { ...prev, ecoTasks: tasks };
    });
  }, []);

  const addTransaction = useCallback((name: string, amount: number, type: 'income' | 'expense') => {
    setData(prev => {
      const today = new Date();
      const dateStr = today.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      const newTx = { name, date: dateStr, amount: type === 'expense' ? -Math.abs(amount) : Math.abs(amount), type };
      return { ...prev, transactions: [newTx, ...prev.transactions].slice(0, 10) };
    });
  }, []);

  const addJournalEntry = useCallback((text: string, mood: 'great' | 'okay' | 'low') => {
    setData(prev => {
      const today = new Date();
      const dateStr = today.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      const newEntry = { date: dateStr, text, mood };
      return { ...prev, journal: [newEntry, ...prev.journal].slice(0, 10) };
    });
  }, []);

  const updateSavingsGoal = useCallback((goalIndex: number, newSaved: number) => {
    setData(prev => {
      const goals = [...prev.savingsGoals];
      goals[goalIndex] = { ...goals[goalIndex], saved: Math.min(newSaved, goals[goalIndex].target) };
      return { ...prev, savingsGoals: goals };
    });
  }, []);

  return (
    <DashboardDataContext.Provider value={{
      data, updateData, resetData, toggleTaskDone,
      toggleHabitDay, toggleEcoTask, addTransaction,
      addJournalEntry, updateSavingsGoal,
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
