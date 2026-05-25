export type CategoryId =
  | 'overview'
  | 'health'
  | 'finance'
  | 'growth'
  | 'time'
  | 'relationships'
  | 'learning'
  | 'environment';

export interface CategoryConfig {
  id: CategoryId;
  label: string;
  subtitle: string;
  icon: string;
  accentColor: string;
}

export interface ProgressDataPoint {
  name: string;
  value: number;
}

export interface ActivityRingData {
  label: string;
  value: number;
  max: number;
  color: string;
  strokeWidth: number;
}

export interface GoalItem {
  name: string;
  current: number;
  target: number;
  color: string;
}

export interface TaskItem {
  title: string;
  done: boolean;
  priority: 'high' | 'medium' | 'low';
  estimate: string;
}

export interface WorkoutItem {
  type: string;
  date: string;
  duration: string;
  calories: number;
}

export interface TransactionItem {
  name: string;
  date: string;
  amount: number;
  type: 'income' | 'expense';
}

export interface SavingsGoal {
  name: string;
  saved: number;
  target: number;
  color: string;
}

export interface InvestmentItem {
  name: string;
  value: number;
  percent: number;
  color: string;
}

export interface HabitDay {
  completed: boolean;
  partial?: boolean;
}

export interface HabitItem {
  name: string;
  days: HabitDay[];
}

export interface MoodDataPoint {
  day: string;
  mood: number;
}

export interface JournalEntry {
  date: string;
  text: string;
  mood: 'great' | 'okay' | 'low';
}

export interface AchievementItem {
  title: string;
  date: string;
  color: string;
}

export interface InteractionItem {
  date: string;
  person: string;
  type: string;
  duration: string;
  color: string;
}

export interface UpcomingEvent {
  date: string;
  name: string;
  person: string;
  type: string;
  tagColor: string;
}

export interface ContactItem {
  initials: string;
  name: string;
  relation: string;
  count: number;
}

export interface CourseItem {
  name: string;
  platform: string;
  lessonsCompleted: number;
  lessonsTotal: number;
  color: string;
  status: 'in-progress' | 'completed' | 'not-started';
}

export interface SkillNode {
  name: string;
  status: 'mastered' | 'in-progress' | 'locked';
  branch: string;
}

export interface BookItem {
  title: string;
  author: string;
  pagesRead: number;
  pagesTotal: number;
  completed: boolean;
  color: string;
}

export interface KnowledgeCard {
  title: string;
  summary: string;
  color: string;
}

export interface RoomStatus {
  name: string;
  status: 'clean' | 'attention' | 'progress';
}

export interface EcoTask {
  title: string;
  done: boolean;
  impact: number;
  color: string;
}

export interface MaintenanceItem {
  name: string;
  frequency: string;
  lastDone: string;
  nextDue: string;
  status: 'on-track' | 'due-soon' | 'overdue';
  dotColor: string;
}
