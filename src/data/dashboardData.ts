import type {
  CategoryConfig,
  ProgressDataPoint,
  ActivityRingData,
  GoalItem,
  TaskItem,
  WorkoutItem,
  TransactionItem,
  SavingsGoal,
  InvestmentItem,
  HabitItem,
  MoodDataPoint,
  JournalEntry,
  AchievementItem,
  InteractionItem,
  UpcomingEvent,
  ContactItem,
  CourseItem,
  SkillNode,
  BookItem,
  KnowledgeCard,
  RoomStatus,
  EcoTask,
  MaintenanceItem,
} from '@/types';

export const CATEGORIES: CategoryConfig[] = [
  { id: 'health', label: 'Health', subtitle: 'Your body is the only place you have to live.', icon: 'heart', accentColor: '#006D62' },
  { id: 'finance', label: 'Finance', subtitle: 'Wealth is the ability to fully experience life.', icon: 'dollar-sign', accentColor: '#006D62' },
  { id: 'growth', label: 'Personal Growth', subtitle: 'Become the person you were meant to be.', icon: 'target', accentColor: '#8DB0A4' },
  { id: 'time', label: 'Time Management', subtitle: 'Lost time is never found again.', icon: 'clock', accentColor: '#006D62' },
  { id: 'relationships', label: 'Relationships', subtitle: 'Connection is why we\'re here.', icon: 'users', accentColor: '#FF6B5B' },
  { id: 'learning', label: 'Learning', subtitle: 'Live as if you were to die tomorrow. Learn as if you were to live forever.', icon: 'book-open', accentColor: '#8DB0A4' },
  { id: 'environment', label: 'Environment', subtitle: 'The Earth is what we all have in common.', icon: 'home', accentColor: '#006D62' },
];

// Overview page data
export const weeklyProgressData: ProgressDataPoint[] = [
  { name: 'Mon', value: 72 },
  { name: 'Tue', value: 75 },
  { name: 'Wed', value: 68 },
  { name: 'Thu', value: 80 },
  { name: 'Fri', value: 82 },
  { name: 'Sat', value: 78 },
  { name: 'Sun', value: 85 },
];

export const overviewCategoryCards = [
  { id: 'health', metric: '8,432', label: 'steps today', progress: 84, trend: 12, accentColor: '#006D62' },
  { id: 'finance', metric: '$3,240', label: 'saved this month', progress: 72, trend: 5, accentColor: '#006D62' },
  { id: 'growth', metric: '12/15', label: 'goals on track', progress: 80, trend: 8, accentColor: '#8DB0A4' },
  { id: 'time', metric: '6.2', label: 'productive hours', progress: 78, trend: 15, accentColor: '#006D62' },
  { id: 'relationships', metric: '3', label: 'meetings this week', progress: 60, trend: -5, accentColor: '#FF6B5B' },
  { id: 'learning', metric: '4.5', label: 'hours this week', progress: 65, trend: 20, accentColor: '#8DB0A4' },
  { id: 'environment', metric: '92', label: 'sustainability score', progress: 92, trend: 3, accentColor: '#006D62' },
];

export const todayPriorities = [
  { category: 'health', title: '30-min Morning Run', time: '7:00 AM \u2014 Cardio', status: 'Pending', statusBg: '#F0F0F0', statusColor: '#6B6B6B', accentColor: '#006D62', progress: 65 },
  { category: 'finance', title: 'Review Monthly Budget', time: 'Due by 6:00 PM', status: 'In Progress', statusBg: '#FFF8E6', statusColor: '#D4A000', accentColor: '#FF6B5B', progress: 40 },
  { category: 'learning', title: 'Complete Python Chapter 5', time: '30 pages remaining', status: 'On Track', statusBg: '#E6F2EF', statusColor: '#006D62', accentColor: '#8DB0A4', progress: 80 },
];

// Health page data
export const activityRings: ActivityRingData[] = [
  { label: 'Move', value: 546, max: 700, color: '#006D62', strokeWidth: 18 },
  { label: 'Exercise', value: 39, max: 60, color: '#8DB0A4', strokeWidth: 14 },
  { label: 'Stand', value: 11, max: 13, color: '#FF6B5B', strokeWidth: 10 },
];

export const heartRateData: ProgressDataPoint[] = [
  { name: 'Mon', value: 72 },
  { name: 'Tue', value: 70 },
  { name: 'Wed', value: 68 },
  { name: 'Thu', value: 69 },
  { name: 'Fri', value: 66 },
  { name: 'Sat', value: 65 },
  { name: 'Sun', value: 68 },
];

export const workoutHistory: WorkoutItem[] = [
  { type: 'Running', date: 'Jan 14', duration: '30 min', calories: 320 },
  { type: 'Yoga', date: 'Jan 13', duration: '45 min', calories: 180 },
  { type: 'Swimming', date: 'Jan 12', duration: '40 min', calories: 410 },
  { type: 'Cycling', date: 'Jan 11', duration: '60 min', calories: 520 },
];

export const nutritionSegments = [
  { name: 'Carbs', value: 45, color: '#006D62' },
  { name: 'Protein', value: 25, color: '#8DB0A4' },
  { name: 'Fat', value: 25, color: '#FF6B5B' },
  { name: 'Fiber', value: 5, color: '#F0F0F0' },
];

// Finance page data
export const spendingCategories: ProgressDataPoint[] = [
  { name: 'Housing', value: 1225 },
  { name: 'Food', value: 700 },
  { name: 'Transport', value: 420 },
  { name: 'Entertainment', value: 280 },
  { name: 'Utilities', value: 350 },
  { name: 'Other', value: 515 },
];

export const spendingCategoryColors: Record<string, string> = {
  Housing: '#006D62',
  Food: '#8DB0A4',
  Transport: '#FF6B5B',
  Entertainment: '#D4A000',
  Utilities: '#6B6B6B',
  Other: '#A0A0A0',
};

export const savingsGoals: SavingsGoal[] = [
  { name: 'Emergency Fund', saved: 8400, target: 10000, color: '#006D62' },
  { name: 'Vacation', saved: 2100, target: 5000, color: '#8DB0A4' },
  { name: 'New Laptop', saved: 800, target: 2000, color: '#FF6B5B' },
];

export const investments: InvestmentItem[] = [
  { name: 'Stocks', value: 10200, percent: 55, color: '#006D62' },
  { name: 'Bonds', value: 5800, percent: 32, color: '#8DB0A4' },
  { name: 'Crypto', value: 2400, percent: 13, color: '#FF6B5B' },
];

export const transactions: TransactionItem[] = [
  { name: 'Salary', date: 'Jan 15', amount: 4500, type: 'income' },
  { name: 'Grocery Store', date: 'Jan 14', amount: -127, type: 'expense' },
  { name: 'Gas Station', date: 'Jan 13', amount: -58, type: 'expense' },
  { name: 'Freelance', date: 'Jan 12', amount: 850, type: 'income' },
  { name: 'Restaurant', date: 'Jan 11', amount: -45, type: 'expense' },
];

// Growth page data
export const growthGoals: GoalItem[] = [
  { name: 'Read 24 Books', current: 8, target: 24, color: '#006D62' },
  { name: 'Meditate 180 Days', current: 142, target: 180, color: '#8DB0A4' },
  { name: 'Run a Marathon', current: 18, target: 42, color: '#006D62' },
  { name: 'Learn Guitar', current: 24, target: 60, color: '#FF6B5B' },
];

export const habitTrackerData: HabitItem[] = [
  { name: 'Morning Meditation', days: [{ completed: true }, { completed: true }, { completed: false }, { completed: true }, { completed: true }, { completed: true }, { completed: false }] },
  { name: 'Journal Writing', days: [{ completed: true }, { completed: true }, { completed: true }, { completed: false }, { completed: true }, { completed: true }, { completed: true }] },
  { name: 'Exercise', days: [{ completed: true }, { completed: false }, { completed: true }, { completed: true }, { completed: true }, { completed: false }, { completed: true }] },
  { name: 'Read 30min', days: [{ completed: true }, { completed: true }, { completed: true }, { completed: true }, { completed: false }, { completed: true }, { completed: true }] },
  { name: 'No Sugar', days: [{ completed: true }, { completed: true }, { completed: false }, { completed: false }, { completed: true }, { completed: true }, { completed: false }] },
  { name: 'Gratitude Note', days: [{ completed: true }, { completed: true }, { completed: true }, { completed: true }, { completed: true }, { completed: true }, { completed: false }] },
  { name: 'Early Sleep', days: [{ completed: false }, { completed: true }, { completed: true }, { completed: true }, { completed: false }, { completed: true }, { completed: true }] },
];

export const moodData: MoodDataPoint[] = [
  { day: 'Mon', mood: 4 },
  { day: 'Tue', mood: 3 },
  { day: 'Wed', mood: 4 },
  { day: 'Thu', mood: 5 },
  { day: 'Fri', mood: 4 },
  { day: 'Sat', mood: 5 },
  { day: 'Sun', mood: 4 },
];

export const journalEntries: JournalEntry[] = [
  { date: 'Jan 14', text: 'Feeling energized after this morning\'s run. The marathon goal feels achievable.', mood: 'great' },
  { date: 'Jan 12', text: 'Struggled with meditation today. Mind was racing about work.', mood: 'okay' },
  { date: 'Jan 10', text: 'Made progress on guitar \u2014 finally mastered the F chord!', mood: 'great' },
];

export const achievements: AchievementItem[] = [
  { title: '7-Day Meditation Streak', date: 'Jan 14', color: '#006D62' },
  { title: '10K Steps Daily', date: 'Jan 12', color: '#8DB0A4' },
  { title: 'Book #8 Finished', date: 'Jan 10', color: '#006D62' },
  { title: '30-Day No Sugar', date: 'Jan 8', color: '#FF6B5B' },
];

// Time management data
export const timeSegments = [
  { name: 'Deep Work', hours: 4.5, percent: 38, color: '#006D62' },
  { name: 'Meetings', hours: 2, percent: 17, color: '#8DB0A4' },
  { name: 'Admin', hours: 1.5, percent: 13, color: '#D4A000' },
  { name: 'Learning', hours: 1, percent: 8, color: '#FF6B5B' },
  { name: 'Breaks', hours: 1.5, percent: 13, color: '#F0F0F0' },
  { name: 'Unallocated', hours: 1.3, percent: 11, color: '#D0D0D0' },
];

export const todayTasks: TaskItem[] = [
  { title: 'Review quarterly report', done: true, priority: 'high', estimate: '1h' },
  { title: 'Team standup', done: true, priority: 'medium', estimate: '30m' },
  { title: 'Client presentation prep', done: false, priority: 'high', estimate: '2h' },
  { title: 'Email catch-up', done: false, priority: 'low', estimate: '45m' },
  { title: 'Code review', done: false, priority: 'medium', estimate: '1h' },
  { title: 'Read industry article', done: false, priority: 'low', estimate: '20m' },
];

export const weeklyProductivityData: ProgressDataPoint[] = [
  { name: 'Mon', value: 65 },
  { name: 'Tue', value: 72 },
  { name: 'Wed', value: 68 },
  { name: 'Thu', value: 80 },
  { name: 'Fri', value: 78 },
  { name: 'Sat', value: 45 },
  { name: 'Sun', value: 50 },
];

export const focusSessions = [
  { duration: 25 },
  { duration: 45 },
  { duration: 30 },
  { duration: 50 },
];

// Relationships data
export const relationshipGauges = [
  { label: 'Family', value: 85, color: '#006D62' },
  { label: 'Partner', value: 92, color: '#006D62' },
  { label: 'Friends', value: 70, color: '#8DB0A4' },
  { label: 'Colleagues', value: 78, color: '#006D62' },
];

export const interactions: InteractionItem[] = [
  { date: 'Jan 15, 7PM', person: 'Sarah', type: 'Family', duration: '2h', color: '#006D62' },
  { date: 'Jan 14, 3PM', person: 'Alex', type: 'Friend', duration: '1h', color: '#8DB0A4' },
  { date: 'Jan 13, 9AM', person: 'Mom', type: 'Family', duration: '30m', color: '#006D62' },
  { date: 'Jan 12, 6PM', person: 'Team outing', type: 'Colleague', duration: '3h', color: '#FF6B5B' },
  { date: 'Jan 11, 8PM', person: 'Date night', type: 'Partner', duration: '2h', color: '#006D62' },
];

export const upcomingEvents: UpcomingEvent[] = [
  { date: 'Jan 16', name: 'Lunch with mentor', person: 'John', type: 'Professional', tagColor: '#8DB0A4' },
  { date: 'Jan 18', name: 'Family brunch', person: 'Parents', type: 'Family', tagColor: '#006D62' },
  { date: 'Jan 20', name: 'Movie night', person: 'Partner', type: 'Date', tagColor: '#FF6B5B' },
  { date: 'Jan 22', name: 'Friend reunion', person: 'College group', type: 'Social', tagColor: '#D4A000' },
];

export const topContacts: ContactItem[] = [
  { initials: 'SP', name: 'Sarah', relation: 'Partner', count: 15 },
  { initials: 'AM', name: 'Alex', relation: 'Friend', count: 8 },
  { initials: 'MJ', name: 'Mom', relation: 'Family', count: 6 },
  { initials: 'JD', name: 'John', relation: 'Mentor', count: 4 },
  { initials: 'CK', name: 'Chris', relation: 'Colleague', count: 3 },
];

// Learning data
export const learningHoursData: ProgressDataPoint[] = [
  { name: 'Mon', value: 2.0 },
  { name: 'Tue', value: 3.5 },
  { name: 'Wed', value: 1.5 },
  { name: 'Thu', value: 2.5 },
  { name: 'Fri', value: 4.0 },
  { name: 'Sat', value: 3.0 },
  { name: 'Sun', value: 2.0 },
];

export const courses: CourseItem[] = [
  { name: 'Advanced Python', platform: 'Coursera', lessonsCompleted: 24, lessonsTotal: 32, color: '#006D62', status: 'in-progress' },
  { name: 'UX Design Fundamentals', platform: 'Udemy', lessonsCompleted: 18, lessonsTotal: 20, color: '#8DB0A4', status: 'in-progress' },
  { name: 'Financial Literacy', platform: 'Khan Academy', lessonsCompleted: 12, lessonsTotal: 12, color: '#006D62', status: 'completed' },
  { name: 'Spanish Intermediate', platform: 'Duolingo', lessonsCompleted: 45, lessonsTotal: 80, color: '#FF6B5B', status: 'in-progress' },
];

export const skillNodes: SkillNode[] = [
  { name: 'Python', status: 'mastered', branch: 'programming' },
  { name: 'Data Structures', status: 'in-progress', branch: 'programming' },
  { name: 'Algorithms', status: 'locked', branch: 'programming' },
  { name: 'UI Basics', status: 'mastered', branch: 'design' },
  { name: 'UX Research', status: 'mastered', branch: 'design' },
  { name: 'Design Systems', status: 'in-progress', branch: 'design' },
  { name: 'Marketing 101', status: 'in-progress', branch: 'business' },
  { name: 'Finance', status: 'locked', branch: 'business' },
  { name: 'Leadership', status: 'locked', branch: 'business' },
];

export const readingList: BookItem[] = [
  { title: 'Atomic Habits', author: 'James Clear', pagesRead: 187, pagesTotal: 320, completed: false, color: '#006D62' },
  { title: 'Deep Work', author: 'Cal Newport', pagesRead: 45, pagesTotal: 304, completed: false, color: '#8DB0A4' },
  { title: 'The Psychology of Money', author: 'Morgan Housel', pagesRead: 252, pagesTotal: 252, completed: true, color: '#006D62' },
];

export const knowledgeCards: KnowledgeCard[] = [
  { title: 'Compound Interest', summary: 'Money makes money over time', color: '#006D62' },
  { title: "Fitt's Law", summary: 'Target acquisition time model', color: '#8DB0A4' },
  { title: 'Pomodoro Technique', summary: '25min work + 5min break', color: '#D4A000' },
  { title: 'Active Recall', summary: 'Test yourself to remember', color: '#FF6B5B' },
];

// Environment data
export const rooms: RoomStatus[] = [
  { name: 'Bedroom', status: 'clean' },
  { name: 'Kitchen', status: 'attention' },
  { name: 'Living Room', status: 'clean' },
  { name: 'Home Office', status: 'progress' },
];

export const energyData: ProgressDataPoint[] = [
  { name: 'Mon', value: 28 },
  { name: 'Tue', value: 26 },
  { name: 'Wed', value: 24 },
  { name: 'Thu', value: 25 },
  { name: 'Fri', value: 23 },
  { name: 'Sat', value: 22 },
  { name: 'Sun', value: 24 },
];

export const ecoTasks: EcoTask[] = [
  { title: 'Use reusable bags', done: true, impact: 2, color: '#006D62' },
  { title: '5-min shorter showers', done: true, impact: 3, color: '#006D62' },
  { title: 'Compost kitchen scraps', done: false, impact: 2, color: '#8DB0A4' },
  { title: 'LED bulb replacement', done: true, impact: 1, color: '#006D62' },
  { title: 'Unplug devices at night', done: false, impact: 2, color: '#8DB0A4' },
  { title: 'Buy local produce', done: false, impact: 2, color: '#8DB0A4' },
];

export const monthlyComparison = [
  { metric: 'Energy', current: 735, previous: 810, percent: 9, color: '#006D62' },
  { metric: 'Water', current: 4200, previous: 4800, percent: 12, color: '#8DB0A4' },
  { metric: 'Waste', current: 45, previous: 52, percent: 13, color: '#006D62' },
];

export const maintenanceItems: MaintenanceItem[] = [
  { name: 'HVAC Filter', frequency: 'Monthly', lastDone: 'Jan 1', nextDue: 'Jan 29', status: 'on-track', dotColor: '#006D62' },
  { name: 'Smoke Detector Test', frequency: 'Monthly', lastDone: 'Jan 5', nextDue: 'Feb 5', status: 'on-track', dotColor: '#006D62' },
  { name: 'Water Filter', frequency: 'Quarterly', lastDone: 'Oct 15', nextDue: 'Jan 15', status: 'due-soon', dotColor: '#D4A000' },
  { name: 'Garden Fertilizer', frequency: 'Monthly', lastDone: 'Dec 20', nextDue: 'Jan 20', status: 'overdue', dotColor: '#FF6B5B' },
];
